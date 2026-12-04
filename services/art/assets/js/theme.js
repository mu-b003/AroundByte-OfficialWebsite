(() => {
  "use strict";
  const KEY = "aroundbyte-theme";
  const root = document.documentElement;
  const readTheme = () => {
    try {
      const saved = localStorage.getItem(KEY);
      return saved === "dark" || saved === "light" ? saved : "light";
    } catch (_) {
      return "light";
    }
  };
  const moon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.7 8.7 0 1 0 20.2 15.1Z"/></svg>';
  const sun = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  function applyTheme(theme, persist = false) {
    theme = theme === "dark" ? "dark" : "light";
    const dark = theme === "dark";
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    document.querySelectorAll(".theme-toggle").forEach(button => {
      button.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      button.setAttribute("title", dark ? "Switch to light mode" : "Switch to dark mode");
      button.innerHTML = `${dark ? sun : moon}<span class="control-label theme-toggle-label">${dark ? "Light mode" : "Dark mode"}</span>`;
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? "#151513" : "#f6f5f8";
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (_) {}
    }
  }
  applyTheme(readTheme());
  document.addEventListener("click", event => {
    if (!event.target.closest(".theme-toggle")) return;
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
  });
  window.AroundByteTheme = { applyTheme, getTheme: () => root.dataset.theme || "light" };
})();