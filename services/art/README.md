# AroundByte Art Studio — Full Project

This is the complete static website. The site root is this folder: `index.html` is at the top level.

## Run on Windows

1. Extract the ZIP.
2. Open the extracted `AroundByte-Art-Studio-Full` folder.
3. Double-click `start.bat` (or run `npx serve . -l 3000` in PowerShell from this folder).
4. Open http://localhost:3000

Do not start the server from a parent folder. Start it from the folder containing `index.html`.

## Pages

- Home: `index.html`
- Artwork collections: `artwork.html`
- Frames editor: `frames.html`
- Shop: `shop.html`
- About, Privacy, Terms, Disclaimer, Contact

The site uses HTML, CSS and browser JavaScript. No build step is required.

## Add artwork



## Shop

Edit `assets/js/products.js` and add products with real product details and HTTPS seller links. Unconfigured product links remain disabled.

## Advanced artwork editor

The Artwork page now includes an SVG-native editing workspace. Select a design and use the Layers panel to select, move, resize, rotate, hide, lock, duplicate, delete, reorder, and group top-level SVG elements. Add text, rectangles, and image files from the Layers panel. The Properties panel supports canvas-space position, size, rotation, opacity, and text content.

Canvas dimensions support px, cm, mm, and inches (print-size conversion uses 300 px/in), including 20×30, 30×40, 40×60, 50×70, and 60×90 cm presets. Fit, Fill, Stretch, and Smart Arrange modes are available. Save stores the editable scene in this browser's local storage; reopening the same artwork restores its saved scene automatically. Restore original removes that local saved edit and reloads the source artwork.

Exports include SVG, PNG, JPG, and a print workflow that opens the browser print dialog for Save as PDF. PDF page sizing uses the selected print DPI (300 by default), margin, and bleed allowance. The PDF action requires pop-ups and the user must choose Save as PDF in the print dialog.

Important: saved edits are local to the browser and device; they are not synced to an account or server. The artwork catalog contains vector-only SVG files, but image layers can be added from the editor and cropped after insertion.
