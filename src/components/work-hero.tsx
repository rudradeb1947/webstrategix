'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Project } from '@/features/projects/types';
import { BrowserFrame } from './browser-frame';
import { AnimatedCounter } from './animated-counter';
import { Atmosphere, Words, trackSpotlight } from './hero-kit';

const CYCLE_MS = 4200;

/** Projects page hero: headline + stats on the left, a self-advancing live preview of the portfolio on the right. */
export function WorkHero({projects}:{projects:Project[]}){
  const reduced=useReducedMotion();
  const [active,setActive]=useState(0);
  const [paused,setPaused]=useState(false);
  const running=!reduced&&!paused&&projects.length>1;
  useEffect(()=>{if(!running)return;const t=setTimeout(()=>setActive(a=>(a+1)%projects.length),CYCLE_MS);return()=>clearTimeout(t);},[active,running,projects.length]);

  const industries=new Set(projects.map(p=>(p.sector||'').split(' — ')[0]).filter(Boolean)).size;
  // Count real technologies; "Experience" groups list practices (responsive design, local SEO), not tools.
  const technologies=new Set(projects.flatMap(p=>(p.stack||[]).filter(g=>g.group!=='Experience').flatMap(g=>g.items))).size;
  const current=projects[active];

  return <section className="hx wx" onPointerMove={trackSpotlight}>
    <Atmosphere/>
    <div className="container wx-inner">
      <div className="wx-copy">
        <p className="wx-eyebrow"><i aria-hidden="true"/>Strategy, in practice</p>
        <h1 className="hx-title wx-title"><span className="hx-line"><Words text="Selected Work." start={0.1}/></span>{' '}<span className="hx-line"><Words text="Real Products." start={0.28} className="hx-gold"/></span></h1>
        <p className="hx-lede">Platforms, products and websites we have designed and built end to end — each one shaped by strategy, creativity and technology.</p>
        <dl className="hx-stats">
          <div><dt>Products shipped</dt><dd><AnimatedCounter value={projects.length}/></dd></div>
          <div><dt>Industries</dt><dd><AnimatedCounter value={industries}/></dd></div>
          <div><dt>Technologies in production</dt><dd><AnimatedCounter value={technologies}/></dd></div>
        </dl>
      </div>

      <div className="wx-showcase" style={{'--accent':current?.accent||'var(--gold)'} as CSSProperties}
        onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)}
        onFocus={()=>setPaused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setPaused(false);}}>
        <div className="wx-preview" aria-hidden="true">
          <span className="wx-preview-glow"/>
          {projects.map((p,i)=><div key={p.id} className="wx-slide" data-active={i===active||undefined}><BrowserFrame project={p} priority={i===0}/></div>)}
        </div>
        <p className="wx-index-label"><span>In this collection</span><span>{String(projects.length).padStart(2,'0')}</span></p>
        <ol className="wx-index">
          {projects.map((p,i)=><li key={p.id}>
            <Link href={`/projects/${p.slug}`} className="wx-row" data-active={i===active||undefined} style={{'--accent':p.accent||'var(--gold)'} as CSSProperties} onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)}>
              <span className="wx-num">{String(i+1).padStart(2,'0')}</span>
              <span className="wx-row-main"><b>{p.title}</b><small>{p.sector||p.services.slice(0,2).join(' / ')}</small></span>
              <ArrowUpRight size={20} aria-hidden="true"/>
              <span className="wx-progress" aria-hidden="true">{i===active&&running&&<i key={active}/>}</span>
            </Link>
          </li>)}
        </ol>
      </div>
    </div>
  </section>;
}
