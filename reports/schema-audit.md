# Structured data (JSON-LD) audit

Date: 2026-11-29 · Generators: `src/lib/schema.ts` · Rendered by `src/components/Schema.astro` as one `@graph` per page, with `<`, `>` and `&` escaped.

## Identifier scheme

| Node | @id |
|---|---|
| Organization (site publisher) | `https://yonocompany.com/#organization` |
| WebSite | `https://yonocompany.com/#website` |
| Page | `<canonical URL>#webpage` |
| BreadcrumbList | `<canonical URL>#breadcrumb` |
| ItemList | `<canonical URL>#itemlist` |
| Application | `<profile URL>#app` |
| BlogPosting | `<article URL>#article` |

Every page carries Organization and WebSite; page nodes reference them via `isPartOf` and `publisher`.

## Page types

| Page | Types | Verified by |
|---|---|---|
| Home | WebPage | tests/seo.spec.ts |
| Directory | CollectionPage + BreadcrumbList; ItemList only when entries exist | seo.spec (mode-aware) |
| Category | CollectionPage + ItemList (ordered positions) + BreadcrumbList | fixture-assert |
| App profile (published) | WebPage → mainEntity MobileApplication/SoftwareApplication + BreadcrumbList | fixture-assert |
| App profile (draft/review) | WebPage + BreadcrumbList only — no application node | seo.spec |
| About / Contact | AboutPage / ContactPage + BreadcrumbList | seo.spec |
| Blog index | Blog + ItemList (when posts) + BreadcrumbList | seo.spec |
| Article | WebPage + BlogPosting (headline, image, dates, author, publisher, citations) + BreadcrumbList | fixture-assert |
| Policies | WebPage + BreadcrumbList | validate-build |

## Accuracy rules (enforced)

- **No AggregateRating, Review, Offer or price** is ever generated (validate-build fails the build if one appears).
- The application node has **no `url`** — the profile is an editorial page, not the developer’s product URL.
- `publisher` on the application node is emitted **only from the verified `publisher` field**. The “operator named by its website” is a claim and is never put into schema.
- `operatingSystem`, `softwareVersion`, `datePublished`, `identifier` (package name) and `image` appear only when the record has them; the icon appears only if approved.
- BlogPosting `author` is the YonoCompany Editorial Team (an Organization linked to the publisher), not an invented person.
- ItemList entries are the visible entries in visible order, with canonical URLs that exist.

## Rich-result eligibility (documented limitations)

- **SoftwareApplication rich results** require rating/review and offer data. YonoCompany will not fabricate these, so app profiles are not expected to show app rich results. The markup still describes the entity correctly.
- **FAQ rich results** are restricted by Google to authoritative government and health sites; FAQPage markup is not used.
- **Breadcrumbs** and **Article** markup are eligible in principle.

## To do after deployment

Run the Schema Markup Validator and Google Rich Results Test against live URLs (home, directory, a published profile, an article) and record the results here.
