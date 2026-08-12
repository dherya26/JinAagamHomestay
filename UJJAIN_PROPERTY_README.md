# 🏠 Ujjain Luxury 2BHK Retreat - Single Property Website

A modern, beautifully designed single property showcasing website for a **Premium 2BHK Apartment** in Ujjain, Madhya Pradesh. Built with React, featuring smooth animations, responsive design, and comprehensive property details.

## ✨ Features

### 🎨 Modern Design
- **Gradient Backgrounds**: Beautiful blue gradient color scheme throughout
- **Smooth Animations**: Fade-in, slide-in, float, and pulse animations
- **Responsive Layout**: Fully responsive on mobile, tablet, and desktop
- **Image Carousel**: Auto-rotating property images with manual controls
- **Hover Effects**: Interactive facility cards with smooth transitions

### 🏢 Property Details
- **2 Bedrooms, 2 Bathrooms**
- **1200 sqft Living Area**
- **Capacity: 5 Guests Maximum**
- **Premium Location**: Near Mahakaleshwar Temple, Ujjain
- **Price**: ₹2,500 per night

### 📅 Availability Features
- **90-Day Calendar**: Pre-populated with available dates
- **Interactive Date Selection**: Guests can select their preferred dates
- **Visual Feedback**: Selected dates highlighted with confirmations

### 🛏️ Special Check-in/Check-out Times
- **Check-in**: 2:00 PM (14:00)
- **Check-out**: 11:00 AM (11:00)

### 🏆 Comprehensive Amenities
- High-speed WiFi
- Air-Conditioning (Inverter)
- Fully Equipped Kitchen
- 24/7 Hot Water
- Laundry Service
- Free Parking
 Working Desk
 Balcony with City View
 24/7 Security
 Housekeeping

### 📝 House Rules
- No smoking inside property
- Quiet hours: 10 PM - 8 AM
- Pets allowed with permission
- Events/parties need approval
- Strict 11 AM checkout

### 💬 Guest Features
- **Query System**: Guests can ask questions to the host
- **Review/Feedback System**: Guests can leave ratings and reviews
- **Wishlist Feature**: Heart icon to save property
- **Host Information**: Verified host details with response time < 1 hour
- **Real-time Updates**: Reviews display dynamically

### 📱 Responsive Sections
1. **Navigation**: Sticky header with wishlist and inquiry buttons
2. **Hero Section**: Eye-catching image carousel
3. **Property Header**: Title, price, location, and ratings
4. **Highlights**: 4 key selling points with checkmarks
5. **Property Details**: Bedrooms, bathrooms, area, max guests
6. **Check-in/Check-out Info**: Clear timing information
7. **Host Card**: Verified host details and contact info
8. **Amenities Grid**: 12 facilities with check icons
9. **Availability Calendar**: 24 upcoming dates for selection
10. **House Rules**: 5 important rules clearly listed
11. **Reviews Section**: Guest feedback and ratings
12. **Inquiry & Review Modals**: Beautiful forms with validation
13. **Footer**: Quick links and contact information

## 🎯 Color Scheme
- **Primary Blue**: #1e40af (Dark Blue)
- **Secondary Blue**: #3b82f6 (Bright Blue)
- **Light Blue**: #dbeafe, #f0f9ff (Backgrounds)
- **Accent Green**: #10b981 (Check marks, positive actions)
- **Red Alert**: #dc2626 (Price, important)

## 🎬 Animations Included
- `fadeInUp`: Content slides up with fade
- `slideInLeft`: Modals slide in from left
- `pulse-glow`: Pulsing glow effect on buttons
- `float`: Smooth floating animation for images
- `hover-effect`: Cards lift on hover
- `transition-all`: Smooth color and shadow transitions

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- React (v17 or higher)
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Required packages
npm install lucide-react

# Environment setup
# Create .env file with:
REACT_APP_API_URL=http://localhost:5000/api
```

### Usage
Replace the main app component with UjjainProperty:

```jsx
import UjjainProperty from './UjjainProperty';

function App() {
  return <UjjainProperty />;
}

export default App;
```

## 📡 API Integration

The component connects to the following endpoints:
- `GET /api/feedback?homestayId=2BHK-UJJAIN-001` - Fetch reviews
- `POST /api/queries` - Submit guest inquiries
- `POST /api/feedback` - Submit guest reviews

### Expected API Response Format

**Feedback/Reviews:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "rating": 5,
  "feedback": "Amazing property!",
  "submittedAt": "2025-04-06T10:30:00Z",
  "homestayId": "2BHK-UJJAIN-001"
}
```

## 🚀 Features to Customize

Edit the `property` object in the component:
- `name`: Property title
- `price`: Price per night
- `location`: Full address
- `bedrooms`, `bathrooms`: Count
- `facilities`: Array of amenities
- `owner`: Host details
- `checkInTime`, `checkOutTime`: Check timings
- `highlights`: 4 key selling points
- `rulesAndRegulations`: House rules

## 📊 Performance Optimizations
- Auto-rotating image carousel (5-second intervals)
- Lazy loading for reviews
- CSS animations instead of JS animations
- Optimized re-renders with React hooks
- Efficient URL generation for dates

## 🔒 Security
- Email validation on input forms
- XSS protection through React's default escaping
- CORS enabled for API calls
- Error handling for failed requests

## 📱 Browser Compatibility
- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Key Technologies
- **React**: Frontend framework
- **Lucide Icons**: Beautiful icon library
- **CSS Animations**: Smooth, hardware-accelerated animations
- **Inline Styles**: Dynamic styling with React
- **Fetch API**: API communication
- **ES6+**: Modern JavaScript

## 📞 Contact Information
- **Host**: Priya Singh
- **Email**: priya@ujjainretreats.com
- **Phone**: +91-9876543210
- **Response Time**: < 1 hour

## 📝 License
MIT License - Feel free to customize and use for your property

## 🎉 Highlights
✅ Modern & unique design  
✅ Fully responsive  
✅ Smooth animations  
✅ Interactive elements  
✅ Guest feedback system  
✅ Availability calendar  
✅ Check-in/Check-out details  
✅ Professional styling  
✅ Easy customization  
✅ Production-ready  

---

**Created**: April 6, 2025  
**Version**: 1.0.0
