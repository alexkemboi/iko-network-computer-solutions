import { Suspense, lazy, useEffect, useState } from 'react';
import './App.css';
import NavbarComponent from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Contact from "./components/Contact/Contact";
import ConsentBanner from "./components/shared/ConsentBanner";
import { resolvePage } from "./routes";
import { currentPath } from "./seo/location";
import { applyHead } from "./seo/head";
import { OrderProvider } from "./commerce/OrderContext";
import { isPortalHash } from "./portal/useHashRoute";

// The business portal (login, sign-up, dashboards) lives behind #/login, #/signup
// and #/app/... and is only downloaded when someone opens it.
const Portal = lazy(() => import("./portal/Portal"));

const usePortalRoute = () => {
  const [inPortal, setInPortal] = useState(isPortalHash);
  useEffect(() => {
    const onHash = () => setInPortal(isPortalHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return inPortal;
};

// One shared, rAF-throttled listener that feeds the cursor position to
// whichever card is hovered (used by the soft spotlight effect in theme.css).
const useCardSpotlight = () => {
  useEffect(() => {
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return undefined;
    let frame = null;
    const onMove = (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const card = e.target.closest && e.target.closest('.ix-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
};

function Website() {
  useCardSpotlight();
  const page = resolvePage(currentPath());

  // Prerendered pages already carry the right <head>; this keeps it correct in
  // development and when a server falls back to index.html for unknown URLs.
  useEffect(() => {
    applyHead(page.meta);
  }, [page]);

  return (
    <OrderProvider>
    <div>
          <NavbarComponent/>
          <main id="main-content">
            {page.render()}
            <Contact/>
          </main>
          <Footer/>
          <ConsentBanner/>
    </div>
    </OrderProvider>
  );
}

function App() {
  const inPortal = usePortalRoute();
  if (inPortal) {
    return (
      <Suspense fallback={<div className="px-splash" role="status">Loading…</div>}>
        <Portal />
      </Suspense>
    );
  }
  return <Website />;
}

export default App;
