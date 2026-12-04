(() => {
  "use strict";
  const escape = (value = "") => String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
  const validUrl = value => {
    try { return new URL(value).protocol === "https:"; } catch (_) { return false; }
  };

  // Artwork collections are rendered only on pages that contain this region.
  const collectionRoot = document.querySelector("#collection-grid");
  if (collectionRoot && typeof artworkCollections !== "undefined") {
    const collections = artworkCollections.map(collection => ({
      ...collection,
      images: (collection.images || []).map(filename => ({
        title: filename.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
        category: collection.title,
        src: collection.folder + filename,
        filename
      }))
    }));
    collectionRoot.innerHTML = collections.map(collection => {
      const cover = collection.images[0];
      return `<article class="collection-card">
        <div class="collection-cover ${cover ? "has-cover" : ""}">
          ${cover ? `<img src="${escape(cover.src)}" alt="${escape(collection.title)} collection cover" loading="lazy">` : "<span>✳</span>"}
          <span class="collection-count">${collection.images.length} works</span>
        </div>
        <div class="collection-info"><div><h3>${escape(collection.title)}</h3><p>${collection.images.length ? "Explore this collection" : "Add artwork to begin"}</p></div>
          <button class="text-button" type="button" data-collection="${escape(collection.id)}" aria-expanded="false">View collection →</button>
        </div><div class="collection-items" id="${escape(collection.id)}-items" hidden></div>
      </article>`;
    }).join("");

    collectionRoot.addEventListener("click", event => {
      const button = event.target.closest("[data-collection]");
      if (!button) return;
      const collection = collections.find(item => item.id === button.dataset.collection);
      if (!collection) return;
      const region = document.getElementById(`${collection.id}-items`);
      if (!region) return;
      region.hidden = !region.hidden;
      button.setAttribute("aria-expanded", String(!region.hidden));
      if (!region.hidden) {
        region.innerHTML = collection.images.length ? `<div class="collection-gallery">${collection.images.map((image, index) => `
          <article class="image-card"><button class="preview-trigger" type="button" data-index="${index}" aria-label="Preview ${escape(image.title)}">
            <img src="${escape(image.src)}" alt="${escape(image.title)}" loading="lazy"><span class="image-error">Image unavailable</span>
          </button><div class="image-meta"><div><h3>${escape(image.title)}</h3><p>${escape(collection.title)}</p></div>
          <a class="icon-button" href="${escape(image.src)}" download="${escape(image.filename)}" aria-label="Download ${escape(image.title)}">↓</a></div></article>`).join("")}</div>` : `
          <div class="empty-state"><span>✳</span><h3>This collection is ready for your artwork</h3>
          <p>Add filenames to the ${escape(collection.title)} collection in assets/js/image-manifest.js.</p></div>`;
        region.querySelectorAll(".preview-trigger").forEach(trigger => trigger.addEventListener("click", () => {
          if (typeof window.openLightbox === "function") window.openLightbox(collection.images, Number(trigger.dataset.index));
        }));
        region.querySelectorAll("img").forEach(image => image.addEventListener("error", () => {
          const trigger = image.closest(".preview-trigger");
          if (trigger) trigger.classList.add("image-missing");
        }, { once: true }));
        button.textContent = "Hide collection ↑";
      } else {
        button.textContent = "View collection →";
      }
    });
  }

  // Bind the lightbox only when this page includes its dialog.
  const dialog = document.querySelector("#lightbox");
  if (dialog) {
    const close = dialog.querySelector(".lightbox-close");
    const previous = dialog.querySelector(".lightbox-prev");
    const next = dialog.querySelector(".lightbox-next");
    if (close) close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
    if (previous) previous.addEventListener("click", () => moveLightbox(-1));
    if (next) next.addEventListener("click", () => moveLightbox(1));
    document.addEventListener("keydown", event => {
      if (!dialog.open) return;
      if (event.key === "ArrowLeft") moveLightbox(-1);
      if (event.key === "ArrowRight") moveLightbox(1);
    });
  }
  function moveLightbox(direction) {
    const items = window.lightboxItems || [];
    if (!items.length || typeof window.updateLightbox !== "function") return;
    window.lightboxIndex = (window.lightboxIndex + direction + items.length) % items.length;
    window.updateLightbox();
  }
})();
