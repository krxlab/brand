(() => {
  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll('[data-theme-toggle]'));
  const apply = (theme) => {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.themeToggle === theme));
    }
  };
  for (const button of buttons) {
    button.addEventListener('click', () => apply(button.dataset.themeToggle));
  }
  apply(root.dataset.theme === 'light' ? 'light' : 'dark');
})();
