/* ==========================================================================
   Gaivota Academia — Experiência Moderna de Clube Atlético & Aquático
   Hero com cenas interativas + Galeria filtrável com Lightbox + Scroll Reveal
   + Seletor de planos + Grade verificada de horários + Menu mobile acessível
   ========================================================================== */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. Grade verificada do site atual (horarios.php)
        Horários sujeitos a alteração sem aviso prévio.
     ------------------------------------------------------------------------ */
  const DAY_LABELS = {
    segunda: "Segunda-feira",
    terca: "Terça-feira",
    quarta: "Quarta-feira",
    quinta: "Quinta-feira",
    sexta: "Sexta-feira",
    sabado: "Sábado",
  };

  const CATEGORY_LABELS = {
    ginastica: "Ginástica",
    hidroginastica: "Hidroginástica",
  };

  const SCHEDULE_DATA = {
    ginastica: {
      segunda: [
        { time: "07:00", title: "Bike", meta: "Regina Ferreira · Sala 3", duration: "30 min.", group: "bike", tone: "energy" },
        { time: "07:45", title: "GAP", meta: "Regina Ferreira · Sala 1", duration: "45 min.", group: "funcional", tone: "energy" },
        { time: "08:30", title: "Mat Pilates", meta: "Regina Ferreira · Sala 1", duration: "60 min.", group: "pilates", tone: "balance" },
        { time: "09:30", title: "Along. / Relax.", meta: "Regina Ferreira · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "10:00", title: "Bike", meta: "Regina Ferreira · Sala 3", duration: "30 min.", group: "bike", tone: "energy" },
        { time: "14:00", title: "Zumba", meta: "Fabiana · Sala 1", duration: "60 min.", group: "zumba", tone: "energy" },
        { time: "15:00", title: "Strong", meta: "Fabiana · Sala 1", duration: "60 min.", group: "funcional", tone: "energy" },
        { time: "16:00", title: "Along. / Relax.", meta: "Fabiana · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "17:30", title: "Mat Pilates", meta: "Thais Nizo · Sala 1", duration: "60 min.", group: "pilates", tone: "balance" },
        { time: "18:30", title: "Alongamento", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "18:30", title: "Zumba", meta: "Júlia · Sala 1", duration: "60 min.", group: "zumba", tone: "energy" },
        { time: "19:00", title: "Abdominal", meta: "Thais Nizo · Sala 3", duration: "30 min.", group: "abdominal", tone: "aqua" },
        { time: "19:30", title: "Mat Pilates", meta: "Thais Nizo · Sala 1", duration: "45 min.", group: "pilates", tone: "balance" },
        { time: "20:15", title: "Step", meta: "Thais Nizo · Sala 1", duration: "45 min.", group: "step", tone: "energy" },
      ],
      terca: [
        { time: "07:00", title: "Along. / Relax.", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "07:30", title: "Bike", meta: "Thais Nizo · Sala 3", duration: "30 min.", group: "bike", tone: "energy" },
        { time: "08:00", title: "Mat Pilates", meta: "Thais Nizo · Sala 1", duration: "60 min.", group: "pilates", tone: "balance" },
        { time: "09:00", title: "Step", meta: "Thais Nizo · Sala 1", duration: "45 min.", group: "step", tone: "energy" },
        { time: "09:45", title: "Ritmos", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "zumba", tone: "energy" },
        { time: "10:15", title: "Along. / Relax.", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "14:00", title: "Circuito", meta: "Seyne · Sala 1", duration: "60 min.", group: "funcional", tone: "energy" },
        { time: "16:00", title: "Along. / Relax.", meta: "Seyne · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "16:30", title: "Mat Pilates", meta: "Amanda · Sala 1", duration: "60 min.", group: "pilates", tone: "balance" },
        { time: "17:30", title: "Along. / Relax.", meta: "Amanda · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "18:00", title: "GAP", meta: "Amanda · Sala 1", duration: "30 min.", group: "funcional", tone: "energy" },
        { time: "20:30", title: "Boxe", meta: "Seyne · Sala 1", duration: "60 min.", group: "funcional", tone: "energy" },
      ],
      quarta: [
        { time: "07:00", title: "Bike", meta: "Regina Ferreira · Sala 3", duration: "45 min.", group: "bike", tone: "energy" },
        { time: "08:00", title: "Abdominal", meta: "Regina Ferreira · Sala 1", duration: "30 min.", group: "abdominal", tone: "aqua" },
        { time: "09:30", title: "Along. / Relax.", meta: "Regina Ferreira · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "10:00", title: "Bike", meta: "Regina Ferreira · Sala 3", duration: "30 min.", group: "bike", tone: "energy" },
        { time: "14:00", title: "Step", meta: "Thais Nizo · Sala 1", duration: "45 min.", group: "step", tone: "energy" },
        { time: "15:00", title: "Circuito", meta: "Thais Nizo · Sala 1", duration: "60 min.", group: "funcional", tone: "energy" },
        { time: "16:00", title: "Abdominal", meta: "Thais Nizo · Sala 3", duration: "30 min.", group: "abdominal", tone: "aqua" },
        { time: "17:00", title: "Along. / Relax.", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "17:30", title: "Mat Pilates", meta: "Thais Nizo · Sala 1", duration: "60 min.", group: "pilates", tone: "balance" },
        { time: "18:30", title: "Step Iniciante", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "step", tone: "energy" },
        { time: "19:00", title: "Step Avançado", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "step", tone: "energy" },
        { time: "19:30", title: "Mat Pilates", meta: "Thais Nizo · Sala 1", duration: "60 min.", group: "pilates", tone: "balance" },
        { time: "20:30", title: "Hit", meta: "Thais Nizo · Sala 1", duration: "45 min.", group: "funcional", tone: "energy" },
      ],
      quinta: [
        { time: "07:00", title: "Along. / Relax.", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "07:30", title: "Bike", meta: "Thais Nizo · Sala 3", duration: "30 min.", group: "bike", tone: "energy" },
        { time: "08:00", title: "Abdominal", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "abdominal", tone: "aqua" },
        { time: "08:30", title: "Hit", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "funcional", tone: "energy" },
        { time: "09:00", title: "Step", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "step", tone: "energy" },
        { time: "09:30", title: "Zumba", meta: "Marina · Sala 1", duration: "60 min.", group: "zumba", tone: "energy" },
        { time: "10:30", title: "Along. / Relax.", meta: "Thais Nizo · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "14:00", title: "Hit", meta: "Seyne · Sala 1", duration: "30 min.", group: "funcional", tone: "energy" },
        { time: "16:00", title: "Abdominal", meta: "Seyne · Sala 1", duration: "30 min.", group: "abdominal", tone: "aqua" },
        { time: "17:30", title: "Along. / Relax.", meta: "Amanda · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "18:00", title: "Step Avançado", meta: "Amanda · Sala 1", duration: "30 min.", group: "step", tone: "energy" },
        { time: "18:30", title: "Bike", meta: "Seyne · Sala 3", duration: "30 min.", group: "bike", tone: "energy" },
        { time: "19:00", title: "Alongamento", meta: "Seyne · Sala 3", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "20:30", title: "Hit", meta: "Seyne · Sala 1", duration: "45 min.", group: "funcional", tone: "energy" },
      ],
      sexta: [
        { time: "07:00", title: "Bike", meta: "Regina Ferreira · Sala 3", duration: "30 min.", group: "bike", tone: "energy" },
        { time: "07:30", title: "Ritmos", meta: "Regina Ferreira · Sala 1", duration: "30 min.", group: "zumba", tone: "energy" },
        { time: "08:00", title: "Abdominal", meta: "Regina Ferreira · Sala 1", duration: "30 min.", group: "abdominal", tone: "aqua" },
        { time: "08:30", title: "Mat Pilates", meta: "Regina Ferreira · Sala 1", duration: "60 min.", group: "pilates", tone: "balance" },
        { time: "09:30", title: "Along. / Relax.", meta: "Regina Ferreira · Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
        { time: "10:00", title: "Bike", meta: "Regina Ferreira · Sala 3", duration: "30 min.", group: "bike", tone: "energy" },
        { time: "14:00", title: "Zumba", meta: "Fabiana · Sala 1", duration: "60 min.", group: "zumba", tone: "energy" },
        { time: "17:15", title: "Mat Pilates", meta: "Monica · Sala 1", duration: "45 min.", group: "pilates", tone: "balance" },
        { time: "18:00", title: "Bike", meta: "Monica · Sala 3", duration: "45 min.", group: "bike", tone: "energy" },
        { time: "19:30", title: "Mat Pilates", meta: "Monica · Sala 1", duration: "60 min.", group: "pilates", tone: "balance" },
      ],
      sabado: [
        { time: "11:45", title: "Bike", meta: "Sala 3", duration: "45 min.", group: "bike", tone: "energy" },
        { time: "12:30", title: "Abdominal", meta: "Sala 1", duration: "30 min.", group: "abdominal", tone: "aqua" },
        { time: "13:00", title: "Along. / Relax.", meta: "Sala 1", duration: "30 min.", group: "alongamento", tone: "balance" },
      ],
    },
    hidroginastica: {
      segunda: [
        { time: "07:15", title: "Hidroginástica", meta: "Professor Guto · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "09:00", title: "Hidroginástica", meta: "Professor Alexandre · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "10:30", title: "Hidroginástica", meta: "Professora Cristina · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "12:00", title: "Hidroginástica", meta: "Professor Luiz · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "14:30", title: "Hidroginástica", meta: "Professor Leandro · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "16:15", title: "Hidroginástica", meta: "Professora Joice · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "18:00", title: "Hidroginástica", meta: "Professor Leandro · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "20:15", title: "Hidroginástica", meta: "Taynan · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
      ],
      terca: [
        { time: "06:30", title: "Hidroginástica", meta: "Professor Guto · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "08:00", title: "Hidroginástica", meta: "Professora Cristina · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "09:45", title: "Hidroginástica", meta: "Professor Luiz · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "11:15", title: "Hidroginástica", meta: "Professor Luiz · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "14:00", title: "Hidroginástica", meta: "Professora Joice · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "17:00", title: "Hidroginástica", meta: "Professor Leandro · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "19:30", title: "Hidroginástica", meta: "Professor Leandro · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
      ],
      quarta: [
        { time: "07:15", title: "Hidroginástica", meta: "Professor Guto · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "09:00", title: "Hidroginástica", meta: "Professor Alexandre · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "10:30", title: "Hidroginástica", meta: "Professora Cristina · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "12:00", title: "Hidroginástica", meta: "Professor Luiz · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "14:30", title: "Hidroginástica", meta: "Professor Leandro · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "16:15", title: "Hidroginástica", meta: "Professora Joice · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "18:00", title: "Hidroginástica", meta: "Professor Leandro · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "20:15", title: "Hidroginástica", meta: "Taynan · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
      ],
      quinta: [
        { time: "06:30", title: "Hidroginástica", meta: "Professor Guto · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "08:00", title: "Hidroginástica", meta: "Professora Cristina · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "09:45", title: "Hidroginástica", meta: "Professor Luiz · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "11:15", title: "Hidroginástica", meta: "Professor Luiz · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "14:00", title: "Hidroginástica", meta: "Professora Joice · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "17:00", title: "Hidroginástica", meta: "Professor Leandro · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "19:30", title: "Hidroginástica", meta: "Professor Leandro · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
      ],
      sexta: [
        { time: "07:15", title: "Hidroginástica", meta: "Professor Guto · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "09:00", title: "Hidroginástica", meta: "Professora Joice · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "10:30", title: "Hidroginástica", meta: "Professora Joice · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "12:00", title: "Hidroginástica", meta: "Professor Luiz · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "14:30", title: "Hidroginástica", meta: "Professor Leandro · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "16:15", title: "Hidroginástica", meta: "Professor Leandro · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "18:00", title: "Hidroginástica", meta: "Prof. Alessandra · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "20:15", title: "Hidroginástica", meta: "Prof. Alessandra · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
      ],
      sabado: [
        { time: "08:45", title: "Hidroginástica", meta: "Professor Luiz · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
        { time: "11:15", title: "Hidroginástica", meta: "Professor Guto · Piscina 1", duration: "45 min.", group: "hidro", tone: "aqua" },
      ],
    },
  };

  /* ------------------------------------------------------------------------
     2. Hero — Alternador de Cenas Reais (suave, sem sobreposição de banners)
     ------------------------------------------------------------------------ */
  const heroSlides = Array.from(document.querySelectorAll("[data-hero-slide]"));
  const sceneButtons = Array.from(document.querySelectorAll("[data-hero-scene]"));
  let currentSceneIdx = 0;
  let heroTimer = null;

  function setHeroScene(index) {
    if (!heroSlides.length) return;
    currentSceneIdx = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === currentSceneIdx);
    });
    sceneButtons.forEach((btn, i) => {
      btn.setAttribute("aria-pressed", String(i === currentSceneIdx));
    });
  }

  sceneButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      setHeroScene(idx);
      if (heroTimer) {
        clearInterval(heroTimer);
        heroTimer = null;
      }
    });
  });

  if (!prefersReducedMotion && heroSlides.length > 1) {
    heroTimer = setInterval(() => {
      setHeroScene(currentSceneIdx + 1);
    }, 6500);
  }

  /* ------------------------------------------------------------------------
     3. Menu Mobile Acessível
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerLinks = document.querySelectorAll(".mobile-drawer__link");

  function openDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("modal-open");
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer(restoreFocus = false) {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("modal-open");
    if (restoreFocus) menuToggle.focus();
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      if (mobileDrawer.classList.contains("is-open")) {
        closeDrawer(false);
      } else {
        openDrawer();
      }
    });

    if (drawerClose) drawerClose.addEventListener("click", () => closeDrawer(true));
    if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => closeDrawer(true));
    drawerLinks.forEach((link) => link.addEventListener("click", () => closeDrawer(false)));

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 960 && mobileDrawer.classList.contains("is-open")) {
        closeDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Galeria Filtrável + Lightbox Acessível
     ------------------------------------------------------------------------ */
  const galleryFilterBtns = Array.from(document.querySelectorAll("[data-gallery-filter]"));
  const galleryItems = Array.from(document.querySelectorAll("[data-gallery-cat]"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxBackdrop = document.getElementById("lightbox-backdrop");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let visibleGalleryBtns = [];
  let activeLightboxIdx = 0;
  let lastTriggerEl = null;

  function syncVisibleGallery() {
    visibleGalleryBtns = galleryItems
      .filter((item) => !item.classList.contains("is-hidden"))
      .map((item) => item.querySelector(".gallery-item__btn"))
      .filter(Boolean);
  }

  galleryFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.galleryFilter;
      galleryFilterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      galleryItems.forEach((item) => {
        const match = filter === "todos" || item.dataset.galleryCat === filter;
        item.classList.toggle("is-hidden", !match);
      });
      syncVisibleGallery();
    });
  });

  function renderLightbox(index) {
    if (!visibleGalleryBtns.length || !lightboxImg || !lightboxCaption || !lightboxCounter) return;
    activeLightboxIdx = (index + visibleGalleryBtns.length) % visibleGalleryBtns.length;
    const trigger = visibleGalleryBtns[activeLightboxIdx];
    lightboxImg.src = trigger.dataset.fullSrc || "";
    lightboxImg.alt = trigger.dataset.fullAlt || "";
    lightboxCaption.textContent = trigger.dataset.fullCaption || "";
    lightboxCounter.textContent = `Foto ${activeLightboxIdx + 1} de ${visibleGalleryBtns.length}`;
  }

  function openLightbox(triggerBtn) {
    if (!lightbox) return;
    syncVisibleGallery();
    const idx = visibleGalleryBtns.indexOf(triggerBtn);
    if (idx < 0) return;
    lastTriggerEl = triggerBtn;
    renderLightbox(idx);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastTriggerEl) lastTriggerEl.focus();
  }

  galleryItems.forEach((item) => {
    const btn = item.querySelector(".gallery-item__btn");
    if (btn) {
      btn.addEventListener("click", () => openLightbox(btn));
    }
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => renderLightbox(activeLightboxIdx - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => renderLightbox(activeLightboxIdx + 1));

  document.addEventListener("keydown", (event) => {
    if (lightbox && lightbox.classList.contains("is-open")) {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") renderLightbox(activeLightboxIdx - 1);
      if (event.key === "ArrowRight") renderLightbox(activeLightboxIdx + 1);
      return;
    }
    if (event.key === "Escape" && mobileDrawer && mobileDrawer.classList.contains("is-open")) {
      closeDrawer(true);
    }
  });

  syncVisibleGallery();

  /* ------------------------------------------------------------------------
     5. Cabeçalho, Seção Ativa e Scroll Reveal
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".primary-nav__link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (siteHeader) {
    const syncHeader = () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 12);
      if (window.scrollY < 240) {
        navLinks.forEach((link) => link.classList.remove("is-active"));
      }
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 240) return;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!prefersReducedMotion && "IntersectionObserver" in window && revealNodes.length > 0) {
    document.documentElement.classList.add("js-reveal-ready");

    const checkVisibleNow = () => {
      const vh = window.innerHeight || 900;
      revealNodes.forEach((el) => {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + 120) {
          el.classList.add("is-visible");
        }
      });
    };

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );

    revealNodes.forEach((el) => revealObserver.observe(el));
    checkVisibleNow();
    window.addEventListener("scroll", checkVisibleNow, { passive: true });
  } else {
    revealNodes.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     6. Seletor de Objetivo para Planos
     ------------------------------------------------------------------------ */
  const goalButtons = Array.from(document.querySelectorAll("[data-goal-plan]"));
  const planCards = Array.from(document.querySelectorAll("[data-plan-id]"));

  function selectGoalPlan(planId) {
    goalButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.goalPlan === planId));
    });
    planCards.forEach((card) => {
      card.classList.toggle("is-recommended", card.dataset.planId === planId);
    });
  }

  goalButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectGoalPlan(btn.dataset.goalPlan));
  });

  /* ------------------------------------------------------------------------
     7. Quadro Interativo de Horários
     ------------------------------------------------------------------------ */
  const categoryButtons = Array.from(document.querySelectorAll("[data-schedule-category]"));
  const dayButtons = Array.from(document.querySelectorAll("[data-schedule-day]"));
  const periodButtons = Array.from(document.querySelectorAll("[data-schedule-period]"));
  const modButtons = Array.from(document.querySelectorAll("[data-schedule-mod]"));
  const modFilterBar = document.getElementById("modality-filter-bar");
  const scheduleGrid = document.getElementById("schedule-grid");
  const scheduleSummary = document.getElementById("schedule-summary");

  let activeCategory = "ginastica";
  let activeDay = "segunda";
  let activePeriod = "todos";
  let activeMod = "todas";

  function matchesPeriod(timeStr, period) {
    if (period === "todos") return true;
    const hour = Number(timeStr.split(":")[0]);
    if (period === "manha") return hour < 12;
    if (period === "tarde") return hour >= 12 && hour < 18;
    if (period === "noite") return hour >= 18;
    return true;
  }

  function renderSchedule() {
    if (!scheduleGrid || !scheduleSummary) return;

    if (modFilterBar) {
      modFilterBar.classList.toggle("is-hidden", activeCategory !== "ginastica");
    }

    const baseList = SCHEDULE_DATA[activeCategory]?.[activeDay] || [];
    const list = baseList.filter((item) => {
      const okPeriod = matchesPeriod(item.time, activePeriod);
      const okMod =
        activeCategory !== "ginastica" || activeMod === "todas" || item.group === activeMod;
      return okPeriod && okMod;
    });

    const catLabel = CATEGORY_LABELS[activeCategory] || activeCategory;
    const dayLabel = DAY_LABELS[activeDay] || activeDay;
    const countLabel =
      list.length === 1 ? "1 aula encontrada" : `${list.length} aulas encontradas`;

    scheduleSummary.textContent = `${catLabel} · ${dayLabel} — ${countLabel}`;
    scheduleGrid.innerHTML = "";

    if (list.length === 0) {
      const empty = document.createElement("div");
      empty.className = "schedule-empty";
      empty.textContent =
        "Nenhuma aula encontrada com essa combinação de filtros. Experimente outro dia, período ou modalidade.";
      scheduleGrid.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    list.forEach((item) => {
      const card = document.createElement("article");
      card.className = `class-slot class-slot--${item.tone || "aqua"}`;

      const timeBox = document.createElement("div");
      timeBox.className = "class-slot__time";
      timeBox.innerHTML = `<span>${item.time}</span><span class="class-slot__duration">${item.duration}</span>`;

      const info = document.createElement("div");
      const title = document.createElement("h3");
      title.className = "class-slot__title";
      title.textContent = item.title;

      const details = document.createElement("p");
      details.className = "class-slot__details";
      details.textContent = item.meta;

      info.appendChild(title);
      info.appendChild(details);
      card.appendChild(timeBox);
      card.appendChild(info);
      fragment.appendChild(card);
    });

    scheduleGrid.appendChild(fragment);
  }

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.scheduleCategory;
      activeMod = "todas";
      categoryButtons.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      modButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.scheduleMod === "todas")));
      renderSchedule();
    });
  });

  dayButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDay = btn.dataset.scheduleDay;
      dayButtons.forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
      renderSchedule();
    });
  });

  periodButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activePeriod = btn.dataset.schedulePeriod;
      periodButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderSchedule();
    });
  });

  modButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeMod = btn.dataset.scheduleMod;
      modButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderSchedule();
    });
  });

  document.querySelectorAll("[data-jump-schedule]").forEach((link) => {
    link.addEventListener("click", () => {
      const targetCat = link.dataset.jumpSchedule;
      if (targetCat && SCHEDULE_DATA[targetCat]) {
        activeCategory = targetCat;
        activePeriod = "todos";
        activeMod = "todas";
        categoryButtons.forEach((b) =>
          b.setAttribute("aria-selected", String(b.dataset.scheduleCategory === targetCat))
        );
        periodButtons.forEach((b) =>
          b.setAttribute("aria-pressed", String(b.dataset.schedulePeriod === "todos"))
        );
        modButtons.forEach((b) =>
          b.setAttribute("aria-pressed", String(b.dataset.scheduleMod === "todas"))
        );
        renderSchedule();
      }
    });
  });

  renderSchedule();
})();
