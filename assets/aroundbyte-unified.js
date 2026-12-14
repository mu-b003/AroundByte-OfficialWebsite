/* AroundByte — keeps each studio's ".ab-studio-tag" label in the
   right language if the studio's own language toggle flips <html
   dir/lang> after the page has already loaded (Card and Art Studio
   do this). Does nothing else — no bar, no navigation logic; the
   logo itself (now the shared AroundByte logo) carries the link
   back to the main site via its own href. */
(function () {
  "use strict";

  /* Cross-studio language sync. Each studio keeps its own historical
     localStorage key (untouched, so nothing inside a studio needs to
     change), but they all share one canonical preference key,
     "ab-pref-lang", that this bridge keeps in lock-step with whichever
     studio the person last changed the language in. Runs before each
     studio's own i18n script (this file is loaded first in every
     studio's <head>), so the studio boots already in the synced
     language. */
  (function languageBridge() {
    try {
      var STUDIO_KEYS = ["abqs-lang", "abcs-lang", "abpdf-lang", "aroundbyte-language", "ab-lang"];
      var SHARED_KEY = "ab-pref-lang";
      var shared = localStorage.getItem(SHARED_KEY);
      if (shared === "ar" || shared === "en") {
        for (var i = 0; i < STUDIO_KEYS.length; i++) {
          localStorage.setItem(STUDIO_KEYS[i], shared);
        }
      } else {
        for (var j = 0; j < STUDIO_KEYS.length; j++) {
          var v = localStorage.getItem(STUDIO_KEYS[j]);
          if (v === "ar" || v === "en") {
            localStorage.setItem(SHARED_KEY, v);
            break;
          }
        }
      }
      var nativeSetItem = localStorage.setItem.bind(localStorage);
      localStorage.setItem = function (key, value) {
        if (STUDIO_KEYS.indexOf(key) !== -1 && (value === "ar" || value === "en")) {
          nativeSetItem(SHARED_KEY, value);
        }
        return nativeSetItem(key, value);
      };
    } catch (e) {
      /* localStorage unavailable (privacy mode, etc.) — each studio
         simply falls back to its own default, as it already did
         before this bridge existed. */
    }
  })();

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
