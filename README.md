# Premium East8

International luxury real estate and market intelligence platform operated by **PREMIUM EAST8 GROUP SRL**, serving **buyers, investors, and corporate office tenants** across **Romania**, **UAE (Dubai)**, and **Spain**.

## Architecture & Pages

Built with Next.js 16 App Router using a gallery-white editorial design system ([`DESIGN.md`](./DESIGN.md)) with an optional accessibility dark theme, instant **English / Romanian** switching (English default), and a country-first browsing structure inspired by Engel & Völkers:

- **`/` — Country Gateway**: Uncluttered entry page selecting **Romania**, **UAE (Dubai)**, or **Spain**, paired with a curated **Insights** spread.
- **`/destinations/[country]` — Country Desks** (`/destinations/romania`, `/destinations/uae`, `/destinations/spain`): Tabbed regional search (`Buy | Rent | Office Space`; Spain has `Buy | Hotels`, because it offers no rentals or offices), quick-action pathways, market fundamentals, clickable enclave drill-downs, featured properties, regional insights, and advisor desk details.
- **`/properties` — Portfolio Catalog**: Sticky horizontal filter bar with custom themed dropdowns, slide-over **Filters** drawer, enclave drill-downs, sorting, **Grid / List / Split** view toggle (`?view=split`) featuring a live-themed MapLibre GL vector map with custom house/office price pins, pin-anchored property popups, hover/selection sync, "Search this area" bounds filtering, and saved favorites.
- **`/properties/[slug]` — Property Detail**: `1+2` photo grid with portal lightbox (`100%–300%` zoom, drag-to-pan, backdrop close), 2-tier architectural spec strip, description, amenities, Property Details table, interactive **Location** vector map, sticky advisor viewing-request card, and strict **Similar Properties** section above the footer.
- **`/news` & `/news/[slug]` — Insights**: Category-filtered editorial hub (`All`, `Romania`, `Dubai & UAE`, `Spain`, `Investment Guides`) with an asymmetric 7/5 feature spread and a long-form article reader with headings, key figures, photos, linked sources and an **On This Page** list.
- **`/about` & `/contact`**: Buyer and corporate tenant advisory overview, editorial vertical-portrait **Your Advisor** section (photo, bio, direct contact, LinkedIn/Facebook), and private consultation form.
- **`/legal/gdpr`, `/legal/cookies`, `/legal/anpc`**: Bilingual EN/RO legal pages covering GDPR, browser storage/cookies, and ANPC / SAL consumer protection (updated for 2026 ANPC Order No. 270/2026).
- **`/admin` — Content Dashboard** *(direct URL only, `noindex`)*: Server-authenticated dashboard managing properties (with drag-and-drop uploads, automatic midline property photo watermarking, and interactive map pin placement), Insights articles (with optional Romanian versions and PDF and Word import), advisor profile (vertical portrait drag-and-drop, bio, socials), incoming inquiries, and statistics.

## Documentation

- [`DESIGN.md`](./DESIGN.md) — Gallery White + Surgical Turquoise visual design system, optional accessibility dark palette, typography, and component rules.
- [`RAILWAY.md`](./RAILWAY.md) — Railway provisioning, Cloudflare DNS setup, environment variables, and admin account bootstrap.
- [`PRODUCT.md`](./PRODUCT.md) — Core user segments, positioning, brand commitments, and product principles (local).
- [`HANDOFF.md`](./HANDOFF.md) — Live deployment status, architecture notes, and next steps (local).

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router, `cacheComponents: true`)
- [React 19](https://react.dev/) & TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Drizzle ORM](https://orm.drizzle.team/) & PostgreSQL
- [MapLibre GL JS v5](https://maplibre.org/) & [OpenFreeMap](https://openfreemap.org/)
- [Sharp](https://sharp.pixelplumbing.com/) & AWS S3 SDK (private Railway Storage Bucket + property watermarking)
- [unpdf](https://github.com/unjs/unpdf) & [Mammoth](https://github.com/mwilliamson/mammoth.js) (PDF and Word import, loaded only in the article editor)
- [Lucide React](https://lucide.dev/)

## Railway Deployment

The production website is live on Railway (`https://premium-east8.com`) backed by PostgreSQL, private S3 photo storage, server-side admin sessions, and optional Resend alerts. Database migrations run automatically on deploy via `npm run db:migrate`. See [`RAILWAY.md`](./RAILWAY.md) for full configuration details.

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
