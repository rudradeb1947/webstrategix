import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import type { Project } from '@/features/projects/types';
import { BrowserFrame } from './browser-frame';

export function ProjectCard({project:p}:{project:Project}){
  const style={'--accent':p.accent||'var(--gold)'} as CSSProperties;
  return <article className="project-card" style={style}>
    <Link href={`/projects/${p.slug}`} className="project-image-link" aria-label={`${p.title} case study`}>
      <BrowserFrame project={p}/>
      {p.sample&&<span className="sample-badge">SELF-INITIATED CONCEPT</span>}
      <span className="project-arrow"><span>{p.sample?'VIEW CONCEPT':'VIEW CASE STUDY'}</span><ArrowUpRight size={20}/></span>
    </Link>
    <div className="project-card-meta">
      <div><p className="project-category">{p.sector||p.services.slice(0,2).join(' / ')}</p><h3><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3><p>{p.tagline||p.summary}</p></div>
      <span className="project-number" aria-hidden="true">↗</span>
    </div>
  </article>;
}
