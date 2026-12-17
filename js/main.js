document.addEventListener("DOMContentLoaded", () => {
  // Menú móvil
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Filtro de servicios
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".card[data-category]");
  const serviceSelect = document.getElementById("serviceSelect");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      serviceCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Preseleccionar servicio desde la tarjeta
  document.querySelectorAll("[data-select-service]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const selected = trigger.dataset.selectService;
      if (serviceSelect && selected) {
        serviceSelect.value = selected;
      }
    });
  });

  // Resumen de cotización rápida
  const quoteForm = document.getElementById("quoteForm");
  const quoteSummary = document.getElementById("quoteSummary");
  const copySummaryBtn = document.getElementById("copySummaryBtn");
  const statusMsg = document.getElementById("statusMsg");

  if (quoteForm && quoteSummary) {
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const servicio = document.getElementById("serviceSelect")?.value || "Trabajo en vidrio/aluminio";
      const medidas = document.getElementById("measuresInput")?.value.trim() || "Por confirmar";
      const detalle = document.getElementById("detailsInput")?.value.trim() || "Sin detalles extra";

      quoteSummary.value =
        `Hola Vidriería Solución (Puno), deseo cotizar: ${servicio}. ` +
        `Medidas aprox.: ${medidas}. Detalles: ${detalle}.`;

      if (statusMsg) {
        statusMsg.textContent = "Resumen listo. Puedes copiarlo y enviarlo.";
      }
    });
  }

  if (copySummaryBtn && quoteSummary) {
    copySummaryBtn.addEventListener("click", async () => {
      const textToCopy = quoteSummary.value.trim();
      if (!textToCopy) {
        if (statusMsg) {
          statusMsg.textContent = "Primero genera el resumen de tu cotización.";
        }
        return;
      }

      try {
        await navigator.clipboard.writeText(textToCopy);
        if (statusMsg) {
          statusMsg.textContent = "Resumen copiado al portapapeles.";
        }
      } catch {
        quoteSummary.select();
        document.execCommand("copy");
        if (statusMsg) {
          statusMsg.textContent = "Resumen seleccionado/copiado.";
        }
      }
    });
  }

  // Ampliar QR en modal
  const qrImage = document.getElementById("qrImage");
  const qrModal = document.getElementById("qrModal");
  const closeQrModal = document.getElementById("closeQrModal");

  if (qrImage && qrModal) {
    qrImage.addEventListener("click", () => {
      qrModal.classList.add("is-open");
      qrModal.setAttribute("aria-hidden", "false");
    });
  }

  function hideModal() {
    if (!qrModal) return;
    qrModal.classList.remove("is-open");
    qrModal.setAttribute("aria-hidden", "true");
  }

  if (closeQrModal) {
    closeQrModal.addEventListener("click", hideModal);
  }

  if (qrModal) {
    qrModal.addEventListener("click", (event) => {
      if (event.target === qrModal) {
        hideModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      hideModal();
    }
  });

  // Año dinámico en footer
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }
});
