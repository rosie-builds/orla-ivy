# Orla & Ivy

A fictional fine-jewellery studio, built as a storefront demonstration: a full product catalogue, working cart, wishlist, checkout flow and a staff dashboard, in English and Arabic.

**Live:** https://orla-ivy.vercel.app
**Dashboard:** https://orla-ivy.vercel.app/admin (not linked anywhere on the site; passcode in the section below)

![Home](screenshots/desktop-home.png)

## What is in it

- 14 products across rings, earrings, necklaces, bracelets and hair, each with options (size, length, finish, colour) and stock.
- Shop with category chips, search, sort and price filters.
- Product pages with a gallery, options, quantity, accordion details and related pieces.
- Cart drawer, cart page with quantity editing and discount codes, wishlist, account, order history.
- Demo checkout: name, address and a "card on delivery" step. No payment is taken and no card details are collected; orders are stored in the browser.
- Staff dashboard at `/admin`: orders with status, product add/edit/delete (with a trash bin), storefront banner, discount codes, low-stock count.
- English default, full Arabic version with RTL and El Messiri. Light and dark theme, both remembered.
- Installable PWA: manifest, service worker, offline shell.

## Stack

Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies. State lives in `localStorage`, so the whole thing deploys as static files.

```
index.html            storefront shell
data.js               catalogue, copy, categories, journal, coupons
lib.js                state, cart, wishlist, orders, router, i18n, theme
ui.js                 shared English/Arabic UI strings
views.js              nav, footer, product cards, drawer, search
commerce.js           shop, product, cart, checkout, wishlist, account
app.js                home page composition and routes
styles.css            the design system
admin/                dashboard (index.html, admin.js, admin.css)
sw.js                 service worker
manifest.webmanifest  PWA manifest
assets/img/           generated photography
```

## Run locally

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Dashboard

Typing `/admin` on the site opens a passcode gate. The demo passcode is `studio-ivy`.

It is a demonstration gate: the dashboard runs entirely in the browser, so there is no server to enforce it. A real deployment would put the dashboard behind an authenticated API.

## Notes

- The brand, the products and the copy are fictional. Nothing here is a real shop.
- All photography is generated for this project, not stock.
- Discount codes: `IVY10` (10% off), `STUDIO20` (20% off over $180).
