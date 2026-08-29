import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MapPin, MessageSquare, Phone, Send, Sparkles, X } from 'lucide-react';

import { LOGO_SRC } from '../constants';
import { JINAAGAM, QUICK_MENU } from './knowledge';
import { answerLocally, chipLabel, detectLanguage, fallbackAnswer, WELCOME } from './engine';
import { ASSISTANT_STYLES } from './assistantStyles';

/**
 * The JinAagam Guest Assistant — a digital host standing at the entrance of the
 * homestay. Common questions are answered instantly by the local engine; anything
 * else is passed to `/api/chat`, which answers as JinAagam using Claude.
 */

const STORE_KEY = 'jinaagam-assistant-thread';
const NUDGE_KEY = 'jinaagam-assistant-nudged';
const HISTORY_TURNS = 6;
const AI_TIMEOUT_MS = 20000;

let seq = 0;
const nextId = () => `m${Date.now().toString(36)}-${(seq += 1)}`;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Renders **bold** spans. Newlines are handled by `white-space: pre-line`. */
function RichText({ text }) {
  const parts = String(text || '').split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <b key={i}>{part.slice(2, -2)}</b>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

function ActionButton({ action }) {
  const common = { className: 'jg-action', target: '_blank', rel: 'noreferrer' };

  if (action.type === 'whatsapp') {
    // When the assistant couldn't answer, the guest's own question is carried
    // across so the host picks up exactly where the conversation stopped.
    const body = action.question
      ? `Jai Mahakal 🙏 I have a question about JinAagam Homestay:\n\n"${action.question}"`
      : 'Jai Mahakal 🙏 I have a question about JinAagam Homestay.';
    return (
      <a {...common} className="jg-action is-wa" href={`https://wa.me/${JINAAGAM.whatsapp}?text=${encodeURIComponent(body)}`}>
        <MessageSquare size={13} /> {action.label}
      </a>
    );
  }

  if (action.type === 'map') {
    return (
      <a {...common} className="jg-action is-map" href={JINAAGAM.mapUrl}>
        <MapPin size={13} /> {action.label}
      </a>
    );
  }

  return (
    <a className="jg-action" href={`tel:${JINAAGAM.phoneDial}`}>
      <Phone size={13} /> {action.label}
    </a>
  );
}

export default function GuestAssistant() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const [lang, setLang] = useState('en');
  const [nudge, setNudge] = useState(false);
  const [unread, setUnread] = useState(false);

  const bodyRef = useRef(null);
  const inputRef = useRef(null);
  const busyRef = useRef(false);
  // The AI endpoint is optional. We probe it once; if it isn't configured, the
  // assistant simply stops asking and stays fully local for the rest of the visit.
  const aiOffRef = useRef(false);

  /* ── Session memory: the thread survives a page navigation ───────────── */

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null');
      if (saved && Array.isArray(saved.messages)) {
        setMessages(saved.messages);
        setLang(saved.lang || 'en');
      }
    } catch {
      /* a corrupt thread is not worth a broken widget */
    }
  }, []);

  useEffect(() => {
    if (!messages.length) return;
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ messages: messages.slice(-40), lang }));
    } catch {
      /* private mode — the thread simply won't persist */
    }
  }, [messages, lang]);

  /* ── The gentle first-visit invitation ───────────────────────────────── */

  useEffect(() => {
    let dismissed = true;
    try {
      dismissed = sessionStorage.getItem(NUDGE_KEY) === '1';
    } catch {
      /* ignore */
    }
    if (dismissed) return undefined;

    const timer = setTimeout(() => setNudge(true), 5200);
    return () => clearTimeout(timer);
  }, []);

  const dismissNudge = useCallback(() => {
    setNudge(false);
    try {
      sessionStorage.setItem(NUDGE_KEY, '1');
    } catch {
      /* ignore */
    }
  }, []);

  /* ── Panel open / close ──────────────────────────────────────────────── */

  const openPanel = useCallback(() => {
    dismissNudge();
    setUnread(false);
    setOpen(true);
  }, [dismissNudge]);

  const closePanel = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      setOpen(false);
    }, 220);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('jg-open', open);

    // On a phone the panel covers the screen, so the page behind it must not
    // scroll. iOS Safari ignores `overflow: hidden` on the body, so the body is
    // pinned instead — and its scroll position restored on close, or the page
    // reappears jumped to the top.
    const isPhone = window.matchMedia('(max-width: 560px)').matches;
    if (!open || !isPhone) {
      return () => document.body.classList.remove('jg-open');
    }

    const scrollY = window.scrollY;
    const saved = {
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
      overflow: document.body.style.overflow,
    };

    Object.assign(document.body.style, {
      position: 'fixed',
      top: `-${scrollY}px`,
      left: '0',
      right: '0',
      width: '100%',
      overflow: 'hidden',
    });

    return () => {
      Object.assign(document.body.style, saved);
      document.body.classList.remove('jg-open');
      // `html { scroll-behavior: smooth }` would animate the restore.
      const html = document.documentElement;
      const behavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto';
      window.scrollTo(0, scrollY);
      html.style.scrollBehavior = behavior;
    };
  }, [open]);

  /* ── The phone keyboard ──────────────────────────────────────────────────
     `100dvh` does not shrink when the on-screen keyboard opens, so the composer
     ends up hidden underneath it. visualViewport reports the space actually
     left over, and the sheet is sized and positioned from that. */

  useEffect(() => {
    const vv = typeof window !== 'undefined' ? window.visualViewport : null;
    if (!open || !vv) return undefined;

    const root = document.documentElement;
    const apply = () => {
      root.style.setProperty('--jg-vvh', `${Math.round(vv.height)}px`);
      root.style.setProperty('--jg-vvtop', `${Math.round(vv.offsetTop)}px`);
    };

    apply();
    vv.addEventListener('resize', apply);
    vv.addEventListener('scroll', apply);

    return () => {
      vv.removeEventListener('resize', apply);
      vv.removeEventListener('scroll', apply);
      root.style.removeProperty('--jg-vvh');
      root.style.removeProperty('--jg-vvtop');
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') closePanel();
    };
    window.addEventListener('keydown', onKey);

    // Focusing on a phone would fling the keyboard open before the guest asks.
    const isDesktop = window.matchMedia('(min-width: 561px)').matches;
    if (isDesktop) setTimeout(() => inputRef.current?.focus(), 320);

    return () => window.removeEventListener('keydown', onKey);
  }, [open, closePanel]);

  /* ── Keep the newest reply in view ───────────────────────────────────── */

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: messages.length > 1 ? 'smooth' : 'auto' });
  }, [messages, typing, open]);

  const pushHost = useCallback((answer) => {
    setMessages((prev) => [
      ...prev,
      {
        id: nextId(),
        role: 'host',
        text: answer.text,
        chips: answer.chips || [],
        actions: answer.actions || [],
        menu: Boolean(answer.menu),
      },
    ]);
  }, []);

  /* ── Asking the AI when local knowledge falls short ──────────────────── */

  const askAI = useCallback(
    async (question, history, replyLang) => {
      // Without a deadline a hung request leaves "JinAagam is typing…" on the
      // screen for the rest of the visit, and the composer stays locked.
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);

      let response;
      try {
        response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: question, lang: replyLang, history }),
          signal: controller.signal,
        });
      } finally {
        clearTimeout(timer);
      }

      if (!response.ok) {
        const error = new Error(`assistant endpoint returned ${response.status}`);
        // 503 = no provider key configured. A rate limit (429) or a hiccup is
        // temporary, so those are worth trying again on the next question.
        error.permanent = response.status === 503 || response.status === 404;
        throw error;
      }

      // A dev server with no `/api` route answers 200 with index.html. That is
      // not a hiccup — there is no assistant here, so stop asking.
      if (!(response.headers.get('content-type') || '').includes('application/json')) {
        const error = new Error('assistant endpoint did not return JSON');
        error.permanent = true;
        throw error;
      }

      const data = await response.json().catch(() => null);
      if (!data || !data.reply) throw new Error('assistant endpoint returned no reply');
      return String(data.reply).trim();
    },
    [],
  );

  const send = useCallback(
    async (raw, { fromChip = false, display = '' } = {}) => {
      const text = String(raw || '').trim();
      if (!text || busyRef.current) return;

      busyRef.current = true;
      // Chips are always stored in English, so tapping one says nothing about the
      // language the guest wants — keep whatever they were already using.
      const replyLang = fromChip ? lang : detectLanguage(text, lang);
      setLang(replyLang);
      setDraft('');
      // The textarea grows with its content; clearing the value does not shrink
      // the inline height back, so the composer would stay tall after sending.
      if (inputRef.current) inputRef.current.style.height = 'auto';

      const history = messages
        .slice(-HISTORY_TURNS)
        .map((m) => ({ role: m.role === 'guest' ? 'user' : 'assistant', content: m.text }));

      setMessages((prev) => [...prev, { id: nextId(), role: 'guest', text: display || text, ts: Date.now() }]);
      setTyping(true);

      try {
        const local = answerLocally(text, replyLang);
        if (local) {
          // A beat of "thinking" — an instant answer reads like a lookup table.
          await wait(360 + Math.random() * 280);
          pushHost(local);
        } else if (aiOffRef.current) {
          // No AI configured (the normal case) — hand the question to the host.
          await wait(320);
          pushHost(fallbackAnswer(replyLang, text));
        } else {
          const reply = await askAI(text, history, replyLang);
          pushHost({ text: reply, chips: fallbackAnswer(replyLang).chips, actions: [] });
        }
      } catch (error) {
        // No provider configured — stop asking for the rest of this visit.
        if (error?.permanent) aiOffRef.current = true;
        pushHost(fallbackAnswer(replyLang, text));
      } finally {
        setTyping(false);
        busyRef.current = false;
        if (!open) setUnread(true);
      }
    },
    [askAI, lang, messages, open, pushHost],
  );

  const openMenu = useCallback(
    (menu) => {
      pushHost({
        text:
          lang === 'hi'
            ? `${menu.emoji} **${menu.label}** — kya jaanna chahenge?`
            : `${menu.emoji} **${menu.label}** — what would you like to know?`,
        chips: menu.chips,
        actions: menu.id === 'contact' ? [{ type: 'call', label: 'Call host' }, { type: 'whatsapp', label: 'WhatsApp' }] : [],
      });
    },
    [lang, pushHost],
  );

  const showQuickMenu = useCallback(() => {
    pushHost({
      text: lang === 'hi' ? 'Kis baare me help chahiye? ✨' : 'What can I help you with? ✨',
      chips: [],
      actions: [],
      menu: true,
    });
  }, [lang, pushHost]);

  const onKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      send(draft);
    }
  };

  const onDraftChange = (event) => {
    setDraft(event.target.value);
    const el = event.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 96)}px`;
  };

  const menuCards = useMemo(
    () => (
      <div className="jg-menu">
        {QUICK_MENU.map((menu, i) => (
          <button
            key={menu.id}
            type="button"
            className="jg-menu-item"
            style={{ animationDelay: `${(0.05 * i + 0.1).toFixed(2)}s` }}
            onClick={() => openMenu(menu)}
          >
            <span className="jg-menu-emoji" aria-hidden="true">{menu.emoji}</span>
            <span className="jg-menu-copy">
              <strong>{menu.label}</strong>
              <span>{menu.hint}</span>
            </span>
          </button>
        ))}
      </div>
    ),
    [openMenu],
  );

  return (
    <div className="jg-root">
      <style>{ASSISTANT_STYLES}</style>

      {!open && nudge && (
        <div className="jg-nudge">
          <button type="button" className="jg-nudge-close" aria-label="Dismiss" onClick={dismissNudge}>
            ×
          </button>
          <button type="button" className="jg-nudge-open" onClick={openPanel}>
            <span className="jg-nudge-title">Jai Mahakal 🙏</span>
            <span className="jg-nudge-text">
              Planning your Ujjain stay? I can help with check-in, food and darshan timings.
            </span>
          </button>
        </div>
      )}

      {!open && (
        <button type="button" className="jg-launcher" onClick={openPanel} aria-label="Open the JinAagam Guest Assistant">
          <span className="jg-launcher-label" aria-hidden="true">
            <strong>JinAagam Guest Assistant</strong>
            <span>Jai Mahakal · Ask me anything</span>
          </span>
          <span className="jg-medallion">
            <img src={LOGO_SRC} alt="" />
            {unread && <span className="jg-launcher-dot" />}
          </span>
        </button>
      )}

      {open && (
        <section
          className={`jg-panel ${closing ? 'is-closing' : ''}`}
          role="dialog"
          aria-label="JinAagam Guest Assistant"
        >
          <header className="jg-header">
            <span className="jg-header-badge">
              <img src={LOGO_SRC} alt="" />
            </span>
            <div className="jg-header-copy">
              <div className="jg-header-title">JinAagam Guest Assistant</div>
              <div className="jg-header-status">
                <span className="jg-status-dot" aria-hidden="true" />
                Online · Replies instantly
              </div>
            </div>
            <div className="jg-header-actions">
              <button type="button" className="jg-icon-btn" aria-label="Show the quick help menu" onClick={showQuickMenu}>
                <Sparkles size={15} />
              </button>
              <button type="button" className="jg-icon-btn" aria-label="Close the assistant" onClick={closePanel}>
                <X size={16} />
              </button>
            </div>
          </header>

          <div className="jg-body" ref={bodyRef} aria-live="polite">
            <div className="jg-welcome">
              <div className="jg-welcome-greeting">{WELCOME.greeting}</div>
              <div className="jg-welcome-title">{WELCOME.title}</div>
              <div className="jg-welcome-tagline">{WELCOME.tagline}</div>
              <div className="jg-ornament" aria-hidden="true">
                <span /><i /><span />
              </div>
              <div className="jg-welcome-intro">{WELCOME.intro}</div>
            </div>

            <div className="jg-menu-label">How may I help</div>
            {menuCards}

            {messages.map((message) => (
              <React.Fragment key={message.id}>
                <div className={`jg-msg ${message.role}`}>
                  {message.role === 'host' && <img className="jg-avatar" src={LOGO_SRC} alt="" />}
                  <div className="jg-bubble">
                    <RichText text={message.text} />
                    {message.role === 'guest' && message.ts && (
                      <span className="jg-time">
                        {new Date(message.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                </div>

                {message.menu && menuCards}

                {!!message.actions?.length && (
                  <div className="jg-actions">
                    {message.actions.map((action) => (
                      <ActionButton key={`${message.id}-${action.type}`} action={action} />
                    ))}
                  </div>
                )}

                {!!message.chips?.length && (
                  <div className="jg-chips">
                    {message.chips.map((chip) => (
                      <button
                        key={`${message.id}-${chip}`}
                        type="button"
                        className="jg-chip"
                        onClick={() => send(chip, { fromChip: true, display: chipLabel(chip, lang) })}
                      >
                        {chipLabel(chip, lang)}
                      </button>
                    ))}
                  </div>
                )}
              </React.Fragment>
            ))}

            {typing && (
              <div className="jg-msg host">
                <img className="jg-avatar" src={LOGO_SRC} alt="" />
                <div className="jg-typing">
                  <span className="jg-typing-dots" aria-hidden="true"><i /><i /><i /></span>
                  <span className="jg-typing-text">JinAagam is typing…</span>
                </div>
              </div>
            )}
          </div>

          <div className="jg-composer">
            <div className="jg-composer-row">
              <textarea
                ref={inputRef}
                className="jg-input"
                rows={1}
                value={draft}
                placeholder="Ask me anything… / Kuch bhi poochhiye…"
                onChange={onDraftChange}
                onKeyDown={onKeyDown}
                aria-label="Message the JinAagam Guest Assistant"
              />
              <button
                type="button"
                className="jg-send"
                onClick={() => send(draft)}
                disabled={!draft.trim() || typing}
                aria-label="Send message"
              >
                <Send size={16} />
              </button>
            </div>
            <div className="jg-footnote">
              JinAagam Homestay · <b>Ujjain</b> · Near Mahakal
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
