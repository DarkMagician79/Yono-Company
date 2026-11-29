# Launch readiness — Phase 2

Date: 2026-11-29 · Live check: `npm run launch:check` (currently exits 1: 3 hard blockers).

## Update: icons and brand-domain research (Phase 2c)

- **Icons:** Yono Games, Yono Rummy and Yono Slots share one logo, now owner-verified and approved. Jaiho Win’s icon is approved; **correction:** Phase 1 wrongly reported `Jaiho Win.webp` as showing the Jaiho Arcade logo. It reads JAIHO WIN. The two icons share a frame, which fooled the perceptual hash. The FAQ, two articles and the asset reports that repeated the error have been corrected.
- **Research round 2** (owner-suggested `<brand>.com` pattern, redirects followed): 34 more profiles, so **59 of 84 are now in review**. 18 live sites are too thin to profile, 4 are directory-only and 3 lead nowhere. All website facts are still recorded as claims; nothing is published.
- New conflicts were found and flagged, not resolved: jaihospin.com has a Rummy Zip title; jaihorummy.com has Rush Gala’s title; Jaiho 777 and IND Rummy each have two different templates; jaihoslots.com changed from no money claims to real-money (via jaihoslots.game) on the same day; Slots Winner says both “No deposit” and UPI top-ups.

## Update: referral relationships (Phase 2b)

- The owner supplied 57 referral URLs. All 57 matched inventory records and all 57 are now shown: 45 passed our branding check and 12 were verified by the owner on 2026-11-29 after being held (3 duplicate domains, owner-flagged conflicts, unverifiable destinations). Spin Crush now uses its direct spincrush71.com URL. Full report: `referral-links.md`.
- **Commercial relationship disclosed**: `OWNER.commercialRelationships` is now set, the 57 apps carry `networkRelationship: "commercial"`, and About, Disclaimer, Terms, Editorial Policy, home page, footer, llms.txt and the referral-programmes article now state the relationship. Every “independent” claim that implied commercial independence was removed.
- Cards now have **View details** and, for checked links only, **Visit website** (labelled “Referral link”, `rel="sponsored nofollow noopener noreferrer"`). No Download button exists because no destination is a verified download source.
- New safeguards: the build fails if a referral link loses a `rel` token or its marker, is labelled as a download, links a disabled or conflicting destination, or appears in canonical, Open Graph, JSON-LD, sitemap or llms.txt. Negative-tested by tampering with a built page.
- **Legal risk is higher than before.** The site now contains commission-earning links to real-money gaming products aimed at Indian users. Promoting or advertising online money games may be restricted under current Indian central or state law. Obtain legal advice before deploying. `REFERRAL_LINKS_ENABLED` in `src/config/site.ts` switches all referral links off site-wide.

## 1. Completed implementation (done and tested)

| Area | State |
|---|---|
| Architecture | Astro 7 static site, TypeScript strict, Tailwind 4, Pagefind; unchanged from Phase 1, design preserved |
| Content model | Extended with `statedOperator`, `websiteDomains`, `research` level/date, `businessModelSourceIds`, new source types `app-website` / `directory` |
| Publishing safeguards | Schema refuses to publish without summary, non-directory source, reviewer, verification date, disclosed relationship, sourced business model |
| Profile template | Question headings (Who runs / Does it involve real money / What should you check), claims labelled, conflicts shown, unlinked app-site sources |
| Search engine verification | `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` env vars → meta tags (tested in fixture build) |
| Analytics | Optional GA4 via `GA4_MEASUREMENT_ID`, loaded only after consent; privacy policy and footer control switch automatically; CSP extension documented |
| Crawl | Sitemap of indexable pages only; robots allows Googlebot, Bingbot, OAI-SearchBot, blocks GPTBot; llms.txt; preview build fully noindex |
| Security / hosting | CSP (tested in browser), nosniff, frame denial, referrer policy, permissions policy; www→apex 301; HTTPS via Netlify; caching rules |
| Contact | Netlify Forms with honeypot, consent, accessible validation (real submission needs deployment) |
| 404 | Custom page, returns 404 (tested) |

## 2. Researched content (not yet verified)

- **25 app profiles** researched from each app’s own website on 2026-11-29 → status **review**.
- **42 names** with third-party directory evidence only → **draft** (not publishable on that evidence).
- **17 names** with no website or listing found → **draft**.
- **15 articles** (7 revised from Phase 1, 8 new, based on the research) → status **review**.
- Details: `content-research.md`, `application-inventory.md`, `content-audit.md`, `keyword-map.md`.

## 3. Verified content

**None.** “Verified” requires a named human editor to re-check each source (`reviewedBy`, `lastVerified`). Research was carried out by automated agents and is labelled accordingly on every page.

## 4. Unpublished drafts

All 84 app records and all 15 articles. The production build therefore contains 9 indexable pages (home, directory, about, contact, blog index, 4 policies) with honest empty states.

## 5. Owner decisions (blocking)

1. **Operator identity** → `OWNER.operatorName` in `src/config/site.ts`.
2. ~~Relationships with listed apps~~ — **resolved**: referral relationships disclosed (57 apps `commercial`). The 27 apps without a referral URL still need `networkRelationship` set (`none` if there is no relationship) before they can publish.
3. **Governing jurisdiction** for the Terms → `OWNER.governingJurisdiction`.
4. **Legal review — important.** Research shows 24 of the 25 documented apps present themselves as **real-money gaming** products (deposits, withdrawals, cash prizes). Publishing information about real-money gaming apps for an Indian audience may carry legal risk, as Indian central and state law on online money games has recently changed. We could not reach an official government source to cite the current law. Get legal advice before publishing these profiles, even in their informational, unlinked form.
5. **Editorial sign-off** per profile and per article (name a real reviewer).
6. **Icon rights** — no icon is approved; confirm identity and usage rights per app. Confirm the current Jaiho 777 artwork.
7. **GPTBot opt-out** (currently blocked) and **analytics** (currently off).
8. Optional public contact e-mail.

## 6. Deployment-dependent tests (not yet possible)

- Real Netlify Forms submission and notification.
- Live redirects (www→apex, HTTP→HTTPS, `/about`→`/about/`), live response codes and headers.
- Search Console / Bing verification with real tokens; sitemap submission.
- Lighthouse mobile (blocked locally by the permission policy) and field Core Web Vitals.
- Rich Results Test / Schema Markup Validator on live URLs.

## 7. Test results (executed 2026-11-29)

| Command | Result |
|---|---|
| `npm run build` (content validation, `astro check`, build, Pagefind, dist validation) | Pass — 0 type errors, 12 pages validated |
| `npm run build:preview` | Pass — 118 pages validated, all noindex |
| `npm run test:fixtures` | Pass — 12/12 assertions (published paths, schema, sitemap, verification tags, consent-gated analytics, referral link rendering) |
| `npx playwright test` (production) | 65 passed, 9 skipped (preview-only checks) |
| `INCLUDE_DRAFTS=true npx playwright test` (preview) | 77 passed |

Coverage includes routes, links, metadata uniqueness, canonicals, schema per page type, sitemap/robots, search, directory filters, responsive overflow at 6 widths, mobile menu, axe WCAG 2.2 A/AA (0 violations), CSP enforcement, contact validation, unlinked sources and question headings on researched profiles.

## 8. Path to first publication

1. Owner fills §5 items 1–3 and obtains legal advice (item 4).
2. Editor picks a first batch of profiles, re-opens sources, sets `reviewedBy`, `lastVerified`, `networkRelationship`, `status: "published"`.
3. Editor approves articles individually (`reviewedBy`, `status: published`).
4. `npm run build && npm test && npm run launch:check` → deploy → run §6 checks.
