/* AroundByte — keeps each studio's ".ab-studio-tag" label in the
   right language if the studio's own language toggle flips <html
   dir/lang> after the page has already loaded (Card and Art Studio
   do this). Does nothing else — no bar, no navigation logic; the
   logo itself (now the shared AroundByte logo) carries the link
   back to the main site via its own href. */
(function () {
  "use strict";
  function sync() {
    var rtl = (document.documentElement.dir || "").toLowerCase() === "rtl";
    var tags = document.querySelectorAll(".ab-studio-tag[data-en]");
    for (var i = 0; i < tags.length; i++) {
      var el = tags[i];
      el.textContent = rtl ? el.getAttribute("data-ar") : el.getAttribute("data-en");
    }
  }
  sync();
  try {
    new MutationObserver(sync).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir", "lang"],
    });
  } catch (e) {
    /* no MutationObserver support — tag still renders correctly for initial load */
  }
})();
