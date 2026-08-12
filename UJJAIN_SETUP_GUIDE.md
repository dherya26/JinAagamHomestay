# 🚀 Quick Start Guide - Ujjain Property Website

## Step 1: Install Dependencies
```bash
npm install
npm install lucide-react
```

## Step 2: Update Your App.jsx
Replace the current component with:

```jsx
import UjjainProperty from './UjjainProperty';

function App() {
  return <UjjainProperty />;
}

export default App;
```

## Step 3: Ensure Backend is Running
Make sure your Express backend server is running on `http://localhost:5000`:

```bash
npm run dev
# or
node server.js
```

## Step 4: Run the React App
```bash
npm start
```

The app will open at `http://localhost:3000`

---

## 🎨 Customization Guide

### Change Property Details
Open `UjjainProperty.jsx` and modify the `property` object:

```jsx
const property = {
  id: '2BHK-UJJAIN-001',
  name: 'Your Property Name',
  location: 'Your Location',
  price: 3000,  // Change price
  description: 'Your description',
  checkInTime: '3:00 PM',  // Change timings
  checkOutTime: '12:00 PM',
  // ... modify other details
};
```

### Change Colors
Modify the color hex codes in the components:
- `#1e40af` - Dark Blue (primary)
- `#3b82f6` - Bright Blue (secondary)
- `#10b981` - Green (success)
- `#dc2626` - Red (price)

### Add/Remove Facilities
Update the `facilities` array in the `property` object:
```jsx
facilities: [
  'WiFi - High Speed',
  'Air-Conditioned',
  'Your New Facility',
  // Add or remove as needed
]
```

### Change Check-in/Check-out Times
```jsx
checkInTime: '2:00 PM',    // Modify this
checkOutTime: '11:00 AM',  // Modify this
```

### Customize Host Information
```jsx
owner: {
  name: 'Your Name',
  email: 'your@email.com',
  phone: '+91-XXXXXXXXXX',
  responseTime: '< 1 hour'
}
```

---

## 📅 Key Features Usage

### Availability Calendar
- The calendar auto-generates 90 days of available dates
- Users can click any date to select it
- Selected date shows in a confirmation message

### Guest Reviews/Feedback
- Users can submit reviews with ratings (1-5 stars)
- Reviews appear on the page after submission
- Average rating is displayed at the top

### Inquiry System
- Guests can ask questions
- Inquiries are stored in the database
- Host gets notifications to respond

### Wishlist
- Red heart icon in navigation
- Clicking it toggles the wishlist state
- Can be saved to local storage (optional)

---

## 🔄 API Endpoints Used

### Get Reviews
```
GET /api/feedback?homestayId=2BHK-UJJAIN-001
```

### Submit Inquiry
```
POST /api/queries
Body: {
  name: string,
  email: string,
  message: string,
  homestayId: string
}
```

### Submit Review
```
POST /api/feedback
Body: {
  name: string,
  email: string,
  rating: number (1-5),
  feedback: string,
  homestayId: string
}
```

---

## 🎬 Animation References

All animations are CSS-based for performance:

**Classes Available:**
- `.fade-in-up` - Fade in while sliding up
- `.slide-in-left` - Slide in from left (modals)
- `.pulse-button` - Pulsing glow effect
- `.float` - Floating animation (images)
- `.facility-card` - Hover lift effect
- `.review-card` - Translate on hover

---

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

All components use responsive grid layouts with `md:` and `lg:` prefixes.

---

## 🐛 Troubleshooting

### Images not loading?
- Check that emoji characters are rendering
- Verify `activeImageIndex` state is working
- Check carousel interval in `useEffect`

### API calls failing?
- Ensure backend is running on port 5000
- Check CORS settings in server.js
- Verify `.env` file has `REACT_APP_API_URL`

### Styles not applying?
- Check that Tailwind CSS is configured
- Verify inline styles are correct hex codes
- Clear browser cache and rebuild

### Forms not submitting?
- Check console for validation errors
- Verify API endpoint URLs match backend
- Ensure email validation passes

---

## 💡 Pro Tips

1. **Customize Images**: Replace emoji in `images` array with actual image URLs
2. **Add Contact Form**: Extend the inquiry modal with more fields
3. **Email Notifications**: Add email service for new inquiries
4. **Photo Gallery**: Implement image gallery instead of carousel
5. **Virtual Tour**: Add 360° virtual tour
6. **Map Integration**: Add Google Maps showing property location

---

## ✅ Checklist Before Deployment

- [ ] Update property details with real information
- [ ] Change owner name and contact details
- [ ] Add real property images
- [ ] Test all forms (inquiry, review)
- [ ] Check mobile responsiveness
- [ ] Verify API endpoints
- [ ] Test availability calendar
- [ ] Ensure animations work smoothly
- [ ] Update check-in/check-out times
- [ ] Add your price correctly
- [ ] Review all house rules
- [ ] Test on different browsers

---

## 🎯 Next Steps

1. **Backend Integration**: Ensure all API endpoints are working
2. **Database**: Verify MongoDB is connected
3. **Deployment**: Deploy to Vercel, Netlify, or your server
4. **SEO**: Add meta tags for search engines
5. **Analytics**: Add Google Analytics tracking
6. **Payment**: Integrate payment gateway for bookings

---

**Last Updated**: April 6, 2025  
**Version**: 1.0.0  
**Status**: ✅ Production Ready
