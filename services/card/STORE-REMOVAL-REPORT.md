# Store Removal Report

## Scope
Removed the standalone Recommended Products / Store (Zazzle affiliate catalogue) from AroundByte Card Studio.

## Removed
- Store page, catalogue data, catalogue renderer, and store-only stylesheet.
- Store navigation and footer links from the main app, category pages, and information pages.
- Store-only Cloudinary/product catalogue import helpers, catalogue workflow documents, and catalogue regression test.
- Store URL from the sitemap and store assets from the service-worker precache list.

## Preserved
- `js/store.js` and all imports that use it. This is the IndexedDB persistence layer for users' own card designs, not the product shop.
- Card templates, category pages, editor, image uploads, QR/barcode controls, save/load/delete designs, PNG/PDF/A4 export, printing, Arabic/English support, themes, privacy/legal pages, and vendor libraries.
- Existing project branding, layout, and non-store assets.

## Safety checks
- Verified that no active HTML, JavaScript, CSS, sitemap, or service-worker references remain to the removed storefront files or route.
- Updated the service-worker cache version so previously cached storefront assets are no longer part of the current offline shell.
- JavaScript syntax and project integrity checks are recorded in the delivery summary.
