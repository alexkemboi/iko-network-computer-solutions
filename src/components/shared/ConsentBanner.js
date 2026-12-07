import React, { useEffect, useState } from "react";
import { analyticsConfigured, readConsent, setConsent } from "../../analytics";

// Asks once before any analytics loads. Hidden when analytics isn't configured.
const ConsentBanner = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (analyticsConfigured && !readConsent()) setOpen(true);
  }, []);

  if (!open) return null;

  const choose = (value) => {
    setConsent(value);
    setOpen(false);
  };

  return (
    <div className="consent-banner" role="region" aria-label="Cookie consent">
      <p>
        We use analytics cookies to understand how visitors use this site and improve it. See our{" "}
        <a href="/privacy">privacy policy</a>.
      </p>
      <div className="consent-banner__actions">
        <button type="button" className="ix-btn ix-btn--ghost" onClick={() => choose("denied")}>
          Decline
        </button>
        <button type="button" className="ix-btn ix-btn--primary" onClick={() => choose("granted")}>
          Accept analytics
        </button>
      </div>
    </div>
  );
};

export default ConsentBanner;
