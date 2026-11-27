/* ==========================================================================
   AGENDAMENTO — link externo, múltiplos WhatsApps e ações demonstrativas.
   Nunca envia mensagens automaticamente: apenas abre a conversa escolhida.
   ========================================================================== */

(function (root) {
  "use strict";

  var MR = (root.MR = root.MR || {});

  MR.initBooking = function (config) {
    var booking = config.booking || {};
    var isDemo = !!(config.meta && config.meta.demo);

    var contacts = ((config.contacts && config.contacts.whatsapp) || []).filter(function (contact) {
      return contact.enabled !== false && contact.number;
    });

    var sheet = document.getElementById("booking-sheet");
    var sheetList = sheet ? sheet.querySelector("[data-sheet-list]") : null;
    var sheetTitle = sheet ? sheet.querySelector("[data-sheet-title]") : null;
    var sheetIntro = sheet ? sheet.querySelector("[data-sheet-intro]") : null;
    var sheetNote = sheet ? sheet.querySelector("[data-sheet-note]") : null;
    var sheetClose = sheet ? sheet.querySelector("[data-sheet-close]") : null;
    var toastEl = document.getElementById("toast");

    var toastTimer = null;
    var pendingService = "";

    function toast(message, duration) {
      if (!toastEl) return;
      toastEl.textContent = message;
      toastEl.classList.add("is-visible");
      root.clearTimeout(toastTimer);
      toastTimer = root.setTimeout(function () {
        toastEl.classList.remove("is-visible");
      }, duration || 4600);
    }

    function whatsappUrl(contact, serviceName) {
      var message = contact.message || "";
      if (serviceName) {
        message += " Gostaria de saber sobre " + serviceName + ".";
      }
      return "https://wa.me/" + String(contact.number).replace(/\D/g, "") + "?text=" + encodeURIComponent(message);
    }

    function go(contact, serviceName) {
      if (!contact) return;
      var url = whatsappUrl(contact, serviceName);

      if (isDemo) {
        toast("Ação simulada: abriria o WhatsApp de " + contact.name + ". Nenhuma mensagem é enviada.");
        closeSheet();
        return;
      }

      root.open(url, "_blank", "noopener");
    }

    function renderSheet() {
      if (!sheetList) return;

      if (sheetTitle && booking.sheetTitle) sheetTitle.textContent = booking.sheetTitle;
      if (sheetIntro && booking.sheetIntro) sheetIntro.textContent = booking.sheetIntro;
      if (sheetNote) sheetNote.textContent = booking.sheetFooter || "";

      sheetList.innerHTML = contacts
        .map(function (contact) {
          return (
            "<li><button class=\"sheet__contact\" type=\"button\" data-wa=\"" +
            MR.render.esc(contact.id) +
            '"><span><span class="sheet__contact-name">' +
            MR.render.esc(contact.name) +
            '</span><span class="sheet__contact-meta">' +
            MR.render.esc(contact.role || "") +
            (contact.display ? " · " + MR.render.esc(contact.display) : "") +
            '</span></span><span class="sheet__contact-go" aria-hidden="true">' +
            MR.render.icons.arrowSmall +
            "</span></button></li>"
          );
        })
        .join("");
    }

    function openSheet(serviceName) {
      if (!sheet || typeof sheet.showModal !== "function") return;
      pendingService = serviceName || "";
      if (sheet.open) return;
      if (MR.trapFocus) MR.trapFocus(sheet);
      sheet.showModal();
      document.documentElement.classList.add("is-locked");
    }

    function closeSheet() {
      if (sheet && sheet.open) sheet.close();
    }

    function book(serviceName) {
      if (booking.externalUrl) {
        if (isDemo) {
          toast("Ação simulada: o botão principal abriria a agenda externa configurada.");
          return;
        }
        root.open(booking.externalUrl, "_blank", "noopener");
        return;
      }

      if (!contacts.length) {
        var target = document.getElementById("contato");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        toast("Nenhum contato de WhatsApp configurado para esta demonstração.");
        return;
      }

      if (contacts.length === 1) {
        go(contacts[0], serviceName);
        return;
      }

      openSheet(serviceName);
    }

    function contactById(id) {
      var found = null;
      contacts.forEach(function (contact) {
        if (contact.id === id) found = contact;
      });
      return found;
    }

    /* ------------------------------------------------------------ eventos */

    document.addEventListener("click", function (event) {
      var serviceTrigger = event.target.closest("[data-book-service]");
      if (serviceTrigger) {
        event.preventDefault();
        book(serviceTrigger.getAttribute("data-service-name") || "");
        return;
      }

      var bookTrigger = event.target.closest("[data-book]");
      if (bookTrigger) {
        event.preventDefault();
        book("");
        return;
      }

      var waTrigger = event.target.closest("[data-wa]");
      if (waTrigger) {
        event.preventDefault();
        go(contactById(waTrigger.getAttribute("data-wa")), pendingService);
        return;
      }

      var quickTrigger = event.target.closest("[data-quick]");
      if (quickTrigger && isDemo) {
        event.preventDefault();
        var labels = {
          instagram: "Instagram",
          maps: "Como chegar",
          review: "Avaliar no Google",
          phone: "Ligar"
        };
        var type = quickTrigger.getAttribute("data-quick");
        toast("Ação simulada nesta demonstração: " + (labels[type] || "link externo") + ".");
      }
    });

    if (sheet) {
      sheet.addEventListener("click", function (event) {
        if (event.target === sheet) closeSheet();
      });
      sheet.addEventListener("close", function () {
        document.documentElement.classList.remove("is-locked");
        pendingService = "";
      });
    }

    if (sheetClose) {
      sheetClose.addEventListener("click", closeSheet);
    }

    renderSheet();

    MR.booking = { book: book, toast: toast, contacts: contacts };
  };
})(window);
