# Design System — Premium East8

## Visual World: Gallery White Architectural Editorial

Premium East8 adopts a calm, gallery-white brokerage aesthetic inspired by **Engel & Völkers** and modeled directly on the restrained asymmetric cadence of the **Insights** editorial spread.

**Core Visual Law:** Every page surface defaults to pure Gallery White or a subtle shade of white-grey. There are **no default dark sections, no dark headers or footers, no dark cards, and no colored cards**. Architectural photography, generous negative space, crisp `1px` hairlines, and typographic contrast carry all visual authority.

**Optional Accessibility Dark Theme (`html[data-theme="dark"]`):** Strictly opt-in via the header theme toggle (never auto-activated by OS color-scheme preferences; Light always remains the default). Uses warm obsidian-charcoal grounds (`#121312` `--surface`, `#181A19` `--canvas`, `#1E2120` `--surface-tint`, `#262928` `--surface-subtle`), warm off-white inks (`#F2F2EE` `--ink`, `#C9C9C3` `--ink-secondary`, `#989891` `--ink-muted`), subtle rules (`#2A2D2C`, `#414644`), luminous turquoise accents (`#26B5A8`) for icons/links/borders with `#0F766E` solid CTA buttons (`#F7FAFA` text, WCAG AA), dark-adapted brand logos, and live dark vector map tiles.

---

## Color Tokens

### Grounds & Surfaces (95%+ of viewport)
| Token | Hex | Role |
|---|---|---|
| `--surface` | `#FFFFFF` | Primary page canvas, header, cards, filter bar, inputs |
| `--canvas` | `#F9F9F8` | Subtle alternating bands, footer ground |
| `--surface-tint` | `#F4F4F2` | Quiet advisor boxes, subtle callout strips, pill hover states |
| `--surface-subtle` | `#ECECE9` | Image placeholder backgrounds, subtle dividers |

### Ink & Borders (Neutral Charcoal & Stone Grey)
| Token | Hex | Role |
|---|---|---|
| `--ink` | `#141414` | Primary headings, wordmark, property titles, prices |
| `--ink-secondary` | `#3F3F3D` | Long-form body prose, active links |
| `--ink-muted` | `#636360` | Subtitles, breadcrumbs, locations, specs, metadata (never turquoise) |
| `--rule` | `#E5E5E2` | Default `1px` architectural hairline borders and horizontal/vertical dividers |
| `--rule-strong` | `#CECDC8` | Outlined buttons, form inputs, hover border elevation |

### Surgical Turquoise Accent (≤5% of viewport)
| Token | Hex | Role |
|---|---|---|
| `--accent` | `#0F766E` | Official 4-house logo emblem, primary conversion CTAs (at most one per section/view), active tab/nav underlines, link hover accent |
| `--accent-hover` | `#0D625B` | Hover state for primary turquoise CTA |
| `--accent-soft` | `#F0FDFA` | Ultra-subtle focus/selection tint only when strictly needed |

### Strict Accent Restraint Rules
1. **Never** color subtitles, locations, metadata, or section descriptions turquoise — keep them neutral `--ink-muted`.
2. **Never** make every button turquoise — secondary buttons (`Filters`, `View all`, `Share`, `Contact`, `Back`, `Reset`) use clean white backgrounds with `1px` `--rule-strong` borders and `--ink` text.
3. **Never** use dark charcoal/obsidian backgrounds (`#0B1114`) or solid teal/colored background bands.

---

## Typography

- **Display / Editorial Serif (`--font-serif`):** `Bodoni Moda` (`400`, `500`, `600`, `700`, italic, `latin` + `latin-ext`) — used for H1/H2/H3 section headlines, property titles, editorial article headlines, and primary property prices, with full Romanian diacritics (`ă, â, î, ș, ț`).
- **UI & Body Sans (`--font-sans`):** `Manrope` (`400`, `500`, `600`, `700`, `latin` + `latin-ext`) — used for navigation, descriptions (`65–75ch` measure), filters, metadata, buttons, and specifications.
- **Tabular Figures (`.tabular-dossier`):** `font-variant-numeric: tabular-nums lining-nums` on all prices (`€` / `AED`), square meters, yields, room counts, and reading times.
- **No Eyebrows / Kickers Above Headings:** Let headlines speak directly without uppercase micro-labels perched above them. Contextual metadata (location breadcrumbs, categories, reading times) sits beneath headings or in structural breadcrumb trails.

---

## Geometry, Borders & Elevation

- **Corner Radius:** Crisp architectural `2px` (`rounded-[2px]`) across buttons, inputs, photo frames, and cards.
- **Borders:** `1px solid var(--rule)` defines separation across grid rows, asymmetric editorial columns, spec tables, and cards.
- **Shadows:** Zero heavy drop shadows; cards rely on hairline borders and spacing. Subtle soft elevation (`0 8px 24px rgba(20, 20, 20, 0.06)`) is reserved strictly for overlays (sticky filter dropdowns, slide-over filter drawer, and lightbox modal).
- **Motion:** Single architectural deceleration curve `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-editorial`) for arrivals and `cubic-bezier(0.4, 0, 1, 1)` (`--ease-exit`) for faster exits. Zero bounce or scroll-reveal clutter:
  - **Gliding Hairline Tabs (`220ms`):** GPU-translated `2px` turquoise indicator glides smoothly across desktop navigation links, country search tabs (`Buy | Rent | Office Space`), Insights category tabs, and `/admin` dashboard section tabs.
  - **Route & Content Swaps (`200–240ms`):** Quiet opacity + `3–5px` vertical settle on client route transitions, filtered catalog updates, Insights category changes, and form confirmations. Initial SSR paint is instant.
  - **Overlays & Disclosures (`180–260ms` enter / `150–180ms` exit):** Smooth enter and exit transitions on the header Countries dropdown, slide-over Filters drawer, and property gallery lightbox (with `220ms` image crossfade).
  - **Reduced Motion:** `prefers-reduced-motion: reduce` removes spatial travel while preserving subtle `120ms` opacity/color feedback so state changes stay legible.

---

## Layout & Browsing Grammar

- **Max Container Width:** `1360px` (`max-w-[1360px]`) with responsive horizontal padding (`px-5 sm:px-8 lg:px-12`).
- **Editorial Spreads (Insights Signature):** Asymmetric `7 / 5` desktop split separated by a `1px` vertical hairline divider (`lg:border-l lg:border-rule lg:pl-12`), pairing one large featured plate + prose on the left with stacked compact briefings divided by `1px` horizontal rules on the right.
- **Property Cards:** Clean uncropped `16:10` or `4:3` daylight photography framed by a `1px` hairline, neutral white status pill only when notable (`Exclusive`), subtle save heart button, neutral location line, single-line serif title, serif price, and dot-separated specs.
- **Navbar Utility Placement:** Brand logo, primary navigation, Saved counter, and `Contact` button align to the `1360px` page grid. The accessibility **Theme toggle** (`Sun`/`Moon`) and gliding **`EN | RO` Language Switcher** sit at the far-right edge of the navbar (`Contact` — generous open space — `[Theme] [EN|RO]`).
- **Custom Architectural Dropdowns (`SelectMenu`):** Replaces all OS-native `<select>` controls across public pages and `/admin`. Smooth `200ms` turquoise hover border, active border strictly while open (clears mouse focus on close), and Light/Dark themed listbox menus with turquoise checkmarks (zero OS system-blue highlights).
- **Property Detail Layout:** `1+2` asymmetric photo bento grid (with portal lightbox supporting `100%–300%` zoom, drag-to-pan, and backdrop close) above a `2/3` specification column (2-tier `<dl>` spec strip separating tabular values + `m²` from muted labels, description, amenities, details table, and interactive **Location** vector map) + `1/3` sticky regional advisor box, followed by a full-bleed **Similar Properties** band directly above the footer when matching properties exist.
- **Interactive Maps (`MapLibre GL v5` + `OpenFreeMap`):** Clean `Positron` (Light) and `Dark` (Dark) vector tiles synced to the active theme, bespoke `2px`-radius architectural house/office/land price pins with subtle turquoise radar ping, Airbnb-style pin-anchored hard-edged preview popups on `/properties?view=split`, and neighborhood privacy halos on property detail maps.
- **Advisor Portrait & Legal Pages:** Vertical `3:4` rectangle portrait framing (`rounded-[2px]`, `1px` `--rule` border, `object-cover object-top` — never circular avatars) under **Your Advisor** on `/contact`, and an asymmetric `4 / 8` editorial `Read`-mode layout for `/legal/gdpr`, `/legal/cookies`, and `/legal/anpc`.
- **Admin Workspace (`/admin`):** Shares the exact Gallery White / Accessibility Dark + Surgical Turquoise token system with drag-and-drop photo uploaders (automatic 3-mark horizontal midline watermarking on property photos), interactive map pin picker, and public site header/footer suppressed via `RouteTransition`.
- **Browser Surfaces:** Custom themed `::selection` (`#0F766E` / `#FFFFFF`), `caret-color`, `:focus-visible` ring (`2px solid #0F766E`), refined underline offsets, and subtle stone scrollbars.
