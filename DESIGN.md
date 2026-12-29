# Design System — Premium East8

## Visual World: Gallery White Architectural Editorial

Premium East8 adopts a calm, gallery-white brokerage aesthetic inspired by **Engel & Völkers** and modeled directly on the restrained asymmetric cadence of the **Insights** editorial spread.

**Core Visual Law:** Every page surface defaults to pure Gallery White or a subtle shade of white-grey. There are **no default dark sections, no dark headers or footers, no dark cards, and no colored cards**. Architectural photography, generous negative space, crisp `1px` hairlines, and typographic contrast carry all visual authority. The one exception is video: the player background is black, and video thumbnails have a translucent black overlay behind the play icon.

**Optional Accessibility Dark Theme, Charcoal (`html[data-theme="dark"]`):** Used only when a visitor turns it on with the header theme toggle. It never follows the OS color-scheme preference, and Light stays the default. The greys are neutral, with no green or brown tint.

- **Depth order:** The same as in Light. Section bands and the footer are darker than the page. Cards, controls and menus are lighter than it.
- **Lines:** Hairlines are translucent white, so they keep the same weight on every ground. Cards are separated by their fill first and by their border second.
- **Shadows and backdrops:** Shadows are black and four times as opaque as in Light (`--shade`, `--shade-k`). Backdrops behind the filter drawer (`--scrim`) and admin dialogs (`--scrim-soft`) are translucent black. Do not build backdrops from `--ink`, which is near-white in Dark.
- **Turquoise:** `--accent` is for icons, links and active borders. Solid buttons keep `#0F766E` with `#F7FAFA` text (hover `#107C73`).
- **Contrast:** Text, placeholders and icons meet WCAG AA on the pages and menus checked on 2026-12-29. Input and button outlines (`--rule-strong`) are about `1.8:1`, below the `3:1` AA guideline for control boundaries. Light has the same limitation (`1.6:1`).
- **Logos and maps:** Brand logos are adapted with CSS filters, and maps use dark vector tiles.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--surface` | `#FFFFFF` | `#202020` | Page and header |
| `--canvas` | `#F9F9F8` | `#181818` | Section bands, footer, form panels |
| `--surface-tint` | `#F4F4F2` | `#1B1B1B` | Advisor boxes and callouts |
| `--surface-subtle` | `#ECECE9` | `#2D2D2D` | Image placeholders |
| `--card` | `#FFFFFF` | `#292929` | Property, country and admin cards |
| `--control` | `#FFFFFF` | white at `4%` | Inputs and outlined buttons |
| `--overlay` | `#FFFFFF` | `#313131` | Menus, drawer, dialogs, map controls, photo badges |
| `--hover` / `--hover-strong` | `#F9F9F8` / `#F4F4F2` | white at `4%` / `7%` | Hover fills |
| `--ink` | `#141414` | `#F0F0EE` | Headings and prices |
| `--ink-secondary` | `#3F3F3D` | `#CBCBC8` | Body text |
| `--ink-muted` | `#636360` | `#A6A6A2` | Metadata |
| `--rule` / `--rule-strong` | `#E5E5E2` / `#CECDC8` | white at `9%` / `19%` | Hairlines / control outlines |
| `--accent` | `#0F766E` | `#35B8AC` | Links, icons, active borders |

Use the token for the role, not for its Light value. `--surface`, `--card`, `--control` and `--overlay` are all white in Light but different in Dark.

---

## Color Tokens

### Grounds & Surfaces (95%+ of viewport)
| Token | Hex | Role |
|---|---|---|
| `--surface` | `#FFFFFF` | Page, header, filter bar. Cards, controls and menus use `--card`, `--control` and `--overlay`, which are also white in Light |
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
3. **Never** use dark charcoal/obsidian backgrounds (`#0B1114`) or solid teal/colored background bands in the Light theme. Video frames are exempt (see Core Visual Law).

---

## Typography

- **Display / Editorial Serif (`--font-serif`):** `Bodoni Moda` (`400`, `500`, `600`, `700`, italic, `latin` + `latin-ext`) — used for H1/H2/H3 section headlines, property titles, editorial article headlines, and primary property prices, with full Romanian diacritics (`ă, â, î, ș, ț`).
- **UI & Body Sans (`--font-sans`):** `Manrope` (`400`, `500`, `600`, `700`, `latin` + `latin-ext`) — used for navigation, descriptions (`65–75ch` measure), filters, metadata, buttons, and specifications.
- **Tabular Figures (`.tabular-dossier`):** `font-variant-numeric: tabular-nums lining-nums` on all prices (`€` / `AED` / `RON`), areas (`m²` / `sqft`), yields, room counts, and reading times.
- **No Eyebrows / Kickers Above Headings:** Let headlines speak directly without uppercase micro-labels perched above them. Contextual metadata (location breadcrumbs, categories, reading times) sits beneath headings or in structural breadcrumb trails.

---

## Geometry, Borders & Elevation

- **Corner Radius:** Crisp architectural `2px` (`rounded-[2px]`) across buttons, inputs, photo frames, and cards.
- **Borders:** `1px solid var(--rule)` defines separation across grid rows, asymmetric editorial columns, spec tables, and cards.
- **Shadows:** Cards and page sections have no shadow; they rely on hairline borders and spacing. Soft shadows are reserved for elements that float above the page: dropdowns, the slide-over filter drawer, admin dialogs, and map pins, controls and popups. The active option in a segmented control (Grid / List / Split, English / Română) has a `1px` lift.
- **Motion:** Short and quiet, with no bounce. CSS handles small state changes; GSAP (`src/lib/gsap.ts`) handles entrances, scroll-linked movement and the lightbox. CSS arrivals use `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-editorial`). GSAP entrances use `power3.out` or `power2.out`.
  - **Gliding Hairline Tabs (`220ms`):** A `2px` turquoise indicator moves between desktop navigation links, country search tabs (`Buy | Rent | Office Space`, or `Buy | Hotels` for Spain), Insights category tabs, and `/admin` dashboard tabs. The `EN | RO` switcher uses a `1.5px` version.
  - **Route & Content Swaps:** Client route changes jump to the top and fade in over `180ms`, with no movement. Filtered catalog updates, Insights category changes, admin tab changes and form confirmations fade in with a `3px` vertical settle over `200ms`.
  - **Overlays & Disclosures:** The Countries dropdown, `SelectMenu` and mobile menu enter over `180ms` and close instantly. The Filters drawer slides in over `260ms` and out over `180ms`.
  - **Home Entrance:** On load, the header rule draws from the left and the country cards settle upward (`14px` desktop, `8px` mobile) with a short stagger while the card text fades in. On desktop, the card photos also scale down from `1.055`. Each step lasts `450–780ms`.
  - **Insights Spread Reveal (home and country pages):** Plays once, when the grid's top edge reaches `84%` of the viewport height. On desktop, the lead article rises `12px`, the vertical divider draws downward, and the companion articles slide in `12px` from the right. On mobile, articles rise `8px`.
  - **Country Hero Parallax (desktop only):** The hero photo moves ±`4.5%` vertically inside its fixed frame as the page scrolls.
  - **Property Detail Entrance:** On load, the two secondary gallery images and the spec strip items fade in and rise `6–10px` over `420–480ms`. The main photo, title and price do not animate.
  - **Gallery Lightbox:** The backdrop opens over `260ms` and the media over `340ms`. Closing takes about `250ms`. Moving between items slides `24px` in the direction of travel over `320ms`.
  - **Scroll Animation Limits:** The Insights reveal and the country hero parallax are the only scroll-linked animations. Do not add scroll reveals to other sections by default.
  - **Reduced Motion:** With `prefers-reduced-motion: reduce`, all GSAP entrances and the parallax are skipped. Page, content and dropdown changes become `120ms` fades, and the lightbox uses `120–140ms` fades without movement.

---

## Layout & Browsing Grammar

- **Max Container Width:** `1360px` (`max-w-[1360px]`) with responsive horizontal padding (`px-5 sm:px-8 lg:px-12`).
- **Editorial Spreads (Insights Signature):** Asymmetric `7 / 5` desktop split separated by a `1px` vertical hairline divider in `--rule` (`lg:pl-12` after it), pairing one large featured plate + prose on the left with stacked compact briefings divided by `1px` horizontal rules on the right.
- **Insights Articles:** With three or more main headings, the article uses the `4 / 8` layout of the legal pages: a sticky **On This Page** list on the left (desktop only) and a `40rem` reading column on the right. Shorter articles use one centred `44rem` column. Body text is `17px` (`16px` on mobile) with `1.75` line height. Each main heading after the first has a hairline above it.
  - **Article Blocks (`ArticleBody.tsx`):** serif `H2` and `H3` headings, a hairline strip of two to four key figures, photos with `12px` captions, bulleted and numbered lists, ruled tables, superscript citations that link to their source, and a `13px` ruled source list.
  - **Covers:** Shown only on article cards, in a `16:10` crop. The article page never shows the cover; it starts with the article's own content.
  - **Teasers:** Lists show the article summary, or the opening paragraph when the summary only repeats the title.
- **Property Cards:** Clean `16:10` daylight photography framed by a `1px` hairline, neutral white badge only when notable (`Exclusive`, `Reserved`, or the office lease/sale label), subtle save heart button, neutral location line, single-line serif title, serif EUR price, muted `≈` AED or RON equivalent for UAE and Romanian listings, and dot-separated specs. Areas are in `sqft` for the UAE and `m²` elsewhere. Variable-size offices list every area option. Land shows only its plot area.
- **Navbar Utility Placement:** Brand logo, primary navigation, Saved counter, and `Contact` button align to the `1360px` page grid. The accessibility **Theme toggle** (`Sun`/`Moon`) and gliding **`EN | RO` Language Switcher**, both borderless, sit at the far-right edge of the navbar (`Contact` — generous open space — `[Theme] [EN|RO]`). Signed-in admins also see an outlined **Admin** button at the far-left edge, or at the top of the menu on small screens. Other visitors never see it.
- **Custom Architectural Dropdowns (`SelectMenu`):** Replaces all OS-native `<select>` controls across public pages and `/admin`. Smooth `200ms` turquoise hover border, active border strictly while open (clears mouse focus on close), and Light/Dark themed listbox menus with turquoise checkmarks (zero OS system-blue highlights).
- **Property Detail Layout:** `1+2` asymmetric media grid, photos first and videos last, with a portal lightbox (`100%–300%` zoom and drag-to-pan for photos, native controls for videos, backdrop close). Below it, a `2/3` specification column (2-tier `<dl>` spec strip separating tabular values + area unit from muted labels, description, amenities, details table, and interactive **Location** vector map) + `1/3` sticky advisor box, followed by a full-bleed **Similar Properties** band directly above the footer when matching properties exist.
- **Interactive Maps (`MapLibre GL v5` + `OpenFreeMap`):** Clean `Positron` (Light) and `Dark` (Dark) vector tiles synced to the active theme, bespoke `2px`-radius architectural house/office/land price pins with subtle turquoise radar ping, Airbnb-style pin-anchored hard-edged preview popups on `/properties?view=split`, and neighborhood privacy halos on property detail maps.
- **Advisor Portrait & Legal Pages:** Vertical `3:4` rectangle portrait framing (`rounded-[2px]`, `1px` `--rule` border, `object-cover object-top` — never circular avatars) under **Your Advisor** on `/contact`, with a small `64px`-wide version on country pages and the property advisor card. `/legal/gdpr`, `/legal/cookies`, and `/legal/anpc` use an asymmetric `4 / 8` editorial `Read`-mode layout.
- **Admin Workspace (`/admin`):** Shares the exact Gallery White / Accessibility Dark + Surgical Turquoise token system with drag-and-drop photo and video uploaders (automatic 3-mark horizontal midline watermarking on property media), an English / Română switch for listing and article copy, interactive map pin picker, a drop zone that imports PDF and Word files into an article, an article body preview, and public site header/footer suppressed via `RouteTransition`.
- **Browser Surfaces:** Custom themed `::selection` (`#0F766E` / `#FFFFFF`), `caret-color`, `:focus-visible` ring (`2px solid #0F766E`), refined underline offsets, and subtle stone scrollbars.
