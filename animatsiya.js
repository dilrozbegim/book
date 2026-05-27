// animatsiya.js
(() => {
  const anchors = Array.from(document.querySelectorAll('body > a[img]'));
  if (!anchors.length) return;

  // Preload images and set as background-image
  anchors.forEach(a => {
    const url = a.getAttribute('img') || '';
    a.style.backgroundImage = `url("${url}")`;
    // optional: add aria-hidden so screenreaders ignore decorative anchors
    a.setAttribute('aria-hidden', 'true');
  });

  // Add overlay and hint (optional)
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  document.body.appendChild(overlay);

  const hint = document.createElement('div');
  hint.className = 'hint';
  hint.textContent = 'Kawaii — nafas oladi va kitob o‘qiydi';
  document.body.appendChild(hint);

  let current = 0;
  const total = anchors.length;

  function showIndex(i) {
    anchors.forEach((el, idx) => {
      el.classList.toggle('active', idx === i);
      // aktifga breathe klassini ham beramiz
      if (idx === i) {
        el.classList.add('breathe');
      } else {
        el.classList.remove('breathe');
      }
    });
  }

  // Boshlang'ich
  showIndex(current);

  // Avtomatik aylantirish (intervalni o'zgartirish mumkin)
  const intervalMs = 5000; // har 5 soniyada rasm o'zgaradi
  let timer = setInterval(() => {
    current = (current + 1) % total;
    showIndex(current);
  }, intervalMs);

  // Optional: paus qilish uchun kursor ustiga kelsa to'xtatish
  document.addEventListener('mouseenter', () => clearInterval(timer), { once: false });
  document.addEventListener('mouseleave', () => {
    clearInterval(timer);
    timer = setInterval(() => {
      current = (current + 1) % total;
      showIndex(current);
    }, intervalMs);
  });
})();