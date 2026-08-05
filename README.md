# Lata Enterprise — Brand Site

Public marketing site for **Lata Enterprise**, an ISO 9001:2015 certified textile dye & chemical auxiliaries house in Bhestan, Surat.

Greenfield Vite + React app. The internal admin dashboard in `../frontend` is untouched.

## Stack

- Vite 8 · React 19 · TypeScript
- Tailwind CSS v4 (`@theme` tokens in `src/styles/theme.css`)
- react-router-dom v7 · framer-motion · Lenis
- Photographic studio stills, encoded to AVIF/WebP/JPG via sharp — no WebGL, no video

## Scripts

```bash
pnpm install
pnpm dev                 # http://localhost:5180
pnpm build
pnpm preview
pnpm extract:products    # rebuild catalogue from MCS/*.dbf
pnpm process:stills      # re-encode source stills into public/renders/*
pnpm generate:seo        # rebuild sitemap, llms files and web manifest
```

## Imagery

`public/renders/` holds AVIF/WebP/JPG derivatives of twelve studio stills — the
hero carboy, one drum per product family in that family's pigment, three macro
beats for the scroll story, a warehouse wide shot, lab glassware and a social
card. `scripts/process-stills.mjs` re-encodes them from full-resolution sources
kept outside the repo; pass the source folder as its first argument.

Motion is CSS/JS only. `KenBurns` and `DriftingBackdrop` in
`src/components/motion/AnimatedStill.tsx` give the stills a slow drift so a
photograph reads as alive without shipping video. Everything is gated on
`prefers-reduced-motion`, which also collapses the pinned scroll story into an
ordinary article — as does any viewport narrower than `lg`, since a pinned
two-column scene does not fit one.

## Routes

| Path | Page |
|------|------|
| `/` | Home — hero, families, chemistry story, stats, group |
| `/products` | Filterable catalogue |
| `/products/:slug` | Grade detail + mono specs |
| `/about` | Heritage timeline + three houses |
| `/quality` | ISO 9001:2015 process |
| `/contact` | Enquiry form + map |

## Data

Product names are extracted from the legacy MCS stock masters (`QLYLTE25.dbf`, `QLYPAR25.dbf`). Editorial blurbs and commodity CAS/specs live in `src/data/catalogue.ts`. Company facts in `src/data/company.ts` come from invoice letterheads.

## Search and AI discovery

`pnpm build` regenerates a sitemap containing every canonical page and all
product slugs, plus `robots.txt`, `llms.txt`, `llms-full.txt` and the web app
manifest. After Vite compiles, the same generator writes route-specific static
HTML shells into `dist/`. Those shells provide canonical metadata, Open Graph,
Twitter cards, JSON-LD, breadcrumbs and useful noscript content before React
hydrates, including for every product detail route.
