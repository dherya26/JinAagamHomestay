import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';

/**
 * Land on the hero, every time.
 *
 * Browsers restore the previous scroll offset on a reload, on a pull-to-refresh
 * and when a backgrounded tab is reopened. On a phone that happens constantly,
 * and it drops the guest halfway down the page instead of at the top — it reads
 * as the page scrolling itself. This is one page with no router, so there is no
 * navigation state worth restoring; only a real #section link should land
 * anywhere but the hero.
 *
 * This runs before React mounts so the browser never performs the restore.
 */
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
