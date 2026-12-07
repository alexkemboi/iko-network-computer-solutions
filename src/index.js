import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap-reboot.min.css';
import './theme/theme.css';
import './theme/components.css';
import './theme/pages.css';
import './index.css';
import App from './App';
import { ThemeProvider } from './theme/ThemeContext';
import { isPortalHash } from './portal/useHashRoute';
import { hydration } from './seo/location';
import { initAnalytics } from './analytics';

const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <ThemeProvider>
      <App/>
    </ThemeProvider>
  </React.StrictMode>
);

// Public pages are prerendered at build time (scripts/prerender.js): attach to
// that HTML instead of rebuilding it. The portal (#/login, #/app) renders fresh.
if (container.hasChildNodes() && !isPortalHash()) {
  hydration.active = true;
  ReactDOM.hydrateRoot(container, app);
} else {
  container.textContent = '';
  ReactDOM.createRoot(container).render(app);
}

initAnalytics();
