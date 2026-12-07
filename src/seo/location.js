/*
 * The current pathname, normalised ("/services/erp-solutions", "/" for home).
 * During build-time prerendering there is no window, so the prerenderer sets
 * `serverPath` before rendering each page.
 */
let serverPath = null;

export const setServerPath = (path) => {
  serverPath = path;
};

export const normalisePath = (path) => {
  const clean = String(path || "/").split(/[?#]/)[0].replace(/\/{2,}/g, "/").replace(/\/+$/, "");
  return clean || "/";
};

export const currentPath = () =>
  normalisePath(serverPath !== null || typeof window === "undefined" ? serverPath : window.location.pathname);

export const isServer = typeof window === "undefined";

// Set by src/index.js while React hydrates prerendered HTML, so state that
// depends on the browser (theme, media queries) starts out matching the server.
export const hydration = { active: false };
