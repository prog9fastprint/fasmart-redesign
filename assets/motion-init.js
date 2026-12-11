import { animate, scroll, hover, press } from "https://cdn.jsdelivr.net/npm/motion@12/+esm";

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const prefersReducedMotion = reducedMotionQuery.matches;
const easeOutExpo = [0.16, 1, 0.3, 1];

// 1. Sticky header scroll progress hairline (all modes — purely informational scroll position)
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

// 2. Viewport-gated corridor pulse (pauses automatically when offscreen)
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const corridorTargets = document.querySelectorAll(".hm-hero-corridor, .hm-schematic");
  if (corridorTargets.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.dataset.inView = String(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    corridorTargets.forEach((el) => observer.observe(el));
  }
}

// 3. Shared-element sliding gold rail on Hero Dispatch Tabs + channel copy transition
const dispatchTabsWrap = document.querySelector(".hm-dispatch-tabs");
const heroTabs = [...document.querySelectorAll(".hero-tab")];
const heroLabel = document.getElementById("hero-label");
const heroCta = document.getElementById("hero-cta");
let indicatorAnim = null;

if (dispatchTabsWrap && heroTabs.length > 1) {
  const indicator = document.createElement("span");
  indicator.className = "hm-tab-indicator";
  indicator.setAttribute("aria-hidden", "true");
  dispatchTabsWrap.classList.add("has-indicator");
  dispatchTabsWrap.appendChild(indicator);

  const positionIndicator = (instant) => {
    const activeTab = dispatchTabsWrap.querySelector(".hero-tab.is-active") || heroTabs[0];
    if (!activeTab) return;
    const x = activeTab.offsetLeft;
    const width = activeTab.offsetWidth;
    if (instant || prefersReducedMotion) {
      indicatorAnim?.stop?.();
      indicator.style.width = `${width}px`;
      indicator.style.transform = `translateX(${x}px)`;
      return;
    }
    indicatorAnim?.stop?.();
    indicatorAnim = animate(
      indicator,
      { x, width },
      { duration: 0.28, ease: easeOutExpo }
    );
  };

  positionIndicator(true);
  window.addEventListener("resize", () => positionIndicator(true), { passive: true });

  heroTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      requestAnimationFrame(() => positionIndicator(false));
      if (heroLabel) {
        if (prefersReducedMotion) {
          animate(heroLabel, { opacity: [0.45, 1] }, { duration: 0.15 });
        } else {
          animate(heroLabel, { opacity: [0.35, 1], y: [5, 0] }, { duration: 0.24, ease: easeOutExpo });
        }
      }
      if (heroCta && !prefersReducedMotion) {
        animate(heroCta, { scale: [0.98, 1] }, { duration: 0.2, ease: easeOutExpo });
      }
    });
  });
}

// 4. Scroll-linked spatial parallax + hover micro-interaction on Business Dossiers
if (!prefersReducedMotion) {
  document.querySelectorAll(".hm-dossier-media").forEach((media) => {
    const img = media.querySelector("img");
    if (!img) return;
    scroll(
      animate(img, { y: ["-4.5%", "4.5%"] }, { ease: "linear" }),
      { target: media, offset: ["start end", "end start"] }
    );
  });

  hover(".hm-dossier", (card) => {
    const arrow = card.querySelector(".home-business-arrow");
    if (arrow) animate(arrow, { x: 6 }, { duration: 0.28, ease: easeOutExpo });

    return () => {
      if (arrow) animate(arrow, { x: 0 }, { duration: 0.24, ease: easeOutExpo });
    };
  });
}

// 5. Directional Editorial Spotlight transition (click, Prev/Next, and keyboard arrows)
const storiesTrack = document.getElementById("partner-testimonials-track");
let storyAnim = null;
if (storiesTrack) {
  storiesTrack.addEventListener("fasmart:story-change", (event) => {
    const activeSlide = storiesTrack.querySelector(".partner-testimonial.is-active");
    if (!activeSlide) return;
    const dir = event.detail?.direction ?? 1;
    storyAnim?.stop?.();
    if (prefersReducedMotion) {
      storyAnim = animate(activeSlide, { opacity: [0.4, 1] }, { duration: 0.16 });
    } else {
      storyAnim = animate(
        activeSlide,
        {
          opacity: [0.22, 1],
          x: [dir * 20, 0],
          filter: ["blur(3px)", "blur(0px)"]
        },
        { duration: 0.36, ease: easeOutExpo }
      );
    }
  });
}

// 6. Tactile press feedback + Quick Callback confirmation
if (!prefersReducedMotion) {
  press(".bg, .bo, .hero-tab, .need-chip, #quick-btn, .partner-carousel-controls button", (el) => {
    animate(el, { scale: 0.98 }, { duration: 0.1 });
    return () => animate(el, { scale: 1 }, { duration: 0.2, ease: easeOutExpo });
  });
}

const quickForm = document.getElementById("quick-form");
const quickDone = document.getElementById("quick-done");
if (quickForm && quickDone) {
  quickForm.addEventListener("submit", () => {
    requestAnimationFrame(() => {
      if (!quickDone.hidden) {
        if (prefersReducedMotion) {
          animate(quickDone, { opacity: [0, 1] }, { duration: 0.16 });
        } else {
          animate(quickDone, { opacity: [0, 1], y: [8, 0] }, { duration: 0.3, ease: easeOutExpo });
        }
      }
    });
  });
}
