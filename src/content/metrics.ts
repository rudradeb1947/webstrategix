import { getServices } from '@/features/services/repository';
import { getProjects } from '@/features/projects/repository';
import { getArticles } from '@/features/insights/repository';
export interface ContentMetric { id: string; value: number; label: string; detail: string; source: 'content-repository' }
export function getContentMetrics(): ContentMetric[] {
  return [
    { id: 'services', value: getServices().length, label: 'Connected disciplines', detail: 'From strategy to software', source: 'content-repository' },
    { id: 'projects', value: getProjects().filter(project => !project.sample).length, label: 'Products shipped', detail: 'Platforms and websites, built end to end', source: 'content-repository' },
    { id: 'articles', value: getArticles().length, label: 'Fresh perspectives', detail: 'Original editorial articles', source: 'content-repository' },
  ];
}
