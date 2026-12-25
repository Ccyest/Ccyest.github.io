(function () {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(theme) {
    if (root.dataset.theme === theme) return;

    // Keep the visible entry in place when the blog changes column count.
    const anchor = document.body && window.scrollY > 0
      ? document.elementFromPoint(window.innerWidth * 0.35, window.innerHeight * 0.4)
          ?.closest('.blog-card, .blog-group, .section, .post-body > *, .footer')
      : null;
    const top = anchor?.getBoundingClientRect().top;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    if (anchor) {
      window.scrollBy({ top: anchor.getBoundingClientRect().top - top, behavior: 'instant' });
    }
  }

  function syncTheme() {
    const saved = localStorage.getItem('theme');
    applyTheme(saved === 'light' || saved === 'dark' ? saved : system.matches ? 'dark' : 'light');
  }

  window.toggleTheme = function () {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', next);
    applyTheme(next);
  };

  syncTheme();
  system.addEventListener('change', syncTheme);
  window.addEventListener('pageshow', syncTheme);
  window.addEventListener('storage', function (event) {
    if (event.key === 'theme' || event.key === null) syncTheme();
  });
})();
