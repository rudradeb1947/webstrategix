import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import type { CSSProperties } from 'react';
import { getProjects,getProjectBySlug,getRelatedProjects } from '@/features/projects/repository';
import { ProjectGallery } from '@/components/media';
import { ProjectCard } from '@/components/project-card';
import { BrowserFrame } from '@/components/browser-frame';
import { Eyebrow, FinalCTA, Tags, SectionHeading } from '@/components/ui';
import { metadata as makeMetadata, Breadcrumbs, JsonLd } from '@/lib/seo';
import { site } from '@/config/site';
import { ProjectImpact } from '@/components/project-impact';
import { AnimatedHeading, Reveal } from '@/components/motion';
export const dynamicParams=false;
export function generateStaticParams(){return getProjects().map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const p=getProjectBySlug((await params).slug);return p?makeMetadata(p.seoTitle||`${p.title} — ${p.sector||'Case study'}`,p.seoDescription||p.description,`/projects/${p.slug}`,p.coverImage):{};}
export default async function Project({params}:{params:Promise<{slug:string}>}){
  const p=getProjectBySlug((await params).slug);if(!p)notFound();
  const all=getProjects();const i=all.findIndex(a=>a.id===p.id);const next=all[(i+1)%all.length];const prev=all[(i-1+all.length)%all.length];
  const noun=p.sample?'CONCEPT':'PROJECT';
  const extraMedia=p.gallery.filter(m=>m.src!==p.heroImage);
  const style={'--accent':p.accent||'var(--gold)'} as CSSProperties;
  return <div className="case-study" style={style}>
    <div className="container breadcrumb-wrap"><Breadcrumbs items={[{name:'Projects',path:'/projects'},{name:p.title,path:`/projects/${p.slug}`}]}/></div>
    <section className="container case-hero">
      <Eyebrow>{p.sample?'SELF-INITIATED CONCEPT / NOT CLIENT WORK':(p.sector||'SELECTED WORK').toUpperCase()}</Eyebrow>
      <AnimatedHeading><h1>{p.title}{p.sample&&<span>®</span>}</h1></AnimatedHeading>
      <Reveal delay={0.1}><p className="large-copy">{p.tagline||p.summary}</p>{p.websiteUrl&&<a className="button case-live" href={p.websiteUrl} target="_blank" rel="noopener noreferrer">Visit {p.domain||'live site'}<ArrowUpRight size={18} aria-hidden="true"/><span className="sr-only"> (opens in a new tab)</span></a>}</Reveal>
      <Reveal delay={0.18}><div className="case-meta">
        <div><span>{p.sample?'PROJECT TYPE':'CLIENT'}</span><p>{p.sample?'Independent concept':p.client||'Client confidential'}</p></div>
        {p.year&&<div><span>YEAR</span><p>{p.year}</p></div>}
        <div><span>DISCIPLINES</span><p>{p.services.join(' / ')}</p></div>
        <div><span>CORE STACK</span><p>{p.technologies.join(' / ')}</p></div>
      </div></Reveal>
    </section>
    <Reveal variant="scale" className="container case-cover-wrap"><div className="case-cover-glow" aria-hidden="true"/><BrowserFrame project={p} priority className="case-frame"/></Reveal>
    <section className="container section split-section"><Reveal><Eyebrow>THE OVERVIEW</Eyebrow><h2>Setting the scene.</h2></Reveal><Reveal delay={0.1}><p className="large-copy">{p.description}</p>{p.sample&&<p className="editorial-note">This is demo material. The brand is fictional and all visuals were created for this website.</p>}</Reveal></section>
    <section className="surface-section"><div className="container section story-grid"><Reveal><article><Eyebrow>01 / THE CHALLENGE</Eyebrow><h2>The question<br/>worth asking.</h2><p>{p.challenge}</p></article></Reveal><Reveal delay={0.12}><article><Eyebrow>02 / OUR STRATEGY</Eyebrow><h2>A considered<br/>way forward.</h2><p>{p.strategy}</p></article></Reveal></div></section>
    {(p.highlights?.length||p.stack?.length)?<section className="container section case-build">
      <Reveal><SectionHeading label="03 / THE BUILD" title="What we built."/></Reveal>
      {p.highlights&&<ol className="build-highlights">{p.highlights.map((h,n)=><li key={h}><Reveal delay={n*0.08}><div className="build-item"><span>{String(n+1).padStart(2,'0')}</span><p>{h}</p></div></Reveal></li>)}</ol>}
      {p.stack&&<div className="build-stack"><Reveal><p className="small-label">THE STACK</p></Reveal><div className="build-stack-grid">{p.stack.map((g,n)=><Reveal key={g.group} delay={n*0.08}><div className="stack-group"><h3>{g.group}</h3><ul>{g.items.map(t=><li key={t}>{t}</li>)}</ul></div></Reveal>)}</div></div>}
    </section>:null}
    {extraMedia.length>0&&<section className="container section"><SectionHeading label="THE DETAIL" title="From thinking to making."/><ProjectGallery media={extraMedia}/></section>}
    <section className="container section story-grid"><Reveal><article><Eyebrow>04 / THE SOLUTION</Eyebrow><h2>What took shape.</h2><p>{p.solution}</p><Tags items={p.services}/></article></Reveal><Reveal delay={0.12}><article><Eyebrow>05 / OUTCOMES & CONTEXT</Eyebrow><h2>Where it stands.</h2><p>{p.results}</p><ProjectImpact project={p}/>{p.testimonial?.approved&&<blockquote><p>{p.testimonial.quote}</p><cite>{p.testimonial.author}</cite></blockquote>}{p.websiteUrl&&<a className="text-link" href={p.websiteUrl} target="_blank" rel="noopener noreferrer">Visit website <ArrowUpRight size={18}/></a>}</article></Reveal></section>
    {all.length>1&&<section className="container section"><SectionHeading label="KEEP EXPLORING" title="More work."/><div className="projects-grid projects-grid-related">{getRelatedProjects(p.slug).map((r,n)=><Reveal key={r.id} delay={n*0.1}><ProjectCard project={r}/></Reveal>)}</div></section>}
    <nav aria-label="Project navigation" className="container next-project"><Link href={`/projects/${prev.slug}`}><ArrowLeft size={19}/><span><small>PREVIOUS {noun}</small>{prev.title}</span></Link><Link href={`/projects/${next.slug}`}><span><small>NEXT {noun}</small>{next.title}</span><ArrowUpRight size={38}/></Link></nav>
    <FinalCTA title="Have a similar vision?" label="Let’s bring it to life." href={`/contact?project=${p.slug}`}/>
    <JsonLd data={{'@context':'https://schema.org','@type':'CreativeWork',name:p.title,description:p.description,url:`${site.url}/projects/${p.slug}/`,image:`${site.url}${p.heroImage}`,genre:p.sample?'Self-initiated design concept':(p.sector||'Digital product'),creator:{'@id':`${site.url}/#organization`},...(p.websiteUrl?{sameAs:p.websiteUrl}:{})}}/>
  </div>;
}
