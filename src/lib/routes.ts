import { getProjects } from '@/features/projects/repository';
import { getServices } from '@/features/services/repository';
import { getArticles } from '@/features/insights/repository';
export function getPublicRoutes(){return ['/', '/about','/services','/projects','/process','/insights','/contact','/privacy','/terms',...getServices().map(s=>`/services/${s.slug}`),...getProjects().map(p=>`/projects/${p.slug}`),...getArticles().map(a=>`/insights/${a.slug}`)];}
