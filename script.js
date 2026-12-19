(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.theme-toggle');
  const label = document.querySelector('.theme-label');
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const storedTheme = localStorage.getItem('profile-card-theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  function setTheme(theme) {
    const isDark = theme === 'dark';
    root.dataset.theme = theme;
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', `Switch to ${isDark ? 'light' : 'dark'} mode`);
    label.textContent = `${isDark ? 'Light' : 'Dark'} mode`;
    themeColor.content = isDark ? '#10131d' : '#f4f6fb';
  }

  setTheme(storedTheme || (systemPrefersDark ? 'dark' : 'light'));
  toggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    localStorage.setItem('profile-card-theme', nextTheme);
  });
})();
