import React, { useState, useEffect } from 'react';
import { MapPin, Wifi, Utensils, Droplets, Wind, Users, Mail, MessageSquare, Calendar, Clock, ChevronDown, Star, Check, Heart } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function UjjainProperty() {
  const [selectedDate, setSelectedDate] = useState('');
  const [showQueryForm, setShowQueryForm] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [feedbackData, setFeedbackData] = useState({ name: '', email: '', rating: 5, feedback: '' });
  const [reviews, setReviews] = useState([]);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Property details for 2BHK Ujjain
  const property = {
    id: '2BHK-UJJAIN-001',
    name: 'Luxe 2BHK Ujjain Retreat',
    location: 'Ujjain, Madhya Pradesh',
    description: 'Experience the perfect blend of comfort and luxury in our modern 2BHK apartment. Located in the heart of Ujjain with access to all major attractions, temples, and local markets. Ideal for families, couples, and professionals seeking a comfortable home away from home.',
    price: 2500,
    rating: 4.8,
    reviews: 24,
    image: '🏠',
    images: ['🏠', '✨', '🌟', '💎'],
    bedrooms: 2,
    bathrooms: 2,
    maxGuests: 5,
    area: '1200 sqft',
    checkInTime: '2:00 PM',
    checkOutTime: '11:00 AM',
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
    ],
    availability: generateAvailableDates(),
    owner: {
      name: 'Priya Singh',
      email: 'priya@ujjainretreats.com',
      phone: '+91-9876543210',
      responseTime: '< 1 hour'
    },
    highlights: [
      'Prime location near Mahakaleshwar Temple',
      'Modern amenities with traditional warmth',
      'Perfect for families and long-term stays',
      'Verified & Recommended by 24+ guests'
    ],
    rulesAndRegulations: [
      'No smoking inside the property',
      'Guests must respect quiet hours (10 PM - 8 AM)',
      'Pets allowed with prior permission',
      'Events/parties need host approval',
      'Checkout by 11 AM sharp'
    ]
  };

  function generateAvailableDates() {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 90; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  }

  useEffect(() => {
    fetchReviews();
    const imageInterval = setInterval(() => {
      setActiveImageIndex((prev) => (prev + 1) % property.images.length);
    }, 5000);
    return () => clearInterval(imageInterval);
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await fetch(`${API_URL}/feedback?homestayId=${property.id}`);
      if (response.ok) {
        const data = await response.json();
        setReviews(data);
      }
    } catch (error) {
      console.error('Error fetching reviews:', error);
    }
  };

  const handleQuerySubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          homestayId: property.id
        })
      });

      if (!response.ok) throw new Error('Failed to submit query');
      alert('Query submitted! We will respond within 1 hour.');
      setFormData({ name: '', email: '', message: '' });
      setShowQueryForm(false);
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to submit query. Please try again.');
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_URL}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: feedbackData.name,
          email: feedbackData.email,
          rating: parseInt(feedbackData.rating),
          feedback: feedbackData.feedback,
          homestayId: property.id
        })
      });

      if (!response.ok) throw new Error('Failed to submit feedback');
      alert('Thank you for your feedback!');
      setFeedbackData({ name: '', email: '', rating: 5, feedback: '' });
      setShowFeedbackForm(false);
      fetchReviews();
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to submit feedback. Please try again.');
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)' }}>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse-glow {
          0% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }

        .slide-in-left {
          animation: slideInLeft 0.8s ease-out;
        }

        .pulse-button {
          animation: pulse-glow 2s infinite;
        }

        .float {
          animation: float 3s ease-in-out infinite;
        }

        .image-carousel {
          transition: all 0.5s ease-in-out;
        }

        .facility-card {
          transition: all 0.3s ease;
        }

        .facility-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(59, 130, 246, 0.2) !important;
        }

        .review-card {
          transition: all 0.3s ease;
        }

        .review-card:hover {
          transform: translateX(5px);
        }

        .booking-card {
          backdrop-filter: blur(10px);
        }
      `}

      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 backdrop-blur-md border-b" style={{ background: 'rgba(255, 255, 255, 0.95)', borderColor: '#e0e7ff' }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 fade-in-up">
            <span className="text-3xl">🏠</span>
            <div>
              <h1 className="text-2xl font-bold" style={{ color: '#1e40af' }}>Ujjain Retreat</h1>
              <p className="text-xs" style={{ color: '#3b82f6' }}>Luxe 2BHK Living</p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsWishlisted(!isWishlisted)}
              className="p-2 hover:bg-red-50 rounded-full transition-all"
            >
              <Heart 
                size={24} 
                style={{ color: isWishlisted ? '#ef4444' : '#9ca3af' }}
                fill={isWishlisted ? '#ef4444' : 'none'}
              />
            </button>
            <button 
              onClick={() => setShowQueryForm(true)}
              className="px-6 py-2 rounded-full font-semibold text-white transition-all hover:shadow-lg"
              style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)' }}
            >
              Inquire Now
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION - IMAGE CAROUSEL */}
      <div className="relative w-full h-96 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)' }}>
          <div className="text-9xl image-carousel float">{property.images[activeImageIndex]}</div>
        </div>
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {property.images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImageIndex(idx)}
              className="w-3 h-3 rounded-full transition-all"
              style={{ 
                background: idx === activeImageIndex ? '#3b82f6' : '#bfdbfe',
                width: idx === activeImageIndex ? '24px' : '12px'
              }}
            />
          ))}
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* PROPERTY HEADER */}
        <div className="mb-12 fade-in-up">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2" style={{ color: '#1e40af' }}>
                {property.name}
              </h1>
              <div className="flex items-center gap-3 text-lg" style={{ color: '#666' }}>
                <MapPin size={20} style={{ color: '#3b82f6' }} />
                <span>{property.location}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold mb-1" style={{ color: '#dc2626' }}>
                ₹{property.price}
              </div>
              <p style={{ color: '#666' }}>per night</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: '#dbeafe' }}>
              <Star size={18} style={{ color: '#fbbf24' }} fill="#fbbf24" />
              <span style={{ color: '#1e40af' }} className="font-semibold">{property.rating}</span>
              <span style={{ color: '#666' }}>({property.reviews} reviews)</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: '#dbeafe' }}>
              <Users size={18} style={{ color: '#3b82f6' }} />
              <span style={{ color: '#1e40af' }} className="font-semibold">{property.maxGuests} Guests</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: '#dbeafe' }}>
              <span className="font-semibold" style={{ color: '#1e40af' }}>{property.bedrooms} BHK</span>
            </div>
          </div>

          <p className="text-lg" style={{ color: '#555', lineHeight: '1.8' }}>
            {property.description}
          </p>
        </div>

        {/* HIGHLIGHTS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {property.highlights.map((highlight, idx) => (
            <div 
              key={idx} 
              className="p-4 rounded-xl fade-in-up"
              style={{ background: 'white', boxShadow: '0 2px 8px rgba(59, 130, 246, 0.1)' }}
            >
              <div className="flex gap-3 items-start">
                <Check size={20} style={{ color: '#10b981', flexShrink: 0, marginTop: '2px' }} />
                <p style={{ color: '#333', fontSize: '0.95em' }}>{highlight}</p>
              </div>
            </div>
          ))}
        </div>

        {/* KEY DETAILS SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* LEFT - Property Details */}
          <div className="bg-white rounded-2xl p-8 fade-in-up" style={{ boxShadow: '0 4px 15px rgba(59, 130, 246, 0.1)' }}>
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#1e40af' }}>Property Details</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center pb-3 border-b" style={{ borderColor: '#e5e7eb' }}>
                <span style={{ color: '#666' }}>Bedrooms</span>
                <span className="font-bold" style={{ color: '#1e40af' }}>{property.bedrooms}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b" style={{ borderColor: '#e5e7eb' }}>
                <span style={{ color: '#666' }}>Bathrooms</span>
                <span className="font-bold" style={{ color: '#1e40af' }}>{property.bathrooms}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b" style={{ borderColor: '#e5e7eb' }}>
                <span style={{ color: '#666' }}>Total Area</span>
                <span className="font-bold" style={{ color: '#1e40af' }}>{property.area}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b" style={{ borderColor: '#e5e7eb' }}>
                <span style={{ color: '#666' }}>Max Guests</span>
                <span className="font-bold" style={{ color: '#1e40af' }}>{property.maxGuests}</span>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-4" style={{ color: '#1e40af' }}>Check-in & Check-out</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: '#f0f9ff' }}>
                <Clock size={20} style={{ color: '#3b82f6' }} />
                <div>
                  <p style={{ color: '#666', fontSize: '0.9em' }}>Check-in Time</p>
                  <p className="font-bold" style={{ color: '#1e40af' }}>{property.checkInTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg" style={{ background: '#f0f9ff' }}>
                <Clock size={20} style={{ color: '#3b82f6' }} />
                <div>
                  <p style={{ color: '#666', fontSize: '0.9em' }}>Check-out Time</p>
                  <p className="font-bold" style={{ color: '#1e40af' }}>{property.checkOutTime}</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT - Host Information */}
          <div className="bg-white rounded-2xl p-8 fade-in-up" style={{ boxShadow: '0 4px 15px rgba(59, 130, 246, 0.1)' }}>
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#1e40af' }}>Host Information</h2>
            
            <div className="mb-8 p-6 rounded-xl" style={{ background: '#f0f9ff', border: '2px solid #dbeafe' }}>
              <p className="text-2xl font-bold mb-2" style={{ color: '#1e40af' }}>{property.owner.name}</p>
              <p className="mb-4" style={{ color: '#666' }}>✓ Verified Host</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail size={20} style={{ color: '#3b82f6', marginTop: '2px' }} />
                <div>
                  <p style={{ color: '#666', fontSize: '0.9em' }}>Email</p>
                  <p className="font-semibold" style={{ color: '#1e40af' }}>{property.owner.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Users size={20} style={{ color: '#3b82f6', marginTop: '2px' }} />
                <div>
                  <p style={{ color: '#666', fontSize: '0.9em' }}>Phone</p>
                  <p className="font-semibold" style={{ color: '#1e40af' }}>{property.owner.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={20} style={{ color: '#3b82f6', marginTop: '2px' }} />
                <div>
                  <p style={{ color: '#666', fontSize: '0.9em' }}>Average Response Time</p>
                  <p className="font-semibold" style={{ color: '#1e40af' }}>{property.owner.responseTime}</p>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setShowQueryForm(true)}
              className="w-full mt-8 py-3 rounded-lg font-bold text-white transition-all hover:shadow-lg pulse-button"
              style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)' }}
            >
              Ask a Question
            </button>
          </div>
        </div>

        {/* FACILITIES SECTION */}
        <div className="mb-12 fade-in-up">
          <h2 className="text-3xl font-bold mb-8" style={{ color: '#1e40af' }}>Amenities & Facilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {property.facilities.map((facility, idx) => (
              <div 
                key={idx} 
                className="facility-card p-5 rounded-xl flex items-center gap-4"
                style={{ background: 'white', boxShadow: '0 2px 8px rgba(59, 130, 246, 0.1)' }}
              >
                <Check size={24} style={{ color: '#10b981' }} />
                <span className="font-semibold" style={{ color: '#333' }}>{facility}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AVAILABILITY CALENDAR */}
        <div className="mb-12 bg-white rounded-2xl p-8 fade-in-up" style={{ boxShadow: '0 4px 15px rgba(59, 130, 246, 0.1)' }}>
          <h2 className="text-2xl font-bold mb-6" style={{ color: '#1e40af' }}>Availability Calendar</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-2 mb-6">
            {property.availability.slice(0, 24).map((date, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedDate(date)}
                className="p-3 rounded-lg font-semibold transition-all"
                style={{
                  background: selectedDate === date ? '#3b82f6' : '#f3f4f6',
                  color: selectedDate === date ? 'white' : '#333',
                  border: selectedDate === date ? '2px solid #1e40af' : '1px solid #e5e7eb'
                }}
              >
                {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </button>
            ))}
          </div>
          {selectedDate && (
            <div className="p-4 rounded-lg" style={{ background: '#dcfce7', border: '2px solid #22c55e' }}>
              <p className="font-semibold" style={{ color: '#166534' }}>
                ✓ Selected: {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          )}
        </div>

        {/* RULES & REGULATIONS */}
        <div className="mb-12 bg-white rounded-2xl p-8 fade-in-up" style={{ boxShadow: '0 4px 15px rgba(59, 130, 246, 0.1)' }}>
          <h2 className="text-2xl font-bold mb-6" style={{ color: '#1e40af' }}>House Rules</h2>
          <div className="space-y-3">
            {property.rulesAndRegulations.map((rule, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: '#f0f9ff' }}>
                <div 
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: '#3b82f6', color: 'white', fontSize: '0.8em', fontWeight: 'bold' }}
                >
                  ✓
                </div>
                <span style={{ color: '#333' }}>{rule}</span>
              </div>
            ))}
          </div>
        </div>

        {/* REVIEWS SECTION */}
        <div className="mb-12 fade-in-up">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold" style={{ color: '#1e40af' }}>Guest Reviews</h2>
            <button 
              onClick={() => setShowFeedbackForm(true)}
              className="px-6 py-2 rounded-lg font-semibold text-white transition-all hover:shadow-lg"
              style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}
            >
              Share Your Review
            </button>
          </div>

          {reviews.length === 0 ? (
            <div className="text-center py-12 rounded-2xl" style={{ background: 'white', boxShadow: '0 2px 8px rgba(59, 130, 246, 0.1)' }}>
              <span className="text-6xl mb-4 block">⭐</span>
              <p style={{ color: '#999' }}>No reviews yet. Be the first to share your experience!</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {reviews.map((review, idx) => (
                <div 
                  key={idx} 
                  className="review-card bg-white rounded-xl p-6"
                  style={{ boxShadow: '0 2px 8px rgba(59, 130, 246, 0.1)' }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <p className="font-bold" style={{ color: '#1e40af' }}>{review.name}</p>
                      <p style={{ color: '#999', fontSize: '0.9em' }}>
                        {new Date(review.submittedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-xl">
                      {Array.from({ length: review.rating }).map((_, i) => '⭐').join('')}
                    </div>
                  </div>
                  <p style={{ color: '#555', lineHeight: '1.6' }}>{review.feedback}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* QUERY FORM MODAL */}
      {showQueryForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div 
            className="bg-white rounded-2xl p-8 max-w-md w-full slide-in-left"
            style={{ boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)' }}
          >
            <h3 className="text-2xl font-bold mb-6" style={{ color: '#1e40af' }}>Send an Inquiry</h3>
            <form onSubmit={handleQuerySubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full p-3 border-2 rounded-lg focus:outline-none transition-all"
                style={{ borderColor: '#e5e7eb' }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full p-3 border-2 rounded-lg focus:outline-none transition-all"
                style={{ borderColor: '#e5e7eb' }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <textarea
                placeholder="Your Question"
                required
                rows="4"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full p-3 border-2 rounded-lg focus:outline-none transition-all"
                style={{ borderColor: '#e5e7eb' }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-lg font-bold text-white transition-all hover:shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)' }}
                >
                  Send Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => setShowQueryForm(false)}
                  className="flex-1 py-3 rounded-lg font-bold border-2"
                  style={{ borderColor: '#e5e7eb', color: '#666' }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FEEDBACK FORM MODAL */}
      {showFeedbackForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div 
            className="bg-white rounded-2xl p-8 max-w-md w-full slide-in-left"
            style={{ boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)' }}
          >
            <h3 className="text-2xl font-bold mb-6" style={{ color: '#1e40af' }}>Share Your Experience</h3>
            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                required
                value={feedbackData.name}
                onChange={(e) => setFeedbackData({ ...feedbackData, name: e.target.value })}
                className="w-full p-3 border-2 rounded-lg focus:outline-none transition-all"
                style={{ borderColor: '#e5e7eb' }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <input
                type="email"
                placeholder="Your Email"
                required
                value={feedbackData.email}
                onChange={(e) => setFeedbackData({ ...feedbackData, email: e.target.value })}
                className="w-full p-3 border-2 rounded-lg focus:outline-none transition-all"
                style={{ borderColor: '#e5e7eb' }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <div>
                <label className="block font-semibold mb-2" style={{ color: '#1e40af' }}>Rating:</label>
                <select
                  value={feedbackData.rating}
                  onChange={(e) => setFeedbackData({ ...feedbackData, rating: e.target.value })}
                  className="w-full p-3 border-2 rounded-lg focus:outline-none transition-all"
                  style={{ borderColor: '#e5e7eb' }}
                  onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                  onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
                >
                  <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                  <option value="4">⭐⭐⭐⭐ Good</option>
                  <option value="3">⭐⭐⭐ Average</option>
                  <option value="2">⭐⭐ Poor</option>
                  <option value="1">⭐ Very Poor</option>
                </select>
              </div>
              <textarea
                placeholder="Your Experience"
                required
                rows="4"
                value={feedbackData.feedback}
                onChange={(e) => setFeedbackData({ ...feedbackData, feedback: e.target.value })}
                className="w-full p-3 border-2 rounded-lg focus:outline-none transition-all"
                style={{ borderColor: '#e5e7eb' }}
                onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
              />
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-lg font-bold text-white transition-all hover:shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}
                >
                  Submit Review
                </button>
                <button
                  type="button"
                  onClick={() => setShowFeedbackForm(false)}
                  className="flex-1 py-3 rounded-lg font-bold border-2"
                  style={{ borderColor: '#e5e7eb', color: '#666' }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t mt-20" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', borderColor: '#dbeafe' }}>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#1e40af' }}>About This Property</h3>
              <p style={{ color: '#666' }}>A luxurious 2BHK retreat in the heart of Ujjain offering comfort, modern amenities, and warm hospitality.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#1e40af' }}>Quick Links</h3>
              <ul style={{ color: '#666' }}>
                <li className="mb-2 cursor-pointer hover:text-blue-600">Amenities</li>
                <li className="mb-2 cursor-pointer hover:text-blue-600">Availability</li>
                <li className="mb-2 cursor-pointer hover:text-blue-600">Contact Host</li>
                <li className="cursor-pointer hover:text-blue-600">Reviews</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#1e40af' }}>Contact</h3>
              <p style={{ color: '#666' }} className="mb-2">📧 {property.owner.email}</p>
              <p style={{ color: '#666' }} className="mb-2">📞 {property.owner.phone}</p>
              <p style={{ color: '#666' }}>📍 {property.location}</p>
            </div>
          </div>
          <div className="border-t pt-8 text-center" style={{ color: '#999', borderColor: '#dbeafe' }}>
            <p>© 2025 Luxe Ujjain Retreat. All rights reserved. Made with ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  );
}