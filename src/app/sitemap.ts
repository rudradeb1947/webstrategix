import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { getPublicRoutes } from '@/lib/routes';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return getPublicRoutes().map(path=>({url:`${site.url}${path==='/'?'/':`${path}/`}`,changeFrequency:path.includes('/projects/')||path.includes('/insights/')?'monthly':'weekly',priority:path==='/'?1:0.7}));}
