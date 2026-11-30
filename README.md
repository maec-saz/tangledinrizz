# Tangled in Rizz website

Handmade crochet forever flowers, keepsakes and custom orders. A static site (no build step), served by GitHub Pages.

- `index.html` – home: hero, category bubbles, our story and Instagram
- `shop.html` – all products with category filters, plus the FAQ (`shop.html?cat=Bouquets` opens a category)
- `custom.html` – how custom orders work, the bouquet builder and the custom request form (`custom.html?tab=req` opens the form)
- `research.html` – brand book: logo, colours, type, motifs, voice and competitor research (uses `assets/site.css`, so it always shows the live colours and type)
- `assets/site.css` – shared styles for all three pages
- `assets/site.js` – shared script: product data, bag, WhatsApp hand-off, builder, form, motion
- `assets/brand/` – logo (`logo.png` master, `logo.webp` used on the site), favicon and home-screen icon
- `assets/img/` – product images (replace with real photos, same file names)

Edit the WhatsApp number, prices and products in the `CONFIG` and data lists at the top of `assets/site.js`. The bag is saved in the visitor's browser, so it carries across pages.

When you change `assets/site.css` or `assets/site.js`, bump the `?v=` number where the pages link to them (all four HTML files), so visitors' phones fetch the new files instead of an old saved copy.
