import React, { useState, useEffect } from 'react';
import { Star, MapPin, Wifi, Utensils, Droplets, Wind, Users, MessageSquare, Home, Loader, Shield, CalendarDays } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function HomestayWebsite() {
  const [activeTab, setActiveTab] = useState('homes');
  const [selectedHome, setSelectedHome] = useState(null);
  const [showQueryForm, setShowQueryForm] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [feedbackData, setFeedbackData] = useState({ name: '', email: '', rating: 5, feedback: '' });
  const [bookingData, setBookingData] = useState({ name: '', email: '', phone: '', guestCount: 2, message: '', checkInDate: '', checkOutDate: '' });
  const [submittedItems, setSubmittedItems] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [availability, setAvailability] = useState([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminHomeId, setAdminHomeId] = useState('');
  const [adminAvailability, setAdminAvailability] = useState([]);
  const [adminBookings, setAdminBookings] = useState([]);
  const [adminLoading, setAdminLoading] = useState(false);
  const [homes, setHomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const facilityIcons = {
    'WiFi': <Wifi size={20} />,
    'Kitchen': <Utensils size={20} />,
    'Hot Water': <Droplets size={20} />,
    'AC': <Wind size={20} />,
    'Beach Access': <Users size={20} />,
    'Laundry': <Wind size={20} />,
    'Security': <Users size={20} />,
    'Elevator': <Wind size={20} />,
    'Open Terrace': <Wind size={20} />,
    'Cultural Tours': <MapPin size={20} />,
    'Parking': <Wind size={20} />,
    'Air-conditioned': <Wind size={20} />,
    'Garden': <Wind size={20} />,
    'Traditional Kitchen': <Utensils size={20} />,
    'Fireplace': <Wind size={20} />,
    'Balcony': <Wind size={20} />,
    'Adventure Tours': <MapPin size={20} />,
    'Chef Service': <Utensils size={20} />,
    'Pool': <Droplets size={20} />,
    'Spa': <Users size={20} />,
    'Car Service': <Wind size={20} />
  };

  // Fetch homestays on component mount
  useEffect(() => {
    fetchHomestays();
    fetchSubmittedItems();
  }, []);

  useEffect(() => {
    if (!selectedHome?._id) {
      setAvailability([]);
      return;
    }

    fetchAvailability(selectedHome._id);
  }, [selectedHome]);

  useEffect(() => {
    if (homes.length > 0 && !adminHomeId) {
      setAdminHomeId(homes[0]._id);
    }
  }, [homes, adminHomeId]);

  const fetchHomestays = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_URL}/homestays`);
      if (!response.ok) throw new Error('Failed to fetch homestays');
      const data = await response.json();
      setHomes(data);
      setError(null);
    } catch (error) {
      console.error('Error fetching homestays:', error);
      setError('Failed to load homestays. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const fetchSubmittedItems = async () => {
    try {
      const [feedbackResponse, queriesResponse] = await Promise.all([
        fetch(`${API_URL}/feedback`),
        fetch(`${API_URL}/queries`)
      ]);

      if (!feedbackResponse.ok) throw new Error('Failed to fetch feedback');
      if (!queriesResponse.ok) throw new Error('Failed to fetch queries');

      const [feedbackData, queriesData] = await Promise.all([
        feedbackResponse.json(),
        queriesResponse.json()
      ]);

      const formattedFeedback = feedbackData.map(item => ({ ...item, type: 'feedback' }));
      const formattedQueries = queriesData.map(item => ({ ...item, type: 'query' }));

      setSubmittedItems(
        [...formattedFeedback, ...formattedQueries].sort(
          (left, right) => new Date(right.submittedAt) - new Date(left.submittedAt)
        )
      );
    } catch (error) {
      console.error('Error fetching submitted items:', error);
    }
  };

  const fetchAvailability = async (homestayId, days = 30) => {
    try {
      setAvailabilityLoading(true);
      const response = await fetch(`${API_URL}/availability?homestayId=${homestayId}&days=${days}`);
      if (!response.ok) throw new Error('Failed to fetch availability');
      const data = await response.json();
      setAvailability(Array.isArray(data) ? data : []);
    } catch (fetchError) {
      console.error('Error fetching availability:', fetchError);
      setAvailability([]);
    } finally {
      setAvailabilityLoading(false);
    }
  };

  const isDateAvailable = (date) => {
    return Boolean(availability.find(item => item.date === date)?.isAvailable);
  };

  const getAvailableDateOptions = () => {
    return availability.filter(item => item.isAvailable).map(item => item.date);
  };

  const renderHomeImage = (imageValue, altText, className = 'h-full w-full object-cover') => {
    const value = String(imageValue || '').trim();
    const looksLikeImagePath = /^(https?:\/\/|\/|\.\/|\.\.\/).+\.(jpg|jpeg|png|webp|gif|avif|svg)$/i.test(value);

    if (looksLikeImagePath) {
      return (
        <img
          src={value}
          alt={altText}
          className={className}
          loading="lazy"
        />
      );
    }

    return value || '🏡';
  };

  const openWhatsAppBooking = (home, booking) => {
    const ownerPhoneDigits = (home?.owner?.phone || '').replace(/\D/g, '');
    if (!ownerPhoneDigits) {
      return;
    }

    const text = [
      `New Booking Request - ${home.name}`,
      `Name: ${booking.name}`,
      `Phone: ${booking.phone}`,
      `Dates: ${booking.checkInDate} to ${booking.checkOutDate}`,
      `Guests: ${booking.guestCount}`,
    ].join('\n');

    window.open(`https://wa.me/${ownerPhoneDigits}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();

    if (!selectedHome?._id) {
      return;
    }

    const checkIn = bookingData.checkInDate;
    const checkOut = bookingData.checkOutDate;

    if (!checkIn || !checkOut) {
      alert('Please select check-in and check-out dates.');
      return;
    }

    const nights = Math.round((new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24));
    if (!Number.isFinite(nights) || nights < 2) {
      alert('Minimum stay is 2 nights.');
      return;
    }

    const requestedDates = [];
    const cursor = new Date(checkIn);
    const end = new Date(checkOut);
    while (cursor < end) {
      requestedDates.push(cursor.toISOString().slice(0, 10));
      cursor.setDate(cursor.getDate() + 1);
    }

    const allDatesAvailable = requestedDates.every(date => isDateAvailable(date));
    if (!allDatesAvailable) {
      alert('One or more selected dates are not available.');
      return;
    }

    try {
      setIsSubmittingBooking(true);
      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...bookingData,
          homestayId: selectedHome._id,
          guestCount: Number(bookingData.guestCount),
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || 'Booking request failed');
      }

      alert('Booking request submitted. No payment is required now. We will confirm in 15-30 minutes.');
      openWhatsAppBooking(selectedHome, bookingData);
      setBookingData({ name: '', email: '', phone: '', guestCount: 2, message: '', checkInDate: '', checkOutDate: '' });
      fetchAvailability(selectedHome._id);
    } catch (submitError) {
      console.error('Booking submit error:', submitError);
      alert(submitError.message || 'Booking request failed. Please try again.');
    } finally {
      setIsSubmittingBooking(false);
    }
  };

  const fetchAdminData = async () => {
    if (!adminHomeId) {
      return;
    }

    try {
      setAdminLoading(true);
      const [availabilityResponse, bookingsResponse] = await Promise.all([
        fetch(`${API_URL}/availability?homestayId=${adminHomeId}&days=30`),
        fetch(`${API_URL}/bookings`),
      ]);

      if (!availabilityResponse.ok) throw new Error('Failed to fetch admin availability');
      if (!bookingsResponse.ok) throw new Error('Failed to fetch admin bookings');

      const [availabilityData, bookingsData] = await Promise.all([
        availabilityResponse.json(),
        bookingsResponse.json(),
      ]);

      setAdminAvailability(Array.isArray(availabilityData) ? availabilityData : []);
      const filteredBookings = Array.isArray(bookingsData)
        ? bookingsData.filter(item => String(item.homestayId) === String(adminHomeId))
        : [];
      setAdminBookings(filteredBookings);
    } catch (adminError) {
      console.error('Admin data error:', adminError);
      alert('Failed to load admin data.');
    } finally {
      setAdminLoading(false);
    }
  };

  const updateAdminAvailability = async (date, isAvailable) => {
    if (!adminPassword) {
      alert('Enter admin password first.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/availability/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password: adminPassword,
          homestayId: adminHomeId,
          updates: [{ date, isAvailable }],
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || 'Availability update failed');
      }

      setAdminAvailability(Array.isArray(payload.data) ? payload.data : []);
      if (selectedHome?._id === adminHomeId) {
        fetchAvailability(adminHomeId);
      }
    } catch (updateError) {
      console.error('Availability update error:', updateError);
      alert(updateError.message || 'Failed to update availability');
    }
  };

  const updateBookingStatus = async (bookingId, status) => {
    if (!adminPassword) {
      alert('Enter admin password first.');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/bookings/${bookingId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: adminPassword, status }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload?.error || 'Status update failed');
      }

      setAdminBookings(previous => previous.map(item => (
        item._id === bookingId ? { ...item, status } : item
      )));
    } catch (statusError) {
      console.error('Status update error:', statusError);
      alert(statusError.message || 'Failed to update booking status');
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
          homestayId: selectedHome?._id || null
        })
      });

      if (!response.ok) throw new Error('Failed to submit query');
      
      const newQuery = await response.json();
      setSubmittedItems(previousItems => [...previousItems, { ...newQuery.data, type: 'query' }]);
      setFormData({ name: '', email: '', message: '' });
      setShowQueryForm(false);
      alert('Query submitted! Our team will respond within 24 hours.');
    } catch (error) {
      console.error('Error submitting query:', error);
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
          homestayId: selectedHome?._id || null
        })
      });

      if (!response.ok) throw new Error('Failed to submit feedback');
      
      const newFeedback = await response.json();
      setSubmittedItems(previousItems => [...previousItems, { ...newFeedback.data, type: 'feedback' }]);
      setFeedbackData({ name: '', email: '', rating: 5, feedback: '' });
      setShowFeedbackForm(false);
      alert('Thank you for your feedback!');
    } catch (error) {
      console.error('Error submitting feedback:', error);
      alert('Failed to submit feedback. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #f5f1e8 0%, #e8dcc8 100%)' }}>
        <div className="text-center">
          <Loader size={48} style={{ color: '#8B4513', animation: 'spin 1s linear infinite' }} />
          <p className="mt-4 text-lg" style={{ color: '#8B4513' }}>Loading homestays...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f5f1e8 0%, #e8dcc8 100%)' }}>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md" style={{ background: 'rgba(255, 255, 255, 0.95)', boxShadow: '0 2px 20px rgba(139, 69, 19, 0.08)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🏠</div>
            <h1 className="text-2xl font-bold" style={{ color: '#8B4513', fontFamily: 'Georgia, serif' }}>HomestayHub</h1>
          </div>
          <div className="flex gap-6">
            <button onClick={() => setActiveTab('homes')} className={`font-semibold transition-all ${activeTab === 'homes' ? 'border-b-2' : 'border-b-2 border-transparent'}`} style={{ color: activeTab === 'homes' ? '#8B4513' : '#666', borderColor: activeTab === 'homes' ? '#D2691E' : 'transparent' }}>
              Browse Homes
            </button>
            <button onClick={() => setActiveTab('reviews')} className={`font-semibold transition-all ${activeTab === 'reviews' ? 'border-b-2' : 'border-b-2 border-transparent'}`} style={{ color: activeTab === 'reviews' ? '#8B4513' : '#666', borderColor: activeTab === 'reviews' ? '#D2691E' : 'transparent' }}>
              Feedback
            </button>
            <button
              onClick={() => {
                setActiveTab('admin');
                fetchAdminData();
              }}
              className={`font-semibold transition-all ${activeTab === 'admin' ? 'border-b-2' : 'border-b-2 border-transparent'}`}
              style={{ color: activeTab === 'admin' ? '#8B4513' : '#666', borderColor: activeTab === 'admin' ? '#D2691E' : 'transparent' }}
            >
              Admin
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {activeTab === 'homes' && !selectedHome && (
        <div className="max-w-7xl mx-auto px-6 py-16 text-center">
          <h2 className="text-5xl font-bold mb-4" style={{ color: '#8B4513', fontFamily: 'Georgia, serif' }}>
            Find Your Perfect Home Away From Home
          </h2>
          <p className="text-xl mb-8" style={{ color: '#666' }}>Discover comfortable, affordable homestays across India</p>
          <div style={{ background: 'linear-gradient(135deg, #D2691E 0%, #8B4513 100%)', borderRadius: '50px', padding: '40px', color: 'white', fontSize: '48px', letterSpacing: '2px' }}>
            ✨ {homes.length}+ Amazing Homestays ✨
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="max-w-7xl mx-auto px-6 mb-8">
          <div style={{ background: '#fff3cd', border: '2px solid #ffc107', color: '#856404', padding: '16px', borderRadius: '12px' }}>
            ⚠️ {error}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        {activeTab === 'homes' && !selectedHome && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {homes.map((home) => (
              <div
                key={home._id}
                onClick={() => setSelectedHome(home)}
                className="rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105"
                style={{ background: 'white', boxShadow: '0 4px 15px rgba(139, 69, 19, 0.1)' }}
              >
                <div className="text-6xl h-48 flex items-center justify-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d5c0 100%)' }}>
                  {renderHomeImage(home.image, `${home.name} photo`)}
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-lg mb-1" style={{ color: '#8B4513' }}>{home.name}</h3>
                  <div className="flex items-center gap-2 mb-3 text-sm" style={{ color: '#666' }}>
                    <MapPin size={16} /> {home.location}
                  </div>
                  <div className="flex items-center gap-2 mb-4">
                    <Star size={18} style={{ color: '#FFB400' }} fill="#FFB400" />
                    <span className="font-semibold" style={{ color: '#8B4513' }}>{home.rating}</span>
                    <span style={{ color: '#999', fontSize: '0.9em' }}>({home.reviews})</span>
                  </div>
                  <div className="text-2xl font-bold mb-3" style={{ color: '#D2691E' }}>₹{home.price}/night</div>
                  <button className="w-full py-2 rounded-lg font-semibold transition-all text-white" style={{ background: 'linear-gradient(135deg, #D2691E 0%, #8B4513 100%)' }}>
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Detailed Home View */}
        {selectedHome && activeTab === 'homes' && (
          <div className="animate-fadeIn">
            <button
              onClick={() => setSelectedHome(null)}
              className="mb-6 px-6 py-2 rounded-full font-semibold transition-all hover:shadow-lg"
              style={{ background: 'white', color: '#8B4513', border: '2px solid #D2691E' }}
            >
              ← Back to Homes
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Images & Info */}
              <div className="lg:col-span-2">
                <div className="rounded-3xl overflow-hidden mb-8" style={{ background: 'linear-gradient(135deg, #f5e6d3 0%, #e8d5c0 100%)' }}>
                  <div className="text-8xl h-96 flex items-center justify-center overflow-hidden">
                    {renderHomeImage(selectedHome.image, `${selectedHome.name} photo`)}
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-8" style={{ boxShadow: '0 4px 15px rgba(139, 69, 19, 0.1)' }}>
                  <h1 className="text-4xl font-bold mb-2" style={{ color: '#8B4513', fontFamily: 'Georgia, serif' }}>
                    {selectedHome.name}
                  </h1>
                  <div className="flex items-center gap-3 mb-6">
                    <MapPin style={{ color: '#D2691E' }} />
                    <span className="text-lg" style={{ color: '#666' }}>{selectedHome.location}</span>
                    <div className="flex items-center gap-2 ml-auto">
                      <Star size={20} style={{ color: '#FFB400' }} fill="#FFB400" />
                      <span className="font-bold text-lg" style={{ color: '#8B4513' }}>{selectedHome.rating}</span>
                    </div>
                  </div>

                  <p className="text-lg mb-8" style={{ color: '#666' }}>{selectedHome.description}</p>

                  <div className="grid grid-cols-3 gap-4 mb-8">
                    <div className="p-3 rounded-lg" style={{ background: '#f5e6d3' }}>
                      <p style={{ color: '#999', fontSize: '0.9em' }}>Max Guests</p>
                      <p className="font-bold text-xl" style={{ color: '#8B4513' }}>{selectedHome.maxGuests}</p>
                    </div>
                    <div className="p-3 rounded-lg" style={{ background: '#f5e6d3' }}>
                      <p style={{ color: '#999', fontSize: '0.9em' }}>Bedrooms</p>
                      <p className="font-bold text-xl" style={{ color: '#8B4513' }}>{selectedHome.bedrooms}</p>
                    </div>
                    <div className="p-3 rounded-lg" style={{ background: '#f5e6d3' }}>
                      <p style={{ color: '#999', fontSize: '0.9em' }}>Bathrooms</p>
                      <p className="font-bold text-xl" style={{ color: '#8B4513' }}>{selectedHome.bathrooms}</p>
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold mb-6" style={{ color: '#8B4513' }}>🏠 Facilities & Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                    {(selectedHome.facilities || []).map((facility, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: '#f5e6d3' }}>
                        <div style={{ color: '#D2691E' }}>
                          {facilityIcons[facility] || <Wind size={20} />}
                        </div>
                        <span className="font-semibold" style={{ color: '#8B4513' }}>{facility}</span>
                      </div>
                    ))}
                  </div>

                  <h2 className="text-2xl font-bold mb-6" style={{ color: '#8B4513' }}>📅 Availability (Admin Controlled)</h2>
                  {availabilityLoading ? (
                    <p className="mb-8" style={{ color: '#666' }}>Loading availability...</p>
                  ) : (
                    <>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                        {availability.map((slot, idx) => (
                          <button
                            key={`${slot.date}-${idx}`}
                            type="button"
                            disabled={!slot.isAvailable}
                            onClick={() => setSelectedDate(slot.date)}
                            className={`p-3 rounded-lg font-semibold transition-all ${selectedDate === slot.date ? 'text-white shadow-lg' : ''}`}
                            style={{
                              background: !slot.isAvailable
                                ? '#f3e4d7'
                                : selectedDate === slot.date
                                  ? 'linear-gradient(135deg, #D2691E 0%, #8B4513 100%)'
                                  : '#f5e6d3',
                              color: !slot.isAvailable
                                ? '#b69b85'
                                : selectedDate === slot.date
                                  ? 'white'
                                  : '#8B4513',
                              cursor: slot.isAvailable ? 'pointer' : 'not-allowed',
                              opacity: slot.isAvailable ? 1 : 0.65,
                            }}
                          >
                            {new Date(slot.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                          </button>
                        ))}
                      </div>
                      <div className="p-4 rounded-lg mb-8" style={{ background: '#fff7ef', border: '1px solid #efc89f' }}>
                        <p style={{ color: '#8B4513' }} className="font-semibold">Only dates marked available can be booked.</p>
                        {selectedDate && (
                          <p style={{ color: '#8B4513' }} className="mt-1">Selected highlight: {new Date(selectedDate).toLocaleDateString()}</p>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Right Column - Booking & Forms */}
              <div>
                <div className="bg-white rounded-2xl p-8 sticky top-24" style={{ boxShadow: '0 4px 15px rgba(139, 69, 19, 0.1)' }}>
                  <div className="text-center mb-8">
                    <p className="text-sm" style={{ color: '#999' }}>Price per night</p>
                    <div className="text-4xl font-bold" style={{ color: '#D2691E' }}>₹{selectedHome.price}</div>
                  </div>

                  <div className="mb-6 p-4 rounded-xl" style={{ background: '#fff7ef', border: '1px solid #efc89f' }}>
                    <div className="flex items-center gap-2 mb-2" style={{ color: '#8B4513' }}>
                      <CalendarDays size={18} />
                      <p className="font-bold">Request Booking (No Payment Now)</p>
                    </div>
                    <p style={{ color: '#6f5b4a', fontSize: '0.92rem' }}>Confirmation is done by call/WhatsApp in 15-30 minutes.</p>
                  </div>

                  <form onSubmit={handleBookingSubmit} className="space-y-3 mb-5">
                    <input
                      type="text"
                      required
                      placeholder="Full Name"
                      value={bookingData.name}
                      onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                      className="w-full p-3 border-2 rounded-lg"
                      style={{ borderColor: '#D2691E' }}
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={bookingData.email}
                      onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                      className="w-full p-3 border-2 rounded-lg"
                      style={{ borderColor: '#D2691E' }}
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone"
                      value={bookingData.phone}
                      onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                      className="w-full p-3 border-2 rounded-lg"
                      style={{ borderColor: '#D2691E' }}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <select
                        required
                        value={bookingData.checkInDate}
                        onChange={(e) => setBookingData({ ...bookingData, checkInDate: e.target.value })}
                        className="w-full p-3 border-2 rounded-lg"
                        style={{ borderColor: '#D2691E' }}
                      >
                        <option value="">Check-in</option>
                        {getAvailableDateOptions().map(date => (
                          <option key={`in-${date}`} value={date}>{new Date(date).toLocaleDateString()}</option>
                        ))}
                      </select>
                      <select
                        required
                        value={bookingData.checkOutDate}
                        onChange={(e) => setBookingData({ ...bookingData, checkOutDate: e.target.value })}
                        className="w-full p-3 border-2 rounded-lg"
                        style={{ borderColor: '#D2691E' }}
                      >
                        <option value="">Check-out</option>
                        {getAvailableDateOptions().map(date => (
                          <option key={`out-${date}`} value={date}>{new Date(date).toLocaleDateString()}</option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="number"
                      min="1"
                      max={selectedHome.maxGuests || 10}
                      value={bookingData.guestCount}
                      onChange={(e) => setBookingData({ ...bookingData, guestCount: e.target.value })}
                      className="w-full p-3 border-2 rounded-lg"
                      style={{ borderColor: '#D2691E' }}
                      placeholder="Guests"
                    />
                    <textarea
                      rows="2"
                      value={bookingData.message}
                      onChange={(e) => setBookingData({ ...bookingData, message: e.target.value })}
                      className="w-full p-3 border-2 rounded-lg"
                      style={{ borderColor: '#D2691E' }}
                      placeholder="Special request (optional)"
                    />
                    <button
                      type="submit"
                      disabled={isSubmittingBooking}
                      className="w-full py-3 rounded-lg font-bold text-white transition-all hover:shadow-lg"
                      style={{
                        background: 'linear-gradient(135deg, #D2691E 0%, #8B4513 100%)',
                        opacity: isSubmittingBooking ? 0.75 : 1,
                        cursor: isSubmittingBooking ? 'wait' : 'pointer',
                      }}
                    >
                      {isSubmittingBooking ? 'Submitting...' : 'Book Now'}
                    </button>
                  </form>

                  <button
                    type="button"
                    onClick={() => openWhatsAppBooking(selectedHome, {
                      name: bookingData.name || 'Guest',
                      phone: bookingData.phone || 'Not provided',
                      checkInDate: bookingData.checkInDate || 'Not selected',
                      checkOutDate: bookingData.checkOutDate || 'Not selected',
                      guestCount: bookingData.guestCount || 1,
                    })}
                    className="w-full py-3 rounded-lg font-bold mb-4 transition-all"
                    style={{ background: '#e6f7e8', color: '#226238', border: '1px solid #8cd09a' }}
                  >
                    Quick WhatsApp Inquiry
                  </button>

                  <button
                    onClick={() => setShowQueryForm(true)}
                    className="w-full py-3 rounded-lg font-bold mb-4 text-white transition-all hover:shadow-lg"
                    style={{ background: 'linear-gradient(135deg, #D2691E 0%, #8B4513 100%)' }}
                  >
                    Ask a Question
                  </button>

                  <button
                    onClick={() => setShowFeedbackForm(true)}
                    className="w-full py-3 rounded-lg font-bold text-white transition-all hover:shadow-lg"
                    style={{ background: 'linear-gradient(135deg, #8B6F47 0%, #5D4E37 100%)' }}
                  >
                    Leave Feedback
                  </button>

                  <div className="mt-8 space-y-4">
                    <div className="flex items-center gap-3">
                      <Home style={{ color: '#D2691E' }} />
                      <span style={{ color: '#666' }}>Fully equipped home</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users style={{ color: '#D2691E' }} />
                      <span style={{ color: '#666' }}>Verified by {selectedHome.reviews}+ guests</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MessageSquare style={{ color: '#D2691E' }} />
                      <span style={{ color: '#666' }}>24/7 support available</span>
                    </div>
                  </div>

                  {selectedHome.owner && (
                    <div className="mt-8 pt-8 border-t" style={{ borderColor: '#D2691E' }}>
                      <h3 className="font-bold mb-4" style={{ color: '#8B4513' }}>Host Information</h3>
                      <p style={{ color: '#666' }} className="mb-2"><strong>Name:</strong> {selectedHome.owner.name}</p>
                      <p style={{ color: '#666' }} className="mb-2"><strong>Email:</strong> {selectedHome.owner.email}</p>
                      <p style={{ color: '#666' }}><strong>Phone:</strong> {selectedHome.owner.phone}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Query Form Modal */}
        {showQueryForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)' }}>
              <h3 className="text-2xl font-bold mb-6" style={{ color: '#8B4513' }}>Ask a Question</h3>
              <form onSubmit={handleQuerySubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-3 border-2 rounded-lg" style={{ borderColor: '#D2691E' }}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full p-3 border-2 rounded-lg" style={{ borderColor: '#D2691E' }}
                />
                <textarea
                  placeholder="Your Question"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3 border-2 rounded-lg" style={{ borderColor: '#D2691E' }}
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-lg font-bold text-white" style={{ background: 'linear-gradient(135deg, #D2691E 0%, #8B4513 100%)' }}
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowQueryForm(false)}
                    className="flex-1 py-3 rounded-lg font-bold border-2" style={{ borderColor: '#D2691E', color: '#8B4513' }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Feedback Form Modal */}
        {showFeedbackForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl p-8 max-w-md w-full" style={{ boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)' }}>
              <h3 className="text-2xl font-bold mb-6" style={{ color: '#8B4513' }}>Share Your Feedback</h3>
              <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={feedbackData.name}
                  onChange={(e) => setFeedbackData({ ...feedbackData, name: e.target.value })}
                  className="w-full p-3 border-2 rounded-lg" style={{ borderColor: '#D2691E' }}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  required
                  value={feedbackData.email}
                  onChange={(e) => setFeedbackData({ ...feedbackData, email: e.target.value })}
                  className="w-full p-3 border-2 rounded-lg" style={{ borderColor: '#D2691E' }}
                />
                <div>
                  <label className="block font-semibold mb-2" style={{ color: '#8B4513' }}>Rating:</label>
                  <select
                    value={feedbackData.rating}
                    onChange={(e) => setFeedbackData({ ...feedbackData, rating: e.target.value })}
                    className="w-full p-3 border-2 rounded-lg" style={{ borderColor: '#D2691E' }}
                  >
                    <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                    <option value="4">⭐⭐⭐⭐ Good</option>
                    <option value="3">⭐⭐⭐ Average</option>
                    <option value="2">⭐⭐ Poor</option>
                    <option value="1">⭐ Very Poor</option>
                  </select>
                </div>
                <textarea
                  placeholder="Your Feedback"
                  required
                  rows="4"
                  value={feedbackData.feedback}
                  onChange={(e) => setFeedbackData({ ...feedbackData, feedback: e.target.value })}
                  className="w-full p-3 border-2 rounded-lg" style={{ borderColor: '#D2691E' }}
                />
                <div className="flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-lg font-bold text-white" style={{ background: 'linear-gradient(135deg, #D2691E 0%, #8B4513 100%)' }}
                  >
                    Submit
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowFeedbackForm(false)}
                    className="flex-1 py-3 rounded-lg font-bold border-2" style={{ borderColor: '#D2691E', color: '#8B4513' }}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Reviews/Feedback Tab */}
        {activeTab === 'reviews' && (
          <div>
            <h2 className="text-4xl font-bold mb-8" style={{ color: '#8B4513', fontFamily: 'Georgia, serif' }}>
              Guest Feedback & Queries
            </h2>
            {submittedItems.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📝</div>
                <p className="text-xl" style={{ color: '#999' }}>No feedback or queries yet. Be the first to share!</p>
              </div>
            ) : (
              <div className="grid gap-6">
                {submittedItems.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6" style={{ boxShadow: '0 4px 15px rgba(139, 69, 19, 0.1)' }}>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <div className="flex gap-2 items-center mb-2">
                          <span className="font-bold" style={{ color: '#8B4513' }}>{item.name}</span>
                          <span className="px-3 py-1 rounded-full text-sm font-semibold text-white" style={{ background: item.type === 'feedback' ? '#D2691E' : '#8B4513' }}>
                            {item.type === 'feedback' ? '⭐ Feedback' : '❓ Query'}
                          </span>
                        </div>
                        <p style={{ color: '#999', fontSize: '0.9em' }}>{new Date(item.submittedAt).toLocaleDateString()}</p>
                      </div>
                      {item.type === 'feedback' && (
                        <div className="text-2xl">
                          {Array.from({ length: item.rating }).map((_, i) => '⭐').join('')}
                        </div>
                      )}
                    </div>
                    <p style={{ color: '#666', lineHeight: '1.6' }}>
                      {item.type === 'feedback' ? item.feedback : item.message}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'admin' && (
          <div>
            <h2 className="text-4xl font-bold mb-6" style={{ color: '#8B4513', fontFamily: 'Georgia, serif' }}>
              Admin Panel
            </h2>

            <div className="bg-white rounded-2xl p-6 mb-6" style={{ boxShadow: '0 4px 15px rgba(139, 69, 19, 0.1)' }}>
              <div className="flex items-center gap-2 mb-4" style={{ color: '#8B4513' }}>
                <Shield size={18} />
                <h3 className="font-bold text-xl">Access Control</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="password"
                  placeholder="Admin password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  className="p-3 border-2 rounded-lg"
                  style={{ borderColor: '#D2691E' }}
                />
                <select
                  value={adminHomeId}
                  onChange={(e) => setAdminHomeId(e.target.value)}
                  className="p-3 border-2 rounded-lg"
                  style={{ borderColor: '#D2691E' }}
                >
                  {homes.map(home => (
                    <option key={home._id} value={home._id}>{home.name}</option>
                  ))}
                </select>
                <button
                  onClick={fetchAdminData}
                  className="py-3 rounded-lg font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #D2691E 0%, #8B4513 100%)' }}
                >
                  Load Admin Data
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6" style={{ boxShadow: '0 4px 15px rgba(139, 69, 19, 0.1)' }}>
                <h3 className="font-bold text-2xl mb-4" style={{ color: '#8B4513' }}>Toggle Availability</h3>
                {adminLoading ? (
                  <p style={{ color: '#666' }}>Loading...</p>
                ) : (
                  <div className="space-y-2 max-h-[520px] overflow-auto pr-1">
                    {adminAvailability.map((slot) => (
                      <div key={`admin-${slot.date}`} className="flex items-center justify-between p-3 rounded-lg" style={{ background: '#f9eee2' }}>
                        <span style={{ color: '#8B4513' }}>{new Date(slot.date).toLocaleDateString()}</span>
                        <button
                          onClick={() => updateAdminAvailability(slot.date, !slot.isAvailable)}
                          className="px-4 py-1 rounded-full text-sm font-bold"
                          style={{
                            background: slot.isAvailable ? '#d7f0dd' : '#f4ddd5',
                            color: slot.isAvailable ? '#1f6a2f' : '#8a3d29',
                          }}
                        >
                          {slot.isAvailable ? 'Available' : 'Unavailable'}
                        </button>
                      </div>
                    ))}
                    {adminAvailability.length === 0 && <p style={{ color: '#999' }}>No availability data loaded.</p>}
                  </div>
                )}
              </div>

              <div className="bg-white rounded-2xl p-6" style={{ boxShadow: '0 4px 15px rgba(139, 69, 19, 0.1)' }}>
                <h3 className="font-bold text-2xl mb-4" style={{ color: '#8B4513' }}>Booking Requests</h3>
                {adminLoading ? (
                  <p style={{ color: '#666' }}>Loading...</p>
                ) : (
                  <div className="space-y-3 max-h-[520px] overflow-auto pr-1">
                    {adminBookings.map((booking) => (
                      <div key={booking._id} className="p-4 rounded-lg" style={{ background: '#f9eee2' }}>
                        <p className="font-bold" style={{ color: '#8B4513' }}>{booking.name} • {booking.phone}</p>
                        <p style={{ color: '#6f5b4a', fontSize: '0.92rem' }}>{booking.checkInDate} → {booking.checkOutDate} • {booking.guestCount} guests</p>
                        <p style={{ color: '#6f5b4a', fontSize: '0.92rem' }} className="mb-2">Status: {booking.status || 'pending'}</p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => updateBookingStatus(booking._id, 'confirmed')}
                            className="px-3 py-1 rounded text-sm font-bold"
                            style={{ background: '#d7f0dd', color: '#1f6a2f' }}
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => updateBookingStatus(booking._id, 'rejected')}
                            className="px-3 py-1 rounded text-sm font-bold"
                            style={{ background: '#f4ddd5', color: '#8a3d29' }}
                          >
                            Reject
                          </button>
                          <button
                            onClick={() => updateBookingStatus(booking._id, 'pending')}
                            className="px-3 py-1 rounded text-sm font-bold"
                            style={{ background: '#ece3d8', color: '#6d553f' }}
                          >
                            Pending
                          </button>
                        </div>
                      </div>
                    ))}
                    {adminBookings.length === 0 && <p style={{ color: '#999' }}>No booking requests yet.</p>}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t mt-20" style={{ background: 'rgba(139, 69, 19, 0.05)', borderColor: '#D2691E' }}>
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="text-2xl">🏠</div>
                <h3 className="font-bold text-lg" style={{ color: '#8B4513' }}>HomestayHub</h3>
              </div>
              <p style={{ color: '#666' }}>Your trusted platform for finding perfect homestays</p>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{ color: '#8B4513' }}>Browse</h4>
              <ul style={{ color: '#666' }}>
                <li className="mb-2">All Homestays</li>
                <li className="mb-2">By Location</li>
                <li>By Price</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{ color: '#8B4513' }}>Support</h4>
              <ul style={{ color: '#666' }}>
                <li className="mb-2">Contact Us</li>
                <li className="mb-2">FAQ</li>
                <li>Terms</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4" style={{ color: '#8B4513' }}>Contact</h4>
              <p style={{ color: '#666' }} className="mb-2">📧 support@homestayhub.com</p>
              <p style={{ color: '#666' }}>📞 1800-HOMESTAY</p>
            </div>
          </div>
          <div className="border-t pt-8 text-center" style={{ color: '#999', borderColor: '#D2691E' }}>
            <p>© 2025 HomestayHub. All rights reserved. Made with ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
