# Bai Tong Thai — Redmond Digital Menu (PWA)

A mobile-first, installable Progressive Web App (PWA) digital restaurant menu for **Bai Tong Thai — Redmond**, built from the live menu at `https://qrco.de/bbWCSB` and styled after the mobile category-card reference layout.

## Features
- **11 Complete Categories · 120+ Authentic Menu Items**: Appetizers, Soups, Salads, Curries, Entrees, Whole Fish, Noodles, Rice & Side Orders, Weekday Lunch & $18.95 Lunch Combo, Happy Hour & $14.95 Combos, and Artisan Hot Teas & Cold Beverages.
- **Bilingual English / ไทย Switcher**: Instant language switching with Thai dish names, category titles, and UI labels.
- **Offline-First PWA**: Includes `manifest.webmanifest`, maskable & Apple Touch icons derived from `baitong_favicon_transparent_512.png`, and `sw.js` Service Worker precaching the entire menu and all 11 category banner images.
- **Smart Search & Dietary Filters**: Filter by `GF` (Gluten-Free), `VEG` (Vegetarian), `Spicy`, or `Featured` (`BEST SELLER`, `NEW ITEM`, `ALL TIME FAVORITE`), or search globally by dish name or ingredient.
- **Dish Customizer & Table Picks**: Choose size `(S)/(L)`, protein (`Chicken / Pork / Tofu`, `Beef +$4`, `Prawns +$5.50`, `Seafood +$7.50`), add-ons (over-easy egg, brown rice), and spiciness (`0–5 ★`). Includes a high-contrast **"Show to Server Mode"** for table ordering.

## Project Structure
```
baitong-redmond-menu/
├── index.html              # Semantic PWA shell
├── manifest.webmanifest    # Installable PWA manifest & shortcuts
├── sw.js                   # Offline-first Service Worker
├── css/styles.css          # Warm parchment & Bai Tong emerald Vanilla CSS
├── js/
│   ├── menu-data.js        # Structured bilingual menu data (edit prices/items here)
│   └── app.js              # Interactive navigation, search, filters, table picks & PWA install
└── assets/
    ├── icons/              # Favicon, trimmed Bai Tong logo, 192/512/maskable/Apple icons
    └── images/             # 11 optimized category banner photos
```

## Updating Menu Items & Prices
All categories, items, prices, dietary badges, lunch/happy hour hours, and policies are centralized in [`js/menu-data.js`](js/menu-data.js). After updating data or images, increment `CACHE_NAME` in [`sw.js`](sw.js) (e.g. `baitong-redmond-menu-v2`) so installed PWAs refresh their offline cache automatically.

## Deploying & Linking to QR Code
This is a zero-build static PWA—deploy the `baitong-redmond-menu/` folder directly to **Cloudflare Pages**, **Netlify**, **Vercel**, or **GitHub Pages** (HTTPS is required for Service Worker & PWA installation), then point your table QR code to the deployed HTTPS URL.
