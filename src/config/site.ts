/**
 * Central site configuration.
 *
 * OWNER facts are deliberately `null` until the owner supplies verified values.
 * Pages render gracefully without them, and `npm run launch:check` reports
 * every null as a publication blocker. Never fill these with guesses.
 */

export const SITE = {
  name: 'YonoCompany',
  alternateName: 'Yono Company',
  url: 'https://yonocompany.com',
  locale: 'en-IN',
  ogLocale: 'en_IN',
  themeColor: '#123D32',
  defaultOgImage: '/images/og/default.jpg',
  logo: '/images/brand/logo.png',
  /** Official YonoCompany channels (owner-supplied). Also listed as Organization.sameAs in JSON-LD. */
  telegram: 'https://t.me/OfficialYonocompany',
  /** Date the site's static editorial pages (about, policies) were last substantively revised. */
  pagesRevised: '2026-11-29',
} as const;

export interface OwnerFacts {
  /** Legal or trading name of the person/organisation operating the site. */
  operatorName: string | null;
  /** Public contact e-mail the owner has verified and wants published. */
  contactEmail: string | null;
  /** Plain-language statement of commercial relationships with listed apps (affiliate links, paid placements, common ownership…). */
  commercialRelationships: string | null;
  /** Country/jurisdiction whose law governs the Terms. */
  governingJurisdiction: string | null;
}

export const OWNER: OwnerFacts = {
  operatorName: null,
  contactEmail: null,
  // Owner disclosure (2026-11-29): referral relationships exist for listed apps.
  commercialRelationships:
    'YonoCompany’s operator takes part in referral programmes for many of the apps listed in this directory. Where a profile shows a “Referral link”, YonoCompany may receive a commission if you register through that link. These links are always labelled, never presented as downloads, and are not evidence of who owns or publishes an app.',
  governingJurisdiction: null,
};

/**
 * Staging/preview mode. When true, draft and in-review content is rendered,
 * every page is noindex, robots.txt disallows all crawling and a banner is shown.
 */
export const INCLUDE_DRAFTS = process.env.INCLUDE_DRAFTS === 'true';

/**
 * Deployment integrations, set as environment variables (Netlify → Site configuration → Environment variables).
 * All are optional and absent by default. Nothing here is a secret: verification tokens and GA4
 * measurement IDs are public by design, but they must be the owner's real values, never placeholders.
 */
const env = (key: string): string | null => {
  const v = process.env[key]?.trim();
  return v ? v : null;
};
export const INTEGRATIONS = {
  /** Google Search Console HTML-tag verification token (content="…" value only). */
  googleSiteVerification: env('GOOGLE_SITE_VERIFICATION'),
  /** Bing Webmaster Tools msvalidate.01 token. */
  bingSiteVerification: env('BING_SITE_VERIFICATION'),
  /** GA4 measurement ID (G-XXXXXXXXXX). Analytics loads only after the visitor accepts in the consent banner. */
  ga4MeasurementId: env('GA4_MEASUREMENT_ID'),
  /**
   * Google Tag Manager container (owner-supplied, public by design). Loads only after the visitor accepts in the
   * consent banner. Configure GA4 inside the container rather than also setting GA4_MEASUREMENT_ID (double counting).
   */
  gtmContainerId: env('GTM_CONTAINER_ID') ?? 'GTM-PHC2KTS7',
} as const;
if (INTEGRATIONS.ga4MeasurementId && !/^G-[A-Z0-9]{6,12}$/.test(INTEGRATIONS.ga4MeasurementId)) {
  throw new Error(`GA4_MEASUREMENT_ID "${INTEGRATIONS.ga4MeasurementId}" is not a GA4 measurement ID (G-XXXXXXXXXX)`);
}
if (INTEGRATIONS.gtmContainerId && !/^GTM-[A-Z0-9]{4,12}$/.test(INTEGRATIONS.gtmContainerId)) {
  throw new Error(`GTM_CONTAINER_ID "${INTEGRATIONS.gtmContainerId}" is not a Tag Manager container ID (GTM-XXXXXXX)`);
}
export const ANALYTICS_ENABLED = Boolean(INTEGRATIONS.ga4MeasurementId || INTEGRATIONS.gtmContainerId) && !INCLUDE_DRAFTS;

/**
 * Site-wide switch for owner-supplied referral links. When false, no referral link is rendered anywhere
 * (records keep their data). Only links whose destination check passed and that have no open conflict render.
 */
export const REFERRAL_LINKS_ENABLED = true;

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/yono-games/', label: 'Yono Games' },
  { href: '/about/', label: 'About' },
  { href: '/contact/', label: 'Contact Us' },
  { href: '/blogs/', label: 'Blogs' },
] as const;

export const FOOTER_LEGAL = [
  { href: '/privacy-policy/', label: 'Privacy Policy' },
  { href: '/disclaimer/', label: 'Disclaimer' },
  { href: '/terms-and-conditions/', label: 'Terms and Conditions' },
  { href: '/editorial-policy/', label: 'Editorial Policy' },
] as const;

/** Minimum number of public profiles before a category page is indexable. */
export const CATEGORY_INDEX_MIN = 3;
