(() => {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes ht-fade-up { from { opacity: 0; transform: translateY(18px) } to { opacity: 1; transform: translateY(0) } }
    @keyframes ht-pulse { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.045) } }
    .ht-reveal { opacity: 0; transform: translateY(18px); transition: opacity .6s ease, transform .6s ease; }
    .ht-reveal.ht-visible { opacity: 1; transform: translateY(0); }
    .ht-card-hover { transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease; }
    .ht-card-hover:hover { transform: translateY(-5px); box-shadow: 0 14px 30px rgba(24, 29, 25, .10); }
    #mobile-drawer { overflow: hidden; max-height: 0; opacity: 0; transition: max-height .28s ease, opacity .2s ease; }
    #mobile-drawer.ht-menu-open { max-height: 420px; opacity: 1; }
    #health-trust-chatbot .ht-chat-launch { animation: ht-pulse 3s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; transition-duration: .01ms !important; }
      .ht-reveal { opacity: 1; transform: none; }
    }
  `;
  document.head.appendChild(style);

  const button = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const icon = document.getElementById('menu-icon');

  const setOpen = (open) => {
    if (!drawer) return;
    if (open) {
      drawer.hidden = false;
      requestAnimationFrame(() => drawer.classList.add('ht-menu-open'));
    } else {
      drawer.classList.remove('ht-menu-open');
      window.setTimeout(() => { if (!drawer.classList.contains('ht-menu-open')) drawer.hidden = true; }, 280);
    }
    if (!button) return;
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (icon) icon.textContent = open ? 'close' : 'menu';
  };

  if (button && drawer) {
    button.addEventListener('click', () => setOpen(drawer.hidden));
    drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && drawer && !drawer.hidden) setOpen(false);
  });

  const revealItems = [...document.querySelectorAll('main section, main article, main > div')];
  revealItems.forEach((item, index) => {
    item.classList.add('ht-reveal');
    item.style.transitionDelay = `${Math.min(index * 45, 240)}ms`;
  });
  document.querySelectorAll('[data-component-type="card"], .doc-card').forEach((card) => card.classList.add('ht-card-hover'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('ht-visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));

  document.querySelectorAll('#about > div:first-child > div').forEach((stat) => {
    const value = stat.querySelector('p, span, strong');
    if (!value || !/^\d+/.test(value.textContent.trim())) return;
    const match = value.textContent.trim().match(/^(\d+)(.*)$/);
    const target = Number(match[1]);
    const suffix = match[2];
    let start = 0;
    const step = Math.max(1, Math.ceil(target / 28));
    const tick = () => {
      start = Math.min(target, start + step);
      value.textContent = `${start}${suffix}`;
      if (start < target) requestAnimationFrame(tick);
    };
    const statObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { tick(); statObserver.disconnect(); }
    }, { threshold: 0.5 });
    statObserver.observe(stat);
  });
})();
