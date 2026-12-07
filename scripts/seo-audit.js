/*
 * SEO checks on the prerendered build (`npm run build && npm run seo:audit`).
 * Fails (exit 1) on problems that would hurt indexing; prints warnings for
 * things worth a look.
 */
const fs = require("fs");
const path = require("path");

const BUILD = path.resolve(__dirname, "..", "build");
const SITE = "https://ikonexsystems.com";
const errors = [];
const warnings = [];

const pageFile = (p) => (p === "/" ? path.join(BUILD, "index.html") : path.join(BUILD, p, "index.html"));
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const one = (html, re) => {
  const m = html.match(re);
  return m ? decode(m[1]) : null;
};

const sitemap = fs.readFileSync(path.join(BUILD, "sitemap.xml"), "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const paths = urls.map((u) => u.replace(SITE, "") || "/");
const robots = fs.readFileSync(path.join(BUILD, "robots.txt"), "utf8");
if (!robots.includes(`Sitemap: ${SITE}/sitemap.xml`)) errors.push("robots.txt does not reference the sitemap");
if (/^Disallow:\s*\/\s*$/m.test(robots)) errors.push("robots.txt blocks the whole site");

const seenTitles = new Map();
const seenDescriptions = new Map();
const internalLinks = new Set();
const rows = [];

for (const p of paths) {
  const file = pageFile(p);
  if (!fs.existsSync(file)) {
    errors.push(`${p}: sitemap URL has no prerendered file`);
    continue;
  }
  const html = fs.readFileSync(file, "utf8");
  const title = one(html, /<title>([^<]*)<\/title>/);
  const description = one(html, /<meta name="description" content="([^"]*)"/);
  const canonical = one(html, /<link rel="canonical" href="([^"]*)"/);
  const robotsMeta = one(html, /<meta name="robots" content="([^"]*)"/);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const ogImage = one(html, /<meta property="og:image" content="([^"]*)"/);
  const twitter = one(html, /<meta name="twitter:card" content="([^"]*)"/);
  const root = html.split('<div id="root">')[1] || "";
  const words = decode(root.replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " "))
    .split(/\s+/)
    .filter(Boolean).length;

  if (!title) errors.push(`${p}: missing <title>`);
  else {
    if (seenTitles.has(title)) errors.push(`${p}: duplicate title (also ${seenTitles.get(title)})`);
    seenTitles.set(title, p);
    if (title.length > 70) warnings.push(`${p}: title is ${title.length} chars (may be truncated)`);
  }
  if (!description) errors.push(`${p}: missing meta description`);
  else {
    if (seenDescriptions.has(description)) errors.push(`${p}: duplicate description (also ${seenDescriptions.get(description)})`);
    seenDescriptions.set(description, p);
    if (description.length < 70 || description.length > 170) warnings.push(`${p}: description is ${description.length} chars`);
  }
  const expectedCanonical = p === "/" ? `${SITE}/` : `${SITE}${p}`;
  if (canonical !== expectedCanonical) errors.push(`${p}: canonical is ${canonical}, expected ${expectedCanonical}`);
  if (!robotsMeta || /noindex/.test(robotsMeta)) errors.push(`${p}: robots meta is "${robotsMeta}"`);
  if (h1s !== 1) errors.push(`${p}: ${h1s} <h1> elements (expected 1)`);
  if (!ogImage || !twitter) errors.push(`${p}: missing Open Graph image or Twitter card`);
  if (words < 150) warnings.push(`${p}: only ${words} words of prerendered content`);

  const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!ldBlocks.length) errors.push(`${p}: no JSON-LD`);
  const types = [];
  for (const [, json] of ldBlocks) {
    try {
      const data = JSON.parse(json);
      for (const node of data["@graph"] || [data]) types.push(node["@type"]);
    } catch (e) {
      errors.push(`${p}: invalid JSON-LD (${e.message})`);
    }
  }

  for (const [, href] of root.matchAll(/href="([^"]+)"/g)) {
    if (href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/static/")) internalLinks.add(href.split(/[?#]/)[0]);
  }
  rows.push({ path: p, title: title && title.length, desc: description && description.length, words, schema: types.join(",") });
}

for (const href of internalLinks) {
  const clean = href.replace(/\/+$/, "") || "/";
  const exists = fs.existsSync(pageFile(clean)) || fs.existsSync(path.join(BUILD, clean));
  if (!exists) errors.push(`broken internal link: ${href}`);
}

if (!fs.existsSync(path.join(BUILD, "404.html"))) errors.push("build/404.html is missing");
else if (!/<meta name="robots" content="noindex/.test(fs.readFileSync(path.join(BUILD, "404.html"), "utf8"))) errors.push("404.html is not noindex");

const leftovers = ["React App", "create-react-app", "Create React App", "logo192", "Web site created using"];
for (const f of ["index.html", "manifest.json"]) {
  const text = fs.readFileSync(path.join(BUILD, f), "utf8");
  for (const word of leftovers) if (text.includes(word)) errors.push(`${f}: still contains "${word}"`);
}

console.table(rows);
console.log(`\n${paths.length} URLs in sitemap, ${internalLinks.size} distinct internal links checked.`);
warnings.forEach((w) => console.log(`WARN  ${w}`));
errors.forEach((e) => console.log(`ERROR ${e}`));
if (errors.length) process.exit(1);
console.log("SEO audit passed.");
