/* =========================================================
   VIDRIERÍA SOLUCIÓN | Interacciones de la página
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // Menú adaptable para celulares
  const navToggle = $("#navToggle");
  const siteNav = $("#siteNav");

  const closeMenu = () => {
    if (!navToggle || !siteNav) return;
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
  };

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const opened = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(opened));
      navToggle.setAttribute("aria-label", opened ? "Cerrar menú" : "Abrir menú");
    });
    $$("a", siteNav).forEach(link => link.addEventListener("click", closeMenu));
    document.addEventListener("click", event => {
      if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  // Filtro de servicios: todos, hogar o negocio
  const filterButtons = $$(".filter-btn");
  const serviceCards = $$(".card[data-category]");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      serviceCards.forEach(card => {
        const visible = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !visible);
        card.setAttribute("aria-hidden", String(!visible));
      });
    });
  });

  // Elegir automáticamente el servicio al pulsar una tarjeta
  const serviceSelect = $("#serviceSelect");
  $$('[data-select-service]').forEach(link => {
    link.addEventListener("click", () => {
      const requested = link.dataset.selectService;
      if (!serviceSelect || !requested) return;
      const matchingOption = [...serviceSelect.options].find(option =>
        option.value === requested || option.textContent.trim() === requested
      );
      if (matchingOption) serviceSelect.value = matchingOption.value;
    });
  });

  // Crear el texto de solicitud de cotización
  const quoteForm = $("#quoteForm");
  const quoteSummary = $("#quoteSummary");
  const copySummaryBtn = $("#copySummaryBtn");
  const statusMsg = $("#statusMsg");

  const showStatus = message => {
    if (statusMsg) statusMsg.textContent = message;
  };

  if (quoteForm && quoteSummary) {
    quoteForm.addEventListener("submit", event => {
      event.preventDefault();
      const service = serviceSelect?.value || "Trabajo en vidrio y aluminio";
      const measures = $("#measuresInput")?.value.trim() || "Por confirmar";
      const details = $("#detailsInput")?.value.trim() || "Sin detalles adicionales";

      quoteSummary.value = [
        "Hola, Vidriería Solución. Deseo solicitar una cotización.",
        `Servicio: ${service}.`,
        `Medidas aproximadas: ${measures}.`,
        `Detalles: ${details}.`,
        "Quedo atento(a) a su respuesta. Gracias."
      ].join("\n");
      showStatus("Tu mensaje está listo. Ahora puedes copiarlo y enviarlo.");
    });
  }

  // Copiar el mensaje generado
  if (copySummaryBtn && quoteSummary) {
    copySummaryBtn.addEventListener("click", async () => {
      const text = quoteSummary.value.trim();
      if (!text) {
        showStatus("Primero pulsa «Generar mensaje» para crear tu cotización.");
        return;
      }
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          quoteSummary.focus();
          quoteSummary.select();
          const copied = document.execCommand("copy");
          if (!copied) throw new Error("No se pudo copiar automáticamente");
        }
        showStatus("Mensaje copiado. Ya puedes pegarlo en WhatsApp.");
      } catch (error) {
        quoteSummary.focus();
        quoteSummary.select();
        showStatus("Seleccionamos el mensaje: cópialo con Ctrl + C.");
      }
    });
  }

  // Ampliar el código QR en una ventana modal
  const qrImage = $("#qrImage");
  const qrModal = $("#qrModal");
  const closeQrModal = $("#closeQrModal");

  const openModal = () => {
    if (!qrModal) return;
    qrModal.classList.add("is-open");
    qrModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeQrModal?.focus();
  };

  const hideModal = () => {
    if (!qrModal) return;
    qrModal.classList.remove("is-open");
    qrModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    qrImage?.focus();
  };

  if (qrImage && qrModal) {
    qrImage.setAttribute("tabindex", "0");
    qrImage.setAttribute("role", "button");
    qrImage.setAttribute("aria-label", "Ampliar código QR");
    qrImage.addEventListener("click", openModal);
    qrImage.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openModal();
      }
    });
  }
  closeQrModal?.addEventListener("click", hideModal);
  qrModal?.addEventListener("click", event => {
    if (event.target === qrModal) hideModal();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") hideModal();
  });

  // Actualizar automáticamente el año del pie de página
  const year = $("#currentYear");
  if (year) year.textContent = String(new Date().getFullYear());
});
