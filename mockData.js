function buildDateRange(startDate, endDate) {
  const result = [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);

  const cursor = new Date(start);
  while (cursor <= end) {
    result.push(cursor.toISOString().slice(0, 10));
    cursor.setDate(cursor.getDate() + 1);
  }

  return result;
}

const homestays = [
  {
    _id: 'mock-homestay-ujjain-1',
    name: 'Luxe 2BHK Ujjain Retreat',
    location: 'Ujjain, Madhya Pradesh',
    description: 'Modern 2BHK home with premium comforts, ideal for families, couples, and temple visitors near Mahakaleshwar.',
    price: 2500,
    rating: 4.8,
    reviews: 24,
    image: '/DSC00929.JPG',
    facilities: [
      'WiFi - High Speed',
      'Air-Conditioned',
      'Fully Equipped Kitchen',
      'Hot Water 24/7',
      'Parking Available',
      'Balcony with City View'
    ],
    availability: buildDateRange('2026-04-07', '2026-05-10'),
    owner: {
      name: 'Priya Singh',
      email: 'jinaagamhomestay@gmail.com',
      phone: '+91 87703 67118'
    },
    maxGuests: 5,
    bedrooms: 2,
    bathrooms: 2,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const queries = [];
const feedback = [];
const bookings = [];
const availability = homestays.flatMap((home) =>
  (home.availability || []).map((date) => ({
    homestayId: home._id,
    date,
    isAvailable: true,
    updatedAt: new Date().toISOString(),
  }))
);

module.exports = {
  homestays,
  queries,
  feedback,
  bookings,
  availability,
};