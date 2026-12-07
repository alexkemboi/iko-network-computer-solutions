// Prerender only: an image import becomes the same URL the browser build uses
// (hashed file from build/asset-manifest.json, or a data URL for small images
// that react-scripts inlines).
const fs = require("fs");
const path = require("path");

const INLINE_LIMIT = 10000; // react-scripts' IMAGE_INLINE_SIZE_LIMIT default
const MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".avif": "image/avif", ".svg": "image/svg+xml", ".bmp": "image/bmp" };

let manifest = null;

module.exports = function assetUrl(content) {
  const { manifest: manifestPath } = this.getOptions();
  if (!manifest) manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")).files;
  const file = this.resourcePath;
  const ext = path.extname(file).toLowerCase();
  const key = `static/media/${path.basename(file)}`;
  let url = manifest[key];
  if (!url) {
    const limit = Number(process.env.IMAGE_INLINE_SIZE_LIMIT || INLINE_LIMIT);
    if (ext !== ".svg" && content.length < limit) url = `data:${MIME[ext]};base64,${content.toString("base64")}`;
    else throw new Error(`No built asset for ${key} in asset-manifest.json`);
  }
  return `module.exports = ${JSON.stringify(url)};`;
};
module.exports.raw = true;
