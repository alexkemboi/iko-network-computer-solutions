/*
 * Build-time prerender entry (bundled for Node by scripts/prerender.js, never
 * shipped to browsers). Renders each public page to HTML so search engines and
 * link previews get full content and metadata without running JavaScript.
 */
import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { ThemeProvider } from "./theme/ThemeContext";
import { NOT_FOUND, PAGES, resolvePage } from "./routes";
import { setServerPath } from "./seo/location";
import { headTags } from "./seo/head";
import { ARTICLES } from "./content/articles";

export const pages = PAGES.map((p) => ({
  path: p.path,
  lastmod: (ARTICLES.find((a) => p.path === `/insights/${a.slug}`) || {}).dateModified
    || (ARTICLES.find((a) => p.path === `/insights/${a.slug}`) || {}).datePublished
    || null,
  noindex: Boolean(p.meta.noindex),
}));

export const render = (path) => {
  const page = path === null ? NOT_FOUND : resolvePage(path);
  setServerPath(path === null ? "/404" : path);
  const html = renderToString(
    <React.StrictMode>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </React.StrictMode>
  );
  return { html, head: headTags(page.meta), status: page.status || 200 };
};
