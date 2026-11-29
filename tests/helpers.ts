export const PREVIEW = process.env.INCLUDE_DRAFTS === 'true';
export const HOST = 'https://yonocompany.com';
export const CORE_ROUTES = [
  '/',
  '/yono-games/',
  '/about/',
  '/contact/',
  '/blogs/',
  '/privacy-policy/',
  '/disclaimer/',
  '/terms-and-conditions/',
  '/editorial-policy/',
] as const;
