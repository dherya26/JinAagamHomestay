# 🏠 HomestayHub - Complete Homestay Booking Platform

A full-stack web application for browsing and booking homestays with real-time queries and feedback management.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)
- [Database Setup](#database-setup)
- [Deployment](#deployment)

---

## ✨ Features

### User Features
- 🏠 **Browse Homestays** - View all available properties with details
- 💰 **Price Transparency** - Clear pricing per night
- 🛏️ **Property Details** - Bedrooms, bathrooms, max guests
- 🎯 **Amenities** - Complete facility listings
- 📅 **Availability Calendar** - Check dates availability
- ❓ **Ask Queries** - Contact hosts with questions
- ⭐ **Leave Feedback** - Rate and review properties
- 📱 **Responsive Design** - Works on all devices

### Backend Features
- MongoDB database for data persistence
- RESTful API endpoints
- Email validation
- Rating aggregation
- Query status tracking
- CORS enabled for frontend integration

---

## 🛠 Tech Stack

### Frontend
- **React** - UI framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Fetch API** - HTTP requests

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **CORS** - Cross-origin requests
- **dotenv** - Environment variables

---

## 🚀 Installation

### Prerequisites
- **Node.js** (v14 or higher)
- **MongoDB** (local or cloud)
- **npm** or **yarn**

### Step 1: Clone or Download Files

```bash
git clone <your-repo-url>
cd homestay-project
```

### Step 2: Backend Setup

```bash
# Install dependencies
npm install

# Create .env file from template
cp .env.example .env

# Edit .env with your MongoDB URI and settings
nano .env
```

### Step 3: Frontend Setup

If using React:
```bash
# Create React app (if not already created)
npx create-react-app client

# Copy the updated component
cp homestay-website-with-backend.jsx client/src/App.js

# Install dependencies
cd client
npm install
```

For `.env` in React app:
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## ⚙️ Configuration

### MongoDB Setup

#### Option 1: Local MongoDB
```bash
# Install MongoDB (if not installed)
# macOS with Homebrew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Default connection
MONGODB_URI=mongodb://localhost:27017/homestay
```

#### Option 2: MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a cluster
4. Get connection string
5. Add to `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/homestay?retryWrites=true&w=majority
```

### Environment Variables

Create `.env` file with:
```
# MongoDB
MONGODB_URI=mongodb://localhost:27017/homestay

# Server
PORT=5000
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000

# Admin controls
ADMIN_PASSWORD=admin123
MIN_STAY_NIGHTS=2

# JWT (optional)
JWT_SECRET=your-secret-key-here
```

---

## 🏃 Running the Application

### Terminal 1: Start Backend

```bash
# Install dependencies (first time only)
npm install

# Seed database with sample data
npm run seed

# Start server
npm start

# Or for development with auto-reload
npm run dev
```

Expected output:
```
🏠 HomestayHub Backend Server running on http://localhost:5000
MongoDB connected successfully
```

### Terminal 2: Start Frontend

```bash
cd client

# Install dependencies (first time only)
npm install

# Start React development server
npm start
```

Frontend will open at `http://localhost:3000`

---

## 📡 API Endpoints

### Homestays
- **GET** `/api/homestays` - Get all homestays
- **GET** `/api/homestays/:id` - Get single homestay
- **PUT** `/api/homestays/:id/availability` - Update availability

### Queries
- **POST** `/api/queries` - Submit new query
- **GET** `/api/queries` - Get all queries (admin)
- **GET** `/api/queries/homestay/:homestayId` - Get queries for property

### Bookings
- **POST** `/api/bookings` - Submit a booking request and notify the owner
- **GET** `/api/bookings` - Get all booking requests (admin)
- **GET** `/api/bookings/homestay/:homestayId` - Get booking requests for property
- **PATCH** `/api/bookings/:id/status` - Update booking status (`pending`, `confirmed`, `rejected`) with admin password

### Availability
- **GET** `/api/availability?homestayId=<id>&days=30` - Get daily availability with `isAvailable` per date
- **POST** `/api/availability/update` - Admin updates availability with `password`, `homestayId`, and `updates[]`
- **GET** `/availability` - Alias route for compatibility
- **POST** `/availability/update` - Alias route for compatibility

### Admin
- **POST** `/api/admin/verify` - Verify admin password before loading admin dashboard controls

### Feedback
- **POST** `/api/feedback` - Submit feedback/review
- **GET** `/api/feedback` - Get all feedback
- **GET** `/api/feedback/homestay/:homestayId` - Get feedback for property
- **GET** `/api/feedback/homestay/:homestayId/average-rating` - Get avg rating

### Health
- **GET** `/api/health` - Check server status

---

## 📁 Project Structure

```
homestay-project/
├── server.js                    # Main server file
├── package.json                 # Dependencies
├── .env.example                 # Environment template
├── models/
│   ├── Homestay.js             # Homestay schema
│   ├── Query.js                 # Query schema
│   └── Feedback.js              # Feedback schema
├── scripts/
│   └── seedData.js              # Database seeding
└── client/
    └── src/
        └── App.js               # React component (homestay-website-with-backend.jsx)
```

---

## 🗄️ Database Setup

### Seed Sample Data

Run this command to populate database with 6 sample homestays:

```bash
npm run seed
```

This adds:
1. Mountain View Estate - Himachal Pradesh
2. Coastal Breeze Home - Goa
3. Urban Comfort Apartments - Delhi
4. Village Retreat - Rajasthan
5. Lakeside Cottage - Uttarakhand
6. Heritage Mansion - Jaipur

### Manual Data Entry

Use MongoDB Compass or Atlas UI to add properties:

```javascript
{
  "name": "Property Name",
  "location": "City/Region",
  "price": 2000,
  "rating": 4.5,
  "reviews": 100,
  "facilities": ["WiFi", "Kitchen", "AC"],
  "availability": ["2025-04-10", "2025-04-11"],
  "maxGuests": 4,
  "bedrooms": 2,
  "bathrooms": 1,
  "owner": {
    "name": "Host Name",
    "email": "host@example.com",
    "phone": "+91-9876543210"
  }
}
```

---

## 📊 Database Schemas

### Homestay Schema
```javascript
{
  name: String (required),
  location: String (required),
  price: Number (required),
  facilities: [String],
  availability: [String], // YYYY-MM-DD format
  maxGuests: Number,
  bedrooms: Number,
  bathrooms: Number,
  owner: { name, email, phone },
  createdAt: Date,
  updatedAt: Date
}
```

### Query Schema
```javascript
{
  name: String (required),
  email: String (required),
  message: String (required),
  homestayId: ObjectId,
  status: String ('pending', 'answered', 'closed'),
  submittedAt: Date
}
```

### Feedback Schema
```javascript
{
  name: String (required),
  email: String (required),
  rating: Number (1-5, required),
  feedback: String (required),
  homestayId: ObjectId,
  submittedAt: Date
}
```

---

## 🐛 Troubleshooting

### Issue: "MongoDB connection failed"
**Solution:**
- Check MongoDB is running: `mongosh` or `mongo`
- Verify MONGODB_URI in .env
- Check MongoDB Atlas credentials

### Issue: "CORS error"
**Solution:**
- Verify CORS_ORIGIN in .env matches frontend URL
- Default: `http://localhost:3000`

### Issue: "Port already in use"
**Solution:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env
PORT=5001
```

### Issue: "Module not found"
**Solution:**
```bash
# Reinstall all dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## 🚢 Deployment

### Deploy Backend

#### Option 1: Heroku
```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main
```

#### Option 2: Railway, Render, or AWS
1. Create account on platform
2. Connect GitHub repo
3. Set environment variables
4. Deploy

### Deploy Frontend

#### Option 1: Vercel
```bash
npm install -g vercel
vercel
```

#### Option 2: Netlify
1. Build: `npm run build`
2. Deploy `build` folder
3. Set environment variable: `REACT_APP_API_URL=your_backend_url`

---

## 📝 Sample API Calls

### Create Query
```bash
curl -X POST http://localhost:5000/api/queries \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Is WiFi available?",
    "homestayId": "60d5ec49c1234"
  }'
```

### Submit Feedback
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "rating": 5,
    "feedback": "Amazing stay!",
    "homestayId": "60d5ec49c1234"
  }'
```

### Get Homestay Details
```bash
curl http://localhost:5000/api/homestays/60d5ec49c1234
```

---

## 🔐 Security Notes

- Never commit `.env` file
- Change JWT_SECRET in production
- Use HTTPS in production
- Validate all inputs on backend
- Implement rate limiting for APIs
- Use environment-specific configurations

---

## 📞 Support & Contact

- Email: support@homestayhub.com
- Phone: 1800-HOMESTAY
- Website: www.homestayhub.com

---

## 📄 License

MIT License - Feel free to use this for personal or commercial projects

---

## 🎉 Ready to Start?

1. Install dependencies: `npm install`
2. Configure MongoDB
3. Create `.env` file
4. Seed database: `npm run seed`
5. Start backend: `npm start`
6. Start frontend: `npm start` (in client folder)
7. Open `http://localhost:3000`

Happy hosting! 🏠✨
