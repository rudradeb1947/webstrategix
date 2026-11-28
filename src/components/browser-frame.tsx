import { Lock } from 'lucide-react';
import type { Project } from '@/features/projects/types';
import { ResponsiveImage } from './media';

/** A quiet browser chrome around product screenshots, so each project reads as a real, running product. */
export function BrowserFrame({project:p,priority=false,className=''}:{project:Project;priority?:boolean;className?:string}){
  return <div className={`browser-frame ${className}`}>
    <div className="browser-bar" aria-hidden="true">
      <span className="browser-dots"><i/><i/><i/></span>
      <span className="browser-address"><Lock size={10}/>{p.domain||p.title.toLowerCase()}</span>
      <span className="browser-spacer"/>
    </div>
    <div className="browser-view"><ResponsiveImage src={p.coverImage} alt={p.gallery[0]?.alt||`${p.title} screenshot`} priority={priority}/></div>
  </div>;
}
