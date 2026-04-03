document.addEventListener('DOMContentLoaded', () => {
  // Scroll animations
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.animate-on-scroll').forEach(el => obs.observe(el));

  // Mobile menu
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const close = document.getElementById('mobile-menu-close');
  if (btn && menu) {
    btn.addEventListener('click', () => menu.classList.add('open'));
    close?.addEventListener('click', () => menu.classList.remove('open'));
    menu.querySelectorAll('a').forEach(l => l.addEventListener('click', () => menu.classList.remove('open')));
  }

  // Pricing toggle
  const toggle = document.getElementById('pricing-toggle');
  if (toggle) {
    const prices = { monthly: ['299','599'], yearly: ['199','499'] };
    toggle.addEventListener('click', () => {
      const yr = toggle.classList.toggle('active');
      document.querySelectorAll('.price-val').forEach((el, i) => {
        el.style.opacity = '0';
        setTimeout(() => { el.textContent = yr ? prices.yearly[i] : prices.monthly[i]; el.style.opacity = '1'; }, 200);
      });
      document.querySelectorAll('.price-period').forEach(el => el.textContent = yr ? '/year' : '/mo');
      const ml = document.getElementById('ml'), yl = document.getElementById('yl');
      if (ml) { ml.classList.toggle('text-white', !yr); ml.classList.toggle('text-gray-500', yr); }
      if (yl) { yl.classList.toggle('text-white', yr); yl.classList.toggle('text-gray-500', !yr); }
    });
  }

  // FAQ
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling, icon = btn.querySelector('.faq-icon');
      const isOpen = answer.classList.contains('open');
      document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('open'));
      document.querySelectorAll('.faq-icon').forEach(i => i.classList.remove('rotate'));
      if (!isOpen) { answer.classList.add('open'); icon?.classList.add('rotate'); }
    });
  });

  // Navbar scroll
  const nav = document.getElementById('navbar');
  if (nav) {
    const check = () => nav.classList.toggle('glass-nav', window.scrollY > 20);
    window.addEventListener('scroll', check); check();
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href'); if (href === '#') return;
      e.preventDefault(); const t = document.querySelector(href);
      if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    });
  });

  // Counters
  const cObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { animateCounter(entry.target); cObs.unobserve(entry.target); }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(c => cObs.observe(c));
});

function animateCounter(el) {
  const target = parseInt(el.dataset.target), suffix = el.dataset.suffix || '', prefix = el.dataset.prefix || '';
  const start = performance.now(), dur = 2000;
  (function update(now) {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = prefix + Math.floor((1 - Math.pow(1 - p, 3)) * target) + suffix;
    if (p < 1) requestAnimationFrame(update); else el.textContent = prefix + target + suffix;
  })(start);
}
