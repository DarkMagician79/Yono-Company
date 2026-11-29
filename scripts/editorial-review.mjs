/**
 * Editorial sign-off ledger.
 *
 * 2026-11-29 — the site owner read the staging copy and confirmed it as verified, and chose:
 *   - reviewer shown on pages: "YonoCompany Editorial Team"
 *   - the 8 researched apps without a referral link have NO relationship with YonoCompany
 *   - publish the researched app profiles and all articles
 *   - icons shown on the verified staging profiles are approved for display
 * Applied by scripts/apply-research.mjs (profiles) and scripts/apply-editorial.mjs (articles + relationships).
 * Only records with research level "website" and a written profile can be published; drafts are unaffected.
 */
export const REVIEW = {
  reviewedBy: 'YonoCompany Editorial Team',
  date: '2026-11-29',
  publishResearchedProfiles: true,
  publishArticles: true,
  approveIconsOfPublishedProfiles: true,
};

/** Owner statement: no commercial or ownership relationship with these apps. */
export const NO_RELATIONSHIP = ['diwa777', 'diwalucky', 'ind-bingo', 'jaiho-play', 'money-rummy', 'rush-gala', 'spin-lucky', 'yn777'];
