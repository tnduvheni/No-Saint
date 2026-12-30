(() => {
  const section = document.querySelector(".scroll-hero");
  const teeSlot = document.querySelector(".tee-slot");
  const copy = document.querySelector(".scroll-copy");
  const index = document.querySelector(".stage-index");
  const buttons = document.querySelectorAll(".swatch-btn");
  const creamLayer = document.querySelector(".shirt-cream");
  const blackLayer = document.querySelector(".shirt-black");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.colorway;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      creamLayer.classList.toggle("is-active", mode === "cream");
      blackLayer.classList.toggle("is-active", mode === "black");
    });
  });

  const applyProgress = (progress) => {
    const xShift = -110 * progress;
    const scale = 1 + 0.08 * progress;
    teeSlot.style.transform = `translate3d(${xShift}px, ${-14 * progress}px, 0) scale(${scale})`;

    const yShift = -190 * progress;
    copy.style.transform = `translate3d(0, ${yShift}px, 0)`;
    copy.style.opacity = String(Math.max(0, 1 - progress * 1.15));

    index.style.opacity = String(Math.max(0.25, 1 - progress * 0.6));
  };

  if (reduceMotion) {
    applyProgress(0);
    return;
  }

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.1,
      onUpdate: (self) => applyProgress(self.progress)
    });
  } else {
    const onScroll = () => {
      const rect = section.getBoundingClientRect();
      const travel = Math.max(1, section.offsetHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / travel));
      applyProgress(progress);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
