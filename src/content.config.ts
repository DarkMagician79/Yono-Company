import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORY_SLUGS } from './lib/categories';

/**
 * CONTENT_FIXTURES=true swaps in fictional fixtures from tests/fixtures/ to exercise the
 * published-content code paths. Only used by `npm run test:fixtures`, which builds to dist-fixture/.
 */
const CONTENT_ROOT = process.env.CONTENT_FIXTURES === 'true' ? './tests/fixtures' : './src/content';

/** ISO calendar date string. YAML front matter parses bare dates as Date objects, so normalise those. */
const isoDate = z.preprocess((v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v), z.iso.date());
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'lowercase hyphenated slug');
const status = z.enum(['draft', 'review', 'published']);

const source = z.object({
  /** Local identifier referenced by facts (`sourceIds`). */
  id: slug,
  url: z.url({ protocol: /^https$/ }),
  title: z.string().min(3),
  publisher: z.string().min(2),
  /**
   * app-website: a site presenting itself as the app's own site; ownership is not independently verified.
   * directory:   a third-party listing (e.g. an affiliate directory); discovery evidence only.
   * Both are cited as plain text, never as clickable links (they promote APK downloads / real-money play).
   */
  sourceType: z.enum(['developer', 'app-store', 'official', 'regulator', 'press', 'reference', 'direct-test', 'app-website', 'directory']),
  /** Date an editor actually opened the source. */
  accessed: isoDate,
  /** The specific fact(s) this source supports. */
  supports: z.string().min(5),
});

const sourcedText = z.object({ text: z.string().min(3), sourceIds: z.array(slug).min(1) });

const apps = defineCollection({
  loader: glob({ pattern: '*.json', base: `${CONTENT_ROOT}/apps` }),
  schema: z
    .object({
      slug,
      name: z.string().min(2),
      aliases: z.array(z.string().min(2)).default([]),
      /** Verified categories only. */
      categories: z.array(z.enum(CATEGORY_SLUGS)).default([]),
      /** Name-derived hints for editors; never shown publicly. */
      candidateCategories: z.array(z.enum(CATEGORY_SLUGS)).default([]),
      /** Original editorial summary — the opening direct answer on the profile. */
      summary: z.string().min(80).nullable(),
      publisher: z.object({ name: z.string().min(2), url: z.url().nullable(), sourceIds: z.array(slug).min(1) }).nullable(),
      packageName: z
        .string()
        .regex(/^[a-zA-Z][\w]*(\.[a-zA-Z][\w]*)+$/, 'Android application ID, e.g. com.example.app')
        .nullable(),
      operatingSystems: z.array(z.enum(['Android', 'iOS', 'Web', 'Windows'])).default([]),
      version: z.string().nullable(),
      releaseDate: isoDate.nullable(),
      availability: z.enum(['available', 'unavailable', 'unknown']).default('unknown'),
      /** Sources for the availability value (e.g. the app's own website offering a download on a dated check). */
      availabilitySourceIds: z.array(slug).default([]),
      businessModel: z.enum(['offline', 'free-to-play', 'real-money', 'mixed', 'unknown']).default('unknown'),
      /** Sources for the business-model value above. */
      businessModelSourceIds: z.array(slug).default([]),
      /** Operator/company named by the app's own website — a claim, not a verified publisher. */
      statedOperator: z.object({ name: z.string().min(2), contact: z.string().nullable(), sourceIds: z.array(slug).min(1) }).nullable().default(null),
      /** Domains examined during research (shown as text, never linked). */
      websiteDomains: z.array(z.string().regex(/^[a-z0-9.-]+\.[a-z]{2,}$/)).default([]),
      /** How far research got: own website read, third-party directory only, or nothing found. */
      research: z
        .object({ level: z.enum(['website', 'directory', 'none']), date: isoDate.nullable(), notes: z.string().nullable().default(null) })
        .default({ level: 'none', date: null, notes: null }),
      /**
       * COMMERCIAL relationship: owner-supplied referral link. Kept separate from editorial sources and
       * websiteDomains. Never a canonical URL, publisher identifier or proof of ownership.
       * Rendered only when enabled (destination check passed and no conflict); always rel="sponsored nofollow".
       */
      referral: z
        .object({
          url: z.url({ protocol: /^https$/ }),
          suppliedName: z.string(),
          destinationBrand: z.string().nullable(),
          /** 'owner-verified' = the site owner confirmed the mapping after our check could not. */
          check: z.enum(['match', 'owner-verified', 'mismatch', 'unclear', 'redirect', 'unreachable', 'not-checked']),
          checkedOn: isoDate.nullable(),
          conflict: z.string().nullable(),
          note: z.string().nullable(),
          enabled: z.boolean(),
        })
        .nullable()
        .default(null),
      /** Relationship between the site operator and this app. Must be disclosed before publication. */
      networkRelationship: z.enum(['none', 'commercial', 'common-ownership', 'unknown']).default('unknown'),
      /** Slug in src/data/asset-manifest.json. */
      iconAsset: z.string().nullable(),
      /** True only after identity and usage rights for the artwork are confirmed. */
      iconApproved: z.boolean().default(false),
      screenshots: z
        .array(z.object({ src: z.string().startsWith('/images/screenshots/'), alt: z.string().min(5), width: z.number().int(), height: z.number().int(), sourceId: slug }))
        .default([]),
      features: z.array(sourcedText).default([]),
      permissions: z.array(z.object({ name: z.string(), purpose: z.string().nullable(), sourceIds: z.array(slug).min(1) })).default([]),
      versionHistory: z.array(z.object({ version: z.string(), date: isoDate.nullable(), notes: z.string(), sourceIds: z.array(slug).min(1) })).default([]),
      risks: z.array(sourcedText).default([]),
      faq: z.array(z.object({ question: z.string().min(5), answer: z.string().min(10) })).default([]),
      relatedAppIds: z.array(slug).default([]),
      sources: z.array(source).default([]),
      sourceConflicts: z.array(z.object({ field: z.string(), note: z.string() })).default([]),
      lastVerified: isoDate.nullable(),
      dateModified: isoDate.nullable(),
      reviewedBy: z.string().nullable(),
      status,
      /** Internal notes; never rendered. */
      editorNotes: z.array(z.string()).default([]),
    })
    .superRefine((app, ctx) => {
      const ids = new Set(app.sources.map((s) => s.id));
      const refs = [
        ...(app.publisher?.sourceIds ?? []),
        ...app.features.flatMap((f) => f.sourceIds),
        ...app.permissions.flatMap((p) => p.sourceIds),
        ...app.versionHistory.flatMap((v) => v.sourceIds),
        ...app.risks.flatMap((r) => r.sourceIds),
        ...app.screenshots.map((s) => s.sourceId),
        ...app.businessModelSourceIds,
        ...app.availabilitySourceIds,
        ...(app.statedOperator?.sourceIds ?? []),
      ];
      for (const r of refs) if (!ids.has(r)) ctx.addIssue({ code: 'custom', message: `unknown sourceId "${r}"` });
      if (app.referral?.enabled && (!['match', 'owner-verified'].includes(app.referral.check) || app.referral.conflict)) {
        ctx.addIssue({ code: 'custom', message: 'referral link can only be enabled after a matching destination check or owner verification, with no open conflict' });
      }
      if (app.referral && app.networkRelationship !== 'commercial') {
        ctx.addIssue({ code: 'custom', message: 'an app with a referral link must disclose networkRelationship "commercial"' });
      }
      if (app.slug === 'category') ctx.addIssue({ code: 'custom', message: '"category" is a reserved slug' });
      if (app.status === 'published') {
        const need = (cond: unknown, msg: string) => !cond && ctx.addIssue({ code: 'custom', message: `published app: ${msg}` });
        need(app.summary, 'summary is required');
        need(app.sources.length > 0, 'at least one source is required');
        need(app.lastVerified, 'lastVerified is required');
        need(app.dateModified, 'dateModified is required');
        need(app.reviewedBy, 'reviewedBy is required');
        need(app.categories.length > 0, 'at least one verified category is required');
        need(app.networkRelationship !== 'unknown', 'networkRelationship must be disclosed');
        need(app.sources.some((s) => s.sourceType !== 'directory'), 'a directory listing alone is not enough; cite a primary source');
        need(app.businessModel === 'unknown' || app.businessModelSourceIds.length > 0, 'businessModel needs businessModelSourceIds');
      }
    }),
});

const blogs = defineCollection({
  loader: glob({ pattern: '*.md', base: `${CONTENT_ROOT}/blogs` }),
  schema: z
    .object({
      title: z.string().min(10),
      /** Meta description. */
      description: z.string().min(60).max(200),
      /** One- or two-sentence direct answer rendered first. */
      answer: z.string().min(40),
      published: isoDate,
      modified: isoDate,
      /** Author name. Use the editorial team until real, consenting authors are named. */
      author: z.string().default('YonoCompany Editorial Team'),
      reviewedBy: z.string().nullable(),
      status,
      relatedApps: z.array(slug).default([]),
      relatedPosts: z.array(slug).default([]),
      sources: z.array(source.omit({ sourceType: true }).extend({ sourceType: source.shape.sourceType })).default([]),
      faq: z.array(z.object({ question: z.string(), answer: z.string() })).default([]),
    })
    .superRefine((post, ctx) => {
      if (post.modified < post.published) ctx.addIssue({ code: 'custom', message: 'modified is before published' });
      if (post.status === 'published' && !post.reviewedBy) ctx.addIssue({ code: 'custom', message: 'published post needs reviewedBy' });
    }),
});

export const collections = { apps, blogs };
