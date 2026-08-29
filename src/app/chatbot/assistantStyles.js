/**
 * Styles for the JinAagam Guest Assistant.
 *
 * Kept in its own stylesheet (injected after APP_STYLES) so the widget can be
 * dropped into the page — and lifted out again — without touching the site CSS.
 * Every class is namespaced `jg-` for the same reason. The palette deliberately
 * mirrors the site: deep teal, warm gold, ivory cream.
 */

export const ASSISTANT_STYLES = `
  .jg-root {
    --jg-deep:     #163c31;
    --jg-deep-2:   #0c2219;
    --jg-teal:     #1d6650;
    --jg-gold:     #c8984a;
    --jg-gold-dim: #a06929;
    --jg-gold-lt:  #f0e0c0;
    --jg-ivory:    #fdfaf3;
    --jg-cream:    #f6efe2;
    --jg-ink:      #11231d;
    --jg-muted:    #6b746f;
    --jg-line:     #e6dbc6;
    --jg-serif:    'Fraunces', 'Cormorant Garamond', Georgia, serif;
    --jg-display:  'Cormorant Garamond', 'Fraunces', Georgia, serif;
    --jg-sans:     'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif;
    --jg-shadow:   0 30px 70px -18px rgba(12, 34, 25, 0.45), 0 10px 26px -12px rgba(12, 34, 25, 0.3);
  }

  /* ── Launcher ─────────────────────────────────────────────────────────── */

  .jg-launcher {
    position: fixed;
    right: 18px;
    bottom: 18px;
    z-index: 96;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    font-family: var(--jg-sans);
    animation: jgLauncherIn 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .jg-launcher-label {
    display: inline-flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 1px;
    padding: 9px 15px;
    border-radius: 999px;
    background: rgba(253, 250, 243, 0.96);
    border: 1px solid var(--jg-line);
    box-shadow: 0 10px 24px -12px rgba(12, 34, 25, 0.4);
    backdrop-filter: blur(8px);
    opacity: 0;
    transform: translateX(14px) scale(0.94);
    transform-origin: right center;
    transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    pointer-events: none;
  }

  .jg-launcher-label strong {
    font-size: 12.5px;
    font-weight: 700;
    letter-spacing: 0.2px;
    color: var(--jg-deep);
    white-space: nowrap;
  }

  .jg-launcher-label span {
    font-size: 10px;
    letter-spacing: 0.9px;
    text-transform: uppercase;
    color: var(--jg-gold-dim);
    white-space: nowrap;
  }

  .jg-medallion {
    position: relative;
    width: 62px;
    height: 62px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background:
      radial-gradient(circle at 30% 25%, #235642 0%, var(--jg-deep) 55%, var(--jg-deep-2) 100%);
    box-shadow:
      0 0 0 1.5px rgba(200, 152, 74, 0.9),
      0 0 0 6px rgba(200, 152, 74, 0.12),
      0 16px 34px -12px rgba(12, 34, 25, 0.6);
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease;
  }

  /* Slow gold sweep around the medallion — the "lamp glow" of the concierge. */
  .jg-medallion::before {
    content: '';
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    background: conic-gradient(
      from 0deg,
      rgba(200, 152, 74, 0) 0deg,
      rgba(200, 152, 74, 0.55) 70deg,
      rgba(240, 224, 192, 0.9) 110deg,
      rgba(200, 152, 74, 0) 190deg,
      rgba(200, 152, 74, 0) 360deg
    );
    animation: jgHalo 6s linear infinite;
    z-index: -1;
  }

  /* Gentle outward pulse, so the widget quietly announces itself. */
  .jg-medallion::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 1px solid rgba(200, 152, 74, 0.55);
    animation: jgPing 3.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }

  .jg-medallion img {
    width: 40px;
    height: 40px;
    object-fit: contain;
    border-radius: 50%;
    background: #fff;
    padding: 3px;
  }

  .jg-launcher:hover .jg-medallion,
  .jg-launcher:focus-visible .jg-medallion {
    transform: translateY(-3px) scale(1.04);
    box-shadow:
      0 0 0 1.5px rgba(200, 152, 74, 1),
      0 0 0 9px rgba(200, 152, 74, 0.16),
      0 22px 40px -14px rgba(12, 34, 25, 0.65);
  }

  .jg-launcher:hover .jg-launcher-label,
  .jg-launcher:focus-visible .jg-launcher-label {
    opacity: 1;
    transform: translateX(0) scale(1);
  }

  .jg-launcher:focus-visible { outline: none; }

  /* Unread ping on the launcher */
  .jg-launcher-dot {
    position: absolute;
    top: 2px;
    right: 2px;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: linear-gradient(140deg, #f0e0c0, var(--jg-gold));
    border: 2px solid var(--jg-ivory);
    box-shadow: 0 2px 6px rgba(12, 34, 25, 0.4);
  }

  /* ── First-visit nudge ────────────────────────────────────────────────── */

  .jg-nudge {
    position: fixed;
    right: 20px;
    bottom: 94px;
    z-index: 96;
    width: min(268px, calc(100vw - 44px));
    padding: 14px 16px 15px;
    border-radius: 18px 18px 6px 18px;
    background: rgba(253, 250, 243, 0.98);
    border: 1px solid var(--jg-line);
    box-shadow: var(--jg-shadow);
    font-family: var(--jg-sans);
    text-align: left;
    animation: jgNudgeIn 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .jg-nudge-open {
    display: block;
    width: 100%;
    padding: 0;
    border: 0;
    background: transparent;
    text-align: left;
    font-family: inherit;
    cursor: pointer;
  }

  .jg-nudge::before {
    content: '';
    position: absolute;
    inset: 0 auto 0 0;
    width: 3px;
    border-radius: 18px 0 0 18px;
    background: linear-gradient(180deg, var(--jg-gold), rgba(200, 152, 74, 0));
  }

  .jg-nudge-title {
    display: block;
    font-family: var(--jg-display);
    font-size: 17px;
    font-weight: 600;
    color: var(--jg-deep);
    letter-spacing: 0.2px;
  }

  .jg-nudge-text {
    display: block;
    margin-top: 3px;
    font-size: 12.5px;
    line-height: 1.5;
    color: var(--jg-muted);
  }

  .jg-nudge-close {
    position: absolute;
    top: 6px;
    right: 8px;
    width: 22px;
    height: 22px;
    border: 0;
    border-radius: 50%;
    background: transparent;
    color: var(--jg-muted);
    font-size: 15px;
    line-height: 1;
    cursor: pointer;
  }

  .jg-nudge-close:hover { background: rgba(22, 60, 49, 0.08); color: var(--jg-deep); }

  /* ── Panel ────────────────────────────────────────────────────────────── */

  .jg-panel {
    position: fixed;
    right: 18px;
    bottom: 18px;
    z-index: 97;
    display: flex;
    flex-direction: column;
    width: min(388px, calc(100vw - 32px));
    height: min(648px, calc(100vh - 40px));
    border-radius: 26px;
    overflow: hidden;
    background: var(--jg-ivory);
    border: 1px solid rgba(200, 152, 74, 0.34);
    box-shadow: var(--jg-shadow);
    font-family: var(--jg-sans);
    transform-origin: bottom right;
    animation: jgPanelIn 0.46s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .jg-panel.is-closing { animation: jgPanelOut 0.24s ease forwards; }

  /* ── Header ───────────────────────────────────────────────────────────── */

  .jg-header {
    position: relative;
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 15px 14px 15px 17px;
    background:
      radial-gradient(120% 140% at 88% -20%, rgba(200, 152, 74, 0.34) 0%, rgba(200, 152, 74, 0) 58%),
      linear-gradient(135deg, var(--jg-deep) 0%, #12332a 48%, var(--jg-deep-2) 100%);
    color: #fff;
    overflow: hidden;
  }

  /* Faint temple-arch silhouettes: the Ujjain character, kept as a whisper. */
  .jg-header::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='60' viewBox='0 0 120 60'%3E%3Cg fill='none' stroke='%23c8984a' stroke-width='1' opacity='0.5'%3E%3Cpath d='M10 60V32a10 10 0 0 1 20 0v28M20 22v-8'/%3E%3Cpath d='M50 60V26a14 14 0 0 1 28 0v34M64 12V2'/%3E%3Cpath d='M96 60V36a8 8 0 0 1 16 0v24M104 28v-6'/%3E%3C/g%3E%3C/svg%3E");
    background-size: 120px 60px;
    background-position: right bottom;
    background-repeat: repeat-x;
    opacity: 0.16;
    pointer-events: none;
  }

  .jg-header::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 1px;
    background: linear-gradient(90deg, rgba(200, 152, 74, 0) 0%, rgba(200, 152, 74, 0.85) 50%, rgba(200, 152, 74, 0) 100%);
  }

  .jg-header-badge {
    position: relative;
    flex: 0 0 auto;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: rgba(253, 250, 243, 0.1);
    box-shadow: 0 0 0 1px rgba(200, 152, 74, 0.7), 0 0 0 5px rgba(200, 152, 74, 0.1);
  }

  .jg-header-badge img {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    object-fit: contain;
    background: #fff;
    padding: 2px;
  }

  .jg-header-copy { position: relative; flex: 1 1 auto; min-width: 0; }

  .jg-header-title {
    font-family: var(--jg-serif);
    font-size: 15.5px;
    font-weight: 600;
    letter-spacing: 0.3px;
    line-height: 1.25;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .jg-header-status {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 3px;
    font-size: 11px;
    letter-spacing: 0.35px;
    color: rgba(253, 250, 243, 0.72);
  }

  .jg-status-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #6ee7b7;
    box-shadow: 0 0 0 0 rgba(110, 231, 183, 0.6);
    animation: jgStatus 2.6s ease-out infinite;
  }

  .jg-header-actions { position: relative; display: flex; gap: 4px; }

  .jg-icon-btn {
    width: 30px;
    height: 30px;
    border: 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: rgba(253, 250, 243, 0.1);
    color: rgba(253, 250, 243, 0.9);
    font-size: 15px;
    line-height: 1;
    cursor: pointer;
    transition: background 0.2s ease, transform 0.2s ease;
  }

  .jg-icon-btn:hover { background: rgba(200, 152, 74, 0.4); transform: translateY(-1px); }

  /* ── Conversation body ────────────────────────────────────────────────── */

  .jg-body {
    flex: 1 1 auto;
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: 18px 16px 8px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    background:
      radial-gradient(60% 40% at 50% 0%, rgba(200, 152, 74, 0.09) 0%, rgba(200, 152, 74, 0) 70%),
      radial-gradient(50% 30% at 100% 100%, rgba(29, 102, 80, 0.07) 0%, rgba(29, 102, 80, 0) 70%),
      var(--jg-ivory);
    scrollbar-width: thin;
    scrollbar-color: rgba(200, 152, 74, 0.45) transparent;
  }

  /* The body is a column flex container, so its children would otherwise shrink
     to fit instead of scrolling. Cards that set overflow:hidden lose the
     automatic min-height that normally protects them, so the welcome card was
     being squashed and cropping its own greeting on shorter screens. */
  .jg-body > * { flex-shrink: 0; }

  .jg-body::-webkit-scrollbar { width: 6px; }
  .jg-body::-webkit-scrollbar-thumb {
    background: rgba(200, 152, 74, 0.4);
    border-radius: 999px;
  }

  /* ── The opening ceremony ─────────────────────────────────────────────── */

  .jg-welcome {
    position: relative;
    padding: 22px 18px 20px;
    border-radius: 20px;
    text-align: center;
    background: linear-gradient(168deg, #ffffff 0%, var(--jg-ivory) 55%, var(--jg-cream) 100%);
    border: 1px solid rgba(200, 152, 74, 0.35);
    box-shadow: 0 14px 30px -20px rgba(12, 34, 25, 0.5);
    overflow: hidden;
    animation: jgRise 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  /* A slow shimmer crossing the welcome card once it appears. */
  .jg-welcome::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 45%;
    background: linear-gradient(100deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.75) 50%, rgba(255, 255, 255, 0) 100%);
    animation: jgShimmer 3.4s ease-in-out 0.7s 2;
    pointer-events: none;
  }

  .jg-welcome-greeting {
    font-family: var(--jg-display);
    font-size: 27px;
    font-weight: 700;
    letter-spacing: 0.4px;
    background: linear-gradient(100deg, var(--jg-gold-dim), var(--jg-gold) 45%, #e2be7c 75%, var(--jg-gold-dim));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }

  .jg-welcome-title {
    margin-top: 7px;
    font-family: var(--jg-serif);
    font-size: 17px;
    font-weight: 600;
    color: var(--jg-deep);
    letter-spacing: 0.2px;
  }

  .jg-welcome-tagline {
    margin-top: 3px;
    font-family: var(--jg-display);
    font-size: 14px;
    font-style: italic;
    color: var(--jg-gold-dim);
    letter-spacing: 0.3px;
  }

  .jg-ornament {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    margin: 13px auto 12px;
    width: 74%;
    color: var(--jg-gold);
  }

  .jg-ornament span {
    flex: 1 1 auto;
    height: 1px;
    background: linear-gradient(90deg, rgba(200, 152, 74, 0), rgba(200, 152, 74, 0.75), rgba(200, 152, 74, 0));
  }

  .jg-ornament i {
    width: 6px;
    height: 6px;
    transform: rotate(45deg);
    background: var(--jg-gold);
    border-radius: 1px;
  }

  .jg-welcome-intro {
    font-size: 13.5px;
    line-height: 1.62;
    color: #3f4a45;
    white-space: pre-line;
  }

  /* ── Quick-access menu ────────────────────────────────────────────────── */

  .jg-menu-label {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 2px 2px -4px;
    font-size: 10.5px;
    letter-spacing: 1.3px;
    text-transform: uppercase;
    color: var(--jg-gold-dim);
    font-weight: 700;
  }

  .jg-menu-label::after {
    content: '';
    flex: 1 1 auto;
    height: 1px;
    background: linear-gradient(90deg, rgba(200, 152, 74, 0.4), rgba(200, 152, 74, 0));
  }

  .jg-menu {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 9px;
  }

  .jg-menu-item {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 11px 11px;
    border-radius: 15px;
    border: 1px solid var(--jg-line);
    background: linear-gradient(160deg, #ffffff 0%, var(--jg-ivory) 100%);
    text-align: left;
    cursor: pointer;
    font-family: var(--jg-sans);
    transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease, box-shadow 0.25s ease;
    animation: jgRise 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .jg-menu-item:hover {
    transform: translateY(-2px);
    border-color: rgba(200, 152, 74, 0.65);
    box-shadow: 0 12px 22px -16px rgba(12, 34, 25, 0.65);
  }

  .jg-menu-emoji {
    flex: 0 0 auto;
    width: 32px;
    height: 32px;
    border-radius: 10px;
    display: grid;
    place-items: center;
    font-size: 16px;
    background: linear-gradient(150deg, rgba(200, 152, 74, 0.16), rgba(29, 102, 80, 0.1));
  }

  .jg-menu-copy { min-width: 0; }

  .jg-menu-copy strong {
    display: block;
    font-size: 12.5px;
    font-weight: 700;
    color: var(--jg-deep);
    letter-spacing: 0.1px;
  }

  .jg-menu-copy span {
    display: block;
    font-size: 10.5px;
    color: var(--jg-muted);
    margin-top: 1px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* ── Messages ─────────────────────────────────────────────────────────── */

  .jg-msg {
    display: flex;
    gap: 9px;
    max-width: 100%;
    animation: jgRise 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .jg-msg.guest { justify-content: flex-end; }

  .jg-avatar {
    flex: 0 0 auto;
    width: 27px;
    height: 27px;
    border-radius: 50%;
    object-fit: contain;
    background: #fff;
    padding: 2px;
    border: 1px solid rgba(200, 152, 74, 0.45);
    align-self: flex-end;
    margin-bottom: 2px;
  }

  .jg-bubble {
    position: relative;
    max-width: 84%;
    padding: 11px 14px 12px;
    font-size: 13.4px;
    line-height: 1.6;
    letter-spacing: 0.05px;
    white-space: pre-line;
    word-break: break-word;
  }

  .jg-msg.host .jg-bubble {
    border-radius: 16px 16px 16px 5px;
    background: #ffffff;
    color: #2b3733;
    border: 1px solid var(--jg-line);
    box-shadow: 0 8px 20px -16px rgba(12, 34, 25, 0.55);
  }

  .jg-msg.host .jg-bubble::before {
    content: '';
    position: absolute;
    left: 0;
    top: 12px;
    bottom: 12px;
    width: 2.5px;
    border-radius: 3px;
    background: linear-gradient(180deg, var(--jg-gold), rgba(200, 152, 74, 0.15));
  }

  .jg-msg.guest .jg-bubble {
    border-radius: 16px 16px 5px 16px;
    background: linear-gradient(140deg, var(--jg-teal) 0%, var(--jg-deep) 100%);
    color: #f7f4ec;
    box-shadow: 0 10px 22px -16px rgba(12, 34, 25, 0.8);
  }

  .jg-bubble b { font-weight: 700; color: var(--jg-deep); }
  .jg-msg.guest .jg-bubble b { color: #fff; }

  .jg-time {
    display: block;
    margin-top: 6px;
    font-size: 9.5px;
    letter-spacing: 0.5px;
    opacity: 0.5;
  }

  /* ── Typing indicator ─────────────────────────────────────────────────── */

  .jg-typing {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 12px 15px;
    border-radius: 16px 16px 16px 5px;
    background: #fff;
    border: 1px solid var(--jg-line);
    box-shadow: 0 8px 20px -16px rgba(12, 34, 25, 0.55);
  }

  .jg-typing-dots { display: inline-flex; gap: 4px; }

  .jg-typing-dots i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--jg-gold);
    animation: jgDot 1.25s ease-in-out infinite;
  }

  .jg-typing-dots i:nth-child(2) { animation-delay: 0.16s; }
  .jg-typing-dots i:nth-child(3) { animation-delay: 0.32s; }

  .jg-typing-text {
    font-size: 11px;
    letter-spacing: 0.3px;
    color: var(--jg-muted);
  }

  /* ── Chips & actions ──────────────────────────────────────────────────── */

  .jg-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    padding-left: 36px;
    animation: jgRise 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .jg-chip {
    padding: 7px 13px;
    border-radius: 999px;
    border: 1px solid rgba(200, 152, 74, 0.45);
    background: rgba(255, 255, 255, 0.9);
    color: var(--jg-deep);
    font-family: var(--jg-sans);
    font-size: 11.8px;
    font-weight: 600;
    letter-spacing: 0.1px;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease, transform 0.2s ease, border-color 0.2s ease;
  }

  .jg-chip:hover {
    background: linear-gradient(140deg, var(--jg-teal), var(--jg-deep));
    border-color: transparent;
    color: #fff;
    transform: translateY(-1px);
  }

  .jg-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 7px;
    padding-left: 36px;
  }

  .jg-action {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    border-radius: 999px;
    border: 0;
    background: linear-gradient(140deg, var(--jg-gold) 0%, var(--jg-gold-dim) 100%);
    color: #fff;
    font-family: var(--jg-sans);
    font-size: 11.8px;
    font-weight: 700;
    letter-spacing: 0.2px;
    text-decoration: none;
    cursor: pointer;
    box-shadow: 0 10px 20px -14px rgba(160, 105, 41, 0.9);
    transition: transform 0.2s ease, filter 0.2s ease;
  }

  .jg-action:hover { transform: translateY(-1px); filter: brightness(1.06); }
  .jg-action.is-wa { background: linear-gradient(140deg, #24996b 0%, #14684a 100%); }
  .jg-action.is-map { background: linear-gradient(140deg, var(--jg-teal) 0%, var(--jg-deep) 100%); }

  /* ── Composer ─────────────────────────────────────────────────────────── */

  .jg-composer {
    flex: 0 0 auto;
    padding: 12px 14px calc(12px + env(safe-area-inset-bottom, 0px));
    background: linear-gradient(180deg, rgba(253, 250, 243, 0) 0%, var(--jg-ivory) 24%);
    border-top: 1px solid rgba(200, 152, 74, 0.22);
  }

  .jg-composer-row {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    padding: 6px 6px 6px 15px;
    border-radius: 22px;
    background: #fff;
    border: 1px solid var(--jg-line);
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
  }

  .jg-composer-row:focus-within {
    border-color: rgba(200, 152, 74, 0.75);
    box-shadow: 0 0 0 3px rgba(200, 152, 74, 0.14);
  }

  .jg-input {
    flex: 1 1 auto;
    border: 0;
    outline: none;
    resize: none;
    max-height: 96px;
    padding: 8px 0;
    font-family: var(--jg-sans);
    font-size: 13.4px;
    line-height: 1.5;
    color: var(--jg-ink);
    background: transparent;
  }

  .jg-input::placeholder { color: #a6aeaa; }

  .jg-send {
    flex: 0 0 auto;
    width: 36px;
    height: 36px;
    border: 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: linear-gradient(140deg, var(--jg-teal) 0%, var(--jg-deep) 100%);
    color: #fff;
    cursor: pointer;
    transition: transform 0.2s ease, opacity 0.2s ease, box-shadow 0.2s ease;
    box-shadow: 0 10px 20px -14px rgba(12, 34, 25, 0.9);
  }

  .jg-send:hover:not(:disabled) { transform: translateY(-1px) scale(1.04); }
  .jg-send:disabled { opacity: 0.4; cursor: default; }

  .jg-footnote {
    margin-top: 8px;
    text-align: center;
    font-size: 9.8px;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: #a3aca7;
  }

  .jg-footnote b { color: var(--jg-gold-dim); font-weight: 700; }

  /* ── Site FABs: make room for the concierge, and hide behind the panel ── */

  .whatsapp-fab { bottom: 94px !important; }
  .back-to-top { bottom: 166px !important; }

  body.jg-open .whatsapp-fab,
  body.jg-open .back-to-top {
    opacity: 0;
    pointer-events: none;
    transform: translateY(10px);
    transition: opacity 0.25s ease, transform 0.25s ease;
  }

  /* ── Motion ───────────────────────────────────────────────────────────── */

  @keyframes jgPanelIn {
    from { opacity: 0; transform: translateY(26px) scale(0.94); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  @keyframes jgPanelOut {
    from { opacity: 1; transform: translateY(0) scale(1); }
    to   { opacity: 0; transform: translateY(18px) scale(0.96); }
  }

  @keyframes jgLauncherIn {
    from { opacity: 0; transform: translateY(24px) scale(0.8); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  @keyframes jgNudgeIn {
    from { opacity: 0; transform: translateY(12px) scale(0.96); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  @keyframes jgRise {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes jgHalo {
    to { transform: rotate(360deg); }
  }

  @keyframes jgPing {
    0%       { transform: scale(1); opacity: 0.7; }
    70%, 100% { transform: scale(1.45); opacity: 0; }
  }

  @keyframes jgStatus {
    0%   { box-shadow: 0 0 0 0 rgba(110, 231, 183, 0.55); }
    70%  { box-shadow: 0 0 0 7px rgba(110, 231, 183, 0); }
    100% { box-shadow: 0 0 0 0 rgba(110, 231, 183, 0); }
  }

  @keyframes jgDot {
    0%, 60%, 100% { transform: translateY(0); opacity: 0.45; }
    30%           { transform: translateY(-4px); opacity: 1; }
  }

  @keyframes jgShimmer {
    from { transform: translateX(-160%) skewX(-14deg); }
    to   { transform: translateX(330%) skewX(-14deg); }
  }

  /* ── Mobile: a full-height sheet ──────────────────────────────────────── */

  @media (max-width: 560px) {
    /* The sheet is pinned to the *visual* viewport, not the layout viewport:
       --jg-vvh / --jg-vvtop are written by the widget from visualViewport, so
       when the keyboard opens the sheet shrinks above it instead of sliding
       the composer out of reach. The dvh values are the no-JS fallback. */
    .jg-panel {
      left: 0;
      right: 0;
      top: var(--jg-vvtop, 0px);
      bottom: auto;
      width: 100%;
      height: var(--jg-vvh, 100dvh);
      max-height: var(--jg-vvh, 100dvh);
      border-radius: 22px 22px 0 0;
      border-left: 0;
      border-right: 0;
      border-bottom: 0;
      transform-origin: bottom center;
    }

    /* Below 16px, iOS Safari zooms the whole page in on focus — and the guest
       is left pinch-zoomed out of the layout after the keyboard closes. */
    .jg-input { font-size: 16px; }

    .jg-medallion { width: 56px; height: 56px; }
    .jg-medallion img { width: 36px; height: 36px; }
    .jg-launcher-label { display: none; }
    .jg-launcher { right: 15px; bottom: 15px; }
    .jg-nudge { right: 15px; bottom: 84px; }
    .whatsapp-fab { bottom: 86px !important; }
    .back-to-top { bottom: 154px !important; }
    .jg-menu { grid-template-columns: 1fr; }
    .jg-bubble { max-width: 88%; font-size: 14px; }
    .jg-chips, .jg-actions { padding-left: 0; }
  }

  @media (prefers-reduced-motion: reduce) {
    .jg-panel,
    .jg-launcher,
    .jg-nudge,
    .jg-msg,
    .jg-chips,
    .jg-menu-item,
    .jg-welcome { animation: none !important; }

    .jg-medallion::before,
    .jg-medallion::after,
    .jg-welcome::after,
    .jg-status-dot { animation: none !important; }

    .jg-typing-dots i { animation-duration: 2.4s; }
  }
`;
