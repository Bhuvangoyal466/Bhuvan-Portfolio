import type { APIRoute } from 'astro';
import {isPublicRelease,publicOrigin} from '../data/site';
// Social crawlers must be able to fetch HTML and preview assets. Non-production
// indexing is controlled by the HTML noindex directive, not a blanket crawl ban.
export const GET: APIRoute = ({site}) => {
  const origin = site ?? publicOrigin();
  const sitemap = isPublicRelease() ? `Sitemap: ${new URL('/sitemap-index.xml',origin).href}\n` : '';
  return new Response('User-agent: *\nAllow: /\n'+sitemap,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
};
