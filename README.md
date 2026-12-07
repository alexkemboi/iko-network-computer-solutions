# IKONEX Systems website

Company website and client portal for **Ikonex Systems Limited**, an IT consultancy and software development company in Nairobi, Kenya — https://ikonexsystems.com.

- React 18 single-page app, **prerendered at build time** so every public page ships as complete HTML with its own metadata and structured data.
- Node API in `server/` (M-Pesa Express payments, contact form, client portal) — see [server/README.md](server/README.md).

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Development server on http://localhost:3000 (API mounted at `/api`). |
| `npm run build` | Production build into `build/`, then `scripts/prerender.js` writes one HTML file per page, `404.html` and `sitemap.xml`. |
| `npm run seo:audit` | Checks the build: unique titles/descriptions, canonicals, one H1 per page, JSON-LD, broken internal links, robots/sitemap. Run after `npm run build`. |
| `npm run test:server` | API tests. |
| `npm run api` | Run the API on its own (production uses pm2). |

## Where things live

| Path | Purpose |
| --- | --- |
| `src/routes.js` | Every public URL with its title, description and JSON-LD. Add new pages here. |
| `src/content/services.js` | Service pages (`/services/<slug>`). |
| `src/content/articles*.js` | Insights articles (`/insights/<slug>`). |
| `src/seo/site.js` | Business name, contact details, social profiles used in metadata and schema. |
| `src/seo/` | Head tags, Schema.org builders. |
| `src/analytics.js` | GA4 / GTM with consent, lead and click events. |
| `scripts/prerender.js` | Build-time rendering, 404 page and sitemap. |
| `server/nginx/ikonexsystems.conf` | Reference nginx site (clean URLs, real 404s, HTTPS, caching). |
| `docs/SEO.md` | SEO setup, Search Console / Analytics steps and validation report. |

## Adding content

- **Service page:** add an entry to `src/content/services.js` (follow the existing shape). It is routed, prerendered, added to the sitemap and the services hub automatically.
- **Article:** add an entry to an `src/content/articles*.js` file. Link to pages with `[anchor text](/path)`.

Then `npm run build && npm run seo:audit`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds on the VPS and copies `build/` to `/var/www/ikonexsystems`. The nginx site must serve the prerendered files — see `server/nginx/ikonexsystems.conf` and `docs/SEO.md`.
