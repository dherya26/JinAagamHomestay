import React, { useState, useEffect } from 'react';
import { Star, MapPin, Wifi, Utensils, Droplets, Wind, Users, Home, ArrowRight, Check, AlertCircle, ChevronLeft, Sparkles } from 'lucide-react';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/* ─── Design tokens ─────────────────────────────────────────────────────────
   3-color premium palette: Navy · Gold · Cream
   ─────────────────────────────────────────────────────────────────────────── */
const C = {
  navyDeep:   '#08142a',
  navy:       '#0d1f3c',
  navyMid:    '#1a3a6b',
  gold:       '#c49a3c',
  goldLight:  '#e2bf7a',
  goldFaint:  '#fef8ec',
  goldBorder: '#ede0b8',
  cream:      '#fdfbf7',
  surface:    '#ffffff',
  border:     '#ede8de',
  muted:      '#6b7280',
  mutedLight: '#9ca3af',
};

const gradientBtn  = `linear-gradient(135deg, ${C.navy} 0%, ${C.navyMid} 100%)`;
const gradientHero = `linear-gradient(160deg, ${C.navyDeep} 0%, ${C.navyMid} 100%)`;
const gradientGold = `linear-gradient(135deg, ${C.gold} 0%, ${C.goldLight} 100%)`;

export default function ProfessionalHomestay() {
  const [activeTab, setActiveTab]           = useState('homes');
  const [selectedHome, setSelectedHome]     = useState(null);
  const [showQueryForm, setShowQueryForm]   = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [formData, setFormData]             = useState({ name: '', email: '', message: '' });
  const [feedbackData, setFeedbackData]     = useState({ name: '', email: '', rating: 5, feedback: '' });
  const [submittedItems, setSubmittedItems] = useState([]);
  const [selectedDate, setSelectedDate]     = useState('');
  const [homes, setHomes]                   = useState([]);
  const [loading, setLoading]               = useState(true);
  const [error, setError]                   = useState(null);
  const [hoveredCard, setHoveredCard]       = useState(null);
  const [submitSuccess, setSubmitSuccess]   = useState(false);

  useEffect(() => {
    fetchHomestays();
    fetchFeedback();
  }, []);

  const fetchHomestays = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/homestays`);
      if (!res.ok) throw new Error();
      setHomes(await res.json());
      setError(null);
    } catch {
      setError('Failed to load properties. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchFeedback = async () => {
    try {
      const res = await fetch(`${API_URL}/feedback`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setSubmittedItems(data.map(item => ({ ...item, type: 'feedback' })));
    } catch { /* silent */ }
  };

  const handleQuerySubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, homestayId: selectedHome?._id || null }),
      });
      if (!res.ok) throw new Error();
      setFormData({ name: '', email: '', message: '' });
      setShowQueryForm(false);
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch { /* silent */ }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...feedbackData, rating: parseInt(feedbackData.rating), homestayId: selectedHome?._id || null }),
      });
      if (!res.ok) throw new Error();
      setFeedbackData({ name: '', email: '', rating: 5, feedback: '' });
      setShowFeedbackForm(false);
      setSubmitSuccess(true);
      setTimeout(() => setSubmitSuccess(false), 3000);
    } catch { /* silent */ }
  };

  const facilityIcons = {
    WiFi: <Wifi size={15} />, Kitchen: <Utensils size={15} />, 'Hot Water': <Droplets size={15} />,
    AC: <Wind size={15} />, 'Beach Access': <MapPin size={15} />, Laundry: <Wind size={15} />,
    Security: <Users size={15} />, Pool: <Droplets size={15} />, Spa: <Sparkles size={15} />,
  };

  /* ─── Global styles ──────────────────────────────────────────────────────── */
  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body { background: ${C.cream}; }

    h1, h2, h3, h4, h5, h6 {
      font-family: 'Playfair Display', Georgia, serif;
    }

    /* ── Keyframes ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes slideLeft {
      from { opacity: 0; transform: translateX(-24px); }
      to   { opacity: 1; transform: translateX(0); }
    }
    @keyframes scaleReveal {
      from { opacity: 0; transform: scale(0.96); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes floatGently {
      0%, 100% { transform: translateY(0); }
      50%      { transform: translateY(-12px); }
    }
    @keyframes shimmer {
      0%   { background-position: -600px 0; }
      100% { background-position: 600px 0; }
    }
    @keyframes spinDual {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes slideUpFade {
      0%   { opacity: 1; transform: translateY(0); }
      80%  { opacity: 1; transform: translateY(0); }
      100% { opacity: 0; transform: translateY(12px); }
    }
    @keyframes goldPulse {
      0%, 100% { box-shadow: 0 0 0 0 rgba(196, 154, 60, 0.4); }
      50%       { box-shadow: 0 0 0 8px rgba(196, 154, 60, 0); }
    }
    @keyframes underlineGrow {
      from { width: 0; }
      to   { width: 100%; }
    }
    @keyframes heroPattern {
      0%   { transform: translateX(0) translateY(0) rotate(0deg); }
      100% { transform: translateX(60px) translateY(40px) rotate(360deg); }
    }

    /* ── Utilities ── */
    .fade-up   { animation: fadeUp 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
    .fade-in   { animation: fadeIn 0.5s ease both; }
    .slide-left { animation: slideLeft 0.6s cubic-bezier(0.22, 1, 0.36, 1) both; }
    .scale-rev  { animation: scaleReveal 0.4s cubic-bezier(0.22, 1, 0.36, 1) both; }
    .float      { animation: floatGently 4s ease-in-out infinite; }

    /* ── Card ── */
    .prop-card {
      background: ${C.surface};
      border: 1px solid ${C.border};
      border-radius: 16px;
      overflow: hidden;
      cursor: pointer;
      transition: transform 0.4s cubic-bezier(0.22,1,0.36,1),
                  box-shadow 0.4s cubic-bezier(0.22,1,0.36,1),
                  border-color 0.3s ease;
      will-change: transform;
    }
    .prop-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 24px 48px rgba(8, 20, 42, 0.12), 0 8px 16px rgba(8, 20, 42, 0.06);
      border-color: ${C.goldBorder};
    }

    /* ── Gold shimmer on card image hover ── */
    .card-img-wrap {
      position: relative;
      overflow: hidden;
    }
    .card-img-wrap::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(105deg, transparent 40%, rgba(196,154,60,0.18) 50%, transparent 60%);
      background-size: 200% 100%;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .prop-card:hover .card-img-wrap::after {
      opacity: 1;
      animation: shimmer 0.8s ease;
    }

    /* ── Nav underline ── */
    .nav-link {
      position: relative;
      cursor: pointer;
      transition: color 0.25s ease;
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.3px;
      font-family: 'Inter', sans-serif;
      background: none;
      border: none;
      padding: 0;
    }
    .nav-link::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -6px;
      height: 2px;
      width: 0;
      background: ${gradientGold};
      border-radius: 2px;
      transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .nav-link.active::after { width: 100%; }

    /* ── Inputs ── */
    .field {
      width: 100%;
      padding: 12px 16px;
      border: 1.5px solid ${C.border};
      border-radius: 10px;
      font-size: 14px;
      font-family: 'Inter', sans-serif;
      color: ${C.navy};
      background: ${C.cream};
      transition: border-color 0.25s ease, box-shadow 0.25s ease;
      outline: none;
    }
    .field::placeholder { color: ${C.mutedLight}; }
    .field:focus {
      border-color: ${C.gold};
      box-shadow: 0 0 0 3px rgba(196, 154, 60, 0.12);
    }

    /* ── Buttons ── */
    .btn-primary {
      position: relative;
      overflow: hidden;
      background: ${gradientBtn};
      color: white;
      border: none;
      padding: 13px 24px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 600;
      font-family: 'Inter', sans-serif;
      cursor: pointer;
      letter-spacing: 0.3px;
      transition: box-shadow 0.3s ease, transform 0.2s ease;
    }
    .btn-primary::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%);
      opacity: 0;
      transition: opacity 0.25s ease;
    }
    .btn-primary:hover {
      box-shadow: 0 8px 20px rgba(13, 31, 60, 0.28);
      transform: translateY(-1px);
    }
    .btn-primary:hover::after { opacity: 1; }

    .btn-gold {
      background: ${gradientGold};
      color: ${C.navyDeep};
      border: none;
      padding: 13px 24px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 700;
      font-family: 'Inter', sans-serif;
      cursor: pointer;
      letter-spacing: 0.3px;
      transition: box-shadow 0.3s ease, transform 0.2s ease;
    }
    .btn-gold:hover {
      box-shadow: 0 8px 20px rgba(196, 154, 60, 0.35);
      transform: translateY(-1px);
    }

    .btn-outline {
      background: transparent;
      color: ${C.navy};
      border: 1.5px solid ${C.border};
      padding: 12px 24px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 500;
      font-family: 'Inter', sans-serif;
      cursor: pointer;
      transition: all 0.25s ease;
    }
    .btn-outline:hover { border-color: ${C.navy}; background: ${C.goldFaint}; }

    /* ── Amenity badge ── */
    .amenity-tag {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 7px 13px;
      background: ${C.goldFaint};
      border: 1px solid ${C.goldBorder};
      border-radius: 20px;
      color: ${C.navy};
      font-size: 12.5px;
      font-weight: 500;
      font-family: 'Inter', sans-serif;
    }
    .amenity-tag svg { color: ${C.gold}; }

    /* ── Stat card ── */
    .stat-box {
      background: ${C.goldFaint};
      border: 1px solid ${C.goldBorder};
      border-radius: 12px;
      padding: 18px;
      text-align: center;
    }

    /* ── Loader ── */
    .spinner {
      width: 40px; height: 40px;
      border: 3px solid ${C.goldBorder};
      border-top-color: ${C.gold};
      border-radius: 50%;
      animation: spinDual 0.9s linear infinite;
    }

    /* ── Hero background orbs ── */
    .hero-orb {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(196,154,60,0.15) 0%, transparent 70%);
      pointer-events: none;
    }

    /* ── Review card ── */
    .review-card {
      background: ${C.surface};
      border: 1px solid ${C.border};
      border-radius: 14px;
      padding: 24px;
      transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    }
    .review-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 32px rgba(8, 20, 42, 0.08);
      border-color: ${C.goldBorder};
    }

    /* ── Date pill ── */
    .date-pill {
      padding: 10px 14px;
      border-radius: 8px;
      border: 1.5px solid ${C.border};
      background: ${C.surface};
      color: ${C.navy};
      cursor: pointer;
      font-weight: 500;
      font-size: 12.5px;
      font-family: 'Inter', sans-serif;
      transition: all 0.25s ease;
    }
    .date-pill:hover { border-color: ${C.gold}; background: ${C.goldFaint}; }
    .date-pill.selected {
      background: ${gradientBtn};
      color: white;
      border-color: transparent;
      box-shadow: 0 4px 12px rgba(13, 31, 60, 0.22);
    }

    /* ── Gold logo accent ── */
    .logo-dot {
      width: 8px; height: 8px;
      background: ${C.gold};
      border-radius: 50%;
      animation: goldPulse 2.5s ease-in-out infinite;
    }

    /* ── Success toast ── */
    .toast { animation: slideUpFade 3s ease forwards; }

    /* ── Property grid ── */
    .prop-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 28px;
    }

    /* ── Footer ── */
    .footer-link {
      color: rgba(255,255,255,0.55);
      font-size: 13.5px;
      text-decoration: none;
      font-family: 'Inter', sans-serif;
      transition: color 0.2s ease;
    }
    .footer-link:hover { color: ${C.goldLight}; }

    /* ── Back btn ── */
    .back-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: ${C.surface};
      border: 1.5px solid ${C.border};
      color: ${C.navy};
      padding: 9px 18px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 13.5px;
      font-weight: 500;
      font-family: 'Inter', sans-serif;
      transition: all 0.25s ease;
    }
    .back-btn:hover { border-color: ${C.gold}; background: ${C.goldFaint}; }

    /* ── Section divider ── */
    .divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, ${C.goldBorder}, transparent);
      margin: 40px 0;
    }

    /* ── Scrollbar ── */
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: ${C.cream}; }
    ::-webkit-scrollbar-thumb { background: ${C.goldBorder}; border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: ${C.gold}; }
  `;

  return (
    <div style={{ minHeight: '100vh', background: C.cream, fontFamily: 'Inter, sans-serif' }}>
      <style>{styles}</style>

      {/* ─── Navigation ─────────────────────────────────────────────────────── */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(253, 251, 247, 0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${C.border}`,
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px', height: '68px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: gradientBtn,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 4px 12px rgba(13, 31, 60, 0.22)`
            }}>
              <Home size={18} color={C.gold} />
            </div>
            <span style={{ fontSize: '18px', fontWeight: '700', color: C.navyDeep, fontFamily: 'Playfair Display, serif', letterSpacing: '0.3px' }}>
              HomeStay
            </span>
            <div className="logo-dot"></div>
          </div>

          {/* Nav links */}
          <div style={{ display: 'flex', gap: '36px' }}>
            {[['homes', 'Properties'], ['reviews', 'Reviews']].map(([key, label]) => (
              <button key={key} onClick={() => setActiveTab(key)}
                className={`nav-link${activeTab === key ? ' active' : ''}`}
                style={{ color: activeTab === key ? C.navy : C.muted }}>
                {label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ─── Hero + Properties ──────────────────────────────────────────────── */}
      {activeTab === 'homes' && !selectedHome && (
        <>
          {/* Hero */}
          <div style={{
            background: gradientHero,
            position: 'relative', overflow: 'hidden',
            padding: '80px 32px 72px',
          }}>
            {/* Decorative orbs */}
            <div className="hero-orb" style={{ width: '500px', height: '500px', top: '-180px', right: '-100px' }} />
            <div className="hero-orb" style={{ width: '300px', height: '300px', bottom: '-80px', left: '20%' }} />

            <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
              <div className="fade-up" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(196,154,60,0.15)', border: '1px solid rgba(196,154,60,0.3)', borderRadius: '20px', padding: '6px 14px', marginBottom: '24px' }}>
                <Sparkles size={13} color={C.gold} />
                <span style={{ color: C.goldLight, fontSize: '12.5px', fontWeight: '500', fontFamily: 'Inter, sans-serif' }}>Handpicked Premium Properties</span>
              </div>

              <h1 className="fade-up" style={{ animationDelay: '0.08s', fontSize: '52px', fontWeight: '700', color: '#ffffff', lineHeight: '1.15', marginBottom: '18px', maxWidth: '600px' }}>
                Discover Your <span style={{ color: C.goldLight }}>Perfect</span> Stay
              </h1>
              <p className="fade-up" style={{ animationDelay: '0.16s', fontSize: '17px', color: 'rgba(255,255,255,0.65)', lineHeight: '1.65', marginBottom: '40px', maxWidth: '480px', fontFamily: 'Inter, sans-serif', fontWeight: '300' }}>
                Curated homestays across India — where comfort meets authenticity, and every stay becomes a cherished memory.
              </p>

              {/* Stats */}
              <div className="fade-up" style={{ animationDelay: '0.24s', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                {[
                  { value: `${homes.length}+`, label: 'Properties' },
                  { value: '4.8★', label: 'Avg Rating' },
                  { value: '100%', label: 'Verified' },
                ].map(({ value, label }) => (
                  <div key={label} style={{
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '12px',
                    padding: '16px 24px',
                    backdropFilter: 'blur(8px)',
                  }}>
                    <div style={{ fontSize: '22px', fontWeight: '700', color: C.goldLight, fontFamily: 'Playfair Display, serif' }}>{value}</div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif', marginTop: '2px' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Properties grid */}
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '56px 32px' }}>
            <div className="fade-up" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '36px' }}>
              <h2 style={{ fontSize: '26px', fontWeight: '700', color: C.navyDeep }}>All Properties</h2>
              <span style={{ color: C.muted, fontSize: '13.5px', fontFamily: 'Inter, sans-serif' }}>{homes.length} listings</span>
            </div>

            {loading && (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', padding: '80px 0' }}>
                <div className="spinner" />
                <span style={{ color: C.muted, fontSize: '13.5px', fontFamily: 'Inter, sans-serif' }}>Loading properties…</span>
              </div>
            )}

            {error && (
              <div className="scale-rev" style={{ display: 'flex', gap: '12px', alignItems: 'center', background: '#fff5f5', border: '1px solid #fecaca', borderRadius: '10px', padding: '16px', color: '#b91c1c', marginBottom: '28px', fontFamily: 'Inter, sans-serif', fontSize: '14px' }}>
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            {!loading && !error && (
              <div className="prop-grid">
                {homes.map((home, i) => (
                  <div
                    key={home._id}
                    className="prop-card fade-up"
                    style={{ animationDelay: `${i * 0.06}s` }}
                    onMouseEnter={() => setHoveredCard(home._id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    onClick={() => setSelectedHome(home)}
                  >
                    {/* Card image */}
                    <div className="card-img-wrap" style={{
                      height: '210px',
                      background: `linear-gradient(140deg, ${C.goldFaint} 0%, #f0ebe0 100%)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '88px',
                      position: 'relative',
                    }}>
                      <div style={{ transition: 'transform 0.4s ease', transform: hoveredCard === home._id ? 'scale(1.08)' : 'scale(1)' }}>
                        {home.image}
                      </div>
                      {/* Rating badge */}
                      <div style={{
                        position: 'absolute', top: '14px', right: '14px',
                        background: 'rgba(8,20,42,0.75)', backdropFilter: 'blur(8px)',
                        borderRadius: '8px', padding: '5px 10px',
                        display: 'flex', alignItems: 'center', gap: '5px',
                      }}>
                        <Star size={12} fill={C.gold} color={C.gold} />
                        <span style={{ color: 'white', fontSize: '12px', fontWeight: '600', fontFamily: 'Inter, sans-serif' }}>{home.rating}</span>
                      </div>
                    </div>

                    {/* Card body */}
                    <div style={{ padding: '20px 22px 22px' }}>
                      <h3 style={{ fontSize: '16px', fontWeight: '600', color: C.navyDeep, marginBottom: '7px', lineHeight: '1.35' }}>
                        {home.name}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: C.muted, fontSize: '12.5px', fontFamily: 'Inter, sans-serif', marginBottom: '18px' }}>
                        <MapPin size={13} color={C.gold} />
                        {home.location}
                      </div>

                      <div style={{ height: '1px', background: C.border, marginBottom: '18px' }} />

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                          <span style={{ fontSize: '11px', color: C.mutedLight, fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: '0.8px' }}>From</span>
                          <div style={{ fontSize: '21px', fontWeight: '700', color: C.navy, fontFamily: 'Playfair Display, serif' }}>
                            ₹{home.price}
                            <span style={{ fontSize: '12px', fontWeight: '400', color: C.muted, fontFamily: 'Inter, sans-serif' }}>/night</span>
                          </div>
                        </div>
                        <div style={{
                          width: '38px', height: '38px',
                          background: hoveredCard === home._id ? gradientBtn : C.goldFaint,
                          border: `1.5px solid ${hoveredCard === home._id ? 'transparent' : C.goldBorder}`,
                          borderRadius: '10px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          transition: 'all 0.3s ease',
                          transform: hoveredCard === home._id ? 'translateX(3px)' : 'none',
                        }}>
                          <ArrowRight size={17} color={hoveredCard === home._id ? 'white' : C.gold} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* ─── Property Detail ─────────────────────────────────────────────────── */}
      {selectedHome && activeTab === 'homes' && (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '48px 32px 80px' }}>
          <button className="back-btn fade-in" onClick={() => setSelectedHome(null)} style={{ marginBottom: '40px' }}>
            <ChevronLeft size={16} /> Back to Properties
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'start' }}>
            {/* Left */}
            <div className="slide-left">
              <div style={{
                height: '420px',
                background: `linear-gradient(140deg, ${C.goldFaint} 0%, #ede9df 100%)`,
                borderRadius: '20px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '130px',
                border: `1px solid ${C.goldBorder}`,
                overflow: 'hidden',
              }}>
                <div className="float">{selectedHome.image}</div>
              </div>
            </div>

            {/* Right */}
            <div className="fade-up">
              {/* Title + location */}
              <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginBottom: '10px', color: C.gold, fontSize: '13px', fontFamily: 'Inter, sans-serif', fontWeight: '500' }}>
                <MapPin size={14} />
                {selectedHome.location}
              </div>
              <h1 style={{ fontSize: '36px', color: C.navyDeep, marginBottom: '16px', lineHeight: '1.2' }}>
                {selectedHome.name}
              </h1>

              {/* Rating */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px' }}>
                <div style={{ display: 'flex', gap: '3px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={17} fill={i < Math.floor(selectedHome.rating) ? C.gold : C.border} color={i < Math.floor(selectedHome.rating) ? C.gold : C.border} />
                  ))}
                </div>
                <span style={{ fontWeight: '700', color: C.navy, fontSize: '15px', fontFamily: 'Playfair Display, serif' }}>{selectedHome.rating}</span>
                <span style={{ color: C.muted, fontSize: '13.5px', fontFamily: 'Inter, sans-serif' }}>({selectedHome.reviews} reviews)</span>
              </div>

              <p style={{ color: C.muted, fontSize: '15px', lineHeight: '1.7', marginBottom: '32px', fontFamily: 'Inter, sans-serif' }}>
                {selectedHome.description}
              </p>

              <div className="divider" />

              {/* Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '32px' }}>
                {[
                  { label: 'Guests', value: selectedHome.maxGuests },
                  { label: 'Bedrooms', value: selectedHome.bedrooms },
                  { label: 'Bathrooms', value: selectedHome.bathrooms },
                ].map(({ label, value }) => (
                  <div key={label} className="stat-box">
                    <div style={{ fontSize: '22px', fontWeight: '700', color: C.navy, fontFamily: 'Playfair Display, serif' }}>{value}</div>
                    <div style={{ fontSize: '11.5px', color: C.muted, fontFamily: 'Inter, sans-serif', marginTop: '4px' }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* Amenities */}
              <h3 style={{ fontSize: '14px', fontWeight: '600', color: C.navyDeep, marginBottom: '14px', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Amenities</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
                {selectedHome.facilities.map((f, idx) => (
                  <span key={idx} className="amenity-tag fade-up" style={{ animationDelay: `${idx * 0.04}s` }}>
                    {facilityIcons[f] || <Home size={14} />} {f}
                  </span>
                ))}
              </div>

              {/* Price */}
              <div style={{ background: gradientHero, borderRadius: '14px', padding: '24px 28px', marginBottom: '28px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '-30px', right: '-30px', width: '120px', height: '120px', background: 'radial-gradient(circle, rgba(196,154,60,0.2) 0%, transparent 70%)', borderRadius: '50%' }} />
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Starting from</div>
                <div style={{ fontSize: '40px', fontWeight: '700', color: C.goldLight, fontFamily: 'Playfair Display, serif' }}>
                  ₹{selectedHome.price}
                  <span style={{ fontSize: '15px', color: 'rgba(255,255,255,0.5)', fontWeight: '400', fontFamily: 'Inter, sans-serif' }}> /night</span>
                </div>
              </div>

              {/* CTA */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <button className="btn-gold" onClick={() => setShowQueryForm(true)}>Ask a Question</button>
                <button className="btn-outline" onClick={() => setShowFeedbackForm(true)}>Write a Review</button>
              </div>
            </div>
          </div>

          {/* Availability */}
          <div className="fade-up" style={{ animationDelay: '0.2s', background: C.surface, border: `1px solid ${C.border}`, borderRadius: '16px', padding: '32px', marginTop: '48px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '700', color: C.navyDeep, marginBottom: '6px' }}>Check Availability</h3>
            <p style={{ fontSize: '13.5px', color: C.muted, fontFamily: 'Inter, sans-serif', marginBottom: '24px' }}>Select a date to book your stay</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {selectedHome.availability?.map((date, idx) => (
                <button key={idx} onClick={() => setSelectedDate(date)}
                  className={`date-pill${selectedDate === date ? ' selected' : ''}`}
                  style={{ animationDelay: `${idx * 0.03}s` }}>
                  {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </button>
              ))}
            </div>
            {selectedDate && (
              <div className="scale-rev" style={{ marginTop: '20px', padding: '13px 18px', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: '10px', color: '#166534', fontSize: '13.5px', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'Inter, sans-serif' }}>
                <Check size={15} />
                <span><strong>Selected:</strong> {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ─── Reviews Tab ─────────────────────────────────────────────────────── */}
      {activeTab === 'reviews' && (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '64px 32px 80px' }}>
          <div className="fade-up" style={{ marginBottom: '48px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: '700', color: C.navyDeep, marginBottom: '10px' }}>Guest Reviews</h2>
            <p style={{ color: C.muted, fontSize: '15px', fontFamily: 'Inter, sans-serif' }}>Honest experiences from real travellers</p>
          </div>

          {submittedItems.length === 0 ? (
            <div className="fade-up" style={{ textAlign: 'center', padding: '80px 20px', background: C.surface, borderRadius: '16px', border: `1px solid ${C.border}` }}>
              <div style={{ fontSize: '52px', marginBottom: '16px' }}>✦</div>
              <p style={{ color: C.muted, fontSize: '15px', fontFamily: 'Inter, sans-serif' }}>No reviews yet. Be the first to share your experience.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {submittedItems.map((item, idx) => (
                <div key={idx} className="review-card fade-up" style={{ animationDelay: `${idx * 0.06}s` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: gradientBtn, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.goldLight, fontFamily: 'Playfair Display, serif', fontWeight: '700', fontSize: '17px' }}>
                        {item.name?.charAt(0)?.toUpperCase() || '?'}
                      </div>
                      <div>
                        <h4 style={{ fontSize: '15px', fontWeight: '600', color: C.navyDeep, fontFamily: 'Inter, sans-serif' }}>{item.name}</h4>
                        <p style={{ fontSize: '12px', color: C.mutedLight, fontFamily: 'Inter, sans-serif', marginTop: '2px' }}>
                          {new Date(item.submittedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    {item.type === 'feedback' && (
                      <div style={{ display: 'flex', gap: '3px' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill={i < item.rating ? C.gold : C.border} color={i < item.rating ? C.gold : C.border} />
                        ))}
                      </div>
                    )}
                  </div>
                  <p style={{ color: C.muted, fontSize: '14px', lineHeight: '1.7', fontFamily: 'Inter, sans-serif' }}>
                    {item.feedback || item.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── Query Modal ─────────────────────────────────────────────────────── */}
      {showQueryForm && (
        <ModalOverlay onClose={() => setShowQueryForm(false)} title="Ask a Question">
          <form onSubmit={handleQuerySubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input className="field" type="text" placeholder="Your name" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
            <input className="field" type="email" placeholder="Your email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
            <textarea className="field" placeholder="Your question…" required rows={4} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} style={{ resize: 'none' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '4px' }}>
              <button type="submit" className="btn-primary">Send Message</button>
              <button type="button" className="btn-outline" onClick={() => setShowQueryForm(false)}>Cancel</button>
            </div>
          </form>
        </ModalOverlay>
      )}

      {/* ─── Feedback Modal ───────────────────────────────────────────────────── */}
      {showFeedbackForm && (
        <ModalOverlay onClose={() => setShowFeedbackForm(false)} title="Share Your Review">
          <form onSubmit={handleFeedbackSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input className="field" type="text" placeholder="Your name" required value={feedbackData.name} onChange={e => setFeedbackData({ ...feedbackData, name: e.target.value })} />
            <input className="field" type="email" placeholder="Your email" required value={feedbackData.email} onChange={e => setFeedbackData({ ...feedbackData, email: e.target.value })} />
            <div>
              <label style={{ display: 'block', fontSize: '12.5px', fontWeight: '600', color: C.navy, marginBottom: '7px', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: '0.6px' }}>Your Rating</label>
              <select className="field" value={feedbackData.rating} onChange={e => setFeedbackData({ ...feedbackData, rating: e.target.value })}>
                <option value="5">⭐⭐⭐⭐⭐ — Excellent</option>
                <option value="4">⭐⭐⭐⭐ — Very Good</option>
                <option value="3">⭐⭐⭐ — Good</option>
                <option value="2">⭐⭐ — Fair</option>
                <option value="1">⭐ — Poor</option>
              </select>
            </div>
            <textarea className="field" placeholder="Share your experience…" required rows={4} value={feedbackData.feedback} onChange={e => setFeedbackData({ ...feedbackData, feedback: e.target.value })} style={{ resize: 'none' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '4px' }}>
              <button type="submit" className="btn-primary">Publish Review</button>
              <button type="button" className="btn-outline" onClick={() => setShowFeedbackForm(false)}>Cancel</button>
            </div>
          </form>
        </ModalOverlay>
      )}

      {/* ─── Success Toast ────────────────────────────────────────────────────── */}
      {submitSuccess && (
        <div className="toast" style={{
          position: 'fixed', bottom: '28px', right: '28px',
          background: C.surface,
          border: `1px solid ${C.goldBorder}`,
          borderRadius: '12px',
          padding: '16px 22px',
          display: 'flex', alignItems: 'center', gap: '12px',
          zIndex: 200,
          boxShadow: '0 12px 32px rgba(8, 20, 42, 0.12)',
        }}>
          <div style={{ width: '28px', height: '28px', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Check size={14} color="#166534" />
          </div>
          <span style={{ color: C.navyDeep, fontWeight: '500', fontSize: '14px', fontFamily: 'Inter, sans-serif' }}>Submitted successfully</span>
        </div>
      )}

      {/* ─── Footer ───────────────────────────────────────────────────────────── */}
      <footer style={{ background: C.navyDeep, borderTop: `3px solid ${C.gold}`, marginTop: '80px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '56px 32px 32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '40px', marginBottom: '48px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(196,154,60,0.15)', border: '1px solid rgba(196,154,60,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Home size={16} color={C.gold} />
                </div>
                <span style={{ fontSize: '17px', fontWeight: '700', color: 'white', fontFamily: 'Playfair Display, serif' }}>HomeStay</span>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '13.5px', lineHeight: '1.7', fontFamily: 'Inter, sans-serif', maxWidth: '260px' }}>
                Discover exceptional stays. Crafted for the discerning traveller.
              </p>
            </div>
            <div>
              <div style={{ fontSize: '11px', fontWeight: '600', color: C.gold, marginBottom: '16px', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: '1px' }}>Explore</div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', listStyle: 'none' }}>
                <li><a href="#" className="footer-link">All Properties</a></li>
                <li><a href="#" className="footer-link">Reviews</a></li>
                <li><a href="#" className="footer-link">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <div style={{ fontSize: '11px', fontWeight: '600', color: C.gold, marginBottom: '16px', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: '1px' }}>Legal</div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', listStyle: 'none' }}>
                <li><a href="#" className="footer-link">Help Center</a></li>
                <li><a href="#" className="footer-link">Terms of Service</a></li>
                <li><a href="#" className="footer-link">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12.5px', fontFamily: 'Inter, sans-serif' }}>© 2025 HomeStay. All rights reserved.</span>
            <span style={{ color: C.gold, fontSize: '20px' }}>✦</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ─── Modal overlay component ─────────────────────────────────────────────── */
function ModalOverlay({ onClose, title, children }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 150,
      background: 'rgba(8, 20, 42, 0.55)',
      backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      animation: 'fadeIn 0.25s ease',
      padding: '20px',
    }}>
      <div className="scale-rev" style={{
        background: '#fdfbf7',
        borderRadius: '20px',
        padding: '36px',
        maxWidth: '480px',
        width: '100%',
        boxShadow: '0 32px 80px rgba(8, 20, 42, 0.25)',
        border: `1px solid ${C.border}`,
        position: 'relative',
      }}>
        {/* Gold accent top bar */}
        <div style={{ position: 'absolute', top: 0, left: '40px', right: '40px', height: '3px', background: `linear-gradient(90deg, ${C.gold}, ${C.goldLight}, ${C.gold})`, borderRadius: '0 0 4px 4px' }} />

        <h3 style={{ fontSize: '22px', fontWeight: '700', color: C.navyDeep, marginBottom: '24px', fontFamily: 'Playfair Display, serif' }}>
          {title}
        </h3>
        {children}
      </div>
    </div>
  );
}
