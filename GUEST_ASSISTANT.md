# JinAagam Guest Assistant

A digital host for the JinAagam Homestay website — a floating concierge that greets
visitors with **Jai Mahakal 🙏** and answers questions about the stay, food, house
rules, Ujjain temples and getting around, in English or Hinglish.

**It is free to run, forever.** No API key, no subscription, no per-message cost, and
nothing that can expire or change its pricing. Every answer is generated on the
visitor's own device from the knowledge in this repository.

## How it answers

Three steps, in order:

1. **Intent match** (`src/app/chatbot/engine.js`) — recognises what the guest is asking
   and replies from `src/app/chatbot/knowledge.js`. Instant, and factually locked to
   what the host actually said.
2. **Typo-tolerant pass** — if nothing matched, every word is compared again with a
   character or two of slack. "chekin", "brekfast", "geyzer", "mahakaal", "harsidhi"
   and "washroon" all still get real answers.
3. **Host handoff** — anything left over opens WhatsApp with the guest's own question
   already typed in, plus "did you mean" suggestions. An unanswered question becomes a
   conversation with you instead of a lost visitor.

Of the 60 questions in the original brief, **59 are answered locally**. The one that
isn't is "tell me a joke about Ujjain" — which should go to a human anyway.

## Optional: adding AI on top

You do not need this — but if you want free-form answers for unusual questions,
[api/chat.js](api/chat.js) supports three providers. Set **one** key in Vercel →
Settings → Environment Variables and redeploy.

| Provider | Env var | Cost |
| --- | --- | --- |
| **Google Gemini** | `GEMINI_API_KEY` | **Free tier** — get a key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey) |
| OpenAI | `OPENAI_API_KEY` | Paid only, no free tier |
| Claude | `ANTHROPIC_API_KEY` | Paid, ~₹1 per question |

Whichever key is present is used. If more than one is set, `ASSISTANT_PROVIDER`
(`gemini` \| `openai` \| `claude`) decides. Model overrides: `GEMINI_MODEL`,
`OPENAI_MODEL`.

### Gemini free tier — what to expect

The free tier is rate-limited (requests per minute and per day). When the limit is
hit the endpoint returns 429 and the guest gets the WhatsApp handoff instead — the
chatbot never breaks, it just falls back to what it already does well. Because the
local engine handles almost everything, very few questions ever reach the API.

Gemini's free-tier model names change over time, so the endpoint tries
`gemini-2.5-flash`, then `gemini-2.0-flash`, then `gemini-flash-latest`, and
remembers whichever one your key accepts. To see exactly what your key can use:

```bash
curl -H "x-goog-api-key: YOUR_KEY" https://generativelanguage.googleapis.com/v1beta/models
```

Then pin it with `GEMINI_MODEL` if you like.

Until a key exists, the website probes the endpoint once, sees it isn't configured,
and stays fully local for the rest of the visit. Nothing looks broken and nothing is
charged.

## Editing what it says

| To change | Edit |
| --- | --- |
| Any property fact (timings, prices, distances, rules) | `src/app/chatbot/knowledge.js` |
| Wording of an answer, or how a question is recognised | `src/app/chatbot/engine.js` |
| The six quick-access buttons | `QUICK_MENU` in `src/app/chatbot/knowledge.js` |
| Colours, animation, layout | `src/app/chatbot/assistantStyles.js` |
| Welcome card text | `WELCOME` at the bottom of `src/app/chatbot/engine.js` |

If you turn the AI layer on, the `PROPERTY_FACTS` block in `api/chat.js` carries its own
copy of the facts (it runs on the server, so it cannot import the website's module) —
keep the two in sync when a price or timing changes.

### Adding a new answer

Add an entry to `INTENTS` in `engine.js`:

```js
{
  id: 'laundry',
  cat: 'during',
  patterns: [/laundry|washing machine|kapde dhona/],
  en: `Laundry can be arranged — please ask the host.`,
  hi: `Laundry arrange ho jati hai — host se bata dijiye.`,
  chips: ['Are towels provided?'],
}
```

Matching is scored by how much of the question a pattern matches, so longer and more
specific patterns win automatically. `weight` (default `1`) nudges an intent up or down
when two topics collide.

To make the new answer typo-tolerant too, add its keywords to `INTENT_TERMS`:

```js
laundry: ['laundry', 'clothes', 'ironing', 'dhobi'],
```

## Privacy

The Wi-Fi password is never given out. Asking for it — in English or Hinglish — returns
a polite reply that credentials are shared with confirmed guests via the House Manual
or the host. The password is not stored anywhere in this codebase.

The assistant also never quotes a room tariff: pricing depends on dates and guest count,
so those questions are routed to the host on WhatsApp or a call.

## Language

The guest's language is detected per message and remembered across the conversation, so
"Check-in kab hai?" gets a Hinglish reply and "What time is check-in?" gets an English
one. Every answer carries both an `en` and a `hi` version, and the suggestion chips are
translated too.
