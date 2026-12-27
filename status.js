const app = window.Telegram?.WebApp;
const pages = ["home", "buy", "gift", "sell", "orders"];
function showPage() {
  const hash = location.hash.slice(1);
  const page = pages.includes(hash) ? hash : "home";
  for (const id of pages) document.getElementById(id).hidden = page !== id;
  for (const tab of document.querySelectorAll(".tabs a")) {
    if (tab.hash === (page === "orders" ? "#orders" : "#home")) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
  if (app?.initData && app.isVersionAtLeast("6.1")) {
    if (page === "home") app.BackButton.hide();
    else app.BackButton.show();
  }
  document.getElementById(page).querySelector("h1").focus();
}
window.addEventListener("hashchange", showPage);
if (app?.initData) {
  if (app.isVersionAtLeast("6.1")) {
    app.setHeaderColor?.("#efeff3");
    app.setBackgroundColor?.("#efeff3");
  }
  if (app.isVersionAtLeast("8.0")) {
    const updateInsets = () => {
      for (const side of ["top", "bottom"]) {
        const px = (app.safeAreaInset?.[side] || 0) + (app.contentSafeAreaInset?.[side] || 0);
        document.documentElement.style.setProperty("--inset-" + side, px + "px");
      }
    };
    app.onEvent("safeAreaChanged", updateInsets);
    app.onEvent("contentSafeAreaChanged", updateInsets);
    updateInsets();
  }
  if (app.isVersionAtLeast("6.1")) app.BackButton.onClick(() => { location.hash = "home"; });
  app.ready();
}
showPage();
