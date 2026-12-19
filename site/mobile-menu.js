(() => {
  const button = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const icon = document.getElementById('menu-icon');
  if (!button || !drawer) return;

  const setOpen = (open) => {
    drawer.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (icon) icon.textContent = open ? 'close' : 'menu';
  };

  button.addEventListener('click', () => setOpen(drawer.hidden));
  drawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !drawer.hidden) setOpen(false);
  });
})();
