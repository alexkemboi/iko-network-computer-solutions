/*
 * Google Analytics 4 / Google Tag Manager with consent.
 *
 * Configure at build time (root .env or the deploy environment):
 *   REACT_APP_GA_MEASUREMENT_ID=G-XXXXXXXXXX   (GA4 directly), or
 *   REACT_APP_GTM_ID=GTM-XXXXXXX               (Tag Manager — configure GA4 inside it)
 *
 * Nothing is loaded until the visitor accepts analytics in the consent banner
 * (Kenya Data Protection Act, 2019). Without an ID, analytics is off and the
 * banner never shows. Events are always pushed to window.dataLayer, so GTM
 * triggers can use them: generate_lead, consultation_click, click_to_call,
 * click_email, web_vitals.
 */
const GA_ID = (process.env.REACT_APP_GA_MEASUREMENT_ID || "").trim();
const GTM_ID = (process.env.REACT_APP_GTM_ID || "").trim();
const CONSENT_KEY = "ikonex-analytics-consent";

export const analyticsConfigured = Boolean(GA_ID || GTM_ID);

const dataLayer = () => {
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
};

function gtag() {
  // gtag.js expects the arguments object itself
  // eslint-disable-next-line prefer-rest-params
  dataLayer().push(arguments);
}

export const readConsent = () => {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch (e) {
    return null;
  }
};

let loaded = false;

const loadScript = (src) => {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
};

const loadTags = () => {
  if (loaded || !analyticsConfigured) return;
  loaded = true;
  gtag("consent", "update", { analytics_storage: "granted" });
  if (GTM_ID) {
    dataLayer().push({ "gtm.start": Date.now(), event: "gtm.js" });
    loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`);
  }
  if (GA_ID) {
    gtag("js", new Date());
    gtag("config", GA_ID, { anonymize_ip: true });
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`);
  }
};

export const setConsent = (value) => {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch (e) {
    /* storage unavailable: the choice lasts for this page view */
  }
  if (value === "granted") loadTags();
  else gtag("consent", "update", { analytics_storage: "denied" });
};

export const trackEvent = (name, params = {}) => {
  if (typeof window === "undefined") return;
  dataLayer().push({ event: name, ...params });
  if (GA_ID && loaded) gtag("event", name, params);
};

// Clicks on phone, email and consultation links anywhere on the site.
const trackClicks = (e) => {
  const link = e.target.closest && e.target.closest("a[href]");
  if (!link) return;
  const href = link.getAttribute("href") || "";
  const location = window.location.pathname;
  if (href.startsWith("tel:")) trackEvent("click_to_call", { link_url: href, page_path: location });
  else if (href.startsWith("mailto:")) trackEvent("click_email", { link_url: href, page_path: location });
  else if (link.hasAttribute("data-cta")) trackEvent("consultation_click", { cta: link.getAttribute("data-cta"), page_path: location });
};

const reportVital = ({ name, value, id }) =>
  trackEvent("web_vitals", {
    metric_name: name,
    metric_value: Math.round(name === "CLS" ? value * 1000 : value),
    metric_id: id,
    non_interaction: true,
  });

export const initAnalytics = () => {
  if (typeof window === "undefined") return;
  gtag("consent", "default", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  document.addEventListener("click", trackClicks, { capture: true, passive: true });
  if (readConsent() === "granted") loadTags();
  if (analyticsConfigured) {
    import("web-vitals").then(({ getCLS, getFID, getLCP, getTTFB }) => {
      getCLS(reportVital);
      getFID(reportVital);
      getLCP(reportVital);
      getTTFB(reportVital);
    });
  }
};
