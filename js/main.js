/* ============================================
   NYXSOCIETY // ETHICAL HACKER PORTAL — main.js
   ============================================ */

/* ── Hamburger menu ── */
const hamburger = document.querySelector('.hamburger');
const navLinks  = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

/* ── Active nav link highlight ── */
(function () {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

/* ── Image Slider ── */
(function () {
  const slides = document.querySelectorAll('.slide');
  const dots   = document.querySelectorAll('.dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function autoPlay() {
    clearInterval(timer);
    timer = setInterval(next, 5000);
  }

  // Init
  slides[0].classList.add('active');
  dots[0]?.classList.add('active');
  autoPlay();

  document.querySelector('.slider-arrow.next')?.addEventListener('click', () => { next(); autoPlay(); });
  document.querySelector('.slider-arrow.prev')?.addEventListener('click', () => { prev(); autoPlay(); });
  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); autoPlay(); }));
})();

/* ── Typewriter ── */
(function () {
  const el = document.querySelector('.typewriter-text');
  if (!el) return;
  const lines = [
    'Penetration Testing & Vulnerability Research',
    'Digital Forensics & Incident Response',
    'Network Security & Ethical Hacking',
    'OSINT & Threat Intelligence'
  ];
  let li = 0, ci = 0, deleting = false;

  function tick() {
    const full = lines[li];
    el.textContent = deleting ? full.slice(0, ci--) : full.slice(0, ci++);
    let delay = deleting ? 40 : 80;
    if (!deleting && ci > full.length) { delay = 1800; deleting = true; }
    if (deleting && ci < 0)            { deleting = false; li = (li + 1) % lines.length; delay = 500; }
    setTimeout(tick, delay);
  }
  tick();
})();

/* ── Skill bars (About page) ── */
(function () {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.pct + '%';
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  fills.forEach(f => obs.observe(f));
})();

/* ── Lightbox (Gallery page) ── */
(function () {
  const box   = document.getElementById('lightbox');
  const img   = document.getElementById('lightbox-img');
  const cap   = document.getElementById('lightbox-caption');
  const close = document.getElementById('lightbox-close');
  if (!box) return;

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', e => {
      e.preventDefault();
      img.src = item.dataset.large || item.querySelector('img').src;
      cap.textContent = item.dataset.caption || '';
      box.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLB() {
    box.classList.remove('open');
    document.body.style.overflow = '';
    img.src = '';
  }
  close?.addEventListener('click', closeLB);
  box.addEventListener('click', e => { if (e.target === box) closeLB(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLB(); });
})();

/* ── Contact Form Validation ── */
(function () {
  const form    = document.getElementById('contact-form');
  const success = document.getElementById('form-success');
  if (!form) return;

  function validate() {
    let valid = true;

    function check(id, test, msg) {
      const group = document.getElementById(id)?.closest('.form-group');
      const errEl = group?.querySelector('.field-error');
      const field = document.getElementById(id);
      if (!field) return;
      const ok = test(field.value.trim());
      group.classList.toggle('error', !ok);
      if (errEl) { errEl.textContent = msg; errEl.classList.toggle('show', !ok); }
      if (!ok) valid = false;
    }

    check('cf-name',    v => v.length >= 2,
          '// Name must be at least 2 characters');
    check('cf-email',   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
          '// Enter a valid email address');
    check('cf-subject', v => v !== '',
          '// Please select a subject');
    check('cf-message', v => v.length >= 10,
          '// Message must be at least 10 characters');

    return valid;
  }

  // Live validation on blur
  ['cf-name','cf-email','cf-subject','cf-message'].forEach(id => {
    document.getElementById(id)?.addEventListener('blur', validate);
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (validate()) {
      form.style.display = 'none';
      success.classList.add('show');
    }
  });
})();

/* ── Counter animation (stats) ── */
(function () {
  const stats = document.querySelectorAll('.stat-num');
  if (!stats.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el  = e.target;
      const end = parseInt(el.dataset.val, 10);
      const sfx = el.dataset.sfx || '';
      let cur = 0;
      const step = Math.ceil(end / 60);
      const t = setInterval(() => {
        cur = Math.min(cur + step, end);
        el.textContent = cur + sfx;
        if (cur >= end) clearInterval(t);
      }, 25);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  stats.forEach(s => obs.observe(s));
})();

/* ── Scroll reveal ── */
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => obs.observe(el));
})();
