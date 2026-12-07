# SEO implementation & validation report — ikonexsystems.com

_Last updated: 27 October 2026_

## 1. What changed

### Rendering (the biggest fix)
The site was a client-rendered React app: crawlers and link-preview bots received an empty `<div id="root">`, the title "IKONEX SYSTEMS" and the description "Web site created using create-react-app" on **every** URL. Unknown URLs showed the homepage (soft 404s).

Now `npm run build` runs `scripts/prerender.js` after `react-scripts build`. It bundles the **same React components** for Node (using the webpack/Babel already shipped with react-scripts — no new dependencies, no framework migration) and writes:

- `build/<path>/index.html` for all 30 public pages — full content, unique `<title>`, description, canonical, robots, Open Graph, Twitter card and JSON-LD;
- `build/404.html` (noindex) for real 404 responses;
- `build/sitemap.xml`.

The browser bundle hydrates the prerendered HTML (`src/index.js`), so behaviour is unchanged for visitors. Inline component `<style>` blocks were switched to `dangerouslySetInnerHTML` (React escapes quotes inside `<style>` during server rendering, which broke hydration), and the theme provider starts from the server theme then switches before paint.

### Branding
- Removed CRA metadata, manifest ("React App" / "Create React App Sample"), the boilerplate README, the starter test and `reportWebVitals`.
- New favicon set from the official logo: `favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192/512.png`, maskable icon, `logo-256.png` (schema logo) and a 1200×630 `og-image.png`.

### Pages and content
| URL | Notes |
| --- | --- |
| `/` | Static H1 "Leading IT Consultancy & Software Development Company in Kenya", hero copy and CTAs **Request IT Consultation** / **Explore Our Solutions**; new sections: IT services (11 cards), industries served, differentiators, process, latest insights. Existing products, clients and contact kept. |
| `/services` | New IT services hub. |
| `/services/{it-consultancy, software-development, erp-solutions, web-development, mobile-app-development, cloud-solutions, system-integration, it-infrastructure, digital-transformation, business-intelligence, it-support}` | Overview, challenges, deliverables, benefits, technologies, industries, FAQs, related services/insights, consultation CTAs, breadcrumbs. |
| `/insights` + 10 articles | Original articles for decision-makers, cross-linked with service pages. |
| `/privacy` | Describes what the site actually collects (needs legal review). |
| Existing pages | `/what-we-do`, `/training`, `/research`, `/portfolio`, `/cyber-digital-services` keep their content and get unique metadata. |

Navigation: "What We Do" → **Services** mega menu pointing to the new service pages; added **Insights**. Footer: placeholder `href="/"` links replaced with real pages; dead social icons hidden until real profile URLs are added in `src/seo/site.js`.

### Structured data (JSON-LD)
- Every page: `Organization` (name, legal name, logo, phone, email, Nairobi address, areaServed).
- Home and `/services`: `ProfessionalService` with an `OfferCatalog` of services; home also `WebSite`.
- Service pages: `Service` + `FAQPage` (matches visible FAQs).
- Articles: `BlogPosting`. Lists: `ItemList`. All non-home pages: `BreadcrumbList`.
- No ratings, reviews, awards or invented claims.

### Performance
- Removed render-blocking Bootstrap 4 CSS from the retired MaxCDN and unused jQuery/Popper/Bootstrap JS (3 third-party scripts); Bootstrap 5 *reboot* (~2 KB) is bundled instead. Removed unused `react-bootstrap`.
- Google Font loads without blocking first render.
- Hero/product/logo images converted to WebP: hero 419 KB → 85 KB and 248 KB → 33 KB; logo 148 KB → 12 KB. Explicit width/height on hero and logo images; first hero image has `fetchpriority="high"`.
- ~29 MB of unused images removed from the repo.
- Headless Chrome (local, unthrottled) on 12 pages × desktop/mobile: **CLS ≤ 0.028**, no hydration errors, no horizontal overflow.

### Conversion & tracking
- Contact form: new "Consultation & Proposals" and "IT Services" options; every **Request IT Consultation** button pre-selects the relevant service.
- Spam protection: hidden honeypot field + minimum fill time (server-side, `server/mpesa-server.mjs`), in addition to the existing rate limit.
- `src/analytics.js`: GA4 or GTM, **loaded only after consent** (banner appears only when an ID is configured). Events: `generate_lead`, `consultation_click`, `click_to_call`, `click_email`, `web_vitals`.

## 2. Validation (`npm run build && npm run seo:audit`)
- 30 URLs in sitemap; each has a prerendered file, a unique title and description, a self-referencing canonical, `index, follow`, exactly one `<h1>`, OG/Twitter tags and valid JSON-LD.
- 0 broken internal links; `404.html` is noindex; no CRA strings remain.
- Remaining warnings (deliberate, as specified): homepage title is 71 characters and description 180 characters — Google may truncate them in results.

**Still to run after deploy** (needs the live URL): Google Rich Results Test and validator.schema.org on `/`, one service page and one article; PageSpeed Insights (mobile) on `/` and `/services/software-development`.

## 3. Admin steps (need server or Google account access)

1. **nginx (required for clean URLs and real 404s).** Install `server/nginx/ikonexsystems.conf` (instructions at the top of the file). It serves `build/<path>/index.html`, returns 404 with `404.html`, redirects http→https, www→apex and trailing slashes, and sets caching/security headers. Check that the certificate paths match Certbot's. Until then, if the current config uses `try_files $uri /index.html`, deep URLs fall back to the homepage HTML (JavaScript then fixes the content and head, but crawlers see the homepage metadata first).
2. **Google Search Console.** Add a *Domain* property for `ikonexsystems.com` and verify with the DNS TXT record (preferred). Alternatively set `GOOGLE_SITE_VERIFICATION=<token>` in the project `.env` on the server and redeploy. Then submit `https://ikonexsystems.com/sitemap.xml` and request indexing for `/` and `/services`.
3. **Google Analytics 4.** Create a GA4 property, put `REACT_APP_GA_MEASUREMENT_ID=G-…` (or `REACT_APP_GTM_ID=GTM-…`) in the project `.env` on the server, and redeploy. In GA4, mark `generate_lead` as a key event; optionally `consultation_click` and `click_to_call`. Link GA4 to Search Console (Admin → Product links) for query and landing-page reports.
4. **Google Business Profile.** Create or claim the profile with exactly the same name, phone (+254 787 088 567) and website. Add the street address to `src/seo/site.js` (`SITE`) once it can be published — LocalBusiness data currently lists only Nairobi.
5. **Social profiles.** Add official LinkedIn/Facebook/X/Instagram/GitHub URLs to `SITE.social` in `src/seo/site.js`. They then appear in the footer and as `sameAs` in structured data.
6. **Bing Webmaster Tools.** Import from Search Console.

## 4. Content to confirm before or soon after launch
Service pages were written from the services the site already lists. Please confirm, or edit `src/content/services.js`:
- **ERP:** HR/payroll and finance/general-ledger modules are described as buildable modules. Confirm, or reword as custom builds.
- **IT infrastructure:** structured cabling, firewalls and on-site servers.
- **IT support:** managed IT outsourcing and on-site support in Nairobi; maintaining software built by other developers.
- **Technologies named:** React Native (mobile), Docker (cloud), Power BI (BI), Windows/NAS (infrastructure). Remove any you don't use.
- **Commercial terms:** fixed-fee/day-rate consulting, source-code ownership transfer, and apps published under the client's developer accounts.
- **Privacy policy:** have it reviewed against your actual data handling (Data Protection Act, 2019; ODPC registration).

## 5. Remaining opportunities
- **Real case studies** (problem → solution → measurable result) for the POS, property, lending and ISP-billing deployments, with client permission. Genuine testimonials can be added once collected (no review markup without real reviews).
- **Location page.** A single, substantive "IT services in Nairobi" page with a Google Maps embed, once a public address exists.
- **Article images and authors.** Add an image per article and named authors with bios (E-E-A-T).
- **Bundle size.** Main JS is ~219 KB gzipped, now including all article and service text. If PageSpeed shows a slow INP/LCP on mobile, split article bodies into per-route chunks.
- **Thin existing pages.** `/training` and `/research` would benefit from more descriptive copy and their own FAQs.
- **Regular publishing.** Publish an insight every 2–4 weeks and link each new article to one or two service pages.
