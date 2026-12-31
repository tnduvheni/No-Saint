(() => {
  // ── colour toggle ──
  const colourBtns = document.querySelectorAll('.colour-btn');
  const heroImg    = document.querySelector('.hero-img');
  const imgMap = {
    black: 'assets/editorial.jpeg',
    bone:  'assets/both-colourways.jpeg',
  };
  colourBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      colourBtns.forEach(b => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      const src = imgMap[btn.dataset.colour];
      if (src && heroImg) {
        heroImg.style.opacity = '0';
        heroImg.style.transition = 'opacity .3s ease';
        setTimeout(() => {
          heroImg.src = src;
          heroImg.style.opacity = '1';
        }, 180);
      }
    });
  });

  // ── size toggle ──
  const sizeBtns = document.querySelectorAll('.size-btn');
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sizeBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
    });
  });

  // ── add to bag ──
  const addBtn  = document.querySelector('.add-btn');
  const activeSize = () => document.querySelector('.size-btn.is-active')?.dataset.size;
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      if (!activeSize()) {
        addBtn.textContent = 'SELECT A SIZE FIRST';
        addBtn.style.background = '#6c685c';
        setTimeout(() => {
          addBtn.textContent = 'ADD TO BAG';
          addBtn.style.background = '';
        }, 1800);
        return;
      }
      addBtn.textContent = 'ADDED ✓';
      addBtn.style.background = '#2b3cff';
      setTimeout(() => {
        addBtn.textContent = 'ADD TO BAG';
        addBtn.style.background = '';
      }, 2000);
    });
  }

  // ── image counter — updates as you scroll through shots ──
  const counter = document.querySelector('.counter-active');
  const shots   = document.querySelectorAll('.shot');
  if (counter && shots.length) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const idx = Array.from(shots).indexOf(e.target) + 1;
          counter.textContent = String(idx + 1).padStart(2, '0');
        }
      });
    }, { threshold: 0.5 });
    shots.forEach(s => io.observe(s));
  }
})();
