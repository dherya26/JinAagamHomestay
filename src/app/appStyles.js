export const APP_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=Cormorant+Garamond:wght@500;600;700&display=swap');

    :root {
      /* 3-color premium palette: Deep Teal · Warm Gold · Ivory Cream */
      --ink:          #11231d;
      --muted:        #6b746f;
      --deep:         #163c31;
      --line:         #e0d4c0;
      --white:        #ffffff;
      --soft:         #fdfaf3;
      --accent-warm:  #a06929;
      --accent-gold:  #c8984a;
      --gold-light:   #f5e9d0;
      --gold-border:  #dac89a;
      --navy:         #163c31;
      --navy-dark:    #0c2219;
      --teal:         #1d6650;
      --teal-mid:     #2a8a6a;
      --teal-light:   #eef7f2;
      --teal-border:  #c4e0d4;
      --bg:           #f9f5ed;
      --border:       #e0d4c0;
      /* Shadows */
      --shadow-warm:  rgba(22, 60, 49, 0.10);
      --shadow-gold:  rgba(160, 105, 41, 0.18);
    }

    /* Baseline reset. The page used to pull the Tailwind CDN purely for its
       preflight; this replaces it without shipping 400KB of unused framework. */
    *,
    *::before,
    *::after {
      box-sizing: border-box;
      border-width: 0;
      border-style: solid;
      margin: 0;
    }

    html {
      scroll-behavior: smooth;
      line-height: 1.5;
      -webkit-text-size-adjust: 100%;
      -moz-tab-size: 4;
      tab-size: 4;
    }

    body {
      line-height: inherit;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    * { font-family: 'Manrope', sans-serif; }

    h1, h2, h3, h4, h5, h6 { font-size: inherit; font-weight: inherit; }
    h1, h2, h3 { font-family: 'Fraunces', serif; letter-spacing: 0.3px; }

    ul, ol { list-style: none; padding: 0; }

    a { color: inherit; text-decoration: inherit; }

    img, svg, video, canvas, iframe { display: block; vertical-align: middle; }
    img, video { max-width: 100%; height: auto; }

    button, input, optgroup, select, textarea {
      font-family: inherit;
      font-size: 100%;
      font-weight: inherit;
      line-height: inherit;
      color: inherit;
      padding: 0;
    }

    button, [type='button'], [type='submit'] {
      -webkit-appearance: button;
      background-color: transparent;
      background-image: none;
      cursor: pointer;
    }

    ::placeholder { opacity: 1; color: #9ca3af; }

    table { border-collapse: collapse; border-color: inherit; text-indent: 0; }

    [hidden] { display: none; }

    /* ── Premium keyframes ─────────────────────────────────────────────── */
    @keyframes revealUp {
      from { opacity: 0; transform: translateY(22px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes revealUpFast {
      from { opacity: 0; transform: translateY(12px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeZoomOut {
      from { opacity: 0; transform: scale(1.06); }
      to   { opacity: 1; transform: scale(1); }
    }
    @keyframes panelIn {
      from { opacity: 0; transform: translateY(32px) scale(0.98); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes sectionGlow {
      from { opacity: 0.3; transform: scale(0.97); }
      to   { opacity: 0.9; transform: scale(1); }
    }
    @keyframes ambientDrift {
      0%   { transform: translate3d(0, 0, 0) scale(1); }
      50%  { transform: translate3d(2%, -1.5%, 0) scale(1.04); }
      100% { transform: translate3d(0, 0, 0) scale(1); }
    }
    @keyframes softShimmer {
      0%   { transform: translateX(-120%); }
      100% { transform: translateX(130%); }
    }
    @keyframes goldGlow {
      0%, 100% { box-shadow: 0 0 0 0 rgba(200, 152, 74, 0.35); }
      50%       { box-shadow: 0 0 0 10px rgba(200, 152, 74, 0); }
    }
    @keyframes cardRise {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes spinnerTeal {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes gradientFlow {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .page-bg {
      min-height: 100vh;
      background: #fbf8f1;
      position: relative;
      overflow-x: clip;
    }

    .scroll-progress-bar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      z-index: 120;
      background: linear-gradient(90deg, var(--deep) 0%, var(--accent-warm) 50%, var(--accent-gold) 100%);
      background-size: 200% 100%;
      transform-origin: 0 50%;
      box-shadow: 0 0 20px rgba(200, 152, 74, 0.32);
      pointer-events: none;
    }

    .page-bg::before,
    .page-bg::after {
      content: '';
      position: fixed;
      pointer-events: none;
      z-index: 0;
      width: 40vw;
      height: 40vw;
      border-radius: 50%;
      filter: blur(64px);
      opacity: 0.22;
      animation: ambientDrift 15s ease-in-out infinite;
    }

    .page-bg::before {
      top: 8vh;
      left: -12vw;
      background: radial-gradient(circle, rgba(202, 164, 106, 0.28), rgba(202, 164, 106, 0));
    }

    .page-bg::after {
      bottom: 6vh;
      right: -15vw;
      background: radial-gradient(circle, rgba(31, 106, 86, 0.18), rgba(31, 106, 86, 0));
      animation-delay: -4s;
    }

    .site-header {
      position: relative;
      z-index: 5;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(207, 221, 230, 0.75);
      transition: background 0.2s ease, box-shadow 0.2s ease;
    }

    .site-header.is-compact {
      background: rgba(245, 250, 255, 0.98);
      box-shadow: 0 8px 20px rgba(15, 36, 52, 0.1);
    }

    .site-header.is-compact .topbar-wrap {
      min-height: 74px;
      padding-top: 8px;
      padding-bottom: 8px;
    }

    .site-header.is-compact .logo-frame {
      width: 88px;
      height: 88px;
    }

    .topbar-wrap {
      width: 100%;
      padding: 12px 18px 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      min-height: 88px;
    }

    .brand-wrap {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
      flex: 1 1 auto;
    }

    .logo-frame {
      width: 88px;
      height: 88px;
      border-radius: 50%;
      border: 1px solid rgba(22, 60, 49, 0.10);
      overflow: hidden;
      cursor: zoom-in;
      background: #0d1020;
      box-shadow: 0 12px 26px rgba(22, 60, 49, 0.10);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      padding: 0;
      flex-shrink: 0;
    }

    .logo-frame::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.26);
      pointer-events: none;
    }

    .logo {
      width: 124%;
      height: 124%;
      object-fit: cover;
      object-position: center center;
      transform: scale(1.06);
    }

    .brand-copy {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 4px;
    }

    .brand-name {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 22px;
      line-height: 1;
      font-weight: 800;
      color: var(--navy-dark);
      letter-spacing: 0.3px;
      text-shadow: 0 1px 0 rgba(255, 255, 255, 0.8);
    }

    .brand-tag {
      display: inline-flex;
      align-items: center;
      width: fit-content;
      gap: 6px;
      padding: 5px 10px;
      border-radius: 999px;
      background: linear-gradient(145deg, var(--gold-light) 0%, #e8d8b2 100%);
      border: 1px solid var(--gold-border);
      color: var(--accent-warm);
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.2px;
      text-transform: uppercase;
    }

    .hero-shell {
      border: 1px solid var(--line);
      background: #fff;
      box-shadow: 0 16px 34px rgba(18, 50, 70, 0.08);
      animation: revealUp 0.45s ease-out both;
    }

    .hero-image {
      position: relative;
      min-height: 430px;
      flex: 1;
      overflow: hidden;
      border-radius: 12px;
    }

    .hero-media-col {
      background: #fff;
      padding: 12px 12px 10px;
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .hero-slide {
      position: absolute;
      inset: 0;
      opacity: 0;
      transition: opacity 360ms ease-in-out;
    }

    .hero-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      display: block;
    }

    .hero-slide.active {
      opacity: 1;
      animation: fadeZoomOut 1.5s ease-out both;
    }

    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.2) 100%);
    }

    .chip {
      border: 1px solid var(--line);
      border-radius: 999px;
      padding: 8px 12px;
      font-size: 12px;
      font-weight: 700;
      color: var(--deep);
      background: #fbf8f1;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .chip:hover {
      transform: translateY(-1px) scale(1.02);
      box-shadow: 0 8px 18px var(--shadow-warm);
      border-color: var(--teal-border);
    }

    .nearby-chip {
      background: var(--teal-light);
      color: var(--teal);
      border-color: var(--teal-border);
      font-size: 11px;
      font-weight: 600;
      padding: 7px 10px;
    }

    .amenity-chip {
      background: var(--gold-light);
      border-color: var(--gold-border);
      color: var(--accent-warm);
      font-size: 12px;
      font-weight: 700;
    }

    .cta {
      border: 0;
      border-radius: 12px;
      padding: 12px 18px;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s ease, filter 0.2s ease;
    }

    .cta:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 14px 28px var(--shadow-gold); }
    .cta:active { transform: scale(0.98); filter: brightness(0.97); }

    .cta-btn {
      padding: 14px 24px;
      border-radius: 12px;
      font-weight: 700;
      transition: all 0.28s cubic-bezier(0.22,1,0.36,1);
      background: linear-gradient(135deg, var(--navy-dark) 0%, var(--teal) 100%);
      color: #fff;
      letter-spacing: 0.2px;
    }

    .cta-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 28px var(--shadow-warm);
    }

    .hero-content {
      background: #ffffff;
      padding: 42px 28px 28px;
      display: flex;
      flex-direction: column;
    }

    .hero-title {
      max-width: 100%;
      line-height: 1.18;
      margin: 8px 0 12px;
      animation: revealUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.08s both;
    }

    .hero-meta {
      animation: revealUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.16s both;
    }

    .hero-copy {
      max-width: 100%;
      animation: revealUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.22s both;
    }

    .trust-line {
      margin: 12px 0 0;
      font-size: 13px;
      color: #1f6a56;
      font-weight: 700;
      max-width: 100%;
      animation: revealUp 0.45s ease-out 0.28s both;
    }

    .hero-trust-banner {
      margin: 16px auto 0;
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
      max-width: 760px;
    }

    .hero-trust-item {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border: 1px solid rgba(255, 255, 255, 0.45);
      background: rgba(8, 30, 44, 0.3);
      color: #fff;
      border-radius: 999px;
      padding: 7px 12px;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.2px;
    }

    .hero-urgency {
      margin: 12px 0 0;
      color: #ffe6c2;
      font-weight: 700;
      font-size: 13px;
    }

    .price-highlight {
      margin-top: 14px;
      display: inline-block;
      background: #fdf5e8;
      border: 1px solid #dfd1bd;
      border-radius: 12px;
      padding: 10px 14px;
      animation: revealUp 0.45s ease-out 0.32s both;
    }

    .price-main {
      margin: 0;
      color: var(--deep);
      font-weight: 800;
      font-size: 24px;
      line-height: 1.1;
    }

    .price-sub {
      margin: 2px 0 0;
      color: #4a6a5a;
      font-size: 12px;
      font-weight: 700;
    }

    .hero-thumbs {
      margin-top: 10px;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .hero-thumb {
      width: 86px;
      height: 56px;
      border-radius: 8px;
      border: 2px solid transparent;
      overflow: hidden;
      cursor: pointer;
      padding: 0;
      background: #e0d4c0;
      transition: transform 0.18s ease, border-color 0.18s ease;
    }

    .hero-thumb:hover {
      transform: translateY(-1px);
    }

    .header-actions {
      display: flex;
      gap: 8px;
      align-items: center;
      flex-wrap: wrap;
      flex: 0 0 auto;
    }

    .header-action-btn {
      border: 1px solid var(--border);
      background: rgba(253, 250, 244, 0.96);
      color: var(--deep);
      border-radius: 999px;
      padding: 0 16px;
      min-height: 40px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-size: 13px;
      font-weight: 800;
      line-height: 1;
      cursor: pointer;
      white-space: nowrap;
      box-shadow: 0 6px 14px var(--shadow-warm);
      transition: transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s ease, background 0.2s ease, border-color 0.2s ease;
    }

    .header-action-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 22px var(--shadow-warm);
      border-color: var(--gold-border);
    }

    .header-action-btn:active {
      transform: translateY(0) scale(0.985);
    }

    .header-action-btn.gallery {
      background: rgba(255, 253, 248, 0.98);
    }

    .header-action-btn.primary {
      border-color: transparent;
      background: linear-gradient(135deg, var(--navy-dark) 0%, var(--teal) 100%);
      color: #fff;
      box-shadow: 0 10px 22px var(--shadow-warm);
    }

    .header-action-btn.primary:hover {
      box-shadow: 0 14px 28px var(--shadow-warm);
    }

    .header-action-btn.ghost {
      background: rgba(255,255,255,0.9);
      color: var(--deep);
    }

    .price-strip {
      border: 1px solid var(--gold-border);
      border-radius: 16px;
      padding: 16px;
      background: linear-gradient(145deg, #fffdf8 0%, var(--gold-light) 100%);
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 14px;
      align-items: center;
      box-shadow: 0 8px 20px var(--shadow-gold);
    }

    .price-badge {
      border: 1px solid var(--gold-border);
      border-radius: 14px;
      padding: 12px 16px;
      background: linear-gradient(145deg, var(--navy-dark) 0%, var(--deep) 100%);
      color: var(--accent-gold);
      font-weight: 800;
      font-size: 18px;
      line-height: 1.2;
      text-align: center;
      min-width: 164px;
      box-shadow: 0 8px 18px var(--shadow-warm);
    }

    .about-layout {
      display: grid;
      grid-template-columns: 1.25fr 0.95fr;
      gap: 16px;
      align-items: stretch;
    }

    .about-panel {
      border: 1px solid #e4d8c7;
      border-radius: 18px;
      background: linear-gradient(180deg, #ffffff 0%, #fbf8f1 100%);
      padding: 18px;
      box-shadow: 0 10px 24px rgba(22, 60, 49, 0.08);
    }

    .about-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 999px;
      background: linear-gradient(145deg, var(--gold-light) 0%, #e8d8b2 100%);
      color: var(--accent-warm);
      border: 1px solid var(--gold-border);
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.1px;
      text-transform: uppercase;
      margin-bottom: 12px;
    }

    .about-badge svg {
      width: 118px;
      height: 70px;
    }

    .about-lead {
      margin: 0;
      color: var(--teal);
      font-size: 15px;
      line-height: 1.7;
      font-weight: 600;
    }

    .about-highlights {
      display: grid;
      gap: 10px;
    }

    .about-highlight {
      border: 1px solid var(--border);
      border-radius: 14px;
      background: #ffffff;
      padding: 12px 14px;
    }

    .about-highlight h3 {
      margin: 0 0 4px;
      color: #173d34;
      font-size: 15px;
      line-height: 1.25;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .about-highlight-icon {
      color: #1f6a56;
      flex-shrink: 0;
    }

    .about-highlight-icon svg {
      width: 16px;
      height: 16px;
    }

    .about-highlight p {
      margin: 0;
      color: #4a7060;
      font-size: 14px;
      line-height: 1.5;
      font-weight: 600;
    }

    .about-chip-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-top: 14px;
    }

    .overview-stats {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 14px;
      margin-top: 18px;
    }

    .overview-stat-card {
      border: 1px solid #e2d7c8;
      border-radius: 8px;
      background: linear-gradient(180deg, #fffefb 0%, #faf7f1 100%);
      padding: 18px;
      display: grid;
      gap: 7px;
      justify-items: start;
      box-shadow: 0 10px 22px rgba(53, 43, 30, 0.06);
      color: #1f6a56;
      transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
    }

    .overview-stat-card:hover {
      transform: translateY(-3px);
      border-color: #cba976;
      box-shadow: 0 16px 30px rgba(53, 43, 30, 0.10);
    }

    .overview-stat-card strong {
      color: #173d34;
      font-size: clamp(20px, 2vw, 24px);
      line-height: 1.1;
    }

    .overview-stat-card span {
      color: #5d675f;
      font-size: 13px;
      font-weight: 700;
    }

    .why-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 14px;
    }

    .why-card {
      border: 1px solid #e4d8c7;
      border-radius: 16px;
      background: #fff;
      padding: 16px;
      box-shadow: 0 10px 20px rgba(22, 60, 49, 0.07);
    }

    .why-card.featured {
      border-color: var(--gold-border);
      background: linear-gradient(160deg, #fffdf8 0%, var(--gold-light) 100%);
      box-shadow: 0 14px 28px var(--shadow-gold);
    }

    .why-card h3 {
      margin: 0 0 10px;
      color: var(--deep);
      font-size: 20px;
    }

    .why-card ul {
      margin: 0;
      padding: 0;
      list-style: none;
      display: grid;
      gap: 8px;
    }

    .why-card li {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      color: var(--teal);
      font-weight: 700;
      font-size: 14px;
    }

    .why-card li svg {
      margin-top: 2px;
      flex-shrink: 0;
      color: var(--accent-gold);
    }

    .why-cta-row {
      margin-top: 18px;
      display: flex;
      justify-content: center;
    }

    .why-cta-btn {
      background: linear-gradient(135deg, var(--navy-dark) 0%, var(--teal) 100%);
      color: #fff;
      font-size: 14px;
      letter-spacing: 0.3px;
      padding: 13px 24px;
      box-shadow: 0 8px 20px var(--shadow-warm);
    }

    .room-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 14px;
    }

    .room-card {
      border: 1px solid #e4d8c7;
      border-radius: 16px;
      overflow: hidden;
      background: #fff;
      box-shadow: 0 12px 24px rgba(22, 60, 49, 0.08);
      display: grid;
    }

    .room-image {
      width: 100%;
      height: 170px;
      object-fit: cover;
      display: block;
    }

    .room-body {
      padding: 14px;
      display: grid;
      gap: 10px;
    }

    .room-body h3 {
      margin: 0;
      font-size: 21px;
      color: #173d34;
    }

    .room-amenities {
      display: grid;
      gap: 6px;
    }

    .room-amenities span {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      color: #4a6a5a;
      font-size: 13px;
      font-weight: 700;
    }

    .room-meta,
    .room-price {
      margin: 0;
      color: #2a5f4a;
      font-size: 13px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .room-price {
      color: #b55036;
      font-weight: 800;
    }

    .simple-rule-list {
      margin: 0;
      padding-left: 18px;
      display: grid;
      gap: 6px;
      color: #335f4a;
      font-weight: 600;
    }

    .timings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 12px;
      margin: 0 0 18px;
    }

    .timing-item {
      border: 1px solid #e4d8c7;
      border-radius: 14px;
      background: #ffffff;
      padding: 14px 16px;
      box-shadow: 0 8px 18px rgba(22, 60, 49, 0.06);
    }

    .timing-label {
      margin: 0 0 4px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.2px;
      text-transform: uppercase;
      color: #5d6f65;
    }

    .timing-value {
      margin: 0;
      font-size: 18px;
      font-weight: 800;
      color: #173d34;
      line-height: 1.25;
    }

    .timing-note {
      margin: 6px 0 0;
      font-size: 13px;
      line-height: 1.45;
      color: #4a7060;
      font-weight: 600;
    }

    .legal-info-section {
      background: linear-gradient(180deg, #fbf8f1 0%, #f7f1e8 100%);
      border-top: 1px solid rgba(215, 199, 176, 0.58);
      border-bottom: 1px solid rgba(215, 199, 176, 0.58);
    }

    .legal-info-section .section-label {
      color: #a17642;
      letter-spacing: 1.9px;
    }

    .legal-info-section .section-title {
      color: #163f32;
      font-size: clamp(32px, 4.2vw, 48px);
      letter-spacing: 0;
      background: none;
      -webkit-background-clip: initial;
      background-clip: initial;
    }

    .legal-info-section .section-subtitle {
      color: #5a665f;
      max-width: 740px;
      margin-bottom: 22px;
    }

    .legal-summary-bar {
      width: min(760px, 100%);
      margin: 0 auto 26px;
      padding: 10px;
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
      border: 1px solid #e4d8c7;
      border-radius: 8px;
      background: rgba(255, 253, 248, 0.88);
      box-shadow: 0 10px 22px rgba(53, 43, 30, 0.05);
    }

    .legal-summary-bar span {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 11px;
      border-radius: 999px;
      background: #fbf2e5;
      border: 1px solid #ead9bf;
      color: #173d34;
      font-size: 13px;
      font-weight: 800;
      line-height: 1;
    }

    .legal-summary-bar svg {
      color: #a66f2f;
      stroke-width: 1.9;
    }

    .policy-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
      max-width: 1180px;
      margin: 0 auto;
      align-items: stretch;
    }

    .policy-card {
      border: 1px solid #e3d6c3;
      border-radius: 8px;
      background: rgba(255, 254, 250, 0.95);
      padding: 22px;
      box-shadow: 0 14px 34px rgba(53, 43, 30, 0.07);
      position: relative;
      overflow: hidden;
      transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
    }

    .policy-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #a66f2f, rgba(47, 111, 86, 0.72));
    }

    .policy-card:hover {
      transform: translateY(-3px);
      border-color: #cba976;
      box-shadow: 0 18px 34px rgba(53, 43, 30, 0.10);
    }

    .policy-card-head {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 16px;
    }

    .policy-icon {
      width: 42px;
      height: 42px;
      border-radius: 999px;
      display: inline-grid;
      place-items: center;
      background: #fbf2e5;
      color: #a66f2f;
      border: 1px solid #ead9bf;
      flex-shrink: 0;
    }

    .policy-icon svg {
      stroke-width: 1.9;
    }

    .policy-card h3 {
      margin: 0;
      color: #163f32;
      font-family: 'Manrope', sans-serif;
      font-size: 18px;
      line-height: 1.2;
      font-weight: 800;
      letter-spacing: 0;
    }

    .policy-card p {
      margin: 0;
      color: #5b655f;
      font-weight: 600;
      line-height: 1.55;
      font-size: 13.5px;
    }

    .policy-card-head p {
      margin-top: 4px;
      color: #6a756e;
      font-size: 12.5px;
      line-height: 1.35;
      font-weight: 700;
    }

    .policy-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: grid;
      gap: 10px;
      color: #4f5d56;
      font-weight: 600;
      line-height: 1.5;
    }

    .policy-list li {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      padding: 12px 13px;
      border-radius: 8px;
      background: #fffdf8;
      border: 1px solid #eadfce;
      color: #4f5d56;
    }

    .policy-list li::before {
      content: '';
      width: 7px;
      height: 7px;
      margin-top: 7px;
      border-radius: 999px;
      background: #a66f2f;
      flex: 0 0 auto;
    }

    .policy-marker {
      color: #1b5f4a;
      font-size: 16px;
      line-height: 1;
      margin-top: 2px;
      flex-shrink: 0;
    }

    .policy-text {
      color: #335f4a;
      font-size: 14px;
      line-height: 1.55;
      font-weight: 600;
    }

    .policy-emphasis {
      color: #163f32;
      font-weight: 800;
      background: #f4eee4;
      padding: 2px 8px;
      border-radius: 999px;
      display: inline-block;
    }

    .review-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 12px;
    }

    .review-top {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;
    }

    .review-avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      object-fit: cover;
      border: 2px solid #f3d0c6;
      flex-shrink: 0;
    }

    .verified-tag {
      margin-left: 6px;
      border-radius: 999px;
      padding: 3px 8px;
      font-size: 10px;
      background: #fbf2e5;
      color: #173d34;
      border: 1px solid #ead9bf;
      font-weight: 800;
    }

    .review-card {
      border: 1px solid #e4d8c7;
      border-radius: 14px;
      background: linear-gradient(180deg, #fffdf8 0%, #fbf7ef 100%);
      padding: 12px;
      box-shadow: 0 10px 22px rgba(53, 43, 30, 0.07);
      position: relative;
      overflow: hidden;
    }

    .review-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--deep), var(--accent-warm) 55%, var(--accent-gold));
    }

    .review-name {
      margin: 0;
      font-size: 16px;
      font-weight: 800;
      color: var(--deep);
    }

    .review-meta {
      margin: 2px 0 8px;
      font-size: 12px;
      color: var(--muted);
      font-weight: 700;
    }

    .review-copy {
      margin: 0;
      color: var(--teal);
      font-size: 14px;
      line-height: 1.55;
      font-weight: 500;
    }

    .review-card:nth-child(2n)::before {
      background: linear-gradient(90deg, var(--accent-warm), var(--accent-gold) 55%, #e3c48a);
    }

    .review-card:nth-child(3n)::before {
      background: linear-gradient(90deg, var(--deep), var(--teal) 55%, #5eb898);
    }

    .hero-thumb.active {
      border-color: var(--accent-gold);
      box-shadow: 0 0 0 2px rgba(200, 152, 74, 0.35);
    }

    .hero-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .booking-layer {
      position: fixed;
      inset: 0;
      z-index: 55;
      background: radial-gradient(circle at 25% 20%, rgba(22, 60, 49, 0.2), rgba(8, 22, 17, 0.62));
      display: flex;
      align-items: center;
      justify-content: center;
      backdrop-filter: blur(6px);
      padding: 24px;
    }

    .booking-panel {
      width: min(1140px, 98vw);
      max-height: 94vh;
      overflow: auto;
      background: #fff;
      border: 1px solid var(--line);
      border-radius: 24px;
      box-shadow: 0 32px 72px rgba(8, 22, 17, 0.36);
      padding: 18px;
      animation: panelIn 400ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .booking-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 14px;
    }

    .booking-title {
      margin: 0;
      font-size: 30px;
      line-height: 1.1;
      color: #0f2b22;
      font-family: 'Fraunces', serif;
      letter-spacing: 0.2px;
    }

    .booking-subtitle {
      margin: 6px 0 0;
      color: #507060;
      font-weight: 600;
      font-size: 14px;
    }

    .booking-layout {
      display: grid;
      grid-template-columns: 1.15fr 1fr;
      gap: 14px;
      margin-top: 10px;
    }

    .booking-card {
      border: 1px solid #e4d8c7;
      background: linear-gradient(180deg, #ffffff 0%, #fbf8f1 100%);
      border-radius: 16px;
      padding: 12px;
    }

    .date-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 12px;
    }

    .date-field {
      display: grid;
      gap: 6px;
    }

    .date-label {
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.3px;
      color: var(--muted);
      text-transform: uppercase;
    }

    .date-input {
      border: 1px solid var(--line);
      border-radius: 12px;
      padding: 12px 14px;
      background: #fff;
      color: var(--deep);
      font-weight: 700;
      font-size: 17px;
      min-height: 50px;
      outline: none;
    }

    .date-input:focus { border-color: #1f6a56; box-shadow: 0 0 0 3px rgba(92, 166, 207, 0.2); }

    .stay-summary {
      margin-top: 14px;
      border: 1px solid #dfd1bd;
      background: #faf5ee;
      border-radius: 14px;
      padding: 12px;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 10px;
      align-items: stretch;
    }

    .summary-box {
      border-radius: 10px;
      border: 1px solid #e0d4c0;
      background: #fff;
      padding: 10px;
    }

    .summary-label {
      margin: 0;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: #4a7060;
      font-weight: 800;
    }

    .summary-value {
      margin: 6px 0 0;
      color: #0f2b22;
      font-weight: 800;
      font-size: 16px;
      line-height: 1.25;
    }

    .planner-scroll {
      max-height: none;
      overflow: visible;
      padding-right: 0;
    }

    .day-chip {
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 10px 12px;
      min-width: 94px;
      font-size: 13px;
      font-weight: 700;
      background: #fff;
      color: var(--deep);
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      will-change: transform;
    }

    .day-chip.available { background: #ffffff; border-color: #e0d4c0; color: #1e4f6b; }
    .day-chip.unavailable { background: #f2f4f6; border-color: #dde3e8; color: #98a5af; cursor: not-allowed; }
    .day-chip:hover { transform: translateY(-1px); box-shadow: 0 6px 14px rgba(15, 36, 52, 0.1); }
    .day-chip.selected { background: var(--deep); border-color: var(--deep); color: #fff; }
    .day-chip.in-range { background: #f4eee4; border-color: #a8d4c4; color: #0c2219; }

    .modal-layer {
      position: fixed;
      inset: 0;
      z-index: 60;
      background: rgba(7, 20, 29, 0.45);
      backdrop-filter: blur(3px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 18px;
    }

    .modal-card {
      width: min(520px, 100%);
      border-radius: 18px;
      border: 1px solid var(--line);
      background: var(--white);
      padding: 24px;
      animation: revealUp 0.3s ease;
    }

    .logo-preview-card {
      width: min(760px, 94vw);
      max-height: 90vh;
      background: #fff;
      border-radius: 18px;
      border: 1px solid var(--line);
      padding: 16px;
      animation: revealUp 0.25s ease;
      box-shadow: 0 20px 50px rgba(10, 28, 40, 0.35);
    }

    .logo-preview-card img { width: 100%; height: auto; max-height: calc(90vh - 32px); object-fit: contain; border-radius: 10px; background: #fff; }

    .gallery-card {
      width: min(980px, 96vw);
      max-height: 90vh;
      background: #fff;
      border-radius: 16px;
      border: 1px solid var(--line);
      padding: 16px;
      animation: revealUp 0.25s ease;
      box-shadow: 0 20px 50px rgba(10, 28, 40, 0.35);
      overflow: auto;
    }

    .amenities-modal-card {
      width: min(1120px, 96vw);
      max-height: 90vh;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 18px 20px;
    }

    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 10px;
      margin-top: 10px;
    }

    .gallery-preview {
      margin-top: 10px;
      border: 1px solid #dfd1bd;
      border-radius: 12px;
      overflow: hidden;
      background: #f4eee4;
    }

    .gallery-preview img {
      width: 100%;
      height: min(56vh, 520px);
      object-fit: contain;
      background: #f4eee4;
      display: block;
    }

    .gallery-thumbs {
      margin-top: 10px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 10px;
    }

    .gallery-item {
      border-radius: 10px;
      overflow: hidden;
      border: 1px solid #dfd1bd;
      cursor: pointer;
      background: #f4eee4;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .gallery-item:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
    }

    .gallery-item img {
      width: 100%;
      height: 160px;
      object-fit: contain;
      background: #f4eee4;
      display: block;
    }

    .gallery-item.active {
      border-color: #a66f2f;
      box-shadow: 0 0 0 2px rgba(43, 103, 136, 0.16);
    }

    .field { width: 100%; padding: 12px 14px; border: 1px solid var(--line); border-radius: 10px; outline: none; font-size: 14px; }
    .field:focus { border-color: #1f6a56; box-shadow: 0 0 0 3px rgba(92, 166, 207, 0.2); }
    .field.is-error,
    .date-input.is-error,
    .booking-success-card .field.is-error {
      border-color: #c74343;
      box-shadow: 0 0 0 3px rgba(199, 67, 67, 0.12);
    }

    .field-error-message {
      margin: 6px 0 0;
      color: #c74343;
      font-size: 12px;
      font-weight: 700;
      line-height: 1.35;
    }

    .toast {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 70;
      background: #e8fff3;
      border: 1px solid #93dfb9;
      color: #175d39;
      border-radius: 12px;
      padding: 12px 14px;
      max-width: min(420px, calc(100vw - 36px));
      font-size: 13px;
      font-weight: 700;
      line-height: 1.45;
      animation: revealUp 0.35s ease;
    }

    .booking-trustline {
      margin-top: 8px;
      font-size: 12px;
      color: #2a5f4a;
      font-weight: 600;
      line-height: 1.45;
    }

    .booking-checklist {
      margin-top: 6px;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      font-size: 12px;
      color: #173d34;
      font-weight: 700;
    }

    .site-footer {
      border-top: 3px solid var(--accent-gold);
      background: var(--navy-dark);
      color: rgba(253, 245, 228, 0.8);
      padding: 24px;
    }

    .site-footer-inner {
      width: min(1080px, 100%);
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .site-footer-inner p {
      margin: 0;
      font-weight: 700;
      letter-spacing: 0.2px;
    }

    .footer-links {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    .footer-links a {
      color: #fff;
      text-decoration: none;
      font-weight: 700;
      font-size: 13px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.38);
    }

    .section-shell {
      position: relative;
      overflow: hidden;
    }

    .section-shell::before {
      content: '';
      position: absolute;
      width: 340px;
      height: 340px;
      border-radius: 50%;
      filter: blur(44px);
      opacity: 0.35;
      pointer-events: none;
      animation: sectionGlow 1.2s ease-out both;
    }

    .section-shell.amenities::before {
      right: -90px;
      top: -120px;
      background: radial-gradient(circle, rgba(200, 152, 74, 0.28), rgba(200, 152, 74, 0));
    }

    .section-shell.nearby::before {
      left: -90px;
      top: -120px;
      background: radial-gradient(circle, rgba(29, 102, 80, 0.22), rgba(29, 102, 80, 0));
    }

    .section-shell.booking::before {
      right: -120px;
      bottom: -180px;
      background: radial-gradient(circle, rgba(200, 152, 74, 0.22), rgba(200, 152, 74, 0));
    }

    .section-inner {
      position: relative;
      z-index: 1;
      width: min(1180px, 100%);
      margin: 0 auto;
    }

    .facilities-inner {
      width: min(1420px, 100%);
    }

    .policy-inner {
      width: min(1320px, 100%);
    }

    .guest-policy-section {
      background:
        linear-gradient(180deg, #fbf8f1 0%, #f6efe3 100%);
      border-top: 1px solid rgba(215, 199, 176, 0.58);
      border-bottom: 1px solid rgba(215, 199, 176, 0.58);
    }

    .guest-policy-section .section-label {
      color: #a17642;
      letter-spacing: 1.9px;
    }

    .guest-policy-section .section-title {
      color: #163f32;
      font-size: clamp(32px, 4.2vw, 48px);
      letter-spacing: 0;
      background: none;
      -webkit-background-clip: initial;
      background-clip: initial;
    }

    .guest-policy-section .section-subtitle {
      color: #5a665f;
      max-width: 740px;
      margin-bottom: 22px;
    }

    .house-rules-intro {
      width: min(760px, 100%);
      margin: 0 auto 30px;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 13px 16px;
      border-radius: 8px;
      background: rgba(255, 253, 248, 0.86);
      border: 1px solid #e5d9c8;
      box-shadow: 0 10px 22px rgba(53, 43, 30, 0.05);
      color: #4f5d56;
      font-size: 14px;
      line-height: 1.55;
      font-weight: 600;
    }

    .house-rules-intro p {
      margin: 0;
    }

    .house-rules-intro strong {
      color: #163f32;
      font-weight: 800;
    }

    .policy-intro-mark {
      width: 38px;
      height: 38px;
      display: inline-grid;
      place-items: center;
      flex: 0 0 auto;
      color: #a66f2f;
      background: #fbf2e5;
      border: 1px solid #ead9bf;
      border-radius: 999px;
    }

    .house-rules-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
      align-items: stretch;
      max-width: 1180px;
      margin: 0 auto;
    }

    .rules-category {
      --rules-accent: #a66f2f;
      min-height: 100%;
      border-radius: 8px;
      padding: 22px;
      border: 1px solid #e3d6c3;
      background: rgba(255, 254, 250, 0.94);
      box-shadow: 0 14px 34px rgba(53, 43, 30, 0.07);
      position: relative;
      overflow: hidden;
    }

    .rules-category::before {
      content: '';
      position: absolute;
      inset: 0 0 auto;
      height: 3px;
      background: linear-gradient(90deg, var(--rules-accent), rgba(166, 111, 47, 0.18));
    }

    .rules-category.timing {
      --rules-accent: #7f6a3d;
    }

    .rules-category.culture {
      --rules-accent: #2f6f56;
    }

    .rules-category.security {
      --rules-accent: #9a6530;
    }

    .rules-category-head {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 18px;
      color: var(--rules-accent);
    }

    .rules-category-icon {
      width: 42px;
      height: 42px;
      border-radius: 999px;
      display: inline-grid;
      place-items: center;
      flex: 0 0 auto;
      color: var(--rules-accent);
      background: color-mix(in srgb, var(--rules-accent) 10%, #ffffff 90%);
      border: 1px solid color-mix(in srgb, var(--rules-accent) 22%, #ffffff 78%);
    }

    .rules-category-head h3 {
      margin: 0;
      color: #163f32;
      font-family: 'Manrope', sans-serif;
      font-size: 18px;
      line-height: 1.25;
      font-weight: 800;
      letter-spacing: 0;
    }

    .rules-category-head p {
      margin: 4px 0 0;
      color: #6a756e;
      font-size: 12.5px;
      line-height: 1.35;
      font-weight: 700;
    }

    .rule-items {
      display: grid;
      gap: 12px;
    }

    .rule-benefit-card {
      width: 100%;
      min-height: 112px;
      display: grid;
      grid-template-columns: 38px 1fr;
      grid-template-areas:
        "icon title"
        "icon desc";
      column-gap: 12px;
      align-items: start;
      border-radius: 8px;
      background: #fffdf8;
      border: 1px solid #eadfce;
      box-shadow: 0 8px 18px rgba(53, 43, 30, 0.05);
      padding: 16px;
      text-align: left;
      transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease;
    }

    .rule-benefit-card:hover {
      transform: translateY(-3px);
      border-color: color-mix(in srgb, var(--rules-accent) 34%, #eadfce 66%);
      box-shadow: 0 14px 26px rgba(53, 43, 30, 0.09);
    }

    .rule-benefit-icon {
      grid-area: icon;
      width: 38px;
      height: 38px;
      border-radius: 999px;
      display: inline-grid;
      place-items: center;
      background: color-mix(in srgb, var(--rules-accent) 10%, #ffffff 90%);
      color: var(--rules-accent);
      border: 1px solid color-mix(in srgb, var(--rules-accent) 20%, #ffffff 80%);
    }

    .rule-benefit-icon svg,
    .rules-category-icon svg,
    .policy-intro-mark svg {
      stroke-width: 1.9;
    }

    .rule-benefit-title {
      grid-area: title;
      margin: 1px 0 0;
      font-family: 'Manrope', sans-serif;
      font-size: 15.5px;
      font-weight: 800;
      color: #173d34;
      line-height: 1.25;
      letter-spacing: 0;
    }

    .rule-benefit-desc {
      grid-area: desc;
      margin: 6px 0 0;
      color: #5b655f;
      font-size: 13.5px;
      line-height: 1.55;
      font-weight: 600;
    }

    .section-label {
      margin: 0;
      text-align: center;
      text-transform: uppercase;
      letter-spacing: 1.8px;
      font-size: 11px;
      font-weight: 800;
      color: var(--accent-warm);
    }

    .section-title {
      margin: 8px 0 8px;
      text-align: center;
      font-size: clamp(28px, 4vw, 42px);
      line-height: 1.12;
      color: var(--ink);
      text-wrap: balance;
    }

    .section-subtitle {
      margin: 0 auto 24px;
      text-align: center;
      color: var(--muted);
      max-width: 720px;
      font-size: 17px;
      line-height: 1.55;
      font-weight: 500;
    }

    .amenity-grid-modern {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 14px;
    }

    .amenity-card-modern {
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 16px;
      background: linear-gradient(160deg, #fffdf8 0%, var(--soft) 100%);
      box-shadow: 0 12px 24px var(--shadow-warm);
      transition: transform 0.28s cubic-bezier(0.22,1,0.36,1), box-shadow 0.28s ease, border-color 0.25s ease;
      animation: revealUp 0.55s cubic-bezier(0.22,1,0.36,1) both;
      position: relative;
      overflow: hidden;
    }

    .amenity-card-modern:hover {
      transform: translateY(-4px);
      box-shadow: 0 20px 40px var(--shadow-warm);
      border-color: var(--gold-border);
    }

    .interactive-tilt {
      --mx: 50%;
      --my: 50%;
      transform-style: preserve-3d;
    }

    .amenity-card-modern:hover {
      transform: translateY(-4px);
      box-shadow: 0 18px 28px rgba(17, 48, 67, 0.13);
    }

    .amenity-icon-modern {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      background: linear-gradient(145deg, #f4eee4 0%, #d5ebf8 100%);
      color: #1e4f6b;
      display: grid;
      place-items: center;
      margin-bottom: 11px;
    }

    .nearby-grid-modern {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 14px;
    }

    .nearby-card-modern {
      border: 1px solid #d4e2ec;
      border-radius: 16px;
      background: #fff;
      padding: 15px;
      box-shadow: 0 10px 22px rgba(22, 60, 49, 0.06);
      transition: transform 0.22s ease, box-shadow 0.22s ease;
      animation: revealUp 0.52s ease both;
      position: relative;
      overflow: hidden;
      text-decoration: none;
      color: inherit;
    }

    .nearby-thumb {
      width: 100%;
      height: 110px;
      object-fit: cover;
      border-radius: 10px;
      border: 1px solid #dbe8f1;
      margin-bottom: 10px;
    }

    .amenity-card-modern::after,
    .nearby-card-modern::after {
      content: '';
      position: absolute;
      inset: 0;
      transform: translateX(-120%);
      background: linear-gradient(100deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0.45) 50%, rgba(255, 255, 255, 0) 70%);
      pointer-events: none;
      opacity: 0;
    }

    .amenity-card-modern:hover::after,
    .nearby-card-modern:hover::after {
      opacity: 1;
      animation: softShimmer 0.95s ease;
    }

    .nearby-card-modern:hover {
      transform: translateY(-4px);
      box-shadow: 0 18px 28px rgba(17, 48, 67, 0.12);
    }

    .facilities-highlight-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: center;
      margin: 0 auto 20px;
      max-width: 980px;
    }

    .priority-amenity-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
    }

    .priority-amenity-card {
      border: 1px solid #e4d8c7;
      justify-content: center;
      align-items: center;
      text-align: center;
      border-radius: 14px;
      background: #fbf8f1;
      padding: 12px;
      display: flex;
      align-items: center;
      gap: 10px;
      box-shadow: 0 8px 18px rgba(22, 60, 49, 0.06);
      perspective: 1000px;
      height: 100%;
      min-height: 160px;
      justify-content: center;
      align-items: center;
      text-align: center;
      transition: all 0.6s ease-out;
      position: relative;
    }

    .priority-amenity-card .card-flip-inner {
      width: 100%;
      height: 100%;
      text-align: center;
      position: relative;
      transform-style: preserve-3d;
      transition: transform 0.6s ease-out;
    }

    .priority-amenity-card.flipped .card-flip-inner {
      text-align: center;
      transform: rotateY(180deg);
    }

    .priority-amenity-card:hover .card-flip-inner {
      transform: rotateY(180deg);
    }

    .priority-amenity-card .card-front,
    .priority-amenity-card .card-back {
      position: absolute;
      width: 100%;
      margin: 0 auto;
      height: 100%;
      backface-visibility: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      padding: 12px;
    }

    .priority-amenity-card .card-front {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #fffdf8;
      flex-direction: row;
      justify-content: flex-start;
    }

    .priority-amenity-card .card-back {
      background: linear-gradient(135deg, #173d34 0%, #0f2b24 100%);
      color: #ffffff;
      transform: rotateY(180deg);
      padding: 16px;
      text-align: center;
    }

    .priority-amenity-card .card-back p {
      margin: 0;
      font-size: 14px;
      line-height: 1.5;
      font-weight: 500;
    }

    .priority-amenity-card h3 {
      margin: 0;
      font-size: 15px;
      color: #173d34;
      line-height: 1.3;
    }

    .priority-amenity-icon {
      width: 34px;
      height: 34px;
      display: inline-grid;
      place-items: center;
      border-radius: 10px;
      background: #f4eee4;
      color: #1b5f4a;
      flex-shrink: 0;
    }

    .facility-expand {
      margin-top: 16px;
      border: 1px solid #d6e3ec;
      border-radius: 14px;
      background: #fff;
      padding: 12px;
    }

    .facility-expand summary {
      cursor: pointer;
      font-weight: 800;
      color: #163c31;
      list-style: none;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }

    .gallery-showcase-actions {
      margin-top: 18px;
      display: flex;
      justify-content: center;
    }

    .faq-list {
      display: grid;
      gap: 10px;
    }

    .faq-item {
      border: 1px solid #d7e4ee;
      border-radius: 12px;
      background: #fff;
      padding: 12px;
    }

    .faq-item summary {
      font-weight: 800;
      color: #1a3f30;
      cursor: pointer;
    }

    .faq-item p {
      margin: 8px 0 0;
      color: #4a6a5a;
      font-weight: 600;
      font-size: 14px;
      line-height: 1.55;
    }

    .map-shell {
      border: 1px solid #e4d8c7;
      border-radius: 18px;
      overflow: hidden;
      box-shadow: 0 14px 30px rgba(15, 36, 52, 0.10);
      background: #fff;
      position: relative;
    }

    .map-shell iframe {
      width: 100%;
      min-height: 400px;
      border: 0;
      display: block;
    }

    .map-info-card {
      position: absolute;
      left: 14px;
      bottom: 14px;
      max-width: min(420px, calc(100% - 28px));
      display: grid;
      gap: 4px;
      padding: 10px 12px;
      border-radius: 12px;
      border: 1px solid rgba(210, 222, 233, 0.95);
      background: rgba(255, 255, 255, 0.95);
      box-shadow: 0 8px 20px rgba(15, 36, 52, 0.16);
      backdrop-filter: blur(4px);
    }

    .map-info-card strong {
      font-size: 14px;
      line-height: 1.35;
      color: #163f32;
      font-weight: 800;
    }

    .map-info-card span {
      font-size: 12px;
      line-height: 1.4;
      color: #4a6a5a;
      font-weight: 600;
    }

    .facility-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(280px, 360px));
      gap: 14px 22px;
      align-items: start;
      justify-content: center;
      width: 100%;
      margin: 0 auto;
    }

    .facility-group {
      padding: 6px 8px;
      text-align: left;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      margin-bottom: 22px;
      animation: revealUp 0.45s ease both;
      min-width: 0;
    }

    .facility-title {
      margin: 0 0 9px;
      color: #163f32;
      font-size: 17px;
      line-height: 1.2;
      font-family: 'Fraunces', serif;
      white-space: normal;
      overflow: visible;
      text-overflow: clip;
      min-width: 0;
    }

    .facility-title-row {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 9px;
      margin: 0 0 10px;
      flex-wrap: nowrap;
      min-width: 0;
    }

    .facility-title-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #1b5f4a;
      flex-shrink: 0;
    }

    .facility-title-icon svg {
      width: 20px;
      height: 20px;
      stroke-width: 2;
    }

    .facility-list {
      margin: 0;
      padding: 0;
      list-style: none;
      display: grid;
      gap: 6px;
      width: 100%;
      justify-items: start;
    }

    .facility-item {
      display: flex;
      align-items: flex-start;
      justify-content: flex-start;
      gap: 8px;
      color: #335b72;
      font-size: 14px;
      line-height: 1.5;
      font-weight: 700;
      text-align: left;
      width: 100%;
    }

    .facility-item svg {
      margin-top: 2px;
      color: #1f6f4b;
      flex-shrink: 0;
      width: 13px;
      height: 13px;
    }

    .travel-guide-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
      margin-bottom: 18px;
    }

    .travel-guide-card {
      background: #fff;
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 24px;
      position: relative;
      overflow: hidden;
      transition: box-shadow 0.2s ease, transform 0.2s ease;
    }

    .travel-guide-card:hover {
      box-shadow: 0 6px 28px rgba(30, 58, 95, 0.1);
      transform: translateY(-2px);
    }

    .travel-guide-card::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      height: 3.5px;
      border-radius: 18px 18px 0 0;
    }

    .travel-stripe-teal::after {
      background: linear-gradient(90deg, #1D7A6B, #55B8A8);
    }

    .travel-stripe-amber::after {
      background: linear-gradient(90deg, #B87020, #E8A840);
    }

    .travel-stripe-purple::after {
      background: linear-gradient(90deg, #5040A0, #8070C8);
    }

    .travel-stripe-navy::after {
      background: linear-gradient(90deg, #1e3a5f, #3A70A8);
    }

    .travel-stripe-green::after {
      background: linear-gradient(90deg, #1A6840, #38A870);
    }

    .guide-card-head {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
    }

    .guide-icon-circle {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .guide-icon-teal { background: var(--teal-light); color: var(--teal); }
    .guide-icon-amber { background: var(--amber-light); color: var(--amber); }
    .guide-icon-purple { background: var(--purple-light); color: var(--purple); }
    .guide-icon-navy { background: var(--blue-soft); color: var(--navy); }
    .guide-icon-green { background: var(--green-light); color: var(--green); }

    .guide-card-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--navy);
      line-height: 1.25;
    }

    .guide-card-subtitle {
      font-size: 11px;
      color: var(--muted);
      margin-top: 2px;
    }

    .guide-card-note {
      font-size: 11px;
      color: var(--muted);
      font-style: italic;
      margin-top: 14px;
      line-height: 1.55;
      padding-top: 12px;
      border-top: 1px solid var(--border);
    }

    .guide-card-note-center {
      text-align: center;
    }

    .travel-time-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .travel-time-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 9px 13px;
      border-radius: 10px;
      background: #F6F9FC;
      border: 1px solid var(--border);
    }

    .travel-time-highlight {
      background: var(--teal-light);
      border-color: var(--teal-border);
    }

    .travel-row-name {
      font-size: 12.5px;
      font-weight: 500;
      color: var(--navy);
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
    }

    .travel-row-time {
      font-size: 12.5px;
      font-weight: 700;
      color: var(--teal);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .travel-time-highlight .travel-row-time {
      color: var(--navy);
    }

    .travel-badge {
      font-size: 9px;
      font-weight: 700;
      background: var(--teal);
      color: white;
      padding: 2px 6px;
      border-radius: 4px;
      letter-spacing: 0.04em;
      flex-shrink: 0;
    }

    .travel-chip-stack {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .travel-info-chip {
      display: flex;
      gap: 10px;
      padding: 11px 13px;
      background: var(--amber-light);
      border: 1px solid var(--amber-border);
      border-radius: 11px;
      align-items: flex-start;
      color: #6B4010;
      font-size: 12.5px;
      line-height: 1.5;
      font-weight: 500;
    }

    .travel-info-chip strong {
      color: var(--amber);
    }

    .travel-list {
      display: flex;
      flex-direction: column;
      gap: 9px;
    }

    .travel-list-item {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 12.5px;
      color: #2A4060;
      line-height: 1.5;
    }

    .travel-list-item strong {
      color: var(--navy);
      font-weight: 600;
      display: block;
    }

    .travel-list-item span:not(.travel-list-icon) {
      font-size: 11px;
      color: var(--muted);
      display: block;
      margin-top: 1px;
    }

    .travel-list-icon {
      width: 26px;
      height: 26px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-size: 13px;
      margin-top: 1px;
    }

    .travel-list-icon-purple { background: var(--purple-light); }
    .travel-list-icon-navy { background: var(--blue-soft); }

    .travel-food-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .travel-food-chip {
      background: #F6F9FC;
      border: 1px solid var(--border);
      border-radius: 10px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12.5px;
      font-weight: 500;
      color: var(--navy);
    }

    .travel-food-chip-wide {
      grid-column: span 2;
      background: var(--green-light);
      border-color: var(--green-border);
      color: var(--green);
    }

    .travel-tip-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 9px;
    }

    .travel-tip-card {
      display: flex;
      gap: 10px;
      align-items: flex-start;
      background: #F6F9FC;
      border: 1px solid var(--border);
      border-radius: 11px;
      padding: 11px 12px;
      color: #2A4060;
      font-size: 12px;
      line-height: 1.45;
      font-weight: 500;
    }

    .travel-tip-icon {
      width: 28px;
      height: 28px;
      border-radius: 9px;
      background: var(--amber-light);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-size: 13px;
    }

    .travel-itinerary-grid {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 10px;
    }

    .itinerary-step {
      border-radius: 12px;
      padding: 14px 14px 12px;
      text-align: center;
      border: 1px solid var(--border);
      min-width: 0;
    }

    .itinerary-step-teal {
      background: var(--teal-light);
      border-color: var(--teal-border);
    }

    .itinerary-step-soft {
      background: #F6F9FC;
      border-color: var(--border);
    }

    .itinerary-emoji {
      font-size: 22px;
      margin-bottom: 6px;
    }

    .itinerary-time {
      font-size: 10px;
      font-weight: 700;
      color: var(--teal);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin-bottom: 4px;
    }

    .itinerary-step-soft .itinerary-time {
      color: var(--muted);
    }

    .itinerary-title {
      font-size: 12px;
      font-weight: 600;
      color: var(--navy);
      line-height: 1.4;
    }

    .itinerary-copy {
      font-size: 11px;
      color: var(--muted);
      margin-top: 4px;
      line-height: 1.4;
    }

    .travel-itinerary-card {
      margin-top: 18px;
    }

    .travel-guide-grid-second {
      margin-bottom: 18px;
    }

    @media (hover: hover) and (pointer: fine) {
      .amenity-card-modern.interactive-tilt:hover,
      .nearby-card-modern.interactive-tilt:hover {
        transform: translateY(-6px) rotateX(2.2deg) rotateY(-2.2deg);
        box-shadow: 0 20px 30px rgba(17, 48, 67, 0.16);
      }

      .interactive-tilt::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at var(--mx) var(--my), rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0) 46%);
        opacity: 0;
        transition: opacity 0.24s ease;
        pointer-events: none;
      }

      .interactive-tilt:hover::before {
        opacity: 1;
      }
    }

    .mobile-scroll-card {
      opacity: 1;
      transform: translateY(0);
      transition: opacity 0.46s ease, transform 0.46s cubic-bezier(0.2, 0.7, 0.2, 1);
    }

    .booking-layout-modern {
      display: grid;
      grid-template-columns: minmax(320px, 0.9fr) minmax(380px, 1.1fr);
      gap: 14px;
    }

    .urgency-banner {
      margin: 0 auto 12px;
      width: fit-content;
      border-radius: 999px;
      border: 1px solid #dfd1bd;
      background: linear-gradient(145deg, #f4eee4 0%, #dfd1bd 100%);
      color: #1b5f4a;
      font-weight: 800;
      font-size: 12px;
      letter-spacing: 0.3px;
      padding: 7px 12px;
    }

    .availability-indicator {
      margin: 0;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      color: #215942;
      font-weight: 700;
      font-size: 12px;
    }

    .booking-success-screen {
      display: grid;
      place-items: center;
      padding-top: 8px;
      /* The console rail is wide; the confirmation stays a calm centred card. */
      width: min(720px, 100%);
      margin: 0 auto;
    }

    .booking-success-card {
      width: min(760px, 100%);
      border: 1px solid var(--teal-border);
      border-radius: 22px;
      background: linear-gradient(180deg, var(--teal-light) 0%, #ffffff 100%);
      box-shadow: 0 16px 30px rgba(29, 122, 107, 0.12);
      padding: 24px;
      display: grid;
      gap: 16px;
    }

    .booking-success-label {
      margin: 0;
      color: var(--teal);
      font-weight: 800;
      font-size: 12px;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }

    .booking-success-title {
      margin: 0;
      color: var(--navy);
      font-size: 26px;
      line-height: 1.2;
    }

    .booking-summary-card {
      border: 1px solid var(--teal-border);
      border-radius: 18px;
      background: var(--teal-light);
      padding: 18px;
      display: grid;
      gap: 14px;
    }

    .booking-summary-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .booking-summary-pill {
      display: inline-flex;
      align-items: center;
      min-height: 30px;
      padding: 6px 12px;
      border-radius: 999px;
      background: #ffffff;
      color: var(--navy);
      border: 1px solid var(--teal-border);
      font-size: 12px;
      font-weight: 700;
    }

    .booking-success-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }

    .booking-wrap {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
    }

    .section-eyebrow {
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.14em;
      color: var(--teal);
      text-transform: uppercase;
      text-align: center;
      margin-bottom: 8px;
    }

    .section-sub {
      font-size: 13px;
      color: var(--text-muted);
      text-align: center;
      margin-bottom: 24px;
      line-height: 1.6;
    }

    .booking-field {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .booking-field label {
      font-size: 11px;
      font-weight: 600;
      color: var(--navy);
      letter-spacing: 0.04em;
      text-transform: uppercase;
    }

    .booking-field label .req {
      color: var(--red);
      margin-left: 2px;
    }

    .booking-field .err-msg {
      display: none;
      font-size: 11px;
      color: var(--red);
      font-weight: 500;
      line-height: 1.35;
    }

    .children-age-note {
      margin-top: 7px;
      padding: 7px 9px;
      border-radius: 8px;
      background: #fff8ec;
      border: 1px solid #ead8b9;
      color: #766044;
      font-size: 11px;
      line-height: 1.35;
      font-weight: 700;
    }

    .booking-field.has-error .err-msg {
      display: block;
    }

    .stay-summary {
      background: linear-gradient(180deg, #fbf7ef 0%, #f3eee5 100%);
      border: 1px solid #dfd1bd;
      border-radius: 14px;
      padding: 16px;
      margin-bottom: 18px;
      box-shadow: 0 12px 28px rgba(48, 39, 27, 0.07);
      display: block;
      grid-template-columns: none;
      gap: 0;
    }

    .submit-btn {
      width: 100%;
      padding: 15px;
      border: none;
      border-radius: 12px;
      background: linear-gradient(135deg, var(--navy-dark) 0%, var(--teal) 100%);
      color: white;
      font-family: 'Manrope', sans-serif;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      letter-spacing: 0.3px;
      transition: all 0.28s cubic-bezier(0.22,1,0.36,1);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      box-shadow: 0 6px 16px var(--shadow-warm);
    }

    .submit-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 14px 28px var(--shadow-warm);
    }

    .submit-btn:active {
      transform: translateY(0);
    }

    .success-screen {
      padding: 40px 28px;
      text-align: center;
    }

    .success-icon {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: var(--teal-light);
      border: 2px solid var(--teal-border);
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 18px;
      font-size: 26px;
      color: var(--teal);
    }

    .success-title {
      font-family: 'Playfair Display', serif;
      font-size: 24px;
      color: var(--navy);
      margin-bottom: 8px;
    }

    .success-sub {
      font-size: 13px;
      color: var(--text-muted);
      line-height: 1.7;
      margin-bottom: 22px;
    }

    .success-detail {
      background: var(--teal-light);
      border: 1.5px solid var(--teal-border);
      border-radius: 10px;
      padding: 14px 16px;
      margin: 16px 0;
      text-align: left;
    }

    .sd-row {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      margin-bottom: 5px;
      color: var(--text-muted);
    }

    .sd-row:last-child {
      margin-bottom: 0;
    }

    .sd-row strong {
      color: var(--navy);
    }

    .success-actions {
      display: flex;
      gap: 10px;
      justify-content: center;
      flex-wrap: wrap;
    }

    .btn-wa {
      display: flex;
      align-items: center;
      gap: 7px;
      background: #1f6a56;
      color: white;
      border: none;
      border-radius: 9px;
      padding: 12px 22px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      text-decoration: none;
    }

    .btn-wa:hover {
      background: #1fba5a;
    }

    .btn-secondary {
      display: flex;
      align-items: center;
      gap: 7px;
      background: var(--teal-light);
      color: var(--teal);
      border: 1.5px solid var(--teal-border);
      border-radius: 9px;
      padding: 12px 22px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
    }

    .booking-success-whatsapp {
      background: var(--teal);
      color: #ffffff;
      border: none;
    }

    .booking-success-reset {
      background: #ffffff;
      color: var(--navy);
      border: 1px solid var(--border);
    }

    .booking-submit-btn {
      position: relative;
      overflow: hidden;
      isolation: isolate;
    }

    .booking-submit-btn.is-loading {
      opacity: 0.9;
      pointer-events: none;
      filter: saturate(0.9);
    }

    .booking-submit-btn.is-loading::after {
      content: '';
      position: absolute;
      right: 12px;
      top: 50%;
      width: 14px;
      height: 14px;
      margin-top: -7px;
      border: 2px solid rgba(255, 255, 255, 0.45);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spinLoader 0.7s linear infinite;
    }

    .booking-submit-btn.is-success {
      box-shadow: 0 0 0 0 rgba(60, 176, 125, 0.45);
      animation: successPulse 0.9s ease;
    }

    @keyframes spinLoader {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes successPulse {
      0% { box-shadow: 0 0 0 0 rgba(60, 176, 125, 0.45); }
      100% { box-shadow: 0 0 0 14px rgba(60, 176, 125, 0); }
    }

    .slot-grid-modern {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 8px;
    }

    .booking-pulse-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #1d6650;
      box-shadow: 0 0 0 0 rgba(43, 143, 89, 0.45);
      animation: pulseDot 1.8s ease-out infinite;
    }

    @keyframes pulseDot {
      0% { box-shadow: 0 0 0 0 rgba(43, 143, 89, 0.45); }
      70% { box-shadow: 0 0 0 10px rgba(43, 143, 89, 0); }
      100% { box-shadow: 0 0 0 0 rgba(43, 143, 89, 0); }
    }

    .admin-availability-shell {
      border: 1px solid #e0d4c0;
      border-radius: 14px;
      padding: 14px;
      background: linear-gradient(180deg, #ffffff 0%, #fbf8f1 100%);
    }

    .admin-availability-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
      flex-wrap: wrap;
    }

    .admin-legend {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      font-size: 12px;
      font-weight: 700;
      color: #4a6a5a;
    }

    .admin-legend-chip {
      border-radius: 999px;
      padding: 6px 10px;
      border: 1px solid #d5e0e8;
      background: #fff;
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .admin-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      display: inline-block;
    }

    .admin-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
      gap: 10px;
    }

    .admin-day-card {
      border: 1px solid #dfd1bd;
      border-radius: 12px;
      padding: 10px;
      background: #fff;
      transition: transform 0.18s ease, box-shadow 0.18s ease;
    }

    .admin-day-card:hover {
      transform: translateY(-1px);
      box-shadow: 0 8px 16px rgba(22, 60, 49, 0.08);
    }

    .admin-day-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
      gap: 8px;
    }

    .admin-day-date {
      font-weight: 800;
      color: #1b5f4a;
      font-size: 13px;
      line-height: 1.2;
    }

    .admin-state-pill {
      padding: 4px 8px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.2px;
      border: 1px solid;
    }

    .admin-state-pill.available {
      background: #f0faf4;
      color: #1f6a39;
      border-color: #cae7d5;
    }

    .admin-state-pill.unavailable {
      background: #fdeee9;
      color: #8a3f2f;
      border-color: #edd4cb;
    }

    .admin-day-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }

    .admin-action-btn {
      border-radius: 10px;
      border: 1px solid #d6e1e9;
      background: #fff;
      font-size: 12px;
      font-weight: 800;
      padding: 8px 8px;
      cursor: pointer;
      transition: transform 0.15s ease, box-shadow 0.15s ease;
    }

    .admin-action-btn:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 12px rgba(22, 60, 49, 0.08);
    }

    .admin-action-btn.available {
      color: #1f6a39;
      border-color: #cae7d5;
      background: #effbf3;
    }

    .admin-action-btn.unavailable {
      color: #8a3f2f;
      border-color: #edd4cb;
      background: #fff3ef;
    }

    .admin-action-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      transform: none;
      box-shadow: none;
    }

    .admin-page-layer {
      position: fixed;
      inset: 0;
      z-index: 95;
      background: linear-gradient(180deg, #eaf3f9 0%, #f4eee4 48%, #fdfaf3 100%);
      overflow: auto;
    }

    .admin-page-inner {
      width: min(1480px, 100%);
      margin: 0 auto;
      min-height: 100vh;
      padding: 18px;
      display: grid;
      gap: 14px;
    }

    .admin-toolbar {
      position: sticky;
      top: 0;
      z-index: 2;
      border: 1px solid #e0d4c0;
      border-radius: 14px;
      background: #ffffff;
      padding: 14px;
      box-shadow: 0 14px 26px rgba(15, 36, 52, 0.1);
      display: grid;
      gap: 10px;
    }

    .admin-toolbar-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .admin-toolbar-grid {
      display: grid;
      grid-template-columns: minmax(260px, 1fr) auto auto;
      gap: 8px;
      align-items: center;
    }

    .admin-content-grid {
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 14px;
      align-items: start;
    }

    .admin-card {
      border: 1px solid #e0d4c0;
      border-radius: 14px;
      padding: 14px;
      background: #ffffff;
      box-shadow: 0 12px 22px rgba(22, 60, 49, 0.08);
    }

    .admin-bookings-list {
      display: grid;
      gap: 8px;
      max-height: calc(100vh - 260px);
      overflow: auto;
      padding-right: 4px;
    }

    .admin-booking-item {
      border: 1px solid #dfd1bd;
      border-radius: 10px;
      padding: 10px;
      background: #fff;
    }

    @media (max-width: 900px) {
      .hero-grid { grid-template-columns: 1fr !important; }
      .hero-image { min-height: 300px; }
      .logo-frame { width: 84px; height: 84px; }
      .booking-panel { border-radius: 16px; padding: 16px; }
      .booking-layout { grid-template-columns: 1fr; }
      .stay-summary { grid-template-columns: 1fr; }
      .date-row { grid-template-columns: 1fr; }
      .booking-title { font-size: 24px; }
      .hero-content { padding: 22px 18px; }
      .hero-media-col { padding: 10px 10px 8px; }
      .header-actions { gap: 8px; }
      .header-action-btn { min-height: 38px; padding: 0 12px; font-size: 12px; }
      .admin-content-grid { grid-template-columns: 1fr; }
      .admin-toolbar-grid { grid-template-columns: 1fr; }
      .admin-page-inner { padding: 12px; }
      .admin-grid { grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); }
      .slot-grid-modern { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .booking-layout-modern form > div { grid-template-columns: 1fr !important; }
      .section-subtitle { font-size: 15px; }
      .facility-grid { grid-template-columns: repeat(2, minmax(280px, 420px)); }
      .facilities-inner { width: 100%; }
      .policy-inner { width: 100%; }
      .about-layout { grid-template-columns: 1fr; }
      .policy-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .house-rules-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .overview-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .why-grid,
      .priority-amenity-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .room-grid,
      .booking-layout-modern { grid-template-columns: 1fr; }
    }

    @media (max-width: 1200px) {
      .facility-grid {
        grid-template-columns: repeat(2, minmax(260px, 1fr));
      }

      .overview-stats {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    @media (max-width: 768px) {
      .scroll-progress-bar {
        height: 2px;
      }

      .topbar-wrap {
        padding: 10px 12px;
        flex-direction: column;
        align-items: stretch;
        min-height: 0;
      }

      .brand-wrap {
        width: 100%;
      }

      .header-actions {
        width: 100%;
        justify-content: flex-start;
        gap: 6px;
        margin-top: 2px;
      }

      .header-actions .header-action-btn {
        flex: 1 1 calc(50% - 3px);
        min-height: 36px;
        padding: 0 11px;
        font-size: 13px;
      }

      .brand-name {
        font-size: 18px;
      }

      .brand-tag {
        font-size: 10px;
        letter-spacing: 0.9px;
      }

      .section-shell.amenities,
      .section-shell.nearby,
      .section-shell.booking {
        padding-left: 14px !important;
        padding-right: 14px !important;
      }

      .section-shell.amenities { padding-top: 62px !important; }
      .section-shell.nearby { padding-top: 56px !important; }
      .section-shell.booking { padding-top: 58px !important; }

      .section-title {
        margin-top: 6px;
        margin-bottom: 6px;
        font-size: clamp(26px, 8vw, 34px);
        background: linear-gradient(140deg, #0f2b22 0%, #1b5f4a 65%, #1f6a56 100%);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .section-subtitle {
        font-size: 14px;
        margin-bottom: 18px;
      }

      .booking-layout-modern {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .hero-trust-item { font-size: 11px; }

      .house-rules-grid { grid-template-columns: 1fr; }

      .rule-benefit-card {
        width: 100%;
      }

      .overview-stats,
      .why-grid,
      .priority-amenity-grid,
      .room-grid {
        grid-template-columns: 1fr;
      }

      .price-strip {
        grid-template-columns: 1fr;
      }

      .facility-grid {
        grid-template-columns: minmax(0, 1fr);
      }

      .facility-group {
        padding: 6px 6px 8px;
      }

      .facility-title {
        font-size: 17px;
      }

      .facility-title-icon {
        width: 26px;
        height: 26px;
      }

      .amenity-card-modern {
        border-radius: 14px;
        padding: 14px;
        background: linear-gradient(160deg, rgba(255, 255, 255, 0.96) 0%, rgba(243, 250, 255, 0.94) 100%);
        backdrop-filter: blur(4px);
        border-color: rgba(186, 210, 225, 0.6);
        box-shadow: 0 10px 20px rgba(17, 48, 67, 0.08);
      }

      .amenity-card-modern,
      .nearby-card-modern {
        animation: none;
      }

      .nearby-card-modern {
        border-radius: 16px;
        padding: 0;
        background: #ffffff;
      }

      .nearby-content {
        padding: 13px 14px 14px;
        min-height: 0;
      }

      .mobile-scroll-card {
        opacity: 0;
        transform: translateY(26px);
      }

      .mobile-scroll-card.is-visible {
        opacity: 1;
        transform: translateY(0);
      }

      .mobile-scroll-card.is-visible::after {
        opacity: 1;
        animation: softShimmer 0.85s ease;
      }

      .slot-grid-modern {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .day-chip,
      .field,
      .date-input,
      .cta {
        min-height: 44px;
      }

      .booking-checklist {
        gap: 8px;
      }

      .admin-page-inner {
        padding: 10px;
      }

      .admin-toolbar,
      .admin-card {
        border-radius: 12px;
        padding: 12px;
      }

      .toast {
        right: 10px;
        left: 10px;
        bottom: calc(10px + env(safe-area-inset-bottom));
        max-width: none;
      }

      .cta,
      .header-gallery-btn,
      .day-chip {
        transition: transform 0.16s ease, box-shadow 0.16s ease;
      }

      .cta:active,
      .header-gallery-btn:active,
      .day-chip:active {
        transform: translateY(1px) scale(0.985);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      * {
        animation-duration: 0.001ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001ms !important;
        scroll-behavior: auto !important;
      }
    }

    @media (max-width: 560px) {
      .logo-frame { width: 72px; height: 72px; }
      .brand-name { font-size: 17px; }
      .brand-tag { font-size: 9px; letter-spacing: 0.8px; padding: 4px 8px; }
      .header-actions {
        gap: 6px;
        flex-direction: column;
        align-items: stretch;
      }
      .header-actions .header-action-btn {
        width: 100%;
        flex: 1 1 auto;
      }
      .slot-grid-modern { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .section-title { font-size: 30px; }
      .booking-checklist { flex-direction: column; align-items: flex-start; }
      .about-panel { padding: 14px; }
      .policy-card { padding: 14px; }
    }

    :root {
      --ink: #11231d;
      --muted: #6b746f;
      --deep: #173d34;
      --line: #e4d8c7;
      --accent-green: #1f6a56;
      --accent-warm: #a66f2f;
      --light-blue: #f7f1e8;
      --light-green: #f4eee4;
      --light-gold: #fbf2e5;
      --soft-shadow: 0 8px 22px rgba(53, 43, 30, 0.06);
      --mid-shadow: 0 14px 30px rgba(53, 43, 30, 0.10);
      --heavy-shadow: 0 22px 44px rgba(53, 43, 30, 0.14);
    }

    .site-header {
      position: sticky;
      top: 0;
      z-index: 40;
      box-shadow: var(--soft-shadow);
      background: rgba(255, 253, 248, 0.98);
    }

    .section-shell {
      border-top: 1px solid #e8ddcd;
      scroll-margin-top: 96px;
    }

    .section-title {
      color: var(--deep);
      font-size: clamp(32px, 4vw, 36px);
    }

    .section-subtitle {
      color: var(--muted);
      font-size: 16px;
      line-height: 1.6;
      white-space: normal;
      overflow: visible;
      text-wrap: pretty;
      overflow-wrap: anywhere;
      word-break: normal;
    }

    a {
      color: var(--deep);
      transition: color 0.3s ease;
    }

    a:hover {
      color: var(--accent-warm);
    }

    .cta,
    .header-action-btn {
      min-height: 50px;
      border-radius: 8px;
    }

    .cta {
      font-size: 16px;
      font-weight: 700;
    }

    .cta:hover {
      transform: translateY(-2px);
      box-shadow: var(--mid-shadow);
    }

    .hero-trust-banner {
      margin-top: 20px;
      display: flex;
      justify-content: center;
      gap: 30px;
      flex-wrap: wrap;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.34);
      border-radius: 14px;
      padding: 12px 16px;
      backdrop-filter: blur(4px);
    }

    .hero-trust-item {
      border: 0;
      background: transparent;
      padding: 0;
      color: #fff;
      display: inline-flex;
      align-items: center;
      gap: 12px;
    }

    .hero-trust-item strong {
      display: block;
      font-size: 14px;
      line-height: 1.15;
      color: #fff;
    }

    .hero-trust-item small {
      display: block;
      font-size: 12px;
      line-height: 1.35;
      color: rgba(255, 255, 255, 0.9);
    }

    .hero-trust-icon {
      color: var(--accent-warm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .comparison-grid {
      display: grid;
      grid-template-columns: 0.8fr 1fr 1fr 1fr;
      border: 1px solid #dfd1bd;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: var(--soft-shadow);
    }

    .comparison-head,
    .comparison-cell {
      padding: 14px;
      border-bottom: 1px solid #f4eee4;
      font-size: 14px;
      line-height: 1.5;
    }

    .comparison-head {
      font-weight: 800;
      color: #173d34;
      background: #fdfaf3;
    }

    .comparison-cell {
      color: #36576c;
      font-weight: 700;
    }

    .comparison-head.hotel,
    .comparison-cell.hotel { background: #f9f5ed; }
    .comparison-head.homestay,
    .comparison-cell.homestay { background: #f0faf4; }
    .comparison-head.benefit,
    .comparison-cell.benefit {
      background: #fff8e1;
      position: relative;
      z-index: 1;
    }
    .comparison-cell.benefit { box-shadow: inset 0 0 0 1px rgba(212, 135, 76, 0.25); }

    .included-benefits-section {
      background:
        linear-gradient(180deg, #fbf7ef 0%, #f7efe3 100%);
      border-top: 1px solid rgba(217, 202, 181, 0.55);
      border-bottom: 1px solid rgba(217, 202, 181, 0.55);
    }

    .included-benefits-section .section-label {
      color: #a17642;
      letter-spacing: 1.8px;
    }

    .included-benefits-section .section-title {
      color: #163f32;
      font-size: clamp(30px, 4vw, 46px);
      letter-spacing: 0;
      background: none;
      -webkit-background-clip: initial;
      background-clip: initial;
    }

    .included-benefits-section .section-subtitle {
      color: #56645d;
      max-width: 760px;
      margin-bottom: 32px;
    }

    .included-benefits-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      max-width: 1180px;
      margin: 0 auto;
    }

    .priority-amenity-card {
      min-height: 188px;
      padding: 24px 20px 22px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      gap: 10px;
      text-align: center;
      background: linear-gradient(180deg, rgba(255, 254, 251, 0.98) 0%, rgba(250, 247, 241, 0.98) 100%);
      border: 1px solid #e4d8c7;
      border-radius: 8px;
      box-shadow: 0 10px 22px rgba(52, 43, 31, 0.06);
      transition: transform 0.24s ease, box-shadow 0.24s ease, border-color 0.24s ease, background 0.24s ease;
      position: relative;
      overflow: hidden;
      cursor: pointer;
    }

    .priority-amenity-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(186, 132, 67, 0.08), rgba(186, 132, 67, 0));
      opacity: 0;
      transition: opacity 0.24s ease;
      pointer-events: none;
    }

    .priority-amenity-card:hover {
      transform: translateY(-4px);
      border-color: #cba976;
      box-shadow: 0 16px 30px rgba(52, 43, 31, 0.10);
      background: #fffdf8;
    }

    .priority-amenity-card:hover::before {
      opacity: 1;
    }

    .priority-amenity-icon {
      width: 48px;
      height: 48px;
      display: inline-grid;
      place-items: center;
      flex: 0 0 auto;
      margin: 0 0 4px;
      border-radius: 999px;
      color: #a66f2f;
      background: #fbf2e5;
      border: 1px solid #ead9bf;
      position: relative;
      z-index: 1;
    }

    .priority-amenity-icon svg {
      stroke-width: 1.8;
    }

    .priority-amenity-card h3 {
      margin: 0;
      color: #163f32;
      font-family: 'Manrope', sans-serif;
      font-size: 16px;
      line-height: 1.25;
      font-weight: 800;
      letter-spacing: 0;
      position: relative;
      z-index: 1;
    }

    .priority-amenity-card p {
      margin: 0;
      color: #56645d;
      font-size: 13.5px;
      line-height: 1.55;
      font-weight: 600;
      max-width: 210px;
      position: relative;
      z-index: 1;
    }

    .nearby-grid-modern {
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 18px;
    }

    .nearby-card-modern {
      min-height: 0;
      border-radius: 18px;
      box-shadow: 0 10px 28px rgba(15, 30, 45, 0.10);
      border: 1px solid #e2e7ec;
      background: #ffffff;
      display: flex;
      flex-direction: column;
      gap: 0;
      padding: 0;
      overflow: hidden;
      transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
    }

    .nearby-card-modern:hover {
      transform: translateY(-6px);
      border-color: #dfd1bd;
      box-shadow: 0 16px 34px rgba(14, 29, 44, 0.16);
    }

    .nearby-thumb {
      width: 100%;
      aspect-ratio: 16 / 9;
      object-fit: cover;
      object-position: center;
      border-radius: 0;
      border: 0;
      background: #f4eee4;
      opacity: 1;
      margin-bottom: 0;
      transition: transform 0.45s ease;
    }

    .nearby-card-modern:hover .nearby-thumb {
      transform: scale(1.04);
    }

    .nearby-content {
      padding: 14px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-height: 150px;
      background: #ffffff;
    }

    .nearby-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      width: fit-content;
      background: #f9f5ed;
      border: 1px solid #e0e6ed;
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 12px;
      font-weight: 700;
      color: #4a6a5a;
    }

    .nearby-title {
      margin: 0;
      font-weight: 800;
      color: #0f2b22;
      font-size: clamp(19px, 2.2vw, 21px);
      line-height: 1.28;
      font-family: 'Fraunces', serif;
    }

    .nearby-copy {
      margin: 0;
      color: #4a7060;
      font-size: 14px;
      line-height: 1.6;
    }

    .nearby-link {
      margin-top: auto;
      display: inline-flex;
      color: #1f6a56;
      font-weight: 800;
      font-size: 13px;
      letter-spacing: 0.2px;
      transition: color 0.2s ease;
    }

    .nearby-card-modern:hover .nearby-link {
      color: #163c31;
    }

    .rules-category.timing {
      --rules-accent: #7f6a3d;
    }

    .rules-category.culture {
      --rules-accent: #2f6f56;
    }

    .rules-category.security {
      --rules-accent: #9a6530;
    }

    .rule-benefit-card {
      width: 100%;
      box-shadow: 0 8px 18px rgba(53, 43, 30, 0.05);
      border-radius: 8px;
      padding: 16px;
      cursor: pointer;
    }

    .rule-benefit-icon {
      width: 38px;
      height: 38px;
      border: 1px solid color-mix(in srgb, var(--rules-accent) 20%, #ffffff 80%);
      color: var(--rules-accent);
      background: color-mix(in srgb, var(--rules-accent) 10%, #ffffff 90%);
    }

    .rule-benefit-title {
      font-size: 15.5px;
      color: #173d34;
    }

    .rule-benefit-desc {
      font-size: 13.5px;
      color: #5b655f;
    }

    .booking-layout-modern {
      grid-template-columns: minmax(340px, 45%) minmax(380px, 55%);
      gap: 20px;
    }

    .field-label {
      margin: 6px 0 -2px;
      font-size: 14px;
      font-weight: 800;
      color: #1A3A52;
    }

    .field,
    .date-input {
      border: 1px solid #cccccc;
      border-radius: 8px;
      min-height: 50px;
      font-size: 15px;
    }

    .field:focus,
    .date-input:focus {
      border-color: #a66f2f;
      box-shadow: 0 0 0 2px rgba(166, 111, 47, 0.16);
    }

    .review-card {
      border-radius: 8px;
      box-shadow: var(--soft-shadow);
      border: 1px solid #e0d4c0;
      padding: 20px;
    }

    .review-card::before {
      height: 4px;
      background: linear-gradient(90deg, #173d34, #a66f2f);
    }

    .review-avatar {
      width: 60px;
      height: 60px;
      border: 2px solid #d8e5ef;
    }

    .review-stay-date {
      margin: 12px 0 0;
      color: #8d9aa3;
      font-size: 12px;
      font-weight: 700;
    }

    .verified-tag {
      background: #e9f7ef;
      color: #2d7a45;
      border-color: #c9e8d3;
    }

    .about-expand {
      border: 1px solid #dde7ee;
      border-radius: 10px;
      padding: 12px 14px;
      background: #fbf8f1;
    }

    .about-expand summary {
      cursor: pointer;
      font-weight: 800;
      color: var(--deep);
      list-style: none;
    }

    @media (max-width: 1024px) {
      .comparison-grid {
        grid-template-columns: 1fr;
      }

      .comparison-head.topic {
        display: none;
      }
    }

    @media (max-width: 768px) {
      .hero-trust-banner {
        gap: 14px;
        padding: 10px;
      }

      .section-shell {
        scroll-margin-top: 84px;
      }

      .hero-trust-item {
        width: 100%;
        justify-content: flex-start;
      }

      .included-benefits-grid,
      .nearby-grid-modern,
      .overview-stats,
      .house-rules-grid,
      .rule-items {
        grid-template-columns: 1fr;
      }

      .booking-layout-modern {
        grid-template-columns: 1fr;
      }

      .map-shell iframe {
        min-height: 330px;
      }

      .map-info-card {
        left: 10px;
        right: 10px;
        bottom: 10px;
        max-width: none;
      }

      .rule-benefit-card {
        width: 100%;
        max-width: none;
      }

      .comparison-head {
        display: none;
      }

      .comparison-cell {
        border-bottom: 0;
      }

      .comparison-cell.topic {
        background: #f5f9ff;
        border-top: 1px solid #e1ebf3;
      }

      .comparison-cell.hotel,
      .comparison-cell.homestay,
      .comparison-cell.benefit {
        border-top: 1px dashed #dfd1bd;
      }
    }

    @keyframes heroRevealUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes floatCard {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }

    @keyframes shimmerSweep {
      from { transform: translateX(-120%); }
      to { transform: translateX(120%); }
    }

    @keyframes fadeInScale {
      from { opacity: 0; transform: scale(0.9); }
      to { opacity: 1; transform: scale(1); }
    }

    @keyframes pulseRing {
      0% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5); }
      70% { box-shadow: 0 0 0 16px rgba(37, 211, 102, 0); }
      100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
    }

    .site-header.is-transparent {
      background: rgba(255, 255, 255, 0.92);
      box-shadow: 0 8px 18px rgba(22, 60, 49, 0.08);
      border-bottom-color: rgba(207, 221, 230, 0.85);
    }

    .site-header.is-transparent .brand-name,
    .site-header.is-transparent .brand-tag,
    .site-header.is-transparent .header-action-btn {
      color: #173d34;
    }

    .site-header.is-transparent .brand-tag,
    .site-header.is-transparent .header-action-btn {
      border-color: #d6e2eb;
      background: rgba(255, 255, 255, 0.9);
    }

    .site-header.is-transparent .header-action-btn.primary {
      background: #1f6a56;
      color: #fff;
      border-color: #1f6a56;
    }

    .site-header.is-transparent .header-action-btn.ghost,
    .site-header.is-transparent .header-action-btn.gallery {
      background: rgba(255, 255, 255, 0.96);
      color: #173d34;
    }

    .site-header.is-solid {
      background: rgba(255, 255, 255, 0.96);
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.08);
    }

    .hero-parallax {
      isolation: isolate;
    }

    .hero-parallax-bg {
      position: absolute;
      inset: -6%;
      background-size: cover;
      background-repeat: no-repeat;
      background-attachment: fixed;
      transform: scale(1.06);
      will-change: transform;
    }

    .hero-gradient-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 100%);
      z-index: 1;
    }

    .hero-reveal {
      opacity: 0;
      animation: heroRevealUp 0.8s ease forwards;
    }

    .hero-tagline { animation-delay: 0.2s; }
    .hero-heading { animation-delay: 0.4s; }
    .hero-subheading { animation-delay: 0.6s; }
    .hero-badges { animation-delay: 0.8s; }
    .hero-cta-row { animation-delay: 1s; }

    .hero-trust-item {
      background: rgba(255, 255, 255, 0.16);
      border: 1px solid rgba(255, 255, 255, 0.36);
      border-radius: 12px;
      padding: 10px 14px;
      backdrop-filter: blur(10px);
      animation: floatCard 3s ease-in-out infinite;
      animation-delay: var(--float-delay, 0s);
    }

    .hero-cta-primary,
    .hero-cta-secondary {
      transition: all 0.3s ease;
      position: relative;
      overflow: hidden;
    }

    .hero-cta-primary::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(120deg, transparent 0%, rgba(255, 255, 255, 0.65) 50%, transparent 100%);
      transform: translateX(-120%);
      pointer-events: none;
    }

    .hero-cta-primary:hover::after {
      animation: shimmerSweep 0.8s ease;
    }

    .hero-cta-secondary:hover {
      transform: scale(1.03);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.22);
    }

    .animate-on-scroll {
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 0.7s ease, transform 0.7s ease;
    }

    .animate-on-scroll.is-visible {
      opacity: 1;
      transform: translateY(0);
    }

    .comparison-cell {
      transition: background 0.25s ease;
    }

    .comparison-grid:has(.comparison-cell.topic:hover) .comparison-cell,
    .comparison-grid:has(.comparison-cell.hotel:hover) .comparison-cell,
    .comparison-grid:has(.comparison-cell.homestay:hover) .comparison-cell,
    .comparison-grid:has(.comparison-cell.benefit:hover) .comparison-cell {
      background: #fdfaf3;
    }

    .comparison-head.homestay,
    .comparison-cell.homestay {
      background: #e7f5ef;
      position: relative;
    }

    .best-choice-ribbon {
      position: absolute;
      top: 8px;
      right: -30px;
      background: #2c7a52;
      color: #fff;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.3px;
      padding: 3px 28px;
      transform: rotate(26deg);
      text-transform: uppercase;
    }

    .priority-amenity-card:hover {
      transform: translateY(-4px);
      border-color: #cba976;
      box-shadow: 0 16px 30px rgba(52, 43, 31, 0.10);
    }

    .priority-amenity-card:hover .priority-amenity-icon {
      animation: iconBounce 0.4s ease;
    }

    @keyframes iconBounce {
      0% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
      100% { transform: translateY(0); }
    }

    .gallery-item-overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.35);
      opacity: 0;
      display: grid;
      place-items: center;
      transition: opacity 0.3s ease;
    }

    .gallery-zoom-icon {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.2);
      border: 1px solid rgba(255, 255, 255, 0.6);
      color: #fff;
      display: grid;
      place-items: center;
      font-size: 24px;
      backdrop-filter: blur(4px);
    }

    .lightbox-layer {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: rgba(0, 0, 0, 0.9);
      display: grid;
      place-items: center;
      animation: fadeInScale 0.35s ease;
    }

    .lightbox-content img {
      max-width: min(92vw, 1200px);
      max-height: 86vh;
      border-radius: 10px;
      box-shadow: 0 14px 40px rgba(0, 0, 0, 0.5);
      object-fit: contain;
      background: #0c2219;
    }

    .lightbox-nav,
    .lightbox-close {
      position: fixed;
      border: 0;
      background: rgba(255, 255, 255, 0.14);
      color: #fff;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      cursor: pointer;
      backdrop-filter: blur(5px);
      display: grid;
      place-items: center;
      font-size: 30px;
      transition: background 0.2s ease;
    }

    .lightbox-nav:hover,
    .lightbox-close:hover {
      background: rgba(255, 255, 255, 0.26);
    }

    .lightbox-nav.prev { left: 16px; top: 50%; transform: translateY(-50%); }
    .lightbox-nav.next { right: 16px; top: 50%; transform: translateY(-50%); }
    .lightbox-close { top: 16px; right: 16px; font-size: 18px; }

    .floating-field {
      position: relative;
    }

    .floating-field label {
      position: absolute;
      left: 12px;
      top: 15px;
      color: #6c8090;
      pointer-events: none;
      transition: all 0.2s ease;
      background: #fff;
      padding: 0 4px;
    }

    .floating-field .field:focus + label,
    .floating-field.has-value label {
      transform: translateY(-1.3rem) scale(0.85);
      color: #1f6a56;
      font-weight: 700;
    }

    .month-picker {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }

    .month-card {
      border: 1px solid #dfd1bd;
      border-radius: 12px;
      padding: 10px;
      background: #fff;
    }

    .month-card h4 {
      margin: 0 0 8px;
      font-size: 14px;
      color: #173d34;
    }

    .month-weekdays,
    .month-grid {
      display: grid;
      grid-template-columns: repeat(7, minmax(0, 1fr));
      gap: 4px;
    }

    .month-weekdays span {
      text-align: center;
      font-size: 11px;
      color: #6b746f;
      font-weight: 700;
    }

    .month-day {
      border: 1px solid #d9e3ea;
      background: #fff;
      border-radius: 8px;
      min-height: 30px;
      font-size: 12px;
      font-weight: 700;
      color: #173d34;
      cursor: pointer;
    }

    .month-day.is-unavailable {
      background: #f2f4f6;
      color: #8a9a92;
      text-decoration: line-through;
      cursor: not-allowed;
    }

    .month-day.is-selected {
      background: #1d6650;
      border-color: #1d6650;
      color: #fff;
    }

    .month-day.is-in-range {
      background: #e6f7f5;
      border-color: #9ad9d2;
      color: #1d6650;
    }

    .month-empty { min-height: 30px; }

    .price-estimator {
      border: 1px solid #cde5e2;
      background: #eefaf8;
      border-radius: 10px;
      padding: 10px 12px;
      color: #1d6650;
      font-weight: 800;
      font-size: 14px;
      animation: heroRevealUp 0.25s ease;
    }

    .review-dots {
      display: none;
      justify-content: center;
      gap: 8px;
      margin-top: 12px;
    }

    .review-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #bfd0de;
    }

    .whatsapp-fab {
      position: fixed;
      right: 18px;
      bottom: 18px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: #1f6a56;
      color: #fff;
      display: grid;
      place-items: center;
      z-index: 85;
      box-shadow: 0 10px 24px rgba(23, 61, 52, 0.28);
      text-decoration: none;
      animation: pulseRing 4s ease infinite;
    }

    .fab-tooltip {
      position: absolute;
      right: 72px;
      white-space: nowrap;
      background: #10212b;
      color: #fff;
      border-radius: 8px;
      padding: 6px 10px;
      font-size: 12px;
      opacity: 0;
      transform: translateX(8px);
      transition: 0.2s ease;
    }

    .whatsapp-fab:hover .fab-tooltip {
      opacity: 1;
      transform: translateX(0);
    }

    .back-to-top {
      position: fixed;
      right: 26px;
      bottom: 90px;
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 0;
      background: #173d34;
      color: #fff;
      font-size: 18px;
      cursor: pointer;
      box-shadow: 0 8px 20px rgba(9, 34, 48, 0.35);
      z-index: 84;
      opacity: 1;
      transform: translateY(0);
      transition: opacity 0.25s ease, transform 0.25s ease;
    }

    .page-loader {
      position: fixed;
      inset: 0;
      z-index: 120;
      background: #fff;
      display: grid;
      place-items: center;
      animation: fadeInScale 0.4s ease;
    }

    .page-loader-logo {
      width: min(220px, 45vw);
      height: auto;
      object-fit: contain;
      background: #fff;
      border-radius: 18px;
      padding: 12px;
      box-shadow: 0 18px 36px rgba(22, 60, 49, 0.12);
      animation: floatCard 1.2s ease-in-out infinite;
    }

    .section-shell {
      scroll-margin-top: 80px;
    }

    .section-shell:nth-of-type(odd)::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -1px;
      height: 44px;
      background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 120' preserveAspectRatio='none'%3E%3Cpath fill='%23f6fbff' d='M0,32L80,42.7C160,53,320,75,480,80C640,85,800,75,960,58.7C1120,43,1280,21,1360,10.7L1440,0L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z'/%3E%3C/svg%3E") no-repeat center/cover;
      pointer-events: none;
      opacity: 0.7;
    }

    @media (max-width: 768px) {
      .hero-parallax-bg { background-attachment: scroll; }

      .month-picker {
        grid-template-columns: 1fr;
      }

      .review-grid {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: 88%;
        overflow-x: auto;
        gap: 12px;
        scroll-snap-type: x mandatory;
        -webkit-overflow-scrolling: touch;
      }

      .review-card {
        scroll-snap-align: start;
      }

      .review-dots {
        display: flex;
      }
    }

    @media (max-width: 560px) {
      .whatsapp-fab { right: 12px; bottom: 12px; }
      .back-to-top { right: 22px; bottom: 82px; }
      .lightbox-nav { width: 38px; height: 38px; }
    }

    .site-header {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      z-index: 10;
      background: transparent;
      border-bottom-color: transparent;
      box-shadow: none;
      transition: background 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    }

    .site-header.is-transparent {
      background: transparent;
      box-shadow: none;
      border-bottom-color: transparent;
    }

    .site-header.is-transparent .brand-name {
      color: #ffffff;
      text-shadow: 0 2px 12px rgba(0, 0, 0, 0.38);
    }

    .site-header.is-transparent .brand-tag {
      color: rgba(255, 255, 255, 0.9);
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.28);
    }

    .site-header.is-transparent .header-action-btn {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.28);
      box-shadow: none;
      backdrop-filter: blur(10px);
    }

    .site-header.is-transparent .header-action-btn.primary {
      background: #ffffff;
      color: #11231d;
      border-color: #ffffff;
    }

    .site-header.is-solid,
    .site-header.is-scrolled {
      position: fixed;
      background: rgba(255, 255, 255, 0.97);
      border-bottom-color: rgba(224, 224, 224, 0.85);
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.08);
    }

    .hero-photo-grid {
      display: grid;
      grid-template-columns: 62% 38%;
      height: 92vh;
      min-height: 620px;
      gap: 0; /* remove white gutter for full-bleed look */
      background: transparent;
      overflow: hidden;
    }

    .hero-left-panel,
    .hero-side-panel {
      position: relative;
      overflow: hidden;
      min-width: 0;
      min-height: 0;
    }

    .hero-left-panel {
      background: #d9d3c8;
    }

    .hero-right-panels {
      display: grid;
      grid-template-rows: 1fr 1fr;
      gap: 0;
      min-height: 0;
    }

    .hero-grid-photo {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
    }

    /* The hero photo is landscape and the band is close to square on smaller
       desktops, so it covers and crops at the sides rather than letterboxing. */
    .hero-exterior-photo {
      object-fit: cover;
      object-position: center 42%;
      background: #d9d3c8;
    }

    .hero-left-overlay,
    .hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to bottom, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.28) 58%, rgba(0,0,0,0.56) 100%);
      pointer-events: none;
      padding-top: 80px; /* clear overlaid navbar */
    }

    /* make left panel image fully cover (no inner rounding or white borders) */
    .hero-left-panel,
    .hero-side-panel {
      margin: 0;
      border-radius: 0;
      overflow: hidden;
    }

    .hero-side-panel::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.18) 100%);
      pointer-events: none;
    }

    .hero-grid-content {
      position: absolute;
      left: 30px;
      right: 30px;
      bottom: 30px;
      z-index: 2;
      color: #ffffff;
      width: min(580px, calc(100% - 60px));
      display: flex;
      flex-direction: column;
      justify-content: flex-end; /* pin text to bottom */
      gap: 10px;
      padding-top: 12px;
    }

    /* soften and simplify the header overlay for a more professional look */
    .site-header:not(.scrolled) {
      background: linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.12) 100%);
      backdrop-filter: blur(12px);
      border-bottom: none;
    }

    .site-header:not(.scrolled) .topbar-wrap {
      padding: 12px 26px;
    }

    /* ensure navbar items remain visible on top of hero */
    .site-header .header-actions .header-action-btn {
      background: rgba(255,255,255,0.18);
      color: #fff;
      border-color: rgba(255,255,255,0.24);
    }

    .site-header .brand-name { color: #ffffff; }

    .hero-grid-eyebrow {
      margin: 0;
      color: rgba(255, 255, 255, 0.75);
      font-size: 10px;
      letter-spacing: 0.12em;
      font-weight: 800;
    }

    .hero-grid-content h1 {
      margin: 0;
      color: #ffffff;
      font-family: 'Cormorant Garamond', Georgia, 'Times New Roman', serif;
      letter-spacing: -0.03em;
      font-weight: 600;
    }

    .hero-h1 {
      font-size: 62px;
      line-height: 0.95;
      margin: 0;
    }

    .hero-tag {
      font-size: 11px;
      letter-spacing: 0.15em;
      margin-bottom: 12px;
      font-weight: 800;
      color: rgba(255,255,255,0.85);
    }

    .hero-sub {
      font-size: 15px;
      margin-bottom: 22px;
      color: rgba(255,255,255,0.9);
      font-weight: 500;
    }

    @media (max-width: 768px) {
      .hero-h1 { font-size: 34px; }
    }

    .hero-grid-subtitle {
      margin: 0;
      color: rgba(255, 255, 255, 0.82);
      font-size: 14px;
      font-style: italic;
      font-weight: 500;
    }

    .hero-grid-badges,
    .hero-grid-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
    }

    .hero-grid-badges span {
      display: inline-flex;
      align-items: center;
      min-height: 30px;
      padding: 6px 12px;
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.16);
      border: 1px solid rgba(255, 255, 255, 0.3);
      color: #ffffff;
      font-size: 12px;
      font-weight: 800;
      backdrop-filter: blur(10px);
    }

    .hero-grid-actions {
      margin-top: 2px;
    }

    .hero-grid-actions .cta {
      min-height: 44px;
      border-radius: 8px;
      padding: 12px 20px;
      font-size: 14px;
    }

    .hero-grid-actions .hero-cta-primary {
      background: #ffffff;
      color: #11231d;
      border: 1px solid #ffffff;
    }

    .hero-grid-actions .hero-cta-secondary {
      background: transparent;
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.72);
    }

    .hero-panel-label {
      position: absolute;
      left: 14px;
      bottom: 14px;
      z-index: 2;
      background: rgba(0, 0, 0, 0.45);
      color: #ffffff;
      font-size: 10px;
      font-weight: 800;
      border-radius: 4px;
      padding: 5px 8px;
      letter-spacing: 0.02em;
    }

    .hero-info-strip {
      display: flex;
      align-items: stretch;
      justify-content: center;
      background: #ffffff;
      border-bottom: 1px solid #edf1f4;
      box-shadow: 0 8px 18px rgba(15, 36, 52, 0.04);
    }

    .hero-info-item {
      flex: 1 1 0;
      max-width: 310px;
      min-height: 82px;
      padding: 18px 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      color: #1A3A52;
    }

    .hero-info-item + .hero-info-item {
      border-left: 1px solid #e7edf1;
    }

    .hero-info-item svg {
      color: #1D9E75;
      flex: 0 0 auto;
    }

    .hero-info-item strong,
    .hero-info-item span {
      display: block;
      line-height: 1.2;
    }

    .hero-info-item strong {
      color: #11231d;
      font-size: 17px;
      font-weight: 900;
    }

    .hero-info-item span {
      margin-top: 3px;
      color: #6b7480;
      font-size: 12px;
      font-weight: 700;
    }

    .photo-teaser-strip {
      margin-top: 28px;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      height: 220px;
      gap: 3px;
      overflow: hidden;
      background: #ffffff;
    }

    .photo-teaser-strip img {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
      min-width: 0;
    }

    @media (max-width: 768px) {
      .site-header {
        position: absolute;
      }

      .site-header.is-solid,
      .site-header.is-scrolled {
        position: fixed;
      }

      .hero-photo-grid {
        grid-template-columns: 1fr;
        height: 90vh;
        min-height: 560px;
      }

      .hero-right-panels {
        display: none;
      }

      .hero-grid-content {
        left: 20px;
        right: 20px;
        bottom: 24px;
        width: auto;
        gap: 10px;
      }

      .hero-grid-content h1 {
        font-size: 26px;
      }

      .hero-grid-badges {
        gap: 6px;
      }

      .hero-grid-badges span {
        min-height: 28px;
        padding: 5px 10px;
        font-size: 11px;
      }

      .hero-grid-actions .cta {
        flex: 1 1 100%;
      }

      .hero-info-strip {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .hero-info-item {
        max-width: none;
        min-height: 78px;
        padding: 14px 12px;
        justify-content: flex-start;
      }

      .hero-info-item + .hero-info-item {
        border-left: 0;
      }

      .hero-info-item:nth-child(even) {
        border-left: 1px solid #e7edf1;
      }

      .hero-info-item:nth-child(n + 3) {
        border-top: 1px solid #e7edf1;
      }

      .hero-info-item:last-child:nth-child(odd) {
        grid-column: 1 / -1;
        justify-content: center;
      }

      .photo-teaser-strip {
        grid-template-columns: 1fr;
        height: auto;
      }

      .photo-teaser-strip img {
        height: 180px;
      }
    }

    /* Landing hero and navbar overlay */
    .hero-wrapper { position: relative; background: #120f0c; }

    .site-header {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      z-index: 10;
      background: linear-gradient(180deg, rgba(10, 8, 6, 0.72) 0%, rgba(10, 8, 6, 0.18) 70%, rgba(10, 8, 6, 0) 100%);
      backdrop-filter: blur(10px);
      border-bottom: none;
      transition: background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
    }

    .site-header.scrolled {
      position: fixed;
      background: rgba(255, 251, 243, 0.96);
      border-bottom: 1px solid rgba(227, 213, 193, 0.8);
      box-shadow: 0 14px 30px rgba(26, 18, 8, 0.10);
    }

    .site-header .topbar-wrap {
      min-height: 82px;
      padding: 12px 26px;
      gap: 18px;
    }

    .site-header:not(.scrolled) .brand-name,
    .site-header:not(.scrolled) .brand-tag,
    .site-header:not(.scrolled) .header-nav-link,
    .site-header:not(.scrolled) .header-action-btn {
      color: #ffffff;
      text-shadow: 0 1px 0 rgba(0, 0, 0, 0.35);
    }

    .site-header.scrolled .brand-name,
    .site-header.scrolled .brand-tag,
    .site-header.scrolled .header-nav-link,
    .site-header.scrolled .header-action-btn {
      color: #143128;
      text-shadow: none;
    }

    .site-header:not(.scrolled) .header-action-btn.primary,
    .site-header.scrolled .header-action-btn.primary {
      background: linear-gradient(145deg, #b98a39 0%, #a26f22 100%);
      border-color: rgba(255, 214, 156, 0.18);
      color: #fff;
      box-shadow: 0 12px 26px rgba(169, 118, 31, 0.24);
    }

    .header-nav {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 24px;
      flex: 1 1 auto;
      min-width: 0;
    }

    .header-nav-link {
      appearance: none;
      border: 0;
      background: transparent;
      text-decoration: none;
      padding: 0;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      position: relative;
      opacity: 0.95;
    }

    .header-nav-link::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: -10px;
      height: 2px;
      border-radius: 999px;
      background: transparent;
      transition: background 0.2s ease;
    }

    .header-nav-link:hover::after {
      background: currentColor;
    }

    .header-actions {
      gap: 12px;
      flex: 0 0 auto;
    }

    .header-action-btn,
    .site-header .header-actions .header-action-btn {
      min-height: 44px;
      border-radius: 12px;
      padding: 0 16px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: none;
      font-size: 13px;
      gap: 7px;
    }

    .hero-photo-grid {
      display: grid;
      grid-template-columns: 1fr;
      height: 88vh;
      min-height: 640px;
      gap: 0;
      background: #120f0c;
      overflow: hidden;
    }

    .hero-left-panel {
      position: relative;
      min-width: 0;
      min-height: 0;
      background: #120f0c;
    }

    .hero-right-panels {
      display: none;
    }

    .hero-grid-photo {
      width: 100%;
      height: 100%;
      display: block;
      object-fit: cover;
      filter: saturate(0.96) contrast(1.02);
    }

    .hero-exterior-photo {
      object-position: center center;
    }

    .hero-left-overlay {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(90deg, rgba(7, 7, 8, 0.72) 0%, rgba(7, 7, 8, 0.42) 34%, rgba(7, 7, 8, 0.14) 56%, rgba(7, 7, 8, 0.28) 100%),
        linear-gradient(180deg, rgba(0, 0, 0, 0.04) 0%, rgba(0, 0, 0, 0.22) 56%, rgba(0, 0, 0, 0.60) 100%);
      pointer-events: none;
    }

    .hero-grid-content {
      position: absolute;
      left: 42px;
      top: 26%;
      z-index: 2;
      color: #ffffff;
      width: min(600px, calc(100% - 84px));
      display: flex;
      flex-direction: column;
      gap: 14px;
      align-items: flex-start;
      text-align: left;
    }

    .hero-grid-eyebrow,
    .hero-tag {
      margin: 0;
      color: #d8b56a;
      font-size: 13px;
      letter-spacing: 0.26em;
      font-weight: 700;
    }

    .hero-h1 {
      margin: 0;
      color: #ffffff;
      font-family: 'Fraunces', Georgia, serif;
      font-size: clamp(38px, 4.1vw, 56px);
      line-height: 1.04;
      font-weight: 600;
      text-wrap: balance;
      text-shadow: 0 12px 34px rgba(0, 0, 0, 0.35);
      max-width: 600px;
    }

    .hero-accent {
      color: #d8b56a;
    }

    .hero-sub,
    .hero-grid-subtitle {
      margin: 0;
      max-width: 520px;
      font-size: 17px;
      line-height: 1.65;
      color: rgba(255, 255, 255, 0.9);
    }

    .hero-location-pill {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 12px 16px;
      border-radius: 999px;
      border: 1px solid rgba(255, 255, 255, 0.18);
      background: rgba(13, 12, 10, 0.32);
      backdrop-filter: blur(10px);
      color: rgba(255, 255, 255, 0.96);
      font-size: 14px;
      font-weight: 500;
      max-width: 100%;
      flex-wrap: wrap;
    }

    /* The three labels are wrapped in one element so a phone can stack them.
       JSX drops the whitespace between the spans, so the row needs its own gap
       or the separator ends up glued to both labels. */
    .hero-pill-text {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .hero-pill-sep {
      opacity: 0.65;
    }

    .hero-grid-badges {
      display: none;
    }

    .hero-grid-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
      margin-top: 4px;
    }

    .hero-grid-actions .cta {
      min-height: 52px;
      border-radius: 10px;
      padding: 0 24px;
      font-size: 15px;
      font-weight: 700;
    }

    .hero-grid-actions .hero-cta-primary,
    .hero-grid-actions .cta-primary {
      background: linear-gradient(145deg, #b98a39 0%, #a26f22 100%);
      border: 1px solid rgba(255, 214, 156, 0.18);
      color: #ffffff;
      box-shadow: 0 18px 30px rgba(169, 118, 31, 0.28);
    }

    .hero-grid-actions .hero-cta-secondary,
    .hero-grid-actions .cta-secondary {
      background: transparent;
      border: 1px solid rgba(255, 255, 255, 0.36);
      color: #ffffff;
      backdrop-filter: blur(8px);
    }

    .hero-panel-label {
      display: none;
    }

    .hero-info-strip {
      display: flex;
      align-items: stretch;
      justify-content: center;
      background: #ffffff;
      border-top: 1px solid rgba(226, 219, 209, 0.55);
      border-bottom: 1px solid #ece6dc;
      box-shadow: 0 8px 18px rgba(15, 36, 52, 0.04);
      overflow: hidden;
    }

    .hero-info-item {
      flex: 1 1 0;
      min-height: 98px;
      padding: 18px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 8px;
      text-align: center;
      background: #ffffff;
      color: #1b2b26;
    }

    .hero-info-item + .hero-info-item {
      border-left: 1px solid #ece6dc;
    }

    .hero-info-item svg {
      color: #a77a2a;
      flex: 0 0 auto;
    }

    .hero-info-item strong,
    .hero-info-item span {
      display: block;
      line-height: 1.25;
    }

    .hero-info-item strong {
      color: #151f1b;
      font-size: 15px;
      font-weight: 800;
    }

    .hero-info-item span {
      color: #66706b;
      font-size: 12px;
      font-weight: 600;
    }

    @media (max-width: 768px) {
      .site-header:not(.scrolled) .topbar-wrap {
        min-height: 76px;
        padding: 12px 16px;
      }

      .logo-frame {
        width: 76px;
        height: 76px;
      }

      .header-nav {
        display: none;
      }

      .brand-name {
        font-size: 17px;
      }

      .brand-tag {
        font-size: 10px;
        padding: 4px 8px;
      }

      .header-actions {
        gap: 6px;
      }

      .header-action-btn,
      .site-header .header-actions .header-action-btn {
        min-height: 36px;
        padding: 0 10px;
        font-size: 12px;
      }

      .header-action-btn.gallery {
        display: none;
      }

      .hero-photo-grid {
        height: 84vh;
        min-height: 560px;
      }

      .hero-grid-content {
        left: 18px;
        right: 18px;
        top: 22%;
        width: auto;
      }

      .hero-h1 {
        font-size: 30px;
        line-height: 1.12;
      }

      .hero-sub,
      .hero-grid-subtitle {
        font-size: 14.5px;
      }

      .hero-location-pill {
        padding: 10px 12px;
        font-size: 12px;
      }

      .hero-grid-actions {
        gap: 10px;
      }

      .hero-grid-actions .cta {
        min-height: 48px;
        padding: 0 18px;
      }

      .hero-info-strip {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        width: 100%;
        margin: 0;
        border-radius: 0;
        border-left: 0;
        border-right: 0;
        box-shadow: none;
      }

      .hero-info-item {
        min-height: 84px;
        padding: 12px 10px;
      }

      .hero-info-item + .hero-info-item {
        border-left: 1px solid #ece6dc;
      }

      .hero-info-item:nth-child(odd) {
        border-left: 0;
      }

      .hero-info-item:nth-child(n + 3) {
        border-top: 1px solid #ece6dc;
      }
    }

    /* ══════════════════════════════════════════════════════════════════════
       LUXURY LAYER
       Refined depth, gold detailing and choreographed motion.
       Appended last so it wins the cascade over the blocks above.
       ══════════════════════════════════════════════════════════════════════ */

    :root {
      --lux-gold:       #c8984a;
      --lux-gold-lite:  #ecd6a6;
      --lux-gold-deep:  #90601c;
      --lux-green:      #163c31;
      --lux-green-deep: #0a1d17;
      --lux-cream:      #fbf7ef;
      --lux-hair:       rgba(160, 105, 41, 0.16);
      --lux-hair-str:   rgba(160, 105, 41, 0.34);
      --lux-s1: 0 1px 2px rgba(17, 35, 29, 0.04), 0 4px 14px rgba(17, 35, 29, 0.05);
      --lux-s2: 0 2px 4px rgba(17, 35, 29, 0.04), 0 14px 34px rgba(17, 35, 29, 0.08);
      --lux-s3: 0 4px 12px rgba(17, 35, 29, 0.06), 0 30px 70px rgba(17, 35, 29, 0.14);
      --lux-glow: 0 18px 42px rgba(160, 105, 41, 0.26);
      --lux-ease:   cubic-bezier(0.22, 0.61, 0.36, 1);
      --lux-spring: cubic-bezier(0.16, 1, 0.30, 1);
    }

    @keyframes luxKenBurns {
      0%   { transform: scale(1.05) translate3d(0, 0, 0); }
      100% { transform: scale(1.17) translate3d(-1.4%, -1.6%, 0); }
    }
    @keyframes luxWordIn {
      0%   { opacity: 0; transform: translateY(30px) rotate(1.2deg); filter: blur(6px); }
      100% { opacity: 1; transform: translateY(0) rotate(0deg); filter: blur(0); }
    }
    @keyframes luxWordInPlain {
      0%   { opacity: 0; transform: translateY(30px) rotate(1.2deg); }
      100% { opacity: 1; transform: translateY(0) rotate(0deg); }
    }
    @keyframes luxRiseIn {
      0%   { opacity: 0; transform: translateY(26px); }
      100% { opacity: 1; transform: translateY(0); }
    }
    @keyframes luxSheen {
      0%   { transform: translateX(-140%) skewX(-20deg); }
      100% { transform: translateX(240%) skewX(-20deg); }
    }
    @keyframes luxRuleGrow {
      0%   { transform: scaleX(0); opacity: 0; }
      100% { transform: scaleX(1); opacity: 1; }
    }
    @keyframes luxCueBob {
      0%, 100% { transform: translateY(0); opacity: 0.9; }
      50%      { transform: translateY(9px); opacity: 0.3; }
    }
    @keyframes luxHalo {
      0%, 100% { box-shadow: 0 0 0 0 rgba(200, 152, 74, 0.40); }
      70%      { box-shadow: 0 0 0 16px rgba(200, 152, 74, 0); }
    }
    @keyframes luxFloatSoft {
      0%, 100% { transform: translateY(0); }
      50%      { transform: translateY(-8px); }
    }
    @keyframes luxLoaderOut {
      0%, 68%  { opacity: 1; }
      100%     { opacity: 0; transform: scale(1.04); }
    }
    @keyframes luxLoaderRing {
      0%   { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    @keyframes luxTextGleam {
      0%   { background-position: 0% 50%; }
      100% { background-position: 200% 50%; }
    }

    /* ── Global polish ─────────────────────────────────────────────────── */
    body {
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
    }

    ::selection { background: rgba(200, 152, 74, 0.28); color: var(--lux-green-deep); }

    * { scrollbar-color: var(--lux-gold) rgba(200, 152, 74, 0.10); scrollbar-width: thin; }
    *::-webkit-scrollbar { width: 10px; height: 10px; }
    *::-webkit-scrollbar-track { background: rgba(200, 152, 74, 0.07); }
    *::-webkit-scrollbar-thumb {
      background: linear-gradient(180deg, var(--lux-gold-lite), var(--lux-gold));
      border-radius: 999px;
      border: 2px solid transparent;
      background-clip: padding-box;
    }

    button:focus-visible,
    a:focus-visible,
    input:focus-visible,
    textarea:focus-visible,
    select:focus-visible,
    summary:focus-visible {
      outline: 2px solid var(--lux-gold);
      outline-offset: 3px;
      border-radius: 8px;
    }

    /* Fine paper grain across the page for a printed, tactile feel. */
    .lux-grain {
      position: fixed;
      inset: 0;
      z-index: 3;
      pointer-events: none;
      opacity: 0.16;
      mix-blend-mode: multiply;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E");
    }

    .scroll-progress-bar {
      height: 2px;
      background: linear-gradient(90deg, var(--lux-green) 0%, var(--lux-gold-deep) 42%, var(--lux-gold-lite) 72%, var(--lux-gold) 100%);
      box-shadow: 0 0 18px rgba(200, 152, 74, 0.55);
    }

    /* ── Reveal choreography ───────────────────────────────────────────── */
    [data-reveal] {
      opacity: 0;
      transition:
        opacity 0.95s var(--lux-spring),
        transform 0.95s var(--lux-spring),
        filter 0.95s var(--lux-spring);
      transition-delay: var(--lux-d, 0ms);
      will-change: opacity, transform;
    }
    [data-reveal="up"]    { transform: translate3d(0, 36px, 0); }
    [data-reveal="down"]  { transform: translate3d(0, -26px, 0); }
    [data-reveal="left"]  { transform: translate3d(-42px, 0, 0); }
    [data-reveal="right"] { transform: translate3d(42px, 0, 0); }
    [data-reveal="zoom"]  { transform: scale(0.94); filter: blur(6px); }
    [data-reveal="mask"]  { transform: translate3d(0, 26px, 0); filter: blur(8px); }

    [data-reveal].is-visible {
      opacity: 1;
      transform: none;
      filter: blur(0);
    }

    .animate-on-scroll {
      transform: translate3d(0, 38px, 0);
      filter: blur(4px);
      transition:
        opacity 0.9s var(--lux-spring),
        transform 0.9s var(--lux-spring),
        filter 0.9s var(--lux-spring);
    }
    .animate-on-scroll.is-visible { transform: none; filter: blur(0); }

    /* ── Opening curtain ───────────────────────────────────────────────── */
    .page-loader {
      background: radial-gradient(120% 100% at 50% 0%, #ffffff 0%, var(--lux-cream) 58%, #f3ead9 100%);
      animation: luxLoaderOut 1.2s var(--lux-ease) both;
    }

    .page-loader::after {
      content: '';
      position: absolute;
      width: min(300px, 62vw);
      height: min(300px, 62vw);
      border-radius: 50%;
      border: 1px solid transparent;
      border-top-color: var(--lux-gold);
      border-right-color: rgba(200, 152, 74, 0.22);
      animation: luxLoaderRing 1.4s linear infinite;
    }

    .page-loader-logo {
      position: relative;
      z-index: 1;
      border: 1px solid var(--lux-hair);
      box-shadow: 0 30px 70px rgba(22, 60, 49, 0.16);
      animation: luxFloatSoft 2.4s ease-in-out infinite;
    }

    /* ── Header ────────────────────────────────────────────────────────── */
    .site-header {
      transition:
        background 0.5s var(--lux-ease),
        box-shadow 0.5s var(--lux-ease),
        backdrop-filter 0.5s var(--lux-ease),
        padding 0.4s var(--lux-ease);
    }

    .site-header.is-solid,
    .site-header.is-scrolled {
      background: rgba(253, 250, 243, 0.82);
      backdrop-filter: blur(18px) saturate(1.4);
      -webkit-backdrop-filter: blur(18px) saturate(1.4);
      box-shadow: 0 1px 0 var(--lux-hair), 0 18px 40px rgba(17, 35, 29, 0.08);
    }

    .site-header.is-transparent {
      background: linear-gradient(180deg, rgba(8, 10, 9, 0.44) 0%, rgba(8, 10, 9, 0.12) 62%, rgba(8, 10, 9, 0) 100%);
      backdrop-filter: blur(2px);
      -webkit-backdrop-filter: blur(2px);
      box-shadow: none;
    }

    .logo-frame {
      cursor: pointer;
      transition: transform 0.5s var(--lux-spring), box-shadow 0.5s var(--lux-ease);
    }
    .logo-frame:hover { transform: translateY(-2px) scale(1.04); box-shadow: var(--lux-glow); }

    .header-nav-link {
      position: relative;
      padding: 6px 2px;
      font-weight: 600;
      letter-spacing: 0.02em;
      transition: color 0.3s var(--lux-ease);
    }

    .header-nav-link::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 1px;
      background: linear-gradient(90deg, var(--lux-gold-deep), var(--lux-gold-lite));
      transform: scaleX(0);
      transform-origin: right center;
      transition: transform 0.45s var(--lux-spring);
    }

    .header-nav-link:hover::after { transform: scaleX(1); transform-origin: left center; }

    .site-header.is-transparent .header-nav-link { color: rgba(255, 255, 255, 0.92); }
    .site-header.is-transparent .header-nav-link:hover { color: #ffffff; }
    .site-header.is-solid .header-nav-link:hover { color: var(--lux-gold-deep); }

    .header-action-btn {
      position: relative;
      overflow: hidden;
      border-radius: 999px;
      letter-spacing: 0.02em;
      transition: transform 0.35s var(--lux-spring), box-shadow 0.35s var(--lux-ease), background 0.35s var(--lux-ease);
    }

    .site-header .header-action-btn.primary {
      background: linear-gradient(135deg, #c8984a 0%, #a06929 52%, #b98a39 100%);
      border: 1px solid rgba(255, 226, 178, 0.35);
      color: #ffffff;
      box-shadow: 0 10px 26px rgba(160, 105, 41, 0.28);
    }

    .header-action-btn.primary::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 42%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);
      transform: translateX(-140%) skewX(-20deg);
      pointer-events: none;
    }

    .header-action-btn.primary:hover { transform: translateY(-2px); box-shadow: var(--lux-glow); }
    .header-action-btn.primary:hover::after { animation: luxSheen 0.9s var(--lux-ease); }
    .header-action-btn:active { transform: translateY(0) scale(0.98); }

    /* ── Hero ──────────────────────────────────────────────────────────── */
    .hero-photo-grid { position: relative; background: var(--lux-green-deep); }

    .hero-exterior-photo,
    .hero-left-panel > .hero-grid-photo {
      transform-origin: 58% 42%;
      animation: luxKenBurns 26s var(--lux-ease) infinite alternate;
    }

    .hero-left-overlay {
      background:
        radial-gradient(120% 92% at 18% 42%, rgba(6, 14, 11, 0.70) 0%, rgba(6, 14, 11, 0.32) 46%, rgba(6, 14, 11, 0.06) 76%),
        linear-gradient(180deg, rgba(0, 0, 0, 0.30) 0%, rgba(0, 0, 0, 0.10) 34%, rgba(6, 14, 11, 0.74) 100%);
    }

    /* Vignette plus a gold hairline finish the frame. */
    .hero-photo-grid::after {
      content: '';
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      box-shadow: inset 0 0 220px rgba(0, 0, 0, 0.55);
      border-bottom: 1px solid rgba(200, 152, 74, 0.42);
    }

    .hero-grid-content { gap: 18px; }

    .hero-grid-eyebrow,
    .hero-tag {
      display: inline-flex;
      align-items: center;
      gap: 14px;
      animation: luxRiseIn 0.9s var(--lux-spring) 0.7s both;
      color: var(--lux-gold-lite);
      font-size: 12px;
      letter-spacing: 0.34em;
      text-transform: uppercase;
    }

    .hero-grid-eyebrow::after,
    .hero-tag::after {
      content: '';
      width: 62px;
      height: 1px;
      background: linear-gradient(90deg, var(--lux-gold), rgba(200, 152, 74, 0));
      transform-origin: left center;
      animation: luxRuleGrow 1s var(--lux-spring) 1.5s both;
    }

    .hero-h1 {
      font-weight: 600;
      letter-spacing: -0.015em;
      text-shadow: 0 18px 46px rgba(0, 0, 0, 0.45);
    }

    .lux-split .lux-word {
      display: inline-block;
      margin-right: 0.26em;
      animation: luxWordIn 1s var(--lux-spring) both;
      animation-delay: var(--lux-w, 0ms);
    }
    .lux-split .lux-word:last-child { margin-right: 0; }

    .hero-accent {
      background: linear-gradient(100deg, #d8b56a 0%, #f7e6bd 30%, #d8b56a 56%, #b98a39 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      color: transparent;
      text-shadow: none;
      filter: drop-shadow(0 12px 30px rgba(0, 0, 0, 0.45));
      animation: luxWordInPlain 1s var(--lux-spring) both, luxTextGleam 7s linear infinite;
      animation-delay: var(--lux-w, 0ms), 2.4s;
    }

    .hero-sub,
    .hero-grid-subtitle {
      color: rgba(255, 255, 255, 0.86);
      font-weight: 400;
      letter-spacing: 0.004em;
      animation: luxRiseIn 1s var(--lux-spring) 1.55s both;
    }

    .hero-location-pill {
      background: rgba(10, 16, 13, 0.42);
      border: 1px solid rgba(236, 214, 166, 0.30);
      backdrop-filter: blur(14px) saturate(1.3);
      -webkit-backdrop-filter: blur(14px) saturate(1.3);
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
      animation: luxRiseIn 1s var(--lux-spring) 1.7s both;
    }
    .hero-location-pill svg { color: var(--lux-gold-lite); }

    .hero-grid-actions { animation: luxRiseIn 1s var(--lux-spring) 1.85s both; }

    .hero-grid-actions .cta,
    .cta-primary,
    .cta-secondary {
      position: relative;
      overflow: hidden;
      border-radius: 999px;
      letter-spacing: 0.03em;
      transition:
        transform 0.4s var(--lux-spring),
        box-shadow 0.4s var(--lux-ease),
        background 0.4s var(--lux-ease),
        border-color 0.4s var(--lux-ease);
    }

    .hero-grid-actions .hero-cta-primary,
    .hero-grid-actions .cta-primary,
    .cta-primary {
      background: linear-gradient(135deg, #d3a659 0%, #a06929 48%, #c8984a 100%);
      border: 1px solid rgba(255, 231, 189, 0.34);
      color: #ffffff;
      box-shadow: 0 16px 34px rgba(160, 105, 41, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.28);
    }

    .cta-primary::after,
    .hero-grid-actions .cta::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 40%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.50), transparent);
      transform: translateX(-150%) skewX(-20deg);
      pointer-events: none;
    }

    .cta-primary:hover,
    .hero-grid-actions .hero-cta-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 24px 52px rgba(160, 105, 41, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.34);
    }
    .cta-primary:hover::after,
    .hero-grid-actions .cta:hover::after { animation: luxSheen 0.95s var(--lux-ease); }
    .cta-primary:active,
    .cta-secondary:active { transform: translateY(0) scale(0.98); }

    .hero-grid-actions .hero-cta-secondary,
    .hero-grid-actions .cta-secondary,
    .cta-secondary {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.42);
      color: #ffffff;
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }

    .hero-grid-actions .hero-cta-secondary:hover,
    .cta-secondary:hover {
      background: rgba(255, 255, 255, 0.16);
      border-color: var(--lux-gold-lite);
      transform: translateY(-3px);
      box-shadow: 0 18px 38px rgba(0, 0, 0, 0.28);
    }

    /* Scroll invitation at the foot of the hero. */
    .lux-scroll-cue {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 26px;
      z-index: 3;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 9px;
      color: rgba(255, 255, 255, 0.78);
      font-size: 10px;
      letter-spacing: 0.34em;
      text-transform: uppercase;
      font-weight: 600;
      pointer-events: none;
      animation: luxRiseIn 1s var(--lux-spring) 2.1s both;
    }

    .lux-scroll-cue i {
      display: block;
      width: 1px;
      height: 46px;
      background: linear-gradient(180deg, rgba(236, 214, 166, 0.9), rgba(236, 214, 166, 0));
      animation: luxCueBob 2.1s ease-in-out infinite;
    }

    .hero-side-panel { position: relative; overflow: hidden; }
    .hero-side-panel .hero-grid-photo { transition: transform 1.2s var(--lux-ease), filter 0.8s var(--lux-ease); }
    .hero-side-panel:hover .hero-grid-photo { transform: scale(1.08); filter: saturate(1.06) contrast(1.04); }

    /* ── Highlight strip ───────────────────────────────────────────────── */
    .hero-info-strip {
      background: linear-gradient(180deg, #ffffff 0%, var(--lux-cream) 100%);
      border-top: 1px solid rgba(200, 152, 74, 0.30);
      box-shadow: 0 18px 44px rgba(17, 35, 29, 0.06);
    }

    .hero-info-item {
      position: relative;
      transition: transform 0.45s var(--lux-spring), background 0.45s var(--lux-ease);
    }
    .hero-info-item svg { color: var(--lux-gold-deep); transition: transform 0.5s var(--lux-spring), color 0.4s var(--lux-ease); }
    .hero-info-item:hover { transform: translateY(-4px); background: rgba(200, 152, 74, 0.05); }
    .hero-info-item:hover svg { transform: scale(1.14) rotate(-4deg); color: var(--lux-gold); }

    /* ── Section furniture ─────────────────────────────────────────────── */
    /* Retire the leftover blue wave; a gold hairline reads far more premium. */
    .section-shell:nth-of-type(odd)::after {
      height: 1px;
      left: 12%;
      right: 12%;
      bottom: 0;
      opacity: 1;
      background: linear-gradient(90deg, transparent, var(--lux-hair-str), transparent);
    }

    .section-shell { scroll-margin-top: 92px; }

    .section-inner .section-label,
    .section-inner .section-eyebrow {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.30em;
      color: var(--lux-gold-deep);
    }

    .section-inner .section-label::before,
    .section-inner .section-label::after,
    .section-inner .section-eyebrow::before,
    .section-inner .section-eyebrow::after {
      content: '';
      width: clamp(26px, 6vw, 64px);
      height: 1px;
      background: linear-gradient(90deg, rgba(200, 152, 74, 0), var(--lux-gold));
    }
    .section-inner .section-label::after,
    .section-inner .section-eyebrow::after {
      background: linear-gradient(90deg, var(--lux-gold), rgba(200, 152, 74, 0));
    }

    .section-inner .section-title {
      margin: 14px 0 10px;
      font-weight: 600;
      line-height: 1.08;
      letter-spacing: -0.012em;
    }

    /* Diamond ornament beneath every section heading. */
    .section-inner > .section-title::after {
      content: '◆';
      display: block;
      width: 118px;
      margin: 18px auto 0;
      font-family: 'Manrope', sans-serif;
      font-size: 8px;
      line-height: 12px;
      text-align: center;
      letter-spacing: 0;
      color: var(--lux-gold);
      background:
        linear-gradient(90deg, rgba(200, 152, 74, 0), var(--lux-gold)) left center / 44px 1px no-repeat,
        linear-gradient(90deg, var(--lux-gold), rgba(200, 152, 74, 0)) right center / 44px 1px no-repeat;
    }

    .section-inner .section-subtitle,
    .section-inner .section-sub {
      max-width: 700px;
      font-size: 17px;
      font-weight: 400;
      line-height: 1.68;
      letter-spacing: 0.004em;
    }

    /* ── Universal card treatment ──────────────────────────────────────── */
    .overview-stat-card,
    .why-card,
    .nearby-card-modern,
    .priority-amenity-card,
    .review-card,
    .facility-group,
    .faq-item,
    .contact-channel,
    .travel-guide-card,
    .travel-tip-card,
    .rule-benefit-card,
    .policy-card,
    .rules-category,
    .itinerary-step {
      position: relative;
      border-radius: 16px;
      border: 1px solid var(--lux-hair);
      background: linear-gradient(180deg, #ffffff 0%, #fdfaf3 100%);
      box-shadow: var(--lux-s1);
      overflow: hidden;
      isolation: isolate;
      transition:
        transform 0.5s var(--lux-spring),
        box-shadow 0.5s var(--lux-ease),
        border-color 0.5s var(--lux-ease);
    }

    /* A gold gloss sweeps across on hover. */
    .overview-stat-card::after,
    .why-card::after,
    .nearby-card-modern::after,
    .priority-amenity-card::after,
    .review-card::after,
    .travel-guide-card::after,
    .rule-benefit-card::after,
    .policy-card::after,
    .contact-channel::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 45%;
      z-index: -1;
      background: linear-gradient(90deg, transparent, rgba(200, 152, 74, 0.13), transparent);
      transform: translateX(-160%) skewX(-20deg);
      pointer-events: none;
    }

    .overview-stat-card:hover,
    .why-card:hover,
    .nearby-card-modern:hover,
    .priority-amenity-card:hover,
    .review-card:hover,
    .travel-guide-card:hover,
    .travel-tip-card:hover,
    .rule-benefit-card:hover,
    .policy-card:hover,
    .contact-channel:hover,
    .facility-group:hover {
      transform: translateY(-6px);
      border-color: var(--lux-hair-str);
      box-shadow: var(--lux-s3);
    }

    .overview-stat-card:hover::after,
    .why-card:hover::after,
    .nearby-card-modern:hover::after,
    .priority-amenity-card:hover::after,
    .review-card:hover::after,
    .travel-guide-card:hover::after,
    .rule-benefit-card:hover::after,
    .policy-card:hover::after,
    .contact-channel:hover::after { animation: luxSheen 1.1s var(--lux-ease); }

    /* ── Stat cards ────────────────────────────────────────────────────── */
    .overview-stat-card { padding: 22px 20px; gap: 9px; }
    .overview-stat-card svg { color: var(--lux-gold-deep); transition: transform 0.55s var(--lux-spring); }
    .overview-stat-card:hover svg { transform: scale(1.1) rotate(-5deg); }
    .overview-stat-card strong {
      font-family: 'Fraunces', Georgia, serif;
      font-weight: 600;
      font-size: clamp(22px, 2.3vw, 28px);
      color: var(--lux-green);
    }
    .overview-stat-card span { font-weight: 600; letter-spacing: 0.01em; color: #6b746f; }

    /* ── Why / comparison ──────────────────────────────────────────────── */
    .why-card.featured {
      background: linear-gradient(158deg, #fffdf7 0%, #f7ead2 100%);
      border-color: var(--lux-hair-str);
      box-shadow: var(--lux-glow);
    }

    .comparison-cell { transition: background 0.4s var(--lux-ease), transform 0.4s var(--lux-spring); }
    .comparison-cell:hover { transform: translateX(3px); background: rgba(200, 152, 74, 0.06); }

    /* ── Imagery cards ─────────────────────────────────────────────────── */
    .nearby-card-modern img,
    .priority-amenity-card img,
    .travel-guide-card img { transition: transform 1.1s var(--lux-ease), filter 0.7s var(--lux-ease); }
    .nearby-card-modern:hover img { transform: scale(1.09); filter: saturate(1.08) contrast(1.03); }

    /* ── Gallery ───────────────────────────────────────────────────────── */
    .gallery-item-overlay {
      background: linear-gradient(180deg, rgba(6, 14, 11, 0.10) 0%, rgba(6, 14, 11, 0.58) 100%);
      transition: opacity 0.45s var(--lux-ease);
    }

    .gallery-zoom-icon {
      background: rgba(200, 152, 74, 0.28);
      border: 1px solid var(--lux-gold-lite);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      transform: scale(0.82);
      transition: transform 0.5s var(--lux-spring);
    }

    /* ── Reviews ───────────────────────────────────────────────────────── */
    .review-card { padding: 26px 24px; }

    .review-copy {
      font-family: 'Cormorant Garamond', Georgia, serif;
      font-size: 19px;
      line-height: 1.6;
      font-weight: 500;
      color: #33413b;
    }

    /* The star run is the only .review-meta carrying a span. */
    .review-meta > span {
      color: var(--lux-gold);
      font-size: 15px;
      letter-spacing: 2px;
    }

    .review-name { letter-spacing: 0.01em; }

    /* Four landmarks read better as one even row than as three plus one. */
    .nearby-grid-modern { grid-template-columns: repeat(auto-fit, minmax(258px, 1fr)); }

    .review-card::before {
      height: 3px;
      background: linear-gradient(90deg, var(--lux-green), var(--lux-gold), var(--lux-gold-lite));
    }
    .review-avatar {
      border: 2px solid var(--lux-gold-lite);
      box-shadow: 0 10px 24px rgba(160, 105, 41, 0.20);
    }
    .review-stay-date { color: #96a09a; }

    /* ── FAQ ───────────────────────────────────────────────────────────── */
    .faq-item {
      padding: 2px 22px;
      transition: border-color 0.45s var(--lux-ease), box-shadow 0.45s var(--lux-ease), background 0.45s var(--lux-ease);
    }
    .faq-item summary {
      cursor: pointer;
      padding: 18px 0;
      font-weight: 700;
      list-style: none;
      letter-spacing: 0.005em;
      transition: color 0.3s var(--lux-ease);
    }
    .faq-item summary::-webkit-details-marker { display: none; }
    .faq-item summary:hover { color: var(--lux-gold-deep); }
    .faq-item[open] {
      border-color: var(--lux-hair-str);
      box-shadow: var(--lux-s2);
      background: linear-gradient(180deg, #fffdf8 0%, #fbf5e9 100%);
    }
    .faq-item[open] > *:not(summary) { animation: luxRiseIn 0.5s var(--lux-spring) both; }

    /* ── Facilities ────────────────────────────────────────────────────── */
    .facility-group { padding: 20px 22px; }
    .priority-amenity-card svg { color: var(--lux-gold-deep); transition: transform 0.5s var(--lux-spring); }
    .priority-amenity-card:hover svg { transform: scale(1.14) rotate(-6deg); }
    .chip { transition: transform 0.35s var(--lux-spring), background 0.35s var(--lux-ease), border-color 0.35s var(--lux-ease); }
    .chip:hover { transform: translateY(-2px); border-color: var(--lux-hair-str); background: rgba(200, 152, 74, 0.08); }

    /* ── Travel guide ──────────────────────────────────────────────────── */
    .guide-icon-circle {
      box-shadow: 0 8px 20px rgba(17, 35, 29, 0.08);
      transition: transform 0.55s var(--lux-spring), box-shadow 0.5s var(--lux-ease);
    }
    .travel-guide-card:hover .guide-icon-circle { transform: scale(1.1) rotate(-6deg); box-shadow: var(--lux-glow); }
    .guide-card-title { font-family: 'Fraunces', Georgia, serif; font-weight: 600; }
    .travel-list-item { transition: transform 0.35s var(--lux-spring), color 0.3s var(--lux-ease); }
    .travel-list-item:hover { transform: translateX(4px); color: var(--lux-green); }
    .travel-food-chip { transition: transform 0.35s var(--lux-spring); }
    .travel-food-chip:hover { transform: translateY(-2px) scale(1.03); }
    .itinerary-step { padding: 16px 18px; }
    .itinerary-step:hover { transform: translateX(5px); border-color: var(--lux-hair-str); box-shadow: var(--lux-s2); }
    .itinerary-emoji { transition: transform 0.5s var(--lux-spring); }
    .itinerary-step:hover .itinerary-emoji { transform: scale(1.18) rotate(-8deg); }

    /* ── Booking form ──────────────────────────────────────────────────── */
    .field,
    .date-input {
      border-radius: 12px;
      border: 1px solid var(--lux-hair);
      background: #fffdf9;
      transition:
        border-color 0.35s var(--lux-ease),
        box-shadow 0.35s var(--lux-ease),
        background 0.35s var(--lux-ease),
        transform 0.35s var(--lux-spring);
    }
    .field:hover,
    .date-input:hover { border-color: var(--lux-hair-str); }
    .field:focus,
    .date-input:focus {
      outline: none;
      border-color: var(--lux-gold);
      background: #ffffff;
      box-shadow: 0 0 0 4px rgba(200, 152, 74, 0.14), var(--lux-s1);
      transform: translateY(-1px);
    }
    .field.err,
    .date-input.err {
      border-color: #c0563f;
      box-shadow: 0 0 0 4px rgba(192, 86, 63, 0.12);
    }

    .submit-btn,
    .booking-submit-btn {
      position: relative;
      overflow: hidden;
      border-radius: 999px;
      letter-spacing: 0.03em;
      background: linear-gradient(135deg, #1d6650 0%, #163c31 52%, #1d6650 100%);
      border: 1px solid rgba(200, 152, 74, 0.34);
      color: #ffffff;
      box-shadow: 0 16px 34px rgba(22, 60, 49, 0.28);
      transition: transform 0.4s var(--lux-spring), box-shadow 0.4s var(--lux-ease), filter 0.3s var(--lux-ease);
    }
    .submit-btn::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 40%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
      transform: translateX(-150%) skewX(-20deg);
      pointer-events: none;
    }
    .submit-btn:hover:not(:disabled) { transform: translateY(-3px); box-shadow: 0 24px 50px rgba(22, 60, 49, 0.36); }
    .submit-btn:hover:not(:disabled)::after { animation: luxSheen 0.95s var(--lux-ease); }
    .submit-btn:disabled { filter: grayscale(0.3) brightness(0.94); cursor: not-allowed; }

    .stay-summary,
    .summary-box {
      border-radius: 16px;
      border: 1px solid var(--lux-hair);
      background: linear-gradient(180deg, #fffdf7 0%, #faf3e6 100%);
      box-shadow: var(--lux-s1);
    }

    /* ── Contact ───────────────────────────────────────────────────────── */
    /* ── Footer ────────────────────────────────────────────────────────── */
    .site-footer {
      position: relative;
      border-top: 0;
      padding: 40px 24px 34px;
      background:
        radial-gradient(80% 140% at 50% 0%, rgba(29, 102, 80, 0.34) 0%, rgba(10, 29, 23, 0) 62%),
        linear-gradient(180deg, #0e2a22 0%, var(--lux-green-deep) 100%);
      color: rgba(253, 245, 228, 0.74);
    }

    .site-footer::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, rgba(200, 152, 74, 0) 0%, var(--lux-gold) 28%, var(--lux-gold-lite) 50%, var(--lux-gold) 72%, rgba(200, 152, 74, 0) 100%);
    }

    .site-footer-inner p { font-weight: 500; letter-spacing: 0.01em; }

    .footer-links a {
      border-bottom: 1px solid rgba(200, 152, 74, 0.45);
      transition: color 0.3s var(--lux-ease), border-color 0.3s var(--lux-ease);
    }
    .footer-links a:hover { color: var(--lux-gold-lite); border-color: var(--lux-gold-lite); }

    /* ── Overlays and floating actions ─────────────────────────────────── */
    .modal-layer,
    .admin-page-layer {
      background: rgba(10, 22, 18, 0.55);
      backdrop-filter: blur(10px) saturate(1.2);
      -webkit-backdrop-filter: blur(10px) saturate(1.2);
    }

    .modal-card,
    .booking-panel {
      border-radius: 20px;
      border: 1px solid var(--lux-hair-str);
      box-shadow: var(--lux-s3);
      animation: panelIn 0.6s var(--lux-spring) both;
    }

    .lightbox-nav {
      border: 1px solid rgba(236, 214, 166, 0.45);
      background: rgba(10, 16, 13, 0.42);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      transition: transform 0.4s var(--lux-spring), background 0.35s var(--lux-ease);
    }
    .lightbox-nav:hover { transform: scale(1.08); background: rgba(200, 152, 74, 0.32); }

    .whatsapp-fab,
    .back-to-top { transition: transform 0.45s var(--lux-spring), box-shadow 0.4s var(--lux-ease); }
    .whatsapp-fab { animation: luxHalo 3.2s ease-out infinite; }
    .whatsapp-fab:hover,
    .back-to-top:hover { transform: translateY(-4px) scale(1.06); box-shadow: var(--lux-s3); }

    /* ── Responsive ────────────────────────────────────────────────────── */
    @media (max-width: 900px) {
      .lux-grain { opacity: 0.10; }
      .lux-scroll-cue { display: none; }
      .section-inner .section-label::before,
      .section-inner .section-label::after { width: 22px; }
      .section-inner > .section-title::after { width: 92px; background-size: 32px 1px; }
    }

    @media (hover: none) {
      .overview-stat-card:hover,
      .why-card:hover,
      .nearby-card-modern:hover,
      .priority-amenity-card:hover,
      .review-card:hover,
      .travel-guide-card:hover,
      .rule-benefit-card:hover,
      .policy-card:hover,
      .contact-channel:hover,
      .photo-page-item:hover,
      .gallery-marquee-item:hover { transform: none; }
    }

    /* ── Gallery marquee (two rows, right → left, endless) ──────────── */
    .gallery-marquee {
      position: relative;
      margin-top: 30px;
      display: grid;
      gap: 18px;
      overflow: hidden;
    }

    /* Soft fade so photos glide in and out instead of getting clipped. */
    .gallery-marquee::before,
    .gallery-marquee::after {
      content: '';
      position: absolute;
      top: 0;
      bottom: 0;
      width: 120px;
      z-index: 3;
      pointer-events: none;
    }

    .gallery-marquee::before {
      left: 0;
      background: linear-gradient(90deg, #ffffff 0%, rgba(255, 255, 255, 0.86) 45%, rgba(255, 255, 255, 0) 100%);
    }

    .gallery-marquee::after {
      right: 0;
      background: linear-gradient(270deg, #ffffff 0%, rgba(255, 255, 255, 0.86) 45%, rgba(255, 255, 255, 0) 100%);
    }

    .gallery-marquee-row {
      overflow: hidden;
      width: 100%;
    }

    .gallery-marquee-track {
      display: flex;
      width: max-content;
      animation: galleryMarquee 68s linear infinite;
      will-change: transform;
    }

    /* Second row drifts slower and starts mid-cycle so the rows never line up. */
    .gallery-marquee-row:nth-child(2) .gallery-marquee-track {
      animation-duration: 92s;
      animation-delay: -24s;
    }

    .gallery-marquee-row:hover .gallery-marquee-track,
    .gallery-marquee-row:focus-within .gallery-marquee-track {
      animation-play-state: paused;
    }

    @keyframes galleryMarquee {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }

    .gallery-marquee-item {
      position: relative;
      flex: 0 0 auto;
      /* Spacing lives on the item, not as a flex gap, so the 50% loop stays seamless. */
      margin-right: 18px;
      width: 320px;
      height: 224px;
      padding: 0;
      border: 1px solid var(--gold-border);
      border-radius: 16px;
      overflow: hidden;
      background: var(--soft);
      cursor: pointer;
      box-shadow: 0 10px 24px rgba(22, 60, 49, 0.10);
      transition: transform 0.45s var(--lux-spring), box-shadow 0.45s var(--lux-ease);
    }

    .gallery-marquee-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 1.1s var(--lux-ease), filter 0.6s var(--lux-ease);
    }

    .gallery-marquee-item:hover,
    .gallery-marquee-item:focus-visible {
      transform: translateY(-6px);
      box-shadow: 0 18px 38px rgba(22, 60, 49, 0.20);
    }

    .gallery-marquee-item:hover img,
    .gallery-marquee-item:focus-visible img {
      transform: scale(1.08);
      filter: saturate(1.06);
    }

    .gallery-marquee-item:hover .gallery-item-overlay,
    .gallery-marquee-item:focus-visible .gallery-item-overlay {
      opacity: 1;
    }

    @media (max-width: 900px) {
      .gallery-marquee-item { width: 250px; height: 178px; margin-right: 14px; }
      .gallery-marquee { gap: 14px; }
      .gallery-marquee::before,
      .gallery-marquee::after { width: 64px; }
    }

    @media (max-width: 560px) {
      .gallery-marquee-item { width: 200px; height: 146px; margin-right: 12px; border-radius: 13px; }
      .gallery-marquee { gap: 12px; }
      .gallery-marquee::before,
      .gallery-marquee::after { width: 40px; }
    }

    /* ── See-all button + full photo page ────────────────────── */
    .gallery-see-all-btn {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      border: 1px solid var(--gold-border);
      border-radius: 999px;
      padding: 13px 24px;
      background: linear-gradient(135deg, var(--deep) 0%, var(--teal) 100%);
      color: var(--soft);
      font-weight: 800;
      font-size: 14.5px;
      letter-spacing: 0.02em;
      cursor: pointer;
      box-shadow: 0 12px 28px rgba(22, 60, 49, 0.22);
      transition: transform 0.35s var(--lux-spring), box-shadow 0.35s var(--lux-ease), background 0.35s var(--lux-ease);
    }

    .gallery-see-all-btn:hover {
      transform: translateY(-2px);
      background: linear-gradient(135deg, var(--teal) 0%, var(--accent-warm) 100%);
      box-shadow: 0 18px 38px rgba(160, 105, 41, 0.28);
    }

    .gallery-see-all-count {
      display: inline-grid;
      place-items: center;
      min-width: 26px;
      height: 26px;
      padding: 0 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.16);
      border: 1px solid var(--lux-gold-lite);
      color: var(--gold-light);
      font-size: 12.5px;
      font-weight: 800;
    }

    /* Full-screen photo page — sits under the lightbox (z-index 90). */
    .photo-page-layer {
      position: fixed;
      inset: 0;
      z-index: 88;
      background: linear-gradient(180deg, #fdfaf3 0%, #f9f5ed 55%, #f4eee4 100%);
      overflow-y: auto;
      overflow-x: hidden;
      animation: photoPageIn 0.4s var(--lux-ease);
    }

    @keyframes photoPageIn {
      from { opacity: 0; transform: translateY(18px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .photo-page-header {
      position: sticky;
      top: 0;
      z-index: 4;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 16px 28px;
      background: rgba(253, 250, 243, 0.92);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--gold-border);
    }

    .photo-page-back {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 1px solid var(--gold-border);
      border-radius: 999px;
      padding: 9px 16px;
      background: var(--white);
      color: var(--deep);
      font-weight: 800;
      font-size: 13.5px;
      cursor: pointer;
      transition: transform 0.3s var(--lux-spring), box-shadow 0.3s var(--lux-ease), background 0.3s var(--lux-ease);
    }

    .photo-page-back:hover {
      transform: translateY(-1px);
      background: var(--gold-light);
      box-shadow: 0 8px 18px rgba(22, 60, 49, 0.14);
    }

    .photo-page-heading { text-align: center; }

    .photo-page-eyebrow {
      margin: 0;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--accent-warm);
    }

    .photo-page-title {
      margin: 2px 0 0;
      font-family: 'Fraunces', Georgia, serif;
      font-size: 22px;
      font-weight: 700;
      color: var(--ink);
    }

    .photo-page-count {
      font-size: 13px;
      font-weight: 700;
      color: var(--muted);
      white-space: nowrap;
    }

    .photo-page-body {
      width: min(1320px, 100%);
      margin: 0 auto;
      padding: 30px 28px 64px;
    }

    /* Masonry columns keep portrait and landscape shots uncropped. */
    .photo-page-grid {
      column-count: 3;
      column-gap: 16px;
    }

    .photo-page-item {
      position: relative;
      display: block;
      width: 100%;
      margin: 0 0 16px;
      padding: 0;
      border: 1px solid var(--gold-border);
      border-radius: 14px;
      overflow: hidden;
      background: var(--white);
      cursor: pointer;
      box-shadow: var(--lux-s1);
      break-inside: avoid;
      transition: transform 0.45s var(--lux-spring), box-shadow 0.45s var(--lux-ease);
    }

    .photo-page-item img {
      display: block;
      width: 100%;
      height: auto;
      transition: transform 1s var(--lux-ease), filter 0.6s var(--lux-ease);
    }

    .photo-page-item:hover,
    .photo-page-item:focus-visible {
      transform: translateY(-4px);
      box-shadow: var(--lux-s3);
    }

    .photo-page-item:hover img,
    .photo-page-item:focus-visible img {
      transform: scale(1.05);
      filter: saturate(1.05);
    }

    .photo-page-item:hover .gallery-item-overlay,
    .photo-page-item:focus-visible .gallery-item-overlay {
      opacity: 1;
    }

    .photo-page-footer {
      display: grid;
      justify-items: center;
      gap: 14px;
      margin-top: 26px;
      padding-top: 28px;
      border-top: 1px solid var(--gold-border);
      text-align: center;
    }

    .photo-page-footer p {
      margin: 0;
      color: var(--muted);
      font-size: 14.5px;
    }

    @media (max-width: 1024px) {
      .photo-page-grid { column-count: 2; }
    }

    @media (max-width: 680px) {
      .photo-page-header { padding: 12px 16px; }
      .photo-page-title { font-size: 18px; }
      .photo-page-count { display: none; }
      .photo-page-back span { display: none; }
      .photo-page-back { padding: 9px 12px; }
      .photo-page-body { padding: 20px 16px 48px; }
      .photo-page-grid { column-count: 1; }
    }

    /* -- Footer ---------------------------------------------------------- */
    .site-footer-inner {
      align-items: flex-start;
      gap: 22px;
    }

    .footer-brand { max-width: 320px; }

    .footer-name {
      margin: 0;
      font-family: 'Fraunces', Georgia, serif;
      font-size: 16px;
      font-weight: 600;
      color: var(--gold-light);
    }

    .footer-line {
      margin: 5px 0 0;
      font-size: 12.5px;
      line-height: 1.55;
      color: rgba(253, 245, 228, 0.58);
    }

    .footer-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 8px 18px;
      max-width: 430px;
    }

    .footer-nav a {
      font-size: 13px;
      font-weight: 700;
      color: rgba(253, 245, 228, 0.78);
      text-decoration: none;
      transition: color 0.3s var(--lux-ease);
    }

    .footer-nav a:hover { color: var(--lux-gold-lite); }

    @media (max-width: 760px) {
      .site-footer-inner { flex-direction: column; align-items: flex-start; }
      .footer-nav { max-width: none; }
    }

    /* -- Contact console (channels + visit panel) ----------------------- */
    .contact-wrap {
      width: min(1120px, 100%);
      margin: 0 auto;
      text-align: center;
    }

    .contact-console {
      display: grid;
      grid-template-columns: minmax(0, 1.12fr) minmax(300px, 0.88fr);
      gap: 18px;
      margin-top: 26px;
      text-align: left;
    }

    .contact-channels {
      display: grid;
      gap: 12px;
      align-content: start;
    }

    /* Each row is one tap target: medallion, detail, arrow. */
    .contact-channel {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: 15px;
      width: 100%;
      padding: 16px 18px;
      text-align: left;
      text-decoration: none;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }

    .contact-channel.featured {
      border-color: var(--gold-border);
      background: linear-gradient(135deg, #ffffff 0%, #fbf3e4 100%);
      box-shadow: var(--lux-glow);
    }

    .contact-medallion {
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      color: var(--gold-light);
      background: linear-gradient(140deg, var(--teal) 0%, var(--deep) 100%);
      border: 1px solid rgba(236, 214, 166, 0.5);
      box-shadow: 0 8px 18px rgba(22, 60, 49, 0.22);
      transition: transform 0.5s var(--lux-spring);
    }

    .contact-medallion.gold {
      color: var(--navy-dark);
      background: linear-gradient(140deg, var(--gold-light) 0%, var(--accent-gold) 100%);
      border-color: var(--accent-warm);
    }

    .contact-channel:hover .contact-medallion { transform: scale(1.06) rotate(-4deg); }

    .contact-channel-body {
      display: grid;
      gap: 3px;
      min-width: 0;
    }

    .contact-channel-label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--accent-warm);
    }

    .contact-channel-tag {
      font-style: normal;
      font-size: 9px;
      letter-spacing: 0.12em;
      padding: 3px 8px;
      border-radius: 999px;
      background: var(--deep);
      color: var(--gold-light);
    }

    .contact-channel-value {
      font-family: 'Fraunces', Georgia, serif;
      font-size: 18px;
      font-weight: 600;
      color: var(--ink);
      overflow-wrap: anywhere;
    }

    .contact-channel-meta {
      font-size: 12px;
      font-weight: 700;
      color: var(--muted);
    }

    .contact-channel-go {
      display: grid;
      place-items: center;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid var(--gold-border);
      background: var(--soft);
      color: var(--accent-warm);
      font-size: 15px;
      font-weight: 800;
      transition: transform 0.45s var(--lux-spring), background 0.45s var(--lux-ease);
    }

    .contact-channel:hover .contact-channel-go {
      background: var(--gold-light);
      transform: translateX(4px);
    }

    /* The royal panel that closes the page. */
    .contact-visit {
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 13px;
      padding: 26px 24px;
      border-radius: 18px;
      color: var(--soft);
      background:
        radial-gradient(120% 80% at 100% 0%, rgba(200, 152, 74, 0.30) 0%, rgba(200, 152, 74, 0) 58%),
        linear-gradient(165deg, #1c4a3c 0%, var(--deep) 46%, var(--navy-dark) 100%);
      border: 1px solid rgba(236, 214, 166, 0.32);
      box-shadow: 0 26px 56px rgba(17, 35, 29, 0.20);
    }

    .contact-visit-eyebrow {
      position: relative;
      margin: 0;
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 0.19em;
      text-transform: uppercase;
      color: var(--lux-gold-lite);
    }

    .contact-visit-title {
      position: relative;
      margin: -7px 0 0;
      font-family: 'Fraunces', Georgia, serif;
      font-size: 19px;
      font-weight: 600;
      line-height: 1.34;
      color: var(--white);
    }

    .contact-visit-copy {
      position: relative;
      margin: 0;
      font-size: 13px;
      line-height: 1.6;
      color: rgba(251, 247, 239, 0.62);
    }

    .contact-visit-actions {
      position: relative;
      display: grid;
      gap: 9px;
      margin-top: 2px;
    }

    .contact-map-btn,
    .contact-book-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 12px 16px;
      border-radius: 999px;
      font-size: 13.5px;
      font-weight: 800;
      letter-spacing: 0.02em;
      cursor: pointer;
      text-decoration: none;
      transition: transform 0.4s var(--lux-spring), box-shadow 0.4s var(--lux-ease), background 0.4s var(--lux-ease);
    }

    .contact-map-btn {
      background: rgba(255, 255, 255, 0.07);
      border: 1px solid rgba(236, 214, 166, 0.45);
      color: var(--gold-light);
    }

    .contact-map-btn:hover {
      background: rgba(236, 214, 166, 0.16);
      transform: translateY(-2px);
    }

    .contact-book-btn {
      border: 1px solid var(--accent-warm);
      background: linear-gradient(135deg, var(--gold-light) 0%, var(--accent-gold) 100%);
      color: var(--navy-dark);
      box-shadow: 0 14px 30px rgba(160, 105, 41, 0.30);
    }

    .contact-book-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 20px 40px rgba(160, 105, 41, 0.38);
    }

    @media (max-width: 900px) {
      .contact-console { grid-template-columns: 1fr; }
    }

    @media (max-width: 560px) {
      .contact-channel {
        grid-template-columns: auto minmax(0, 1fr);
        gap: 12px;
        padding: 14px;
      }
      .contact-channel-go { display: none; }
      .contact-channel-value { font-size: 16px; }
      .contact-visit { padding: 22px 18px; }
    }

    /* -- Reservation console (landscape, one screen) -------------------- */
    .reserve-console {
      display: grid;
      grid-template-columns: minmax(310px, 0.82fr) minmax(0, 1.45fr);
      margin-top: 20px;
      border: 1px solid var(--gold-border);
      border-radius: 22px;
      overflow: hidden;
      background: var(--white);
      box-shadow: 0 30px 70px rgba(17, 35, 29, 0.16), 0 4px 12px rgba(17, 35, 29, 0.06);
      animation: revealUp 0.56s ease both;
    }

    /* Left rail: the royal summary */
    .reserve-aside {
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 30px 28px;
      background:
        radial-gradient(120% 80% at 100% 0%, rgba(200, 152, 74, 0.30) 0%, rgba(200, 152, 74, 0) 58%),
        linear-gradient(165deg, #1c4a3c 0%, var(--deep) 46%, var(--navy-dark) 100%);
      border-right: 1px solid rgba(236, 214, 166, 0.28);
      color: var(--soft);
    }

    /* Slow gold sheen so the panel never reads flat. */
    .royal-sheen {
      position: absolute;
      inset: -40% -60%;
      background: linear-gradient(115deg, transparent 42%, rgba(236, 214, 166, 0.13) 50%, transparent 58%);
      pointer-events: none;
      animation: royalSheen 9s var(--lux-ease) infinite;
    }

    @keyframes royalSheen {
      0%, 65% { transform: translateX(-38%); opacity: 0; }
      78%     { opacity: 1; }
      100%    { transform: translateX(38%); opacity: 0; }
    }

    .royal-crest {
      position: relative;
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      color: var(--lux-gold-lite);
      background: rgba(200, 152, 74, 0.16);
      border: 1px solid rgba(236, 214, 166, 0.55);
      box-shadow: 0 0 0 5px rgba(200, 152, 74, 0.08);
    }

    .reserve-aside-eyebrow {
      position: relative;
      margin: 0;
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 0.19em;
      text-transform: uppercase;
      color: var(--lux-gold-lite);
    }

    .reserve-aside-title {
      position: relative;
      margin: -8px 0 0;
      font-family: 'Fraunces', Georgia, serif;
      font-size: 20px;
      font-weight: 600;
      line-height: 1.32;
      color: var(--white);
    }

    .reserve-callout {
      position: relative;
      display: grid;
      gap: 5px;
      padding: 13px 15px;
      border-radius: 13px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(236, 214, 166, 0.26);
    }

    .reserve-callout-label {
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--lux-gold-lite);
    }

    .reserve-callout-copy {
      margin: 0;
      font-size: 12.5px;
      line-height: 1.55;
      color: rgba(251, 247, 239, 0.72);
    }

    .reserve-summary {
      position: relative;
      margin: 0;
      display: grid;
      gap: 1px;
    }

    .reserve-summary-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 12px;
      padding: 9px 0;
      border-bottom: 1px dashed rgba(236, 214, 166, 0.22);
    }

    .reserve-summary-row:last-child { border-bottom: 0; }

    .reserve-summary-row dt {
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.03em;
      color: rgba(251, 247, 239, 0.62);
    }

    .reserve-summary-row dd {
      margin: 0;
      font-size: 13.5px;
      font-weight: 800;
      color: var(--white);
      text-align: right;
    }

    .royal-assurances {
      position: relative;
      margin: auto 0 0;
      padding: 15px 0 0;
      list-style: none;
      display: grid;
      gap: 9px;
      border-top: 1px solid rgba(236, 214, 166, 0.22);
    }

    .royal-assurances li {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 12.5px;
      font-weight: 700;
      color: rgba(251, 247, 239, 0.82);
    }

    .royal-assurances svg {
      flex: 0 0 auto;
      color: var(--lux-gold-lite);
    }

    /* Right panel: the form itself */
    .reserve-form-panel {
      padding: 26px 30px 28px;
      background: linear-gradient(180deg, #ffffff 0%, var(--soft) 100%);
    }

    .reserve-form {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .reserve-form-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 14px;
      padding-bottom: 14px;
      margin-bottom: 16px;
      border-bottom: 1px solid var(--gold-border);
    }

    .reserve-form-eyebrow {
      margin: 0;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.17em;
      text-transform: uppercase;
      color: var(--accent-warm);
    }

    .reserve-form-title {
      margin: 3px 0 0;
      font-family: 'Fraunces', Georgia, serif;
      font-size: 21px;
      font-weight: 600;
      color: var(--ink);
    }

    .reserve-form-badge {
      flex: 0 0 auto;
      padding: 7px 13px;
      border-radius: 999px;
      background: var(--teal-light);
      border: 1px solid var(--teal-border);
      color: var(--deep);
      font-size: 11px;
      font-weight: 800;
      white-space: nowrap;
    }

    .reserve-grid {
      display: grid;
      grid-template-columns: repeat(12, minmax(0, 1fr));
      gap: 13px 14px;
    }

    .reserve-grid .span-3  { grid-column: span 3; }
    .reserve-grid .span-6  { grid-column: span 6; }
    .reserve-grid .span-12 { grid-column: span 12; }

    /* Compact field metrics keep the whole form inside one screen. */
    .reserve-grid .booking-field label {
      font-size: 10.5px;
      letter-spacing: 0.09em;
      color: var(--deep);
    }

    .reserve-grid .booking-field label .opt {
      font-weight: 600;
      text-transform: none;
      letter-spacing: 0;
      color: var(--muted);
    }

    .reserve-grid .field,
    .reserve-grid .date-input {
      width: 100%;
      min-height: 44px;
      padding: 10px 13px;
      border: 1px solid var(--line);
      border-radius: 11px;
      background: var(--white);
      font-size: 14px;
      font-weight: 600;
      color: var(--ink);
      transition: border-color 0.25s var(--lux-ease), box-shadow 0.25s var(--lux-ease);
    }

    .reserve-grid textarea.field {
      min-height: 62px;
      resize: vertical;
      font-weight: 500;
    }

    .reserve-grid .field:focus,
    .reserve-grid .date-input:focus {
      border-color: var(--accent-gold);
      box-shadow: 0 0 0 3px rgba(200, 152, 74, 0.18);
    }

    .reserve-grid .children-age-note {
      margin-top: 5px;
      padding: 5px 8px;
      font-size: 10px;
      font-weight: 700;
    }

    .reserve-submit {
      margin-top: 18px;
      width: 100%;
    }

    @media (max-width: 1080px) {
      .reserve-console { grid-template-columns: 1fr; }
      .reserve-aside {
        border-right: 0;
        border-bottom: 1px solid rgba(236, 214, 166, 0.28);
      }
      .royal-assurances {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        margin-top: 4px;
      }
    }

    @media (max-width: 680px) {
      .reserve-aside { padding: 24px 20px; }
      .reserve-form-panel { padding: 22px 20px 24px; }
      .royal-assurances { grid-template-columns: 1fr; }
      .reserve-form-badge { display: none; }
      .reserve-grid .span-3,
      .reserve-grid .span-6 { grid-column: span 6; }
    }

    /* ── Motion preferences ────────────────────────────────────────────── */
    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation-duration: 0.001ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.001ms !important;
        scroll-behavior: auto !important;
      }

      [data-reveal],
      .animate-on-scroll,
      .lux-split .lux-word,
      .hero-sub,
      .hero-grid-subtitle,
      .hero-location-pill,
      .hero-grid-actions {
        opacity: 1 !important;
        transform: none !important;
        filter: none !important;
      }

      .hero-exterior-photo,
      .hero-left-panel > .hero-grid-photo { animation: none !important; transform: scale(1.02); }

      /* No auto-scroll: the rows become plain swipeable strips. */
      .gallery-marquee-track {
        animation: none !important;
        transform: none !important;
      }

      .gallery-marquee-row {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }

      .gallery-marquee-item[aria-hidden='true'] { display: none; }

      .royal-sheen { display: none; }
    }
    /* ══ Phone layout ══════════════════════════════════════════════════════
       Deliberately last in the sheet. The handset rules above accumulated
       across six breakpoints (560 / 680 / 760 / 768 / 900 / 1024) and had
       begun to contradict each other — a header that stacked into a slab, a
       comparison table that dropped its own column labels, a booking form
       still in two columns at 390px. This block is the final word on how the
       page lays out on a phone. */

    @media (max-width: 768px) {
      /* One row, always. Stacking the brand over a full-width button turned
         the header into a ~295px slab covering the top third of the hero. */
      .topbar-wrap {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 8px 14px;
        min-height: 0;
      }

      .brand-wrap {
        width: auto;
        flex: 1 1 auto;
        min-width: 0;
        gap: 10px;
      }

      .brand-copy { min-width: 0; }

      .header-actions {
        width: auto;
        flex: 0 0 auto;
        flex-direction: row;
        margin-top: 0;
        justify-content: flex-end;
      }

      .header-actions .header-action-btn {
        width: auto;
        flex: 0 0 auto;
        min-height: 38px;
        padding: 0 13px;
        font-size: 12.5px;
        white-space: nowrap;
      }

      .logo-frame { width: 52px; height: 52px; flex: 0 0 auto; }
      .brand-name { font-size: 15.5px; line-height: 1.2; }
      .brand-tag { font-size: 9px; letter-spacing: 0.08em; padding: 3px 7px; }

      /* The stacked comparison rows used to lose their column headers
         entirely, leaving three unlabelled claims per topic that read as
         contradictions. Carry the heading down onto each cell instead. */
      .comparison-cell.hotel::before,
      .comparison-cell.homestay::before,
      .comparison-cell.benefit::before {
        display: block;
        margin-bottom: 4px;
        font-family: 'Manrope', sans-serif;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.13em;
        text-transform: uppercase;
        opacity: 0.6;
      }

      .comparison-cell.hotel::before    { content: 'Hotel stay'; }
      .comparison-cell.homestay::before { content: 'JinAagam HomeStay'; }
      .comparison-cell.benefit::before  { content: 'Your benefit'; }
    }

    @media (max-width: 560px) {
      .logo-frame { width: 46px; height: 46px; }
      .brand-name { font-size: 15px; white-space: nowrap; }
      .brand-tag { display: none; }
      .header-actions .header-action-btn { padding: 0 11px; font-size: 11.5px; }

      /* ── Hero ────────────────────────────────────────────────────────── */

      /* Every hero block shares one gutter, so the eyebrow, headline, pill and
         both buttons line up on the same left and right edges. */
      .hero-grid-content {
        left: 18px;
        right: 18px;
        width: auto;
        gap: 14px;
      }

      /* At 0.34em the eyebrow wrapped to two lines and stranded its gold rule
         out to the right of the first one. */
      .hero-grid-eyebrow,
      .hero-tag {
        font-size: 11px;
        letter-spacing: 0.1em;
      }

      .hero-grid-eyebrow::after,
      .hero-tag::after { display: none; }

      .hero-location-pill {
        width: 100%;
        align-items: center;
        gap: 9px;
        padding: 10px 14px;
        font-size: 12.5px;
        flex-wrap: nowrap;
      }

      /* Stacked, the two labels align under each other rather than wrapping
         mid-row and leaving the separator dangling at the end of line one. */
      .hero-pill-text {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 1px;
        min-width: 0;
      }

      .hero-pill-sep { display: none; }

      /* A column flex container that is still allowed to wrap puts the second
         button in a second COLUMN, off the side of the screen. */
      .hero-grid-actions {
        width: 100%;
        flex-direction: column;
        flex-wrap: nowrap;
        align-items: stretch;
        gap: 10px;
      }

      /* flex-basis: 100% resolves against the container HEIGHT once the
         direction is column, which stretched each button to 106px tall. */
      .hero-grid-actions .cta {
        width: 100%;
        flex: 0 0 auto;
        justify-content: center;
      }

      /* ── Sections ────────────────────────────────────────────────────── */

      /* Five full-width cards, each with two short words in it, made this
         section four screens tall for no gain. */
      .overview-stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }

      .overview-stat-card { padding: 18px 14px; gap: 6px; }
      .overview-stat-card svg { width: 26px; height: 26px; }
      .overview-stat-card strong { font-size: 20px; }
      .overview-stat-card span { font-size: 12px; }

      /* Two columns left every field about 120px wide, with labels wrapping
         and the date input clipping its own picker icon. */
      .reserve-grid .span-3,
      .reserve-grid .span-6,
      .reserve-grid .span-12 { grid-column: span 12; }

      /* A long address has nowhere to break and pushed out of its card. */
      .contact-channel-value {
        font-size: 15px;
        overflow-wrap: anywhere;
        word-break: break-word;
      }

      /* 20px-tall links sitting 8px apart are a coin toss to tap. */
      .footer-nav {
        gap: 2px 18px;
        row-gap: 4px;
      }

      .footer-nav a,
      .footer-links a {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 40px;
        min-width: 44px;
        padding: 2px 4px;
      }

      /* Nothing below 11px on a handset. */
      .travel-badge { font-size: 11px; }
      .contact-channel-tag { font-size: 11px; }
      .itinerary-time { font-size: 11px; }
      .reserve-grid .children-age-note { font-size: 11px; }
      .reserve-grid .booking-field label .opt { font-size: 11px; }
      .contact-channel-label,
      .reserve-aside-eyebrow,
      .reserve-callout-label,
      .reserve-form-eyebrow,
      .contact-visit-eyebrow { font-size: 11px; }
    }
    @media (max-width: 900px) {
      /* This grid had no handset rule at all and stayed three columns down to
         375px — roughly 97px per card, which clipped every heading to two
         letters and printed each aarti name on top of its own time. */
      .travel-guide-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    @media (max-width: 680px) {
      .travel-guide-grid { grid-template-columns: 1fr; }
      .travel-tip-grid { grid-template-columns: 1fr; }
      .travel-guide-card { padding: 20px 18px; }
    }
    @media (max-width: 900px) {
      /* Five equal columns and no handset rule at all: on a phone that left
         each step about 57px wide, clipping "Afternoon" to "AFTER" and setting
         every title one word per line. */
      .travel-itinerary-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    @media (max-width: 680px) {
      .travel-itinerary-grid {
        grid-template-columns: 1fr;
        gap: 8px;
      }

      /* A schedule reads top to bottom. The emoji becomes a leading marker with
         the time, stop and note stacked beside it — a timeline rather than five
         centred slivers. */
      .itinerary-step {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 13px;
        align-items: start;
        text-align: left;
        padding: 12px 14px;
      }

      .itinerary-emoji {
        grid-row: 1 / span 3;
        align-self: center;
        margin-bottom: 0;
        font-size: 25px;
        line-height: 1;
      }

      .itinerary-time { margin-bottom: 2px; }
      .itinerary-copy { margin-top: 2px; }
    }




  `;
