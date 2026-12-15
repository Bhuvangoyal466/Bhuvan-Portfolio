/** Public portfolio origin and social-sharing defaults. */
export const productionOrigin = 'https://know-bhuvan.vercel.app/';
export const homeTitle = 'Bhuvan Goyal | Software Engineer & Personal Portfolio';
export const homeDescription = 'Explore my professional journey, technical expertise, engineering mindset and passion for full-stack development and artificial intelligence.';
export const socialImage = {
  path: '/images/social-preview-v2.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'Bhuvan Goyal — Software Engineer, Full-Stack Development & AI. Building at the intersection of software and intelligence.',
} as const;
type Env = Record<string,string|undefined>;
export function publicOrigin(env: Env = process.env): URL {
  const url = new URL(env.SITE_URL || productionOrigin);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.search || url.hash || url.username || url.password || /localhost|example\.(com|org|net)|\.test$/i.test(url.hostname)) {
    throw new Error('SITE_URL must be the real HTTPS origin.');
  }
  return url;
}
export function isPublicRelease(env: Env = process.env): boolean {
  // The owner has explicitly requested publication of the production portfolio.
  // Never index branch/preview deployments, even if production flags are inherited.
  if (env.VERCEL_ENV && env.VERCEL_ENV !== 'production') return false;
  if (env.RELEASE_APPROVED === 'false' || env.PUBLIC_CONTENT_CONFIRMED === 'false') return false;
  return env.VERCEL_ENV === 'production' || env.RELEASE_APPROVED === 'true';
}
export function contentConfirmed(env: Env = process.env): boolean {
  return env.PUBLIC_CONTENT_CONFIRMED === 'true' || (env.VERCEL_ENV === 'production' && env.PUBLIC_CONTENT_CONFIRMED !== 'false');
}
