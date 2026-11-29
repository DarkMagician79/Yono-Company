# UI/UX enhancement — what was implemented

Date: 2026-11-29. Inputs: `UI-REVIEW.md` (6-pillar audit, scored 15/24) and `VISUAL-REVIEW.md` (mobile rendering analysis).

## Layout (mobile-first, two columns)
- **Two-column card grid on phones** (`.card-grid` in `global.css`): 2 columns from 320px, 3 from 900px, 4 from 1200px. Used by the directory, home preview, category pages, related profiles and article "profiles mentioned".
- **Compact card** (`AppCard.astro`): icon stacked over the name below 640px, one category chip plus “+N”, short dates; side-by-side layout from 640px. Visit website (referral) and View details buttons kept at 44px.
- **Directory**: shorter intro; scrollable category pills (plain links, work without JavaScript); search always visible, other filters in a “More filters” panel (open by default on desktop); the filter form is shown only when JavaScript runs, fixing the “dead without JS” blocker.
- **Profile** (`[slug].astro`): icon and title in one row on phones; full-width referral block; sticky section chips on phones; sticky “On this page” sidebar on desktop (two-column body).
- **Home**: H1 shown as brand + subtitle (same text for search engines); directory preview moved to second place; section spacing from one `--space-section` token.

## Motion (`src/styles/motion.css`) — CSS only, no JavaScript, CSP-safe
- Cross-document **View Transitions**; app icons morph from card to profile header (`view-transition-name` per app).
- **Scroll-driven reveal** of cards and sections (`animation-timeline: view()`), **sticky header shadow** on scroll, **reading progress bar** on articles.
- Button press/hover feedback, card lift on hover (pointer devices only), animated FAQ open/close, menu open animation (`@starting-style`).
- All motion is wrapped in `prefers-reduced-motion: no-preference` and `@supports`; unsupported browsers render statically.

## Performance and stability
- **Layout shift (CLS): ~0.20 → 0.000** on every page tested at 375 and 1440px. Cause fixed: the mobile menu no longer renders open and then collapses; it is collapsed from the first paint (a `<noscript>` rule keeps it visible without JavaScript) and opens as an overlay instead of pushing content.
- Inter and Manrope latin subsets **preloaded**; metric-matched **“Inter Fallback”** font face to avoid reflow on swap.
- `content-visibility: auto` on cards (skips rendering off-screen cards).
- Page weight (gzip): HTML 7.5–12 KB, CSS ~10 KB, JS 0.8–1.7 KB, plus 71 KB of preloaded fonts.

## Accessibility and usability fixes
- Citation markers enlarged to 24×24 px (WCAG 2.5.8); breadcrumbs fixed to one line with truncation; staging banner shortened to one line; ruled background softened.

## Not adopted (and why)
- Replacing “View details” with a whole-card link on mobile — the owner explicitly asked for View details buttons.
- Pagination / “load more” — the two-column grid and `content-visibility` cut the mobile directory length by more than half; can be added later if the list grows.

## Verification
Production build: 81/81 Playwright tests (incl. axe WCAG 2.2 A/AA, overflow at 320–1440px, CSP enforcement, 44px targets); staging build: 81/81; fixtures 12/12. CLS measured with a PerformanceObserver in Chromium.
