(() => {
  const scene      = document.querySelector(".scroll-scene");
  const teeSlot    = document.querySelector(".tee-slot");
  const copy       = document.querySelector(".scroll-copy");
  const stageIndex = document.querySelector(".stage-index");
  const panel      = document.querySelector(".details-panel");
  const buttons    = document.querySelectorAll(".swatch-btn");
  const creamLayers = document.querySelectorAll(".shirt-cream");
  const blackLayers = document.querySelectorAll(".shirt-black");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── colorway toggle ──
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.colorway;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      creamLayers.forEach(el => el.classList.toggle("is-active", mode === "cream"));
      blackLayers.forEach(el => el.classList.toggle("is-active", mode === "black"));
    });
  });

  if (reduceMotion) {
    panel.style.transform = "translateY(0)";
    return;
  }

  // ── two clean scroll phases ──
  //
  // The scene is 300vh:
  //   0vh–100vh  → user reads the hero (nothing moves yet)
  //   100vh–200vh → Phase 1: tee drifts left, hero text rises + fades
  //   200vh–300vh → Phase 2: details panel rises from bottom over the photo
  //
  // progress 0 → 1 covers the full 300vh travel (scene height − 1 viewport).
  // Phase 1 occupies progress 0.33 → 0.66, Phase 2 occupies 0.66 → 1.

  const apply = (progress) => {
    // Phase 1: hero motion — active from progress 0.33 to 0.66
    const p1 = Math.max(0, Math.min(1, (progress - 0.33) / 0.33));
    teeSlot.style.transform  = `translate3d(${-80 * p1}px, ${-10 * p1}px, 0) scale(${1 + 0.05 * p1})`;
    copy.style.transform     = `translate3d(0, ${-160 * p1}px, 0)`;
    copy.style.opacity       = String(Math.max(0, 1 - p1 * 1.4));
    stageIndex.style.opacity = String(Math.max(0, 1 - p1 * 1.6));

    // Phase 2: panel rises — active from progress 0.66 to 1
    const p2 = Math.max(0, Math.min(1, (progress - 0.66) / 0.34));
    panel.style.transform = `translateY(${(1 - p2) * 100}vh)`;
  };

  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.create({
      trigger: scene,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.8,
      onUpdate: (self) => apply(self.progress),
    });
  } else {
    const onScroll = () => {
      const rect   = scene.getBoundingClientRect();
      const travel = Math.max(1, scene.offsetHeight - window.innerHeight);
      apply(Math.max(0, Math.min(1, -rect.top / travel)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
