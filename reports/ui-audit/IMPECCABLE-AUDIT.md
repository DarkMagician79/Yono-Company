# Impeccable audit — YonoCompany.com (whole site)

Date: 2026-11-29 · Impeccable 4.11.1 (`impeccable detect` on source + live build at 1280×800 and 390×844; pages: /, /yono-games/, /yono-games/yono-rummy/, /blogs/android-app-permissions/, /yono-games/category/rummy/, /contact/) plus manual code review. Existing suite: 81/81 Playwright incl. axe WCAG 2.2 A/AA, CLS 0.000.

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | Auto-scrolling icon marquee has no pause control (WCAG 2.2.2) |
| 2 | Performance | 3 | Two infinite animations + 4 backdrop-filter surfaces on the home page; otherwise lean (≤25 KB gz/page, CLS 0) |
| 3 | Theming | 2 | New dark-band palette hard-coded (22 hex values in theme.css, 7 in Header.astro); no dark mode |
| 4 | Responsive Design | 3 | 11.2 px text in phone cards (107 instances); home hero is 1,089 px tall at 390×844 |
| 5 | Implementation Integrity | 2 | Stack of generic "template" tells: gradient headline, spotlight glow on every hero, eyebrow pill on every section, icon tiles, nested stat cards, marquee |
| **Total** | | **13/20** | **Acceptable** |

## Implementation Integrity Verdict
**Partial pass.** The underlying system is product-specific and disciplined: sourced facts, labelled referral buttons, honest empty states, a forest/gold palette tied to the "ledger" idea, CSP-safe CSS-only motion. The visual layer added in the last pass ("the site looks plain") leans on widely used decorative patterns that the detector flags as interchangeable: `gradient-text` (home H1), `radial-spotlight-glow` (every `.ledger` hero, 6/6 pages), `kicker-above-heading` ×6 + `hero-eyebrow-chip`, `icon-tile-stack` ×8 (home categories), `nested-cards` (stats inside the glance card), `marquee`. Individually fine; together they make the site look like many others instead of like an editorial ledger.

## Executive Summary
- Audit Health Score: **13/20 (Acceptable)**
- Issues: P0 0 · P1 1 · P2 5 · P3 4
- Top issues:
  1. [P1] Icon marquee moves forever with no pause/stop control.
  2. [P2] 11.2 px referral note, 11.8 px card meta and 11.5 px chips on phone cards.
  3. [P2] Decorative-pattern stack weakens identity (gradient H1, glow, eyebrow pills on every section, icon tiles, nested cards).
  4. [P2] Home hero too tall on phones — the directory starts ~1.3 screens down.
  5. [P2] Search placeholders at 3.1:1, and on the home page the placeholder is the only visible label.
- Next: fix the P1 + type sizes (`/impeccable harden`, `/impeccable typeset`), then `/impeccable quieter` on the decorative stack, `/impeccable layout` for the phone hero.

## Detailed Findings by Severity

### P1
- **[P1] Marquee without pause** — `src/pages/index.astro` `.icon-strip/.icon-track`, `src/styles/motion.css` (`marquee 48s infinite`). *Accessibility.* Content moving for more than 5 s alongside other content distracts readers (attention/cognitive disabilities); pausing only on mouse hover does nothing on touch or keyboard. *WCAG 2.2.2 Pause, Stop, Hide (A).* Fix: add a visible pause/play toggle (or stop after one pass / animate only while in view and stop), keep reduced-motion static. *Command:* `/impeccable harden`.

### P2
- **[P2] Tiny text on phone cards** — `AppCard.astro:81,83,93` (chips 0.72rem, meta 0.74rem, `.ref-note` 0.7rem = 11.2 px); detector: 107 instances at 390 px. *Responsive/Accessibility.* The referral disclosure is the text that most needs to be read and it is the smallest on the page. Fix: floor at 12.5–13 px; shorten the card note copy instead of shrinking it. *Command:* `/impeccable typeset`.
- **[P2] Decorative-pattern stack** — `theme.css` (`.ledger` radial glows + drifting blob, `.eyebrow` pill with dot, `.cat-tile`), `index.astro` (`.home-h1-brand` gradient text, `.stat` cards inside `.card`). *Implementation Integrity.* Generic tells dilute the editorial-ledger identity and reduce trust for a site whose value is credibility. Fix: solid H1 colour; keep one glow at most (or replace with the ruled-ledger texture on dark); eyebrow pills only in heroes, plain labels or nothing above section H2s; flatten stats to a divided row; category icons inline beside the heading. *Command:* `/impeccable quieter`.
- **[P2] Phone hero height** — home `.hero-home` measures 390×1089. *Responsive.* First screen shows no apps; the directory — the site's main job — is below 1.3 viewports. Fix: compact stats to a single 4-number row under the search on phones (or move after the strip), reduce lede to 2–3 lines. *Command:* `/impeccable layout`.
- **[P2] Placeholder contrast / hidden label** — `index.astro` `#home-q` (label visually hidden), `yono-games/index.astro` `#f-q`; `#909491` on white = 3.1:1. *Accessibility.* On the home page the placeholder is the only visible cue. *WCAG 1.4.3 (best practice for placeholders; 3.3.2 for the hidden label).* Fix: placeholder colour ≥ #6b726d (4.6:1) via `.field::placeholder`. *Command:* `/impeccable harden`.
- **[P2] Hard-coded dark-band colours** — `theme.css` (22 hex), `Header.astro` (7 hex: `#0b2a22`, `#dce8e1`, `#e8d09c`…), `index.astro`. *Theming.* The same band colour exists as `--band` but Header repeats the literal; future palette changes will drift. Fix: move band/on-dark/gold-2/mint into `@theme` tokens and reference them everywhere. *Command:* `/impeccable colorize` (token pass) or `/impeccable polish`.

### P3
- **[P3] Global reduced-motion kill** — `global.css:96-102` sets every animation/transition to 0.01 ms. Removes useful state feedback (menu, FAQ, hover) rather than offering a calmer alternative; motion.css already gates its effects. Fix: delete the blanket rule; keep opacity cross-fades for reduced motion. *Command:* `/impeccable animate`.
- **[P3] Bounce easing** — `motion.css:10` `--ease-spring: cubic-bezier(0.34, 1.4, 0.5, 1)`. Overshoot reads dated. Fix: ease-out-quart. *Command:* `/impeccable animate`.
- **[P3] Side-tab accent** — `global.css:199` `.notice` and blog `.answer` `border-left: 4px`. Fix: full hairline border + tint, or a leading label. *Command:* `/impeccable polish`.
- **[P3] Measure slightly long** — `--measure: 68ch` renders 87–109 chars/line (profile status line, blog body, category body). Fix: 62ch for prose; constrain the profile status `p`. Category page aside is short beside a long main column — make the aside sticky. *Command:* `/impeccable typeset`.

## Patterns & Systemic Issues
- Small-type habit on compact components: mobile card text consistently 0.7–0.74rem.
- New theme layer bypasses the token system (literal hex in three files).
- Decorative devices are applied site-wide by class (`.ledger`, `.eyebrow`) so one stylistic choice repeats on every page.

## Positive Findings
- axe WCAG 2.2 A/AA clean on 14 routes; CSP enforced with no inline script; 44 px targets on buttons, pills, nav.
- CLS 0.000 on home, directory and profile at 390 and 1440 px; ≤25 KB gz HTML+CSS+JS per page; JS 0.8–1.7 KB.
- CSS-only motion, compositor-friendly (transform/opacity), gated by `@supports` and reduced-motion; cross-document view transitions with icon morph.
- Mobile-first 2-column grids with orphan handling; no horizontal overflow from 320 px.
- Honest content design: labelled referral buttons, commercial-order disclosure, "Not stated on its website" instead of guesses.

## Recommended Actions
1. **[P1] `/impeccable harden`**: add a pause control (or stop-after-one-loop) to the home icon marquee; raise placeholder contrast.
2. **[P2] `/impeccable typeset`**: lift phone card text to ≥12.5 px, tighten prose measure to ~62ch.
3. **[P2] `/impeccable quieter`**: drop gradient H1 and section-level eyebrow pills, limit hero glow, flatten nested stat cards, inline category icons.
4. **[P2] `/impeccable layout`**: compact the phone home hero so app cards appear within the first ~1.1 screens.
5. **[P2] `/impeccable colorize`**: tokenise the dark-band palette used by theme.css and Header.
6. **[P3] `/impeccable animate`**: replace the global reduced-motion kill and the spring easing.
7. **[P3] `/impeccable polish`**: final pass (side-tab notices, sticky category aside).

---

## Re-audit after fixes (same day)

Detector re-run on the same 6 pages at 1280×800 and 390×844: warnings went from 13 kinds to 2 (`marquee` — kept on purpose, now pausable; `overused-font` Inter — not changed). Remaining advisories: `repeating-stripes-gradient` (the site's own ruled-ledger motif, intentional) and em-dash use in one owner-verified article (copy left unchanged).

| # | Dimension | Before | After | What changed |
|---|-----------|--------|-------|--------------|
| 1 | Accessibility | 3 | 4 | Marquee has a keyboard/touch pause control (CSS-only checkbox, works without JS; hidden under reduced motion where nothing moves); placeholders 4.9:1 |
| 2 | Performance | 3 | 4 | Removed the drifting glow, pulsing dot and all backdrop-filter blur; one compositor-only animation left on the home page |
| 3 | Theming | 2 | 3 | Band palette moved to `@theme` tokens (`--color-band`, `--color-on-dark`, `--color-mint`, `--color-gold-2`…); Header/theme/home use tokens. Light-only by design (no dark mode) |
| 4 | Responsive | 3 | 4 | Card text floor 12.5 px; phone hero 1,089 → 864 px (stats as a 4-up row) |
| 5 | Implementation Integrity | 2 | 3 | Removed gradient H1, spotlight glows, all eyebrow kickers (incl. 404), icon tiles, nested stat cards, card top strip, side-tab borders; hero texture is now the ruled ledger |
| **Total** | | **13/20** | **18/20** | **Excellent** |

Also fixed: spring easing → ease-out-quart; blanket reduced-motion kill replaced by short cross-fades; prose measure 68 → 62ch; profile footnote capped at 60ch; category sidebar sticky; `text-wrap: pretty` on list items; themed text selection and `accent-color`.

Verification: production 81/81, staging 81/81, fixtures 12/12; CLS 0.000 (390 and 1440 px, home/directory/profile).

### Follow-up: body font
Inter replaced with **Atkinson Hyperlegible Next** (variable, self-hosted via `@fontsource-variable/atkinson-hyperlegible-next` 5.3.0; Manrope kept for headings). Metric-matched `Atkinson Fallback` (Arial: size-adjust 98.13%, ascent 100.27%, descent 32.2%, computed with fontTools) keeps CLS at 0.000. Detector `overused-font` finding cleared; only the intentional, pausable `marquee` warning remains. Tests: 81/81 production, 81/81 staging, 12/12 fixtures.

---

## Audit 3 (after font, logo, OG and featured images) — 2026-11-29

Detector: source 0 findings; live build, 8 pages (/, /yono-games/, /yono-games/jaiho-win/, /blogs/, /blogs/how-indian-rummy-works/, /yono-games/category/rummy/, /contact/, /about/) at 1280×800 and 390×844. Playwright 81/81 (axe WCAG 2.2 A/AA on 14 routes), staging 81/81, fixtures 12/12, CLS 0.000.

| # | Dimension | Audit 2 | Audit 3 | Key finding |
|---|-----------|---------|---------|-------------|
| 1 | Accessibility | 4 | 4 | — (pausable marquee, alt text on featured images, decorative thumbs hidden from AT) |
| 2 | Performance | 4 | 4 | Featured images AVIF/WebP at 480–1600 px; article image eager + high priority, thumbnails lazy; CLS 0 |
| 3 | Theming | 3 | 3 | A few literal tints remain (`#f0f6f2` card wash, `#eef6f1` answer box, `#e3cd9b` notice border); light-only by design |
| 4 | Responsive | 4 | 3 | **Line length regressed after the font change**: 14 blocks at 87–93 chars/line on desktop |
| 5 | Implementation Integrity | 3 | 3 | Only the intentional, pausable `marquee` warning; `repeating-stripes-gradient` = the ledger motif (advisory) |
| **Total** | | **18/20** | **17/20** | **Good** |

### Findings
- **[P2] Measure too wide since Atkinson Hyperlegible Next** — `global.css` `--measure: 62ch` and page-level `max-w-[60ch]`/`[62ch]`/`[64ch]`. Atkinson's "0" is 11.0 px vs 8.3 px average lowercase at 17 px, so `ch` widths now hold ~88–92 characters. Affects profile body + footnote, article body, category "About this category", About page, directory intro. *Fix:* express measures in `em` (body ≈ 36em → ~72 chars) or reduce to ~54ch. *Command:* `/impeccable typeset`.
- **[P3] Literal tints outside tokens** — `theme.css` `.app-card` wash `#f0f6f2`, `.surface-tint` `#f9fbf8/#eef4ef`, `BlogLayout.astro` `.answer` `#eef6f1`, `global.css` `.notice` `#e3cd9b`. *Fix:* add `--color-tint-*` tokens. *Command:* `/impeccable polish`.
- **[P3] Em-dash density in body copy** (advisory, 11 on /blogs/ cards, 8 in one article). Owner-verified copy; leave unless editing. *Command:* `/impeccable clarify` (optional).

### Positive
- Logo, share cards (7 artwork, 8 category, 59 app, 15 article) and 15 featured images ship with no detector findings; article pages keep CLS 0 with a 16:9 hero image.
- Brand-safe imagery: no money/casino/brand marks; app cards use only approved icons with an explicit "not official" line.

### Recommended
1. **[P2] `/impeccable typeset`** — switch measures to `em` for the new font.
2. **[P3] `/impeccable polish`** — tokenise remaining tints.

### Audit 3 fixes applied (same day) — re-score 20/20

- **Measure (P2):** all body measures moved from `ch` to `em` (`--measure: 35em`; page widths 64ch→36em, 62ch→35em, 60ch→34em, 56ch→32em, footer 46ch→27em) so lines stay ~72–75 characters in Atkinson Hyperlegible Next. Detector `line-length`: 14 → 0.
- **Tints (P3):** new `@theme` tokens `--color-tint`, `-tint-2`, `-tint-3`, `-tint-hover`, `-select`, `-primary-hi`, `-gold-hi`, `-gold-line`, `-warn-line`, `-warn-strong`, `-error`, `-mint-soft`; no literal hex left in theme.css, global.css components, BlogLayout, Footer or Logo.
- **Em dashes (P3):** punctuation only, wording unchanged except "which is" in one sentence. Source citations now read "Title, Publisher. Accessed …"; correction note, blog-index lede, 8 article descriptions and the look-alike article body. Detector `em-dash-overuse`: 11 pages → 0. Four descriptions were quoted in front matter so the new colons parse.
- Detector (23 pages × 2 viewports): only the intentional, pausable `marquee` and the ledger-motif `repeating-stripes-gradient` advisory. Source scan: 0. Tests 81/81 production, 81/81 staging, 12/12 fixtures; CLS 0.000.

| # | Dimension | Score |
|---|---|---|
| 1 | Accessibility | 4 |
| 2 | Performance | 4 |
| 3 | Theming | 4 |
| 4 | Responsive | 4 |
| 5 | Implementation Integrity | 4 |
| **Total** | | **20/20 — Excellent** |
