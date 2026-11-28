import type { ChartSeries } from '@/lib/visualization';
export type ProjectCategory = 'branding' | 'web-development' | 'digital-marketing' | 'software' | 'seo' | 'creative';
export interface ProjectMedia { id: string; src: string; alt: string; type: 'image' | 'video'; caption?: string; layout?: 'full' | 'half' | 'third' }
export interface ProjectStackGroup { group: string; items: string[] }
export interface Project {
  id: string; slug: string; title: string; client?: string; category: ProjectCategory[];
  /** Industry label, e.g. "EdTech — Learning Management System". */
  sector?: string;
  /** One-line positioning statement shown under the title. */
  tagline?: string;
  summary: string; description: string; year?: number; featured: boolean; sample: boolean;
  coverImage: string; heroImage: string; gallery: ProjectMedia[];
  /** Domain shown in the browser-frame mockup, e.g. "sudhra.com". */
  domain?: string;
  /** Brand accent used for glows and highlights. Any CSS colour. */
  accent?: string;
  highlights?: string[];
  stack?: ProjectStackGroup[];
  services: string[]; technologies: string[]; challenge: string; strategy: string; solution: string; results: string;
  metrics?: {label: string; value: string; verified: boolean; numericValue?: number; decimals?: number; prefix?: string; suffix?: string}[];
  resultSeries?: ChartSeries[]; testimonial?: {quote:string; author:string; approved:boolean};
  websiteUrl?:string; seoTitle?:string; seoDescription?:string;
}
