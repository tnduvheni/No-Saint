(() => {
  const ANGLES = [
    {
      kicker: "01 · Exterior Pocket",
      title: "Hardware & graphic line.",
      body: "Full-grain midnight navy leather printed with muted pewter globe, crown, and compass-star artwork. A recessed front zip keeps quick-reach essentials flat against the body, finished with a matte leather pull embossed with the four-point star.",
      points: [
        "Recessed front zip with matte star fob",
        "Detachable swivel leather wrist strap",
        "Tone-on-tone pewter linework",
      ],
    },
    {
      kicker: "02 · Reverse Artwork",
      title: "Signed on the quiet side.",
      body: "Turn the clutch over and the layout loosens into a hand-drawn crown-head mark and sweeping diagonal slashes. Still restrained to one muted pewter ink on deep navy grain — graphic without ever shouting.",
      points: [
        "Peaked crown character & slash motif",
        "Consistent pebbled calfskin finish",
        "Reinforced top gunmetal zip rail",
      ],
    },
    {
      kicker: "03 · Inside Chamber",
      title: "Structured where it counts.",
      body: "Open the brushed gunmetal teeth to a matte black lined compartment with built-in flat card slots and a stitched leather patch debossed with the NO/SAINT four-point star. Phone, keys, cards — nothing rattles loose.",
      points: [
        "Matte black woven interior lining",
        "Integrated card slot divider",
        "Debossed leather star emblem patch",
      ],
    },
  ];

  const tabs = Array.from(document.querySelectorAll(".angle-tab"));
  const imgs = Array.from(document.querySelectorAll(".viewer-img"));
  const counter = document.getElementById("viewer-counter");
  const kicker = document.getElementById("detail-kicker");
  const title = document.getElementById("detail-title");
  const body = document.getElementById("detail-body");
  const points = document.getElementById("detail-points");
  const arrows = Array.from(document.querySelectorAll(".nav-arrow"));
  const bagBtn = document.getElementById("bag-btn");
  const bagStatus = document.getElementById("bag-status");

  let active = 0;

  function render(idx) {
    active = (idx + ANGLES.length) % ANGLES.length;
    tabs.forEach((btn, i) => {
      const on = i === active;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
    });
    imgs.forEach((img, i) => img.classList.toggle("is-active", i === active));

    const data = ANGLES[active];
    if (counter) counter.textContent = `0${active + 1} / 0${ANGLES.length}`;
    if (kicker) kicker.textContent = data.kicker;
    if (title) title.textContent = data.title;
    if (body) body.textContent = data.body;
    if (points) {
      points.innerHTML = data.points.map((p) => `<li>${p}</li>`).join("");
    }
  }

  tabs.forEach((btn) => {
    btn.addEventListener("click", () => render(Number(btn.dataset.angle)));
  });

  arrows.forEach((btn) => {
    btn.addEventListener("click", () => render(active + Number(btn.dataset.step)));
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") render(active + 1);
    if (e.key === "ArrowLeft") render(active - 1);
  });

  let added = false;
  if (bagBtn) {
    bagBtn.addEventListener("click", () => {
      added = !added;
      bagBtn.classList.toggle("is-added", added);
      bagBtn.textContent = added ? "Added to demo bag ✓" : "Add to demo bag";
      if (bagStatus) {
        bagStatus.textContent = added
          ? "Reserved in this demo preview — no payment processed."
          : "Design prototype — no payment is processed.";
      }
    });
  }
})();
