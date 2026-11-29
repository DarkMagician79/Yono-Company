# Visual / Mobile Review (staging build, Playwright Chromium)
Screenshots: D:\Yonocompany\reports\ui-audit\visual\ ({page}-{320|375|414|768|1440}-{fold|full}.png, plus home-375-menu-open, directory-375-filters, directory-375-cards).

## Above the fold at 375x812 (staging banner 88px + header 68px = 156px chrome)
- Home: eyebrow, H1 (3 lines), intro, search box + Search button, text links. Primary CTA (search) visible. Good.
- Directory: breadcrumb, H1, 6-line intro, 5-line disclaimer paragraph. NO app and no search visible; filter panel starts ~y=770, first card at y=1355 (1.7 screens down).
- Spin Gold: icon, tags, H1, "Visit website" CTA and referral disclosure all visible. Best page.
- Blog: breadcrumb wraps to 2 lines (orphan "/" at line start), 3-line H1, byline, "Short answer" box begins at fold. OK.
- About: breadcrumb, H1, intro. Fine, text only.
- At 320 the banner/H1 push content ~45px lower (home H1 wraps to 5 lines, 182px tall).

## Findings
- Horizontal overflow: none on any page/width (scrollWidth == clientWidth everywhere).
- Body font 17px, H1 30px on mobile: readable. Line lengths fine.
- Wasted space: staging banner is 3 lines (~88px, 11% of screen) - staging only, but inflate; breadcrumb row + h1 offsets; directory header (intro + disclaimer ~ 450px) pushes content down; five stacked full-width filter controls (~430px) before first card.
- Directory card: 255px tall + 12px gap = 267px pitch; 84 cards -> page height 23.8k px at 375 (24.8k at 320). Roughly 3 cards fit per 812px screen when scrolled to the list (2.3 after chrome); 0 on initial load.
- Each card has two full-width buttons (Visit website outline + View details solid) + "Referral link" note: heavy and repetitive x84.
- Tap targets (<44px): inline text links at ~23px tall in the directory (card titles are 23px-high links, 36-110px wide), breadcrumb links 24px tall, tag chips 26px, citation markers "[1]" 15x15, footer links 40px (near-OK), "Send a correction" 18px high on 375, inline body links 18-20px. Header buttons (search/menu) are 44x44: OK. Card title links stacked at 267px apart so not crowded; tag chips 26px tall with ~8px gaps are the crowded set. Citation [1] markers 15px are the worst.
- Home has ~33 sub-44px links; mostly inline text and card-title lists (home card lists with 23px-high rows spaced 267px apart = fine, but "Yono Rummy Games" style lists at 26px rows).
- Header/menu: logo + search icon + hamburger (44px each); menu opens inline below header (Home, Yono Games, About, Contact Us, Blogs), 44px rows, active state marked, close X shown. Usable. Note menu pushes content (no overlay), no Search entry in menu (separate icon), no Privacy/Disclaimer.
- Layout shift: observed CLS ~0.20 on every page at 375 and 768 (about page measured): <main> jumps (y 366->133) at ~55ms, i.e. content painted before the header/CSS settles; plus a second shift of ~0.05 where header grows 64->88px (staging banner wrapping when web font swaps in). Fonts: Manrope and Inter variable, font-display swap, so text reflows on load. Desktop 1440 CLS 0.002-0.009 (fine). Images have width/height attributes (no missing dims). Could be partly a headless/local-timing artifact, verify with production build + throttling.
- Faint repeating horizontal stripes visible in page background in all mobile screenshots (decorative pattern; slightly noisy behind text).
- Tablet 768 / desktop 1440: directory is 2 -> 4 column card grid at 1440 (7.2k px) and 2 col at 768 (12.3k px). Mobile is the only single column.

## Directory: 2-column mobile grid
Current: 267px pitch -> ~3 cards/screen, ~23.8k px total. At 375 a 2-col grid gives ~165px wide cards. Current card content (icon + name + 3 chips + status + 2 buttons + note) will not fit in 165px; with a compact card (icon 48px, name, 1-2 chips, status line, single "View details" button, referral CTA moved to detail page or small text) ~190-210px tall -> 4 rows x 2 = ~8 cards per screen (2.7x), total height ~9-10k px (-60%). At 320 cards are 140px wide: use 2 cols only >=360px or shrink chips.

## Top 10 fixes (ranked)
1. Directory: 2-col compact card grid on mobile (+ drop one of the two buttons; make the whole card the link).
2. Directory: put search/filters first, collapse the 5 filters behind a "Filters" disclosure or sticky bar; move the long intro/disclaimer text below or into a collapsible (first card currently at y=1355).
3. Fix CLS (~0.2): reserve header/banner height, ensure CSS is inline/blocking, preload Manrope/Inter subsets and use size-adjusted fallback fonts so the banner/header don't resize.
4. Add pagination / "load more" or virtualized chunks: 84 cards = 24k px of scroll on mobile.
5. Increase small tap targets: card titles, breadcrumbs, tag chips, inline links to >=44px hit area (padding or min-height); citation [1] markers 15px -> 24-44px.
6. Shrink or make the staging banner single-line / dismissible on mobile (88px, 11% of viewport).
7. Directory H1 area: shorten intro to 2 lines and surface count + search in the fold ("84 apps" + search box).
8. Breadcrumb: truncate long page titles (blog) to one line and avoid orphan separator wrap.
9. Header menu: add Search/Privacy/Disclaimer entries or make menu an overlay so content does not jump; keep search icon labelled.
10. Remove/soften striped background pattern behind text and tighten spacing between sections on 320px (H1 5-line wrap on home; reduce H1 to ~26px at <=340px).
