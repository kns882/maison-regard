/* ==========================================================================
   APP — inicialização: tema, renderização, metadados e abertura editorial
   ========================================================================== */

(function (root) {
  "use strict";

  var config = root.MAISON_REGARD;
  var MR = root.MR;

  if (!config || !MR || !MR.render) {
    if (root.console) root.console.error("[Maison Regard] Configuração ou renderizador ausente.");
    return;
  }

  var doc = document;
  var rootEl = doc.documentElement;

  /* ---------------------------------------------------------------- tema */

  function applyTheme() {
    var theme = config.theme || {};
    var colors = theme.colors || {};

    Object.keys(colors).forEach(function (key) {
      var cssVar = "--" + key.replace(/[A-Z]/g, function (letter) {
        return "-" + letter.toLowerCase();
      });
      rootEl.style.setProperty(cssVar, colors[key]);
    });

    if (theme.fonts) {
      if (theme.fonts.display) rootEl.style.setProperty("--font-display", theme.fonts.display);
      if (theme.fonts.sans) rootEl.style.setProperty("--font-sans", theme.fonts.sans);
    }

    if (theme.radius) rootEl.style.setProperty("--radius", theme.radius);
    if (theme.plateRatio) rootEl.style.setProperty("--plate-w", theme.plateRatio);
  }

  /* -------------------------------------------------------------- render */

  function render() {
    var site = doc.getElementById("site");
    if (!site) return;
    site.innerHTML = MR.render.renderSite(config);
    rootEl.lang = config.meta.lang || "pt-BR";
  }

  /* ----------------------------------------------------------- metadados */

  function setMeta(attribute, name, value) {
    if (!value) return;
    var selector = "meta[" + attribute + '="' + name + '"]';
    var tag = doc.head.querySelector(selector);
    if (!tag) {
      tag = doc.createElement("meta");
      tag.setAttribute(attribute, name);
      doc.head.appendChild(tag);
    }
    tag.setAttribute("content", value);
  }

  function syncMeta() {
    var meta = MR.render.renderMeta(config);

    doc.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta("name", "robots", meta.robots);
    setMeta("name", "theme-color", meta.themeColor);

    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:url", meta.canonical);
    setMeta("property", "og:image", meta.ogImage);
    setMeta("property", "og:site_name", config.brand.name);
    setMeta("property", "og:locale", meta.locale);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    setMeta("name", "twitter:image", meta.ogImage);

    var canonical = doc.head.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", meta.canonical);

    var jsonLd = doc.getElementById("jsonld");
    if (jsonLd) jsonLd.textContent = MR.render.renderJsonLd(config);
  }

  /* ------------------------------------------------------------- abertura */

  function begin() {
    var plate = doc.querySelector(".plate");
    if (plate) plate.classList.add("is-ready");
    if (MR.motion) MR.motion.start();
  }

  function boot() {
    applyTheme();
    render();
    syncMeta();

    if (MR.initGallery) MR.initGallery(config);
    if (MR.initBooking) MR.initBooking(config);

    var intro = doc.getElementById("intro");
    var reduced = root.matchMedia ? root.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
    var seen = false;

    try {
      seen = root.sessionStorage.getItem("mr-intro") === "1";
    } catch (error) {
      seen = false;
    }

    if (intro && !reduced && !seen) {
      try {
        root.sessionStorage.setItem("mr-intro", "1");
      } catch (error) {
        /* modo privado: segue sem memória */
      }

      root.setTimeout(function () {
        intro.classList.add("is-done");
        begin();
        root.setTimeout(function () {
          if (intro.parentNode) intro.parentNode.removeChild(intro);
        }, 1300);
      }, 900);
    } else {
      if (intro && intro.parentNode) intro.parentNode.removeChild(intro);
      begin();
    }
  }

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
