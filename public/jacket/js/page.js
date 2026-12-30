(() => {
  const CALLOUTS = [
    {
      num: "01",
      plate: "front",
      title: "Woven NO/SAINT neck label",
      copy: "Black satin-matte neck tag embroidered in bone with the four-point star centred underneath — the only loud branding sits inside.",
    },
    {
      num: "02",
      plate: "front",
      title: "Tonal four-point star emblem",
      copy: "Stitched directly into the left chest bouclé in deep obsidian thread so it catches light only at arm's reach.",
    },
    {
      num: "03",
      plate: "front",
      title: "Matte black press-stud placket",
      copy: "Six flat-cap tonal snaps run straight down the front. Worn open it frames a heavy tee; snapped shut it becomes a square jacket silhouette.",
    },
    {
      num: "04",
      plate: "front",
      title: "Twin flap utility chest pockets",
      copy: "Oversized squared flap pockets locked with hidden snap caps, proportioned to sit balanced on the wide boxy torso.",
    },
    {
      num: "05",
      plate: "back",
      title: "Structured curved back yoke",
      copy: "A horizontal yoke seam holds the dropped shoulder shape while the swirled jacquard bouclé flows uninterrupted beneath it.",
    },
    {
      num: "06",
      plate: "back",
      title: "Adjustable snap cuffs",
      copy: "Pleated sleeve ends gathered into clean buttoned cuff tabs so the sleeve stacks naturally over the wrist.",
    },
  ];

  const platesGrid = document.querySelector(".plates-grid");
  const viewBtns = Array.from(document.querySelectorAll(".toggle-btn"));
  const pins = Array.from(document.querySelectorAll(".pin"));
  const chips = Array.from(document.querySelectorAll(".chip"));
  const calloutNum = document.getElementById("callout-num");
  const calloutTitle = document.getElementById("callout-title");
  const calloutCopy = document.getElementById("callout-copy");

  function setView(view) {
    if (!platesGrid) return;
    platesGrid.dataset.activeView = view;
    viewBtns.forEach((btn) => {
      const on = btn.dataset.view === view;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
  }

  function selectPin(index) {
    const item = CALLOUTS[index];
    if (!item) return;
    pins.forEach((p) => p.classList.toggle("is-active", Number(p.dataset.pin) === index));
    chips.forEach((c) => c.classList.toggle("is-active", Number(c.dataset.pin) === index));
    if (calloutNum) calloutNum.textContent = item.num;
    if (calloutTitle) calloutTitle.textContent = item.title;
    if (calloutCopy) calloutCopy.textContent = item.copy;
    setView(item.plate);
  }

  viewBtns.forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.view)));
  pins.forEach((btn) => btn.addEventListener("click", () => selectPin(Number(btn.dataset.pin))));
  chips.forEach((btn) => btn.addEventListener("click", () => selectPin(Number(btn.dataset.pin))));

  // Size picker + demo bag button
  const sizeBtns = Array.from(document.querySelectorAll(".size-btn"));
  const sizePicked = document.getElementById("size-picked");
  const ctaBtn = document.getElementById("cta-btn");
  const orderNote = document.getElementById("order-note");
  let chosen = null;
  let added = false;

  sizeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      chosen = btn.dataset.size;
      added = false;
      sizeBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      if (sizePicked) sizePicked.textContent = `— ${chosen}`;
      if (ctaBtn) {
        ctaBtn.disabled = false;
        ctaBtn.textContent = `Add to demo bag — ${chosen}`;
      }
      if (orderNote) orderNote.textContent = "Design prototype — no payment is processed.";
    });
  });

  if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
      if (!chosen) return;
      added = !added;
      ctaBtn.textContent = added
        ? `Added (${chosen}) ✓`
        : `Add to demo bag — ${chosen}`;
      if (orderNote) {
        orderNote.textContent = added
          ? "Reserved in this demo preview — no payment processed."
          : "Design prototype — no payment is processed.";
      }
    });
  }
})();
