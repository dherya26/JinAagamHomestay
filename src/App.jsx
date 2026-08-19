import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Ban, Calendar, Check, CheckCheck, Clock, Droplets, House, Info, Mail, MapPin, MessageSquare, Monitor, Phone, Shield, ShieldCheck, Sparkles, Star, Utensils, Users, Wifi, Wind, X } from 'lucide-react';
import {
  AMENITIES,
  AMENITY_DETAILS,
  API_URL,
  FACILITY_GROUPS,
  FACILITY_HIGHLIGHTS,
  FALLBACK_HOME,
  FAQS,
  HERO_IMAGES,
  HOMESTAY_GALLERY_IMAGES,
  HOMESTAY_MAP_ADDRESS,
  HOMESTAY_MAP_EMBED_URL,
  HOMESTAY_MAP_URL,
  LOGO_SRC,
  NEARBY_DETAILS,
  NEARBY_MEDIA,
  NEARBY_SPOTS,
  OWNER_EMAIL,
  OWNER_PHONE,
  PRIORITY_AMENITIES,
  SAMPLE_TESTIMONIALS,
} from './app/constants';
import { APP_STYLES } from './app/appStyles';

export default function App() {
  const BOOKING_HOME_LABEL = 'JinAagam HomeStay 2BHK';
  const HERO_HEADLINE_WORDS = ['Your', 'Home', 'in', 'the', 'City', 'of'];
  const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
  const EMAILJS_OWNER_TEMPLATE_ID = 'OWNER_TEMPLATE_ID';
  const EMAILJS_GUEST_TEMPLATE_ID = 'GUEST_TEMPLATE_ID';
  const EMAILJS_WA_OWNER_NUMBER = '918770367118';
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const HEADER_NAV_ITEMS = [
    { label: 'Home', target: 'overview' },
    { label: 'Stay', target: 'about-property' },
    { label: 'Amenities', target: 'facilities' },
    { label: 'Experience Ujjain', target: 'location' },
    { label: 'Reviews', target: 'reviews' },
    { label: 'Location', target: 'location' },
    { label: 'Contact', target: 'contact' },
  ];

  const getReviewKey = (review = {}) => {
    const name = String(review?.name || '').trim().toLowerCase();
    const feedback = String(review?.feedback || review?.quote || '').trim().toLowerCase();
    return `${name}::${feedback}`;
  };

  const toDisplayReview = (review, idx = 0) => ({
    name: review?.name || `Guest ${idx + 1}`,
    location: review?.location || 'India',
    rating: Number(review?.rating) || 5,
    stayDate: review?.stayDate || 'Recently stayed with us',
    quote: review?.feedback || review?.quote || 'A memorable and comfortable stay near Mahakal Temple.',
  });

  const [home, setHome] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activeSlide, setActiveSlide] = useState(0);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [showAllGalleryPhotos, setShowAllGalleryPhotos] = useState(false);
  const [showLogoPreview, setShowLogoPreview] = useState(false);
  const [showAllAmenities, setShowAllAmenities] = useState(false);

  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [bookingFieldErrors, setBookingFieldErrors] = useState({});
  const [bookingSuccessData, setBookingSuccessData] = useState(null);
  const [availabilityRows, setAvailabilityRows] = useState([]);
  const [availabilityLoading, setAvailabilityLoading] = useState(false);

  const [showQueryForm, setShowQueryForm] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [adminEnabled] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    const params = new URLSearchParams(window.location.search);
    return params.get('admin') === '1';
  });
  const [adminPassword, setAdminPassword] = useState('');
  const [adminVerified, setAdminVerified] = useState(false);
  const [adminStatusMessage, setAdminStatusMessage] = useState('Verify admin password to enable controls.');
  const [adminStatusTone, setAdminStatusTone] = useState('neutral');
  const [adminBookings, setAdminBookings] = useState([]);
  const [adminReviews, setAdminReviews] = useState([]);
  const [adminBusy, setAdminBusy] = useState(false);
  const [ownerWhatsAppTemplate, setOwnerWhatsAppTemplate] = useState(
    'New Booking Request - {homestayName}\nName: {name}\nPhone: {phone}\nEmail: {email}\nDates: {checkInDate} to {checkOutDate}\nGuests: {guestCount}\nMessage: {message}'
  );
  const [userWhatsAppTemplate, setUserWhatsAppTemplate] = useState(
    'Hi {name}, your booking request for {homestayName} ({checkInDate} to {checkOutDate}, {guestCount} guests) has been received. Someone from JinAagam HomeStay will contact you shortly.'
  );
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [reviews, setReviews] = useState([]);
  const checkInInputRef = useRef(null);

  const [bookingRequestData, setBookingRequestData] = useState({
    name: '',
    email: '',
    phone: '',
    adults: '1',
    children: '0',
    message: '',
  });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [feedbackData, setFeedbackData] = useState({ name: '', email: '', rating: 5, feedback: '' });
  const [visibleAmenityCards, setVisibleAmenityCards] = useState(() => AMENITIES.map(() => false));
  const [visibleNearbyCards, setVisibleNearbyCards] = useState(() => NEARBY_SPOTS.map(() => false));
  const [scrollProgress, setScrollProgress] = useState(0);
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingJustSubmitted, setBookingJustSubmitted] = useState(false);
  const [activeInfoTab, setActiveInfoTab] = useState('about-property');
  const [isHeaderCompact, setIsHeaderCompact] = useState(false);
  const [isHeaderSolid, setIsHeaderSolid] = useState(false);
  const [showMobileInfoNav, setShowMobileInfoNav] = useState(false);
  const [showWhatsappFab, setShowWhatsappFab] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [statsAnimated, setStatsAnimated] = useState(false);
  const [statCounts, setStatCounts] = useState({ rating: 0, templeMinutes: 0, stationMinutes: 0 });
  const amenityCardRefs = useRef([]);
  const nearbyCardRefs = useRef([]);
  const reviewCarouselRef = useRef(null);
  const revealObserverRef = useRef(null);

  function revealNode(node) {
    if (node.hasAttribute('data-delay')) {
      const delay = Number(node.getAttribute('data-delay') || 0);
      node.style.transitionDelay = `${Math.max(0, delay)}ms`;
    }
    node.classList.add('is-visible');
  }

  // Tags anything not already wired for reveal, then hands it to the observer.
  function scanForRevealTargets() {
    if (typeof document === 'undefined') return;

    // Section headings cascade label -> title -> subtitle.
    const headingOrder = ['section-label', 'section-eyebrow', 'section-title', 'section-subtitle', 'section-sub'];
    document
      .querySelectorAll(
        '.section-inner > .section-label, .section-inner > .section-eyebrow, .section-inner > .section-title, .section-inner > .section-subtitle, .section-inner > .section-sub'
      )
      .forEach((node) => {
        if (node.hasAttribute('data-reveal')) return;
        const order = headingOrder.findIndex((name) => node.classList.contains(name));
        node.setAttribute('data-reveal', 'up');
        node.style.setProperty('--lux-d', `${Math.max(0, order) * 110}ms`);
      });

    // Card grids that predate the reveal system get a staggered entrance too.
    const staggerGroups = [
      { selector: '.rules-category', direction: 'up' },
      { selector: '.why-card', direction: 'up' },
      { selector: '.travel-guide-card', direction: 'up' },
      { selector: '.travel-tip-card', direction: 'up' },
      { selector: '.rule-benefit-card', direction: 'up' },
      { selector: '.policy-card', direction: 'up' },
      { selector: '.contact-method-card', direction: 'up' },
      { selector: '.hero-info-item', direction: 'up' },
      { selector: '.overview-stat-card', direction: 'up' },
      { selector: '.itinerary-step', direction: 'left' },
    ];

    staggerGroups.forEach(({ selector, direction }) => {
      document.querySelectorAll(selector).forEach((node, index) => {
        if (node.hasAttribute('data-reveal') || node.classList.contains('animate-on-scroll')) return;
        // A card inside an already-revealing card would fade twice over; the outer one carries it.
        if (node.parentElement && node.parentElement.closest('[data-reveal], .animate-on-scroll')) return;
        node.setAttribute('data-reveal', direction);
        node.style.setProperty('--lux-d', `${Math.min(index, 6) * 90}ms`);
      });
    });

    const observer = revealObserverRef.current;
    if (!observer) return;

    document.querySelectorAll('.animate-on-scroll, [data-reveal]').forEach((node) => {
      if (node.classList.contains('is-visible')) return;

      // Already scrolled past: show it outright rather than waiting for an intersection
      // that will never come.
      if (node.getBoundingClientRect().bottom < 0) {
        revealNode(node);
        return;
      }

      observer.observe(node);
    });
  }

  function handleCardPointerMove(event) {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;
    const x = relX * 100;
    const y = relY * 100;
    const maxTilt = 8;
    const rotateY = (relX - 0.5) * (maxTilt * 2);
    const rotateX = -(relY - 0.5) * (maxTilt * 2);

    event.currentTarget.style.setProperty('--mx', `${x}%`);
    event.currentTarget.style.setProperty('--my', `${y}%`);
    event.currentTarget.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  }

  function handleCardPointerLeave(event) {
    event.currentTarget.style.setProperty('--mx', '50%');
    event.currentTarget.style.setProperty('--my', '50%');
    event.currentTarget.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
  }

  async function parseApiResponse(response) {
    const raw = await response.text();
    const contentType = response.headers.get('content-type') || '';

    if (!raw) {
      return { data: null, raw: '' };
    }

    const looksLikeJson = contentType.includes('application/json') || raw.trim().startsWith('{') || raw.trim().startsWith('[');

    if (!looksLikeJson) {
      return { data: null, raw };
    }

    try {
      return { data: JSON.parse(raw), raw };
    } catch {
      return { data: null, raw };
    }
  }

  function getApiErrorMessage(response, parsed, fallbackMessage) {
    if (parsed?.data?.error) {
      return parsed.data.error;
    }

    if (parsed?.raw?.trim().startsWith('<!DOCTYPE') || parsed?.raw?.trim().startsWith('<html')) {
      return 'API returned HTML instead of JSON. Check VITE_API_URL and confirm backend is running.';
    }

    return fallbackMessage;
  }

  function showToast(message, timeout = 3000) {
    setToastMessage(message);
    setSubmitSuccess(true);
    setTimeout(() => {
      setSubmitSuccess(false);
      setToastMessage('');
    }, timeout);
  }

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const handleLoaded = () => {
      setTimeout(() => setShowLoader(false), 1200);
    };

    if (document.readyState === 'complete') {
      handleLoaded();
      return undefined;
    }

    window.addEventListener('load', handleLoaded, { once: true });
    return () => window.removeEventListener('load', handleLoaded);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5600);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    let rafId = null;
    const updateScrollEffects = () => {
      const y = window.scrollY || 0;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? Math.min(1, Math.max(0, y / scrollHeight)) : 0;
      setScrollProgress(progress);

      setIsHeaderCompact(y > 42);
      setIsHeaderSolid(y > 80);
      // Toggle explicit "scrolled" class on the navbar for styles that
      // depend on whether we're over the hero or scrolled past it.
      try {
        const headerEl = document.querySelector('.site-header');
        if (headerEl) {
          if (y > 80) headerEl.classList.add('scrolled');
          else headerEl.classList.remove('scrolled');
        }
      } catch (e) {
        // ignore for SSR or test environments
      }
      setShowWhatsappFab(y > 300);
      setShowBackToTop(y > 400);
      rafId = null;
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateScrollEffects);
    };

    onScrollOrResize();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (!isBookingOpen) {
      return;
    }

    const timer = setTimeout(() => {
      if (checkInInputRef.current) {
        checkInInputRef.current.focus();
        checkInInputRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);

    return () => clearTimeout(timer);
  }, [isBookingOpen]);

  useEffect(() => {
    if (!home?._id) {
      setAvailabilityRows([]);
      return;
    }

    fetchAvailability(home._id, 30);
  }, [home?._id]);

  useEffect(() => {
    const savedOwnerTemplate = localStorage.getItem('ownerWhatsAppTemplate');
    const savedUserTemplate = localStorage.getItem('userWhatsAppTemplate');

    if (savedOwnerTemplate) {
      setOwnerWhatsAppTemplate(savedOwnerTemplate);
    }

    if (savedUserTemplate) {
      setUserWhatsAppTemplate(savedUserTemplate);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ownerWhatsAppTemplate', ownerWhatsAppTemplate);
  }, [ownerWhatsAppTemplate]);

  useEffect(() => {
    localStorage.setItem('userWhatsAppTemplate', userWhatsAppTemplate);
  }, [userWhatsAppTemplate]);

  useEffect(() => {
    if (!showAdminPanel) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [showAdminPanel]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const isMobileView = window.matchMedia('(max-width: 768px)').matches;
    if (!isMobileView) {
      setVisibleAmenityCards(AMENITIES.map(() => true));
      setVisibleNearbyCards(NEARBY_SPOTS.map(() => true));
      return undefined;
    }

    setVisibleAmenityCards(AMENITIES.map(() => false));
    setVisibleNearbyCards(NEARBY_SPOTS.map(() => false));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          const cardType = entry.target.getAttribute('data-card-type');
          const index = Number(entry.target.getAttribute('data-card-index'));
          if (!Number.isFinite(index)) {
            observer.unobserve(entry.target);
            return;
          }

          if (cardType === 'amenity') {
            setVisibleAmenityCards((prev) => {
              if (prev[index]) return prev;
              const next = [...prev];
              next[index] = true;
              return next;
            });
          }

          if (cardType === 'nearby') {
            setVisibleNearbyCards((prev) => {
              if (prev[index]) return prev;
              const next = [...prev];
              next[index] = true;
              return next;
            });
          }

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.28,
        rootMargin: '0px 0px -10% 0px',
      }
    );

    [...amenityCardRefs.current, ...nearbyCardRefs.current].forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      const [homeRes, feedbackRes] = await Promise.all([fetch(`${API_URL}/homestays`), fetch(`${API_URL}/feedback`)]);
      const homeParsed = await parseApiResponse(homeRes);
      const feedbackParsed = await parseApiResponse(feedbackRes);

      if (!homeRes.ok) {
        throw new Error(getApiErrorMessage(homeRes, homeParsed, 'Could not load homestay details.'));
      }

      if (!homeParsed.data || !Array.isArray(homeParsed.data)) {
        throw new Error(getApiErrorMessage(homeRes, homeParsed, 'Invalid homestay response from API.'));
      }

      const homes = homeParsed.data;
      const feedback = feedbackRes.ok && Array.isArray(feedbackParsed.data) ? feedbackParsed.data : [];
      const firstHome = homes[0] || FALLBACK_HOME;

      setHome({
        ...firstHome,
        name: firstHome.name || FALLBACK_HOME.name,
        location: firstHome.location || FALLBACK_HOME.location,
        description: firstHome.description || FALLBACK_HOME.description,
        price: firstHome.price || FALLBACK_HOME.price,
        rating: firstHome.rating || FALLBACK_HOME.rating,
        maxGuests: firstHome.maxGuests || FALLBACK_HOME.maxGuests,
        availability:
          Array.isArray(firstHome.availability) && firstHome.availability.length > 0
            ? firstHome.availability
            : FALLBACK_HOME.availability,
      });
      setReviews((prev) => {
        const merged = [...feedback, ...prev];
        const seen = new Set();
        return merged.filter((item) => {
          const key = getReviewKey(item);
          if (!key || seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      });
      setError('');
    } catch (err) {
      setHome(FALLBACK_HOME);
      setError('');
    } finally {
      setLoading(false);
    }
  }

  async function fetchAvailability(homestayId, days = 30) {
    if (!homestayId) return;

    try {
      setAvailabilityLoading(true);
      const response = await fetch(`${API_URL}/availability?homestayId=${homestayId}&days=${days}`);
      const parsed = await parseApiResponse(response);

      if (!response.ok) {
        throw new Error(getApiErrorMessage(response, parsed, 'Could not load availability data.'));
      }

      setAvailabilityRows(Array.isArray(parsed.data) ? parsed.data : []);
    } catch (err) {
      setAvailabilityRows([]);
    } finally {
      setAvailabilityLoading(false);
    }
  }

  async function fetchAdminDashboard() {
    if (!currentHome?._id) {
      return;
    }

    if (!adminPassword) {
      setAdminVerified(false);
      setAdminStatusMessage('Enter admin password to load admin controls.');
      setAdminStatusTone('warning');
      return;
    }

    try {
      setAdminBusy(true);

      const verifyResponse = await fetch(`${API_URL}/admin/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
        body: JSON.stringify({ password: adminPassword }),
      });
      const verifyParsed = await parseApiResponse(verifyResponse);
      if (!verifyResponse.ok) {
        setAdminVerified(false);
        setAdminBookings([]);
        setAdminReviews([]);
        setAdminStatusMessage('Password verification failed. Please check admin password.');
        setAdminStatusTone('error');
        throw new Error(getApiErrorMessage(verifyResponse, verifyParsed, 'Invalid admin password.'));
      }

      setAdminVerified(true);
      setAdminStatusMessage('Admin verified. Availability and booking controls are active.');
      setAdminStatusTone('success');
      await fetchAvailability(currentHome._id, 30);

      const bookingsResponse = await fetch(`${API_URL}/bookings/homestay/${currentHome._id}`, {
        headers: { 'x-admin-password': adminPassword },
      });
      const bookingsParsed = await parseApiResponse(bookingsResponse);
      if (!bookingsResponse.ok) {
        throw new Error(getApiErrorMessage(bookingsResponse, bookingsParsed, 'Could not load bookings.'));
      }

      const reviewsResponse = await fetch(`${API_URL}/feedback?homestayId=${currentHome._id}`, {
        headers: { 'x-admin-password': adminPassword },
      });
      const reviewsParsed = await parseApiResponse(reviewsResponse);
      if (!reviewsResponse.ok) {
        throw new Error(getApiErrorMessage(reviewsResponse, reviewsParsed, 'Could not load reviews.'));
      }

      setAdminBookings(Array.isArray(bookingsParsed.data) ? bookingsParsed.data : []);
      setAdminReviews(Array.isArray(reviewsParsed.data) ? reviewsParsed.data : []);
    } catch (err) {
      showToast(err.message || 'Failed to load admin dashboard');
    } finally {
      setAdminBusy(false);
    }
  }

  async function deleteFeedbackReview(reviewId) {
    if (!adminPassword) {
      setAdminStatusMessage('Enter admin password and verify first.');
      setAdminStatusTone('warning');
      return;
    }

    try {
      setAdminBusy(true);
      const response = await fetch(`${API_URL}/feedback/${reviewId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
        body: JSON.stringify({ password: adminPassword }),
      });

      const parsed = await parseApiResponse(response);
      if (!response.ok) {
        throw new Error(getApiErrorMessage(response, parsed, 'Could not delete review.'));
      }

      setAdminReviews((prev) => prev.filter(item => item._id !== reviewId));
      setReviews((prev) => prev.filter(item => item._id !== reviewId));
      setAdminStatusMessage('Review deleted successfully.');
      setAdminStatusTone('success');
      showToast('Review deleted.');
    } catch (err) {
      showToast(err.message || 'Review deletion failed');
      setAdminStatusMessage(err.message || 'Review deletion failed.');
      setAdminStatusTone('error');
    } finally {
      setAdminBusy(false);
    }
  }

  const currentHome = useMemo(() => home || FALLBACK_HOME, [home]);
  const galleryImages = useMemo(() => {
    return HOMESTAY_GALLERY_IMAGES.filter((item, index, arr) => arr.findIndex((x) => x.src === item.src) === index);
  }, []);
  const selectedGalleryImage = galleryImages[activeGalleryIndex] || galleryImages[0];
  const galleryShowcaseImages = useMemo(() => {
    return galleryImages.map((source) => ({
      src: source.src,
    }));
  }, [galleryImages]);
  const previewGalleryImages = useMemo(() => {
    const bathroomPattern = /wash(room|area)/i;
    const list = galleryShowcaseImages.filter((item) => !bathroomPattern.test(item.src));

    // Prioritize hall/front/kitchen/common-area images so the first preview set
    // shows a better variety rather than only bedrooms.
    const priorityKeywords = ['hall', 'porch', 'kitchen', 'living', 'front', 'lobby', 'dining', 'balcony', 'halll'];

    const priority = [];
    const others = [];

    list.forEach((item) => {
      const src = (item.src || '').toLowerCase();
      const isPriority = priorityKeywords.some((kw) => src.includes(kw));
      if (isPriority) priority.push(item);
      else others.push(item);
    });

    return [...priority, ...others];
  }, [galleryShowcaseImages]);
  const hiddenGalleryImages = useMemo(() => {
    const bathroomPattern = /wash(room|area)/i;
    return galleryShowcaseImages.filter((item) => bathroomPattern.test(item.src));
  }, [galleryShowcaseImages]);
  const INITIAL_GALLERY_COUNT = 8;

  const visibleGalleryShowcaseImages = useMemo(() => {
    if (showAllGalleryPhotos) return [...previewGalleryImages, ...hiddenGalleryImages];
    return previewGalleryImages.slice(0, INITIAL_GALLERY_COUNT);
  }, [hiddenGalleryImages, previewGalleryImages, showAllGalleryPhotos]);

  const totalGalleryCount = previewGalleryImages.length + hiddenGalleryImages.length;
  const remainingGalleryCount = Math.max(0, totalGalleryCount - INITIAL_GALLERY_COUNT);
  const hasMoreGalleryPhotos = totalGalleryCount > INITIAL_GALLERY_COUNT;

  const displayedTestimonials = useMemo(() => {
    const realReviews = (reviews || []).map((review, idx) => toDisplayReview(review, idx));
    const fallbackReviews = SAMPLE_TESTIMONIALS.map((review, idx) => toDisplayReview(review, idx));
    const merged = [...realReviews, ...fallbackReviews];
    const seen = new Set();

    return merged.filter((item) => {
      const key = `${String(item.name).trim().toLowerCase()}::${String(item.quote).trim().toLowerCase()}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(0, 3);
  }, [reviews]);

  const availabilityMap = useMemo(() => {
    return new Map((availabilityRows || []).map(item => [item.date, Boolean(item.isAvailable)]));
  }, [availabilityRows]);

  const bookingCalendarDates = useMemo(() => {
    if (availabilityRows.length > 0) {
      return availabilityRows.map(item => item.date);
    }

    return Array.from({ length: 14 }, (_, offset) => {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() + offset);
      return d.toISOString().slice(0, 10);
    });
  }, [availabilityRows]);

  const orderedFacilityGroups = useMemo(() => {
    return [...FACILITY_GROUPS].sort((a, b) => b.items.length - a.items.length);
  }, []);

  const includedAmenities = useMemo(() => {
    return [
      { title: 'High-Speed WiFi', icon: <Wifi size={26} />, description: 'Fast internet for work, calls, and entertainment.' },
      { title: 'Free Parking', icon: <MapPin size={26} />, description: 'Convenient parking space for your vehicle.' },
      { title: 'Home-Cooked Meals', icon: <Utensils size={26} />, description: 'Available on advance request at affordable prices.' },
      { title: 'Daily Housekeeping', icon: <Sparkles size={26} />, description: 'Clean, fresh, and guest-ready spaces.' },
      { title: '24/7 Host Support', icon: <ShieldCheck size={26} />, description: 'Assistance whenever you need it.' },
      { title: 'Spacious Living Area', icon: <Users size={26} />, description: 'Relax together in a private family lounge.' },
      { title: 'Power Backup', icon: <Shield size={26} />, description: 'Reliable comfort during power interruptions.' },
      { title: 'Books & Games', icon: <Monitor size={26} />, description: 'Simple entertainment for relaxed evenings.' },
    ];
  }, []);

  const whyComparisons = useMemo(() => {
    return [
      {
        topic: 'Service Style',
        hotel: 'Impersonal service',
        homestay: 'Warm, family-like service',
        benefit: 'Feel at home, not in a hotel',
      },
      {
        topic: 'Pricing',
        hotel: 'Expensive with hidden charges',
        homestay: 'Transparent and affordable rates',
        benefit: 'Know exactly what you pay',
      },
      {
        topic: 'Location',
        hotel: 'Far from spiritual sites',
        homestay: 'Close to Mahakal Temple',
        benefit: 'Instant access to sacred places',
      },
      {
        topic: 'Experience',
        hotel: 'Standard, cookie-cutter rooms',
        homestay: 'Personalized and thoughtful touches',
        benefit: 'Memorable spiritual journey',
      },
      {
        topic: 'Support',
        hotel: 'Business hours only',
        homestay: '24/7 host assistance',
        benefit: 'Help whenever you need it',
      },
      {
        topic: 'Meals',
        hotel: 'Processed restaurant food',
        homestay: 'Home-cooked local cuisine',
        benefit: 'Authentic Ujjain flavors',
      },
    ];
  }, []);

  const infoTabs = useMemo(() => {
    return [
      { id: 'about-property', label: 'Overview' },
      { id: 'nearby', label: 'Spiritual Landmarks' },
      { id: 'facilities', label: 'Included Amenities' },
      { id: 'gallery', label: 'Gallery' },
      { id: 'house-rules', label: 'Our House, Your Home' },
      { id: 'legal-info', label: 'Important and legal info' },
      { id: 'location', label: 'Location' },
      { id: 'guest-reviews', label: `Guest reviews (${reviews.length})` },
      { id: 'faq', label: 'FAQ' },
      { id: 'booking', label: 'Booking' },
    ];
  }, [reviews.length]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const sections = infoTabs
      .map((tab) => ({ id: tab.id, node: document.getElementById(tab.id) }))
      .filter((entry) => Boolean(entry.node));

    if (sections.length === 0) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveInfoTab(visible[0].target.id);
        }
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.7],
        rootMargin: '-100px 0px -45% 0px',
      }
    );

    sections.forEach(({ node }) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [infoTabs]);

  // One long-lived observer: tearing it down mid-scroll would strand elements that
  // have already passed the viewport, so it is created once and only fed new nodes.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          revealNode(entry.target);
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -6% 0px',
      }
    );

    revealObserverRef.current = observer;
    scanForRevealTargets();

    return () => {
      observer.disconnect();
      revealObserverRef.current = null;
    };
  }, []);

  useEffect(() => {
    scanForRevealTargets();
  }, [showAllAmenities, showAllGalleryPhotos, reviews.length]);

  // Content must never be left stranded at opacity 0 if an observer notification is missed,
  // so a cheap scroll sweep reveals anything the viewport has already reached.
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let queued = false;

    const sweep = () => {
      queued = false;
      document.querySelectorAll('[data-reveal]:not(.is-visible), .animate-on-scroll:not(.is-visible)').forEach((node) => {
        if (node.getBoundingClientRect().top < window.innerHeight) {
          revealNode(node);
        }
      });
    };

    const onScroll = () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(sweep);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);


  useEffect(() => {
    if (typeof window === 'undefined' || statsAnimated) return undefined;
    const statsRow = document.querySelector('.overview-stats');
    if (!statsRow) return undefined;

    const animateCount = (from, to, duration, onUpdate) => {
      const start = performance.now();
      const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

      const frame = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = easeOutCubic(p);
        const value = from + (to - from) * eased;
        onUpdate(value);
        if (p < 1) requestAnimationFrame(frame);
      };

      requestAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          setStatsAnimated(true);
          animateCount(0, Number(currentHome?.rating) || 4.8, 1500, (value) => {
            setStatCounts((prev) => ({ ...prev, rating: value }));
          });
          animateCount(0, 15, 1500, (value) => {
            setStatCounts((prev) => ({ ...prev, templeMinutes: value }));
          });
          animateCount(0, 8, 1500, (value) => {
            setStatCounts((prev) => ({ ...prev, stationMinutes: value }));
          });

          observer.disconnect();
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(statsRow);
    return () => observer.disconnect();
  }, [currentHome?.rating, statsAnimated]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const carousel = reviewCarouselRef.current;
    if (!carousel || !window.matchMedia('(max-width: 768px)').matches) return undefined;

    let index = 0;
    let paused = false;
    const cards = carousel.querySelectorAll('.review-card');
    if (!cards.length) return undefined;

    const tick = () => {
      if (paused) return;
      index = (index + 1) % cards.length;
      cards[index].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    };

    const intervalId = window.setInterval(tick, 5000);
    const pause = () => { paused = true; };
    const resume = () => { paused = false; };
    carousel.addEventListener('touchstart', pause, { passive: true });
    carousel.addEventListener('touchend', resume, { passive: true });

    return () => {
      window.clearInterval(intervalId);
      carousel.removeEventListener('touchstart', pause);
      carousel.removeEventListener('touchend', resume);
    };
  }, [displayedTestimonials.length]);

  const bookingNights = useMemo(() => {
    if (!checkInDate || !checkOutDate) return 0;
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  }, [checkInDate, checkOutDate]);

  const bookingCalendarMonths = useMemo(() => {
    const monthsToShow = (typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches) ? 1 : 2;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return Array.from({ length: monthsToShow }, (_, offset) => {
      const monthDate = new Date(today.getFullYear(), today.getMonth() + offset, 1);
      const year = monthDate.getFullYear();
      const month = monthDate.getMonth();
      const label = monthDate.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
      const firstWeekday = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      const cells = [];
      for (let i = 0; i < firstWeekday; i += 1) cells.push(null);

      for (let day = 1; day <= daysInMonth; day += 1) {
        const date = new Date(year, month, day);
        date.setHours(0, 0, 0, 0);
        const iso = date.toISOString().slice(0, 10);
        const isPast = date < today;
        const isAvailable = !isPast && isDateBookable(iso);
        const isSelected = iso === checkInDate || iso === checkOutDate;
        const inRange = !isSelected && isDateWithinSelectedRange(iso);
        cells.push({ iso, day, isAvailable, isSelected, inRange });
      }

      return { label, cells };
    });
  }, [availabilityMap, checkInDate, checkOutDate]);

  function formatDisplayDate(dateIso) {
    if (!dateIso) return 'Not selected';
    const parsed = new Date(dateIso);
    if (Number.isNaN(parsed.getTime())) return 'Invalid date';
    return parsed.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  function isDateWithinSelectedRange(dateIso) {
    if (!checkInDate || !checkOutDate) return false;
    return dateIso >= checkInDate && dateIso <= checkOutDate;
  }

  function getFacilityHeadingIcon(title) {
    const iconProps = { size: 18, strokeWidth: 2.15 };

    if (title.includes('Great for your stay')) return <House {...iconProps} />;
    if (title.includes('Media & Technology')) return <Monitor {...iconProps} />;
    if (title.includes('Miscellaneous')) return <Sparkles {...iconProps} />;
    if (title.includes('Bathroom')) return <Droplets {...iconProps} />;
    if (title.includes('Kitchen')) return <Utensils {...iconProps} />;
    if (title.includes('Outdoors') || title.includes('Outdoor')) return <Wind {...iconProps} />;
    if (title.includes('Living Area')) return <Users {...iconProps} />;
    if (title.includes('Room Amenities')) return <Star {...iconProps} />;
    if (title.includes('Bedroom')) return <Users {...iconProps} />;
    if (title.includes('Internet')) return <Wifi {...iconProps} />;
    if (title.includes('Accessibility')) return <Shield {...iconProps} />;
    if (title.includes('Front Desk')) return <MessageSquare {...iconProps} />;
    if (title.includes('Entertainment')) return <Star {...iconProps} />;
    if (title.includes('Cleaning')) return <Droplets {...iconProps} />;
    if (title.includes('Languages')) return <MessageSquare {...iconProps} />;
    if (title.includes('Common Areas')) return <Users {...iconProps} />;
    if (title.includes('Building')) return <MapPin {...iconProps} />;

    return <Check {...iconProps} />;
  }

  function getPriorityAmenityIcon(item) {
    const iconProps = { size: 18, strokeWidth: 2.1 };

    if (item.includes('WiFi')) return <Wifi {...iconProps} />;
    if (item.includes('Parking')) return <MapPin {...iconProps} />;
    if (item.includes('Air Conditioning') || item.includes('Heating')) return <Wind {...iconProps} />;
    if (item.includes('Bathroom') || item.includes('Bidet')) return <Droplets {...iconProps} />;
    if (item.includes('Kitchen')) return <Utensils {...iconProps} />;
    if (item.includes('Washing')) return <Sparkles {...iconProps} />;
    if (item.includes('Balcony')) return <House {...iconProps} />;
    if (item.includes('Support')) return <ShieldCheck {...iconProps} />;
    if (item.includes('Streaming')) return <Monitor {...iconProps} />;
    if (item.includes('Iron')) return <CheckCheck {...iconProps} />;

    return <Star {...iconProps} />;
  }

  function getNearbyCategory(spot) {
    const name = String(spot || '').toLowerCase();
    if (name.includes('temple')) return 'Temple';
    if (name.includes('river')) return 'River';
    return 'Landmark';
  }

  function isDateBookable(dateIso) {
    if (!currentHome?._id) return true;
    if (!availabilityMap.size) return true;  // Default: dates are available until proven otherwise
    return Boolean(availabilityMap.get(dateIso));
  }

  function getRequestedDates(startDate, endDate) {
    const result = [];
    const cursor = new Date(startDate);
    const end = new Date(endDate);
    cursor.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);

    while (cursor < end) {
      result.push(cursor.toISOString().slice(0, 10));
      cursor.setDate(cursor.getDate() + 1);
    }

    return result;
  }

  function buildTemplateMessage(template, vars) {
    return template.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ''));
  }

  const BOOKING_RATE_PER_PERSON = 800;

  function getBookingTotal(nights = bookingNights) {
    return BOOKING_RATE_PER_PERSON * Math.max(0, getBookingGuestCount()) * Math.max(0, Number(nights) || 0);
  }

  function formatBookingCurrency(amount) {
    return `INR ${Number(amount || 0).toLocaleString('en-IN')}`;
  }

  function getBookingGuestCount() {
    const adults = Number(bookingRequestData.adults) || 0;
    const children = Number(bookingRequestData.children) || 0;
    return adults + children;
  }

  function clearBookingFieldErrors(keys = []) {
    setBookingFieldErrors((previous) => {
      const next = { ...previous };
      keys.forEach((key) => {
        delete next[key];
      });
      return next;
    });
  }

  function handleBookingFieldChange(field, value) {
    setBookingRequestData((previous) => ({ ...previous, [field]: value }))
    clearBookingFieldErrors([field, 'general']);
    setBookingError('');
  }

  function handleWholeNumberFieldChange(field, value, minimum = 0) {
    const digitsOnly = String(value).replace(/\D/g, '');
    if (digitsOnly === '') {
      handleBookingFieldChange(field, '');
      return;
    }

    const nextValue = Math.max(minimum, Number(digitsOnly));
    handleBookingFieldChange(field, String(nextValue));
  }

  function blockNonNumericInput(event) {
    const allowedKeys = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (allowedKeys.includes(event.key) || event.ctrlKey || event.metaKey) return;
    if (/^[0-9]$/.test(event.key)) return;
    event.preventDefault();
  }

  function resetBookingRequest() {
    setBookingRequestData({ name: '', email: '', phone: '', adults: '1', children: '0', message: '' });
    setCheckInDate('');
    setCheckOutDate('');
    setBookingError('');
    setBookingFieldErrors({});
    setBookingSuccessData(null);
    setBookingSubmitting(false);
    setBookingJustSubmitted(false);
  }

  function getBookingWhatsAppMessage(details = bookingSuccessData) {
    const payload = details || {
      guest_name: bookingRequestData.name || 'Guest',
      checkin: checkInDate || 'Not selected',
      checkout: checkOutDate || 'Not selected',
      adults: Number(bookingRequestData.adults) || 1,
      children: Number(bookingRequestData.children) || 0,
      guests: getBookingGuestCount(),
      nights: bookingNights,
      total: formatBookingCurrency(getBookingTotal()),
      guest_phone: bookingRequestData.phone || 'Not provided',
    };

    const guestName = payload.guest_name || payload.name || 'Guest';
    const guestPhone = payload.guest_phone || payload.phone || 'Not provided';
    const totalGuests = payload.guests || payload.guestCount || getBookingGuestCount();

    return [
      `Hi, I want to book ${BOOKING_HOME_LABEL}.`,
      `Name: ${guestName}`,
      `Check-in: ${payload.checkin}`,
      `Check-out: ${payload.checkout}`,
      `Adults: ${payload.adults}`,
      `Children: ${payload.children}`,
      `Total guests: ${totalGuests}`,
      `Nights: ${payload.nights}`,
      `Indicative estimate: ${payload.total}`,
      `Rate basis: INR ${BOOKING_RATE_PER_PERSON} per person per day`,
      'Note: Rates shown are indicative. Contact us for direct booking rate.',
      `Phone: ${guestPhone}`,
    ].join('\n');
  }

  function openBookingWhatsApp(details) {
    const ownerPhoneDigits = String(currentHome?.owner?.phone || EMAILJS_WA_OWNER_NUMBER).replace(/\D/g, '');
    if (!ownerPhoneDigits) {
      return;
    }

    const payload = details || bookingSuccessData;
    const message = payload?.whatsAppMessage || getBookingWhatsAppMessage(payload);

    window.open(`https://wa.me/${ownerPhoneDigits}?text=${encodeURIComponent(message)}`, '_blank');
  }

  function validateBookingForm() {
    const nextErrors = {};
    const name = String(bookingRequestData.name || '').trim();
    const email = String(bookingRequestData.email || '').trim();
    const phoneDigits = String(bookingRequestData.phone || '').replace(/\D/g, '');
    const adults = Number(bookingRequestData.adults);
    const children = Number(bookingRequestData.children);
    const guests = adults + children;
    const todayIso = new Date();
    todayIso.setHours(0, 0, 0, 0);
    const today = todayIso.toISOString().slice(0, 10);

    if (name.length < 2) nextErrors.name = 'Name must be at least 2 characters.';
    if (!EMAIL_REGEX.test(email)) nextErrors.email = 'Enter a valid email address.';
    if (phoneDigits.length !== 10) nextErrors.phone = 'Phone must contain 10 digits.';
    if (!Number.isFinite(adults) || adults < 1) nextErrors.adults = 'Enter at least 1 adult.';
    if (!Number.isFinite(children) || children < 0) nextErrors.children = 'Enter 0 or more children.';

    const maxGuests = Number(currentHome?.maxGuests) || 6;
    if (Number.isFinite(guests) && guests > maxGuests) {
      nextErrors.adults = `Total guests cannot exceed ${maxGuests}.`;
      nextErrors.children = `Total guests cannot exceed ${maxGuests}.`;
    }

    if (!checkInDate) {
      nextErrors.checkInDate = 'Select a check-in date.';
    } else if (checkInDate < today) {
      nextErrors.checkInDate = 'Check-in must be today or later.';
    }

    if (!checkOutDate) {
      nextErrors.checkOutDate = 'Select a check-out date.';
    } else if (checkInDate && checkOutDate <= checkInDate) {
      nextErrors.checkOutDate = 'Check-out must be after check-in.';
    }

    if (checkInDate && checkOutDate) {
      const requestedDates = getRequestedDates(checkInDate, checkOutDate);
      if (requestedDates.length > 0 && !requestedDates.every((date) => isDateBookable(date))) {
        nextErrors.dates = 'One or more selected dates are not available.';
      }
    }

    return nextErrors;
  }

  function buildEmailPayload() {
    const adults = Number(bookingRequestData.adults) || 1;
    const children = Number(bookingRequestData.children) || 0;
    const guests = adults + children;
    const total = formatBookingCurrency(getBookingTotal());
    const phoneDigits = String(bookingRequestData.phone || '').replace(/\D/g, '');
    const summary = `${checkInDate} to ${checkOutDate} • ${bookingNights} night${bookingNights > 1 ? 's' : ''}`;
    const rateNote = `Rate basis: INR ${BOOKING_RATE_PER_PERSON} per person per day. Rates shown are indicative. Contact us for direct booking rate.`;

    return {
      guest_name: String(bookingRequestData.name || '').trim(),
      guest_phone: phoneDigits,
      guest_email: String(bookingRequestData.email || '').trim(),
      adults,
      children,
      guests,
      guestCount: guests,
      checkin: checkInDate,
      checkout: checkOutDate,
      nights: bookingNights,
      total,
      rateBasis: `INR ${BOOKING_RATE_PER_PERSON} per person per day`,
      rateNote,
      message: String(bookingRequestData.message || '').trim() || 'No message',
      summary,
      to_email: String(bookingRequestData.email || '').trim(),
      to_name: String(bookingRequestData.name || '').trim(),
      whatsAppMessage: getBookingWhatsAppMessage({
        name: String(bookingRequestData.name || '').trim(),
        checkin: checkInDate,
        checkout: checkOutDate,
        adults,
        children,
        guests,
        guestCount: guests,
        nights: bookingNights,
        total,
        rateNote,
        phone: phoneDigits,
      }),
    };
  }

  async function sendBookingEmails(payload) {
    if (typeof window === 'undefined' || !window.emailjs || typeof window.emailjs.send !== 'function') {
      throw new Error('EmailJS is not loaded yet.');
    }

    await Promise.all([
      window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_OWNER_TEMPLATE_ID, payload),
      window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_GUEST_TEMPLATE_ID, payload),
    ]);
  }

  function openContactWhatsApp() {
    const ownerPhoneDigits = String(currentHome?.owner?.phone || '').replace(/\D/g, '');
    if (!ownerPhoneDigits) {
      return;
    }

    const message = `Hi, I want to know more about booking ${BOOKING_HOME_LABEL}.`;
    window.open(`https://wa.me/${ownerPhoneDigits}?text=${encodeURIComponent(message)}`, '_blank');
  }

  function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
      const y = section.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  function handleInfoTabClick(sectionId) {
    setActiveInfoTab(sectionId);
    setShowMobileInfoNav(false);
    scrollToSection(sectionId);
  }

  async function toggleAvailability(dateIso, isAvailable) {
    if (!adminPassword) {
      setAdminStatusMessage('Enter admin password and verify first.');
      setAdminStatusTone('warning');
      return;
    }

    try {
      setAdminBusy(true);
      const response = await fetch(`${API_URL}/availability/update`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
        body: JSON.stringify({
          password: adminPassword,
          homestayId: currentHome._id,
          updates: [{ date: dateIso, isAvailable }],
        }),
      });

      const parsed = await parseApiResponse(response);
      if (!response.ok) {
        throw new Error(getApiErrorMessage(response, parsed, 'Could not update availability.'));
      }

      const rows = Array.isArray(parsed.data?.data) ? parsed.data.data : [];
      if (rows.length > 0) {
        setAvailabilityRows(rows);
      } else {
        await fetchAvailability(currentHome._id, 30);
      }
    } catch (err) {
      showToast(err.message || 'Availability update failed');
      setAdminStatusMessage(err.message || 'Availability update failed.');
      setAdminStatusTone('error');
    } finally {
      setAdminBusy(false);
    }
  }

  async function updateBookingStatus(bookingId, status) {
    if (!adminPassword) {
      setAdminStatusMessage('Enter admin password and verify first.');
      setAdminStatusTone('warning');
      return;
    }

    try {
      setAdminBusy(true);
      const response = await fetch(`${API_URL}/bookings/${bookingId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
        body: JSON.stringify({ password: adminPassword, status }),
      });

      const parsed = await parseApiResponse(response);
      if (!response.ok) {
        throw new Error(getApiErrorMessage(response, parsed, 'Could not update booking status.'));
      }

      setAdminBookings((prev) => prev.map(item => (
        item._id === bookingId ? { ...item, status } : item
      )));
    } catch (err) {
      showToast(err.message || 'Booking status update failed');
      setAdminStatusMessage(err.message || 'Booking status update failed.');
      setAdminStatusTone('error');
    } finally {
      setAdminBusy(false);
    }
  }

  async function resendBookingNotifications(bookingId) {
    if (!adminPassword) {
      setAdminStatusMessage('Enter admin password and verify first.');
      setAdminStatusTone('warning');
      return;
    }

    try {
      setAdminBusy(true);
      const response = await fetch(`${API_URL}/bookings/${bookingId}/resend-notifications`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-password': adminPassword },
        body: JSON.stringify({ password: adminPassword }),
      });

      const parsed = await parseApiResponse(response);
      if (!response.ok) {
        throw new Error(getApiErrorMessage(response, parsed, 'Could not resend notifications.'));
      }

      const updatedBooking = parsed?.data?.data || parsed?.data;
      if (updatedBooking?._id) {
        setAdminBookings(previous => previous.map(item => (
          item._id === updatedBooking._id ? { ...item, ...updatedBooking } : item
        )));
      }

      showToast('Notification resend attempted for owner and guest.', 3800);
    } catch (err) {
      showToast(err.message || 'Notification resend failed');
      setAdminStatusMessage(err.message || 'Notification resend failed.');
      setAdminStatusTone('error');
    } finally {
      setAdminBusy(false);
    }
  }

  function handleBookingDateClick(dateIso) {
    if (!isDateBookable(dateIso)) {
      setBookingError('This date is not available. Please pick an available date.');
      return;
    }

    if (!checkInDate || (checkInDate && checkOutDate)) {
      setCheckInDate(dateIso);
      setCheckOutDate('');
      setBookingError('');
      clearBookingFieldErrors(['checkInDate', 'checkOutDate', 'dates']);
      return;
    }

    if (dateIso <= checkInDate) {
      setCheckInDate(dateIso);
      setCheckOutDate('');
      setBookingError('');
      clearBookingFieldErrors(['checkInDate', 'checkOutDate', 'dates']);
      return;
    }

    setCheckOutDate(dateIso);
    setBookingError('');
    clearBookingFieldErrors(['checkInDate', 'checkOutDate', 'dates']);
  }

  function handleManualCheckInChange(value) {
    if (value && !isDateBookable(value)) {
      setBookingError('Selected check-in date is not available.');
      return;
    }

    setCheckInDate(value);
    if (checkOutDate && value && checkOutDate <= value) setCheckOutDate('');
    setBookingError('');
    clearBookingFieldErrors(['checkInDate', 'checkOutDate', 'dates']);
  }

  function handleManualCheckOutChange(value) {
    if (value && !isDateBookable(value)) {
      setBookingError('Selected check-out date is not available.');
      return;
    }

    if (checkInDate && value && value <= checkInDate) {
      setBookingError('Check-out must be after check-in date.');
      return;
    }

    setCheckOutDate(value);
    setBookingError('');
    clearBookingFieldErrors(['checkInDate', 'checkOutDate', 'dates']);
  }

  async function handleBookingRequestSubmit(event) {
    event.preventDefault();
    setBookingSubmitting(true);

    const nextErrors = validateBookingForm();
    if (Object.keys(nextErrors).length > 0) {
      setBookingFieldErrors(nextErrors);
      setBookingError(nextErrors.general || nextErrors.dates || 'Please correct the highlighted fields.');
      setBookingSubmitting(false);
      return;
    }

    try {
      const bookingDetails = buildEmailPayload();
      setBookingError('');
      setBookingFieldErrors({});
      setBookingSuccessData(bookingDetails);
      setBookingJustSubmitted(true);
      setTimeout(() => setBookingJustSubmitted(false), 1800);
      openBookingWhatsApp(bookingDetails);
      try {
        await sendBookingEmails(bookingDetails);
        showToast('WhatsApp opened. Confirmation emails are on their way.', 5200);
      } catch {
        showToast('WhatsApp opened with your booking request. Email confirmation is currently unavailable.', 6200);
      }
    } catch (err) {
      setBookingError(err.message || 'Could not open booking request right now. Please try WhatsApp directly.');
      showToast(err.message || 'Could not open booking request right now. Please try WhatsApp directly.', 6200);
      setBookingSuccessData(null);
      setBookingSubmitting(false);
    } finally {
      setBookingSubmitting(false);
    }
  }

  async function handleQuerySubmit(event) {
    event.preventDefault();
    try {
      const response = await fetch(`${API_URL}/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          homestayId: currentHome._id,
        }),
      });

      const parsed = await parseApiResponse(response);
      if (!response.ok) throw new Error(getApiErrorMessage(response, parsed, 'Failed to send query'));

      setFormData({ name: '', email: '', message: '' });
      setShowQueryForm(false);
      showToast('Query sent successfully. We will get back to you shortly.');
    } catch (err) {
      alert('Could not submit query right now. Please try again.');
    }
  }

  async function handleFeedbackSubmit(event) {
    event.preventDefault();
    try {
      const submittedReview = {
        name: feedbackData.name,
        email: feedbackData.email,
        rating: Number(feedbackData.rating),
        feedback: feedbackData.feedback,
        location: 'India',
        stayDate: 'Recently stayed with us',
      };

      const response = await fetch(`${API_URL}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: submittedReview.name,
          email: submittedReview.email,
          rating: submittedReview.rating,
          feedback: submittedReview.feedback,
          homestayId: currentHome._id,
        }),
      });

      const parsed = await parseApiResponse(response);
      if (!response.ok) throw new Error(getApiErrorMessage(response, parsed, 'Failed to submit feedback'));

      const savedReview = parsed?.data || submittedReview;
      setReviews((prev) => {
        const merged = [savedReview, ...prev];
        const seen = new Set();
        return merged.filter((item) => {
          const key = getReviewKey(item);
          if (!key || seen.has(key)) return false;
          seen.add(key);
          return true;
        });
      });

      setFeedbackData({ name: '', email: '', rating: 5, feedback: '' });
      setShowFeedbackForm(false);
      showToast('Thank you for your feedback!');
      await loadData();
    } catch (err) {
      alert('Could not submit feedback right now. Please try again.');
    }
  }


  return (
    <div className="page-bg" style={{ color: 'var(--ink)' }}>
      <style>{APP_STYLES}</style>
      {showLoader && (
        <div className="page-loader" role="status" aria-live="polite">
          <img src={LOGO_SRC} alt="JinAagam HomeStay" className="page-loader-logo" />
        </div>
      )}
      <div className="scroll-progress-bar" style={{ transform: `scaleX(${scrollProgress})` }} />
      <div className="lux-grain" aria-hidden="true" />

      <main style={{ width: '100%', padding: '0 0 44px' }}>
        <div className="hero-wrapper">
          <header className={`site-header ${isHeaderCompact ? 'is-compact' : ''} ${isHeaderSolid ? 'is-solid is-scrolled scrolled' : 'is-transparent'}`}>
            <div className="topbar-wrap">
              <div className="brand-wrap">
                <div className="logo-frame" onClick={() => setShowLogoPreview(true)}>
                  <img src={LOGO_SRC} alt="JinAagam HomeStay" className="logo" />
                </div>
                <div className="brand-copy">
                  <strong className="brand-name">JinAagam HomeStay</strong>
                  <span className="brand-tag">Near Mahakal</span>
                </div>
              </div>
              <nav className="header-nav" aria-label="Primary navigation">
                {HEADER_NAV_ITEMS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className="header-nav-link"
                    onClick={() => scrollToSection(item.target)}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
              <div className="header-actions" style={{ flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                {adminEnabled && (
                  <button
                    className="header-action-btn gallery"
                    onClick={() => {
                      setShowAdminPanel(true);
                    }}
                  >
                    <Shield size={14} /> Admin
                  </button>
                )}
                <button className="header-action-btn primary" onClick={() => scrollToSection('booking')}>
                  <Calendar size={14} /> Check Availability
                </button>
              </div>
            </div>
          </header>
          <section id="overview" className="hero-photo-grid" aria-label="JinAagam HomeStay photo preview">
            <div className="hero-left-panel">
              <img src="/Jinaagam_Haal.JPG" alt="JinAagam HomeStay living room" className="hero-grid-photo hero-exterior-photo" />
              <div className="hero-left-overlay" />
              <div className="hero-grid-content">
                <p className="hero-grid-eyebrow hero-tag">WELCOME TO</p>
                <h1 className="hero-h1 lux-split">
                  {HERO_HEADLINE_WORDS.map((word, index) => (
                    <span className="lux-word" key={`${word}-${index}`} style={{ '--lux-w': `${950 + index * 85}ms` }}>
                      {word}
                    </span>
                  ))}
                  <span
                    className="lux-word hero-accent"
                    style={{ '--lux-w': `${950 + HERO_HEADLINE_WORDS.length * 85}ms` }}
                  >
                    Mahakal
                  </span>
                </h1>
                <p className="hero-grid-subtitle hero-sub">
                  A peaceful, comfortable 2 BHK homestay in Ujjain, thoughtfully designed for families, pilgrims and travellers.
                </p>
                <div className="hero-location-pill">
                  <MapPin size={14} />
                  <span>Ujjain, Madhya Pradesh</span>
                  <span className="hero-pill-sep">|</span>
                  <span>Near Mahakaleshwar Temple</span>
                </div>
                <div className="hero-grid-actions">
                  <button className="cta-primary cta hero-cta-primary" onClick={() => scrollToSection('booking')}>
                    Check Availability
                  </button>
                  <button className="cta-secondary cta hero-cta-secondary" onClick={openContactWhatsApp}>
                    WhatsApp Us
                  </button>
                </div>
              </div>
            </div>
            <div className="hero-right-panels" aria-hidden="true">
              <div className="hero-side-panel">
                <img src="/Jinaagam_Haal.JPG" alt="JinAagam HomeStay living room" className="hero-grid-photo" />
                <span className="hero-panel-label">Living room</span>
              </div>
              <div className="hero-side-panel">
                <img src="/Jinaagam_kitchen.png" alt="JinAagam HomeStay kitchen" className="hero-grid-photo" />
                <span className="hero-panel-label">Kitchen</span>
              </div>
            </div>
            <div className="lux-scroll-cue" aria-hidden="true">
              Scroll
              <i />
            </div>
          </section>

          <section className="hero-info-strip" aria-label="Stay highlights">
            <div className="hero-info-item"><House size={24} /><div><strong>2 BHK Homestay</strong><span>Ground floor apartment</span></div></div>
            <div className="hero-info-item"><Users size={24} /><div><strong>Family Friendly</strong><span>Designed for groups</span></div></div>
            <div className="hero-info-item"><Wind size={24} /><div><strong>Air Conditioned</strong><span>Comfort in every season</span></div></div>
            <div className="hero-info-item"><MapPin size={24} /><div><strong>Parking Available</strong><span>Easy arrival and access</span></div></div>
            <div className="hero-info-item"><Wifi size={24} /><div><strong>High Speed Wi-Fi</strong><span>Work and stream easily</span></div></div>
            <div className="hero-info-item"><Shield size={24} /><div><strong>Safe &amp; Secure</strong><span>Trusted guest experience</span></div></div>
          </section>

        </div>

        <section className="info-nav-shell" aria-label="Property information tabs">
          <div className="info-nav-track">
            <button className="info-nav-mobile-toggle" onClick={() => setShowMobileInfoNav((prev) => !prev)}>
              <span />
              <span />
              <span />
              Menu
            </button>
            <div className={`info-nav-list ${showMobileInfoNav ? 'is-open' : ''}`}>
              {infoTabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`info-nav-btn ${activeInfoTab === tab.id ? 'is-active' : ''}`}
                  onClick={() => handleInfoTabClick(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="about-property" className="section-shell" style={{ padding: '56px 24px 40px', background: '#ffffff' }}>
          <div className="section-inner">
            <p className="section-label">More Than a Homestay</p>
            <h2 className="section-title">Your Spiritual Home in Ujjain</h2>
            <p className="section-subtitle">Welcome to JinAagam HomeStay - a thoughtfully renovated space blending modern comfort with warm hospitality. Perfect for families, spiritual pilgrims, and groups seeking a peaceful retreat near Ujjain's most sacred landmarks. We are here to make your visit unforgettable.</p>

            <div className="overview-stats">
              <article className="overview-stat-card animate-on-scroll" data-delay="0"><House size={36} /><strong>2 BHK</strong><span>Ground floor apartment</span></article>
              <article className="overview-stat-card animate-on-scroll" data-delay="100"><Users size={36} /><strong>4 beds</strong><span>Family-ready sleeping</span></article>
              <article className="overview-stat-card animate-on-scroll" data-delay="200"><Droplets size={36} /><strong>3 bathrooms</strong><span>Modern and clean</span></article>
              <article className="overview-stat-card animate-on-scroll" data-delay="300"><MapPin size={36} /><strong>{Math.round(statCounts.templeMinutes) || 0} mins</strong><span>From Mahakal Temple</span></article>
              <article className="overview-stat-card animate-on-scroll" data-delay="400"><Calendar size={36} /><strong>{Math.round(statCounts.stationMinutes) || 0} mins</strong><span>From Railway Station</span></article>
            </div>


          </div>
        </section>

        <section id="why-jinaagam" className="section-shell" style={{ padding: '56px 24px 42px', background: 'linear-gradient(180deg, #fbf8f1 0%, #f4eee4 100%)' }}>
          <div className="section-inner">
            <p className="section-label">Why Choose Us</p>
            <h2 className="section-title">Why JinAagam Feels Like Home</h2>
            <p className="section-subtitle">Clear side-by-side value so you can choose with confidence.</p>
            <div className="comparison-grid">
              <div className="comparison-head topic">Comparison</div>
              <div className="comparison-head hotel">Hotel Stay</div>
              <div className="comparison-head homestay">JinAagam HomeStay <span className="best-choice-ribbon">Best Choice</span></div>
              <div className="comparison-head benefit">Your Benefit</div>
              {whyComparisons.map((row, index) => (
                <React.Fragment key={row.topic}>
                  <div className="comparison-cell topic animate-on-scroll" data-delay={`${index * 80}`}><strong>{row.topic}</strong></div>
                  <div className="comparison-cell hotel animate-on-scroll" data-delay={`${index * 80 + 40}`}>✖ {row.hotel}</div>
                  <div className="comparison-cell homestay animate-on-scroll" data-delay={`${index * 80 + 80}`}>✓ {row.homestay}</div>
                  <div className="comparison-cell benefit animate-on-scroll" data-delay={`${index * 80 + 120}`}>✔ {row.benefit}</div>
                </React.Fragment>
              ))}
            </div>
            <div className="why-cta-row">
              <button className="cta why-cta-btn" onClick={() => scrollToSection('booking')}>Book Your Authentic Experience →</button>
            </div>
          </div>
        </section>

        <section id="nearby" className="section-shell nearby" style={{ padding: '72px 24px 62px', background: '#f4eee4' }}>
          <div className="section-inner">
            <p className="section-label">Nearby Highlights</p>
            <h2 className="section-title">Spiritual Landmarks Within Reach</h2>
            <p className="section-subtitle">Discover sacred places around you with quick, easy access from JinAagam HomeStay.</p>
            <div className="nearby-grid-modern">
              {NEARBY_SPOTS.map((spot, index) => (
                <a
                  key={spot}
                  href={NEARBY_MEDIA[spot]?.mapLink || `https://www.google.com/maps/search/${encodeURIComponent(spot + ' Ujjain')}`}
                  target="_blank"
                  rel="noreferrer"
                  ref={(node) => { nearbyCardRefs.current[index] = node; }}
                  data-card-type="nearby"
                  data-card-index={index}
                  className={`nearby-card-modern interactive-tilt mobile-scroll-card animate-on-scroll ${visibleNearbyCards[index] ? 'is-visible' : ''}`}
                  data-delay={`${index * 100}`}
                  onMouseMove={handleCardPointerMove}
                  onMouseLeave={handleCardPointerLeave}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <img
                    src={NEARBY_MEDIA[spot]?.image || HERO_IMAGES[index % HERO_IMAGES.length].src}
                    alt={spot}
                    className="nearby-thumb"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src = HERO_IMAGES[index % HERO_IMAGES.length].src;
                    }}
                  />
                  <div className="nearby-content">
                    <span className="nearby-tag">{NEARBY_MEDIA[spot]?.emoji || 'ðŸ“'} {getNearbyCategory(spot)}</span>
                    <p className="nearby-title">{spot}</p>
                    <p className="nearby-copy">{NEARBY_DETAILS[spot] || 'Popular nearby location for quick visits.'}</p>
                    <span className="nearby-link">Learn More</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="travel-guide" className="section-shell" style={{ padding: '72px 24px 62px', background: 'linear-gradient(180deg, #fffaf3 0%, #f5efe6 100%)' }}>
          <div className="section-inner">
            <p className="section-label">Ujjain Travel Guide</p>
            <h2 className="section-title">Plan Your Spiritual Stay in Ujjain</h2>
            <p className="section-subtitle">Temple timings, emergency numbers, food spots, and a simple one-day itinerary for your visit.</p>
            <div className="travel-guide-grid">
              <article className="travel-guide-card travel-stripe-teal">
                <div className="guide-card-head">
                  <div className="guide-icon-circle guide-icon-teal"><Clock size={20} /></div>
                  <div>
                    <div className="guide-card-title">Mahakal Timings</div>
                    <div className="guide-card-subtitle">Daily aarti schedule</div>
                  </div>
                </div>
                <div className="travel-time-list">
                  <div className="travel-time-row travel-time-highlight">
                    <div className="travel-row-name">🔥 Bhasma Aarti <span className="travel-badge">MUST SEE</span></div>
                    <div className="travel-row-time">3:00 - 5:30 AM</div>
                  </div>
                  <div className="travel-time-row">
                    <div className="travel-row-name">🌅 Morning Aarti</div>
                    <div className="travel-row-time">7:00 AM</div>
                  </div>
                  <div className="travel-time-row">
                    <div className="travel-row-name">🍛 Bhog Aarti</div>
                    <div className="travel-row-time">10:00 AM</div>
                  </div>
                  <div className="travel-time-row">
                    <div className="travel-row-name">🌇 Sandhya Aarti</div>
                    <div className="travel-row-time">5:00 PM</div>
                  </div>
                  <div className="travel-time-row">
                    <div className="travel-row-name">🌙 Shayan Aarti</div>
                    <div className="travel-row-time">10:20 PM</div>
                  </div>
                </div>
                <p className="guide-card-note">Timings may change on special occasions and festivals.</p>
              </article>

              <article className="travel-guide-card travel-stripe-amber">
                <div className="guide-card-head">
                  <div className="guide-icon-circle guide-icon-amber"><Calendar size={20} /></div>
                  <div>
                    <div className="guide-card-title">Bhasma Booking</div>
                    <div className="guide-card-subtitle">How to reserve your slot</div>
                  </div>
                </div>
                <div className="travel-chip-stack">
                  <div className="travel-info-chip"><span>⚡</span><span>Tatkal booking opens at <strong>8:00 AM</strong> for the next day&apos;s aarti</span></div>
                  <div className="travel-info-chip"><span>📅</span><span>Normal slots open <strong>one month in advance</strong> - book early for peace of mind</span></div>
                  <div className="travel-info-chip"><span>🔓</span><span>July visits: booking opens <strong>1st June at 8:00 AM</strong> sharp</span></div>
                </div>
                <p className="guide-card-note">Plan early - peak pilgrim seasons fill up very fast.</p>
              </article>

              <article className="travel-guide-card travel-stripe-purple">
                <div className="guide-card-head">
                  <div className="guide-icon-circle guide-icon-purple"><Sparkles size={20} /></div>
                  <div>
                    <div className="guide-card-title">Other Temples</div>
                    <div className="guide-card-subtitle">Sacred sites near Ujjain</div>
                  </div>
                </div>
                <div className="travel-list">
                  <div className="travel-list-item"><span className="travel-list-icon travel-list-icon-purple">🏺</span><div><strong>Kal Bhairav Temple</strong><span>Famous for the liquor offering ritual</span></div></div>
                  <div className="travel-list-item"><span className="travel-list-icon travel-list-icon-purple">🙏</span><div><strong>Harsiddhi Temple</strong><span>Ancient Shakti temple with eternal flame</span></div></div>
                  <div className="travel-list-item"><span className="travel-list-icon travel-list-icon-purple">🌐</span><div><strong>Mangalnath Temple</strong><span>Sits on the Tropic of Cancer point</span></div></div>
                  <div className="travel-list-item"><span className="travel-list-icon travel-list-icon-purple">🐘</span><div><strong>Chintaman Ganesh</strong><span>One of the oldest Ganesh temples</span></div></div>
                  <div className="travel-list-item"><span className="travel-list-icon travel-list-icon-purple">🕊</span><div><strong>ISKCON Temple</strong><span>Peaceful Krishna temple, great for evenings</span></div></div>
                </div>
              </article>
            </div>

            <div className="travel-guide-grid travel-guide-grid-second">
              <article className="travel-guide-card travel-stripe-navy">
                <div className="guide-card-head">
                  <div className="guide-icon-circle guide-icon-navy"><MapPin size={20} /></div>
                  <div>
                    <div className="guide-card-title">Places to Visit</div>
                    <div className="guide-card-subtitle">Beyond the temples</div>
                  </div>
                </div>
                <div className="travel-list">
                  <div className="travel-list-item"><span className="travel-list-icon travel-list-icon-navy">🔭</span><div><strong>Jantar Mantar (Vedh Shala)</strong><span>Open 9:00 AM - 5:00 PM · Ancient observatory</span></div></div>
                  <div className="travel-list-item"><span className="travel-list-icon travel-list-icon-navy">🚶</span><div><strong>Mahakal Lok Corridor</strong><span>Grand spiritual walk - beautifully lit at night</span></div></div>
                  <div className="travel-list-item"><span className="travel-list-icon travel-list-icon-navy">🌊</span><div><strong>Ram Ghat</strong><span>Evening aarti on the sacred Kshipra river</span></div></div>
                  <div className="travel-list-item"><span className="travel-list-icon travel-list-icon-navy">🛍</span><div><strong>Freeganj & Tower Chowk</strong><span>Best local markets for shopping and snacks</span></div></div>
                </div>
                <p className="guide-card-note">Ideal for a relaxed afternoon or evening outing.</p>
              </article>

              <article className="travel-guide-card travel-stripe-green">
                <div className="guide-card-head">
                  <div className="guide-icon-circle guide-icon-green"><Utensils size={20} /></div>
                  <div>
                    <div className="guide-card-title">Local Food</div>
                    <div className="guide-card-subtitle">Authentic Ujjain flavours</div>
                  </div>
                </div>
                <div className="travel-food-grid">
                  <div className="travel-food-chip"><span>🍽</span>Pohe &amp; Jalebi</div>
                  <div className="travel-food-chip"><span>🥣</span>Dal Bafla</div>
                  <div className="travel-food-chip"><span>🫓</span>Kachori</div>
                  <div className="travel-food-chip"><span>🍬</span>Local Sweets</div>
                  <div className="travel-food-chip travel-food-chip-wide"><span>🛒</span>Markets: Freeganj · Tower Chowk · Namakheda</div>
                </div>
                <p className="guide-card-note">Explore the city&apos;s food lanes for an authentic local taste.</p>
              </article>

              <article className="travel-guide-card travel-stripe-amber">
                <div className="guide-card-head">
                  <div className="guide-icon-circle guide-icon-amber"><ShieldCheck size={20} /></div>
                  <div>
                    <div className="guide-card-title">Travel Tips</div>
                    <div className="guide-card-subtitle">Before you visit</div>
                  </div>
                </div>
                <div className="travel-tip-grid">
                  <div className="travel-tip-card"><span className="travel-tip-icon">🪪</span><span>Carry valid ID proof - required at temple entry</span></div>
                  <div className="travel-tip-card"><span className="travel-tip-icon">👘</span><span>Wear traditional clothes for all temple visits</span></div>
                  <div className="travel-tip-card"><span className="travel-tip-icon">👥</span><span>Expect crowds on weekends - arrive early</span></div>
                  <div className="travel-tip-card"><span className="travel-tip-icon">🎒</span><span>Travel light - keep valuables secured</span></div>
                  <div className="travel-tip-card"><span className="travel-tip-icon">📵</span><span>Switch to silent inside all temples</span></div>
                  <div className="travel-tip-card"><span className="travel-tip-icon">💧</span><span>Carry water - long queues at Bhasma Aarti</span></div>
                </div>
                <p className="guide-card-note">Small preparations make temple visits smoother and more peaceful.</p>
              </article>
            </div>

            <article className="travel-guide-card travel-itinerary-card travel-stripe-teal">
              <div className="guide-card-head">
                <div className="guide-icon-circle guide-icon-teal"><Clock size={20} /></div>
                <div>
                  <div className="guide-card-title">Suggested 1-Day Spiritual Itinerary</div>
                  <div className="guide-card-subtitle">A complete Ujjain experience in one day - starting midnight</div>
                </div>
              </div>
              <div className="travel-itinerary-grid">
                <div className="itinerary-step itinerary-step-teal">
                  <div className="itinerary-emoji">🌙</div>
                  <div className="itinerary-time">12:00 - 1:00 AM</div>
                  <div className="itinerary-title">Leave for Mahakal Temple</div>
                  <div className="itinerary-copy">Arrive early for the Bhasma Aarti queue</div>
                </div>
                <div className="itinerary-step itinerary-step-teal">
                  <div className="itinerary-emoji">🔥</div>
                  <div className="itinerary-time">3:00 - 5:00 AM</div>
                  <div className="itinerary-title">Bhasma Aarti</div>
                  <div className="itinerary-copy">Most sacred experience - book your slot in advance</div>
                </div>
                <div className="itinerary-step itinerary-step-soft">
                  <div className="itinerary-emoji">🍽</div>
                  <div className="itinerary-time">5:00 AM</div>
                  <div className="itinerary-title">Breakfast and Rest</div>
                  <div className="itinerary-copy">Pohe Jalebi at Ram Ghat food stalls</div>
                </div>
                <div className="itinerary-step itinerary-step-soft">
                  <div className="itinerary-emoji">🏛</div>
                  <div className="itinerary-time">Afternoon</div>
                  <div className="itinerary-title">Mangalnath and Mahakal Lok</div>
                  <div className="itinerary-copy">Grand corridor walk experience</div>
                </div>
                <div className="itinerary-step itinerary-step-soft">
                  <div className="itinerary-emoji">🌅</div>
                  <div className="itinerary-time">Evening</div>
                  <div className="itinerary-title">Ram Ghat Aarti</div>
                  <div className="itinerary-copy">River aarti and nearby temple visits</div>
                </div>
              </div>
              <p className="guide-card-note guide-card-note-center">A simple, complete Ujjain spiritual experience for first-time visitors.</p>
            </article>
          </div>
        </section>

        <section id="facilities" className="section-shell included-benefits-section" style={{ padding: '82px 12px 72px' }}>
          <div className="section-inner facilities-inner">
            <p className="section-label">Included Benefits</p>
            <h2 className="section-title">Everything Included For A Comfortable Stay</h2>
            <p className="section-subtitle">Thoughtful amenities for families, pilgrims, and guests visiting Mahakaleshwar Temple.</p>

            <div className="included-benefits-grid">
              {includedAmenities.map((item, index) => (
                <article
                  key={item.title}
                  className="priority-amenity-card animate-on-scroll"
                  data-delay={`${index * 100}`}
                >
                  <span className="priority-amenity-icon">{item.icon}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
              <button className="cta" style={{ background: '#fff', color: 'var(--deep)', border: '1px solid var(--line)' }} onClick={() => setShowAllAmenities((prev) => !prev)}>
                {showAllAmenities ? 'Hide Full Amenities List' : 'View All 20+ Amenities →'}
              </button>
            </div>

            {showAllAmenities && (
              <div style={{ marginTop: 18 }}>
                <div className="facility-grid">
                  {orderedFacilityGroups.map((group, groupIndex) => (
                    <div key={group.title} className="facility-group animate-on-scroll" data-delay={`${groupIndex * 60}`} style={{ animationDelay: `${groupIndex * 40}ms` }}>
                      <div className="facility-title-row">
                        <span className="facility-title-icon">{getFacilityHeadingIcon(group.title)}</span>
                        <h3 className="facility-title" style={{ margin: 0 }}>{group.title}</h3>
                      </div>
                      <ul className="facility-list">
                        {group.items.map((item) => (
                          <li key={`${group.title}-${item}`} className="facility-item">
                            <Check size={14} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </section>

        <section id="gallery" className="section-shell" style={{ padding: '56px 24px 44px', background: '#ffffff' }}>
          <div className="section-inner">
            <p className="section-label">Property Gallery</p>
            <h2 className="section-title">A Closer Look At JinAagam</h2>
            <p className="section-subtitle">A curated preview first. Tap Show More to reveal all homestay photos.</p>
            <div className="gallery-showcase-grid">
              {visibleGalleryShowcaseImages.map((item, idx) => (
                <button
                  key={`${item.src}-${idx}`}
                  className="gallery-showcase-item animate-on-scroll"
                  data-delay={`${idx * 70}`}
                  onClick={() => {
                    const galleryIdx = galleryImages.findIndex(g => g.src === item.src);
                    setActiveGalleryIndex(galleryIdx >= 0 ? galleryIdx : 0);
                    setShowGallery(true);
                  }}
                >
                  <img src={item.src} alt="JinAagam HomeStay photo" onError={(e) => { e.target.src = '/bedroom5.jpeg'; }} />
                  <span className="gallery-item-overlay" aria-hidden="true">
                    <span className="gallery-zoom-icon">🔍</span>
                  </span>
                </button>
              ))}
            </div>
            {hasMoreGalleryPhotos && (
              <div className="gallery-showcase-actions">
                <button
                  className="gallery-show-more-btn"
                  onClick={() => setShowAllGalleryPhotos((value) => !value)}
                >
                  {showAllGalleryPhotos ? 'Show Fewer Photos' : `Show More Photos (${remainingGalleryCount} more)`}
                </button>
              </div>
            )}
          </div>
        </section>

        <section id="house-rules" className="section-shell guest-policy-section" style={{ padding: '82px 18px 76px' }}>
          <div className="section-inner policy-inner">
            <p className="section-label">Guest Policy</p>
            <h2 className="section-title">Our House, Your Home</h2>
            <p className="section-subtitle">Warm, guest-friendly guidelines designed for peaceful and secure stays.</p>
            <div className="house-rules-intro">
              <span className="policy-intro-mark"><House size={18} /></span>
              <p><strong>Feel at home with clarity and care.</strong> These simple guidelines help every family enjoy a calm, comfortable stay.</p>
            </div>

            <div className="house-rules-grid">
              <article className="rules-category timing">
                <div className="rules-category-head">
                  <span className="rules-category-icon"><Clock size={20} /></span>
                  <div>
                    <h3>Timing and Access</h3>
                    <p>Clear arrival and departure guidance</p>
                  </div>
                </div>

                <div className="rule-items">
                  <div className="rule-benefit-card">
                    <span className="rule-benefit-icon"><Clock size={20} /></span>
                    <h4 className="rule-benefit-title">Check-in Time</h4>
                    <p className="rule-benefit-desc">Standard check-in starts at 11:00 AM. Flexible check-in may be available on unbooked dates; please call or message us in advance.</p>
                  </div>

                  <div className="rule-benefit-card">
                    <span className="rule-benefit-icon"><Calendar size={20} /></span>
                    <h4 className="rule-benefit-title">Check-out Time</h4>
                    <p className="rule-benefit-desc">Standard check-out is by 9:00 AM to help us prepare the home for incoming guests.</p>
                  </div>
                </div>
              </article>

              <article className="rules-category culture">
                <div className="rules-category-head">
                  <span className="rules-category-icon"><Sparkles size={20} /></span>
                  <div>
                    <h3>House Culture and Peace</h3>
                    <p>A calm, respectful home environment</p>
                  </div>
                </div>

                <div className="rule-items">
                  <div className="rule-benefit-card">
                    <span className="rule-benefit-icon"><Ban size={20} /></span>
                    <h4 className="rule-benefit-title">Smoke-Free Haven</h4>
                    <p className="rule-benefit-desc">Fresh indoor air for your health and peaceful stay.</p>
                  </div>

                  <div className="rule-benefit-card">
                    <span className="rule-benefit-icon"><Utensils size={20} /></span>
                    <h4 className="rule-benefit-title">Pure Vegetarian Home</h4>
                    <p className="rule-benefit-desc">Fresh, local, wholesome meals aligned with your spiritual journey.</p>
                  </div>

                  <div className="rule-benefit-card">
                    <span className="rule-benefit-icon"><Wind size={20} /></span>
                    <h4 className="rule-benefit-title">Peaceful Nights</h4>
                    <p className="rule-benefit-desc">Quiet hours after 10 PM help everyone enjoy restful sleep.</p>
                  </div>
                </div>
              </article>

              <article className="rules-category security">
                <div className="rules-category-head">
                  <span className="rules-category-icon"><ShieldCheck size={20} /></span>
                  <div>
                    <h3>Security and Care</h3>
                    <p>Thoughtful details for a smooth stay</p>
                  </div>
                </div>

                <div className="rule-items">
                  <div className="rule-benefit-card">
                    <span className="rule-benefit-icon"><ShieldCheck size={20} /></span>
                    <h4 className="rule-benefit-title">Safe and Secure</h4>
                    <p className="rule-benefit-desc">ID verification keeps everyone safe and secure.</p>
                  </div>

                  <div className="rule-benefit-card">
                    <span className="rule-benefit-icon"><Clock size={20} /></span>
                    <h4 className="rule-benefit-title">Head Start Welcome</h4>
                    <p className="rule-benefit-desc">Share your arrival time so we can prepare a special welcome.</p>
                  </div>

                  <div className="rule-benefit-card">
                    <span className="rule-benefit-icon"><House size={20} /></span>
                    <h4 className="rule-benefit-title">Premium Experience</h4>
                    <p className="rule-benefit-desc">Help us maintain the beauty of our home for every guest.</p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="legal-info" className="section-shell legal-info-section" style={{ padding: '82px 18px 76px' }}>
          <div className="section-inner policy-inner">
            <p className="section-label">Policy</p>
            <h2 className="section-title">Important and legal info</h2>
            <p className="section-subtitle">Key booking and compliance details for clarity before reservation.</p>
            <div className="legal-summary-bar" aria-label="Property essentials">
              <span><House size={16} /> 2 BHK ground floor</span>
              <span><Users size={16} /> 4 beds</span>
              <span><Droplets size={16} /> 3 bathrooms</span>
            </div>
            <div className="policy-grid">
              <div className="policy-card">
                <div className="policy-card-head">
                  <span className="policy-icon"><Info size={16} /></span>
                  <div>
                    <h3>Booking terms</h3>
                    <p>Simple confirmation, clear pricing</p>
                  </div>
                </div>
                <ul className="policy-list">
                  <li>Final confirmation is subject to date availability and host approval.</li>
                  <li>Pricing may vary for festivals, special dates, or extended stays.</li>
                </ul>
              </div>

              <div className="policy-card">
                <div className="policy-card-head">
                  <span className="policy-icon"><ShieldCheck size={16} /></span>
                  <div>
                    <h3>Safety and compliance</h3>
                    <p>Transparent stay rules and standards</p>
                  </div>
                </div>
                <ul className="policy-list">
                  <li>Cancellation and refund terms are shared clearly during booking confirmation.</li>
                  <li>Local regulations and safety standards apply throughout the stay.</li>
                </ul>
              </div>

              <div className="policy-card">
                <div className="policy-card-head">
                  <span className="policy-icon"><House size={16} /></span>
                  <div>
                    <h3>Guest responsibility</h3>
                    <p>Care for the home, comfort for everyone</p>
                  </div>
                </div>
                <p>Guests are expected to maintain cleanliness, follow host instructions, and respect shared spaces.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="location" className="section-shell" style={{ padding: '52px 24px 44px', background: '#ffffff' }}>
          <div className="section-inner">
            <p className="section-label">Location</p>
            <h2 className="section-title">Find Us Easily</h2>
            <p className="section-subtitle">Near Mahakal Temple, railway station, markets, and key spiritual landmarks.</p>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
              <a href={HOMESTAY_MAP_URL} target="_blank" rel="noreferrer" className="cta" style={{ background: '#fff', color: 'var(--deep)', border: '1px solid var(--line)', textDecoration: 'none' }}>
                Open in Google Maps
              </a>
            </div>
            <div className="map-shell">
              <iframe
                title="JinAagam HomeStay location"
                src={HOMESTAY_MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-info-card">
                <strong>JinAagam HomeStay Near Mahakal</strong>
                <span>{HOMESTAY_MAP_ADDRESS}</span>
              </div>
            </div>
          </div>
        </section>

        <section id="booking" className="section-shell booking" style={{ padding: '74px 24px', background: 'var(--bg)' }}>
          <div className="section-inner booking-wrap">
            <p className="section-eyebrow">Reservation</p>
            <h2 className="section-title">Reserve Your Peaceful Escape</h2>
            <p className="section-sub">Fill in your details. We confirm via Email &amp; WhatsApp within 1 hour.</p>

            <div className="confirm-row">
              <div className="confirm-pill pill-email">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 7 10-7" /></svg>
                Email confirmation
              </div>
              <div className="confirm-or">+</div>
              <div className="confirm-pill pill-wa">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                WhatsApp confirmation
              </div>
            </div>

            {(bookingFieldErrors.general || bookingError) && <p className="field-error-message" style={{ marginTop: 0 }}>{bookingFieldErrors.general || bookingError}</p>}

            {bookingSuccessData ? (
              <div className="success-screen booking-success-screen" style={{ display: 'grid' }}>
                <div className="success-icon">✓</div>
                <div className="success-title">Request Sent Successfully!</div>
                <div className="success-sub">
                  Thank you, <strong id="sName" style={{ color: 'var(--navy)' }}>{bookingSuccessData.guest_name}</strong>!<br />
                  We&apos;ve received your booking request and will confirm<br />
                  via <strong>Email &amp; WhatsApp</strong> within 1 hour.
                </div>
                <div className="success-detail">
                  <div className="sd-row"><span>Check-in</span><strong>{formatDisplayDate(bookingSuccessData.checkin)}</strong></div>
                  <div className="sd-row"><span>Check-out</span><strong>{formatDisplayDate(bookingSuccessData.checkout)}</strong></div>
                  <div className="sd-row"><span>Nights</span><strong>{bookingSuccessData.nights} night{bookingSuccessData.nights > 1 ? 's' : ''}</strong></div>
                  <div className="sd-row"><span>Adults</span><strong>{bookingSuccessData.adults}</strong></div>
                  <div className="sd-row"><span>Children</span><strong>{bookingSuccessData.children}</strong></div>
                  <div className="sd-row"><span>Total guests</span><strong>{(bookingSuccessData.guestCount || bookingSuccessData.guests)} guest{(bookingSuccessData.guestCount || bookingSuccessData.guests) > 1 ? 's' : ''}</strong></div>
                  <div className="sd-row"><span>Estimate</span><strong style={{ color: 'var(--teal)' }}>{bookingSuccessData.total}</strong></div>
                </div>
                <div className="success-actions booking-success-actions">
                  <button type="button" className="btn-wa booking-success-whatsapp" onClick={() => openBookingWhatsApp(bookingSuccessData)}>
                    Chat on WhatsApp
                  </button>
                  <button type="button" className="btn-secondary booking-success-reset" onClick={resetBookingRequest}>
                    New request
                  </button>
                </div>
              </div>
            ) : (
              <div className="card booking-card-modern" style={{ marginTop: 18 }}>
                <div className="card-header">
                  <div className="ch-left">
                    <div className="ch-icon">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9,22 9,12 15,12 15,22" /></svg>
                    </div>
                    <div>
                      <div className="ch-text">JinAagam HomeStay</div>
                      <div className="ch-sub">Ground floor 2 BHK · Near Mahakal Temple</div>
                    </div>
                  </div>
                  <div className="ch-badge">No payment required</div>
                </div>

                <div className="form-body" id="formBody">
                  <form onSubmit={handleBookingRequestSubmit} className="booking-form-grid">
                    <div className="form-row">
                      <div className={`booking-field ${bookingFieldErrors.name ? 'has-error' : ''}`} id="f-name">
                        <label htmlFor="name">Full name <span className="req">*</span></label>
                        <input id="name" type="text" placeholder="e.g. Rahul Sharma" value={bookingRequestData.name} onChange={(e) => handleBookingFieldChange('name', e.target.value)} className={`field ${bookingFieldErrors.name ? 'err' : ''}`} />
                        <div className="err-msg">{bookingFieldErrors.name || 'Please enter your full name'}</div>
                      </div>
                      <div className={`booking-field ${bookingFieldErrors.phone ? 'has-error' : ''}`} id="f-phone">
                        <label htmlFor="phone">WhatsApp number <span className="req">*</span></label>
                        <input id="phone" type="tel" placeholder="+91 98765 43210" value={bookingRequestData.phone} onChange={(e) => handleBookingFieldChange('phone', e.target.value)} className={`field ${bookingFieldErrors.phone ? 'err' : ''}`} />
                        <div className="err-msg">{bookingFieldErrors.phone || 'Enter valid 10-digit number'}</div>
                      </div>
                    </div>

                    <div className="form-row">
                      <div className={`booking-field ${bookingFieldErrors.email ? 'has-error' : ''}`} id="f-email">
                        <label htmlFor="email">Email address <span className="req">*</span></label>
                        <input id="email" type="email" placeholder="you@example.com" value={bookingRequestData.email} onChange={(e) => handleBookingFieldChange('email', e.target.value)} className={`field ${bookingFieldErrors.email ? 'err' : ''}`} />
                        <div className="err-msg">{bookingFieldErrors.email || 'Enter a valid email address'}</div>
                      </div>
                      <div className="form-row" style={{ gap: 14 }}>
                        <div className={`booking-field ${bookingFieldErrors.adults ? 'has-error' : ''}`} id="f-adults">
                          <label htmlFor="adults">Adults <span className="req">*</span></label>
                          <input id="adults" type="number" min="1" step="1" inputMode="numeric" pattern="[0-9]*" placeholder="1" value={bookingRequestData.adults} onChange={(e) => handleWholeNumberFieldChange('adults', e.target.value, 1)} onKeyDown={blockNonNumericInput} className={`field ${bookingFieldErrors.adults ? 'err' : ''}`} />
                          <div className="err-msg">{bookingFieldErrors.adults || 'Enter at least 1 adult'}</div>
                        </div>
                        <div className={`booking-field ${bookingFieldErrors.children ? 'has-error' : ''}`} id="f-children">
                          <label htmlFor="children">Children <span className="req">*</span></label>
                          <input id="children" type="number" min="0" step="1" inputMode="numeric" pattern="[0-9]*" placeholder="0" value={bookingRequestData.children} onChange={(e) => handleWholeNumberFieldChange('children', e.target.value, 0)} onKeyDown={blockNonNumericInput} className={`field ${bookingFieldErrors.children ? 'err' : ''}`} />
                          <div className="children-age-note">Children aged 4 years or less are counted.</div>
                          <div className="err-msg">{bookingFieldErrors.children || 'Enter 0 or more children'}</div>
                        </div>
                      </div>
                    </div>

                    <div className="divider">
                      <div className="divider-line" />
                      <div className="divider-text">Stay dates</div>
                      <div className="divider-line" />
                    </div>

                    <div className="form-row">
                      <div className={`booking-field ${bookingFieldErrors.checkInDate ? 'has-error' : ''}`} id="f-checkin">
                        <label htmlFor="checkin">Check-in <span className="req">*</span></label>
                        <input id="checkin" ref={checkInInputRef} type="date" value={checkInDate} min={new Date().toISOString().slice(0, 10)} onChange={(e) => handleManualCheckInChange(e.target.value)} className={`date-input ${bookingFieldErrors.checkInDate ? 'err' : ''}`} />
                        <div className="err-msg">{bookingFieldErrors.checkInDate || 'Select a check-in date'}</div>
                      </div>
                      <div className={`booking-field ${bookingFieldErrors.checkOutDate || bookingFieldErrors.dates ? 'has-error' : ''}`} id="f-checkout">
                        <label htmlFor="checkout">Check-out <span className="req">*</span></label>
                        <input id="checkout" type="date" value={checkOutDate} min={checkInDate || new Date().toISOString().slice(0, 10)} onChange={(e) => handleManualCheckOutChange(e.target.value)} className={`date-input ${bookingFieldErrors.checkOutDate || bookingFieldErrors.dates ? 'err' : ''}`} />
                        <div className="err-msg">{bookingFieldErrors.checkOutDate || bookingFieldErrors.dates || 'Must be after check-in'}</div>
                      </div>
                    </div>

                    {(checkInDate && checkOutDate) && (
                      <div className="stay-summary" id="stayBox">
                        <div className="rate-summary-head">
                          <div>
                            <span>Indicative rate</span>
                            <strong>INR {BOOKING_RATE_PER_PERSON.toLocaleString('en-IN')} / person / day</strong>
                          </div>
                          <span className="rate-summary-pill">Direct booking rates available</span>
                        </div>
                        <div className="ss-grid" id="ssGrid" style={{ display: 'grid' }}>
                          <div className="ss-item">
                            <div className="ss-item-label">Check-in</div>
                            <div className="ss-item-val">{formatDisplayDate(checkInDate)}</div>
                          </div>
                          <div className="ss-item">
                            <div className="ss-item-label">Check-out</div>
                            <div className="ss-item-val">{formatDisplayDate(checkOutDate)}</div>
                          </div>
                          <div className="ss-item">
                            <div className="ss-item-label">Duration</div>
                            <div className="ss-item-val">{bookingNights > 0 ? `${bookingNights} night${bookingNights > 1 ? 's' : ''}` : '—'}</div>
                          </div>
                          <div className="ss-item">
                            <div className="ss-item-label">Adults</div>
                            <div className="ss-item-val">{bookingRequestData.adults || '—'}</div>
                          </div>
                          <div className="ss-item">
                            <div className="ss-item-label">Children</div>
                            <div className="ss-item-val">{bookingRequestData.children || '—'}</div>
                          </div>
                          <div className="ss-item ss-total">
                            <div className="ss-item-label">Total guests</div>
                            <div className="ss-item-val">{getBookingGuestCount() > 0 ? `${getBookingGuestCount()} guest${getBookingGuestCount() > 1 ? 's' : ''}` : '—'}</div>
                          </div>
                          <div className="ss-item ss-total">
                            <div className="ss-item-label">Estimated total</div>
                            <div className="ss-item-val">{bookingNights > 0 ? formatBookingCurrency(getBookingTotal()) : '—'}</div>
                          </div>
                        </div>
                        <p className="rate-disclaimer">Rates shown are indicative. Contact us for direct booking rate.</p>
                      </div>
                    )}

                    <div className="divider">
                      <div className="divider-line" />
                      <div className="divider-text">You&apos;ll receive via</div>
                      <div className="divider-line" />
                    </div>

                    <div className="notify-row">
                      <div className="notify-chip active-email">
                        <svg className="nc-dot dot-email" width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="4" fill="currentColor" /></svg>
                        Email confirmation to your inbox
                      </div>
                      <div className="notify-chip active-wa">
                        <svg className="nc-dot dot-wa" width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="4" fill="currentColor" /></svg>
                        WhatsApp message to your number
                      </div>
                    </div>

                    <div className="field form-row one" style={{ marginBottom: 20 }}>
                      <div className={`booking-field ${bookingFieldErrors.message ? 'has-error' : ''}`}>
                        <label htmlFor="msg">Message to host <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>(optional)</span></label>
                        <textarea id="msg" rows="3" placeholder="Any special requests, arrival time, dietary needs..." value={bookingRequestData.message} onChange={(e) => handleBookingFieldChange('message', e.target.value)} className={`field ${bookingFieldErrors.message ? 'err' : ''}`} />
                        <div className="err-msg">{bookingFieldErrors.message || ''}</div>
                      </div>
                    </div>

                    <button className="submit-btn booking-submit-btn" type="submit" disabled={bookingSubmitting} id="submitBtn">
                      {bookingSubmitting ? 'Sending Request...' : 'Send Booking Request'}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                    </button>

                    <div className="form-footer">
                      <span><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg> No payment now</span>
                      <span>·</span>
                      <span><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 7l10 7 10-7" /></svg> Opens WhatsApp request instantly</span>
                      <span>·</span>
                      <span><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg> 100% secure</span>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </section>

        <section id="reviews" className="section-shell" style={{ padding: '34px 24px 44px', background: 'linear-gradient(180deg, #fbf8f1 0%, #f4eee4 100%)' }}>
          <div className="section-inner policy-inner">
            <p className="section-label">Guest Experiences</p>
            <h2 className="section-title">Loved By Travelers and Pilgrims</h2>
            <p className="section-subtitle">Real reviews from travelers who stayed with us.</p>

            <div className="review-grid" ref={reviewCarouselRef}>
              {displayedTestimonials.map((review, index) => (
                <article className="review-card animate-on-scroll" data-delay={`${index * 100}`} key={`${review.name}-${index}`}>
                  <div className="review-top">
                    <img src={`https://i.pravatar.cc/80?img=${index + 12}`} alt={review.name} className="review-avatar" />
                    <div>
                      <p className="review-name">{review.name}</p>
                      <p className="review-meta">From {review.location || 'India'}</p>
                      <p className="review-meta">
                        <span>{'★'.repeat(Math.max(1, Math.min(5, Number(review.rating) || 5)))}</span>
                      </p>
                    </div>
                  </div>
                  <p className="review-copy">{review.quote}</p>
                  <p className="review-stay-date">{review.stayDate || 'Stayed recently'}</p>
                </article>
              ))}
            </div>
            <div className="review-dots" aria-hidden="true">
              {displayedTestimonials.map((_, index) => (
                <span key={`dot-${index}`} className="review-dot" />
              ))}
            </div>
            <div style={{ marginTop: 14, display: 'flex', justifyContent: 'center' }}>
              <button className="cta" style={{ background: '#fff', color: 'var(--deep)', border: '1px solid var(--line)' }} onClick={() => setShowFeedbackForm(true)}>
                Write Your Review
              </button>
            </div>
          </div>
        </section>

        <section id="faq" className="section-shell" style={{ padding: '52px 24px 44px', background: 'linear-gradient(180deg, #fbf8f1 0%, #f4eee4 100%)' }}>
          <div className="section-inner">
            <p className="section-label">Quick Answers</p>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Instant confirmation via WhatsApp and clear answers for common booking questions.</p>
            <div className="faq-list">
              {FAQS.map((item, index) => (
                <details key={item.q} className="faq-item animate-on-scroll" data-delay={`${index * 70}`}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell" style={{ padding: '72px 24px 62px', background: '#f7f1e8', borderTop: '1px solid #e4d8c7' }}>
          <div className="section-inner" style={{ width: 'min(1080px, 100%)', margin: '0 auto', textAlign: 'center' }}>
            <p className="section-label">Get In Touch</p>
            <h2 className="section-title">Have Questions? We are Here to Help!</h2>
            <p className="section-subtitle">Choose your preferred way to reach us. We reply within 1 hour.</p>
            <div className="contact-method-grid">
              <article className="contact-method-card email"><Mail size={50} /><h3>Email Us</h3><p><a href={`mailto:${OWNER_EMAIL}`}>{OWNER_EMAIL}</a></p><span>Usually within 2 hours</span></article>
              <article className="contact-method-card whatsapp featured"><MessageSquare size={50} /><h3>Chat on WhatsApp</h3><p><a href={`https://wa.me/${String(currentHome?.owner?.phone || OWNER_PHONE).replace(/\D/g, '')}`} target="_blank" rel="noreferrer">{currentHome?.owner?.phone || OWNER_PHONE}</a></p><span>Usually within 30 minutes</span><button className="cta" style={{ background: '#173d34', color: '#fff', marginTop: 8 }} onClick={() => openContactWhatsApp()}>Open WhatsApp</button></article>
              <article className="contact-method-card call"><Phone size={50} /><h3>Call Us Directly</h3><p><a href={`tel:${(currentHome?.owner?.phone || OWNER_PHONE).replace(/\s/g, '')}`}>{currentHome?.owner?.phone || OWNER_PHONE}</a></p><span>Available 8 AM - 10 PM</span></article>
            </div>
            <p style={{ margin: '16px 0 0', color: '#4f6778', fontWeight: 700 }}>
              📍 Location: Ujjain, Madhya Pradesh, India. Near Mahakal Temple, close to Ujjain Railway Station.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
              <button className="cta" style={{ background: '#173d34', color: '#fff' }} onClick={() => openContactWhatsApp()}>
                WhatsApp Us
              </button>
              <button className="cta" style={{ background: '#fffdf8', border: '1px solid #a66f2f', color: '#173d34' }} onClick={() => scrollToSection('booking')}>
                Go To Booking
              </button>
            </div>
            <p style={{ margin: '14px 0 0', color: '#3a6440', fontWeight: 700, lineHeight: 1.6 }}>
              ✔ Your information is completely safe<br />
              ✔ We respect your privacy<br />
              ✔ No spam or promotional calls
            </p>
          </div>
        </section>

        <footer className="site-footer">
          <div className="site-footer-inner">
            <p>JinAagam HomeStay, Ujjain</p>
            <div className="footer-links">
              <a href={`mailto:${OWNER_EMAIL}`}>Email</a>
              <a href="https://wa.me/918770367118" target="_blank" rel="noreferrer">WhatsApp</a>
              <a href="tel:+918770367118">Call</a>
            </div>
          </div>
        </footer>
      </main>

      {showWhatsappFab && (
        <a
          href="https://wa.me/918770367118?text=Hi%2C%20I%20want%20to%20book%20JinAagam%20HomeStay."
          target="_blank"
          rel="noreferrer"
          className="whatsapp-fab"
          aria-label="Chat with us on WhatsApp"
        >
          <span className="fab-tooltip">Chat with us</span>
          <MessageSquare size={26} />
        </a>
      )}

      {showBackToTop && (
        <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          ↑
        </button>
      )}

      {isBookingOpen && (
        <div className="booking-layer" onClick={() => setIsBookingOpen(false)}>
          <section className="booking-panel" onClick={(event) => event.stopPropagation()}>
            <div className="booking-topbar">
              <div>
                <h3 className="booking-title">Book Your Stay</h3>
                <p className="booking-subtitle">Choose your dates and send a booking request directly to the owner.</p>
              </div>
              <button className="cta" style={{ padding: '8px 10px', background: '#f4eee4', color: '#163c31' }} onClick={() => setIsBookingOpen(false)}>
                <X size={16} />
              </button>
            </div>

            <div className="booking-layout">
              <div className="booking-card">
                <p style={{ margin: 0, color: '#2d5570', fontWeight: 800, fontSize: 26 }}>INR {currentHome.price} <span style={{ color: 'var(--muted)', fontWeight: 500, fontSize: 15 }}>/ night</span></p>
                <div style={{ marginTop: 8, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <span className="chip"><Users size={14} /> Up to {currentHome.maxGuests} guests</span>
                  <span className="chip"><Calendar size={14} /> Book available dates only</span>
                </div>

                <div className="date-row">
                  <div className="date-field">
                    <label className="date-label">Check-in</label>
                    <input ref={checkInInputRef} type="date" className="date-input" value={checkInDate} min={new Date().toISOString().slice(0, 10)} onChange={(e) => handleManualCheckInChange(e.target.value)} />
                  </div>
                  <div className="date-field">
                    <label className="date-label">Check-out</label>
                    <input type="date" className="date-input" value={checkOutDate} min={checkInDate || new Date().toISOString().slice(0, 10)} onChange={(e) => handleManualCheckOutChange(e.target.value)} />
                  </div>
                </div>

                {bookingError && <p style={{ margin: '8px 0 0', color: '#b42318', fontWeight: 700, fontSize: 13 }}>{bookingError}</p>}

                <div className="stay-summary">
                  <div className="summary-box">
                    <p className="summary-label">Check-in</p>
                    <p className="summary-value">{formatDisplayDate(checkInDate)}</p>
                  </div>
                  <div className="summary-box">
                    <p className="summary-label">Check-out</p>
                    <p className="summary-value">{formatDisplayDate(checkOutDate)}</p>
                  </div>
                  <div className="summary-box">
                    <p className="summary-label">Nights</p>
                    <p className="summary-value">{bookingNights > 0 ? `${bookingNights} night${bookingNights > 1 ? 's' : ''}` : 'Select dates'}</p>
                  </div>
                </div>
              </div>

              <div className="booking-card">
                <p style={{ margin: '2px 0 8px', fontWeight: 700 }}>Date Planner (admin controlled)</p>
                <div className="planner-scroll">
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {bookingCalendarDates.map((date) => {
                      const selected = date === checkInDate || date === checkOutDate;
                      const inRange = !selected && isDateWithinSelectedRange(date);
                      const isAvailable = isDateBookable(date);
                      const cls = ['day-chip', selected ? 'selected' : '', inRange ? 'in-range' : ''].join(' ').trim();
                      return (
                        <button
                          key={date}
                          className={cls}
                          disabled={!isAvailable}
                          onClick={() => handleBookingDateClick(date)}
                          style={isAvailable ? undefined : { opacity: 0.45, cursor: 'not-allowed', background: '#f2f2f2', color: '#9aa4ab' }}
                        >
                          {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                  <span className="chip" style={{ background: '#fbf8f1' }}>Check-in / Check-out</span>
                  <span className="chip" style={{ background: '#eef7f2', borderColor: '#a8d4c4', color: '#0c2219' }}>Selected Range</span>
                  <span className="chip" style={{ background: '#f2f2f2', borderColor: '#d8dfe5', color: '#74818a' }}>Unavailable</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button className="cta" style={{ background: '#fff', color: 'var(--deep)', border: '1px solid var(--line)' }} onClick={() => { setShowQueryForm(true); setIsBookingOpen(false); }}>
                Ask Question
              </button>
              <button className="cta" style={{ background: '#fff', color: 'var(--deep)', border: '1px solid var(--line)' }} onClick={() => { setShowFeedbackForm(true); setIsBookingOpen(false); }}>
                Leave Feedback
              </button>
            </div>

            <form onSubmit={handleBookingRequestSubmit} style={{ marginTop: 18, display: 'grid', gap: 10 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input className="field" placeholder="Your name" required value={bookingRequestData.name} onChange={(e) => setBookingRequestData({ ...bookingRequestData, name: e.target.value })} />
                <input className="field" type="email" placeholder="Your email" required value={bookingRequestData.email} onChange={(e) => setBookingRequestData({ ...bookingRequestData, email: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input className="field" placeholder="Phone number" required value={bookingRequestData.phone} onChange={(e) => setBookingRequestData({ ...bookingRequestData, phone: e.target.value })} />
                <input className="field" type="number" min="1" max={currentHome.maxGuests} placeholder="Guests" required value={bookingRequestData.guests} onChange={(e) => setBookingRequestData({ ...bookingRequestData, guests: e.target.value })} />
              </div>
              <textarea className="field" rows="2" placeholder="Message to owner" value={bookingRequestData.message} onChange={(e) => setBookingRequestData({ ...bookingRequestData, message: e.target.value })} />
              <button
                className={`cta booking-submit-btn ${bookingSubmitting ? 'is-loading' : ''} ${bookingJustSubmitted ? 'is-success' : ''}`}
                type="submit"
                disabled={bookingSubmitting}
                style={{ background: 'linear-gradient(145deg,#173d34,#1f6a56)', color: '#fff', padding: '10px 16px', fontSize: 14, borderRadius: 10, width: 'fit-content', minWidth: 180, justifySelf: 'start' }}
              >
                {bookingSubmitting ? 'Sending Request...' : 'Send Booking Request'}
              </button>
              <button
                className="cta"
                type="button"
                style={{ background: '#fbf2e5', color: '#173d34', border: '1px solid #ead9bf', padding: '10px 14px', fontSize: 13, borderRadius: 10, width: 'fit-content' }}
                onClick={() => openBookingWhatsApp()}
              >
                Quick WhatsApp Inquiry
              </button>
              {availabilityLoading && <p style={{ margin: 0, color: '#4f6a7b', fontSize: 12 }}>Refreshing latest availability...</p>}
              <p className="booking-trustline">No payment required now. We&apos;ll contact you shortly via free WhatsApp and email update.</p>
              <div className="booking-checklist">
                <span>✔ No payment required</span>
                <span>✔ Quick confirmation via free WhatsApp</span>
              </div>
            </form>
          </section>
        </div>
      )}

      {adminEnabled && showAdminPanel && (
        <section className="admin-page-layer">
          <div className="admin-page-inner">
            <header className="admin-toolbar">
              <div className="admin-toolbar-head">
                <div>
                  <h3 style={{ margin: 0 }}>Admin Dashboard</h3>
                  <p style={{ margin: '2px 0 0', color: 'var(--muted)', fontSize: 13 }}>Full-page control center for availability and booking requests.</p>
                </div>
                <button className="cta" style={{ padding: '8px 10px', background: '#f4eee4', color: '#163c31' }} onClick={() => setShowAdminPanel(false)}>
                  <X size={16} />
                </button>
              </div>

              <div className="admin-toolbar-grid">
                <input
                  className="field"
                  type="password"
                  placeholder="Admin password"
                  value={adminPassword}
                  onChange={(e) => {
                    setAdminPassword(e.target.value);
                    setAdminVerified(false);
                    setAdminBookings([]);
                    setAdminReviews([]);
                    setAdminStatusMessage('Verify admin password to enable controls.');
                    setAdminStatusTone('neutral');
                  }}
                />
                <button className="cta" style={{ background: '#fff', border: '1px solid var(--line)' }} onClick={() => fetchAdminDashboard()}>
                  Verify & Load
                </button>
                <button className="cta" style={{ background: 'var(--deep)', color: '#fff' }} onClick={() => setShowAdminPanel(false)}>
                  Done
                </button>
              </div>

              <p style={{
                margin: '0 0 2px',
                color: adminStatusTone === 'success'
                  ? '#1f6a39'
                  : adminStatusTone === 'error'
                    ? '#8a2f2f'
                    : adminStatusTone === 'warning'
                      ? '#8a5f1f'
                      : '#7b8791',
                fontSize: 12,
                fontWeight: 700,
              }}>
                {adminStatusMessage}
              </p>

              <div style={{ display: 'grid', gap: 8 }}>
                <label style={{ fontSize: 12, fontWeight: 800, color: '#406075' }}>Owner WhatsApp Template</label>
                <textarea
                  className="field"
                  rows="3"
                  value={ownerWhatsAppTemplate}
                  onChange={(e) => setOwnerWhatsAppTemplate(e.target.value)}
                  placeholder="Use placeholders: {name}, {phone}, {email}, {checkInDate}, {checkOutDate}, {guestCount}, {message}, {homestayName}"
                />
                <label style={{ fontSize: 12, fontWeight: 800, color: '#406075' }}>User Confirmation Template</label>
                <textarea
                  className="field"
                  rows="2"
                  value={userWhatsAppTemplate}
                  onChange={(e) => setUserWhatsAppTemplate(e.target.value)}
                  placeholder="Use placeholders: {name}, {checkInDate}, {checkOutDate}, {guestCount}, {homestayName}"
                />
              </div>
            </header>

            {!adminVerified && (
              <div style={{ border: '1px dashed #cfdde7', borderRadius: 12, padding: 14, background: '#fbf8f1', color: '#4a7060', fontWeight: 700, fontSize: 13 }}>
                Admin controls are locked. Enter password and click Verify & Load.
              </div>
            )}

            <div className="admin-content-grid" style={{ opacity: adminVerified ? 1 : 0.82, pointerEvents: adminVerified ? 'auto' : 'none' }}>
              <section className="admin-card">
                <div className="admin-availability-shell" style={{ border: 'none', padding: 0, background: 'transparent' }}>
                  <div className="admin-availability-head">
                    <h4 style={{ margin: 0 }}>Availability</h4>
                    <div className="admin-legend">
                      <span className="admin-legend-chip"><span className="admin-dot" style={{ background: '#1f6a39' }} /> Available</span>
                      <span className="admin-legend-chip"><span className="admin-dot" style={{ background: '#8a3f2f' }} /> Unavailable</span>
                    </div>
                  </div>
                  <div className="admin-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                    {bookingCalendarDates.map((date) => {
                      const available = isDateBookable(date);
                      const formatted = new Date(date).toLocaleDateString('en-GB', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        weekday: 'short',
                      });

                      return (
                        <div key={`admin-av-${date}`} className="admin-day-card">
                          <div className="admin-day-top">
                            <span className="admin-day-date">{formatted}</span>
                            <span className={`admin-state-pill ${available ? 'available' : 'unavailable'}`}>
                              {available ? 'Available' : 'Unavailable'}
                            </span>
                          </div>
                          <div className="admin-day-actions">
                            <button
                              className="admin-action-btn available"
                              disabled={adminBusy || !adminVerified || available}
                              onClick={() => toggleAvailability(date, true)}
                            >
                              Mark Available
                            </button>
                            <button
                              className="admin-action-btn unavailable"
                              disabled={adminBusy || !adminVerified || !available}
                              onClick={() => toggleAvailability(date, false)}
                            >
                              Mark Unavailable
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </section>

              <section className="admin-card">
                <h4 style={{ margin: '0 0 10px' }}>Booking Requests</h4>
                {adminBookings.length === 0 ? (
                  <p style={{ margin: 0, color: 'var(--muted)' }}>No booking requests yet.</p>
                ) : (
                  <div className="admin-bookings-list">
                    {adminBookings.map((booking) => (
                      <article key={booking._id} className="admin-booking-item">
                        <p style={{ margin: 0, fontWeight: 800 }}>{booking.name} • {booking.phone}</p>
                        <p style={{ margin: '4px 0', color: 'var(--muted)', fontSize: 13 }}>
                          {booking.checkInDate} to {booking.checkOutDate} • {booking.guestCount} guests
                        </p>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                          <span className="chip" style={{ padding: '6px 10px' }}>Status: {booking.status || 'pending'}</span>
                          <span className="chip" style={{ padding: '6px 10px', background: booking.notifiedOwner ? '#e8f8ee' : '#fff4ef', borderColor: booking.notifiedOwner ? '#cae7d5' : '#efd4cb', color: booking.notifiedOwner ? '#1f6a39' : '#8a3f2f' }}>
                            Owner Email: {booking.notifiedOwner ? 'Sent' : 'Failed'}
                          </span>
                          <span className="chip" style={{ padding: '6px 10px', background: booking.guestNotified ? '#e8f8ee' : '#fff4ef', borderColor: booking.guestNotified ? '#cae7d5' : '#efd4cb', color: booking.guestNotified ? '#1f6a39' : '#8a3f2f' }}>
                            Guest Email: {booking.guestNotified ? 'Sent' : 'Failed'}
                          </span>
                          <button className="cta" disabled={!adminVerified || adminBusy} style={{ background: '#e8f8ee', color: '#1f6a39', border: '1px solid #cae7d5', padding: '7px 10px', opacity: (!adminVerified || adminBusy) ? 0.6 : 1 }} onClick={() => updateBookingStatus(booking._id, 'confirmed')}>
                            Confirm
                          </button>
                          <button className="cta" disabled={!adminVerified || adminBusy} style={{ background: '#fdeee9', color: '#8a3f2f', border: '1px solid #edd4cb', padding: '7px 10px', opacity: (!adminVerified || adminBusy) ? 0.6 : 1 }} onClick={() => updateBookingStatus(booking._id, 'rejected')}>
                            Reject
                          </button>
                          <button className="cta" disabled={!adminVerified || adminBusy} style={{ background: '#f4eee4', color: '#1d6650', border: '1px solid #cde0ec', padding: '7px 10px', opacity: (!adminVerified || adminBusy) ? 0.6 : 1 }} onClick={() => resendBookingNotifications(booking._id)}>
                            Resend Notifications
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>

              <section className="admin-card">
                <h4 style={{ margin: '0 0 10px' }}>Review Management</h4>
                {adminReviews.length === 0 ? (
                  <p style={{ margin: 0, color: 'var(--muted)' }}>No reviews available.</p>
                ) : (
                  <div className="admin-bookings-list">
                    {adminReviews.map((review) => (
                      <article key={review._id} className="admin-booking-item">
                        <p style={{ margin: 0, fontWeight: 800 }}>
                          {review.name || 'Guest'} • {Number(review.rating) || 5} ★
                        </p>
                        <p style={{ margin: '4px 0', color: 'var(--muted)', fontSize: 13 }}>
                          {review.email || 'No email'}
                        </p>
                        <p style={{ margin: '4px 0 8px', color: '#3f5563', fontSize: 13 }}>
                          {review.feedback || 'No review text'}
                        </p>
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                          <button
                            className="cta"
                            disabled={!adminVerified || adminBusy}
                            style={{ background: '#fdeee9', color: '#8a3f2f', border: '1px solid #edd4cb', padding: '7px 10px', opacity: (!adminVerified || adminBusy) ? 0.6 : 1 }}
                            onClick={() => deleteFeedbackReview(review._id)}
                          >
                            Delete Review
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        </section>
      )}

      {showQueryForm && (
        <div className="modal-layer">
          <div className="modal-card">
            <h3 style={{ marginTop: 0 }}>Ask About This Property</h3>
            <form onSubmit={handleQuerySubmit} style={{ display: 'grid', gap: 10 }}>
              <input className="field" placeholder="Your name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
              <input className="field" type="email" placeholder="Your email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
              <textarea className="field" rows="4" placeholder="Write your query" required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} />
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="cta" style={{ background: '#fff', border: '1px solid var(--line)' }} onClick={() => setShowQueryForm(false)}>Cancel</button>
                <button type="submit" className="cta" style={{ background: 'var(--deep)', color: '#fff' }}>Send Query</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showFeedbackForm && (
        <div className="modal-layer">
          <div className="modal-card">
            <h3 style={{ marginTop: 0 }}>Share Your Stay Experience</h3>
            <form onSubmit={handleFeedbackSubmit} style={{ display: 'grid', gap: 10 }}>
              <input className="field" placeholder="Your name" required value={feedbackData.name} onChange={(e) => setFeedbackData({ ...feedbackData, name: e.target.value })} />
              <input className="field" type="email" placeholder="Your email" required value={feedbackData.email} onChange={(e) => setFeedbackData({ ...feedbackData, email: e.target.value })} />
              <select className="field" value={feedbackData.rating} onChange={(e) => setFeedbackData({ ...feedbackData, rating: Number(e.target.value) })}>
                {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} Stars</option>)}
              </select>
              <textarea className="field" rows="4" placeholder="Write your feedback" required value={feedbackData.feedback} onChange={(e) => setFeedbackData({ ...feedbackData, feedback: e.target.value })} />
              <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                <button type="button" className="cta" style={{ background: '#fff', border: '1px solid var(--line)' }} onClick={() => setShowFeedbackForm(false)}>Cancel</button>
                <button type="submit" className="cta" style={{ background: 'var(--deep)', color: '#fff' }}>
                  <Mail size={14} style={{ marginRight: 6, verticalAlign: 'middle' }} /> Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showLogoPreview && (
        <div className="modal-layer" onClick={() => setShowLogoPreview(false)}>
          <div className="logo-preview-card" onClick={(event) => event.stopPropagation()}>
            <img src={LOGO_SRC} alt="JinAagam HomeStay Logo" />
          </div>
        </div>
      )}

      {showGallery && (
        <div className="lightbox-layer" onClick={() => setShowGallery(false)}>
          <button
            className="lightbox-close"
            onClick={() => setShowGallery(false)}
            aria-label="Close lightbox"
          >
            <X size={18} />
          </button>

          <button
            className="lightbox-nav prev"
            onClick={(event) => {
              event.stopPropagation();
              setActiveGalleryIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
            }}
            aria-label="Previous image"
          >
            ‹
          </button>

          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <img src={selectedGalleryImage?.src} alt="Selected gallery preview" onError={(e) => { e.target.src = '/bedroom5.jpeg'; }} />
          </div>

          <button
            className="lightbox-nav next"
            onClick={(event) => {
              event.stopPropagation();
              setActiveGalleryIndex((prev) => (prev + 1) % galleryImages.length);
            }}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}

      {submitSuccess && <div className="toast">{toastMessage || 'Success! Your response was submitted.'}</div>}
    </div>
  );
}
