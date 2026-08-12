const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const Homestay = require('./Homestay');

const sampleData = [
  {
    name: 'Mountain View Estate',
    location: 'Himachal Pradesh',
    description: 'Stunning mountain views with modern amenities and peaceful surroundings',
    price: 2500,
    rating: 4.8,
    reviews: 156,
    image: '🏡',
    facilities: ['WiFi', 'Kitchen', 'Hot Water', 'AC', 'Garden'],
    availability: ['2025-04-10', '2025-04-11', '2025-04-12', '2025-04-13', '2025-04-14'],
    owner: {
      name: 'Raj Kumar',
      email: 'raj@example.com',
      phone: '+91-9876543210'
    },
    maxGuests: 6,
    bedrooms: 3,
    bathrooms: 2
  },
  {
    name: 'Coastal Breeze Home',
    location: 'Goa',
    description: 'Beachfront property with complete amenities and stunning ocean views',
    price: 2000,
    rating: 4.6,
    reviews: 203,
    image: '🏖️',
    facilities: ['WiFi', 'Kitchen', 'Beach Access', 'Air-conditioned', 'Parking'],
    availability: ['2025-04-08', '2025-04-09', '2025-04-10', '2025-04-11'],
    owner: {
      name: 'Priya Singh',
      email: 'priya@example.com',
      phone: '+91-9876543211'
    },
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 1
  },
  {
    name: 'Urban Comfort Apartments',
    location: 'Delhi',
    description: 'Modern apartment in the heart of the city with all urban facilities',
    price: 1800,
    rating: 4.5,
    reviews: 89,
    image: '🏙️',
    facilities: ['WiFi', 'Kitchen', 'Laundry', 'Security', 'Elevator'],
    availability: ['2025-04-15', '2025-04-16', '2025-04-17', '2025-04-18', '2025-04-19', '2025-04-20'],
    owner: {
      name: 'Amit Patel',
      email: 'amit@example.com',
      phone: '+91-9876543212'
    },
    maxGuests: 3,
    bedrooms: 2,
    bathrooms: 1
  },
  {
    name: 'Village Retreat',
    location: 'Rajasthan',
    description: 'Authentic village experience with modern comfort and cultural immersion',
    price: 1500,
    rating: 4.7,
    reviews: 124,
    image: '🌄',
    facilities: ['WiFi', 'Traditional Kitchen', 'Open Terrace', 'Hot Water', 'Cultural Tours'],
    availability: ['2025-04-12', '2025-04-13', '2025-04-14', '2025-04-15'],
    owner: {
      name: 'Rajesh Thakur',
      email: 'rajesh@example.com',
      phone: '+91-9876543213'
    },
    maxGuests: 5,
    bedrooms: 2,
    bathrooms: 2
  },
  {
    name: 'Lakeside Cottage',
    location: 'Uttarakhand',
    description: 'Peaceful cottage by the lake with nature trails and adventure activities',
    price: 2200,
    rating: 4.9,
    reviews: 167,
    image: '🏞️',
    facilities: ['WiFi', 'Kitchen', 'Fireplace', 'Balcony', 'Adventure Tours'],
    availability: ['2025-04-05', '2025-04-06', '2025-04-07', '2025-04-08', '2025-04-09'],
    owner: {
      name: 'Sneha Sharma',
      email: 'sneha@example.com',
      phone: '+91-9876543214'
    },
    maxGuests: 4,
    bedrooms: 2,
    bathrooms: 1
  },
  {
    name: 'Heritage Mansion',
    location: 'Jaipur',
    description: 'Historic property with royal charm and modern luxury amenities',
    price: 3000,
    rating: 4.7,
    reviews: 98,
    image: '👑',
    facilities: ['WiFi', 'Chef Service', 'Pool', 'Spa', 'Cultural Tours', 'Car Service'],
    availability: ['2025-04-20', '2025-04-21', '2025-04-22', '2025-04-23', '2025-04-24'],
    owner: {
      name: 'Vikram Singh',
      email: 'vikram@example.com',
      phone: '+91-9876543215'
    },
    maxGuests: 8,
    bedrooms: 4,
    bathrooms: 3
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/homestay', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await Homestay.deleteMany({});
    console.log('Cleared existing homestays');

    // Insert sample data
    const result = await Homestay.insertMany(sampleData);
    console.log(`✅ Successfully seeded ${result.length} homestays`);

    // Display inserted data
    console.log('\n📍 Inserted Homestays:');
    result.forEach((home, index) => {
      console.log(`${index + 1}. ${home.name} - ₹${home.price}/night`);
    });

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
