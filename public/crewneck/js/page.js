(() => {
  const FITS = [
    {
      title: "True to size — straight architectural drop.",
      desc: "Take your normal size for the intended cropped waist that sits cleanly over wide-leg trousers. The shoulder seam drops slightly past natural bone while the dense cuff keeps the sleeve cleanly stacked.",
      metrics: [
        ["Shoulder", "Dropped +3cm"],
        ["Hem", "Mid-hip straight"],
        ["Ribbing", "High-recovery cotton"],
      ],
    },
    {
      title: "Size up one — generous studio volume.",
      desc: "Going one size up adds effortless width through the chest and sleeve without losing the taut waistband grip. Pairs best with relaxed sweatpants or pleated obsidian cargo.",
      metrics: [
        ["Shoulder", "Dropped +6cm"],
        ["Body", "Easy volume"],
        ["Cuff", "Held crisp at wrist"],
      ],
    },
    {
      title: "Worn layered — bridge between bone and black.",
      desc: "Warm sand breaks the contrast between a crisp bone tee beneath and the obsidian jacket or zip hoodie above. Clean neckline sits flat without bunching.",
      metrics: [
        ["Collar", "Flat twin-needle rib"],
        ["Weight", "Mid-heavy fleece"],
        ["Pairing", "Tee → Crew → Jacket"],
      ],
    },
  ];

  const tabs = Array.from(document.querySelectorAll(".fit-tab"));
  const titleEl = document.getElementById("fit-title");
  const descEl = document.getElementById("fit-desc");
  const metricsEl = document.getElementById("fit-metrics");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.fit);
      const data = FITS[idx];
      if (!data) return;

      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("is-active", on);
        t.setAttribute("aria-selected", String(on));
      });
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
      if (metricsEl) {
        metricsEl.innerHTML = data.metrics
          .map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`)
          .join("");
      }
    });
  });

  // Size picker + demo bag
  const sizeBtns = Array.from(document.querySelectorAll(".size-btn"));
  const sizePicked = document.getElementById("size-picked");
  const bagBtn = document.getElementById("bag-btn");
  const cardNote = document.getElementById("card-note");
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
      if (bagBtn) {
        bagBtn.disabled = false;
        bagBtn.textContent = `Add to demo bag — ${chosen}`;
      }
      if (cardNote) cardNote.textContent = "Design prototype — no payment is processed.";
    });
  });

  if (bagBtn) {
    bagBtn.addEventListener("click", () => {
      if (!chosen) return;
      added = !added;
      bagBtn.textContent = added
        ? `Added (${chosen}) ✓`
        : `Add to demo bag — ${chosen}`;
      if (cardNote) {
        cardNote.textContent = added
          ? "Reserved in this demo preview — no payment processed."
          : "Design prototype — no payment is processed.";
      }
    });
  }
})();
