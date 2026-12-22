# Orla & Ivy

A fictional fine-jewellery studio, built as a storefront demonstration: a 59-piece catalogue, working cart, wishlist, checkout flow and a staff dashboard, in English and Arabic, with real product photography.

**Live:** https://orla-ivy.vercel.app
**Dashboard:** https://orla-ivy.vercel.app/admin (not linked anywhere on the site; passcode below)

![Home](screenshots/desktop-home.png)

## What is in it

- **59 pieces** across eight categories: rings (11), necklaces (9), earrings (9), bracelets (8), chains (5), pearls (8), bridal (6), hair (3). Every piece has a name, materials, sizes or lengths where they matter, a description, stock and a price from $28 to $495.
- **Real product photography.** Every image is a real photograph from Pexels (free licence), downloaded, cropped to 4:5, compressed and stored in the repo. Source, photographer and licence for every file are recorded in [CREDITS.md](CREDITS.md). Photos match the piece they sit on: a pearl ring photo on the pearl ring card, a signet photo on the signet card. Product copy was written from the photo, not the other way round.
- **Filters built for the bigger catalogue:** category chips, metal (yellow gold, white gold, rose gold, gold vermeil), material (solid gold, freshwater pearl, natural stone, diamond), price bands (under $60, $60 to $120, $120 to $250, $250 and up), a "new in" toggle, search, and sort by featured, price or newest. Every filter combines, lives in the URL, and shows as a removable pill with a clear-all.
- **Four collections** (The Pearl Edit, Bridal, Everyday Gold, Statement) with their own tiles on the home page and their own shop view, plus a **New in** rail on the home page and a New in filter in the shop.
- **Categories strip** on the home page with a live count per category.
- Product pages with a two-image gallery (full shot and a 45% detail crop of the same photo), options, quantity, accordion details and related pieces.
- Cart drawer, cart page with quantity editing and discount codes, wishlist, account, order history.
- Demo checkout: name, address and a "card on delivery" step. No payment is taken and no card details are collected; orders are stored in the browser.
- Staff dashboard at `/admin`: orders with status, product add/edit/delete (with a trash bin), storefront banner, discount codes, low-stock count.
- English default, full Arabic version with RTL and El Messiri. Light and dark theme, both remembered.
- Installable PWA: manifest, service worker, offline shell.

| Shop with filters | Product page |
| --- | --- |
| ![Shop](screenshots/desktop-shop.png) | ![Product](screenshots/desktop-product.png) |

| Mobile | Dashboard |
| --- | --- |
| ![Mobile](screenshots/mobile-home.png) | ![Admin](screenshots/admin-studio.png) |

## Stack

Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies. State lives in `localStorage`, so the whole thing deploys as static files.

```
index.html            storefront shell
data.js               catalogue (59 products), categories, metals, materials, collections, copy
lib.js                state, cart, wishlist, orders, router, i18n, theme
ui.js                 shared English/Arabic UI strings
views.js              nav, footer, product cards, drawer, search
commerce.js           shop with filters, product, cart, checkout, wishlist, account
app.js                home page composition and routes
styles.css            the design system
admin/                dashboard (index.html, admin.js, admin.css)
sw.js                 service worker
manifest.webmanifest  PWA manifest
assets/img/           product, category and editorial photography
CREDITS.md            photographer, source link and licence for every image
```

## Run locally

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Dashboard

Typing `/admin` on the site opens a passcode gate. The demo passcode is `studio-ivy`.

It is a demonstration gate: the dashboard runs entirely in the browser, so there is no server to enforce it. A real deployment would put the dashboard behind an authenticated API.

## Photography

All images are real photos from [Pexels](https://www.pexels.com), used under the Pexels licence (free for commercial use, attribution not required, no selling unaltered copies). Nothing is scraped from a brand site, and nothing is generated or drawn in code.

Each photo is fetched at 1400px, cropped to 4:5, resized to 900x1125 and re-encoded at quality 80, which keeps the whole catalogue under 8 MB. The `-b` variant of each product photo is a 45% detail crop of the same file. Per-file credits: [CREDITS.md](CREDITS.md).

## Notes

- The brand, the products and the copy are fictional. Nothing here is a real shop.
- Discount codes: `IVY10` (10% off), `STUDIO20` (20% off over $180).
- Prices are in USD and are demonstration values.
