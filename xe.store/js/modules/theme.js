/* Theme persistence and synchronization. */
(() => {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  const key = 'xestore-color-theme';
  try { toggle.checked = localStorage.getItem(key) === 'light'; } catch (e) {}
  const syncTheme = () => {
    const theme = toggle.checked ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(key, theme); } catch (e) {}
    const label = document.querySelector('label[for="theme-toggle"]');
    if (label) {
      label.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
      label.setAttribute('title', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    }
  };
  toggle.addEventListener('change', syncTheme);
  syncTheme();
})();
