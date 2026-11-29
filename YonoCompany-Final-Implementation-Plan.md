# YonoCompany.com — Final Website Implementation Plan

**Audience:** Claude / implementation developer  
**Domain:** https://yonocompany.com/  
**Status:** Approved architectural direction; application facts, exact asset inventory and keyword metrics require verification.  
**Project root:** `D:/Yonocompany/` (on the owner's Windows machine; discover actual working directory before modifying files).

## 1. Mission and non-negotiable requirements

Build a production-ready, mobile-first informational gaming application directory covering Yono Games, Yono Rummy, Yono 777 and related application names. YonoCompany is not affiliated with YONO SBI, State Bank of India or any financial institution. Do not imply common ownership, official publisher status, endorsement or a verified relationship between listed apps unless evidence supports it. The operator's actual network relationships must be documented before publication.

This is an editorial information website, not a gaming transaction platform. Distinguish offline entertainment applications from real-money gaming applications where verified; do not disguise the latter as casual games. No deposits, payment flows, signup funnels, fabricated reviews, invented user counts, APK mirrors, or unverified download links. Do not invent app details, ownership, availability or safety claims. Use neutral information and appropriate risk context when relevant.

The site must have a deliberately designed, professional human-authored visual identity. No generative imagery, generic AI landing-page composition, fake testimonials or decorative casino-style effects. Use existing icon assets, original typography-led layouts, hand-authored CSS/SVG, and genuine screenshots where authorized.

Primary navigation in this order: **Home | Yono Games | About | Contact Us | Blogs**. Mandatory footer: **Privacy Policy | Disclaimer | Terms and Conditions**. Add Editorial Policy as a recommended trust page.

## 2. Implementation sequence for Claude

1. Inspect the repository, installed tooling, existing pages and `icons/` folder. Report the actual files, duplicates, unknowns and any conflicting code. Do not delete or overwrite source assets.
2. Set up or adapt the architecture below. Preserve working functionality; do not replace an existing framework blindly. Use the current stable compatible dependency versions and commit the lockfile.
3. Implement the shared layout, responsive design system, navigation, footer, SEO utilities and content validation before generating pages.
4. Create the directory data manifest from actual icons, then populate only independently supported facts. Build category/profile routes and editorial pages from structured collections.
5. Implement metadata, structured data, search, sitemap, robots directives, policies and contact handling.
6. Run production builds, test routes and mobile layouts, validate metadata and schema, and report unresolved publication blockers. Never report an unexecuted test as passed.

Deliver working source code, not just mockups or a proposal. Use placeholder content only in development, explicitly marked as such; do not publish placeholder pages.

## 3. Technology stack

| Layer | Choice | Requirement |
|---|---|---|
| Framework | Astro, static output | Prerender all public editorial and directory content to HTML |
| Language | TypeScript strict mode | Typed components, data and utilities |
| Styling | Tailwind CSS + custom CSS variables | Custom design, not generic component presets |
| Content | Astro Content Collections, Markdown/MDX and structured JSON/YAML | Build-time schema validation using the supported Astro/Zod API |
| Search | Pagefind | Build index after Astro build; enhance progressively |
| Interactivity | Vanilla JS / Astro islands only as needed | No site-wide React hydration |
| Icons | Lucide SVG + existing application artwork | Accessible labels where needed |
| Images | Astro image pipeline / Sharp | Responsive WebP/AVIF where suitable; retain source originals |
| Hosting | Netlify | Static deployment, deploy previews, redirects and headers |
| DNS | Cloudflare | DNS and optional proxy/CDN, avoid conflicting caches |
| Contact | Netlify Forms or existing secure backend | Server-side validation, spam prevention; verify actual submission |
| Testing | Playwright, Astro check, Lighthouse, axe-core | Automated route, SEO, usability and accessibility checks |
| Monitoring | Search Console, Bing Webmaster Tools, optional GA4 | Analytics only with appropriate disclosures and consent controls |
| Version control | Git / GitHub | Lockfile, README, environment example, no secrets |

No database, authentication, paid API or CMS is necessary at launch. Introduce one only if editorial workflow requires it.

## 4. Routes and indexation

| URL | Purpose | Indexation |
|---|---|---|
| `/` | Brand and directory introduction | Index |
| `/yono-games/` | Master application directory | Index |
| `/yono-games/category/[slug]/` | Verified category collection | Index only with substantial unique content |
| `/yono-games/[slug]/` | Verified individual application profile | Index only after editorial approval |
| `/about/` | Operator, purpose, methodology and independence | Index |
| `/contact/` | Inquiries, corrections and rights requests | Index |
| `/blogs/` | Editorial knowledge center | Index |
| `/blogs/[slug]/` | Original educational articles | Index after approval |
| `/privacy-policy/` | Actual data practices | Index |
| `/disclaimer/` | Scope, affiliation and information limitations | Index |
| `/terms-and-conditions/` | Actual site usage terms | Index |
| `/editorial-policy/` | Verification and correction process | Index |
| `/search/` | Internal search if separate page is needed | Noindex |
| `/404.html` | Custom error page | HTTP 404, exclude from sitemap |

Reserve `category/` to prevent app/category slug collisions. Search/filter query parameters must not create an unlimited number of crawlable index pages; use the clean directory URL as canonical for equivalent filtered views, and noindex standalone search results. Do not block a URL in robots.txt if a crawler needs to see its noindex directive. Use HTTPS, non-www canonical host, consistent trailing slashes and permanent redirects for alternate URLs. Verify actual response codes.

## 5. Keyword map and editorial priorities

The following are qualitative keyword targets, not measured traffic forecasts. No search volume or difficulty scores have been verified. The reference site `https://prosafebet.com/` could not be fully inspected during the preliminary study; use it as a discovery lead, not as evidence of ownership or a source to copy. Validate with Google Keyword Planner/Trends and Search Console when access becomes available. Do not claim volume metrics without evidence.

| Page cluster | Primary target | Secondary / question targets |
|---|---|---|
| Home | Yono Company, YonoCompany | What is YonoCompany, Yono gaming information, Yono Games network |
| Directory | Yono Games, All Yono Games | Yono Games list, Yono game apps, Yono applications, Yono Games directory, Yono Games India |
| New/classic collections | New Yono Games / old Yono Games | Recently listed applications, application update history; only if supported by dates |
| Categories | Yono Rummy Games, Yono Arcade Games, Yono Slots Games, Yono Spin Games, Yono 777 Games, Yono Offline Games | Game types, Android compatibility, category definitions |
| App profiles | Exact verified app name (e.g. Yono Rummy, Yono 777, Yono VIP, Yono Arcade) | What is [app], [app] features, publisher, platform, version, availability |
| About | About YonoCompany | Who operates YonoCompany, editorial methodology, affiliation |
| Blogs | Yono Games information and guides | App identification, game mechanics, permissions, version history, comparisons |
| Brand clarification | Yono Games vs YONO SBI | Is Yono Games connected to SBI? Explain accurately without targeting banking login or financial-service queries |

Assign one primary intent per URL. Merge overlapping topics rather than creating near-duplicate pages. Do not target bonus, deposit, winning, payout or download queries as acquisition funnels. Avoid keyword stuffing, doorway pages, copied competitor descriptions, bulk thin pages, fake freshness and unsupported superlatives. Use year modifiers only when the content is genuinely date-specific and maintained. Use Indian English (`en-IN`) as the initial editorial locale; no fake local offices or translated pages.

## 6. Existing icon inventory and asset pipeline

The owner already has an `icons/` folder. The provided screenshot shows approximately 90 files (not 90 verified unique applications). Use the actual folder as the source of truth. Preliminary visible names include:

- Yono: Yono Games, Yono Rummy, Yono 777, Yono VIP, Yono Arcade, Yono Slots.
- Diwa: Diwa777, DiwaAce, DiwaBonus, DiwaFun, DiwaGame, DiwaKing, DiwaLucky, DiwaOK, DiwaPlay, DiwaRummy, DiwaSlot, DiwaSpin, DiwaTop, DiwaVIP, DiwaWin, DiwaWow, DiwaX.
- Jaiho: Jaiho 777, Jaiho Arcade, Jaiho Play, Jaiho Rummy, Jaiho Slot, Jaiho Spin, Jaiho Win, Jaiho91.
- Rummy: 123 Rummy, ABC Rummy, Boss Rummy, Cash Rummy, Game Rummy, Gogo Rummy, Hi Rummy, Ind Rummy, INR Rummy, Joy Rummy, Love Rummy, Max Rummy, Money Rummy, OK Rummy, Rumble Rummy, Rummy 91, Rummy Ludo, Rummy Zip, Rummy77, Rummy888, Spin Rummy, Top Rummy, VIP Rummy, Win Rummy.
- Other visible names: 101z, 567 Slots, 777Game, 789 Jackpot, Bet 213, Bingo 101, Club INR, Good Slots, Hindi777, Ind Bingo, Ind Club, Ind Slots, Jeet Spin, Maha Games, MBM Bet, Neta VIP, Rush Gala, Saga Slots, Share Slots, Slot Spin, Slots Winner, Spin 101, Spin 777, Spin Crush, Spin Gold, Spin Lucky, Spin Winner, Yes Spin, YN777.

This is a screenshot-derived candidate list, not a complete verified catalog or a statement that these apps share ownership. Check spelling from real files and credible sources.

Create `scripts/audit-assets.mjs` to enumerate actual files, dimensions, extensions, SHA-256 and optional perceptual hashes. Produce `reports/asset-audit.json` and a human-readable duplicate report. Review apparent duplicates: Jaiho 777 variants, Jaiho Arcade/Jaiho-Arcade, Jeet Spin/Jeetspin, Rush Gala/Rush-Gala, Spin Rummy variants, randomly named Love Rummy icon. Yono Games/Rummy/Slots appear to share similar artwork; do not assume they are genuine icons or merge app identities. Never silently overwrite slug collisions.

Create optimized copies under `public/images/apps/` or imported assets under `src/assets/apps/`, using lowercase hyphenated slugs and explicit dimensions. Retain originals. Prefer WebP, preserve alpha, do not upscale low-resolution originals. Generate 64/128/256px variants where useful. Verify usage rights and identity before public display. Use a neutral monogram fallback if an icon is missing or not approved. Adjacent app name can make an icon decorative (`alt=""`); otherwise use descriptive alt text.

### Remaining assets

| Asset | Specification |
|---|---|
| YonoCompany primary logo and brand mark | Original vector SVG, light/dark variants |
| Favicon | SVG plus ICO fallback, 180px Apple touch PNG |
| Category icons | 8–10 consistent hand-authored or licensed SVGs |
| Hero | Typography-led CSS/SVG, no generated hero artwork; optional desktop 1920×720 and mobile 780×960 assets only if necessary |
| Application screenshots | Authentic, authorized, 3–5 per app where available, retain aspect ratio; redact personal data |
| Open Graph templates | 1200×630, readable text, consistent brand |
| Editorial cover template | 1200×675, original/authorized visuals |
| Author portraits | Real authors only, optional; never fabricated |
| Figma/design tokens | Mobile and desktop layouts, typography, colors, spacing, states |

## 7. Data model and publishing gate

Use one content collection as the source of truth for profiles, directory cards, metadata and schema. Example record (illustrative draft, not verified facts):

```json
{
  "id": "yono-rummy",
  "slug": "yono-rummy",
  "name": "Yono Rummy",
  "aliases": [],
  "categories": [],
  "summary": null,
  "publisher": null,
  "packageName": null,
  "operatingSystems": [],
  "version": null,
  "releaseDate": null,
  "availability": "unknown",
  "businessModel": "unknown",
  "networkRelationship": "unknown",
  "icon": null,
  "screenshots": [],
  "features": [],
  "permissions": [],
  "relatedAppIds": [],
  "sources": [],
  "lastVerified": null,
  "dateModified": null,
  "status": "draft"
}
```

Source records should include URL, title, publisher/source type, accessed date and the specific fact supported. Track source conflicts rather than resolving them by guesswork. Availability enum: available, unavailable, unknown; business model enum: offline, free-to-play, real-money, mixed, unknown (adapt if necessary). Keep factual unknowns null or unknown. Never infer real-money status from an icon/name alone. Validate unique IDs/slugs, approved assets, valid URLs/dates, source references and related IDs. Published profiles require a meaningful original summary, verified identity, supporting sources and actual review date. Unknown fields display as “Not verified” or are omitted. Drafts must be excluded from public routes, search and sitemap.

## 8. Page templates and content optimization

### Home

H1: YonoCompany — Yono Games Information & Application Directory. Introduce the independent editorial purpose in plain language; include search, directory preview, categories, recently verified updates, selected guides, concise FAQ and footer. Do not display invented app totals; derive totals from published records.

### Yono Games directory

H1: Yono Games Directory. Search by name/alias; filter by verified category/platform/status; alphabetical sorting; clear filters; accessible empty state; link each card to a public profile. Render initial cards and links in HTML before JS. Mobile list or two-column grid, desktop 3–4 columns depending on width. Use pagination with crawlable links if volume warrants it. Never require infinite scroll for discovery.

### Application profile

H1: exact application name. Opening direct answer: what is known, scope and identity. Include a compact facts table, documented features, platform/availability, screenshots when authorized, permissions/privacy context, version history if known, relevant risks, related profiles, FAQ only when genuinely useful, sources, author/reviewer and last verified date. Avoid generic text shared across profiles. Distinguish app developer from directory publisher.

### About / Contact / policies

About: actual operator, purpose, editorial methodology, relationships, corrections, independence from SBI. Contact: name, email, subject, optional app name, inquiry category, message, privacy acknowledgment, spam protection; only display verified contact information. Policies must reflect actual hosting, forms, analytics, retention, cookies and business relationships; use owner-approved facts. Do not publish invented addresses, legal entities or boilerplate assurances. Editorial policy: sourcing hierarchy, updates, corrections, conflicts of interest and commercial disclosure.

### Blog

Start with original educational articles: what Yono Games are; how the directory verifies apps; Yono Games vs YONO SBI; application naming and ownership; Android package names; APK files; app permissions; application updates; why listings disappear; app clones; offline vs online games; game mechanics (rummy, carrom, arcade); privacy and security; how to report incorrect listings. Build dedicated app guides only if substantially different from the app profile. Each article has author, published/modified dates, sources, descriptive headings, a direct answer, internal links and an editorial review. No arbitrary word-count quota; answer intent completely without padding.

### Internal links

Home -> directory -> categories -> profiles; profiles -> relevant category and related verified profiles; articles -> relevant profiles and supporting guides. Use descriptive anchors, breadcrumbs and ordinary `<a href>` links. No orphan indexable pages. Avoid repetitive exact-match anchor stuffing.

## 9. Metadata specification

Create centralized `SEO.astro` and typed `seo.ts` utilities. Every indexable page must have a unique title, description, absolute canonical URL, Open Graph metadata, social card metadata and appropriate JSON-LD. Escape all user/content values safely. Use canonical page URLs consistently across schema and social metadata. Set `<html lang="en-IN">` and responsive viewport. Do not use meta keywords.

| Route | Title example | Description intent |
|---|---|---|
| Home | Yono Company – Yono Games Information & App Directory | Explore YonoCompany's gaming application directory, profiles, categories, guides and updates. |
| Directory | All Yono Games – Application Directory | Browse Yono-related application profiles by name and category, with sourced information and availability details. |
| App | [App Name] – Application Information & Features | Unique verified summary of the specific app; no unsupported claims. |
| Category | [Category] – Yono Games Directory | Explain category and actual listed applications. |
| About | About YonoCompany – Gaming Information Platform | Explain website purpose and editorial methodology. |
| Contact | Contact YonoCompany – Inquiries & Corrections | Contact for questions, corrections and rights requests. |
| Blogs | Yono Games Blog – Guides & Updates | Original informational guides and updates. |
| Article | [Article Title] | Specific answer and scope of article. |
| Policy | [Policy Name] – YonoCompany | Accurate description of policy. |

Aim for concise, readable titles (~50–65 characters where natural) and descriptions (~120–160 characters where useful); these are guidelines, not ranking rules or hard limits. Google may rewrite snippets. Do not claim the list is complete until coverage is documented.

```html
<title>Yono Company – Yono Games Information &amp; App Directory</title>
<meta name="description" content="Explore YonoCompany's gaming application directory, app profiles, categories, guides and updates.">
<link rel="canonical" href="https://yonocompany.com/">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="YonoCompany">
<meta property="og:title" content="Yono Company – Yono Games Information &amp; App Directory">
<meta property="og:description" content="Explore gaming application information, categories and guides.">
<meta property="og:url" content="https://yonocompany.com/">
<meta property="og:image" content="https://yonocompany.com/images/og/home.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="YonoCompany gaming application directory">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="YonoCompany – Gaming Application Directory">
<meta name="twitter:description" content="Explore gaming application information, categories and guides.">
<meta name="twitter:image" content="https://yonocompany.com/images/og/home.png">
<meta name="theme-color" content="#123D32">
```

Generate social images before referencing them; use article-specific dates and authors where accurate. No fabricated social handles. Add hreflang only if equivalent localized pages exist. Use noindex for preview/draft/search routes as appropriate; password-protect staging when possible.

## 10. Structured data (JSON-LD)

Implement typed `schema.ts` generators, rendered server-side via `Schema.astro`. Use a consistent `@id` graph; serialize safely (escape `<` in embedded JSON). Markup must match visible page content. Do not invent legal identities, ratings, reviews, prices, offers, ownership or dates.

| Page | Schema |
|---|---|
| Home | WebSite, WebPage, Organization (actual site publisher) |
| Directory/category | CollectionPage, ItemList, BreadcrumbList |
| Profile | WebPage, SoftwareApplication or MobileApplication when appropriate, BreadcrumbList |
| About | AboutPage |
| Contact | ContactPage |
| Blog index | Blog / CollectionPage |
| Article | BlogPosting, Person or actual author Organization, BreadcrumbList |
| Policy | WebPage |

Homepage example (logo path must exist and operator identity must be confirmed):

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {"@type":"Organization","@id":"https://yonocompany.com/#organization","name":"YonoCompany","url":"https://yonocompany.com/","logo":{"@type":"ImageObject","url":"https://yonocompany.com/images/brand/logo.png"}},
    {"@type":"WebSite","@id":"https://yonocompany.com/#website","url":"https://yonocompany.com/","name":"YonoCompany","alternateName":"Yono Company","inLanguage":"en-IN","publisher":{"@id":"https://yonocompany.com/#organization"}},
    {"@type":"WebPage","@id":"https://yonocompany.com/#webpage","url":"https://yonocompany.com/","name":"Yono Company – Yono Games Information & App Directory","isPartOf":{"@id":"https://yonocompany.com/#website"},"inLanguage":"en-IN"}
  ]
}
```

For application profiles: the page has `mainEntity` pointing to the app `@id` (e.g. canonical URL + `#app`), app name and verified description, category, supported OS, version, image/screenshot and actual app publisher only if known. The profile's URL identifies the editorial page; do not represent it as the developer's official product URL. Do not use directory Organization as the app author without evidence. For ItemList use actual visible ordered entries with position and canonical profile URL. For BreadcrumbList use visible breadcrumb trail with positions. For articles include headline, image, author, datePublished/dateModified, publisher and mainEntityOfPage.

FAQ sections are useful for readers; FAQPage markup is optional and must match visible questions/answers. Do not promise Google FAQ rich results (eligibility is restricted). SoftwareApplication rich-result eligibility has separate required properties; valid Schema.org markup alone does not guarantee it. Never fabricate properties to pass a rich-results test. Validate with Schema Markup Validator and Google Rich Results Test; document legitimate eligibility limitations.

## 11. SEO, AEO and GEO engineering

### SEO

- Prerender complete semantic HTML; one meaningful H1 per page, logical headings, accessible landmarks, descriptive titles, canonical URLs and internal links.
- Generate sitemap automatically from approved canonical indexable routes, not drafts, search results, redirects or 404 pages. Use truthful lastmod only when known. Verify the actual generated sitemap URL (Astro integration may emit `sitemap-index.xml`).
- Maintain consistent HTTPS redirects, useful 404s, image dimensions, lazy loading below fold, appropriate image prioritization above fold, compression and caching.
- Avoid cloaking: users and crawlers receive equivalent content. No hidden gestures, hidden keyword blocks or device-specific deceptive redirects.
- Submit sitemap to Search Console/Bing after production verification. Monitor indexing, canonical selections, query impressions, CTR and errors.

### AEO

Use natural question headings where helpful, answer directly in the opening paragraph, then provide evidence and nuance. Use factual tables, concise definitions, ordered steps for educational topics, and explicit unknowns. Keep answers self-contained, readable on mobile and supported by accessible HTML. FAQ content should answer actual reader questions rather than repeat keyword variants.

### GEO

Use consistent entity names and stable URLs, clear distinctions among operator, publisher and app, source citations close to claims, authentic authorship, transparent review dates and original verifiable facts. Make key content available without JavaScript, logins or clicks. No special AI schema or file guarantees AI citations. Do not manufacture statistics or citations for generative-search visibility. Track identifiable referral traffic and periodically audit whether generated answers accurately describe the site, without promising inclusion.

Example robots.txt (proposed training opt-out; confirm with owner):

```text
User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Disallow: /

Sitemap: https://yonocompany.com/sitemap-index.xml
```

Adjust sitemap path to actual build output. Search crawling and model-training crawling are separate choices. Do not blanket-block Googlebot or Bingbot. Optional `llms.txt` can summarize public pages with canonical links; it is experimental and not a ranking prerequisite. No private or draft content in it.

### Reference documentation (verify current requirements before implementation)

- Google Search Central: https://developers.google.com/search/docs
- Google AI features: https://developers.google.com/search/docs/appearance/ai-features
- Google structured data: https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- Software app markup: https://developers.google.com/search/docs/appearance/structured-data/software-app
- Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Schema.org: https://schema.org/
- OpenAI crawlers: https://platform.openai.com/docs/bots
- Astro: https://docs.astro.build/
- Pagefind: https://pagefind.app/docs/

## 12. Visual design and responsive behavior

Proposed brand palette (subject to owner design approval): forest #123D32, primary #196B55, off-white #F6F7F4, white #FFFFFF, ink #202923, muted gold #BDA171 used sparingly. Manrope headings and Inter body, self-host licensed WOFF2 files or use system fallback. Verify contrast; do not assume all palette combinations pass. Use CSS custom properties for spacing, colors, borders, radii and type scale. Keep design restrained, editorial and distinct from banking interfaces. Reference the usability of application catalogs and technical publications, without copying their artwork or layouts.

- 320–479px: single-column or compact two-column catalog when readable; mobile navigation disclosure, visible search and comfortably sized targets.
- 480–767px: flexible one/two columns; no horizontal overflow.
- 768–1023px: tablet layout with adaptive grids.
- 1024px+: desktop navigation, 3–4 column catalog, restrained max-width (~1200px); article text max-width ~70 characters.

Use responsive CSS rather than separate mobile pages; identical primary content on all devices. Use 44px target sizes where practical, keyboard navigation, skip link, focus styles, reduced-motion support, labeled inputs, appropriate contrast, and accessible menu state. Avoid autoplay, unnecessary sticky overlays, popups, generic gradients, oversized pill buttons, glassmorphism and excessive animation. The existing app icons provide visual interest. No fabricated app badges or “verified” labels without criteria.

## 13. Suggested source structure

```text
icons/                         # original owner assets, never overwrite
public/
  images/{apps,brand,og,screenshots,blogs}/
  favicon.svg
  robots.txt
src/
  assets/
  components/{Header,Footer,AppCard,AppSearch,Breadcrumbs,FAQ,SEO,Schema}.astro
  layouts/{BaseLayout,AppLayout,BlogLayout}.astro
  content/{apps,blogs}/
  content.config.ts
  pages/
    index.astro
    yono-games/index.astro
    yono-games/[slug].astro
    yono-games/category/[slug].astro
    blogs/index.astro
    blogs/[slug].astro
    about.astro
    contact.astro
    privacy-policy.astro
    disclaimer.astro
    terms-and-conditions.astro
    editorial-policy.astro
    404.astro
  lib/{seo,schema,applications}.ts
  styles/global.css
scripts/{audit-assets,validate-content,validate-build}.mjs
reports/
tests/
astro.config.mjs
netlify.toml
package.json
README.md
```

Adapt to actual Astro version and existing repository. Build Pagefind after static output is generated. Ensure generated search assets are deployed. Configure Netlify build command and publish directory to match actual output. Set caching for fingerprinted assets; avoid stale HTML or duplicate CDN behavior. Add tested security headers (CSP compatible with required scripts, X-Content-Type-Options, Referrer-Policy, framing restrictions) and avoid exposing secrets. Do not enable irreversible HSTS preload without explicit approval. Use environment variables for configuration and commit only examples.

## 14. Launch acceptance criteria

| Area | Acceptance test |
|---|---|
| Build | Clean install, type check and production build succeed with lockfile |
| Routes | All navigation and published routes work; no broken links; real 404; canonical redirects tested |
| Content | No placeholders on indexable pages; all published app facts sourced; no invented relationships |
| Assets | All referenced images exist; duplicates reviewed; originals preserved; rights verified |
| Metadata | Unique titles/descriptions, valid absolute canonicals, OG images return 200, no accidental noindex |
| Schema | JSON parses, correct page type, consistent IDs, matches visible facts; rich-result limitations recorded |
| Crawl | Sitemap contains only public canonical URLs; robots rules and staging exclusions tested |
| Search | Names/aliases, category filters, empty results, reset, keyboard navigation tested |
| Responsive | Test widths 320, 375, 390, 768, 1024, 1440px; no horizontal overflow |
| Accessibility | WCAG 2.2 AA target; automated axe scan plus keyboard and focus checks |
| Performance | Lighthouse mobile ≥90 target; LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at 75th percentile when field data exists |
| Contact | Real test submission, error/success states, spam controls, privacy disclosure |
| Security | HTTPS, no exposed secrets, no unsafe HTML injection, headers verified |
| Analytics | Actual owner-approved configuration and privacy controls; no invented measurement IDs |

Lighthouse lab scores are not field Core Web Vitals; report measured values and environment, and distinguish missing field data from failures. Target initial homepage transfer under 500KB and JS under 100KB compressed where feasible, without compromising necessary content. These are budgets, not guarantees.

## 15. Launch priorities and ongoing maintenance

Launch the five primary pages, policy/trust pages and a meaningful set of verified profiles first. The approximately 90 icon files do not create an obligation to publish 90 pages. Expand categories and articles only when supported by useful distinct content. Review source links and app availability periodically; update dates only after actual review. Use Search Console query data to refine content rather than publishing duplicate keyword variants. Maintain a correction log and remove or redirect obsolete pages appropriately.

### Owner inputs still required

- Actual repository and complete icon folder; screenshot alone cannot establish exact count, format, dimensions or duplicates.
- Actual site operator identity, network/publisher relationship evidence, commercial disclosures and verified contact address.
- Authorized app screenshots, asset usage rights and credible app-specific sources.
- Keyword search volume/difficulty data if quantitative prioritization is desired.
- Logo/design approval, domain/DNS/hosting access, contact backend and analytics/consent preferences.
- Complete ProSafeBet inventory if the owner wants to use it as a discovery reference; direct access was blocked in preliminary research.

### Claude final handoff report

After implementation, provide: repository changes; installed versions; route count and published/draft counts; asset audit findings; SEO/schema/sitemap outputs; actual build and test commands with results; mobile screenshots or test evidence if available; known defects; unresolved facts and owner decisions; deployment steps. Do not deploy to production or publish unverified claims without owner authorization. If an essential input is missing, implement the safe technical foundation and leave the affected content in draft rather than inventing data.
