/*
 * Schema.org JSON-LD builders. Everything here must match what the page
 * visibly shows — no ratings, reviews or claims that are not on the site.
 */
import { SITE, absoluteUrl, socialProfiles } from "./site";

const ORG_ID = `${SITE.url}/#organization`;
const BUSINESS_ID = `${SITE.url}/#business`;
const WEBSITE_ID = `${SITE.url}/#website`;

const address = {
  "@type": "PostalAddress",
  addressLocality: SITE.locality,
  addressRegion: SITE.region,
  addressCountry: SITE.country,
};

const areaServed = [
  { "@type": "Country", name: "Kenya" },
  { "@type": "City", name: "Nairobi" },
  { "@type": "Place", name: "East Africa" },
];

const contactPoint = {
  "@type": "ContactPoint",
  contactType: "sales",
  telephone: SITE.phone,
  email: SITE.email,
  areaServed: "KE",
  availableLanguage: ["en", "sw"],
};

const withSameAs = (node) => {
  const sameAs = socialProfiles();
  return sameAs.length ? { ...node, sameAs } : node;
};

export const organizationSchema = () =>
  withSameAs({
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: `${SITE.url}/`,
    logo: { "@type": "ImageObject", url: absoluteUrl(SITE.logo), width: 256, height: 256 },
    image: absoluteUrl(SITE.ogImage),
    description: SITE.description,
    email: SITE.email,
    telephone: SITE.phone,
    address,
    areaServed,
    contactPoint,
  });

export const professionalServiceSchema = (services = []) =>
  withSameAs({
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    image: absoluteUrl(SITE.ogImage),
    logo: absoluteUrl(SITE.logo),
    description: SITE.description,
    telephone: SITE.phone,
    email: SITE.email,
    address,
    areaServed,
    parentOrganization: { "@id": ORG_ID },
    ...(services.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "IT services",
            itemListElement: services.map((s) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: s.name, url: absoluteUrl(`/services/${s.slug}`) },
            })),
          },
        }
      : {}),
  });

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE.url}/`,
  name: SITE.name,
  alternateName: SITE.legalName,
  inLanguage: "en-KE",
  publisher: { "@id": ORG_ID },
});

export const serviceSchema = (service) => ({
  "@type": "Service",
  "@id": `${absoluteUrl(`/services/${service.slug}`)}#service`,
  name: service.name,
  serviceType: service.name,
  description: service.description,
  url: absoluteUrl(`/services/${service.slug}`),
  provider: { "@id": ORG_ID },
  areaServed,
  ...(service.industries && service.industries.length ? { audience: { "@type": "BusinessAudience", audienceType: service.industries.join(", ") } } : {}),
});

export const breadcrumbSchema = (crumbs) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: absoluteUrl(c.path),
  })),
});

export const faqSchema = (faqs) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a) },
  })),
});

export const articleSchema = (article) => ({
  "@type": "BlogPosting",
  "@id": `${absoluteUrl(`/insights/${article.slug}`)}#article`,
  headline: article.title,
  description: article.description,
  image: absoluteUrl(SITE.ogImage),
  datePublished: article.datePublished,
  dateModified: article.dateModified || article.datePublished,
  inLanguage: "en-KE",
  articleSection: article.category,
  author: { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
  mainEntityOfPage: absoluteUrl(`/insights/${article.slug}`),
});

export const itemListSchema = (name, items) => ({
  "@type": "ItemList",
  name,
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    url: absoluteUrl(item.path),
  })),
});

/** Wraps nodes in one @graph document. */
export const graph = (nodes) => ({ "@context": "https://schema.org", "@graph": nodes.filter(Boolean) });

/** "[text](/path)" → "text" for plain-text contexts (meta tags, JSON-LD). */
export const stripLinks = (text) => String(text || "").replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1");
