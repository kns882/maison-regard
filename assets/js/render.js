/* ==========================================================================
   RENDER — converte a configuração em HTML semântico.
   Nenhum texto comercial é escrito aqui: tudo vem de config/site.config.js.
   Funciona no navegador (window.MR.render) e no Node (module.exports).
   ========================================================================== */

(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  }
  root.MR = root.MR || {};
  root.MR.render = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  /* ------------------------------------------------------------ helpers */

  var ESCAPES = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };

  function esc(value) {
    if (value === null || value === undefined) return "";
    return String(value).replace(/[&<>"']/g, function (ch) {
      return ESCAPES[ch];
    });
  }

  function attrs(map) {
    return Object.keys(map)
      .filter(function (key) {
        return map[key] !== false && map[key] !== null && map[key] !== undefined;
      })
      .map(function (key) {
        return map[key] === true ? key : key + '="' + esc(map[key]) + '"';
      })
      .join(" ");
  }

  function list(value) {
    return Array.isArray(value) ? value.filter(Boolean) : [];
  }

  function money(price, locale) {
    if (!price || typeof price.from !== "number") return "";
    var formatted = new Intl.NumberFormat(locale || "pt-BR", {
      maximumFractionDigits: 0
    }).format(price.from);
    return "R$ " + formatted;
  }

  function visible(config, key) {
    return !config.visibility || config.visibility[key] !== false;
  }

  /* Fallback estático do CTA: agenda externa, seção de contato (quando existe)
     ou topo da página — usado sem JavaScript. */
  function bookingHref(config) {
    if (config.booking && config.booking.externalUrl) return config.booking.externalUrl;
    return visible(config, "info") ? "#contato" : "#inicio";
  }

  function splitBrand(name) {
    var words = String(name || "").trim().split(" ");
    if (words.length < 2) return esc(name);
    var last = words.pop();
    return esc(words.join(" ")) + " <em>" + esc(last) + "</em>";
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  /* -------------------------------------------------------------- icons */

  var ICONS = {
    instagram:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true" focusable="false"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle cx="17.2" cy="6.8" r=".95" fill="currentColor" stroke="none"/></svg>',
    pin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true" focusable="false"><path d="M12 21.2s7-6.3 7-11.2a7 7 0 1 0-14 0c0 4.9 7 11.2 7 11.2Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    star:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 3.6l2.55 5.4 5.85.78-4.3 4.06 1.1 5.83L12 16.9l-5.2 2.77 1.1-5.83L3.6 9.78l5.85-.78L12 3.6Z"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7.4 3.6 9.9 8.1 7.8 10.2a13.4 13.4 0 0 0 6 6l2.1-2.1 4.5 2.5-.9 2.9a1.7 1.7 0 0 1-1.8 1.2C10 20.1 3.9 14 3.2 6.3a1.7 1.7 0 0 1 1.2-1.8l3-.9Z"/></svg>',
    whatsapp:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.6 11.7a8.5 8.5 0 0 1-12.6 7.5L3.4 20.6l1.4-4.5a8.5 8.5 0 1 1 15.8-4.4Z"/><path d="M9.1 8.4c.3 3 2.7 5.4 5.7 5.7l1.1-1.1 2 1.1-.4 1.4c-.2.6-.8 1-1.4.9-3.7-.6-6.6-3.5-7.2-7.2-.1-.6.3-1.2.9-1.4l1.4-.4 1.1 2-1.1 1.1"/></svg>',
    arrow:
      '<svg viewBox="0 0 26 10" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true" focusable="false"><path d="M0 5h24"/><path d="M19.5 1 24 5l-4.5 4"/></svg>',
    arrowSmall:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true" focusable="false"><path d="M4 12h15"/><path d="M13.5 6.5 19 12l-5.5 5.5"/></svg>',
    chevronLeft:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true" focusable="false"><path d="M15 4.5 7.5 12 15 19.5"/></svg>',
    chevronRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true" focusable="false"><path d="M9 4.5 16.5 12 9 19.5"/></svg>',
    close:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5 5 19"/></svg>',
    expand:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true" focusable="false"><path d="M4 9V4h5M20 15v5h-5M20 9V4h-5M4 15v5h5"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8"/></svg>'
  };

  /* --------------------------------------------------------------- plate */

  function renderPlate(config) {
    var items = [{ key: "hero", src: config.hero.image, alt: config.hero.imageAlt }];

    if (config.hero.detailImage) {
      items.push({ key: "detail", src: config.hero.detailImage, alt: config.hero.detailAlt });
    }

    list(config.services.items).forEach(function (service) {
      if (service.image && service.enabled !== false) {
        items.push({
          key: "svc-" + service.id,
          src: service.image,
          alt: service.imageAlt || service.name
        });
      }
    });

    var stack = items
      .map(function (item, index) {
        return (
          '<div class="plate__item' +
          (index === 0 ? " is-active" : "") +
          '" data-plate-item="' +
          esc(item.key) +
          '" data-alt="' +
          esc(item.alt) +
          '">' +
          '<img src="' +
          esc(item.src) +
          '" alt="" ' +
          (index === 0 ? 'fetchpriority="high"' : 'loading="lazy"') +
          ' decoding="async">' +
          "</div>"
        );
      })
      .join("");

    return (
      '<div class="act__media">' +
      '<div class="plate" data-plate-root role="img" aria-label="' +
      esc(config.hero.imageAlt) +
      '">' +
      '<div class="plate__stack">' +
      stack +
      "</div>" +
      '<div class="plate__scrim" aria-hidden="true"></div>' +
      '<div class="plate__brand">' +
      '<span class="kicker">' +
      esc(config.brand.segment) +
      "</span>" +
      '<span class="plate__word">' +
      splitBrand(config.brand.name) +
      "</span>" +
      "</div>" +
      '<div class="plate__index" aria-hidden="true"><b data-plate-number>01</b><i>/</i><span>05</span></div>' +
      '<div class="plate__bar" aria-hidden="true"><span data-plate-bar></span></div>' +
      (visible(config, "plateCaption")
        ? '<div class="plate__caption" aria-hidden="true">' + esc(config.hero.caption) + "</div>"
        : "") +
      "</div>" +
      "</div>"
    );
  }

  /* ---------------------------------------------------------------- hero */

  function renderHero(config) {
    var lines = list(config.hero.title)
      .map(function (line, index) {
        return (
          '<span class="line"><span style="--i:' +
          index +
          '" class="' +
          (line.style === "italic" ? "italic" : "") +
          '">' +
          esc(line.text) +
          "</span></span>"
        );
      })
      .join("");

    var ctaHref = bookingHref(config);
    var secondary =
      config.hero.secondaryLabel && visible(config, "services")
        ? '<a class="link hero__secondary" href="#servicos">' +
          esc(config.hero.secondaryLabel) +
          ICONS.arrowSmall +
          "</a>"
        : "";

    return (
      '<header class="hero" id="inicio" data-plate="hero" data-index="01">' +
      '<div class="hero__top">' +
      '<span class="hero__brand">' +
      splitBrand(config.brand.name) +
      "</span>" +
      '<span class="hero__place">' +
      esc(config.brand.city) +
      " · BR</span>" +
      "</div>" +
      '<div class="hero__main">' +
      '<p class="eyebrow hero__eyebrow">' +
      esc(config.hero.eyebrow) +
      "</p>" +
      '<h1 class="display hero__title" data-lines>' +
      lines +
      "</h1>" +
      '<p class="hero__desc">' +
      esc(config.hero.description) +
      "</p>" +
      '<div class="hero__actions">' +
      '<a class="btn btn--light" href="' +
      esc(ctaHref) +
      '" data-book>' +
      '<span class="btn__label">' +
      esc(config.booking.ctaLabel) +
      "</span>" +
      '<span class="btn__arrow">' +
      ICONS.arrow +
      "</span></a>" +
      secondary +
      "</div>" +
      "</div>" +
      '<div class="hero__bottom">' +
      "<span>" +
      esc(config.hero.scrollLabel) +
      "</span>" +
      '<span class="rule" aria-hidden="true"></span>' +
      (config.meta.demo ? "<span>" + esc(config.meta.demoLabel) + "</span>" : "") +
      "</div>" +
      (config.hero.detailImage
        ? '<figure class="hero__detail"><img src="' +
          esc(config.hero.detailImage) +
          '" alt="' +
          esc(config.hero.detailAlt) +
          '" decoding="async"></figure>'
        : "") +
      "</header>"
    );
  }

  /* --------------------------------------------------------- quick links */

  function renderQuick(config) {
    var items = list(config.quickLinks).filter(function (item) {
      return item.enabled !== false && item.label;
    });

    if (!items.length || !visible(config, "quickLinks")) return "";

    return (
      '<nav class="quick" aria-label="Atalhos de contato">' +
      '<ul class="quick__list">' +
      items
        .map(function (item) {
          var external = item.external ? ' target="_blank" rel="noopener noreferrer"' : "";
          return (
            '<li class="quick__item">' +
            '<a class="quick__link" href="' +
            esc(item.href || "#contato") +
            '"' +
            external +
            ' data-quick="' +
            esc(item.type) +
            '">' +
            '<span class="quick__icon">' +
            (ICONS[item.icon] || ICONS.arrowSmall) +
            "</span>" +
            '<span class="quick__label">' +
            esc(item.label) +
            "</span>" +
            (item.value ? '<span class="quick__value">' + esc(item.value) + "</span>" : "") +
            "</a></li>"
          );
        })
        .join("") +
      "</ul></nav>"
    );
  }

  /* ------------------------------------------------------------ serviços */

  function renderServices(config) {
    var section = config.services;
    var items = list(section.items).filter(function (item) {
      return item.enabled !== false;
    });

    if (!items.length || !visible(config, "services")) return "";

    var rows = items
      .map(function (item, index) {
        var price = item.price
          ? '<span class="svc__price">' +
            (item.price.prefix ? "<small>" + esc(item.price.prefix) + "</small>" : "") +
            "<strong>" +
            esc(money(item.price, config.meta.lang)) +
            "</strong></span>"
          : "";

        return (
          '<li class="svc__item" data-plate-key="svc-' +
          esc(item.id) +
          '">' +
          '<a class="svc__row" href="#contato" data-book-service="' +
          esc(item.id) +
          '" data-service-name="' +
          esc(item.name) +
          '">' +
          '<span class="svc__idx">' +
          pad(index + 1) +
          "</span>" +
          (item.image
            ? '<span class="svc__thumb"><img src="' +
              esc(item.image) +
              '" alt="' +
              esc(item.imageAlt || item.name) +
              '" loading="lazy" decoding="async"></span>'
            : "") +
          '<span class="svc__main">' +
          '<span class="svc__name">' +
          esc(item.name) +
          "</span>" +
          (item.description ? '<span class="svc__desc">' + esc(item.description) + "</span>" : "") +
          (item.duration ? '<span class="svc__dur">' + esc(item.duration) + "</span>" : "") +
          "</span>" +
          '<span class="svc__aside">' +
          price +
          '<span class="svc__go" aria-hidden="true">' +
          ICONS.arrowSmall +
          "</span>" +
          "</span>" +
          "</a></li>"
        );
      })
      .join("");

    return (
      '<section class="section services" id="servicos" data-plate="services" data-index="02" aria-labelledby="servicos-title">' +
      '<div class="section__head">' +
      '<p class="eyebrow" data-reveal="rise">' +
      esc(section.eyebrow) +
      "</p>" +
      '<h2 class="h2" id="servicos-title" data-reveal="rise" style="--d:70ms">' +
      esc(section.title) +
      "</h2>" +
      '<p class="lede" data-reveal="rise" style="--d:140ms">' +
      esc(section.intro) +
      "</p>" +
      "</div>" +
      '<ul class="svc" data-reveal="rise" style="--d:60ms">' +
      rows +
      "</ul>" +
      (section.footnote ? '<p class="svc__note">' + esc(section.footnote) + "</p>" : "") +
      "</section>"
    );
  }

  /* ------------------------------------------------------------ portfólio */

  function renderGallery(config) {
    var section = config.gallery;
    var items = list(section.items).filter(function (item) {
      return item.src;
    });

    if (!items.length || !visible(config, "gallery")) return "";

    var figures = items
      .map(function (item, index) {
        return (
          '<li class="gallery__item g--' +
          esc(item.layout || "portrait") +
          '" data-reveal="mask" style="--d:' +
          (index % 3) * 70 +
          'ms">' +
          '<button class="gallery__btn" type="button" data-gallery-open="' +
          index +
          '" aria-label="Ampliar imagem: ' +
          esc(item.caption || item.alt) +
          '">' +
          '<span class="gallery__frame">' +
          '<img src="' +
          esc(item.src) +
          '" alt="' +
          esc(item.alt) +
          '" loading="lazy" decoding="async">' +
          '<span class="gallery__zoom" aria-hidden="true">' +
          ICONS.expand +
          "</span>" +
          "</span>" +
          '<span class="gallery__cap"><b>' +
          pad(index + 1) +
          "</b>" +
          esc(item.caption) +
          "</span>" +
          "</button></li>"
        );
      })
      .join("");

    return (
      '<section class="gatefold" id="portfolio" data-index="03" aria-labelledby="portfolio-title">' +
      '<div class="gatefold__head">' +
      '<div data-reveal="rise">' +
      '<p class="eyebrow" style="margin-bottom:16px">' +
      esc(section.eyebrow) +
      "</p>" +
      '<h2 class="h2" id="portfolio-title">' +
      esc(section.title) +
      "</h2>" +
      "</div>" +
      '<p class="lede" data-reveal="rise" style="--d:90ms">' +
      esc(section.intro) +
      "</p>" +
      '<div class="gatefold__meta" data-reveal="fade" style="--d:180ms">' +
      "<span>" +
      pad(items.length) +
      " imagens</span><span class=\"rule\"></span><span>" +
      esc(config.meta.demoLabel) +
      "</span></div>" +
      "</div>" +
      '<ul class="gallery" data-gallery>' +
      figures +
      "</ul>" +
      "</section>"
    );
  }

  /* -------------------------------------------------------------- ateliê */

  function renderProfessional(config) {
    var section = config.professional;

    if (!section || !section.title || !visible(config, "professional")) return "";

    return (
      '<section class="section pro" id="atelie" data-index="04" aria-labelledby="atelie-title">' +
      '<div class="section__head">' +
      '<p class="eyebrow" data-reveal="rise">' +
      esc(section.eyebrow) +
      "</p>" +
      '<h2 class="h2 pro__name" id="atelie-title" data-reveal="rise" style="--d:70ms">' +
      esc(section.title) +
      "</h2>" +
      '<p class="pro__role" data-reveal="fade" style="--d:140ms">' +
      esc(section.role) +
      "</p>" +
      "</div>" +
      '<div class="pro__bio">' +
      list(section.bio)
        .map(function (paragraph, index) {
          return '<p data-reveal="rise" style="--d:' + (index * 80) + 'ms">' + esc(paragraph) + "</p>";
        })
        .join("") +
      "</div>" +
      (section.quote
        ? '<blockquote class="pro__quote" data-reveal="rise">' + esc(section.quote) + "</blockquote>"
        : "") +
      (section.note ? '<p class="pro__note">' + esc(section.note) + "</p>" : "") +
      "</section>"
    );
  }

  function renderStill(config) {
    var section = config.professional;
    if (!section.image) return "";

    return (
      '<div class="act__media act__media--still">' +
      '<figure class="still">' +
      '<img src="' +
      esc(section.image) +
      '" alt="' +
      esc(section.imageAlt || section.name) +
      '" loading="lazy" decoding="async">' +
      '<figcaption class="still__cap"><span>' +
      esc(section.caption || section.name) +
      "</span><span>" +
      esc(config.brand.segment) +
      "</span></figcaption>" +
      "</figure></div>"
    );
  }

  /* --------------------------------------------------------- informações */

  function renderInfo(config) {
    var info = config.info;
    if (!visible(config, "info")) return "";

    var blocks = [];

    if (visible(config, "hours") && list(info.hours && info.hours.items).length) {
      blocks.push(
        '<div class="info__block"><dt class="info__dt">' +
          esc(info.hours.label) +
          '</dt><dd class="info__dd"><div class="info__hours">' +
          info.hours.items
            .map(function (row) {
              return "<div><span>" + esc(row.days) + "</span><span>" + esc(row.time) + "</span></div>";
            })
            .join("") +
          "</div></dd></div>"
      );
    }

    if (visible(config, "location") && info.location) {
      blocks.push(
        '<div class="info__block"><dt class="info__dt">' +
          esc(info.location.label) +
          '</dt><dd class="info__dd"><span class="strong">' +
          esc(info.location.venue) +
          "</span><br>" +
          esc(info.location.address) +
          "<br>" +
          esc(info.location.city) +
          (info.location.mapsHref
            ? '<a class="info__link" href="' +
              esc(info.location.mapsHref) +
              '" target="_blank" rel="noopener noreferrer" data-quick="maps">Como chegar ' +
              ICONS.external +
              "</a>"
            : "") +
          (info.location.note ? '<span class="info__tiny">' + esc(info.location.note) + "</span>" : "") +
          "</dd></div>"
      );
    }

    if (visible(config, "payments") && info.payments) {
      blocks.push(
        '<div class="info__block"><dt class="info__dt">' +
          esc(info.payments.label) +
          '</dt><dd class="info__dd"><div class="info__chips">' +
          list(info.payments.items)
            .map(function (item) {
              return "<span>" + esc(item) + "</span>";
            })
            .join("") +
          "</div>" +
          (info.payments.note ? '<span class="info__tiny">' + esc(info.payments.note) + "</span>" : "") +
          "</dd></div>"
      );
    }

    if (visible(config, "social") && info.social) {
      var socialItems = list(info.social.items).filter(function (item) {
        return item.href;
      });
      if (socialItems.length) {
        blocks.push(
          '<div class="info__block"><dt class="info__dt">' +
            esc(info.social.label) +
            '</dt><dd class="info__dd">' +
            socialItems
              .map(function (item) {
                return (
                  '<a class="info__link" href="' +
                  esc(item.href) +
                  '" target="_blank" rel="noopener noreferrer" data-quick="instagram">' +
                  esc(item.label) +
                  " · " +
                  esc(item.handle) +
                  "</a>"
                );
              })
              .join("<br>") +
            "</dd></div>"
        );
      }
    }

    if (visible(config, "phone") && info.phone) {
      blocks.push(
        '<div class="info__block"><dt class="info__dt">' +
          esc(info.phone.label) +
          '</dt><dd class="info__dd"><a class="info__link" href="' +
          esc(info.phone.href) +
          '" data-quick="phone">' +
          esc(info.phone.value) +
          "</a>" +
          (info.phone.note ? '<span class="info__tiny">' + esc(info.phone.note) + "</span>" : "") +
          "</dd></div>"
      );
    }

    var contacts = list(config.contacts.whatsapp).filter(function (contact) {
      return contact.enabled !== false && contact.number;
    });

    var talk = "";
    if (visible(config, "whatsapp") && contacts.length) {
      talk =
        '<div class="talk">' +
        '<p class="talk__title">WhatsApp</p>' +
        '<ul class="talk__list">' +
        contacts
          .map(function (contact) {
            return (
              '<li><button class="talk__item" type="button" data-wa="' +
              esc(contact.id) +
              '">' +
              "<span><span class=\"talk__name\">" +
              esc(contact.name) +
              '</span><span class="talk__meta">' +
              esc(contact.role || "") +
              (contact.display ? " · " + esc(contact.display) : "") +
              "</span></span>" +
              '<span class="talk__go" aria-hidden="true">' +
              ICONS.whatsapp +
              "</span></button></li>"
            );
          })
          .join("") +
        "</ul></div>";
    }

    return (
      '<section class="section info" id="contato" data-index="05" aria-labelledby="contato-title">' +
      '<div class="section__head">' +
      '<p class="eyebrow" data-reveal="rise">' +
      esc(info.eyebrow) +
      "</p>" +
      '<h2 class="h2" id="contato-title" data-reveal="rise" style="--d:70ms">' +
      esc(info.title) +
      "</h2>" +
      '<p class="lede" data-reveal="rise" style="--d:140ms">' +
      esc(info.intro) +
      "</p>" +
      "</div>" +
      '<dl class="info__grid" data-reveal="fade">' +
      blocks.join("") +
      "</dl>" +
      talk +
      "</section>"
    );
  }

  function renderFooter(config) {
    var year = new Date().getFullYear();

    return (
      '<footer class="footer">' +
      '<div><p class="footer__brand">' +
      splitBrand(config.brand.name) +
      "</p>" +
      (config.meta.demoNotice ? '<p class="footer__note">' + esc(config.meta.demoNotice) + "</p>" : "") +
      "</div>" +
      '<div class="footer__row"><span>© ' +
      year +
      " " +
      esc(config.brand.name) +
      "</span><span>" +
      esc(config.brand.segment) +
      " · " +
      esc(config.brand.city) +
      '</span><a href="#inicio">Voltar ao topo</a></div>' +
      "</footer>"
    );
  }

  /* --------------------------------------------------------------- montagem */

  function renderSite(config) {
    var closeAct = "";

    if (visible(config, "professional") || visible(config, "info")) {
      closeAct =
        '<div class="act act--close">' +
        renderStill(config) +
        renderProfessional(config) +
        renderInfo(config) +
        renderFooter(config) +
        "</div>";
    }

    var bookbar = "";

    if (visible(config, "mobileBookingBar")) {
      var hasWhats = list(config.contacts && config.contacts.whatsapp).some(function (contact) {
        return contact.enabled !== false && contact.number;
      });
      var barHint = config.booking.externalUrl
        ? "Agenda online"
        : hasWhats
        ? "Atendimento por WhatsApp"
        : "Fale com o ateliê";
      bookbar =
        '<div class="bookbar" data-bookbar>' +
        '<a class="bookbar__btn" href="' +
        esc(bookingHref(config)) +
        '" data-book>' +
        '<span class="bookbar__label"><b>' +
        esc(config.booking.ctaLabel) +
        "</b><span>" +
        esc(barHint) +
        "</span></span>" +
        '<span class="bookbar__icon">' +
        ICONS.arrowSmall +
        "</span></a></div>";
    }

    return (
      '<div class="act act--open">' +
      renderPlate(config) +
      renderHero(config) +
      renderQuick(config) +
      renderServices(config) +
      "</div>" +
      renderGallery(config) +
      closeAct +
      bookbar
    );
  }

  function renderMeta(config) {
    var meta = config.meta;
    var base = meta.canonical || "";
    var image = meta.ogImage || config.hero.image;
    var absoluteImage = image && image.indexOf("http") === 0 ? image : base + image;

    return {
      title: meta.title,
      description: meta.description,
      robots: (meta.robots.index ? "index" : "noindex") + "," + (meta.robots.follow ? "follow" : "nofollow"),
      canonical: base,
      ogImage: absoluteImage,
      locale: meta.locale,
      themeColor: meta.themeColor,
      lang: meta.lang
    };
  }

  function renderJsonLd(config) {
    if (!config.meta.structuredData) return "";

    var info = config.info || {};
    var location = info.location || {};
    var phone = (config.contacts.phones || [])[0] || info.phone || {};

    var data = {
      "@context": "https://schema.org",
      "@type": "BeautySalon",
      name: config.brand.name,
      description: config.meta.description,
      url: config.meta.canonical,
      image: config.meta.canonical + (config.meta.ogImage || config.hero.image),
      telephone: phone.number ? "+" + String(phone.number).replace(/^\+/, "") : undefined,
      priceRange: "R$ 45–150",
      address: {
        "@type": "PostalAddress",
        streetAddress: location.address || "",
        addressLocality: config.brand.city,
        addressRegion: "SP",
        postalCode: "00000-000",
        addressCountry: "BR"
      },
      areaServed: config.brand.city,
      knowsLanguage: ["pt-BR"],
      sameAs: list(info.social && info.social.items)
        .filter(function (item) {
          return item.href;
        })
        .map(function (item) {
          return item.href;
        }),
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "09:00",
          closes: "19:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday"],
          opens: "09:00",
          closes: "16:00"
        }
      ],
      makesOffer: list(config.services.items)
        .filter(function (item) {
          return item.enabled !== false;
        })
        .map(function (item) {
          return {
            "@type": "Offer",
            name: item.name,
            priceCurrency: "BRL",
            price: item.price ? item.price.from : undefined,
            availability: "https://schema.org/InStock"
          };
        })
    };

    return JSON.stringify(data);
  }

  return {
    renderSite: renderSite,
    renderMeta: renderMeta,
    renderJsonLd: renderJsonLd,
    esc: esc,
    money: money,
    icons: ICONS
  };
});
