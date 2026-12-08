document.addEventListener("DOMContentLoaded", () => {
  // 1. Mise à jour automatique de l'année dans le pied de page
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Menu mobile (bouton burger)
  const burgerBtn = document.getElementById("burgerBtn");
  const navLinks = document.getElementById("navLinks");

  if (burgerBtn && navLinks) {
    burgerBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        burgerBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Filtrage des réalisations (Tout / Projets / Certificats)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll("#realisationsGrid .item-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedFilter = btn.dataset.filter;

      cards.forEach((card) => {
        const category = card.dataset.category;
        const shouldShow = selectedFilter === "all" || category === selectedFilter;
        card.classList.toggle("hidden", !shouldShow);
      });
    });
  });

  // 4. Modale Certificat PDF (fonctionne pour tous les certificats présents et futurs)
  const modal = document.getElementById("certModal");
  const modalClose = document.getElementById("modalClose");
  const modalTitle = document.getElementById("modalTitle");
  const modalIssuer = document.getElementById("modalIssuer");
  const modalDesc = document.getElementById("modalDesc");
  const modalPdfActions = document.getElementById("modalPdfActions");
  const modalOpenTab = document.getElementById("modalOpenTab");
  const modalPdfViewer = document.getElementById("modalPdfViewer");
  const modalPdfFrame = document.getElementById("modalPdfFrame");
  const modalFallback = document.getElementById("modalFallback");
  const realisationsGrid = document.getElementById("realisationsGrid");

  const openCertificateModal = (triggerBtn) => {
    if (!modal) return;

    const title = triggerBtn.dataset.title || "Certificat";
    const issuer = triggerBtn.dataset.issuer || "";
    const desc = triggerBtn.dataset.desc || "";
    const pdfUrl = (triggerBtn.dataset.pdf || "").trim();

    modalTitle.textContent = title;
    modalIssuer.textContent = issuer;
    modalDesc.textContent = desc;

    if (pdfUrl) {
      modalOpenTab.href = pdfUrl;
      modalPdfActions.classList.remove("hidden");
      modalPdfFrame.src = pdfUrl;
      modalPdfViewer.classList.remove("hidden");
      modalFallback.classList.add("hidden");
    } else {
      modalPdfFrame.src = "";
      modalPdfViewer.classList.add("hidden");
      modalPdfActions.classList.add("hidden");
      modalFallback.classList.remove("hidden");
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  };

  const closeCertificateModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    // Libère le chargement du PDF à la fermeture
    if (modalPdfFrame) {
      modalPdfFrame.src = "";
    }
  };

  // Délégation d'événement : capte aussi les nouveaux certificats ajoutés plus tard
  if (realisationsGrid) {
    realisationsGrid.addEventListener("click", (event) => {
      const btn = event.target.closest(".btn-detail");
      if (btn) {
        openCertificateModal(btn);
      }
    });
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeCertificateModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeCertificateModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && modal.classList.contains("open")) {
      closeCertificateModal();
    }
  });
});