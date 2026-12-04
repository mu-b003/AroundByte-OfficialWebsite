(() => {
  const grid = document.querySelector("#design-grid");
  const filters = document.querySelector("#design-filters");
  const search = document.querySelector("#design-search");
  const more = document.querySelector("#design-more");
  const placeholderLabel = "\u0627\u0643\u062a\u0628 \u0627\u0633\u0645 \u0627\u0644\u0635\u0648\u0631\u0629 \u0647\u0646\u0627";
  const emptyStatus = "\u0642\u0627\u0644\u0628 \u0641\u0627\u0631\u063a";

  let category = "All designs", query = "", visible = 12, shown = [];
  const entries = readyMadeDesigns.map(x => ({
    ...x,
    src: x.src || (x.file ? `images/${x.folder || ""}${x.file}` : ""),
    category: x.category || "Uncategorized"
  }));
  const cats = ["All designs", ...new Set(entries.map(x => x.category))];

  filters.innerHTML = cats.map((c, i) =>
    `<button class="filter-chip ${i === 0 ? "selected" : ""}" type="button"
      aria-pressed="${i === 0}" data-category="${escapeAttr(c)}">${escapeHtml(c)}</button>`
  ).join("");

  filters.addEventListener("click", e => {
    const b = e.target.closest("button[data-category]");
    if (!b) return;
    category = b.dataset.category;
    filters.querySelectorAll("button").forEach(x => {
      const on = x === b;
      x.classList.toggle("selected", on);
      x.setAttribute("aria-pressed", on);
    });
    visible = 12;
    render();
  });
  search.addEventListener("input", () => {
    query = search.value.trim().toLowerCase();
    visible = 12;
    render();
  });
  more.addEventListener("click", () => { visible += 12; render(); });

  function render() {
    const list = entries.filter(x =>
      (category === "All designs" || x.category === category) &&
      (`${x.title} ${x.category}`.toLowerCase().includes(query))
    );
    shown = list.slice(0, visible);

    grid.innerHTML = shown.length ? shown.map((x, i) => {
      const title = escapeHtml(x.title);
      const cat = escapeHtml(x.category);
      if (x.placeholder || !x.src) {
        return `<article class="image-card template-card">
          <div class="template-placeholder" role="img" aria-label="${escapeAttr(x.title)}">
            <span class="template-placeholder-icon" aria-hidden="true">+</span>
            <strong>${title}</strong>
            <small>1024 \u00d7 1536</small>
          </div>
          <div class="image-meta">
            <div><h3>${title}</h3><p>${cat}</p></div>
            <span class="template-status">${emptyStatus}</span>
          </div>
        </article>`;
      }
      return `<article class="image-card">
        <button class="preview-trigger" data-index="${i}" aria-label="Preview ${escapeAttr(x.title)}">
          <img src="${escapeAttr(x.src)}" alt="${escapeAttr(x.title)}" loading="lazy">
          <span class="image-error">Image unavailable</span>
        </button>
        <div class="image-meta">
          <div><h3>${title}</h3><p>${cat}</p></div>
          <a class="icon-button" href="${escapeAttr(x.src)}" download="${escapeAttr(x.filename || fileName(x.title))}" aria-label="Download ${escapeAttr(x.title)}">&#8595;</a>
        </div>
      </article>`;
    }).join("") : `<div class="empty-state"><h3>No designs found</h3><p>Try another search or category.</p></div>`;

    more.hidden = list.length <= visible;
    grid.querySelectorAll("img").forEach(img =>
      img.addEventListener("error", () => img.closest(".preview-trigger").classList.add("image-missing"), { once: true })
    );
    grid.querySelectorAll(".preview-trigger").forEach(btn =>
      btn.addEventListener("click", () => {
        const selected = shown[Number(btn.dataset.index)];
        const realItems = shown.filter(x => !x.placeholder && x.src);
        openLightbox(realItems, realItems.indexOf(selected));
      })
    );
  }

  window.openLightbox = (items, index) => {
    if (!items.length || !items[index]) return;
    window.lightboxItems = items;
    window.lightboxIndex = index;
    window.updateLightbox();
  };
  window.updateLightbox = () => {
    const x = window.lightboxItems[window.lightboxIndex];
    const dlg = document.querySelector("#lightbox");
    document.querySelector("#lightbox-image").src = x.src;
    document.querySelector("#lightbox-image").alt = x.title;
    document.querySelector("#lightbox-caption").textContent = `${x.title} \u00b7 ${x.category || ""}`;
    const a = document.querySelector("#lightbox-download");
    a.href = x.src;
    a.download = x.filename || fileName(x.title);
    dlg.showModal();
  };
  function fileName(s) {
    return `${s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}.png`;
  }
  function escapeHtml(s = "") {
    return String(s).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }
  function escapeAttr(s = "") { return escapeHtml(s); }
  render();
})();
