# SEO, AEO and GEO audit

Date: 2026-11-29 · Measured on the production build (`npm run build`) and the staging preview (`npm run build:preview`).

## 1. Production pages (what search engines can see today)

| URL | Title (chars) | Description chars | Robots | H2s | JSON-LD |
|---|---|---|---|---|---|
| / | Yono Company – Yono Games Information & App Directory (53) | 146 | index | 9 | Organization, WebSite, WebPage |
| /yono-games/ | All Yono Games – Application Directory (38) | 140 | index | 4 | Organization, WebSite, CollectionPage, BreadcrumbList |
| /about/ | About YonoCompany – Gaming Information Platform (47) | 147 | index | 9 | + AboutPage, BreadcrumbList |
| /contact/ | Contact YonoCompany – Inquiries & Corrections (45) | 145 | index | 3 | + ContactPage, BreadcrumbList |
| /blogs/ | Yono Games Blog – Guides & Updates (34) | 156 | index | 3 | + Blog, BreadcrumbList |
| /editorial-policy/ | Editorial Policy – YonoCompany (30) | 139 | index | 10 | + WebPage, BreadcrumbList |
| /privacy-policy/ | Privacy Policy – YonoCompany (28) | 152 | index | 13 | + WebPage, BreadcrumbList |
| /disclaimer/ | Disclaimer – YonoCompany (24) | 166 | index | 8 | + WebPage, BreadcrumbList |
| /terms-and-conditions/ | Terms and Conditions – YonoCompany (34) | 143 | index | 9 | + WebPage, BreadcrumbList |
| /search/, /contact/thanks/, /404.html | utility pages | — | noindex | — | Organization, WebSite |

All 9 indexable pages are in `/sitemap.xml`; the 3 noindex pages are not. Title and description lengths are guidelines, not limits.

## 2. Checks enforced automatically on every build (`scripts/validate-build.mjs`)

Exactly one H1 · `lang="en-IN"` · viewport · unique titles and descriptions among indexable pages · absolute canonical on `https://yonocompany.com` matching the URL · robots meta · `og:title/description/url/image` with the image file present · Twitter card tags · no `meta keywords` · JSON-LD parses, has `@context`, no duplicate `@id`, no rating/review/offer data, breadcrumb and ItemList targets exist · every internal link resolves and uses a trailing slash · every image exists and has width, height and alt · no placeholder text on indexable pages · no inline scripts or handlers (CSP) · sitemap = exactly the indexable pages · preview build: every page noindex and robots `Disallow: /`.

## 3. Researched content (staging only, all noindex until review)

- 25 application profiles: each opens with a direct answer (summary), then question headings — *What does X offer? / Who runs X? / Does X involve real money? / What should you check before using X?* — a key-facts table, cited facts, conflicts, FAQ and sources.
- 15 articles, each with a "Short answer" box, question-led sections, tables, sources and related links.
- Category pages are built only for categories with visible profiles and become indexable at 3+ published profiles (thin-page protection).

## 4. AEO

- Direct answers lead every profile and article; FAQ questions are unique per page and never repeat a section heading (tested).
- Facts are in HTML tables; unknowns are labelled “Not verified”; claims are labelled as claims.
- FAQPage markup is **not** used: Google limits FAQ rich results to authoritative government and health sites, and markup is optional. The visible FAQ is plain crawlable HTML (`<details>`), so it is readable without JavaScript.

## 5. GEO

- One entity name per app, with aliases listed; consistent `@id`s (`#organization`, `#website`, `<url>#webpage`, `<url>#app`).
- Publisher attribution separates a verified publisher (none yet) from the “operator named by its website” (claim).
- Explicit relationship disclosure field on every profile; SBI non-affiliation stated in the footer, About, Disclaimer and relevant profiles.
- Sources sit next to claims (numbered citations) with access dates; research and modification dates shown.
- All primary content is server-rendered HTML; search, filters and the menu are progressive enhancements.
- robots.txt allows Googlebot, Bingbot and OAI-SearchBot, blocks GPTBot (training) pending operator decision; `/llms.txt` lists only published pages. Neither guarantees inclusion in AI answers.

## 6. Known gaps

- Production has no published profiles or articles, so most keyword clusters have no live page yet (see `launch-readiness.md`).
- Search Console / Bing verification is configured but needs the owner’s tokens; no real query data exists, so the keyword map is qualitative.
- Lighthouse was not run (permission policy); page weight is measured instead (home ≈ 13 KB HTML+CSS+JS gzip + 71 KB fonts).
