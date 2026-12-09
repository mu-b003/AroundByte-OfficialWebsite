# Tool illustrations

Flat gold line art for the 29 tools of AroundByte Documents Studio. These files
are exactly what `<ToolArt slug="…" />` (see `src/components/ToolArt.tsx`) loads
on the home page, in the tools index, in search results and on each tool page.

## Filenames

One pair of files per tool, named after the tool's `slug` in
`src/data/tools.ts`:

```
public/images/tools/<slug>.webp   <- first choice, loaded by the app
public/images/tools/<slug>.png    <- fallback if WebP fails to load
```

The app tries `/images/tools/<slug>.webp` first and falls back to
`/images/tools/<slug>.png`. If both are missing it draws its built-in vector
icon instead, so a missing file never breaks a page.

The 29 slugs:

| Category | Slugs |
| --- | --- |
| Organize | `merge-pdf`, `split-pdf`, `organize-pdf`, `rotate-pdf`, `crop-pdf`, `page-numbers` |
| Optimize | `compress-pdf`, `repair-pdf`, `protect-pdf`, `unlock-pdf`, `pdf-to-pdfa` |
| Convert from PDF | `pdf-to-word`, `pdf-to-pptx`, `pdf-to-excel`, `pdf-to-jpg`, `ocr-pdf`, `translate-pdf` |
| Convert to PDF | `jpg-to-pdf`, `word-to-pdf`, `ppt-to-pdf`, `excel-to-pdf`, `html-to-pdf` |
| Advanced | `edit-pdf`, `sign-pdf`, `redact-pdf`, `scan-to-pdf`, `compare-pdf`, `pdf-forms`, `watermark-pdf` |

`manifest.json` records the SHA-256 and byte size of every generated file. The
generator uses it to detect files that were replaced by hand (see below). You
normally never need to edit it.

## Dimensions and format

- **512 × 512 px**, square, 1:1 aspect ratio (shown at ~40–120 CSS px, so it
  stays crisp on 2× and 3× displays).
- **48 px transparent margin** on every side (content occupies the central
  416 × 416 px), plus a consistent thin gold framing ring at that radius, which
  keeps all 29 illustrations visually aligned in a grid.
- **Transparent background** — no filled card, no black box: the image sits on
  the app's dark surface (#0B0B0C) or card (#161619) without seams.
- **WebP** (lossy, quality 92, with alpha) is the primary file; **PNG**
  (RGBA, 8-bit) is the fallback.

## No text

Illustrations must not contain any text, letters, digits or language-specific
symbols. The UI is bilingual (English LTR and Arabic RTL) and the same image is
used in both, so any baked-in wording would be untranslated and could be
reversed or clipped in Arabic. Abstract tinted bars stand in for body text, and
OCR is shown with abstract glyph blocks rather than real characters. Keep this
rule when replacing or extending the artwork.

## Style

Keep this consistent with the existing set:

- Gold `#FFC400` as the primary stroke/fill, darker gold `#FFB300` for
  secondary accents, white / brand-grey `#F5F5F2` for small highlights.
- A uniform stroke weight (12 px at 512 px for outlines, 8 px for interior
  detail), round caps and joins.
- Flat, vector look: no gradients on the artwork itself (only the very soft
  radial glow behind the motif), no shadows, no photographic content.
- A page/document motif plus one clear iconographic element for the action
  (merge = two pages joined with converging arrows, split = one page splitting
  into halves, compress = page squeezed by brackets, protect = closed padlock
  over a page, compare = two pages with a “versus” split, and so on).

## Replacing an illustration

Drop a replacement image with the **same filename** (for example
`merge-pdf.webp`) into this folder. That is all the app needs: it picks the file
up on the next request, and you do not have to touch any code or i18n strings.

- Match the requirements above (512 × 512, transparent background, no text,
  gold line art with a 48 px margin) so the grid stays consistent.
- Replace the WebP. If you only replace `.png`, browsers that support WebP will
  keep serving the old `.webp`. To be safe, replace both, or delete the stale
  `.webp` so the app falls back to your `.png`.
- After a manual replacement, `node scripts/generate-tool-images.mjs` will
  **not** overwrite the file: it compares the file on disk against the hash in
  `manifest.json` and reports it as `kept`. Pass `--force` to regenerate the
  scripted artwork anyway (this discards your replacement).
- Removing `manifest.json` makes the next run regenerate everything.

## Regenerating the artwork

The committed sources are:

- `scripts/generate-tool-images.mjs` — builds one SVG per tool, rasterises it
  with `@napi-rs/canvas`, and writes both `.webp` and `.png`.
- `scripts/generate-og-image.mjs` — the social preview card in
  `public/images/og/`.

```bash
node scripts/generate-tool-images.mjs              # write .webp + .png (use this)
node scripts/generate-tool-images.mjs --force      # overwrite hand-made replacements
node scripts/generate-tool-images.mjs --webp-only  # WebP only; leaves existing PNGs alone
```

`--webp-only` is intended for a tree that intentionally ships WebP only (for
example after deleting the PNG fallbacks); on a fresh checkout it would leave
the app's `.png` fallback missing.

The script is idempotent: running it twice produces byte-identical files, and
files whose content has not changed are not rewritten. Edit the `ART` map in the
script to change a motif, then re-run it. Note `vite build` copies everything in
`public/` verbatim, so the generator deliberately writes only `.webp`, `.png` and
`manifest.json` here — no intermediate `.svg` files end up in the build.
