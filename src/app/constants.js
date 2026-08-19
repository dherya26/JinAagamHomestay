const API_URL =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.REACT_APP_API_URL) ||
  'http://localhost:5000/api';
export const LOGO_SRC = '/LogoHome.png';

const FALLBACK_HOME = {
  _id: 'mock-homestay-ujjain-1',
  name: 'Luxe 2BHK Homestay in Ujjain',
  location: 'Ujjain, Madhya Pradesh',
  description:
    'A thoughtfully designed 2BHK stay near Mahakaleshwar Temple with calm interiors, family-ready amenities, and smooth check-in for short and long stays.',
  price: 2500,
  rating: 4.8,
  maxGuests: 5,
  availability: Array.from({ length: 20 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return d.toISOString().slice(0, 10);
  }),
};

const HERO_IMAGES = [
  { src: '/Jinaagam_front.jpg', fallback: 'linear-gradient(150deg, #eef2ef 0%, #d9e2da 44%, #f7faf6 100%)', heroFocus: 'center top' },
  { src: '/Jinaagam_Haal.JPG', fallback: 'linear-gradient(150deg, #ece2d6 0%, #dfd0bd 48%, #f8f2e8 100%)', heroFocus: 'center center' },
  { src: '/Jinaagam_kitchen.jpg', fallback: 'linear-gradient(150deg, #f5e9df 0%, #edd4c7 48%, #fff8f2 100%)', heroFocus: 'center center' },
  { src: '/bedroom5.jpeg', fallback: 'linear-gradient(150deg, #ece3d7 0%, #ddd0bf 44%, #f8f3eb 100%)', heroFocus: 'center 45%' },
  { src: '/bed1.jpeg', fallback: 'linear-gradient(145deg, #f2ece0 0%, #e6dcc8 45%, #faf6ee 100%)', heroFocus: 'center 46%' },
  { src: '/hall2.jpeg', fallback: 'linear-gradient(150deg, #ece2d6 0%, #dfd0bd 48%, #f8f2e8 100%)', heroFocus: 'center 48%' },
  { src: '/hall4.jpeg', fallback: 'linear-gradient(150deg, #eceff1 0%, #d8dee3 50%, #f7f9fb 100%)', heroFocus: 'center 45%' },
  { src: '/hall8.jpeg', fallback: 'linear-gradient(155deg, #eee4d5 0%, #dfd0bc 52%, #f7f1e7 100%)', heroFocus: 'center 44%' },
  { src: '/bedroom1.jpeg', fallback: 'linear-gradient(150deg, #e9e0d5 0%, #d9cdbd 46%, #f5f0e7 100%)', heroFocus: 'center 44%' },
];

const HOMESTAY_GALLERY_IMAGES = [
  { src: '/Jinaagam_front.jpg' },
  { src: '/Jinaagam_living_room.jpg' },
  { src: '/Jinaagam_Haal.JPG' },
  { src: '/Jinaagam_kitchen.jpg' },
  { src: '/bedroom5.jpeg' },
  { src: '/bed1.jpeg' },
  { src: '/bed.jpeg' },
  { src: '/bed4.jpeg' },
  { src: '/bedroom.jpeg' },
  { src: '/bedroom1.jpeg' },
  { src: '/bedroom2.jpeg' },
  { src: '/bedroom3.jpeg' },
  { src: '/hall2.jpeg' },
  { src: '/hall4.jpeg' },
  { src: '/hall.jpeg' },
  { src: '/hall1.jpeg' },
  { src: '/hall3.jpeg' },
  { src: '/hall5.jpeg' },
  { src: '/hall6.jpeg' },
  { src: '/hall7.jpeg' },
  { src: '/hall8.jpeg' },
  { src: '/hall9.jpeg' },
  { src: '/halll1.jpeg' },
  { src: '/halll2.jpeg' },
  { src: '/halll4.jpeg' },
  { src: '/kitchen.jpeg' },
  { src: '/porch.jpeg' },
  { src: '/porch1.jpeg' },
  { src: '/washarea.jpeg' },
  { src: '/washroom.jpeg' },
  { src: '/washroom1.jpeg' },
  // removed: washroom3.jpeg (user requested removal)
];

const NEARBY_SPOTS = ['Mahakal Temple', 'KaalBhairav Temple', 'Jain Temple', 'Kshipra River'];
const AMENITIES = ['Clean Rooms', 'High-Speed WiFi', 'Kitchen', '24x7 Water Supply', 'Air Conditioned'];
const FACILITY_HIGHLIGHTS = ['Free parking', 'Free WiFi', 'Private bathroom', 'Balcony', 'Air conditioning'];
const PRIORITY_AMENITIES = [
  'Free WiFi',
  'Free Parking',
  'Air Conditioning',
  'Private Bathroom',
  'Full Kitchen',
  'Balcony',
  '24/7 Support',
];
const FACILITY_GROUPS = [
  {
  title: 'Great for your stay',
  items: [
    'Parking',
    'Garden Facing',
    'Well-Ventilated Space',
    'Air Conditioning',
    'Free WiFi',
    'Terrace',
    'Kitchen',
    'Power Backup',
    '3 Washrooms',
    'Smoke-free property',
    'Hygienic Environment',
    '24/7 Hot Water'
  ],
},
  {
  title: 'Bathroom',
  items: [
    'Towels',
    'Slippers',
    'Indian & Western Toilet Options',
    'Hot Water Geyser',
    'Shower',
    'Body Wash & Shampoo'
  ],
},
  {
  title: 'Building Characteristics',
  items: [
    'Private Apartment',
    'Ground Floor Property',
    'Detached Unit',
    'Garden Facing'
  ],
},
  {
    title: 'Internet',
    items: ['WiFi is available in all areas and is free of charge'],
  },
 {
  title: 'Kitchen',
  items: [
    'Electric Kettle',
    'Induction Cooktop',
    'Crockery & Cutlery',
    'Refrigerator',
    'Basic Cooking Essentials',
    'Well-Ventilated Space'
  ],
},
  {
    title: 'Living Area',
    items: ['Sofa', 'Sofa-cum bed', 'Double Bed', 'Air conditioner', 'Sitting area','Spacious'],
  },

  {
    title: 'Room Amenities',
    items: ['Socket near the bed', 'Double Bed', 'Drying rack for clothing', 'Almirah','Fully Furnished', 'Clothes rack', 'Tile/Marble floor','Linens','Pillows', 'Fan'],
  },
  {
    title: 'Accessibility',
    items: ['Entire unit wheelchair accessible', 'Upper floors accessible by stairs only', 'Entire unit located on ground floor'],
  },
  {
    title: 'Entertainment & Family Services',
    items: ['Board games/puzzles', 'Books for children'],
  },
  {
    title: 'Cleaning Services',
    items: ['Daily housekeeping'],
  },
  
  {
    title: 'Languages Spoken',
    items: ['English', 'Hindi'],
  },
];
const OWNER_EMAIL = 'jinaagamhomestay@gmail.com';
const OWNER_PHONE = '+91 87703 67118';
const HOMESTAY_MAP_URL = 'https://maps.app.goo.gl/QVjBskgPXyKRXSGD6';
const HOMESTAY_MAP_EMBED_URL = 'https://www.google.com/maps?q=JinAagam%20HomeStay%20Near%20Mahakal%2C%20Ujjain%2C%20Madhya%20Pradesh&z=17&output=embed';
const HOMESTAY_MAP_ADDRESS = 'Near Mahakal Temple, Ujjain, Madhya Pradesh';

const TRUST_BADGES = [
  { icon: 'star', title: '4.8 Rating', subtitle: 'Loved by travelers and pilgrims' },
  { icon: 'verified', title: 'Verified Host', subtitle: 'Trusted by families and pilgrims' },
  { icon: 'secure', title: '100% Secure Booking', subtitle: 'Protected guest details and support' },
];

const ROOM_SHOWCASE = [
  {
    name: 'Deluxe Suite',
    image: '/bedroom5.jpeg',
    amenities: ['Private bathroom', 'AC', 'Free WiFi'],
    capacity: 'Up to 3 guests',
    price: 'From INR 2,500/night',
  },
  {
    name: 'Family Comfort Room',
    image: '/bed1.jpeg',
    amenities: ['Balcony', 'Kitchen access'],
    capacity: 'Up to 4 guests',
    price: 'From INR 2,900/night',
  },
  {
    name: 'Pilgrim Peace Room',
    image: '/hall2.jpeg',
    amenities: ['Quiet zone', 'Morning tea setup', 'Fast WiFi'],
    capacity: 'Up to 2 guests',
    price: 'From INR 2,200/night',
  },
  {
    name: 'Premium 2BHK Retreat',
    image: '/hall4.jpeg',
    amenities: ['3 bathrooms', 'Full kitchen', 'Living lounge'],
    capacity: 'Up to 5 guests',
    price: 'From INR 3,400/night',
  },
];

const SAMPLE_TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    rating: 5,
    stayDate: 'Stayed in March 2026',
    quote: 'Felt like staying with family, not a hotel. The hospitality was exceptional and the location near Mahakal Temple is perfect for pilgrims. Highly recommend!',
  },
  {
    name: 'Rajesh Kumar',
    location: 'Delhi, India',
    rating: 5,
    stayDate: 'Stayed in February 2026',
    quote: 'Best decision for our family retreat. Clean rooms, delicious home-cooked meals, and such welcoming hosts. We are already planning our next visit!',
  },
  {
    name: 'Anjali Patel',
    location: 'Ujjain, India',
    rating: 5,
    stayDate: 'Stayed in January 2026',
    quote: 'The peaceful atmosphere and attention to detail made our spiritual journey memorable. The host is always available to help. Perfect for anyone seeking authentic local experience.',
  },
];

const FAQS = [
  {
    q: 'What is your cancellation policy?',
    a: 'Cancellation terms are shared clearly during confirmation. We always try to support date changes whenever possible.',
  },
  {
    q: 'Is breakfast included?',
    a: 'Breakfast can be arranged on request. We also guide you to trusted nearby options if you prefer local dining.',
  },
  {
    q: 'Can we cook in the kitchen?',
    a: 'Yes, the full kitchen is available for light family cooking. Please keep shared areas clean for everyone.',
  },
  {
    q: 'What is the WiFi speed?',
    a: 'High-speed broadband is available throughout the property. It works well for video calls, streaming, and remote work.',
  },
  {
    q: 'Are pets allowed?',
    a: 'At the moment pets are not allowed to maintain hygiene and comfort standards for all guests.',
  },
  {
    q: 'How do I get from the railway station to your place?',
    a: 'JinAagam HomeStay is around 8 minutes from Ujjain Railway Station. We can share simple pickup and auto/taxi guidance after booking.',
  },
];

const AMENITY_DETAILS = {
  'Clean Rooms': 'Freshly prepared rooms with daily upkeep and linens.',
  'High-Speed WiFi': 'Stable internet for work, video calls, and streaming.',
  Kitchen: 'Home-style kitchen setup for family meals and tea breaks.',
  '24x7 Water Supply': 'Reliable hot and cold water availability all day.',
  'Air Conditioned': 'Comfort cooling for restful stays in every season.',
};

const NEARBY_DETAILS = {
  'Mahakal Temple': 'Quick temple access for a peaceful spiritual visit.',
  'KaalBhairav Temple': 'A revered spiritual landmark with easy local access.',
  'Jain Temple': 'Calm and clean surroundings within short travel time.',
  'Kshipra River': 'Popular nearby location for quick visits and walks.',
};

const NEARBY_MEDIA = {
  'Mahakal Temple': { image: '/Mahakaleshwar_Temple,_Ujjain.jpg', distance: '15 minutes away', emoji: '🕉️' },
  'KaalBhairav Temple': { image: '/kaal%20Bhairav.webp', distance: '20 minutes away', emoji: '🙏' },
  'Jain Temple': { image: '/jain%20Temple.webp', distance: '25 minutes away', emoji: '☮️', mapLink: 'https://maps.app.goo.gl/QjqxPCUYmWuUpw1w9' },
  'Kshipra River': { image: '/ujjain_900.jpg', distance: '30 minutes away', emoji: '🌊' },
};

const UJJAIN_GUIDE_SECTIONS = [
  {
    title: 'Mahakaleshwar Temple Timings',
    icon: 'temple',
    items: ['Bhasma Aarti: 3:00 AM - 5:30 AM', 'Morning Aarti: 7:00 AM', 'Bhog Aarti: 10:00 AM', 'Sandhya Aarti: 5:00 PM', 'Shayan Aarti: 10:20 PM'],
    note: 'Timings can change on special occasions and festivals.',
  },
  {
    title: 'Bhasma Aarti Booking',
    icon: 'calendar',
    items: ['Tatkal booking opens at 8:00 AM for next-day aarti', 'Normal booking can be done one month in advance', 'For July visits, booking opens on 1 June at 8:00 AM'],
    note: 'Plan early for popular dates and peak pilgrim seasons.',
  },
  {
    title: 'Other Must-Visit Temples',
    icon: 'sparkles',
    items: ['Kal Bhairav Temple - famous for liquor offering', 'Harsiddhi Temple - ancient Shakti temple', 'Mangalnath Temple - considered the Tropic of Cancer point', 'Chintaman Ganesh Temple - one of the oldest temples', 'ISKCON Temple - peaceful Krishna temple'],
    note: 'All are easy additions to a spiritual Ujjain itinerary.',
  },
  {
    title: 'Other Places to Visit',
    icon: 'map',
    items: ['Jantar Mantar (Vedh Shala) - 9:00 AM to 5:00 PM', 'Mahakal Lok Corridor - grand spiritual walk experience'],
    note: 'These are ideal for a relaxed afternoon or evening visit.',
  },
  {
    title: 'Local Food to Try',
    icon: 'utensils',
    items: ['Pohe & Jalebi for breakfast', 'Dal Bafla', 'Kachori', 'Famous local snacks and sweets', 'Popular markets: Freeganj, Tower Chowk, Namakheda'],
    note: 'Explore the city’s food lanes for an authentic local taste.',
  },
  {
    title: 'Suggested 1-Day Itinerary',
    icon: 'clock',
    items: ['12:00 AM - 1:00 AM: leave for Mahakal', '3:00 AM - 5:00 AM: Bhasma Aarti', '5:00 AM: breakfast & rest', 'Afternoon: Mangalnath and Mahakal Lok Corridor', 'Evening: Ram Ghat aarti and nearby temple visits'],
    note: 'A simple plan for guests who want a full Ujjain experience in one day.',
  },
  {
    title: 'Travel Tips',
    icon: 'shield',
    items: ['Carry valid ID proof', 'Wear traditional clothes for temple visits', 'Expect crowds on weekends and holidays', 'Keep belongings safe and travel light'],
    note: 'Small preparations make temple visits smoother and more peaceful.',
  },
];

export {
  API_URL,
  FALLBACK_HOME,
  HERO_IMAGES,
  HOMESTAY_GALLERY_IMAGES,
  NEARBY_SPOTS,
  AMENITIES,
  FACILITY_HIGHLIGHTS,
  PRIORITY_AMENITIES,
  FACILITY_GROUPS,
  OWNER_EMAIL,
  OWNER_PHONE,
  HOMESTAY_MAP_URL,
  HOMESTAY_MAP_EMBED_URL,
  HOMESTAY_MAP_ADDRESS,
  TRUST_BADGES,
  ROOM_SHOWCASE,
  SAMPLE_TESTIMONIALS,
  FAQS,
  AMENITY_DETAILS,
  NEARBY_DETAILS,
  NEARBY_MEDIA,
  UJJAIN_GUIDE_SECTIONS,
};
