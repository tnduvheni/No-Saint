(() => {
  const range = document.getElementById("zip-range");
  const macro = document.getElementById("zip-macro");
  const divider = document.getElementById("zip-divider");
  const mode = document.getElementById("zip-mode");
  const notes = Array.from(document.querySelectorAll(".note-btn"));

  function setZip(val) {
    const pct = Math.max(0, Math.min(100, Number(val)));
    if (range) range.value = String(pct);
    if (macro) macro.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
    if (divider) divider.style.left = `${pct}%`;

    let label = `${Math.round(pct)}% · Balanced`;
    let activeIdx = 1;
    if (pct < 30) {
      label = `${Math.round(pct)}% · Worn Open`;
      activeIdx = 0;
    } else if (pct > 70) {
      label = `${Math.round(pct)}% · Zipped Up`;
      activeIdx = 2;
    }
    if (mode) mode.textContent = label;
    notes.forEach((btn, i) => btn.classList.toggle("is-active", i === activeIdx));
  }

  if (range) {
    range.addEventListener("input", () => setZip(range.value));
    setZip(range.value);
  }

  notes.forEach((btn) => {
    btn.addEventListener("click", () => setZip(Number(btn.dataset.val)));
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
