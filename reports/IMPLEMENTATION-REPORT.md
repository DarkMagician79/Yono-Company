# YonoCompany — implementation handoff report

Date: 2026-11-29 · Specification: `YonoCompany-Final-Implementation-Plan.md`

## 1. Summary

The technical foundation is complete, built and tested. **The site is not ready to publish.** No application facts have
been verified, and the owner has not yet supplied operator identity, relationship disclosures or a governing jurisdiction.
In line with the plan ("leave the affected content in draft rather than inventing data"), all 84 app records and all
7 articles are unpublished. The production build therefore contains the five primary pages, four policy pages and the
utility pages, with honest empty states in the directory and blog.

The staging preview build (`npm run build:preview`) shows every draft profile, category page and article, all noindexed.
Use it for editorial review.

## 2. Repository changes

The starting directory contained only the plan and `icons/` (90 files). It was not a git repository. Nothing was
deleted or modified in `icons/`. Everything else is new:

| Path | Purpose |
|---|---|
| `astro.config.mjs`, `tsconfig.json`, `package.json`, `package-lock.json` | Astro static build, strict TS, scripts |
| `src/config/site.ts` | Site constants, navigation, `OWNER` facts (null until supplied), preview flag |
| `src/content.config.ts` | Zod schemas for apps and articles, including the publish gate |
| `src/content/apps/*.json` (84) | Draft app records scaffolded from the icon audit; all facts null/unknown |
| `src/content/blogs/*.md` (7) | Original, source-cited articles, `status: review` |
| `src/lib/{applications,categories,seo,schema,routes}.ts` | Data access, category definitions, metadata and JSON-LD generators, URL registry |
| `src/components/*` | SEO, Schema, Header, Footer, Logo, Icon, CategoryIcon, Breadcrumbs, AppIcon, AppCard, FAQ, Sources |
| `src/layouts/{BaseLayout,BlogLayout,DocLayout}.astro` | Shared layouts |
| `src/pages/**` | All routes in plan §4, plus `robots.txt`, `sitemap.xml`, `llms.txt`, `contact/thanks/` |
| `public/images/apps/` | 196 optimised WebP icon variants (originals untouched) |
| `public/images/{brand,og}/`, `public/favicon.*`, `apple-touch-icon.png` | Original hand-authored brand mark, Open Graph cards |
| `scripts/` | `audit-assets`, `scaffold-apps`, `generate-images`, `validate-content`, `validate-build`, `build`, `launch-check`, `screenshots` |
| `tests/` | Playwright specs, CSP test, fictional fixtures + assertions |
| `netlify.toml` | Build contexts, www→apex redirect, security headers, caching |
| `README.md`, `.env.example`, `.gitignore` | Documentation and config |

Not done, because it was not requested: `git init` / commits. Run `git init && git add -A && git commit` when ready.
`package-lock.json` is in place for the first commit.

## 3. Installed versions

astro 7.4.1 · tailwindcss / @tailwindcss/vite 4.3.5 · typescript 6.0.3 · @astrojs/check 0.9.12 · pagefind 1.6.0 ·
sharp 0.35.6 · @playwright/test 1.65.1 · @axe-core/playwright 4.14.1 · @fontsource-variable/manrope + inter 5.3.0 ·
cross-env 10.1.0 · @types/node 22 · Node 22.23.2.

## 4. Routes

| Build | HTML pages | Indexable | In sitemap |
|---|---|---|---|
| Production (`dist/`) | 12 | 9 | 9 |
| Staging preview | 110 (84 profiles, 8 categories, 7 articles …) | 0 | 0 |
| Fixture (`dist-fixture/`, fictional) | 17 | 14 | 14 |

Content counts: apps 0 published / 0 review / 84 draft; articles 0 published / 7 review.

## 5. Asset audit findings (`reports/asset-duplicates.md`)

- 90 image files (59 WebP, 21 JPEG, 10 PNG) → **84 name groups**. File count is not app count.
- **Byte-identical:** `Yono Games.webp` = `Yono Rummy.webp` = `Yono Slots.webp`. The artwork is a generic chat-bubble mark
  resembling a third-party messaging logo. **Blocked** for all three; they show monograms.
- **Mislabelled:** `Jaiho Win.webp` shows the "JAIHO ARCADE" wordmark (identical to Jaiho Arcade). **Blocked** for Jaiho Win.
- **Re-filed:** `at9zwghcmujmrj8fze1h.webp` shows "LOVE RUMMY" and is filed as an alternate of Love Rummy.
  `Jahio 777.webp` (filename typo) shows "JAIHO 777", but its artwork differs from `Jaiho 777.png`. Confirm which is current.
- **Same-name duplicates kept as alternates:** Jaiho Arcade / Jaiho-Arcade (identical), Rush Gala / Rush-Gala (identical),
  Jeet Spin / Jeetspin, Spin rummy / spin-rummy.
- `Jaiho Slot.webp` artwork reads "JAIHO SLOTS". Confirm the name.
- Not square: `Spin rummy.jpg` (714×672) and `VIP Rummy.png` (536×504), centre-cropped in variants. Low resolution:
  `MBM Bet.webp` (128px); only the 64/128 variants are generated.
- Many icons share one green and gold template. Similar artwork was **not** treated as evidence of shared ownership.
- No icon is `iconApproved`. Usage rights and identity are unverified for all.

## 6. SEO, schema and crawl outputs

- Every page has a unique title and description, an absolute canonical (`https://yonocompany.com/...`, trailing slash),
  Open Graph and Twitter tags with existing 1200×630 images, `lang="en-IN"`, a robots meta tag and exactly one H1.
  This is enforced by `scripts/validate-build.mjs` on every build.
- JSON-LD `@graph` with stable `@id`s: Organization + WebSite on all pages; WebPage, CollectionPage + ItemList +
  BreadcrumbList, AboutPage, ContactPage, Blog, BlogPosting, and Mobile/SoftwareApplication (published profiles only;
  no `url`, rating, review or offer). `<`, `>` and `&` are escaped.
- `/sitemap.xml` (custom endpoint, not `sitemap-index.xml`) lists only indexable canonical URLs. `lastmod` is emitted
  only where a real date exists.
- `/robots.txt` allows all crawlers, opts out GPTBot and references the sitemap. The preview build disallows everything.
- `/llms.txt` lists published pages only.
- Rich-result limitation: SoftwareApplication rich results also require rating/review and offer data. These are
  deliberately never generated, so profiles are not expected to get app rich results. FAQ sections have no FAQPage markup.

## 7. Build and test results (actually executed)

| Command | Result |
|---|---|
| `npm run build` (content validation, `astro check`, build, Pagefind, dist validation) | Pass. 0 type errors; 12 pages validated |
| `npm run build:preview` | Pass. 110 pages validated, all noindex |
| `npm run test:fixtures` | Pass. 10/10 published-path assertions (profile schema, icons, citations, real-money notice, conflicts, category threshold, sitemap lastmod, BlogPosting, llms.txt) |
| `npx playwright test` (production) | **63 passed, 3 skipped.** The skipped directory-interaction tests need listed apps and pass in preview |
| `INCLUDE_DRAFTS=true npx playwright test` (preview) | **69 passed** |

The suites cover: all routes return 200 with one H1; nav order; footer links; a real 404 status; all internal links;
robots and sitemap; metadata and schema per page; noindex on utility and draft pages; directory search (name, hyphen
and space-insensitive matching), category filter, sort, empty state, reset and keyboard use; no horizontal overflow at
320/375/390/768/1024/1440px; mobile menu (aria-expanded, Escape, works without JS); 44px nav targets; skip link;
contact form validation, error summary, prefill and POST target; Pagefind results and empty state; **axe WCAG 2.2 A/AA:
0 violations** on 12 production routes (15 in preview) plus the open mobile menu; and **the netlify.toml CSP applied in
the browser: 0 violations**, including Pagefind's WebAssembly search.

Page weight (gzip, production): home is 5.7 KB HTML + 7.2 KB CSS + 0.3 KB JS + 71 KB fonts. Directory and contact pages
carry about 1.1 KB JS.

**Not executed:**
- **Lighthouse**: running it through `npx` was blocked by the session's permission policy. Run it against the deployed URL.
- A **real Netlify Forms submission**: needs a Netlify deploy. Locally, only the POST request shape was verified.
- Live redirect and HTTPS checks, plus the Rich Results Test and Schema Markup Validator: these need a deployment.

Mobile and desktop screenshots of the preview build are in `reports/screenshots/`.

## 8. Known defects and limitations

- The contact form relies on Netlify Forms. Netlify does not enforce `required` fields server-side; spam control is the
  honeypot plus Netlify's built-in filtering. Add a Netlify Function if strict server-side validation is required.
- No pagination. The directory renders every card (fine at 84; revisit beyond about 150).
- Pagefind shows a notice recommending its newer Component UI. The Default UI used here is still supported.
- Icons are drawn inline in Lucide's style rather than installed from the Lucide package, to avoid shipping a dependency.
- No dark mode (not in the spec).

## 9. Unresolved facts and owner decisions (publication blockers)

Run `npm run launch:check`. It currently exits 1 with:

1. **Operator identity** (`OWNER.operatorName`): needed for About, Privacy, Terms and the footer.
2. **Commercial and network relationships** (`OWNER.commercialRelationships`): plus each app's `networkRelationship`.
3. **Governing jurisdiction** for the Terms.
4. **No verified app profiles.** Each needs credible sources (store listing, developer), an original summary, a reviewer
   and a date. App names are filename-derived candidates.

Also required:
- Editorial review of the 7 articles, then `reviewedBy` + `status: published`. Their sources were fetched on 2026-11-29
  by an automated agent; an editor should re-open each one.
- Rights and identity confirmation before setting `iconApproved` on any icon. Resolve the Jaiho 777 / Jaiho Slot questions.
- Confirm the GPTBot training opt-out and decide on analytics (none installed; the privacy policy says so) and HSTS.
- Optional public contact e-mail (`OWNER.contactEmail`).
- Logo and design approval. The mark is original and hand-drawn, not a registered trademark.
- An official source for India's 2025 online-gaming legislation was **not** reachable (pib.gov.in and meity.gov.in
  returned 403). The site therefore makes only a general statement that the law has changed. Add a citation if the
  owner wants specific legal context.
- Keyword volume data: none was verified. Titles follow the plan's qualitative keyword map.

## 10. Deployment steps

1. `git init`, commit, push to GitHub; connect the repo to Netlify. Settings come from `netlify.toml`.
2. In Netlify, enable form detection; add notification e-mail for the `contact` form.
3. Add the custom domain `yonocompany.com` (primary) and `www` (redirects). In Cloudflare, point DNS to Netlify.
   DNS-only (grey cloud) is recommended to avoid double caching.
4. Resolve the blockers in §9; publish at least a meaningful set of verified profiles; rebuild.
5. Post-deploy checks: real form submission, 404 status, www→apex and `/about`→`/about/` redirects, OG image URLs,
   Lighthouse mobile, Rich Results Test, security headers (securityheaders.com).
6. Submit `https://yonocompany.com/sitemap.xml` to Google Search Console and Bing Webmaster Tools.

Do not deploy to production until the owner authorises it.
