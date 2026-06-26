# Flagman

Marketing + catalogue site for Flagman branded displays, built with **React + Vite**.
Single-page app with internal routing: Home, Shop, Category, Product, Monthly Combos,
Design Preview Studio, Cart, About, Contact, Artwork Guidelines and Blog.

## Run it locally

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install      # install dependencies (first time only)
npm run dev      # start the dev server at http://localhost:5173
```

Open the URL it prints. Edits to files in `src/` hot-reload instantly.

## Build for production

```bash
npm run build    # outputs a static site to dist/
npm run preview  # serve the built dist/ locally to check it
```

## Deploy to Netlify

The repo includes `netlify.toml`, so deployment is zero-config.

**Option A: connect the Git repo (recommended)**
1. Push this folder to a GitHub/GitLab repo.
2. In Netlify: *Add new site → Import an existing project* and pick the repo.
3. Netlify reads `netlify.toml` automatically:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy. Every push redeploys.

**Option B: drag-and-drop**
1. Run `npm run build` locally.
2. Drag the generated `dist/` folder onto https://app.netlify.com/drop.

## Project structure

```
flagman-site/
├─ index.html              # HTML shell + Google Fonts
├─ netlify.toml            # Netlify build + SPA redirect
├─ vite.config.js
├─ public/
│  └─ assets/              # product photography (edit/replace here)
└─ src/
   ├─ main.jsx             # app entry, mounts <App/>
   ├─ App.jsx              # routing + global state (cart, search, tweaks)
   ├─ styles.css           # all styles + design tokens (CSS variables)
   ├─ data.jsx             # ← catalogue: products, categories, combos, copy
   ├─ icons.jsx            # inline SVG icon set
   ├─ atoms.jsx            # ProductCard + image components
   ├─ chrome.jsx           # header, mega-menu, footer, search
   ├─ home.jsx             # homepage sections
   ├─ shop.jsx             # shop listing + filters
   ├─ category.jsx         # category landing template
   ├─ product.jsx          # product detail page
   ├─ combos.jsx           # monthly combos + comparison table
   ├─ studio.jsx           # Design Preview Studio (logo-on-product canvas)
   ├─ cart.jsx             # cart + order summary
   ├─ about.jsx            # about / contact / artwork / blog
   └─ tweaks/TweaksPanel.jsx
```

## Common edits

- **Products, prices, categories, combos, FAQs, testimonials** → `src/data.jsx`.
  Each product has `{ id, name, cat, price, rating, reviews, ribbon, img }`.
- **Product images** → drop files into `public/assets/` and point a product's
  `img` at `assets/your-file.png`.
- **Colours, fonts, spacing** → CSS variables at the top of `src/styles.css`
  (`:root { --fg-black, --bg-warm, --font-display, … }`).
- **Contact details / WhatsApp number** → search for `27722109022`,
  `sales@flagman.co.za` and `010 500 7333` across `src/`.

## Notes

- Routing is in-app state (no page reloads). The Netlify redirect in
  `netlify.toml` makes sure a refresh on any URL still serves the app.
- The Tweaks panel (`src/tweaks/`) is an authoring helper for previewing
  font/layout options and stays hidden on the live site. The site renders with
  the defaults set in `App.jsx` (`TWEAK_DEFAULTS`).
- This is a front-end prototype: cart, checkout, quote and WhatsApp actions show
  confirmation toasts but are not yet wired to a backend or payment gateway.
