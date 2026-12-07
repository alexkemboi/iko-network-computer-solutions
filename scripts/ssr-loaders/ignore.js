// Prerender only: stylesheets are already in the browser build.
module.exports = function ignoreCss() {
  return "module.exports = {};";
};
