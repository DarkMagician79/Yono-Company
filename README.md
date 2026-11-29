# YonoCompany.com

Independent, mobile-first editorial directory of gaming applications that use the Yono name and related names.
Static Astro site deployed to Netlify. Not affiliated with YONO SBI or the State Bank of India.

The master specification is [YonoCompany-Final-Implementation-Plan.md](YonoCompany-Final-Implementation-Plan.md).
Current status, test results and publication blockers: [reports/launch-readiness.md](reports/launch-readiness.md)
(Phase 2). Phase 1 handoff: [reports/IMPLEMENTATION-REPORT.md](reports/IMPLEMENTATION-REPORT.md).

## Stack

| Layer | Package (installed version) |
|---|---|
| Framework | Astro 7.4 (static output, `trailingSlash: 'always'`) |
| Language | TypeScript 6 strict (`astro check`) |
| Styling | Tailwind CSS 4.3 + CSS custom properties (`src/styles/global.css`) |
| Fonts | Manrope + Inter variable, self-hosted via `@fontsource-variable/*` |
| Content | Astro content collections with Zod schemas (`src/content.config.ts`) |
| Search | Pagefind 1.6 (index built after `astro build`) |
| Images | sharp 0.35 (`scripts/audit-assets.mjs`) |
| Tests | Playwright 1.65 + axe-core |
| Hosting | Netlify (`netlify.toml`), Netlify Forms for contact |

No database, CMS, analytics or client framework. Shipped JavaScript is about 1 KB per page (menu, directory filters, form validation).

## Commands

```bash
npm ci                    # install from lockfile (Node ≥ 22.12)
npm run dev               # local dev server
npm run build             # production: validate content → astro check → build → Pagefind → validate dist/
npm run build:preview     # staging: drafts visible, every page noindex, robots Disallow: /
npm run test:fixtures     # builds fictional fixtures into dist-fixture/ and asserts published-content paths
npm test                  # Playwright suite against dist/ (production mode)
npm run test:preview      # preview build + Playwright in preview mode
npm run launch:check      # publication readiness report (exit 1 while blockers remain)
npm run audit:assets      # re-audit icons/ and regenerate public/images/apps/ + reports
npm run scaffold:apps     # create draft records for new icon groups (never overwrites)
npm run apply:research    # merge scripts/research-data.mjs (research ledger) into app records
npm run reports           # regenerate data-driven reports (inventory, research, keyword map, content and asset audits)
node scripts/generate-images.mjs   # brand assets, favicons, OG cards (re-run after adding articles)
node scripts/screenshots.mjs "/,/yono-games/" "375,1440"   # needs a running `astro preview`
```

First-time Playwright setup: `npx playwright install chromium`.

## Content model and publishing gate

- **Apps**: one JSON file per app in `src/content/apps/<slug>.json`; filename = slug. Schema in `src/content.config.ts`.
  `status` is `draft` → `review` → `published`. Only `published` records appear on the public site, in search, sitemap and llms.txt.
  The schema refuses to build a `published` record without a summary, sources, `lastVerified`, `dateModified`,
  `reviewedBy`, at least one verified category, and a disclosed `networkRelationship`.
  Every feature, permission, version and risk entry must cite a `sourceIds` entry that exists in `sources`.
- **Icons**: `iconAsset` points to a slug in `src/data/asset-manifest.json`. Icons display publicly only when `iconApproved: true`
  (identity and usage rights confirmed); otherwise a monogram is shown. Blocked artwork can never be referenced.
- **Categories**: defined in `src/lib/categories.ts`. A category page is built once it has a visible profile and becomes
  indexable at `CATEGORY_INDEX_MIN` (3) published profiles. `candidateCategories` (guessed from names) is used only in preview builds.
- **Articles**: Markdown in `src/content/blogs/`. `published` requires `reviewedBy`. Each needs an OG card
  (`node scripts/generate-images.mjs`).
- **Owner facts**: `OWNER` in `src/config/site.ts`. Fields stay `null` until the owner supplies verified values.

### To publish an app profile

1. Research the app; add `sources` (URL, title, publisher, type, date you read it, what it supports).
2. Fill only fields a source supports; leave the rest `null`/`unknown`. Write an original `summary` (≥ 80 chars).
3. Set verified `categories`, `networkRelationship`, `lastVerified`, `dateModified`, `reviewedBy`.
4. Set `iconApproved: true` only after identity and rights are confirmed.
5. `status: "published"` → `npm run build` → review → deploy.

## Asset pipeline

`icons/` holds the owner's originals and is never modified. `npm run audit:assets` produces:

- `reports/asset-audit.json`: every file with dimensions, format, alpha, SHA-256 and a perceptual hash
- `reports/asset-duplicates.md`: naming collisions, byte-identical files, near-duplicate artwork, review notes
- `src/data/asset-manifest.json`: slug → optimised variants
- `public/images/apps/<slug>-{64,128,256}.webp`: WebP copies, never upscaled, alpha kept

Human review decisions (re-filing a misnamed file, blocking unusable artwork) go in `scripts/asset-aliases.json`.

## SEO and structured data

- `src/components/SEO.astro` + `src/lib/seo.ts`: title, description, canonical, robots, Open Graph and Twitter tags.
- `src/lib/schema.ts` + `src/components/Schema.astro`: JSON-LD `@graph` with stable `@id`s (Organization,
  WebSite, WebPage/CollectionPage/AboutPage/ContactPage/Blog, ItemList, BreadcrumbList, Mobile/SoftwareApplication,
  BlogPosting). No ratings, reviews, offers or prices are ever generated.
- `src/lib/routes.ts` is the single registry of indexable URLs, feeding `/sitemap.xml` and `/llms.txt`.
- `/robots.txt` allows search crawlers and opts out GPTBot (training). **Owner to confirm.** `/search/` stays crawlable so its noindex is seen.

## Deployment (Netlify)

`netlify.toml` sets the build (`npm run build`, publish `dist`, Node 22), staging builds for deploy previews and branch
deploys, a www → apex 301, security headers (CSP without `unsafe-inline` scripts; tested in `tests/csp.spec.ts`) and caching.
HSTS is intentionally not set; add it only with owner approval. Contact submissions use Netlify Forms (enable form detection).

## Research sources policy

Research uses each app's own website and discovery directories (ProSafeBet.com); Google Play is excluded by owner instruction.
Website statements are stored as claims (`statedOperator`, labelled business model) with `app-website` / `directory`
source types, which render as plain text, never links. A directory listing alone can never publish a profile.

## Environment

See `.env.example`. `INCLUDE_DRAFTS=true` builds the noindexed staging preview (never set it in production).
`GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` and `GA4_MEASUREMENT_ID` are optional; GA4 loads only after visitor
consent and also needs the CSP extension described in `netlify.toml`.
