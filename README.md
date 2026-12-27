# Shylendrah Beauty Studio — Interactive Website Preview

A 100% frontend-only, luxury-minimalist interactive website preview prototype for **Shylendrah Beauty Studio** (`@shylendrahbeautystudio`). Built with **React**, **Vite**, **Tailwind CSS v4**, **Lucide React**, and **Framer Motion** — zero backend, database, auth, payment gateway, or live API calls.

## Highlights

- **Luxury-Minimalist Design System:** Warm Linen White (`#FAF9F6`), Soft Alabaster (`#F3EEEA`), Deep Espresso Charcoal (`#1C1917`), Sheer Blush Rose (`#E6C9C4`), Champagne Gold (`#C6A57B`), and sparing Glossy Cherry Red (`#9E1B24`) accents with locally bundled *Cormorant Garamond* and *Plus Jakarta Sans* typography.
- **Signature 3-Column Instagram Checkerboard Lookbook:** 15-tile responsive checkerboard alternating 8 sunlit manicure photos (`nail-1.jpg`–`nail-8.jpg`) with 7 white minimalist italic serif affirmation tiles, client-side filter pills (`All`, `Polygel & Sheer`, `French`, `Bold Classics`, `Nail Art`), and a click-to-inspect Lightbox Modal wired directly into the booking drawer.
- **Exact ZAR Service Menu:** Curated price list (`R 400.00` Plain Polygel Tips and four `R 450.00` French / Signature Polygel / Nail Art sets) with thumbnail previews and one-tap pre-selected booking.
- **3-Step Mock Booking Drawer:** Choose Service → Pick Date & Sample Time → Client Details → instant preview confirmation summary with `"Preview Mode — No real booking was sent."`.
- **Client-Side Studio Concierge Chatbot:** Fixed bottom-right launcher with dismissible nudge bubble, realistic `650ms–900ms` typing dots, 4 quick-reply flows (inline mini price card, vibe set recommender, clickable sample slots with simulated hold confirmation, prep & studio info), and free-text keyword matching.

## Local Development

```bash
npm install
npm run dev
```

## Production & Single-File Offline Builds

```bash
# Standard static site build (dist/)
npm run build
npm run preview

# Self-contained offline single-file HTML preview (dist-singlefile/index.html)
npm run build:singlefile
```

## Deploy to Cloudflare Workers

Configured via `wrangler.json` using Cloudflare Workers Static Assets (`./dist` with SPA fallback):

- **GitHub Auto-Deploy (Cloudflare Dashboard):** Workers & Pages → Create → Workers → Import a repository → `maxlloyd911/shylendrah-beauty-studio` → Build command `npm run build`, Deploy command `npx wrangler deploy`.
- **CLI Deploy:** `npm install && npx wrangler login && npm run deploy`

## 30-Second Photo Swap & Rebrand Guide

All brand copy, handles, quotes, exact ZAR services/prices, booking slots, and chatbot scripts live inside [`src/data/studioData.js`](src/data/studioData.js) under `STUDIO_DATA`:

1. **Swap photography:** Replace `public/images/nail-1.jpg` through `nail-8.jpg`, `hero-linen.jpg`, `studio-sanctuary.jpg`, and `story-1.jpg`–`story-4.jpg` using the same filenames.
2. **Rebrand to another studio** (e.g., **Rina Luxe Lounge** — *"You Look Good, You Feel Good. You Do Good."*): Update the `brand`, `previewBanner`, `hero`, `experience`, `footer`, and `chatbot` fields in `src/data/studioData.js` (a quick-swap example is included at the top of the file).
