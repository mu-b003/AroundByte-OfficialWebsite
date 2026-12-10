# AroundByte Card Studio

Browser-based ID card studio for student, employee and institutional cards. The application is static and has no application backend or account system.

## Run locally

```bash
node serve.mjs 8080
```

Open `http://localhost:8080`.

## Public pages

- `index.html` — template gallery and card editor
- `about.html` — product information
- `privacy.html` — privacy policy
- `terms.html` — terms of use
- `disclaimer.html` — disclaimer
- `contact.html` — contact information
- `404.html` — branded not-found page

The information pages support English and Arabic and share the application's theme and language preferences.

## Structure

- `css/app.css` — shared AroundByte design system
- `css/studio.css` — Card Studio-specific styles
- `js/render.js` — card renderer used by preview and exports
- `js/templates/` — 56 templates across seven categories (8 each); `more.js` holds the 17 added in v3
- `js/export.js` — PNG, PDF and A4 export
- `js/editor.js` — single-card editor
- `js/store.js` — IndexedDB local design storage
- `js/pages.js` and `js/pages-data.js` — bilingual information pages
- `sw.js` — optional offline shell cache; user data and uploaded content are not cached
- `vendor/` — locally bundled dependencies

## Local data and privacy

Card contents and image processing are handled in the browser. Saved designs and their image data are stored in IndexedDB on the current device. Language and theme preferences are stored in LocalStorage. Clearing browser site data can remove saved designs.

## Current scope

The current release creates one card at a time. Bulk generation from CSV and Excel is intentionally deferred.

## Deployment

Upload the contents of this directory to the Cloudflare Pages project configured for `cardstudio.aroundbyte.com`. No build command is required and the output directory is the project root. After deployment, verify the custom domain, HTTPS, page routes, downloads and service-worker update behavior.

## Tests

The `tests/` directory contains the original Playwright development scripts. Some scripts reference the original development sandbox paths and test fixtures; adjust those paths before running them in a different environment. Do not treat a test as passed unless it has actually been executed.

## Student ID collection & flexible editor (v2)

**Navigation.** Categories are now grouped (`GROUPS` in `js/templates/core.js`): School Cards (Kindergarten/Preschool, Primary, Secondary, General Student), College/University/Institutions, Employee & Staff. A new category is one `defCat()` call plus `add()` templates — navigation, gallery sections, jump chips and sample data follow automatically. Previews paint lazily.

**Templates.** 24 new student designs (`stages-school.js`, `stages-uni.js`), six per stage, each its own composition. Authored for CR80; other sizes are scaled evenly (never stretched). Every template exposes a front code area (`CA`) so QR/Code 128 are placed by the template itself and cannot overlap content. The 15 original templates render pixel-identically to before.

**Editor.** Per-field show/hide, label, colour, size, font and alignment; custom colours and typeface; photo/logo frame size and position; optional details (printed on the back, personal-data fields flagged); card size (CR80, 90×60, 100×70, custom 30–200 mm).

**Codes.** QR (UTF-8, so Arabic works) and Code 128 are generated locally, black on white with proper quiet zones and integer-pixel modules. Single-sided cards always place enabled codes on the front; double-sided cards choose the side. The editor measures the real module size at 300 DPI and warns when a code would be too small to scan; invalid barcode values block export. A printed code only encodes text — it does not verify identity, grant access or update points.

**Export.** PDF (exact mm page size), PNG (300 DPI header), JPG (300 DPI JFIF), A4 sheets with margin, gap, cards-per-page and crop marks. PDF pages embed 300 DPI raster images.

**Tests.** `tests/e2e-codes-export.py`, `tests/e2e-editor-features.py`, `tests/scan-all-templates.py` (decode exported QR/barcodes with zxing-cpp across every template).


## v3 — 8 templates per category & element-level editor

**Templates.** Every category now has exactly 8 designs (preschool, primary, secondary, general student, university, institutional, employee). The 17 new ones live in `js/templates/more.js`, use the same `add()` registration and DSL as the others, and each has its own composition and typography. All 39 earlier templates are untouched: at 300 DPI they render pixel-identically to before (`tests/baseline-hash.py`).

**Element editor.** Click any element on the card to select it; drag to move, use the handles to resize, press Delete to remove it, arrow keys to nudge (Shift = bigger steps), Ctrl+Z / Ctrl+Shift+Z to undo / redo, Ctrl+D to duplicate, Esc to deselect. Double-click text to edit it. Snapping guides can be turned off (checkbox, or hold Alt). Lock an element to stop accidental selection; the Layers list selects, deletes and restores anything, including elements that are hard to click.

The inspector adapts to what is selected: text (content, font, size, weight, colour, alignment, letter spacing, line height, max lines, upper-case), shapes and lines (fill, border, radius, opacity), icons, photo / image frames (shape, fit, border), and QR / barcode (value, colours, size). Users can add text, rectangles, circles, lines, triangles, stars, diamonds, 15 icons, extra images, a photo frame, a QR code and a barcode.

When a photo, logo or image is deleted, neighbouring text moves into the freed space (centred stacked layouts also close upward); Undo reverses it. Edits are stored per orientation.

**How it works (architecture).** Templates are not modified. A design gains two optional fields, saved with it:
- `design.ov` — per-element overrides keyed by a stable id (`<side><orientation><index>`, e.g. `fl7`): delete, move, scale, colours, text style …
- `design.added` — user-added elements in the same DSL format as templates.

`js/elements.js` applies them (pure functions), `js/render.js` draws the result and reports hit boxes, and `js/canvas-edit.js` provides selection, dragging, history, inspector and layers. Export uses the same `draw()` with the same state, so exported files match the preview.

**QR / barcode.** Module size is snapped to whole pixels of the 300-DPI print grid (not the preview canvas), so the preview shows the same physical size as the export. Custom colours are allowed; contrast below 3:1 blocks export, and light-on-dark shows a warning.

**Limits.** Elements are not rotatable; fonts are the three bundled families; reflow on delete is heuristic (move things manually, or Undo, if it is not what you want); the extra-image and added-element data is stored in the browser with the design.

### Tests (v3)
`tests/baseline-hash.py` (pixel hashes of all templates), `tests/validate-new-templates.py` (required fields, code areas, QR decoding), `tests/e2e-all-templates-edit.py` (delete/restore/drag/resize across every template, LTR and RTL), `tests/e2e-element-editing.py`, `tests/e2e-images-edit.py`, `tests/e2e-export-codes-edit.py`, `tests/render-sheets.py` (visual contact sheets). They need `pip install playwright pillow numpy opencv-contrib-python-headless` and `playwright install chromium`.
