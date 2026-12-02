'use client';
import { useState } from 'react';
import { Search, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { categories } from '@/features/projects/data';
import { getProjectsByCategory } from '@/features/projects/repository';
import type { ProjectCategory } from '@/features/projects/types';
import type { Article } from '@/features/insights/repository';
import { ProjectCard } from './project-card';
import { EmptyState } from './ui';
import { ResponsiveImage } from './media';
import { motion, useReducedMotion } from 'motion/react';
import { motionTokens } from '@/lib/motion';
export function ProjectExplorer(){
  const reduced=useReducedMotion();const [active,setActive]=useState<ProjectCategory|'all'>('all');const [touched,setTouched]=useState(false);
  const projects=getProjectsByCategory(active);
  return <>
    <div className="seg-wrap">
      <div className="seg" role="group" aria-label="Filter projects">{categories.map(c=>{const on=active===c.id;return <button key={c.id} type="button" className="seg-btn" aria-pressed={on} onClick={()=>{setTouched(true);setActive(c.id);}}>
        {on&&<motion.span layoutId="seg-pill" className="seg-pill" aria-hidden="true" transition={reduced?{duration:0}:{type:'spring',stiffness:380,damping:34}}/>}
        <span className="seg-label">{c.label}</span><span className="seg-count" aria-label={`${getProjectsByCategory(c.id).length} projects`}>{getProjectsByCategory(c.id).length}</span>
      </button>;})}</div>
      <p className="results-count" role="status">{projects.length} {projects.length===1?'project':'projects'} / Designed and built end to end</p>
    </div>
    {projects.length?<div className="projects-grid">{projects.map((p,i)=><motion.div key={`${active}-${p.id}`} initial={touched&&!reduced?{opacity:0,y:40,filter:'blur(6px)'}:false} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:0.9,delay:i*0.08,ease:motionTokens.easeOut}}><ProjectCard project={p} index={i}/></motion.div>)}</div>:<EmptyState title="A new chapter is taking shape." description="No published projects in this category yet. Explore our other work or tell us what you have in mind." onReset={()=>setActive('all')}/>}
  </>;
}
export function ArticleCard({article:a}:{article:Article}){return <article className="article-card"><Link href={`/insights/${a.slug}`} className="article-image"><ResponsiveImage src={a.image} alt={`Editorial illustration for ${a.title}`}/><span><ArrowUpRight/></span></Link><div className="article-meta"><span>{a.category}</span><span>{a.readingMinutes} MIN READ</span></div><h3><Link href={`/insights/${a.slug}`}>{a.title}</Link></h3><p>{a.summary}</p><time dateTime={a.publishedAt}>{new Date(`${a.publishedAt}T00:00:00Z`).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})}</time></article>;}
export function ArticleExplorer({articles}:{articles:Article[]}){const [query,setQuery]=useState('');const [category,setCategory]=useState('All');const [limit,setLimit]=useState(6);const filtered=articles.filter(a=>(category==='All'||category===a.category)&&`${a.title} ${a.summary}`.toLowerCase().includes(query.toLowerCase()));return <><div className="insight-controls"><div className="filter-bar">{['All',...new Set(articles.map(a=>a.category))].map(c=><button key={c} aria-pressed={category===c} onClick={()=>{setCategory(c);setLimit(6);}}>{c}</button>)}</div><label className="search"><Search size={18}/><span className="sr-only">Search insights</span><input type="search" placeholder="Search insights" value={query} onChange={e=>{setQuery(e.target.value);setLimit(6);}}/></label></div><p className="results-count" role="status">{filtered.length} articles</p>{filtered.length?<div className="articles-grid">{filtered.slice(0,limit).map(a=><ArticleCard key={a.slug} article={a}/>)}</div>:<EmptyState title="No articles found." description="Try another search or browse all insights." onReset={()=>{setQuery('');setCategory('All');}}/>}{filtered.length>limit&&<button className="button button-secondary" onClick={()=>setLimit(limit+6)}>Load more insights <ArrowUpRight size={18}/></button>}</>;}
