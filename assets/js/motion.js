/* ==========================================================================
   MOTION — revelações, painel fotográfico reativo e parallax discreto
   ========================================================================== */

(function (root) {
  "use strict";

  var MR = (root.MR = root.MR || {});

  /* Mantém o foco dentro de um <dialog> modal (Tab e Shift+Tab em ciclo). */
  MR.trapFocus = function (dialog) {
    if (!dialog || dialog.dataset.trap === "1") return;
    dialog.dataset.trap = "1";
    dialog.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") return;
      var nodes = dialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      var list = Array.prototype.filter.call(nodes, function (el) {
        return el.getClientRects().length > 0 && getComputedStyle(el).visibility !== "hidden";
      });
      if (!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  };
  var reduceQuery = root.matchMedia ? root.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var started = false;

  function prefersReduced() {
    return !!(reduceQuery && reduceQuery.matches);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function revealAll() {
    var nodes = document.querySelectorAll("[data-reveal], [data-lines]");
    Array.prototype.forEach.call(nodes, function (node) {
      node.classList.add("is-in");
    });
  }

  /* ---------------------------------------------------------- revelações */

  function initReveals() {
    var nodes = document.querySelectorAll("[data-reveal], [data-lines]");

    if (!("IntersectionObserver" in root) || prefersReduced()) {
      revealAll();
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -9% 0px", threshold: 0.05 }
    );

    Array.prototype.forEach.call(nodes, function (node) {
      observer.observe(node);
    });
  }

  /* ---------------------------------------------------- painel fotográfico */

  function initPlate() {
    var plate = document.querySelector("[data-plate-root]");
    if (!plate) return;

    var items = Array.prototype.slice.call(plate.querySelectorAll("[data-plate-item]"));
    var numberEl = plate.querySelector("[data-plate-number]");
    var bar = plate.querySelector("[data-plate-bar]");
    var sections = document.querySelectorAll("[data-plate]");
    var current = "hero";
    var activeSection = "hero";
    var serviceDefault = "detail";

    function setPlate(key) {
      if (!key || key === current) return;
      var next = null;
      items.forEach(function (item) {
        if (item.getAttribute("data-plate-item") === key) next = item;
      });
      if (!next) return;

      items.forEach(function (item) {
        item.classList.toggle("is-active", item === next);
      });
      current = key;

      var alt = next.getAttribute("data-alt");
      if (alt) plate.setAttribute("aria-label", alt);
    }

    if ("IntersectionObserver" in root) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            activeSection = entry.target.getAttribute("data-plate");
            if (numberEl) numberEl.textContent = entry.target.getAttribute("data-index") || "01";
            setPlate(activeSection === "services" ? serviceDefault : activeSection);
          });
        },
        { rootMargin: "-46% 0px -46% 0px" }
      );

      Array.prototype.forEach.call(sections, function (section) {
        observer.observe(section);
      });
    }

    var canHover = root.matchMedia ? root.matchMedia("(hover: hover) and (min-width: 900px)") : null;
    if (canHover && canHover.matches) {
      var serviceList = document.querySelector(".svc");
      var serviceItems = document.querySelectorAll(".svc__item");

      Array.prototype.forEach.call(serviceItems, function (item) {
        function preview() {
          if (activeSection !== "services") return;
          setPlate(item.getAttribute("data-plate-key"));
        }
        item.addEventListener("mouseenter", preview);
        item.addEventListener("focusin", preview);
      });

      if (serviceList) {
        serviceList.addEventListener("mouseleave", function () {
          if (activeSection === "services") setPlate(serviceDefault);
        });
      }
    }

    function updateBar() {
      if (!bar) return;
      var max = document.documentElement.scrollHeight - root.innerHeight;
      var progress = max > 0 ? clamp(root.scrollY / max, 0, 1) : 0;
      bar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }

    updateBar();
    root.addEventListener("scroll", updateBar, { passive: true });
    root.addEventListener("resize", updateBar);
  }

  /* ------------------------------------------------------------- parallax */

  function initParallax() {
    if (prefersReduced()) return;

    var frames = Array.prototype.slice.call(document.querySelectorAll(".gallery__frame"));
    var plateImages = Array.prototype.slice.call(document.querySelectorAll(".plate__item img"));
    var openAct = document.querySelector(".act--open");

    if (!frames.length && !plateImages.length) return;

    var ticking = false;

    function update() {
      ticking = false;
      var vh = root.innerHeight;

      frames.forEach(function (frame) {
        var rect = frame.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        var progress = clamp((rect.top + rect.height / 2 - vh / 2) / vh, -0.65, 0.65);
        var img = frame.querySelector("img");
        if (img) img.style.setProperty("--py", (progress * -38).toFixed(1) + "px");
      });

      if (openAct && plateImages.length) {
        var rect = openAct.getBoundingClientRect();
        var total = Math.max(1, rect.height - vh);
        var progress = clamp(-rect.top / total, 0, 1);
        var shift = ((progress - 0.5) * -30).toFixed(1) + "px";
        plateImages.forEach(function (img) {
          img.style.setProperty("--py", shift);
        });
      }
    }

    function request() {
      if (ticking) return;
      ticking = true;
      root.requestAnimationFrame(update);
    }

    root.addEventListener("scroll", request, { passive: true });
    root.addEventListener("resize", request);
    update();
  }

  /* --------------------------------------------------------------- barra */

  function initBookbar() {
    var bar = document.querySelector("[data-bookbar]");
    var hero = document.querySelector(".hero");
    if (!bar || !hero) return;

    var ticking = false;

    function update() {
      ticking = false;
      var threshold = Math.max(280, hero.offsetHeight * 0.72);
      bar.classList.toggle("is-visible", root.scrollY > threshold);
    }

    root.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        root.requestAnimationFrame(update);
      },
      { passive: true }
    );

    update();
  }

  MR.motion = {
    start: function () {
      if (started) return;
      started = true;
      initReveals();
      initPlate();
      initParallax();
      initBookbar();
    },
    revealAll: revealAll
  };
})(window);
