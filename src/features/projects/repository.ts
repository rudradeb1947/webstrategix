import { projects } from './data';
import type { ProjectCategory } from './types';
export const getProjects = () => projects;
export const getFeaturedProjects = () => projects.filter(p => p.featured);
export const getProjectBySlug = (slug: string) => projects.find(p => p.slug === slug);
export const getProjectsByCategory = (category: ProjectCategory | 'all') => category === 'all' ? projects : projects.filter(p => p.category.includes(category));
export const getRelatedProjects = (slug: string, limit = 2) => {
  const project = getProjectBySlug(slug);
  return projects.filter(p => p.slug !== slug).sort((a,b) => Number(b.category.some(c => project?.category.includes(c))) - Number(a.category.some(c => project?.category.includes(c)))).slice(0,limit);
};
