# Premium East8

International luxury real estate and market intelligence platform serving **buyers, investors, and corporate office tenants** across **Romania**, **UAE (Dubai)**, and **Spain**.

## Architecture & Pages

Built with Next.js App Router using a gallery-white editorial design system (`DESIGN.md`) and a country-first browsing structure inspired by Engel & Völkers:

- **`/` — Country Gateway**: Short, uncluttered white entry page prompting visitors to select **Romania**, **UAE (Dubai)**, or **Spain**, paired with a curated **Insights** spread.
- **`/destinations/[country]` — Country Desks** (`/destinations/romania`, `/destinations/uae`, `/destinations/spain`): Tabbed regional search (`Buy | Rent | Office Space`), quick-action pathways, market fundamentals, clickable enclave drill-downs with listing counts, featured properties, regional insights, and local desk details.
- **`/properties` — Portfolio Catalog**: Sticky horizontal filter bar, slide-over **Filters** drawer (price, area, rooms, bathrooms, amenities), enclave drill-down links, sorting, Grid/List toggle, and client-side saved favorites.
- **`/properties/[slug]` — Property Detail**: `1+2` photo grid with keyboard-accessible lightbox, specifications, amenities, an advisor card with a viewing request form, and similar listings.
- **`/news` & `/news/[slug]` — Insights**: Category-filtered editorial hub (`All`, `Romania`, `Dubai & UAE`, `Spain`, `Investment Guides`) with an asymmetric 7/5 feature spread and clean long-form article reader.
- **`/about` & `/contact`**: Buyer and tenant advisory overview, Elena Miu’s contact details when configured, and the private consultation form.
- **`/admin` — Content Dashboard** *(direct URL only, `noindex`)*: Sign in to manage properties, Insights articles, advisor details, and incoming inquiries. New content is saved as a draft by default.

## Documentation

- [`PRD.md`](./PRD.md) — Product requirements, multi-page route specification, and Phase 1A / Phase 2 scope.
- [`PRODUCT.md`](./PRODUCT.md) — Core user segments, positioning, brand commitments, and product principles.
- [`DESIGN.md`](./DESIGN.md) — Gallery White + Surgical Turquoise visual design system, tokens, typography, and component rules.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, `cacheComponents: true`)
- [React 19](https://react.dev/) & TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

## Railway deployment

The app uses PostgreSQL with Drizzle migrations, private S3-compatible photo storage, server-side admin sessions, and optional Resend alerts. The initial migration creates an empty database. Add approved inventory through `/admin` when it is available. See [Railway setup and launch checks](./RAILWAY.md) for staging and production.

## Getting Started

```bash
npm ci
# Copy .env.example to .env.local and set DATABASE_URL for local PostgreSQL.
npm run db:migrate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Production Build

```bash
npm run build
npm start
```

The build is independent of PostgreSQL. At runtime, `/api/health` checks that the database is reachable and the schema is initialized.
