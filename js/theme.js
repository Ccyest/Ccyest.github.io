(function () {
  const root = document.documentElement;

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

  const overrideKey = 'themeOverrideUntil';
  let timer;

  function schedule(now) {
    const hour = now.getHours();
    const daytime = hour >= 8 && hour < 20;
    const boundary = new Date(now);
    if (hour >= 20) boundary.setDate(boundary.getDate() + 1);
    boundary.setHours(daytime ? 20 : 8, 0, 0, 0);
    return { daytime, until: boundary.getTime() };
  }

  function syncTheme() {
    const now = new Date();
    const { daytime, until } = schedule(now);
    // A manual toggle only inverts the current local day or night.
    const inverted = Number(localStorage.getItem(overrideKey)) === until;
    applyTheme(daytime !== inverted ? 'light' : 'dark');

    clearTimeout(timer);
    // Recheck the device clock after a time-zone or clock change.
    timer = setTimeout(syncTheme, Math.min(until - now.getTime(), 60000));
  }

  window.toggleTheme = () => {
    const { daytime, until } = schedule(new Date());
    if (root.dataset.theme === (daytime ? 'light' : 'dark')) {
      localStorage.setItem(overrideKey, String(until));
    } else {
      localStorage.removeItem(overrideKey);
    }
    syncTheme();
  };

  syncTheme();
  window.addEventListener('pageshow', syncTheme);
  document.addEventListener('visibilitychange', syncTheme);
  window.addEventListener('storage', (event) => {
    if (event.key === overrideKey || event.key === null) syncTheme();
  });
})();
