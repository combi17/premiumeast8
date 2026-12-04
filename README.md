# Premium East8

International luxury real estate and market intelligence platform serving **buyers, investors, and corporate office tenants** across **Romania**, **UAE (Dubai)**, and **Spain**.

## Architecture & Pages

Built with Next.js App Router using a gallery-white editorial design system (`DESIGN.md`) and a country-first browsing structure inspired by Engel & Völkers:

- **`/` — Country Gateway**: Short, uncluttered white entry page prompting visitors to select **Romania**, **UAE (Dubai)**, or **Spain**, paired with a curated **Insights** spread.
- **`/destinations/[country]` — Country Desks** (`/destinations/romania`, `/destinations/uae`, `/destinations/spain`): Tabbed regional search (`Buy | Rent | Office Space`), quick-action pathways, market fundamentals, clickable enclave drill-downs with listing counts, featured properties, regional insights, and local desk details.
- **`/properties` — Portfolio Catalog**: Sticky horizontal filter bar, slide-over **Filters** drawer (price, area, rooms, bathrooms, amenities), enclave drill-down links, sorting, Grid/List toggle, and client-side saved favorites.
- **`/properties/[slug]` — Property Detail**: `1+2` asymmetric photo bento grid with full-screen keyboard-accessible lightbox, key specifications, amenities checklist, sticky regional advisor card with inline viewing request form (in-person or live virtual video tour), and similar country listings.
- **`/news` & `/news/[slug]` — Insights**: Category-filtered editorial hub (`All`, `Romania`, `Dubai & UAE`, `Spain`, `Investment Guides`) with an asymmetric 7/5 feature spread and clean long-form article reader.
- **`/about` & `/contact`**: Buyer/tenant-only advisory overview, regional office directory (Bucharest, DIFC Dubai, Marbella & Madrid), and interactive private consultation intake form.
- **`/admin` — Demo Content Dashboard** *(direct URL only, `noindex`)*: Unlinked admin workspace supporting demo add/edit/delete for properties and Insights articles via browser JSON persistence (`localStorage`), live preview routes (`/properties/preview`, `/news/preview`), one-click reset to defaults, and a **Statistics** tab with live market totals plus placeholders for future search analytics.

## Documentation

- [`PRD.md`](./PRD.md) — Product requirements, multi-page route specification, and Phase 1A / Phase 2 scope.
- [`PRODUCT.md`](./PRODUCT.md) — Core user segments, positioning, brand commitments, and product principles.
- [`DESIGN.md`](./DESIGN.md) — Gallery White + Surgical Turquoise visual design system, tokens, typography, and component rules.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, `cacheComponents: true`)
- [React 19](https://react.dev/) & TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

## Phase 2 Roadmap (Railway)

Planned production migration from browser-stored demo data to Railway (`staging` + `production`):
- **Database:** Railway Managed PostgreSQL + Drizzle ORM (properties, Insights articles, solo advisor profile, inquiries, and server-side admin sessions).
- **Media:** Railway S3-compatible bucket with server-side WebP optimization and EXIF stripping via `/admin`.
- **Workflows:** Server-side admin authentication, Draft/Published publishing flow, **Inquiries** management tab + email alerts, and Google Search Console analytics once the custom domain is live.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Production Build

```bash
npm run build
npm start
```
