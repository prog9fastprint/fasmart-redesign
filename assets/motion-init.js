import { animate, inView, scroll, stagger, hover, press } from "https://cdn.jsdelivr.net/npm/motion@12/+esm";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
  const easeOutExpo = [0.22, 1, 0.36, 1];

  // 1. Scroll progress bar di tepi bawah sticky header
  const header = document.querySelector("header");
  if (header) {
    const progressBar = document.createElement("div");
    progressBar.setAttribute("aria-hidden", "true");
    Object.assign(progressBar.style, {
      position: "absolute",
      left: "0",
      bottom: "0",
      height: "2px",
      width: "100%",
      background: "#F1C243",
      transformOrigin: "left center",
      transform: "scaleX(0)",
      pointerEvents: "none"
    });
    header.appendChild(progressBar);
    scroll(animate(progressBar, { scaleX: [0, 1] }, { ease: "linear" }));
  }

  // 2. Hero entrance (tidak menyembunyikan foto utama agar LCP tetap cepat)
  const heroTargets = document.querySelectorAll(
    ".hero-review-title, .hero-review-intro, .hero-review-inquiry"
  );
  if (heroTargets.length) {
    animate(
      heroTargets,
      { opacity: [0, 1], y: [18, 0] },
      { duration: 0.65, delay: stagger(0.09), ease: easeOutExpo }
    );
  }

  const heroImg = document.querySelector(".hero-review-photo img");
  if (heroImg) {
    animate(heroImg, { scale: [1.04, 1] }, { duration: 0.9, ease: easeOutExpo });
  }

  // Subtle transition saat user berpindah tab Import / Export di hero
  const heroLabel = document.getElementById("hero-label");
  const heroCta = document.getElementById("hero-cta");
  document.querySelectorAll(".hero-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (heroLabel) {
        animate(heroLabel, { opacity: [0.35, 1], y: [4, 0] }, { duration: 0.25, ease: easeOutExpo });
      }
      if (heroCta) {
        animate(heroCta, { scale: [0.97, 1] }, { duration: 0.22, ease: easeOutExpo });
      }
    });
  });

  // Helper: scroll-triggered reveal untuk elemen tunggal
  const revealOnScroll = (selector, options = {}) => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return;

    elements.forEach((el) => {
      el.style.opacity = "0";
    });

    inView(
      selector,
      (element) => {
        animate(
          element,
          { opacity: [0, 1], y: [options.y ?? 22, 0] },
          { duration: options.duration ?? 0.6, delay: options.delay ?? 0, ease: easeOutExpo }
        );
      },
      { margin: "0px 0px -60px 0px" }
    );
  };

  // Helper: scroll-triggered stagger untuk grup kartu/item
  const revealGroup = (containerSelector, itemSelector, staggerStep = 0.08) => {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    const items = container.querySelectorAll(itemSelector);
    if (!items.length) return;

    items.forEach((el) => {
      el.style.opacity = "0";
    });

    inView(
      container,
      () => {
        animate(
          items,
          { opacity: [0, 1], y: [20, 0] },
          { duration: 0.55, delay: stagger(staggerStep), ease: easeOutExpo }
        );
      },
      { margin: "0px 0px -60px 0px" }
    );
  };

  // 3. Scroll reveal tiap section utama di homepage
  revealGroup(".hl-grid", ".hl-item", 0.09);
  revealOnScroll(".home-business-heading");
  revealGroup(".home-business-grid", ".home-business-card", 0.12);
  revealOnScroll(".why-heading");
  revealOnScroll(".why-highlight");
  revealGroup(".why-pillar-list", ".why-pillar", 0.08);
  revealOnScroll(".partner-intro");
  revealGroup("#partner-testimonials-track", ".partner-testimonial", 0.05);
  revealGroup("#contact > div", ":scope > div", 0.12);

  // 4. Micro-interaction hover pada kartu bisnis & item pilar
  hover(".home-business-card", (card) => {
    const arrow = card.querySelector(".home-business-arrow");
    const img = card.querySelector("img");
    if (arrow) animate(arrow, { x: 5 }, { duration: 0.25, ease: easeOutExpo });
    if (img) animate(img, { scale: 1.03 }, { duration: 0.45, ease: easeOutExpo });

    return () => {
      if (arrow) animate(arrow, { x: 0 }, { duration: 0.25, ease: easeOutExpo });
      if (img) animate(img, { scale: 1 }, { duration: 0.45, ease: easeOutExpo });
    };
  });

  hover(".why-pillar", (item) => {
    const icon = item.querySelector(".why-pillar-icon");
    animate(item, { y: -2 }, { duration: 0.2, ease: easeOutExpo });
    if (icon) animate(icon, { scale: 1.06 }, { duration: 0.25, ease: easeOutExpo });

    return () => {
      animate(item, { y: 0 }, { duration: 0.2, ease: easeOutExpo });
      if (icon) animate(icon, { scale: 1 }, { duration: 0.25, ease: easeOutExpo });
    };
  });

  // 5. Tactile press feedback untuk tombol CTA, tab, dan chip
  press(".bg, .bo, .hero-tab, .need-chip, #quick-btn, .partner-carousel-controls button", (el) => {
    animate(el, { scale: 0.97 }, { duration: 0.1 });
    return () => animate(el, { scale: 1 }, { duration: 0.2, ease: easeOutExpo });
  });

  // 6. Animasi konfirmasi saat Quick Request dikirim
  const quickForm = document.getElementById("quick-form");
  const quickDone = document.getElementById("quick-done");
  if (quickForm && quickDone) {
    quickForm.addEventListener("submit", () => {
      requestAnimationFrame(() => {
        if (!quickDone.hidden) {
          animate(quickDone, { opacity: [0, 1], y: [10, 0] }, { duration: 0.35, ease: easeOutExpo });
        }
      });
    });
  }
}
