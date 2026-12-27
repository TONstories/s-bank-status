const app = window.Telegram?.WebApp;
if (app?.initData) {
  const applyTheme = () => {
    document.documentElement.dataset.theme = app.colorScheme;
  };
  app.onEvent("themeChanged", applyTheme);
  applyTheme();
  app.ready();
}
