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
- Ready-made designs: `designs.html`
- Artwork collections: `artwork.html`
- Frames editor: `frames.html`
- Shop: `shop.html`
- About, Privacy, Terms, Disclaimer, Contact

The site uses HTML, CSS and browser JavaScript. No build step is required.

## Add artwork

Put image files into the relevant `images/MyArt1` through `images/MyArt5` folders and list the exact filenames in `assets/js/image-manifest.js`. Add ready-made designs in the `readyMadeDesigns` array in that same file.

## Shop

Edit `assets/js/products.js` and add products with real product details and HTTPS seller links. Unconfigured product links remain disabled.
