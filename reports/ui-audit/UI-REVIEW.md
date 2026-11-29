# YonoCompany — UI Review (retroactive)

**Audited:** 2026-11-29 · **Baseline:** general best practice (no UI-SPEC) · **Screenshots:** captured from staging :4322 at 360/390/768/1440 (`reports/ui-audit/*.png`, git-ignored)

## Pillar Scores

| Pillar | Score | Key finding |
|---|---|---|
| 1. Copywriting | 3/4 | Honest, specific; the H1 reads like an SEO title, and the 2 intro paragraphs push the content down |
| 2. Visuals | 2/4 | Mobile directory: first card starts at about 1,400px on a 360px screen; 84 cards at 255px each give a 23,800px page |
| 3. Color | 3/4 | Tokens stay disciplined. Gold appears only on nav and notices, so the accent is hard to notice |
| 4. Typography | 3/4 | Good fluid H1 and H2. Sizes are ad hoc (0.78/0.8/0.82/0.85/0.9/0.92/0.93/0.95/0.97/1.05/1.08/1.12rem) |
| 5. Spacing | 2/4 | No rhythm scale. py-10, py-12, py-14 and py-16 are mixed, and arbitrary `text-[...]`/`max-w-[...]` values are everywhere |
| 6. Experience | 2/4 | Filters render without JS but do nothing. No motion system, no sticky header, no section nav on long profiles, no press states |

**Overall: 15/24**

## Top fixes (prioritised)

1. **BLOCKER – Mobile directory density** (`AppCard.astro`, `yono-games/index.astro:131`): the single column at under 640px plus 5 stacked fields (530px tall) and long intro copy means users scroll about 1,400px before the first app.
2. **BLOCKER – No-JS filters are dead** (`yono-games/index.astro` form): the form is visible but does nothing without JS. That breaks the "works without JS" requirement.
3. **WARNING – Profile page has no wayfinding** (`[slug].astro`): 8+ H2 sections, and the 20rem aside holds only "Spotted an error" and "About" cards.

## Concrete improvements

### A. Mobile directory: 2-column cards at 320–480px
- `yono-games/index.astro:131`, `index.astro` preview, category page, related list: change `gap-3 sm:grid-cols-2` to `grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4`.
- `AppCard.astro` compact layout below 480px. Use a container query (`container-type:inline-size` on `.app-card`, `@container (max-width: 13rem)`):
  - Stack the icon **above** the title. Use a 48px icon and a centred or left-aligned title at 0.95rem with `line-clamp:2`.
  - Chips: show only the **first** category and hide the rest (`.chip:nth-child(n+2){display:none}`), or replace chips with a single muted 0.75rem text line.
  - Meta: show only the availability word. Hide "· Verified {date}" (keep it in the `title`/visually-hidden span).
  - Actions: keep one full-card link. Make the whole card clickable with the stretched-link pattern (`.app-card-title a::after{content:'';position:absolute;inset:0}` with `position:relative` on the card), and drop the "View details" button on compact cards.
  - Referral: keep a 44px `Visit website` button. Shorten the note to "Referral · may earn commission" at 0.72rem, and keep the note **visible** because disclosure must stay adjacent. Raise the referral link above the stretched link with `position:relative;z-index:1`.
  - Padding: 0.75rem instead of 1rem. Target card height ≤ 200px.
- Reduce the hero on the directory page. On mobile, put the second paragraph (counts/disclosure) in a `<details>` or move it below the filter. Use `py-6` instead of `py-10` under md.

### B. Filter UI on mobile
- Keep the search field and a **"Filters (n)"** toggle in one row. Put category/platform/availability/sort in a `<details class="filters-more">` (native, works without JS, CSS-animatable with `interpolate-size: allow-keywords` and `::details-content`). Open it by default at ≥1024px with a small script that sets `open`, or render the fields as a row there.
- Category: replace the `<select>` with horizontally scrolling radio "pills" (`overflow-x:auto; scroll-snap-type:x`), each 44px tall. One tap instead of opening a native picker.
- Make the bar `position:sticky; top:0` while the list scrolls, with a compact result count inside it.
- **No-JS:** give the form `action="/yono-games/" method="get"` and a submit button that is visible only under `html:not(.js)`. Better: link the category pills to the existing `/yono-games/category/{slug}/` pages so filtering works with no JS at all.

### C. Home page hierarchy
- H1 (`index.astro`): "YonoCompany — Yono Games Information & Application Directory" wraps to 3 lines at 1440px and 5+ on mobile. Make the visible H1 "Every Yono-named game app, checked against sources" and keep the brand string in `<title>`. Cap it at `max-w-[20ch]`.
- Order: hero with search, then the **directory preview** (currently 3rd), then the "does / doesn't" block, then categories, then method, then FAQ. The preview is the product. Right now a disclaimer block sits in front of it.
- The stats card is heavy for 2 numbers. Make it an inline stat strip under the search on mobile (`grid-cols-2`, no card chrome).
- Give the preview grid the same 2-column mobile treatment and limit it to 6 cards on mobile.

### D. Profile page (`[slug].astro`)
- Desktop (≥1024px): turn the aside into a **sticky** (`position:sticky; top:calc(var(--header-h)+1rem)`) "On this page" nav linking `#facts #features #operator #money #screenshots #permissions #versions #risks`. Put the referral CTA and the correction card below it. Add `scroll-margin-top` to the H2s, which `scroll-padding-top` already covers.
- Mobile: add a horizontally scrolling chip row of the same anchors under the header (`overflow-x:auto`, 44px chips). It needs no JS.
- Header: the 96px icon sits on its own row above the chips on mobile (screenshot `profile-390.png`). Put icon (64px) and H1 in one row and put the chips below.
- Add an optional scroll-spy (IntersectionObserver in a module script) that sets `aria-current="location"` on the active nav item.
- Screenshots strip: add `scroll-snap-type:x mandatory` and `scroll-snap-align:start`. Use `h-64` on mobile instead of `h-80`.

### E. Typography scale (`global.css @theme`)
Define about 6 steps and replace the arbitrary `text-[0.93rem]`-style values: `--text-xs:.8125rem` (meta/chips), `--text-sm:.9375rem` (secondary), `--text-base:1.0625rem`, `--text-lg:1.1875rem` (lede), `--text-h3:1.2rem`, plus the existing H2/H1 clamps. Font weights: 400/600/750 only (650 is currently used in `Header.astro`, and 700 and extrabold appear too). Add `font-variant-numeric: tabular-nums` to dates and stats.

### F. Spacing rhythm
- Add `--space-section: clamp(2.5rem, 2rem + 3vw, 4.5rem)` and use it for every section `py-*`, which are now a mix of 10/12/14/16.
- Card gaps: use 0.625rem under 480px and 1rem above.
- Align the vertical rhythm to the 32px ledger rule (line-height 1.65 × 17px ≈ 28px): either set the ledger period to `calc(1lh)` or accept that it is decorative and keep it to hero bands only, as it is now.

### G. Hover / focus / press states
- `.btn`: add `:active{transform:translateY(1px)}` and transition `transform .12s`. `.btn-quiet:hover` also needs a border-color change.
- Cards: add a hover lift for `@media (hover:hover)` only (`border-color: var(--color-rule-strong); box-shadow:0 6px 18px -10px rgb(18 61 50/.35); translate:0 -2px`), plus `:focus-within` with an outline on the card.
- Nav: the `aria-current` underline is gold on white, which is fine. Add the same gold inset on `:hover` at 40% opacity.
- FAQ `summary`: there is no hover or focus-visible styling beyond the global outline. Add `summary:hover h3{color:var(--color-primary)}`.
- `.field:focus-visible` sets outline-offset 0. Check that the 3px outline is not clipped inside the `.filters` card.

### H. Motion (all gated by `@media (prefers-reduced-motion: no-preference)`, CSS-only where possible, no CSP impact)
1. **Page transitions:** use `@view-transition { navigation: auto; }` in `global.css` (cross-document, zero JS). Give the app icon and title `view-transition-name: app-{slug}` on both the card and the profile header so the icon morphs into the profile. This adds the most value for the least cost.
2. **Card reveal:** use `animation-timeline: view()` with `@keyframes rise{from{opacity:0;translate:0 12px}}` and `animation-range: entry 0% entry 40%`. It needs no JS and is skipped where unsupported. Do **not** hide cards by default (the content stays visible without support).
3. **FAQ / filter disclosure:** `details::details-content{block-size:0;overflow:hidden;transition:block-size .25s, content-visibility .25s allow-discrete}` and `details[open]::details-content{block-size:auto}` with `interpolate-size:allow-keywords` on `:root`. Rotate the `+` instead of swapping glyphs.
4. **Mobile menu** (`Header.astro`): animate `grid-template-rows: 0fr → 1fr` instead of `display:none`. Close it on outside click, and move focus to the first link when it opens.
5. **Sticky header:** make `.site-header` `position:sticky; top:0` with a `backdrop-filter`-free solid background (cheaper). Add a shadow via `animation-timeline: scroll()` so it appears once the page has scrolled. Keep the 64px height so it does not eat space on mobile.
6. Filter results: when filtering, wrap `list.append` in `document.startViewTransition?.()` for a smooth reorder. Skip this under reduced motion.
Keep all motion to opacity and transform, 150–250ms, with one easing token (`--ease: cubic-bezier(.2,.7,.2,1)`).

### I. Performance
- `BaseLayout.astro:2-3`: `@fontsource-variable/*` full imports pull every subset. Import `.../wght.css` with the latin subset only, add `<link rel="preload">` for the Manrope latin woff2, and use `font-display: swap` (the default) with size-adjusted fallbacks.
- With 84 cards in the DOM, add `content-visibility:auto; contain-intrinsic-size:auto 200px` on `.app-card`.
- Below-the-fold card icons: make sure `AppIcon` uses `loading="lazy"`, `decoding="async"` and explicit sizes. Only the first 4 should be eager.

### Copywriting notes
- "Clear filters" appears twice, which is fine. The empty state is good.
- "View details" × 84 is repetitive. With the stretched-link card it can go.
- The staging banner wraps to 3 lines at 360px. Shorten it to "Staging — unverified content."

## Files audited
src/styles/global.css · src/layouts/BaseLayout.astro · src/components/{AppCard,Header,FAQ,ReferralLink}.astro · src/pages/index.astro · src/pages/yono-games/index.astro · src/pages/yono-games/[slug].astro (structure) · live staging at 360/390/768/1440.
