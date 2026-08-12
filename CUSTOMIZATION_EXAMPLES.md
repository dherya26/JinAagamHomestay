# 🎨 Customization Examples - Property Website

## Example 1: Change to Your 2BHK Details

### Update Property Information
```javascript
const property = {
  id: '2BHK-UJJAIN-CUSTOM',
  name: 'My Luxe 2BHK Home',
  location: 'Ujjain, Madhya Pradesh, India',
  description: 'Experience authentic Indian hospitality with modern comforts in our beautifully designed 2BHK apartment.',
  price: 2500,  // Your price
  rating: 4.8,
  reviews: 24,
  checkInTime: '2:00 PM',
  checkOutTime: '11:00 AM',
  
  owner: {
    name: 'Your Name',
    email: 'your.email@gmail.com',
    phone: '+91-9XXXXXXXXX',
    responseTime: '< 1 hour'
  },
  
  facilities: [
    'WiFi - High Speed',
    'Air-Conditioned',
    'Fully Equipped Kitchen',
    // Add your facilities
  ]
};
```

---

## Example 2: Change Color Scheme (From Blue to Green)

### Original (Blue)
```jsx
// Navigation background
style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)' }}

// Text color
style={{ color: '#1e40af' }}

// Light background
style={{ background: '#dbeafe' }}
```

### New (Green Scheme)
```jsx
// Navigation background
style={{ background: 'linear-gradient(135deg, #059669 0%, #047857 100%)' }}

// Text color
style={{ color: '#065f46' }}

// Light background
style={{ background: '#d1fae5' }}

// Accent (was yellow)
style={{ color: '#10b981' }}  // Green
```

### Color Reference - Green
```
Light: #d1fae5
Base Light: #a7f3d0
Medium: #6ee7b7
Bright: #34d399
Base: #10b981
Dark: #059669
Darker: #047857
Darkest: #065f46
```

---

## Example 3: Add More Facilities

### Current (12 Facilities)
```javascript
facilities: [
  'WiFi - High Speed',
  'Air-Conditioned (Inverter)',
  'Fully Equipped Kitchen',
  'Hot Water 24/7',
  'Laundry Service',
  'Parking Available',
  'TV with Cable',
  'Working Desk',
  'Balcony with City View',
  'Security 24/7',
  'Housekeeping'
]
```

### Extended (More Facilities)
```javascript
facilities: [
  'WiFi - High Speed',
  'Air-Conditioned (Inverter)',
  'Fully Equipped Kitchen',
  'Hot Water 24/7',
  'Laundry Service',
  'Parking Available',
  'TV with Cable',
  'Working Desk',
  'Balcony with City View',
  'Security 24/7',
  'Housekeeping',
  'Iron & Ironing Board',
  // New additions
  'Bathroom Heater',
  'Mosquito Repellent',
  'Fire Extinguisher',
  'First Aid Kit',
  'Cooking Utensils',
  'Bed Linen Change Weekly',
  'Welcome Beverages',
  'Temple Tour Arrangement',
  'Local Market Guide',
  'Luggage Storage'
]
```

---

## Example 4: Update Check-in/Check-out Times

### Standard Times (Current)
```javascript
checkInTime: '2:00 PM',    // 14:00
checkOutTime: '11:00 AM',  // 11:00
```

### Early Check-in/Late Checkout
```javascript
checkInTime: '12:00 PM',   // 12:00 (midday)
checkOutTime: '4:00 PM',   // 16:00 (afternoon)
```

### Late Check-in/Early Checkout
```javascript
checkInTime: '4:00 PM',    // 16:00 (evening)
checkOutTime: '9:00 AM',   // 09:00 (morning)
```

---

## Example 5: Replace Emoji Images with Real URLs

### Current (Emoji)
```javascript
images: ['🏠', '✨', '🌟', '💎']
```

### Real Images
```javascript
images: [
  'https://images.unsplash.com/photo-bedroom1.jpg',
  'https://images.unsplash.com/photo-livingroom.jpg',
  'https://images.unsplash.com/photo-kitchen.jpg',
  'https://images.unsplash.com/photo-bathroom.jpg'
]
```

### Update Display
```jsx
// Change from text to img tag
<img 
  src={property.images[activeImageIndex]} 
  alt="Property"
  className="w-full h-full object-cover"
/>
```

---

## Example 6: Customize House Rules

### Current Rules
```javascript
rulesAndRegulations: [
  'No smoking inside the property',
  'Guests must respect quiet hours (10 PM - 8 AM)',
  'Pets allowed with prior permission',
  'Events/parties need host approval',
  'Checkout by 11 AM sharp'
]
```

### Family-Friendly Rules
```javascript
rulesAndRegulations: [
  'Perfect for families with children',
  'Peaceful environment - respect quiet hours (10 PM - 8 AM)',
  'Pets allowed (cats/dogs) - small pets only',
  'No smoking or alcohol inside',
  'No loud music or parties',
  'Kitchen use allowed - keep clean',
  'Laundry service available daily',
  'Checkout by 11 AM sharp'
]
```

### Corporate/Professional Rules
```javascript
rulesAndRegulations: [
  'High-speed WiFi for professionals',
  '24/7 working desk access',
  'Quiet office environment',
  'Conference calls permitted',
  'Refundable security deposit required',
  'Easy cancellation policy',
  'Checkout by 11 AM'
]
```

---

## Example 7: Modify Highlights

### Current Highlights
```javascript
highlights: [
  'Prime location near Mahakaleshwar Temple',
  'Modern amenities with traditional warmth',
  'Perfect for families and long-term stays',
  'Verified & Recommended by 24+ guests'
]
```

### Premium Property Highlights
```javascript
highlights: [
  'Luxury 2BHK with premium furnishings',
  'Only 500m from Mahakaleshwar Temple',
  'Best-in-class amenities and service',
  '4.8★ rated by verified guests'
]
```

### Budget-Friendly Highlights
```javascript
highlights: [
  'Affordable luxury accommodation',
  'Close to all major attractions',
  'Fully equipped and clean',
  'Host responds within 1 hour'
]
```

---

## Example 8: Font Size Adjustments

### Make Text Larger (Premium Feel)
```jsx
// Main heading
<h1 className="text-5xl md:text-6xl font-bold">  {/* Changed from 5xl */}
  {property.name}
</h1>

// Section heading
<h2 className="text-4xl font-bold">  {/* Changed from 3xl */}
  {property.name}
</h2>
```

### Make Text Smaller (Compact)
```jsx
// Main heading
<h1 className="text-3xl md:text-4xl font-bold">  {/* Changed from 4xl */}
  {property.name}
</h1>

// Section heading
<h2 className="text-xl font-bold">  {/* Changed from 2xl */}
  {property.name}
</h2>
```

---

## Example 9: Add More Review Rating Options

### Current
```jsx
<option value="5">⭐⭐⭐⭐⭐ Excellent</option>
<option value="4">⭐⭐⭐⭐ Good</option>
<option value="3">⭐⭐⭐ Average</option>
<option value="2">⭐⭐ Poor</option>
<option value="1">⭐ Very Poor</option>
```

### Enhanced with Comments
```jsx
<option value="5">⭐⭐⭐⭐⭐ Excellent - Exceed expectations</option>
<option value="4">⭐⭐⭐⭐ Good - Well satisfied</option>
<option value="3">⭐⭐⭐ Average - As expected</option>
<option value="2">⭐⭐ Below Average - Expected better</option>
<option value="1">⭐ Poor - Very disappointed</option>
```

---

## Example 10: Update Navigation Title

### Current
```jsx
<h1 className="text-2xl font-bold" style={{ color: '#1e40af' }}>
  Ujjain Retreat
</h1>
<p className="text-xs" style={{ color: '#3b82f6' }}>
  Luxe 2BHK Living
</p>
```

### Alternative Titles
```jsx
// Modern
<h1>Urban 2BHK Ujjain</h1>
<p>Luxury Living Spaces</p>

// Cultural
<h1>Ujjain Heritage Homes</h1>
<p>Experience Local Culture</p>

// Personal
<h1>Priya's 2BHK Home</h1>
<p>Your Home Away From Home</p>

// Business
<h1>Premier Ujjain Stay</h1>
<p>Corporate Accommodation</p>
```

---

## Example 11: Change Image Carousel Interval

### Default (5 seconds)
```javascript
useEffect(() => {
  const imageInterval = setInterval(() => {
    setActiveImageIndex((prev) => (prev + 1) % property.images.length);
  }, 5000);  // 5 seconds
  return () => clearInterval(imageInterval);
}, []);
```

### Faster (2 seconds)
```javascript
}, 2000);  // 2 seconds
```

### Slower (10 seconds)
```javascript
}, 10000);  // 10 seconds
```

### Manual Only (No Auto-Rotate)
```javascript
// Remove the useEffect interval entirely
const imageInterval = null;
```

---

## Example 12: Add Additional Property Info

### Add Pool/Gym Status
```javascript
amenities: {
  pool: true,
  gym: false,
  parking: true,
  wifi: true
}

// Display in component
<div className="flex gap-4">
  {property.amenities.pool && <span>🏊 Pool Available</span>}
  {property.amenities.gym && <span>💪 Home Gym</span>}
  {property.amenities.parking && <span>🅿️ Free Parking</span>}
</div>
```

---

## Example 13: Modify Responsive Grid

### Default (3 facilities per row on desktop)
```jsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
```

### More Columns
```jsx
className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4"
```

### Fewer Columns
```jsx
className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4"
```

---

## Example 14: Add Seasonal Pricing

### Static Price (Current)
```javascript
price: 2500;
```

### Dynamic Seasonal Pricing
```javascript
pricing: {
  offSeason: 2000,    // Jan-Mar, May-Jun
  peakSeason: 3500,   // July-Aug (monsoon)
  festivalSeason: 4000 // Oct-Nov (season)
}

// Display logic would go in component
```

---

## Example 15: Template for Different Property Types

### Beach House Template
```javascript
const beachProperty = {
  name: 'Coastal Paradise 2BHK',
  facilities: [
    'Beach Access',
    'Sea View Balcony',
    'Outdoor Shower',
    'Beach Towels Provided',
    'Sunset Lounge',
    // ... more beach-specific amenities
  ]
};
```

### Mountain Cottage Template
```javascript
const mountainProperty = {
  name: 'Mountain Retreat 2BHK',
  facilities: [
    'Valley View Balcony',
    'Fireplace',
    'Hiking Trails Nearby',
    'Bonfire Area',
    'Nature Guides Available',
    // ... more mountain-specific amenities
  ]
};
```

### City Apartment Template
```javascript
const cityProperty = {
  name: 'Urban Luxury 2BHK',
  facilities: [
    'City View',
    'High-speed WiFi',
    'Business Center',
    'Restaurant Access',
    'Public Transport Nearby',
    // ... more city-specific amenities
  ]
};
```

---

## Quick Copy-Paste Customizations

### Change All Text in forms
```jsx
// Old
placeholder="Your Question"

// New
placeholder="Ask me anything!"
placeholder="What would you like to know?"
placeholder="Your inquiry..."
```

### Change Button Colors
```jsx
// Old
style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)' }}

// New - Green
style={{ background: 'linear-gradient(135deg, #059669 0%, #047857 100%)' }}

// New - Purple
style={{ background: 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)' }}

// New - Red
style={{ background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)' }}
```

---

**Tip**: Use Ctrl+F to find and replace color codes throughout the file for quick theme changes.

**Created**: April 6, 2025
