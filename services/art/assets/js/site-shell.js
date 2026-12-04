(() => {
  "use strict";
  const path = window.location.pathname.split("/").pop() || "index.html";
  const activePage = path === "" ? "index.html" : path;
  const navItems = [
    { href: "index.html", label: "Home", key: "index.html" },
    { href: "designs.html", label: "Ready-made Designs", key: "designs.html" },
    { href: "artwork.html", label: "Artwork", key: "artwork.html" },
    { href: "frames.html", label: "Frames", key: "frames.html" },
  ];
  const icon = {
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    globe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>',
    moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.7 8.7 0 1 0 20.2 15.1Z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
  };
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <a class="brand" href="/index.html" aria-label="AroundByte home">
      <img class="brand-logo" src="/assets/logo-aroundbyte.webp" alt="AroundByte">
      <span class="ab-studio-tag" data-en="Art Studio" data-ar="استوديو الفن">Art Studio</span>
    </a>
    <button class="menu-toggle icon-control" type="button" aria-label="Open navigation" aria-expanded="false">${icon.menu}</button>
    <nav class="main-nav" aria-label="Main navigation"><a class="ab-global-back" href="/index.html" aria-label="Return to AroundByte home" title="AroundByte"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6M9 12h12"/></svg></a>
      ${navItems.map(item => `<a href="${item.href}"${activePage === item.key ? ' class="active" aria-current="page"' : ""}>${item.label}</a>`).join("")}
      <div class="nav-actions">
        <button class="language-toggle icon-control" id="language-toggle" type="button" aria-label="Change language" title="Change language"><span class="control-label"></span></button>
        <button class="theme-toggle icon-control" type="button" aria-label="Switch to dark mode" title="Switch to dark mode">${icon.moon}<span class="control-label theme-toggle-label">Dark mode</span></button>
      </div>
    </nav>`;
  const oldHeader = document.querySelector("header.site-header") || document.querySelector("body > header");
  if (oldHeader) oldHeader.replaceWith(header);
  else document.body.prepend(header);

  // Footer intentionally not recreated here (AroundByte unified-site
  // decision: no footer across the platform). Defensively remove any
  // stray static <footer> that might still be present in markup.
  const oldFooter = document.querySelector("body > footer");
  if (oldFooter) oldFooter.remove();

  if (!document.body.id) document.body.id = "top";

  const menuButton = header.querySelector(".menu-toggle");
  const nav = header.querySelector(".main-nav");
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    }
  });
  window.AroundByteShell = { icon };
})();