(() => {
  const WORKS = [
    {
      src: "i1.jpg",
      alt: "Volvo vintage azul-turquesa visto através das hastes desfocadas de um portão de ferro diante de prédio clássico de tijolos",
      number: "Prancha I · Memória & Geometria",
      title: "Silêncio Turquesa",
      poem:
        "Atrás das lanças de ferro que guardam o sossego da calçada, um azul de outro tempo repousa intacto. Entre tijolos antigos e janelas que observam a passagem das horas, a lataria guarda o eco de viagens que nunca tiveram pressa de partir — um pequeno refúgio de cor parado no compasso suave da manhã."
    },
    {
      src: "i2.jpg",
      alt: "Cão dourado farejando pequeno jardim cercado por grade preta na calçada ao lado dos passos de seu tutor",
      number: "Prancha II · Ternura Urbana",
      title: "Pausa na Calçada",
      poem:
        "A cidade corre, mas há sempre quem pare para ler o mundo no perfume discreto das flores junto ao meio-fio. Sobre o asfalto morno, entre passos tranquilos e uma guia bordada, a delicadeza encontra abrigo no meio do concreto — lembrando que viver também é saber demorar-se no pequeno."
    },
    {
      src: "i3.jpg",
      alt: "Vista de cima através de grade metálica e corrimão desgastado sobre teto iluminado de um trem passando abaixo",
      number: "Prancha III · Luz & Trânsito",
      title: "Sob a Malha de Aço",
      poem:
        "Da ponte onde o ferro descasca e o sol borda losangos de sombra pelo chão, o olhar atravessa a tela metálica para tocar o instante que desliza lá embaixo. Um trem branco corta o dia como um pensamento luminoso — feito de claridade intensa, vertigem e promessa de partida."
    },
    {
      src: "i4.jpg",
      alt: "Viatura da polícia de Nova York banhada por luz dourada de fim de tarde atrás de van industrial em rua de tijolos",
      number: "Prancha IV · Hora Dourada",
      title: "Ouro e Asfalto",
      poem:
        "Quando o entardecer inclina seu âmbar sobre a avenida, até o aço e a pressa da metrópole aprendem a respirar em tom de cinema. Entre escadas de incêndio, letreiros antigos e grades que desenham sombras alongadas na sarjeta, a rua inteira se torna palco de uma beleza árida e irresistível."
    }
  ];

  // Sticky header border on scroll
  const header = document.querySelector(".site-header");
  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 18);
  };
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  // Mobile navigation
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    const closeMobileMenu = () => {
      mobileNav.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  // Smooth reveal on scroll
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Editorial Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxNumber = document.getElementById("lightbox-number");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxPoem = document.getElementById("lightbox-poem");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const closeTriggers = document.querySelectorAll("[data-lightbox-close]");
  const triggers = document.querySelectorAll("[data-lightbox-index]");

  let activeIndex = 0;
  let lastFocusedEl = null;

  const renderWork = (index) => {
    const safeIndex = (index + WORKS.length) % WORKS.length;
    activeIndex = safeIndex;
    const work = WORKS[safeIndex];

    lightboxImg.src = work.src;
    lightboxImg.alt = work.alt;
    lightboxNumber.textContent = work.number;
    lightboxTitle.textContent = work.title;
    lightboxPoem.textContent = work.poem;
    lightboxCounter.textContent = `${safeIndex + 1} / ${WORKS.length}`;
  };

  const openLightbox = (index, triggerEl) => {
    if (!lightbox) return;
    lastFocusedEl = triggerEl || document.activeElement;
    renderWork(index);
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");

    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  };

  triggers.forEach((el) => {
    const idx = Number(el.getAttribute("data-lightbox-index"));
    el.addEventListener("click", () => openLightbox(idx, el));
    el.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(idx, el);
      }
    });
  });

  closeTriggers.forEach((el) => el.addEventListener("click", closeLightbox));
  if (prevBtn) prevBtn.addEventListener("click", () => renderWork(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => renderWork(activeIndex + 1));

  document.addEventListener("keydown", (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") renderWork(activeIndex - 1);
    if (event.key === "ArrowRight") renderWork(activeIndex + 1);
  });

  // Copy email action
  const copyBtn = document.getElementById("copy-email-btn");
  const copyBadge = document.getElementById("copy-badge");
  if (copyBtn && copyBadge) {
    let resetTimer;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email") || "";
      try {
        await navigator.clipboard.writeText(email);
        copyBadge.textContent = "E-mail copiado ✓";
      } catch {
        window.location.href = `mailto:${email}`;
        copyBadge.textContent = "Abrindo e-mail...";
      }

      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        copyBadge.textContent = "Copiar e-mail";
      }, 2600);
    });
  }
})();
