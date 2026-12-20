# Nik-San Enterprises — Website (React + Vite)

## Run locally
    npm install
    npm run dev        # http://localhost:5173

## Build for hosting
    npm run build      # outputs static site to /dist

Upload `dist/` to any static host. SPA routing fallbacks are included for
Netlify (`public/_redirects`) and Vercel (`vercel.json`). For Apache/cPanel,
add an `.htaccess` that rewrites all routes to `index.html`.

## Editing content
All company details, categories, products, specs, certificates and client logos
live in `src/data/site.js`. Images are in `public/img/`.
To give a category a real photo, add the image to `public/img/products/` and set
`img: "/img/products/your-file.png"` on that product (replacing `icon`).

## Structure
- src/components/Layout.jsx — header, mobile menu, footer, page transition curtain
- src/components/ProductDrawer.jsx — product specification side panel
- src/components/ui.jsx — shared UI (links with transitions, reveal, counters, cards)
- src/pages/Home.jsx, src/pages/Pages.jsx — page content
- src/styles.css — design system & animations
