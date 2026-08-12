# 🚀 HomestayHub - Quick Start Guide

## What You Have

A complete **full-stack homestay booking platform** with:
✅ Backend API (Node.js + Express + MongoDB)
✅ Frontend (React)
✅ Database schemas
✅ Sample data seeder
✅ Complete documentation

---

## ⚡ Quick Setup (5 Minutes)

### 1️⃣ Install Node.js
Download from: https://nodejs.org/ (v14+)

### 2️⃣ Install MongoDB
**Option A: Local MongoDB**
- Download: https://www.mongodb.com/try/download/community
- Run: `mongod` in terminal

**Option B: MongoDB Atlas (Cloud - Recommended)**
- Go to: https://www.mongodb.com/cloud/atlas
- Create free cluster
- Get connection string

### 3️⃣ Setup Backend

```bash
# Navigate to project folder
cd homestay-project

# Install dependencies
npm install

# Create .env file (copy from .env.example)
# Add your MongoDB URI to MONGODB_URI=...

# Seed database with sample data
npm run seed

# Start backend server
npm start
```

**Expected:** `🏠 HomestayHub Backend Server running on http://localhost:5000`

### 4️⃣ Setup Frontend

```bash
# In another terminal
cd client

# Install dependencies
npm install

# Start React app
npm start
```

**Expected:** Browser opens at `http://localhost:3000`

---

## 📁 File Structure Explained

```
📦 homestay-project/
├── 📄 server.js                 ← Main backend file (START HERE)
├── 📄 package.json              ← Dependencies list
├── 📄 .env.example              ← Copy to .env and fill in values
├── 📄 README.md                 ← Full documentation
│
├── 📂 models/                   ← Database schemas
│   ├── Homestay.js
│   ├── Query.js
│   └── Feedback.js
│
├── 📂 scripts/
│   └── seedData.js              ← Run: npm run seed
│
└── 📂 client/                   ← React frontend
    └── src/
        └── App.js               ← Your React component
```

---

## 🛑 Common Issues & Fixes

### "Cannot find module 'express'"
```bash
npm install
```

### "MongoDB connection failed"
Check if MongoDB is running:
```bash
# macOS
brew services start mongodb-community

# Windows
Start MongoDB from Services

# Or use MongoDB Atlas instead
```

### "Port 5000 already in use"
```bash
# Change PORT in .env
PORT=5001
```

### "CORS error in browser"
Make sure backend and frontend URLs match:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`
- .env: `CORS_ORIGIN=http://localhost:3000`

---

## 🎯 What Each File Does

| File | Purpose |
|------|---------|
| `server.js` | Main Express server with all API routes |
| `models/Homestay.js` | Defines homestay property data structure |
| `models/Query.js` | Defines user question data structure |
| `models/Feedback.js` | Defines review/feedback data structure |
| `scripts/seedData.js` | Adds 6 sample properties to database |
| `homestay-website-with-backend.jsx` | React component that calls your API |

---

## 🔌 API Endpoints (Backend Only)

### Get all properties
```
GET http://localhost:5000/api/homestays
```

### Submit a question
```
POST http://localhost:5000/api/queries
Body: {
  "name": "John",
  "email": "john@example.com",
  "message": "Is WiFi available?",
  "homestayId": "property_id"
}
```

### Submit feedback
```
POST http://localhost:5000/api/feedback
Body: {
  "name": "Jane",
  "email": "jane@example.com",
  "rating": 5,
  "feedback": "Great stay!"
}
```

---

## 📊 Database (MongoDB)

After seeding, you'll have 6 properties:
1. 🏡 Mountain View Estate - Himachal Pradesh (₹2500)
2. 🏖️ Coastal Breeze Home - Goa (₹2000)
3. 🏙️ Urban Comfort Apartments - Delhi (₹1800)
4. 🌄 Village Retreat - Rajasthan (₹1500)
5. 🏞️ Lakeside Cottage - Uttarakhand (₹2200)
6. 👑 Heritage Mansion - Jaipur (₹3000)

All can be modified in MongoDB Atlas or MongoDB Compass

---

## 🎨 Customization

### Change Sample Data
Edit `scripts/seedData.js` - modify the `sampleData` array

### Change API URL
In React component, update:
```javascript
const API_URL = 'http://localhost:5000/api';
```

### Change Port
Edit `.env`:
```
PORT=5001
```

### Change Database Name
Edit `.env`:
```
MONGODB_URI=mongodb://localhost:27017/my_homestay_app
```

---

## 🚢 Ready to Deploy?

### Heroku (Backend)
```bash
npm install -g heroku
heroku create your-app-name
git push heroku main
```

### Vercel (Frontend)
```bash
npm install -g vercel
vercel
```

See README.md for detailed deployment instructions

---

## 📞 Need Help?

1. Check README.md for full documentation
2. Review the code comments in server.js
3. Check API endpoint examples above
4. Verify MongoDB is running
5. Check browser console for errors

---

## ✅ You're Ready!

1. Run `npm install`
2. Setup MongoDB
3. Create `.env` file
4. Run `npm run seed`
5. Run `npm start`
6. Open http://localhost:3000

**Happy coding! 🚀**
