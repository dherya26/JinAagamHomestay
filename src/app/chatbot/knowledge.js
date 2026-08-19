/**
 * JinAagam Homestay — the single source of truth the Guest Assistant answers from.
 *
 * Everything the chatbot says about the property lives here. Nothing in this file
 * is guessed: if a fact is not listed, the assistant hands the guest to the host
 * instead of inventing an answer.
 */

export const JINAAGAM = {
  name: 'JinAagam Homestay',
  tagline: 'Your Home in the City of Mahakal',
  address: '176, Laxmi Nagar Colony, Teen Imali Chowk, Maxi Rd, Near Jain Mandir, Ujjain, Madhya Pradesh – 456010',
  shortAddress: 'Laxmi Nagar Colony, Teen Imali Chowk, Maxi Rd, Ujjain',
  phone: '8770367118',
  phoneDial: '+918770367118',
  whatsapp: '918770367118',
  email: 'jinaagamhomestay@gmail.com',
  mapUrl: 'https://maps.app.goo.gl/QVjBskgPXyKRXSGD6',
  wifiNetwork: 'JinAagam Homestay',
};

export const STAY = {
  checkIn: '11:00 AM',
  checkOut: '9:00 AM',
  idProof: 'Aadhaar Card or another valid government ID',
  bedrooms: 2,
  bathrooms: 3,
  beds: 3,
  sofaCumBed: 1,
  spaces: ['Living area', 'Kitchen', 'Terrace', 'Parking'],
  amenities: [
    'Air conditioning',
    'High-speed Wi-Fi',
    'Power backup (inverter)',
    'Kitchen',
    '3 bathrooms with 24/7 hot water',
    'Terrace',
    'Free parking',
  ],
};

export const FOOD = {
  breakfastWindow: '8:00 AM – 9:30 AM',
  breakfastIncludes: ['Tea/Coffee', 'One hot dish'],
  mealPrice: '₹220 per person',
  mealIncludes: ['Chapati', 'Dal', 'Rice', 'Sabzi'],
  notice: 'at least 1 hour in advance',
};

export const HOUSE_RULES = [
  'Please treat the property with care and respect.',
  'Only registered guests are permitted unless approved in advance.',
  'Smoking and drinking are not allowed.',
  'Parties and events are not allowed.',
  'Illegal activities are strictly prohibited.',
  'Guests are responsible for any damage caused during the stay.',
  'Quiet hours are 10:00 PM – 7:00 AM — please avoid loud music.',
];

export const DURING_STAY = {
  acTemp: '22–24°C',
  acNote: 'Please switch off the AC when you leave the room.',
  hotWater: 'Hot water is available 24/7.',
  geyser: 'Switch the geyser on about 10 minutes before use, and switch it off afterwards.',
  kitchenItems: [
    'Cooking utensils',
    'Plates & cutlery',
    'Drinking water',
    'Tea/Coffee supplies',
    'Salt, sugar & basic spices',
    'Refrigerator',
    'Induction',
    'Electric kettle',
  ],
  kitchenNote: 'Please clean the utensils after use and switch off the gas and electrical appliances.',
  cleaningCharge: '₹100',
  towels: 3,
  extraTowelCharge: '₹30 each (laundry charge)',
  powerBackup: 'An inverter supports the basic appliances during power cuts.',
  checkoutSteps: [
    'Switch off lights, fans, AC and geyser',
    'Switch off electrical appliances',
    'Lock the doors and windows',
    'Return the keys to the host',
    'Inform the host once you have checked out',
  ],
};

/**
 * `match` is scored by the length of the matched text, so a query saying
 * "mahakal lok" naturally outranks the plain "mahakal" entry.
 */
export const PLACES = [
  { id: 'mahakaleshwar', name: 'Mahakaleshwar Temple', hi: 'Mahakaleshwar Mandir', km: '4.6 km', min: '14 minutes', emoji: '🛕', match: /mahakal(eshwar)?|mahakaal|jyotirling|महाकाल/ , terms: ['mahakaleshwar', 'mahakal', 'mahakaal', 'jyotirling'] },
  { id: 'mahakal-lok', name: 'Mahakal Lok', hi: 'Mahakal Lok', km: '4.4 km', min: '14 minutes', emoji: '✨', match: /mahakal\s*lok|mahakaal\s*lok|corridor|महाकाल\s*लोक/ , terms: ['mahakal', 'mahakaal', 'corridor'] },
  { id: 'harsiddhi', name: 'Harsiddhi Temple', hi: 'Harsiddhi Mandir', km: '4.7 km', min: '14 minutes', emoji: '🪔', match: /harsiddhi|हरसिद्धि/ , terms: ['harsiddhi', 'harsidhi'] },
  { id: 'ram-ghat', name: 'Ram Ghat (Shipra Aarti)', hi: 'Ram Ghat (Shipra Aarti)', km: '5.0 km', min: '14 minutes', emoji: '🌊', match: /ram\s*ghat|shipra|kshipra|ghat\b|राम\s*घाट|शिप्रा/ , terms: ['shipra', 'kshipra', 'ghat'] },
  { id: 'mangalnath', name: 'Mangal Nath Temple', hi: 'Mangal Nath Mandir', km: '6.0 km', min: '18 minutes', emoji: '🛕', match: /mangal\s*nath|mangalnath|मंगलनाथ/ , terms: ['mangalnath', 'mangal'] },
  { id: 'kal-bhairav', name: 'Kal Bhairav Temple', hi: 'Kal Bhairav Mandir', km: '8.0 km', min: '21 minutes', emoji: '🛕', match: /kal\s*bhairav|kaal\s*bhairav|bhairav|काल\s*भैरव/ , terms: ['bhairav', 'bhairo'] },
  { id: 'iskcon', name: 'ISKCON Temple', hi: 'ISKCON Mandir', km: '3.3 km', min: '8 minutes', emoji: '🪷', match: /iskcon|isckon|krishna\s*temple|इस्कॉन/ , terms: ['iskcon', 'iskon'] },
  { id: 'bade-ganpati', name: 'Bade Ganpati Temple', hi: 'Bade Ganpati Mandir', km: '4.6 km', min: '14 minutes', emoji: '🐘', match: /bade\s*ganpati|ganpati|ganesh|गणपति/ , terms: ['ganpati', 'ganesh'] },
  { id: 'jantar-mantar', name: 'Jantar Mantar (Observatory)', hi: 'Jantar Mantar', km: '4.2 km', min: '11 minutes', emoji: '🔭', match: /jantar|mantar|observatory|vedh\s*shala|जंतर/ , terms: ['jantar', 'mantar', 'observatory'] },
  { id: 'kothi-palace', name: 'Kothi Palace', hi: 'Kothi Palace', km: '2.4 km', min: '3 minutes', emoji: '🏛️', match: /kothi\s*palace|kothi|कोठी/ , terms: ['kothi', 'palace'] },
];

export const TRANSPORT = {
  points: [
    { id: 'railway', name: 'Ujjain Railway Station', km: '2.7 km', min: '8 minutes', emoji: '🚉', match: /railway|rail\s*station|train|junction|स्टेशन|ट्रेन/ , terms: ['railway', 'station', 'train'] },
    { id: 'nanakheda', name: 'Nanakheda Bus Stand', km: '3.9 km', min: '10 minutes', emoji: '🚌', match: /nanakheda|namakheda/ , terms: ['nanakheda', 'namakheda'] },
    { id: 'dewas-gate', name: 'Dewas Gate Bus Stand', km: '2.5 km', min: '7 minutes', emoji: '🚌', match: /dewas\s*gate|dewasgate/ , terms: ['dewas'] },
  ],
  cabs: ['Rapido', 'Ola', 'Local taxi'],
};

export const RESTAURANTS = [
  'Samsara Roof Top Restaurant',
  'Rajkumar Restaurant',
  'Shree Ganga',
  'Times Headquarters',
];

export const EMERGENCY = [
  { label: 'Host', value: JINAAGAM.phone },
  { label: 'Police', value: '100' },
  { label: 'Ambulance', value: '108' },
  { label: 'Fire', value: '101' },
];

/** Mahakaleshwar timings, as already published on the JinAagam website. */
export const AARTI_TIMINGS = [
  'Bhasma Aarti: 3:00 AM – 5:30 AM',
  'Morning Aarti: 7:00 AM',
  'Bhog Aarti: 10:00 AM',
  'Sandhya Aarti: 5:00 PM',
  'Shayan Aarti: 10:20 PM',
];

/** The six quick-access doors shown under the welcome card. */
export const QUICK_MENU = [
  {
    id: 'stay',
    emoji: '🏡',
    label: 'Stay',
    hint: 'Rooms, check-in, rules',
    chips: [
      'What time is check-in?',
      'What time is check-out?',
      'How many bedrooms and beds?',
      'What amenities are available?',
      'Is parking available?',
      'What are the house rules?',
    ],
  },
  {
    id: 'food',
    emoji: '🍽️',
    label: 'Food',
    hint: 'Home-cooked meals',
    chips: [
      'Do you provide breakfast?',
      'How much is lunch or dinner?',
      'Can I use the kitchen?',
      'Restaurants nearby',
    ],
  },
  {
    id: 'explore',
    emoji: '🛕',
    label: 'Explore Ujjain',
    hint: 'Temples & darshan',
    chips: [
      'How far is Mahakal Temple?',
      'How far is Mahakal Lok?',
      'Where can I see Shipra Aarti?',
      'Places to visit near the homestay',
      'Mahakal aarti timings',
    ],
  },
  {
    id: 'transport',
    emoji: '🚕',
    label: 'Transport',
    hint: 'Station, bus, cabs',
    chips: [
      'How far is the railway station?',
      'How far is the bus stand?',
      'How can I get a cab?',
    ],
  },
  {
    id: 'during',
    emoji: '🛎️',
    label: 'During My Stay',
    hint: 'Geyser, AC, towels',
    chips: [
      'How do I use the geyser?',
      'What AC temperature do you recommend?',
      'Are towels provided?',
      'Is cleaning available?',
      'Is there power backup?',
      'What should I do before check-out?',
    ],
  },
  {
    id: 'contact',
    emoji: '📞',
    label: 'Contact Host',
    hint: 'We are a call away',
    chips: [
      'How can I contact the host?',
      'I need help',
      'Emergency numbers',
    ],
  },
];
