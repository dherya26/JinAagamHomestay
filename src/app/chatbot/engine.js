/**
 * The brain behind the JinAagam Guest Assistant.
 *
 * This engine answers on its own — no API, no key, no running cost. It recognises
 * the intent, detects whether the guest is writing English or Hinglish, and replies
 * from `knowledge.js`, so every answer is instant and factually locked to what the
 * host actually told us. Misspelt questions get a second, typo-tolerant pass.
 *
 * Whatever it still cannot place is handed to the host on WhatsApp with the guest's
 * own words. (An AI endpoint can be switched on as an optional extra — see
 * GUEST_ASSISTANT.md — but nothing here depends on it.)
 */

import {
  AARTI_TIMINGS,
  DURING_STAY,
  EMERGENCY,
  FOOD,
  HOUSE_RULES,
  JINAAGAM,
  PLACES,
  RESTAURANTS,
  STAY,
  TRANSPORT,
} from './knowledge';

/* ────────────────────────────────────────────────────────────────────────────
   Language
   ──────────────────────────────────────────────────────────────────────────── */

// Words that mark a sentence as Hindi/Hinglish even when typed in Roman script.
const HINGLISH_MARKERS = [
  'kab', 'kya', 'kyu', 'kyun', 'kaise', 'kaisa', 'kaha', 'kahan', 'kitna', 'kitni', 'kitne',
  'hai', 'hain', 'ho', 'hoga', 'hogi', 'tha', 'thi', 'nahi', 'nahin', 'haan', 'ji',
  'dur', 'door', 'paas', 'chahiye', 'milega', 'milegi', 'mil', 'sakta', 'sakte', 'sakti',
  'karna', 'karne', 'karta', 'jana', 'jaana', 'aana', 'aayenge', 'jayenge', 'pahuch', 'pahunch',
  'batao', 'bataye', 'bataiye', 'bata', 'khana', 'nashta', 'nasta', 'pani', 'paani',
  'kamra', 'kamre', 'ghar', 'mandir', 'bhai', 'aap', 'hum', 'mera', 'meri', 'mere', 'apna',
  'mujhe', 'humein', 'hume', 'krna', 'lagega', 'lagegi', 'rehna', 'rukna',
];

const DEVANAGARI = /[ऀ-ॿ]/;

export function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[‘’“”]/g, "'")
    .replace(/[^\p{L}\p{N}\s'?.-]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Returns 'hi' for Hinglish/Hindi, 'en' otherwise. Short follow-ups ("aur?",
 * "ok") carry no signal, so the caller's `previous` language is kept — that is
 * what makes the conversation feel like it stays in one language.
 */
export function detectLanguage(text, previous = 'en') {
  const raw = String(text || '');
  if (DEVANAGARI.test(raw)) return 'hi';

  // Trailing punctuation must come off, or the only Hindi word in
  // "tempo traveller ki parking hai?" reads as "hai?" and is missed.
  const words = normalize(raw)
    .split(' ')
    .map((w) => w.replace(/[?.,'-]+$/, ''))
    .filter(Boolean);
  if (!words.length) return previous;

  const hits = words.filter((w) => HINGLISH_MARKERS.includes(w)).length;
  if (hits >= 1 && words.length <= 3) return 'hi';
  if (hits >= 1) return 'hi';
  if (words.length <= 2) return previous;
  return 'en';
}

/* ────────────────────────────────────────────────────────────────────────────
   Small formatting helpers — answers stay short, so these stay simple
   ──────────────────────────────────────────────────────────────────────────── */

const list = (items) => items.map((item) => `• ${item}`).join('\n');
const inline = (items) => items.join(', ');

const CALL = { type: 'call', label: 'Call host' };
const WHATSAPP = { type: 'whatsapp', label: 'WhatsApp' };
const MAP = { type: 'map', label: 'Open in Maps' };

/* ────────────────────────────────────────────────────────────────────────────
   Intents

   Scoring: every pattern that matches contributes the length of the text it
   matched, multiplied by the intent weight. Longer, more specific matches
   therefore beat generic single words without any hand-tuned priority list.
   ──────────────────────────────────────────────────────────────────────────── */

const INTENTS = [
  {
    id: 'wifi-password',
    cat: 'stay',
    weight: 1.6,
    patterns: [/wi-?fi\s*(ka)?\s*(password|pass|key|code)/, /(password|paasword|pasword)\s*(of|for|ka)?\s*wi-?fi/, /\bpassword\b/, /पासवर्ड/],
    en: `Wi-Fi is available throughout the homestay 📶\nThe password is private guest information — you'll find it in your House Manual after check-in, or the host can share it with you right away.`,
    hi: `Wi-Fi poore homestay me available hai 📶\nPassword sirf confirmed guests ko diya jata hai — check-in ke baad House Manual me mil jayega, ya host se turant le sakte hain.`,
    actions: [CALL],
    chips: ['Is Wi-Fi free?', 'What time is check-in?'],
  },
  {
    id: 'wifi',
    cat: 'stay',
    patterns: [/wi-?fi/, /internet/, /broadband/, /इंटरनेट/],
    en: `Yes — high-speed Wi-Fi is included and covers the whole home. It handles video calls, streaming and work comfortably.`,
    hi: `Ji haan — high-speed Wi-Fi poore ghar me hai aur bilkul free hai. Video calls, streaming aur work ke liye ekdum comfortable.`,
    chips: ['What amenities are available?', 'Is there power backup?'],
  },
  {
    id: 'checkin',
    cat: 'stay',
    weight: 1.2,
    patterns: [/check\s*-?\s*in/, /chek\s*in/, /arrival time/, /entry time/, /kab (aa|pahu|pahunch|aana)/],
    en: `Check-in is from **11:00 AM**.\nPlease carry an Aadhaar Card or another valid government ID. The host will be there to welcome you and help you settle in.\nEarly check-in is subject to availability.`,
    hi: `Check-in **11:00 AM** se hai.\nAadhaar Card ya koi valid government ID zaroor saath rakhein. Host aapko arrival par settle karne me help karenge.\nEarly check-in availability par depend karta hai.`,
    chips: ['What time is check-out?', 'What do I need at check-in?'],
  },
  {
    id: 'checkout',
    cat: 'stay',
    weight: 1.2,
    patterns: [/check\s*-?\s*out/, /chek\s*out/, /vacate/, /khali karna/],
    en: `Check-out is by **9:00 AM**.\nLate check-out is subject to availability — do mention it to the host a day earlier and we'll try our best.`,
    hi: `Check-out **9:00 AM** tak hota hai.\nLate check-out availability par depend karta hai — ek din pehle host ko bata dijiye, hum poori koshish karenge.`,
    chips: ['What should I do before check-out?', 'What time is check-in?'],
  },
  {
    id: 'id-proof',
    cat: 'stay',
    weight: 1.2,
    patterns: [/aadhaar|aadhar|adhar/, /id proof|identity proof|govt id|government id/, /what.*(need|carry|bring).*(check.?in|arrival)/, /documents?/, /kya (lana|laana|chahiye)/],
    en: `Please carry an **Aadhaar Card or another valid government ID** for every adult guest at check-in. That's all — the host handles the rest on arrival.`,
    hi: `Check-in par har adult guest ka **Aadhaar Card ya koi valid government ID** saath laana zaroori hai. Baaki sab host arrival par sambhal lenge.`,
    chips: ['What time is check-in?', 'What are the house rules?'],
  },
  {
    id: 'rooms',
    cat: 'stay',
    weight: 1.15,
    patterns: [/how many (bed)?rooms?/, /bedrooms?/, /how many beds?/, /\bbeds?\b/, /sofa/, /kitne (kamre|room|bed)/, /kamr[ae]/, /2\s*bhk|two bhk/, /sleeping/],
    en: `JinAagam is a full 2 BHK home, all yours:\n• **2 bedrooms** · **3 bathrooms**\n• **3 beds** + 1 sofa-cum-bed\n• Extra mattresses on request\nPlus a living area, kitchen, terrace and parking.`,
    hi: `JinAagam ek poora 2 BHK ghar hai, sirf aapke liye:\n• **2 bedroom** · **3 bathroom**\n• **3 bed** + 1 sofa-cum-bed\n• Extra gadde request par\nSaath me living area, kitchen, terrace aur parking bhi.`,
    chips: ['Are extra mattresses available?', 'Is it good for families?'],
  },
  {
    id: 'bathrooms',
    cat: 'stay',
    patterns: [/bathrooms?/, /washrooms?/, /toilets?/, /attached bath/],
    en: `There are **3 bathrooms**, with hot water available 24/7.`,
    hi: `Ghar me **3 bathroom** hain, aur hot water 24/7 available rehta hai.`,
    chips: ['How do I use the geyser?', 'Are towels provided?'],
  },
  {
    id: 'mattress',
    cat: 'stay',
    patterns: [/mattress|gadd[ae]|extra bed|additional bed|extra mattress/],
    en: `Yes — extra mattresses are available on request. Just let the host know how many guests are coming and we'll keep them ready.`,
    hi: `Ji haan — extra gadde request par mil jate hain. Host ko bas guest count bata dijiye, hum pehle se ready rakhenge.`,
    actions: [CALL],
    chips: ['How many bedrooms and beds?', 'Is it good for families?'],
  },
  {
    id: 'amenities',
    cat: 'stay',
    patterns: [/amenit/, /facilit/, /what.*(available|provided|offer)/, /suvidha/, /kya kya (hai|milta)/, /services/],
    en: `Here's what's waiting for you:\n${list(STAY.amenities)}`,
    hi: `Aapke liye ye sab ready hai:\n${list(['Air conditioning', 'High-speed Wi-Fi', 'Power backup (inverter)', 'Kitchen', '3 bathroom, 24/7 hot water', 'Terrace', 'Free parking'])}`,
    chips: ['Is parking available?', 'Can I use the kitchen?'],
  },
  {
    id: 'parking',
    cat: 'stay',
    patterns: [/parking/, /\bcar\b/, /vehicle/, /gaadi|gadi/, /scooter|bike/, /travell?er|tempo|\bvan\b/, /park (kar|karna|karein|karu)/],
    en: `Yes, free parking is available at the property — there's room for a car or even a Traveller 🚐`,
    hi: `Ji haan, property par free parking hai — car ho ya Traveller, dono ke liye jagah hai 🚐`,
    chips: ['How far is Mahakal Temple?', 'What amenities are available?'],
  },
  {
    id: 'ac-temp',
    cat: 'during',
    weight: 1.4,
    patterns: [/(ac|a\.c|air.?condition).*(temperature|temp|setting|degree|kitna|recommend)/, /(temperature|temp|degree).*(ac|a\.c|air.?condition)/],
    en: `We recommend **${DURING_STAY.acTemp}** — comfortable and gentle on the inverter.\n${DURING_STAY.acNote}`,
    hi: `Hum **${DURING_STAY.acTemp}** recommend karte hain — comfortable bhi rehta hai aur bijli bhi bachti hai.\nRoom se bahar jaate waqt AC band kar dijiye.`,
    chips: ['Is there power backup?', 'How do I use the geyser?'],
  },
  {
    id: 'ac',
    cat: 'stay',
    weight: 1.6, // "ac" is only two characters — without a nudge it never clears MIN_SCORE
    patterns: [/\bac\b|a\.c\./, /air.?condition/, /cooling/, /\bcooler\b/],
    en: `Yes, the homestay is air-conditioned. We recommend keeping it at ${DURING_STAY.acTemp}, and switching it off when you step out.`,
    hi: `Ji haan, homestay air-conditioned hai. ${DURING_STAY.acTemp} par rakhna best rehta hai, aur bahar jaate waqt band kar dijiye.`,
    chips: ['What AC temperature do you recommend?', 'What amenities are available?'],
  },
  {
    id: 'kitchen',
    cat: 'stay',
    weight: 1.1,
    patterns: [/kitchen/, /can i cook|cooking/, /rasoi/, /khana bana/, /induction|kettle|fridge|refrigerator/, /utensils?/],
    en: `Yes, the kitchen is yours to use. It has:\n${list(DURING_STAY.kitchenItems)}\n${DURING_STAY.kitchenNote}`,
    hi: `Ji haan, kitchen aap use kar sakte hain. Ismein hai:\n${list(['Cooking utensils', 'Plates & cutlery', 'Peene ka paani', 'Chai/Coffee ka saman', 'Namak, cheeni aur basic masale', 'Refrigerator', 'Induction', 'Electric kettle'])}\nUse ke baad bartan saaf kar dijiye aur gas/appliances band kar dijiye.`,
    chips: ['Is cleaning available?', 'Do you provide breakfast?'],
  },
  {
    id: 'family',
    cat: 'stay',
    patterns: [/famil(y|ies)/, /kids|children|child|bachch/, /parents|elderly|senior|buzurg/, /couple/, /safe for/],
    en: `Absolutely — JinAagam is a family home. A full 2 BHK with a living area, kitchen and terrace, in a quiet residential colony, with the host close by. Pilgrim families and elderly guests are very comfortable here.`,
    hi: `Bilkul — JinAagam ek family ghar hai. Poora 2 BHK, living area, kitchen aur terrace ke saath, ek shaant colony me, aur host hamesha paas me. Families aur elderly guests yahan bahut comfortable rehte hain.`,
    chips: ['How many bedrooms and beds?', 'What are the house rules?'],
  },
  {
    id: 'terrace',
    cat: 'stay',
    patterns: [/terrace|chhat|chat\b|rooftop/, /balcony/, /living area|hall\b|drawing room/],
    en: `Yes — there's a comfortable living area and an open terrace, lovely for morning tea before darshan.`,
    hi: `Ji haan — ek aaramdayak living area aur khuli terrace bhi hai, darshan se pehle subah ki chai ke liye perfect.`,
    chips: ['What amenities are available?', 'Do you provide breakfast?'],
  },
  {
    id: 'power-backup',
    cat: 'during',
    patterns: [/power ?(backup|cut|failure)/, /inverter/, /electricity|bijli/, /generator/, /light (chali|jaati)/],
    en: `Yes — an inverter supports the basic appliances, so your lights and fans keep running during a power cut.`,
    hi: `Ji haan — inverter lagaya hua hai jo basic appliances chalata hai. Bijli jaane par bhi light aur pankha chalte rehte hain.`,
    chips: ['What AC temperature do you recommend?', 'What amenities are available?'],
  },

  /* ── Food ─────────────────────────────────────────────────────────────── */
  {
    id: 'breakfast',
    cat: 'food',
    weight: 1.3,
    patterns: [/breakfast/, /nashta|nasta/, /subah ka khana/, /morning (tea|meal|food)/],
    en: `Breakfast is served **${FOOD.breakfastWindow}** and includes tea/coffee with one hot dish 🍵\nDo let the host know the night before so it's ready when you are.`,
    hi: `Nashta **${FOOD.breakfastWindow}** ke beech milta hai — chai/coffee ke saath ek garam dish 🍵\nEk raat pehle host ko bata dijiye, sab time par ready rahega.`,
    chips: ['How much is lunch or dinner?', 'What is included in breakfast?'],
  },
  {
    id: 'meals',
    cat: 'food',
    weight: 1.3,
    patterns: [/lunch|dinner/, /thali/, /meal (price|cost|rate|charge)/, /dopahar|raat ka khana/, /khane ka (rate|price|kitna)/],
    en: `Lunch or dinner is **${FOOD.mealPrice}**, freshly home-cooked 🍽️\nEach plate has ${inline(FOOD.mealIncludes).toLowerCase()}.\nPlease inform the host ${FOOD.notice}.`,
    hi: `Lunch ya dinner **${FOOD.mealPrice}** hai, bilkul ghar ka taza khana 🍽️\nHar thali me chapati, dal, chawal aur sabzi milti hai.\nKripya host ko kam se kam 1 ghanta pehle bata dijiye.`,
    chips: ['Do you provide breakfast?', 'How much notice do you need?'],
  },
  {
    id: 'food',
    cat: 'food',
    patterns: [/\bfood\b/, /meals?\b/, /khana|bhojan/, /do you (provide|serve|give) (food|meal)/, /tiffin/, /veg|vegetarian|jain food/, /can i order/],
    en: `Yes 😊 We serve freshly home-cooked vegetarian meals.\n• Breakfast: ${FOOD.breakfastWindow} — tea/coffee + one hot dish\n• Lunch / Dinner: ${FOOD.mealPrice} — ${inline(FOOD.mealIncludes).toLowerCase()}\nJust inform the host ${FOOD.notice}.`,
    hi: `Ji haan 😊 Hum ghar ka taza shudh shakahari khana serve karte hain.\n• Nashta: ${FOOD.breakfastWindow} — chai/coffee + ek garam dish\n• Lunch / Dinner: ${FOOD.mealPrice} — chapati, dal, chawal, sabzi\nBas host ko 1 ghanta pehle bata dijiye.`,
    chips: ['What time is breakfast?', 'How much is lunch or dinner?'],
  },
  {
    id: 'food-notice',
    cat: 'food',
    weight: 1.2,
    patterns: [/advance notice|how much notice|notice period/, /kitni der pehle|kitne time pehle/, /pehle (batana|bolna|inform)/, /how to order|order kaise/],
    en: `Just **1 hour in advance** is enough 🙂 Tell the host what you'd like and it'll be cooked fresh for you.`,
    hi: `Sirf **1 ghanta pehle** bata dijiye 🙂 Host ko batayein kya chahiye, taza banakar mil jayega.`,
    actions: [CALL],
    chips: ['How much is lunch or dinner?', 'Do you provide breakfast?'],
  },
  {
    id: 'restaurants',
    cat: 'food',
    patterns: [/restaurants?/, /where to eat|eating out|bahar khana/, /dhaba|cafe|rooftop/, /hotel me khana/],
    en: `A few good places our guests enjoy:\n${list(RESTAURANTS)}\nAll are a short drive from the homestay.`,
    hi: `Guests ko ye jagah pasand aati hain:\n${list(RESTAURANTS)}\nSabhi homestay se thodi hi door hain.`,
    chips: ['Do you provide breakfast?', 'How can I get a cab?'],
  },

  /* ── House rules ──────────────────────────────────────────────────────── */
  {
    id: 'rules',
    cat: 'rules',
    patterns: [/house rules?/, /\brules?\b/, /polic(y|ies)/, /niyam/, /what.?s (not )?allowed/],
    en: `A few simple things that keep the home peaceful:\n${list(HOUSE_RULES)}`,
    hi: `Ghar ko shaant aur comfortable rakhne ke liye kuch simple baatein:\n${list(['Ghar ka dhyan aur samman rakhein.', 'Sirf registered guests allowed hain, jab tak pehle se approve na ho.', 'Smoking aur drinking allowed nahi hai.', 'Party aur events allowed nahi hain.', 'Illegal activities bilkul mana hain.', 'Kisi nuksaan ki zimmedari guest ki hogi.', 'Quiet hours 10:00 PM – 7:00 AM — tez awaaz se bachein.'])}`,
    chips: ['What are the quiet hours?', 'Are pets allowed?'],
  },
  {
    id: 'smoking',
    cat: 'rules',
    weight: 1.2,
    patterns: [/smok(e|ing)/, /cigarette|sigret|cigrette/, /hookah|hukka/, /dhoomrapan/],
    en: `Smoking is not allowed inside the property 🙏 We keep JinAagam a smoke-free home for every guest.`,
    hi: `Property ke andar smoking allowed nahi hai 🙏 JinAagam ko hum sabhi guests ke liye smoke-free rakhte hain.`,
    chips: ['What are the house rules?', 'Can I drink alcohol?'],
  },
  {
    id: 'drinking',
    cat: 'rules',
    weight: 1.2,
    patterns: [/drink(ing)?\b/, /alcohol|liquor|sharab|daaru|beer|wine/],
    en: `Drinking is not permitted at the property 🙏 It's a family home in a quiet residential colony.`,
    hi: `Property par drinking allowed nahi hai 🙏 Ye ek family ghar hai, shaant residential colony me.`,
    chips: ['What are the house rules?', 'Can I smoke?'],
  },
  {
    id: 'party',
    cat: 'rules',
    weight: 1.2,
    patterns: [/part(y|ies)/, /\bevents?\b/, /celebration|function|gathering|\bdj\b/, /loud music/],
    en: `Parties and events aren't allowed 🙏 JinAagam is a quiet family home — but for a small family get-together, do talk to the host in advance.`,
    hi: `Party aur events allowed nahi hain 🙏 JinAagam ek shaant family ghar hai — chhote family gathering ke liye host se pehle baat kar lijiye.`,
    actions: [CALL],
    chips: ['What are the quiet hours?', 'What are the house rules?'],
  },
  {
    id: 'pets',
    cat: 'rules',
    patterns: [/\bpets?\b/, /\bdog\b|\bcat\b|kutta|billi/, /animal/],
    en: `We're sorry — pets aren't allowed at the moment, so we can keep the home hygienic for every guest 🙏`,
    hi: `Maaf kijiye — filhaal pets allowed nahi hain, taki ghar sabhi guests ke liye hygienic rahe 🙏`,
    chips: ['What are the house rules?', 'Is it good for families?'],
  },
  {
    id: 'quiet-hours',
    cat: 'rules',
    patterns: [/quiet hours?/, /noise|shor/, /night time rule/, /music/],
    en: `Quiet hours are **10:00 PM – 7:00 AM**. Please keep music and conversation soft during these hours — many guests leave early for Bhasma Aarti 🙏`,
    hi: `Quiet hours **10:00 PM – 7:00 AM** hain. Is samay music aur baatein dheemi rakhein — kai guests Bhasma Aarti ke liye jaldi nikalte hain 🙏`,
    chips: ['What are the house rules?', 'Mahakal aarti timings'],
  },
  {
    id: 'visitors',
    cat: 'rules',
    patterns: [/visitors?/, /friends? (can )?(come|visit|stay)/, /extra (people|guests?)/, /unregistered/, /guest la sakte/],
    en: `Only registered guests can stay at the property. If you'd like a visitor to come by, please check with the host in advance 🙏`,
    hi: `Sirf registered guests hi ruk sakte hain. Agar koi milne aa raha hai to host se pehle permission le lijiye 🙏`,
    actions: [CALL],
    chips: ['What are the house rules?', 'How can I contact the host?'],
  },

  /* ── During the stay ──────────────────────────────────────────────────── */
  {
    id: 'geyser',
    cat: 'during',
    weight: 1.3,
    patterns: [/geyser|geezer|gizer/, /hot water|garam pani|garam paani/, /water heater/, /shower/, /nahane/],
    en: `Hot water is available **24/7** ♨️\nFor the geyser: switch it on about **10 minutes before** your bath, and switch it off afterwards.`,
    hi: `Garam paani **24/7** available hai ♨️\nGeyser ko nahane se **10 minute pehle** on kijiye, aur baad me band kar dijiye.`,
    chips: ['Are towels provided?', 'How many bathrooms are there?'],
  },
  {
    id: 'towels',
    cat: 'during',
    weight: 1.2,
    patterns: [/towels?/, /tauliya|towel chahiye/, /napkin/, /bedsheet|linen/],
    en: `**${DURING_STAY.towels} fresh towels** are provided with the home. Extra towels can be arranged at ${DURING_STAY.extraTowelCharge}.`,
    hi: `Ghar me **${DURING_STAY.towels} fresh towel** milte hain. Extra towel ${DURING_STAY.extraTowelCharge} me arrange ho jate hain.`,
    actions: [CALL],
    chips: ['Is cleaning available?', 'How do I use the geyser?'],
  },
  {
    id: 'cleaning',
    cat: 'during',
    weight: 1.1,
    patterns: [/clean(ing|ed)?/, /housekeep/, /safai/, /room service/, /wash utensils|bartan/],
    en: `Yes — a cleaning service is available at **${DURING_STAY.cleaningCharge}**. Just tell the host when you'd like it done.`,
    hi: `Ji haan — cleaning service **${DURING_STAY.cleaningCharge}** me available hai. Host ko bas time bata dijiye.`,
    actions: [CALL],
    chips: ['Are towels provided?', 'Can I use the kitchen?'],
  },
  {
    id: 'checkout-steps',
    cat: 'during',
    weight: 1.3,
    patterns: [/before check.?out/, /check.?out (steps|process|karte waqt|se pehle)/, /what.*(do|to do).*(leaving|check.?out)/, /jaate waqt|nikalte waqt/, /return keys?|chabi/],
    en: `Before you leave, please:\n${list(DURING_STAY.checkoutSteps)}\nThat's it — safe travels 🙏`,
    hi: `Jaane se pehle kripya:\n${list(['Light, pankha, AC aur geyser band kar dein', 'Electrical appliances band kar dein', 'Darwaze aur khidkiyan lock kar dein', 'Chabi host ko de dein', 'Check-out ke baad host ko inform kar dein'])}\nBas itna hi — safe journey 🙏`,
    chips: ['What time is check-out?', 'How can I contact the host?'],
  },

  /* ── Explore Ujjain ───────────────────────────────────────────────────── */
  {
    id: 'places',
    cat: 'explore',
    weight: 1.2,
    patterns: [/\bplaces?\b/, /places? (to )?(visit|see|go)/, /nearby (places|attraction|temple)/, /attractions?/, /sightseeing|tourist/, /ghumne|dekhne|darshan ki jagah/, /(around|near)( the)? (here|homestay|property)/, /kya dekh/],
    en: `Ujjain is right at your doorstep 🛕\n${list(PLACES.slice(0, 6).map((p) => `${p.name} — ${p.km} · ${p.min}`))}\nISKCON, Bade Ganpati, Jantar Mantar and Kothi Palace are close by too.`,
    hi: `Ujjain bilkul aapke paas hai 🛕\n${list(PLACES.slice(0, 6).map((p) => `${p.hi} — ${p.km} · ${p.min}`))}\nISKCON, Bade Ganpati, Jantar Mantar aur Kothi Palace bhi paas me hain.`,
    chips: ['How far is Mahakal Temple?', 'Mahakal aarti timings'],
  },
  {
    id: 'aarti',
    cat: 'explore',
    weight: 1.3,
    patterns: [/aarti|arti/, /bhasma/, /darshan (time|timing)/, /temple (time|timing)/, /mandir ka time|मंदिर.*समय/, /pooja time/],
    en: `Mahakaleshwar aarti timings 🪔\n${list(AARTI_TIMINGS)}\nTimings can change on festivals — Bhasma Aarti needs a prior booking.`,
    hi: `Mahakaleshwar aarti timings 🪔\n${list(AARTI_TIMINGS)}\nTyoharon par timing badal sakti hai — Bhasma Aarti ke liye pehle booking karni hoti hai.`,
    chips: ['How far is Mahakal Temple?', 'How can I get a cab?'],
  },

  /* ── Transport ────────────────────────────────────────────────────────── */
  {
    id: 'cab',
    cat: 'transport',
    weight: 1.1,
    patterns: [/\bcabs?\b|\btaxis?\b/, /rapido|ola|uber/, /auto\b|rickshaw|e-?rickshaw/, /pick.?up|drop/, /how to (go|reach|travel)/, /kaise (jaye|jayen|pahuch)/],
    en: `Getting around is easy 🚕\n• ${inline(TRANSPORT.cabs)} all work well here\n• Autos are easy to find near the colony\nThe host is happy to arrange a local taxi for you — just ask.`,
    hi: `Aana-jaana bilkul aasan hai 🚕\n• ${inline(['Rapido', 'Ola', 'Local taxi'])} — sabhi yahan chalte hain\n• Auto colony ke paas aasani se mil jate hain\nHost aapke liye local taxi bhi arrange kar denge — bas bata dijiye.`,
    actions: [CALL],
    chips: ['How far is the railway station?', 'How far is Mahakal Temple?'],
  },
  {
    id: 'bus-stand',
    cat: 'transport',
    weight: 1.1,
    patterns: [/bus stand|bus stop|bus station/, /\bbus\b/],
    en: `Both bus stands are close:\n• Dewas Gate Bus Stand — 2.5 km · 7 minutes\n• Nanakheda Bus Stand — 3.9 km · 10 minutes`,
    hi: `Dono bus stand paas hi hain:\n• Dewas Gate Bus Stand — 2.5 km · 7 minute\n• Nanakheda Bus Stand — 3.9 km · 10 minute`,
    chips: ['How far is the railway station?', 'How can I get a cab?'],
  },
  {
    id: 'airport',
    cat: 'transport',
    patterns: [/airport|flight|indore airport|hawai adda/],
    en: `The nearest airport is at Indore. For the exact travel time on your date and help arranging a cab, the host will guide you personally 🙏`,
    hi: `Sabse paas ka airport Indore me hai. Aapki date ke hisaab se exact time aur cab arrange karne me host aapki poori help kar denge 🙏`,
    actions: [CALL],
    chips: ['How far is the railway station?', 'How can I get a cab?'],
  },

  /* ── Location, booking, help ──────────────────────────────────────────── */
  {
    id: 'address',
    cat: 'contact',
    weight: 1.2,
    patterns: [/address|pata\b/, /where (is|are) (the )?(you|it|homestay|property|jinaagam)/, /location/, /how (do i|to) reach/, /directions?|map/, /kahan (hai|par\b|sthit)/],
    en: `JinAagam Homestay 📍\n${JINAAGAM.address}\nWe're in a calm residential colony, minutes from Mahakal.`,
    hi: `JinAagam Homestay 📍\n${JINAAGAM.address}\nEk shaant residential colony me, Mahakal se sirf kuch minute door.`,
    actions: [MAP, CALL],
    chips: ['How far is Mahakal Temple?', 'How far is the railway station?'],
  },
  {
    id: 'booking',
    cat: 'contact',
    weight: 1.1,
    // "available" alone is far too common ("is parking available?") to belong here.
    patterns: [/book(ing)?\b/, /price|rate|tariff|cost|charges?/, /per night|per day/, /kitne ka|kitna lagega|kimat/, /availability\b/, /dates? (are )?available|rooms? available/, /reserve|reservation/, /discount|offer/],
    en: `We'd love to host you 🙏\nTariff depends on your dates and the number of guests, so the host will confirm the best rate and availability for you right away.`,
    hi: `Aapka swagat hai 🙏\nTariff aapki dates aur guest count par depend karta hai — host aapko turant best rate aur availability confirm kar denge.`,
    actions: [WHATSAPP, CALL],
    chips: ['What time is check-in?', 'How many bedrooms and beds?'],
  },
  {
    id: 'emergency',
    cat: 'contact',
    weight: 1.4,
    patterns: [/emergency/, /\bpolice\b/, /ambulance/, /\bfire\b/, /hospital|doctor|medical/, /urgent/],
    en: `Keep these handy 🆘\n${list(EMERGENCY.map((e) => `${e.label}: **${e.value}**`))}\nFor anything at all, call the host first — help will reach you fastest that way.`,
    hi: `Ye numbers saath rakhein 🆘\n${list(EMERGENCY.map((e) => `${e.label}: **${e.value}**`))}\nKuch bhi ho, pehle host ko call kijiye — madad sabse jaldi wahi se milegi.`,
    actions: [CALL],
    chips: ['How can I contact the host?', 'I need help'],
  },
  {
    id: 'contact',
    cat: 'contact',
    weight: 0.95,
    patterns: [/contact/, /host(?:'s)? (number|phone|contact)/, /phone number|mobile number/, /talk to (the )?host/, /\bhelp\b|madad/, /problem|issue|complaint|dikkat|shikayat/, /\bcall\b/, /whatsapp/],
    en: `The host is always a call away 🙏\n📞 **${JINAAGAM.phone}**\n✉️ ${JINAAGAM.email}\nDo reach out any time — day or night.`,
    hi: `Host hamesha ek call door hain 🙏\n📞 **${JINAAGAM.phone}**\n✉️ ${JINAAGAM.email}\nKabhi bhi sampark kijiye — din ho ya raat.`,
    actions: [CALL, WHATSAPP],
    chips: ['Emergency numbers', 'What are the house rules?'],
  },

  /* ── The questions guests actually ask once they arrive ───────────────── */
  {
    id: 'laundry',
    cat: 'during',
    patterns: [/laundry|dhobi/, /wash(ing)? (my )?clothes|kapde dho/, /\biron\b|ironing|press karna|istri/, /washing machine/],
    en: `We don't run a full laundry service. Extra towels are ${DURING_STAY.extraTowelCharge}, and for clothes or ironing the host will point you to the quickest option nearby 🙏`,
    hi: `Poori laundry service to nahi hai. Extra towel ${DURING_STAY.extraTowelCharge} me mil jate hain, aur kapdon ya istri ke liye host aapko paas ki best jagah bata denge 🙏`,
    actions: [CALL],
    chips: ['Are towels provided?', 'Is cleaning available?'],
  },
  {
    id: 'luggage',
    cat: 'during',
    weight: 1.4,
    patterns: [/luggage|baggage|\bbags?\b|saman rakh/, /store my|keep my bag|cloak/, /early arriv|late departure|train (is )?late/],
    en: `Yes — we can usually keep your bags safely if you arrive early or leave late. It depends on the day's bookings, so please confirm with the host in advance 🙏`,
    hi: `Ji haan — jaldi aayein ya der se nikle, saman surakshit rakh sakte hain. Ye us din ki booking par depend karta hai, to host se pehle confirm kar lijiye 🙏`,
    actions: [CALL],
    chips: ['What time is check-in?', 'What time is check-out?'],
  },
  {
    id: 'night-arrival',
    cat: 'stay',
    weight: 1.2,
    patterns: [/(late night|midnight|early morning|4 ?am|5 ?am|6 ?am).{0,20}(arriv|reach|check|train|pahu)/, /(arriv|reach|train|flight).{0,20}(late night|midnight|early morning|4 ?am|5 ?am|6 ?am)/, /raat ko pahu|subah jaldi pahu/],
    en: `Check-in is from **11:00 AM**, and early check-in depends on whether the home is free that morning.\nDo tell the host your train or arrival time in advance — we'll do our best to have the home ready 🙏`,
    hi: `Check-in **11:00 AM** se hai, aur early check-in us subah ghar khali hone par depend karta hai.\nApni train ya arrival ka time host ko pehle bata dijiye — hum poori koshish karenge 🙏`,
    actions: [CALL, WHATSAPP],
    chips: ['What time is check-in?', 'How far is the railway station?'],
  },
  {
    id: 'drinking-water',
    cat: 'during',
    patterns: [/drinking water|peene ka pani|piney ka pani/, /water (is )?safe|water purifier|\bro\b water|filter/, /pani pi/],
    en: `Yes — clean drinking water is available in the kitchen throughout your stay 💧`,
    hi: `Ji haan — kitchen me saaf peene ka paani poore stay ke dauran available rehta hai 💧`,
    chips: ['Can I use the kitchen?', 'Is hot water available?'],
  },
  {
    id: 'essentials-nearby',
    cat: 'contact',
    patterns: [/medical|pharmac|chemist|medicine|dawa/, /\batm\b|bank\b|cash/, /market|shop|grocery|kirana|store\b/, /doctor|clinic/],
    en: `Everything you need is close by — the colony has shops, and a chemist and ATM are a short ride away.\nFor exactly where to go right now, the host will guide you in a moment 🙏\n📞 **${JINAAGAM.phone}**`,
    hi: `Sab kuch paas hi hai — colony me dukanein hain, aur chemist ya ATM thodi hi door.\nAbhi kahan jaana best rahega, host turant bata denge 🙏\n📞 **${JINAAGAM.phone}**`,
    actions: [CALL, WHATSAPP],
    chips: ['Emergency numbers', 'How can I get a cab?'],
  },
  {
    id: 'dress-code',
    cat: 'explore',
    patterns: [/dress code|what to wear|kya pehn|kapde pehn/, /\bwear\b/, /\bdress\b/, /(traditional|ethnic) (clothes|dress)/, /shorts|jeans.*temple|temple.*jeans/],
    en: `Traditional clothes are the nicest choice for temple visits 🙏 Most pilgrims wear Indian wear for Mahakal darshan, especially for Bhasma Aarti.\nDo carry a light shawl or dupatta — it helps in the queue.`,
    hi: `Mandir darshan ke liye traditional kapde sabse acche rehte hain 🙏 Zyadatar shraddhalu Mahakal darshan me, khaaskar Bhasma Aarti me, Indian wear pehnte hain.\nEk halka shawl ya dupatta zaroor rakhein — line me kaam aata hai.`,
    chips: ['Mahakal aarti timings', 'How far is Mahakal Temple?'],
  },
  {
    id: 'bhasma-booking',
    cat: 'explore',
    weight: 1.6,
    patterns: [/bhasma.{0,15}(book|ticket|pass|kaise|register)/, /(book|ticket|pass|registration).{0,15}bhasma/, /darshan (ticket|booking|pass)/],
    en: `Bhasma Aarti is **3:00 AM – 5:30 AM** and needs a prior booking 🪔\n• Tatkal booking opens at 8:00 AM for the next day's aarti\n• Normal booking can be done about a month in advance\nPlan early for weekends and festival dates.`,
    hi: `Bhasma Aarti **3:00 AM – 5:30 AM** hoti hai aur pehle booking karni padti hai 🪔\n• Tatkal booking agle din ki aarti ke liye subah 8:00 AM par khulti hai\n• Normal booking lagbhag ek mahina pehle ho jati hai\nWeekend aur tyohar ki dates ke liye jaldi plan kijiye.`,
    chips: ['Mahakal aarti timings', 'How far is Mahakal Temple?'],
  },
  {
    id: 'crowd',
    cat: 'explore',
    patterns: [/crowd|bheed|rush|queue|line lag/, /best time.{0,15}(visit|darshan|go)/, /kab jana (best|sahi)|kitni bheed/],
    en: `Early morning is the calmest time for darshan 🛕 Weekends, Mondays and festival days are the busiest.\nLeaving from JinAagam early gives you a comfortable, unhurried visit.`,
    hi: `Darshan ke liye subah jaldi ka time sabse shaant rehta hai 🛕 Weekend, Somvar aur tyohar ke din sabse zyada bheed hoti hai.\nJinAagam se jaldi nikalne par darshan aaram se ho jate hain.`,
    chips: ['Mahakal aarti timings', 'How far is Mahakal Temple?'],
  },
  {
    id: 'jain-mandir',
    cat: 'explore',
    weight: 1.2,
    patterns: [/jain (mandir|temple|derasar)/, /जैन/],
    en: `The Jain Mandir is right beside us — JinAagam is located near it in Laxmi Nagar Colony 🙏 It's an easy walk from the home.`,
    hi: `Jain Mandir bilkul paas hi hai — JinAagam usi ke nazdeek Laxmi Nagar Colony me hai 🙏 Ghar se paidal hi pahunch sakte hain.`,
    chips: ['Places to visit near the homestay', 'How far is Mahakal Temple?'],
  },
  {
    id: 'not-available',
    cat: 'stay',
    patterns: [/swimming pool|\bpool\b/, /\blift\b|elevator/, /\bgym\b|spa\b/, /room service.*24|24.?hour reception/],
    en: `We're a home, not a hotel — so there's no pool or lift 🙏 What you do get is the entire ground-floor 2 BHK to yourselves, home-cooked food, a terrace and a host who is always a call away.`,
    hi: `Hum ek ghar hain, hotel nahi — isliye pool ya lift nahi hai 🙏 Lekin poora ground-floor 2 BHK sirf aapka, ghar ka khana, terrace aur host jo hamesha ek call door hain.`,
    chips: ['What amenities are available?', 'Is it good for families?'],
  },

  /* ── Conversational ───────────────────────────────────────────────────── */
  {
    id: 'greeting',
    cat: 'meta',
    weight: 1.1,
    patterns: [/^(hi|hii+|hey|hello|helo|yo)\b/, /namaste|namaskar|pranam/, /jai mahakal|har har mahadev|jay mahakal/, /good (morning|afternoon|evening)/],
    en: `Jai Mahakal 🙏 So glad you're here.\nAsk me anything about your stay, our home-cooked food, or the temples around Ujjain.`,
    hi: `Jai Mahakal 🙏 Aapka swagat hai.\nStay, ghar ke khane ya Ujjain ke mandiron ke baare me kuch bhi poochhiye.`,
    chips: ['What time is check-in?', 'Do you provide food?', 'How far is Mahakal Temple?'],
  },
  {
    id: 'thanks',
    cat: 'meta',
    weight: 1.1,
    patterns: [/thank(s| you)?\b/, /thnx|thx|tysm/, /dhanyavad|dhanyawad|shukriya/, /appreciate/],
    en: `It's our pleasure 🙏 Have a blessed stay in the city of Mahakal — the host is here whenever you need anything.`,
    hi: `Khushi hui aapki seva karke 🙏 Mahakal ki nagri me aapka stay shubh ho — kisi bhi cheez ke liye host hamesha available hain.`,
    chips: ['How can I contact the host?', 'Places to visit near the homestay'],
  },
  {
    id: 'identity',
    cat: 'meta',
    weight: 1.2,
    patterns: [/who are you|what are you/, /your name/, /are you (a )?(bot|robot|human|ai|real)/, /tum kaun|aap kaun/],
    en: `I'm the JinAagam Guest Assistant ✨ — your digital host for JinAagam Homestay.\nI can help with check-in, food, house rules, temples and getting around Ujjain. For anything personal, the host is one tap away.`,
    hi: `Main JinAagam Guest Assistant hoon ✨ — JinAagam Homestay ka digital host.\nCheck-in, khana, rules, mandir aur Ujjain ghoomne me help kar sakta hoon. Kuch personal ho to host ek tap door hain.`,
    chips: ['What time is check-in?', 'Do you provide food?'],
  },
  {
    id: 'language',
    cat: 'meta',
    patterns: [/which language|what language/, /hindi (me|mein|bol)|hindi bolte/, /english bolte|speak english/, /aap hindi/],
    en: `English aur Hinglish — dono chalega 😊 Write however you're comfortable and I'll reply the same way.`,
    hi: `English aur Hinglish — dono me baat kar sakte hain 😊 Aap jaise likhein, main waise hi jawab dunga.`,
    chips: ['What time is check-in?', 'Do you provide food?'],
  },
];

/* ────────────────────────────────────────────────────────────────────────────
   Distance questions — every place and transport point shares one answer shape
   ──────────────────────────────────────────────────────────────────────────── */

const DISTANCE_HINT = /how far|distance|kitna dur|kitni dur|kitne dur|kitna door|dur hai|door hai|how (long|much time)|kitne time|kitni der|km|minutes?|reach|pahuch|pahunch|jana|jaana|\bnear\b|paas|where (is|can|do|to)|kahan (hai|par)|dekhna|visit/;

function findPoint(query) {
  const all = [
    ...PLACES.map((p) => ({ ...p, kind: 'place' })),
    ...TRANSPORT.points.map((p) => ({ ...p, kind: 'transport', hi: p.name })),
  ];

  let best = null;
  for (const point of all) {
    const found = query.match(point.match);
    if (!found) continue;
    const score = found[0].length;
    if (!best || score > best.score) best = { point, score };
  }
  return best;
}

function distanceAnswer(point, lang) {
  const isTemple = point.kind === 'place' && /temple|lok|ghat/i.test(point.name);
  const prefix = isTemple ? 'Jai Mahakal 🙏 ' : '';

  if (lang === 'hi') {
    const min = point.min.replace('minutes', 'minute');
    return {
      text: `${prefix}${point.hi || point.name} homestay se lagbhag **${point.km}** hai — road se karib **${min}**. ${point.emoji || ''}`.trim(),
      chips: ['How can I get a cab?', 'Places to visit near the homestay'],
      actions: [MAP],
    };
  }
  return {
    text: `${prefix}${point.name} is approximately **${point.km}** from JinAagam Homestay — around **${point.min}** by road. ${point.emoji || ''}`.trim(),
    chips: ['How can I get a cab?', 'Places to visit near the homestay'],
    actions: [MAP],
  };
}

/* ────────────────────────────────────────────────────────────────────────────
   Suggestion chips

   Chips are stored in English (that is what gets matched when one is tapped) and
   displayed in the guest's language, so a Hinglish conversation stays Hinglish
   right down to the buttons.
   ──────────────────────────────────────────────────────────────────────────── */

const CHIP_HI = {
  'What time is check-in?': 'Check-in kab hai?',
  'What time is check-out?': 'Check-out kab hai?',
  'What do I need at check-in?': 'Check-in par kya laana hai?',
  'What should I do before check-out?': 'Check-out se pehle kya karein?',
  'How many bedrooms and beds?': 'Kitne bedroom aur bed hain?',
  'How many bathrooms are there?': 'Kitne bathroom hain?',
  'Are extra mattresses available?': 'Extra gadde milenge?',
  'What amenities are available?': 'Kya kya suvidhaayein hain?',
  'Is parking available?': 'Parking hai kya?',
  'Is it good for families?': 'Family ke liye theek hai?',
  'Is Wi-Fi free?': 'Wi-Fi free hai?',
  'Is there power backup?': 'Power backup hai kya?',
  'What are the house rules?': 'Ghar ke niyam kya hain?',
  'What are the quiet hours?': 'Quiet hours kab hain?',
  'Are pets allowed?': 'Pets allowed hain?',
  'Can I smoke?': 'Smoking kar sakte hain?',
  'Can I drink alcohol?': 'Drinking allowed hai?',
  'Do you provide food?': 'Khana milta hai kya?',
  'Do you provide breakfast?': 'Nashta milta hai?',
  'What time is breakfast?': 'Nashta kitne baje hai?',
  'What is included in breakfast?': 'Nashte me kya milta hai?',
  'How much is lunch or dinner?': 'Lunch ya dinner kitne ka hai?',
  'How much notice do you need?': 'Kitni der pehle batana hoga?',
  'Restaurants nearby': 'Aas paas ke restaurant',
  'Can I use the kitchen?': 'Kitchen use kar sakte hain?',
  'Is cleaning available?': 'Cleaning milti hai?',
  'Are towels provided?': 'Towel milte hain?',
  'How do I use the geyser?': 'Geyser kaise chalayein?',
  'What AC temperature do you recommend?': 'AC kitne temperature par rakhein?',
  'How far is Mahakal Temple?': 'Mahakal mandir kitna dur hai?',
  'How far is Mahakal Lok?': 'Mahakal Lok kitna dur hai?',
  'Where can I see Shipra Aarti?': 'Shipra aarti kahan hoti hai?',
  'Places to visit near the homestay': 'Aas paas ghumne ki jagah',
  'Mahakal aarti timings': 'Mahakal aarti ka time',
  'How far is the railway station?': 'Station kitna dur hai?',
  'How far is the bus stand?': 'Bus stand kitna dur hai?',
  'How can I get a cab?': 'Cab kaise milegi?',
  'How can I contact the host?': 'Host se kaise baat karein?',
  'Emergency numbers': 'Emergency numbers',
  'I need help': 'Mujhe madad chahiye',
};

/** The label shown on a chip; the chip's English text is what actually gets sent. */
export function chipLabel(chip, lang) {
  return lang === 'hi' ? CHIP_HI[chip] || chip : chip;
}

/* ────────────────────────────────────────────────────────────────────────────
   Typo-tolerant second pass

   The patterns above expect the guest to spell things roughly right. Real guests
   type "chekin", "brekfast", "mahakaal", "geyzer" on a phone keyboard. This pass
   compares each word against a small vocabulary per topic, allowing a character
   or two of slack, so a misspelt question still gets a real answer instead of
   being pushed to the host.
   ──────────────────────────────────────────────────────────────────────────── */

const INTENT_TERMS = {
  'wifi-password': ['password', 'paasword', 'pasword'],
  wifi: ['wifi', 'internet', 'broadband'],
  checkin: ['checkin', 'check', 'arrival', 'entry'],
  checkout: ['checkout', 'vacate', 'leaving'],
  'id-proof': ['aadhaar', 'aadhar', 'identity', 'document', 'documents'],
  rooms: ['bedroom', 'bedrooms', 'rooms', 'beds', 'kamra', 'kamre', 'sofa'],
  bathrooms: ['bathroom', 'bathrooms', 'washroom', 'toilet'],
  mattress: ['mattress', 'mattresses', 'gadda', 'gadde'],
  amenities: ['amenities', 'facilities', 'facility', 'suvidha'],
  parking: ['parking', 'vehicle', 'gaadi', 'scooter', 'traveller', 'tempo'],
  'ac-temp': ['temperature', 'degree'],
  ac: ['conditioning', 'conditioner', 'cooling'],
  kitchen: ['kitchen', 'cooking', 'rasoi', 'induction', 'refrigerator', 'utensils'],
  family: ['family', 'families', 'children', 'bachche', 'elderly'],
  terrace: ['terrace', 'balcony', 'rooftop'],
  'power-backup': ['inverter', 'electricity', 'bijli', 'backup'],
  breakfast: ['breakfast', 'nashta', 'brekfast'],
  meals: ['lunch', 'dinner', 'thali'],
  food: ['food', 'khana', 'meals', 'vegetarian', 'bhojan'],
  restaurants: ['restaurant', 'restaurants', 'dhaba'],
  rules: ['rules', 'policy', 'niyam'],
  smoking: ['smoking', 'smoke', 'cigarette'],
  drinking: ['alcohol', 'liquor', 'sharab', 'drinking'],
  party: ['party', 'parties', 'celebration', 'function'],
  pets: ['pets', 'kutta', 'animal'],
  'quiet-hours': ['quiet', 'noise', 'music'],
  visitors: ['visitor', 'visitors', 'friends'],
  geyser: ['geyser', 'geezer', 'gizer', 'shower', 'nahana'],
  towels: ['towel', 'towels', 'tauliya', 'bedsheet'],
  cleaning: ['cleaning', 'housekeeping', 'safai'],
  places: ['places', 'attractions', 'sightseeing', 'ghumne'],
  aarti: ['aarti', 'bhasma', 'darshan'],
  cab: ['cab', 'taxi', 'rapido', 'rickshaw'],
  'bus-stand': ['bus'],
  airport: ['airport', 'flight'],
  address: ['address', 'location', 'directions'],
  booking: ['booking', 'price', 'tariff', 'rate', 'charges'],
  emergency: ['emergency', 'police', 'ambulance', 'hospital'],
  contact: ['contact', 'host', 'whatsapp', 'number'],
  laundry: ['laundry', 'clothes', 'ironing', 'dhobi'],
  luggage: ['luggage', 'baggage', 'saman'],
  'drinking-water': ['drinking', 'water', 'purifier'],
  'essentials-nearby': ['medical', 'pharmacy', 'chemist', 'medicine', 'market', 'grocery'],
  'dress-code': ['dress', 'wear', 'clothes', 'traditional'],
  'bhasma-booking': ['bhasma', 'booking', 'ticket'],
  crowd: ['crowd', 'bheed', 'queue', 'rush'],
  'jain-mandir': ['jain'],
  'not-available': ['swimming', 'pool', 'lift', 'elevator'],
};

/** Levenshtein distance, bailing out as soon as it exceeds `max`. */
function editDistance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;

  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      best = Math.min(best, row[j]);
    }
    if (best > max) return max + 1;
    prev = row;
  }
  return prev[b.length];
}

/** How much slack a word of this length earns. Short words get none. */
const slackFor = (word) => (word.length >= 8 ? 2 : word.length >= 5 ? 1 : 0);

function looksLike(word, term) {
  if (word === term) return 1;
  if (word.length > 4 && (term.startsWith(word) || word.startsWith(term))) return 0.9;
  const slack = slackFor(term);
  if (!slack) return 0;
  return editDistance(word, term, slack) <= slack ? 0.8 : 0;
}

function fuzzyScore(words, terms) {
  let score = 0;
  for (const term of terms) {
    let best = 0;
    for (const word of words) best = Math.max(best, looksLike(word, term));
    score += best * term.length;
  }
  return score;
}

const FUZZY_MIN = 4.5;

function fuzzyIntents(query) {
  const words = query.split(' ').filter((w) => w.length >= 3);
  if (!words.length) return [];

  const scored = [];
  for (const intent of INTENTS) {
    const terms = INTENT_TERMS[intent.id];
    if (!terms) continue;
    const score = fuzzyScore(words, terms) * (intent.weight || 1);
    if (score >= FUZZY_MIN) scored.push({ intent, score, at: 0 });
  }
  return scored.sort((a, b) => b.score - a.score);
}

function fuzzyPoint(query) {
  const words = query.split(' ').filter((w) => w.length >= 4);
  if (!words.length) return null;

  const all = [
    ...PLACES.map((p) => ({ ...p, kind: 'place' })),
    ...TRANSPORT.points.map((p) => ({ ...p, kind: 'transport', hi: p.name })),
  ];

  let best = null;
  for (const point of all) {
    const terms = point.terms || point.name.toLowerCase().split(/[^a-z]+/).filter((w) => w.length >= 5);
    const score = fuzzyScore(words, terms);
    if (score >= 6 && (!best || score > best.score)) best = { point, score };
  }
  return best;
}

/** Questions offered as "did you mean" when nothing matches at all. */
const CANONICAL = Object.keys(CHIP_HI);

function suggestFor(query) {
  const words = query.split(' ').filter((w) => w.length >= 3);
  if (!words.length) return [];

  return CANONICAL.map((question) => ({
    question,
    score: fuzzyScore(words, normalize(question).split(' ').filter((w) => w.length >= 4)),
  }))
    .filter((row) => row.score >= 5)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((row) => row.question);
}

/* ────────────────────────────────────────────────────────────────────────────
   Public API
   ──────────────────────────────────────────────────────────────────────────── */

const CONJUNCTION = /\band\b|\baur\b|\balso\b|\bbhi\b|&|,/;
const MIN_SCORE = 3;

// A guest reporting a fault should always leave with the host's number, whatever
// else we tell them.
const TROUBLE = /not working|doesn'?t work|isn'?t working|no (hot )?water|broken|kharab|band ho|nahi chal|nahin chal|chal nahi|leak|blocked|stuck|complaint|problem|issue|dikkat|shikayat|help me/;

function withTroubleSupport(answer, query, lang) {
  if (!TROUBLE.test(query) || answer.cat === 'contact') return answer;

  const line =
    lang === 'hi'
      ? `\n\nAgar phir bhi theek na ho to host ko **${JINAAGAM.phone}** par call kijiye — hum turant dekh lenge 🙏`
      : `\n\nIf it still isn't sorted, call the host on **${JINAAGAM.phone}** — we'll take care of it right away 🙏`;

  const actions = answer.actions?.some((a) => a.type === 'call') ? answer.actions : [...(answer.actions || []), CALL];
  return { ...answer, text: answer.text + line, actions };
}

function scoreIntents(query) {
  const scored = [];
  for (const intent of INTENTS) {
    let score = 0;
    let at = Number.MAX_SAFE_INTEGER;
    for (const pattern of intent.patterns) {
      const found = query.match(pattern);
      if (!found || !found[0]) continue;
      score += found[0].trim().length;
      at = Math.min(at, found.index);
    }
    if (score > 0) scored.push({ intent, score: score * (intent.weight || 1), at });
  }
  return scored.sort((a, b) => b.score - a.score);
}

function render(intent, lang) {
  const body = lang === 'hi' ? intent.hi || intent.en : intent.en;
  return typeof body === 'function' ? body() : body;
}

/**
 * Answers a guest question from local knowledge.
 * Returns `null` when nothing matches confidently, so the caller can ask the AI.
 */
export function answerLocally(rawText, lang = 'en') {
  const query = normalize(rawText);
  if (!query) return null;

  let point = findPoint(query);
  let intents = scoreIntents(query);

  // Nothing matched cleanly — try again allowing for typos before giving up.
  if (!point && (!intents.length || intents[0].score < MIN_SCORE)) {
    point = fuzzyPoint(query);
    const fuzzy = fuzzyIntents(query);
    if (fuzzy.length) intents = fuzzy;
  }

  const top = intents[0];

  // A named place competes with the intents rather than short-circuiting them: a
  // distance word ("kitna dur") weighs it up heavily, but "my train reaches at
  // 5 am" is still about arriving, not about the distance to the station.
  if (point) {
    const pointScore = point.score * (DISTANCE_HINT.test(query) ? 2.2 : 1);
    if (!top || pointScore >= top.score) {
      return { id: `point-${point.point.id}`, cat: 'explore', ...distanceAnswer(point.point, lang) };
    }
  }

  if (!top || top.score < MIN_SCORE) return null;

  let text = render(top.intent, lang);
  let chips = top.intent.chips || [];
  const actions = top.intent.actions || [];

  // "Check-in aur breakfast ka time?" deserves both answers, not just one —
  // in the order the guest asked them, not the order they happened to score.
  const second = intents[1];
  if (
    second &&
    second.score >= top.score * 0.6 &&
    second.intent.cat !== top.intent.cat &&
    CONJUNCTION.test(query)
  ) {
    const other = render(second.intent, lang);
    text = second.at < top.at ? `${other}\n\n${text}` : `${text}\n\n${other}`;
    chips = second.intent.chips || chips;
  }

  return withTroubleSupport({ id: top.intent.id, cat: top.intent.cat, text, chips, actions }, query, lang);
}

const DEFAULT_SUGGESTIONS = ['What time is check-in?', 'Do you provide food?', 'How far is Mahakal Temple?'];

/**
 * The reply when nothing matches. Rather than a dead end, it hands the guest's
 * exact question to the host on WhatsApp — an unanswered question becomes a
 * conversation with a real person instead of a lost visitor.
 */
export function fallbackAnswer(lang = 'en', question = '') {
  const near = suggestFor(normalize(question));
  const chips = near.length ? near : DEFAULT_SUGGESTIONS;
  const ask = { type: 'whatsapp', label: lang === 'hi' ? 'Host se poochhein' : 'Ask the host', question };

  if (lang === 'hi') {
    return {
      id: 'fallback',
      cat: 'contact',
      text: near.length
        ? `Iska jawab host behtar denge 🙏 Aapka sawaal seedha unhe bhej sakta hoon — ya shayad aap ye poochhna chahte the?`
        : `Iska sahi jawab host aapko behtar de payenge 🙏\nEk tap me aapka sawaal unhe bhej dijiye — turant reply milega.`,
      actions: [ask, CALL],
      chips,
    };
  }

  return {
    id: 'fallback',
    cat: 'contact',
    text: near.length
      ? `Our host will answer that best 🙏 I can send them your question in one tap — or perhaps you meant one of these?`
      : `That one is best answered by our host 🙏\nOne tap sends them your question, and you'll get a quick reply.`,
    actions: [ask, CALL],
    chips,
  };
}

export const WELCOME = {
  greeting: 'Jai Mahakal 🙏',
  title: `Welcome to ${JINAAGAM.name}`,
  tagline: JINAAGAM.tagline,
  intro: `I'm your JinAagam Guest Assistant ✨\nHow may I make your stay in Ujjain more comfortable?`,
};
