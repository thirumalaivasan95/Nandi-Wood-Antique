# Nandi Wood Antique – நந்தி வுட் ஆண்டிக்

Madurai temple-style storefront for hand-carved teak furniture, doors, pillars, pooja mandapams and sacred art.
Built with React + Vite + TypeScript + Framer Motion. 8 languages, WhatsApp/email ordering, no backend needed.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

Useful URL flags: `?lang=ta` (open in a language: en, ta, hi, ml, te, kn, fr, de) · `?noloader` (skip intro animation).

## How to update the site (no coding needed)

All content lives in `src/data/` and `src/i18n/locales/`. Edit, save – the site updates.

### 1. Business details – `src/data/site.json`
WhatsApp number (country code, no `+`), phone, email, address, hours, map link, social links,
`dealEndsAt` (festive offer countdown), home-page stats and testimonials.

### 2. Add / edit a product – `src/data/products.json`
Copy an existing block and change it:

| Field | Meaning |
|---|---|
| `slug` | Unique URL name, e.g. `ganesha-wall-panel` |
| `category` / `sub` | Must match a `slug` in `categories.json` |
| `motif` | Placeholder art when there is no photo: door, pillar, window, mandapam, lotus, sofa, chair, bed, cabinet, mirror, petti, dining, panel, bell, elephant, nandi, lamp, peacock, swing |
| `name` / `description` | `{ "en": "...", "ta": "...", "hi": "..." }` – any missing language falls back to English |
| `price` / `mrp` | Selling price; `mrp` (optional) shows the strike-through & % off |
| `tags` | Any of `new`, `best`, `deal`, `limited` – controls home-page rows & badges |
| `images` | e.g. `["/images/products/ganesha-1.jpg", "/images/products/ganesha-2.jpg"]` |

**Photos:** put files in `public/images/products/` and list them in `images`. Square-ish (1:1.05) JPG/WebP,
~1200px wide, works best. Products without photos automatically show the carved-relief artwork.

### 3. Categories & menu – `src/data/categories.json`
Each category has a name in all 8 languages and a list of sub-categories. The top menu, mega-menu,
filters and footer are generated from this file.

### 4. Text & translations – `src/i18n/locales/*.json`
One file per language with identical keys. To add a new language: copy `en.json`, translate it,
then register it in `LANGUAGES` and `DICTS` in `src/i18n/index.tsx`.

### 5. Colours & fonts – `src/styles/global.css`
All theme colours are CSS variables at the top of the file (`--teak-*`, `--gold-*`, `--kumkum`).

## Deploy
- **Vercel / Netlify:** import the repo, build command `npm run build`, output `dist`.
  SPA routing is preconfigured (`vercel.json`, `public/_redirects`).
