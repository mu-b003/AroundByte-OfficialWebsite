function r() {
  try {
    return import.meta.env ?? {};
  } catch {
    return {};
  }
}
function e(t, E = "") {
  const a = r()[t];
  return typeof a == "string" && a.trim() !== "" ? a.trim() : E;
}
const s = (t) => /^(1|true|yes|on)$/i.test(t), T = {
  name: "AroundByte Documents Studio",
  /** Official domain is confirmed before production migration (§17). */
  siteUrl: e("VITE_SITE_URL", "https://pdf.aroundbyte.com/new-tools").replace(/\/$/, ""),
  contactEmail: e("VITE_CONTACT_EMAIL", "mubarakdigitals26@gmail.com"),
  adsenseClient: e("VITE_ADSENSE_CLIENT", "ca-pub-2368362978436357"),
  /** Ad slots render only when explicitly enabled (AdSense review safety). */
  adsEnabled: s(e("VITE_ADS_ENABLED", "false")),
  adsSlots: {
    header: e("VITE_ADS_SLOT_HEADER"),
    inArticle: e("VITE_ADS_SLOT_IN_ARTICLE"),
    footer: e("VITE_ADS_SLOT_FOOTER")
  }
};
e("VITE_BACKEND_URL"), Number(e("VITE_BACKEND_TIMEOUT_MS", "180000")), Number(e("VITE_BACKEND_MAX_BYTES", String(40 * 1024 * 1024)));
const _ = {
  engine: e("VITE_TRANSLATE_ENGINE", "local"),
  libretranslateUrl: e("VITE_LIBRETRANSLATE_URL", "https://libretranslate.com"),
  libretranslateKey: e("VITE_LIBRETRANSLATE_KEY"),
  mymemoryUrl: e("VITE_MYMEMORY_URL", "https://api.mymemory.translated.net"),
  /** Characters sent per external request (both services cap request length). */
  chunkChars: 450
}, o = {
  maxFileBytes: 100 * 1024 * 1024,
  // 100 MB per document
  maxTotalBytes: 300 * 1024 * 1024,
  // 300 MB per batch
  maxFiles: 50,
  maxPages: 3e3,
  maxImageEdge: 12e3,
  maxZipEntries: 2e3,
  maxZipUncompressedBytes: 1024 * 1024 * 1024
}, n = String((() => {
  try {
    return r().BASE_URL || "/";
  } catch {
    return "/";
  }
})()).replace(/\/$/, ""), m = (t) => `${n}/${t.replace(/^\//, "")}`;
export {
  T as A,
  o as L,
  _ as T,
  m as a
};
