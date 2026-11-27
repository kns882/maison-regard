/* ==========================================================================
   GALERIA — visualização ampliada com teclado, toque e retorno de foco
   ========================================================================== */

(function (root) {
  "use strict";

  var MR = (root.MR = root.MR || {});

  function pad(value) {
    return value < 10 ? "0" + value : String(value);
  }

  MR.initGallery = function (config) {
    var items = ((config.gallery && config.gallery.items) || []).filter(function (item) {
      return item.src;
    });

    var dialog = document.getElementById("lightbox");
    if (!dialog || !items.length || typeof dialog.showModal !== "function") return;

    var imageEl = dialog.querySelector("[data-lb-img]");
    var captionEl = dialog.querySelector("[data-lb-cap]");
    var countEl = dialog.querySelector("[data-lb-count]");
    var closeEl = dialog.querySelector("[data-lb-close]");
    var prevEl = dialog.querySelector("[data-lb-prev]");
    var nextEl = dialog.querySelector("[data-lb-next]");
    var figureEl = dialog.querySelector(".lb__figure");

    var index = 0;
    var lastTrigger = null;
    var touchStart = null;

    function show(nextIndex) {
      index = (nextIndex + items.length) % items.length;
      var item = items[index];

      imageEl.src = item.src;
      imageEl.alt = item.alt || "";
      captionEl.textContent = item.caption || item.alt || "";
      countEl.textContent = pad(index + 1) + " / " + pad(items.length);

      [items[(index + 1) % items.length], items[(index - 1 + items.length) % items.length]].forEach(
        function (neighbour) {
          if (!neighbour) return;
          var preload = new Image();
          preload.src = neighbour.src;
        }
      );
    }

    function open(trigger, startIndex) {
      lastTrigger = trigger || null;
      show(startIndex);
      if (MR.trapFocus) MR.trapFocus(dialog);
      dialog.showModal();
      document.documentElement.classList.add("is-locked");
    }

    function close() {
      if (dialog.open) dialog.close();
    }

    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-gallery-open]");
      if (!trigger) return;
      event.preventDefault();
      open(trigger, parseInt(trigger.getAttribute("data-gallery-open"), 10) || 0);
    });

    dialog.addEventListener("close", function () {
      document.documentElement.classList.remove("is-locked");
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    });

    closeEl.addEventListener("click", close);
    prevEl.addEventListener("click", function () {
      show(index - 1);
    });
    nextEl.addEventListener("click", function () {
      show(index + 1);
    });

    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        show(index + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(index - 1);
      }
    });

    figureEl.addEventListener("pointerdown", function (event) {
      touchStart = { x: event.clientX, y: event.clientY };
    });

    figureEl.addEventListener("pointerup", function (event) {
      if (!touchStart) return;
      var dx = event.clientX - touchStart.x;
      var dy = event.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) {
        show(dx < 0 ? index + 1 : index - 1);
      }
    });

    figureEl.addEventListener("pointercancel", function () {
      touchStart = null;
    });

    MR.gallery = { open: open, close: close };
  };
})(window);
