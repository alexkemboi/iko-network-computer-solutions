/*
 * Page <head> metadata. The same description drives both:
 *   - headTags(): HTML written into each prerendered page at build time
 *   - applyHead(): keeps the live document in sync in the browser
 */
import { SITE, absoluteUrl } from "./site";

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// JSON inside <script> must not be able to close the tag.
const safeJson = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

const robotsValue = (meta) =>
  meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/** [attribute, key, content] triples, in output order. */
const metaEntries = (meta) => {
  const url = absoluteUrl(meta.path);
  const image = absoluteUrl(meta.image || SITE.ogImage);
  const entries = [
    ["name", "description", meta.description],
    ["name", "robots", robotsValue(meta)],
    ["property", "og:type", meta.type || "website"],
    ["property", "og:site_name", SITE.name],
    ["property", "og:locale", SITE.locale],
    ["property", "og:title", meta.title],
    ["property", "og:description", meta.description],
    ["property", "og:url", url],
    ["property", "og:image", image],
    ["property", "og:image:width", "1200"],
    ["property", "og:image:height", "630"],
    ["property", "og:image:alt", meta.imageAlt || SITE.ogImageAlt],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", meta.title],
    ["name", "twitter:description", meta.description],
    ["name", "twitter:image", image],
    ["name", "twitter:image:alt", meta.imageAlt || SITE.ogImageAlt],
  ];
  if (meta.article) {
    entries.push(["property", "article:published_time", meta.article.published]);
    entries.push(["property", "article:modified_time", meta.article.modified || meta.article.published]);
    if (meta.article.section) entries.push(["property", "article:section", meta.article.section]);
  }
  return entries;
};

export const headTags = (meta) => {
  const lines = [`<title>${escapeHtml(meta.title)}</title>`];
  for (const [attr, key, content] of metaEntries(meta)) {
    lines.push(`<meta ${attr}="${key}" content="${escapeHtml(content)}"/>`);
  }
  if (!meta.noindex) lines.push(`<link rel="canonical" href="${escapeHtml(absoluteUrl(meta.path))}"/>`);
  if (meta.jsonLd) lines.push(`<script type="application/ld+json">${safeJson(meta.jsonLd)}</script>`);
  return lines.join("");
};

const upsertMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

export const applyHead = (meta) => {
  if (typeof document === "undefined") return;
  document.title = meta.title;
  for (const [attr, key, content] of metaEntries(meta)) upsertMeta(attr, key, content);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (meta.noindex) {
    if (canonical) canonical.remove();
  } else {
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", absoluteUrl(meta.path));
  }
};
