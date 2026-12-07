/*
 * Business details used by page metadata, structured data (JSON-LD), the
 * sitemap and visible contact blocks. Keep these accurate: search engines
 * compare them with what the page shows and with Google Business Profile.
 */
export const SITE = {
  name: "IKONEX Systems",
  legalName: "Ikonex Systems Limited",
  url: "https://ikonexsystems.com",
  email: "info@ikonexsystems.com",
  phone: "+254787088567",
  phoneDisplay: "+254 787 088 567",
  locality: "Nairobi",
  region: "Nairobi County",
  country: "KE",
  countryName: "Kenya",
  logo: "/logo-256.png",
  ogImage: "/og-image.png",
  ogImageAlt: "IKONEX Systems — IT services,consultancy and software development company in Kenya",
  locale: "en_KE",
  description:
    "Leading IT consultancy and software development company in Kenya offering custom software, ERP solutions, cloud services, system integration, IT support and digital transformation.",
  areaServed: ["Kenya", "Nairobi", "Africa"],
  // Add the full URL of each official profile when it exists. Empty entries are
  // hidden in the footer and left out of structured data.
  social: {
    linkedin: "",
    facebook: "",
    x: "",
    instagram: "",
    github: "",
  },
};

export const socialProfiles = () => Object.values(SITE.social).filter(Boolean);

export const absoluteUrl = (path = "/") => {
  if (/^https?:\/\//.test(path)) return path;
  return path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`;
};

const BRAND_SUFFIX = ` | ${SITE.name}`;

/** "Page name" → "Page name | IKONEX Systems" (unless it already names the brand). */
export const withBrand = (title) => (/ikonex/i.test(title) ? title : `${title}${BRAND_SUFFIX}`);
