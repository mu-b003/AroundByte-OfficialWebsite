# AroundByte — Unified Site Integration Notes

## 1. What this is

All five supplied projects now live under **one folder tree**, deployable
from **one domain root**:

```
/                          → Main AroundByte website (home, about, products, services, contact, legal pages)
/assets/                  → Main site assets + the shared cross-studio nav bar (aroundbyte-unified.css/js)
/services/qrcode/         → AroundByte QRcode Studio      (was qrcodestudio.aroundbyte.com)
/services/documents/      → AroundByte Documents Studio   (was documentsstudio.aroundbyte.com)
/services/card/           → AroundByte Card Studio        (was cardstudio.aroundbyte.com)
/services/art/            → AroundByte Art Studio         (was designstudio.aroundbyte.com)
serve.mjs                 → run the ENTIRE unified site with one command
```

Each studio keeps its own internal folder structure, CSS, JS, routing, and
file-processing logic exactly as supplied. Nothing inside a studio was
rebuilt — only navigation and branding were unified.

## 2. Services successfully integrated

| Studio | Route | Architecture (unchanged) |
|---|---|---|
| AroundByte QRcode Studio | `/services/qrcode/` | Hash-routed single-page app |
| AroundByte Documents Studio | `/services/documents/` | Multi-page app: one SPA shell at the root + a static SEO landing page per tool (`merge-pdf/`, `split-pdf/`, …) |
| AroundByte Card Studio | `/services/card/` | Hash-routed single-page app |
| AroundByte Art Studio | `/services/art/` | Traditional multi-page site (`designs.html`, `artwork.html`, `frames.html`, …) |

**Naming note:** the main site's original copy referred to a 4th product
called "Design Studio" (`designstudio.aroundbyte.com`, graphic & packaging
design). The project actually supplied is self-branded **"AroundByte Art
Studio"** (ready-made art, frames, artwork browsing) — a different
positioning. I renamed the product consistently to "Art Studio" across the
main site's English copy and routed it to `/services/art/`. **The Arabic
translations in `assets/i18n.js` were deliberately left describing "graphic
design and packaging" (`k120`, `k121`, `k104`, `k105`, `k229`) — I did not
want to guess at Arabic copy for a repositioned product.** Please have
someone update those four keys to match the Art Studio's actual offering.

## 3. What was changed, and why

### 3.1 Unified "← Back to AroundByte" bar
A single pair of files, `assets/aroundbyte-unified.css` and
`assets/aroundbyte-unified.js`, is injected (via two `<link>`/`<script>`
lines before `</head>`) into **every** HTML page across all four studios —
52 files in total. It:
- Renders a slim bar at the very top of `<body>`, before each studio's own
  header — brand mark + studio name on one side, a clearly labeled
  "← Back to AroundByte" button on the other.
- Is **static, not fixed/sticky**, by design. Documents/QRcode/Card studios
  have `position: relative` headers (no conflict either way), but Art
  Studio's header is `position: sticky; top:0`. Making our bar sticky too
  would have fought that header for the same screen position. A static bar
  avoids the conflict entirely with zero risk to the studio's own layout.
- Reads `document.documentElement.lang`/`dir` and watches them with a
  `MutationObserver`, so the bar's label flips to Arabic and the arrow
  mirrors automatically if a studio's own language toggle changes `dir`
  after the page has loaded (Card and Art Studios do this).
- One skipped file: `services/card/tests/sheet.html` — an internal dev test
  fixture with no `<head>` tag at all, not a real page.

### 3.2 Documents Studio absolute-path fix
Documents Studio's per-tool SEO landing pages (`merge-pdf/index.html`,
`split-pdf/index.html`, etc.) used **domain-root-absolute** links like
`href="/"`, `href="/merge-pdf/"`, `href="/privacy.html"`. Those are correct
only when the studio *is* the domain root. Nesting it under
`/services/documents/` would have silently sent every one of those links to
the wrong place. **293 references across 23 files** were rewritten to
`/services/documents/...`. Verified by serving the site and checking the
rewritten HTML (see §4).

QRcode, Card, and Art Studio used only relative paths and needed no
rewriting. Service worker registrations (Card, Documents) use relative
paths too, so each one picks up the correct scope automatically from its
new location — no change needed there.

### 3.3 Main website navigation
All 92 references to the four external subdomains
(`qrcodestudio.aroundbyte.com`, `documentsstudio.aroundbyte.com`,
`cardstudio.aroundbyte.com`, `designstudio.aroundbyte.com`) across the main
site's 13 pages were replaced with internal `/services/...` routes, and the
accompanying `target="_blank" rel="noopener noreferrer"` was removed so
studios open inside the same site instead of a new tab. The
now-inaccurate "(opens in a new tab)" screen-reader note was removed, and
the external-link arrow icon (↗) on the four studio tiles was changed to an
internal-navigation arrow (→).

### 3.4 Cleanup
Removed ~15 stray `*.backup-*` CSS/JS files from Art Studio (verified first
that nothing referenced them). The 90 MB `ghostscript-source/` tarball from
the Documents Studio repo was **not** included — it's the source archive
for the already-compiled `vendor/ghostscript/*.wasm` the site actually uses,
not something the live site depends on. Keep it in source control if you
ever need to rebuild that WASM binary.

## 4. Testing performed

I do not have a real browser in this environment, so testing was done by
serving the unified tree with `serve.mjs` and checking actual HTTP
responses and rewritten HTML (not just reading the source):

- ✅ Main homepage (`/`) — 200
- ✅ Each studio's root (`/services/qrcode/`, `/services/documents/`,
  `/services/card/`, `/services/art/`) — 200
- ✅ A nested Documents Studio tool page (`/services/documents/merge-pdf/`)
  — 200, and its rewritten `href`s were confirmed in the actual served HTML
  to point at `/services/documents/...`
- ✅ The shared bar's CSS/JS assets (`/assets/aroundbyte-unified.css/.js`)
  — 200 from every nesting depth
- ✅ A deep studio asset (`/services/documents/css/app.css`) — 200
- ✅ A 404 for a route that doesn't exist
- ✅ No duplicate `</head>` tags anywhere after injection
- ✅ No remaining external-subdomain navigation links; no remaining
  "Design Studio" text in English copy

**Not tested** (no real browser available here):
- Actual visual rendering, mobile/tablet breakpoints, RTL layout
  appearance, and the language-toggle MutationObserver behavior in a live
  DOM
- The in-browser file-processing tools themselves (QR/barcode generation,
  PDF merge/compress/sign, card export, art gallery interactions) — their
  code was not modified, only wrapped, but please click through each one
  before going live
- Service worker install/offline behavior from the new nested paths

## 5. Known limitations / things to decide before going live

1. **Arabic copy for Art Studio** (see §2) still describes graphic/
   packaging design — needs a human rewrite of 4 i18n keys.
2. **Canonical URLs / Open Graph tags / `sitemap.xml` / `robots.txt`**
   inside each studio still point at the old subdomains
   (`https://pdf.aroundbyte.com/...`, `https://cardstudio.aroundbyte.com/...`
   etc.). These are SEO metadata only — they don't affect navigation or
   functionality — but should be updated to your real final domain once
   you know it (e.g. `https://aroundbyte.com/services/documents/...`).
3. **Main site's `sitemap.xml`** only lists the main site's own pages. You
   may want to add the studios' URLs once the final domain is set.
4. The main site's product card for Art Studio reuses the existing
   `logo-design.webp` asset — a dedicated Art Studio logo asset was not
   substituted in (cosmetic only).
5. Each studio's internal `README.md`, `tests/`, and dev-report files
   (`STORE-REMOVAL-REPORT.md`, `UPDATE-REPORT.md`, `PROJECT_STATUS.md`,
   etc.) were left in place as-is — harmless to deploy, but you may want to
   exclude them from your production build/deploy step.

## 6. Round 2 changes (header/logo merge, footer removal)

Following feedback, the earlier separate floating "← Back to AroundByte"
bar was **removed** and its function **merged directly into each studio's
own header**:

- Every studio's own unique logo image was replaced with the shared
  AroundByte logo (`assets/logo-aroundbyte.webp`), and that logo is now
  the actual "go home" link (`href="/index.html"`), consistent with what
  the separate bar used to do.
- A small `.ab-studio-tag` label (e.g. "QRcode Studio") sits next to the
  logo so it's still clear which studio you're in. It flips to Arabic
  automatically if a studio's own language toggle sets `dir="rtl"` after
  load (a tiny shared script, `assets/aroundbyte-unified.js`, watches for
  this — it no longer builds a bar, just keeps this one label in sync).
- Each studio's own in-header "Home" nav link (separate from the logo)
  still returns to that studio's own internal home screen — verified this
  exists on every page before making the change, so no in-studio
  navigation was lost.
- **All footers removed, site-wide** (60 files: main site + all four
  studios, including every Documents Studio per-tool landing page) per
  explicit request, since the old footer exposed a full link-map of the
  project.

### Issues this surfaced and fixed along the way
- **Art Studio builds its header and footer with JavaScript at runtime**
  (`assets/js/site-shell.js`), not static HTML — it discards whatever is
  in the page source and reconstructs both from a hardcoded template on
  every load. Editing the HTML alone would have had no visible effect,
  and its footer template still contained the exact external
  `target="_blank"` link to `aroundbyte.com` that the original brief
  asked to remove. Fixed at the source: the script's header template now
  uses the shared logo/home-link/studio-tag, and its footer-creation
  code was removed outright (replaced with a defensive line that removes
  any stray static `<footer>` instead of building a new one).
- **Card Studio's `app.js` wrote directly to footer element IDs
  (`#footerAbout`, `#footerYear`, etc.) on every single-page-app route
  change, with no null-check.** Removing the footer would have made this
  throw a `TypeError` on every navigation, breaking the app. Patched with
  a guarded setter so it degrades silently instead.
- Found and fixed a **pre-existing** (not caused by this integration)
  dead element reference in Documents Studio's `legal.js` (`#footerHome`
  never existed, even in the original delivered project) — harmless
  one-line guard added since it was trivial and risk-free.
- Found two more external-domain links that escaped the first
  integration pass: a hardcoded cross-sell link to
  `cardstudio.aroundbyte.com` inside QRcode Studio's own app content
  (`js/app.js`), and a `target="_blank"` link to `aroundbyte.com` on Art
  Studio's contact page. Both converted to internal routes.
- Re-verified via a live server + `curl` after every change (studio
  roots, nested pages, the two JS fixes, the shared assets) rather than
  assuming the edits worked from reading source alone.

### ⚠️ A real trade-off from removing all footers — please decide
Across **all four studios**, the footer was the *only* place linking to
each studio's own **Privacy Policy, Terms of Use, Disclaimer, and (in most
studios) Contact** pages — there was no separate nav item for them. With
the footer gone, these pages are **no longer reachable by clicking
anything in the UI** — only by typing their URL directly. (QRcode Studio's
"About" is the one exception, since it also has a header nav item.) The
pages themselves still work fine if visited directly; they're just
orphaned from navigation. This is a direct, intentional consequence of
"remove all footers" as requested, not an oversight — but it's worth a
deliberate decision rather than a silent one. If you'd like, I can add a
single small, unobtrusive link (not a full sitemap) for at least Privacy
Policy in each studio, without reintroducing a footer.

## 7. Running it

```bash
cd AroundByte-Unified
node serve.mjs            # serves the whole site at http://localhost:8080
node serve.mjs 3000       # or on a different port
```

No build step, no dependencies to install — it's the same zero-dependency
static-file approach each original project already used, just pointed at
one root that contains everything. Deploy by copying this entire folder to
any static host / web server and pointing the domain at its root.
