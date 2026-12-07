/*
 * Build-time prerendering (runs after `react-scripts build`, see package.json).
 *
 *  1. Bundles src/ssr-entry.js for Node with the webpack + Babel preset that
 *     react-scripts already ships (no extra dependencies). CSS imports are
 *     ignored and image imports resolve to the hashed URLs in
 *     build/asset-manifest.json, so markup matches the browser build exactly.
 *  2. Renders every public page into build/<path>/index.html with its own
 *     <title>, description, canonical, Open Graph/Twitter tags and JSON-LD.
 *     The browser bundle then hydrates that HTML (src/index.js).
 *  3. Writes build/404.html and build/sitemap.xml.
 *
 * Optional env: GOOGLE_SITE_VERIFICATION=<token> adds the Search Console meta tag.
 */
process.env.NODE_ENV = "production";
process.env.BABEL_ENV = "production";

const fs = require("fs");
const path = require("path");
const webpack = require("webpack");

const ROOT = path.resolve(__dirname, "..");
const BUILD = path.join(ROOT, "build");
const OUT = path.join(ROOT, "node_modules", ".cache", "ikonex-ssr");
const SITE_URL = "https://ikonexsystems.com";

// Same root .env files react-scripts reads (already-set variables win).
for (const name of [".env.production.local", ".env.local", ".env.production", ".env"]) {
  const file = path.join(ROOT, name);
  if (!fs.existsSync(file)) continue;
  for (const line of fs.readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}

const fail = (msg) => {
  console.error(`\nPrerender failed: ${msg}\n`);
  process.exit(1);
};

if (!fs.existsSync(path.join(BUILD, "asset-manifest.json"))) fail("run `react-scripts build` first.");

const reactAppEnv = Object.fromEntries(
  Object.keys(process.env)
    .filter((k) => /^REACT_APP_/.test(k))
    .map((k) => [`process.env.${k}`, JSON.stringify(process.env[k])])
);

const config = {
  mode: "production",
  target: "node",
  context: ROOT,
  entry: path.join(ROOT, "src", "ssr-entry.js"),
  output: { path: OUT, filename: "ssr.js", library: { type: "commonjs2" }, clean: true },
  optimization: { minimize: false },
  devtool: false,
  performance: { hints: false },
  resolve: { extensions: [".js", ".jsx", ".mjs", ".json"] },
  // Packages load from node_modules at render time (same React as the browser build).
  externals: [({ request }, cb) => (/^[a-z@][^:]*$/i.test(request) ? cb(null, `commonjs ${request}`) : cb())],
  module: {
    rules: [
      {
        test: /\.(js|mjs|jsx)$/,
        include: path.join(ROOT, "src"),
        loader: require.resolve("babel-loader"),
        options: {
          babelrc: false,
          configFile: false,
          compact: false,
          presets: [[require.resolve("babel-preset-react-app"), { runtime: "automatic" }]],
          cacheDirectory: false,
        },
      },
      { test: /\.css$/, type: "javascript/auto", loader: path.join(__dirname, "ssr-loaders", "ignore.js") },
      {
        test: /\.(png|jpe?g|gif|webp|avif|svg|bmp)$/,
        type: "javascript/auto",
        loader: path.join(__dirname, "ssr-loaders", "asset-url.js"),
        options: { manifest: path.join(BUILD, "asset-manifest.json") },
      },
    ],
  },
  plugins: [new webpack.DefinePlugin(reactAppEnv)],
};

const escapeXml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const fillTemplate = (template, { head, html }) => {
  let out = template
    .replace(/<title>[\s\S]*?<\/title>/, "")
    .replace(/<meta\s+name="description"[^>]*>/, "");
  const verification = (process.env.GOOGLE_SITE_VERIFICATION || "").trim();
  const extra = verification ? `<meta name="google-site-verification" content="${verification.replace(/"/g, "")}"/>` : "";
  out = out.replace(/(<meta name="viewport"[^>]*>)/, `$1${head}${extra}`);
  if (!out.includes(head)) fail("could not find the viewport meta tag in build/index.html.");
  const rootTag = '<div id="root"></div>';
  if (!out.includes(rootTag)) fail("could not find <div id=\"root\"></div> in build/index.html.");
  return out.replace(rootTag, `<div id="root">${html}</div>`);
};

webpack(config, (err, stats) => {
  if (err || stats.hasErrors()) {
    console.error(err || stats.toString({ all: false, errors: true }));
    fail("the server bundle did not compile.");
  }

  // Keep the untouched template so re-running the prerender is safe.
  const templatePath = path.join(OUT, "template.html");
  const indexPath = path.join(BUILD, "index.html");
  const indexHtml = fs.readFileSync(indexPath, "utf8");
  if (!indexHtml.includes('<div id="root"></div>')) fail("build/index.html is already prerendered — run a fresh build.");
  fs.writeFileSync(templatePath, indexHtml);
  const template = indexHtml;

  const ssr = require(path.join(OUT, "ssr.js"));
  const written = [];

  for (const page of ssr.pages) {
    const result = ssr.render(page.path);
    const file = page.path === "/" ? indexPath : path.join(BUILD, page.path, "index.html");
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, fillTemplate(template, result));
    written.push(page);
  }

  fs.writeFileSync(path.join(BUILD, "404.html"), fillTemplate(template, ssr.render(null)));

  const urls = written
    .filter((p) => !p.noindex)
    .map((p) => {
      const loc = p.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${p.path}`;
      return `  <url><loc>${escapeXml(loc)}</loc>${p.lastmod ? `<lastmod>${p.lastmod}</lastmod>` : ""}</url>`;
    });
  fs.writeFileSync(
    path.join(BUILD, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
  );

  console.log(`Prerendered ${written.length} pages + 404.html; sitemap.xml lists ${urls.length} URLs.`);
});
