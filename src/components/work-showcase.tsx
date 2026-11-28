'use client';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { useRef } from 'react';
import type { CSSProperties, PointerEvent } from 'react';
import type { Project } from '@/features/projects/types';
import { BrowserFrame } from './browser-frame';

/**
 * Selected work as a deck of cards. On tall desktop viewports each card pins below the nav
 * and the ones underneath recede as the next arrives. Everywhere else the cards simply stack.
 * All motion is scroll-linked through Motion values, so nothing re-renders while scrolling.
 */
export function WorkShowcase({projects}:{projects:Project[]}){
  const container=useRef<HTMLDivElement>(null);
  const {scrollYProgress}=useScroll({target:container,offset:['start start','end end']});
  return <div ref={container} className="showcase">{projects.map((p,i)=><ShowcaseCard key={p.id} project={p} index={i} total={projects.length} progress={scrollYProgress}/>)}</div>;
}

function ShowcaseCard({project:p,index,total,progress}:{project:Project;index:number;total:number;progress:MotionValue<number>}){
  const reduced=useReducedMotion();
  const last=index===total-1;
  // A card starts receding only once the next one is on its way in.
  const scale=useTransform(progress,[(index+0.35)/total,1],[1,last?1:1-(total-index-1)*0.045]);
  const shade=useTransform(progress,[(index+0.5)/total,Math.min(1,(index+1.1)/total)],[0,last?0:0.6]);
  const card=useRef<HTMLElement>(null);
  const {scrollYProgress:entry}=useScroll({target:card,offset:['start end','start 30%']});
  const imageY=useTransform(entry,[0,1],[60,0]);
  const imageRotate=useTransform(entry,[0,1],[4,0]);
  // Cursor spotlight via CSS variables: no React state, no re-render.
  const spot=(e:PointerEvent<HTMLElement>)=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--mx',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--my',`${e.clientY-r.top}px`);};
  const style={'--accent':p.accent||'var(--gold)','--i':index} as CSSProperties;
  const flat=p.stack?.flatMap(g=>g.items)||p.technologies;
  return <div className="showcase-item" style={style}>
    <motion.article ref={card} className="showcase-card" style={reduced?undefined:{'--stack-scale':scale,'--stack-shade':shade} as never} onPointerMove={spot}>
      <span className="showcase-shade" aria-hidden="true"/>
      <div className="showcase-copy">
        <div className="showcase-top"><span className="showcase-index">{String(index+1).padStart(2,'0')}<small> / {String(total).padStart(2,'0')}</small></span>{p.sector&&<span className="showcase-sector">{p.sector}</span>}</div>
        <h3><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3>
        <p className="showcase-tagline">{p.tagline||p.summary}</p>
        {p.highlights&&<ul className="showcase-highlights">{p.highlights.slice(0,3).map(h=><li key={h}><Check size={14} aria-hidden="true"/>{h}</li>)}</ul>}
        <ul className="showcase-stack" aria-label={`${p.title} technology`}>{flat.slice(0,7).map(t=><li key={t}>{t}</li>)}{flat.length>7&&<li aria-label={`and ${flat.length-7} more`}>+{flat.length-7}</li>}</ul>
        <div className="showcase-actions">
          <Link href={`/projects/${p.slug}`} className="showcase-link">View case study<span><ArrowUpRight size={18} aria-hidden="true"/></span></Link>
          {p.websiteUrl&&<a href={p.websiteUrl} target="_blank" rel="noopener noreferrer" className="showcase-live"><i aria-hidden="true"/>Live site<span className="sr-only"> (opens in a new tab)</span></a>}
        </div>
      </div>
      <motion.div className="showcase-visual" style={reduced?undefined:{y:imageY,rotateX:imageRotate}}>
        <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true"><BrowserFrame project={p}/></Link>
      </motion.div>
    </motion.article>
  </div>;
}
