import { ArrowUpRight, Asterisk } from 'lucide-react';
import { Eyebrow, SectionHeading, TextLink, FinalCTA } from '@/components/ui';
import { HomeHero } from '@/components/home-hero';
import { Reveal, AnimatedDivider } from '@/components/motion';
import { WorkShowcase } from '@/components/work-showcase';
import { ArticleCard } from '@/components/filters';
import { ProcessTimeline } from '@/components/process';
import { getFeaturedProjects } from '@/features/projects/repository';
const featured=getFeaturedProjects();
import { getServices } from '@/features/services/repository';
import { getArticles } from '@/features/insights/repository';
import { values, testimonials } from '@/content/company';
import { metadata as makeMetadata } from '@/lib/seo';
import { ServiceExplorer } from '@/components/service-explorer';
import { MetricsStrip } from '@/components/metrics-strip';
import { GrowthChart } from '@/components/growth-chart';
import { methodologyIllustration } from '@/content/chart-data';
export const metadata=makeMetadata('We turn ideas into digital growth','A digital growth partner bringing strategy, branding, marketing, websites, and software together. Discover a more considered way to grow.','/');
export default function Home(){return <>
  <HomeHero projects={featured} disciplines={getServices().length}/>
  <div className="capability-strip" aria-label="Our capabilities"><div className="marquee-track">{[0,1].map(copy=><div key={copy} className="marquee-group" aria-hidden={copy===1||undefined}>{['STRATEGY','BRANDING','MARKETING','WEB DEVELOPMENT','SOFTWARE SOLUTIONS','PRODUCT ENGINEERING','SEO'].map(s=><span key={s}>{s}<Asterisk aria-hidden="true"/></span>)}</div>)}</div></div>
  <section id="introduction" className="container section intro-section"><Eyebrow>01 / A MORE CONNECTED APPROACH</Eyebrow><div className="intro-layout"><Reveal><h2>Smart strategy.<br/>Real <em>growth.</em></h2></Reveal><div className="intro-copy"><p className="large-copy">Great things happen when the right ideas come together.</p><p>We’re WebStrategix — a digital growth partner at the intersection of strategy, creativity, and technology. We connect the dots between where your business is and where you want it to be.</p><p>From your first impression to your next big move, we bring thoughtful ideas and purposeful execution to every touchpoint.</p><TextLink href="/about">Get to know us</TextLink></div></div></section>
  <MetricsStrip/>
  <section className="services-showcase"><div className="container section"><Reveal><SectionHeading label="02 / THE RIGHT MINDS. THE RIGHT TOOLS." title="Different disciplines. One direction." href="/services" link="All services"/></Reveal><ServiceExplorer services={getServices()}/></div></section>
  <section id="work" className="container section work-section"><Reveal><SectionHeading label="03 / SELECTED WORK" title="Products in the real world." href="/projects" link="Explore all work"><>Learning platforms, restaurant software and brand websites, designed and built end to end. Each one solves a real business problem for the people who use it every day.</></SectionHeading></Reveal><WorkShowcase projects={featured}/></section>
  <section className="process-home surface-section"><div className="container section"><Reveal><SectionHeading label="04 / A CLEAR PATH. A SHARED AMBITION." title="From Ideas to Impact." href="/process" link="Our process"/></Reveal><ProcessTimeline/></div></section>
  <section className="container section why-section"><div><Eyebrow>05 / THE WAY WE WORK</Eyebrow><h2>Thoughtful by nature.<br/><em>Intentional</em> by design.</h2><p>Good partnerships are built on more than deliverables. Here’s what you can expect from ours.</p><div className="why-symbol" aria-hidden="true"><Asterisk strokeWidth={0.65}/></div></div><div className="values-list">{values.map((v,i)=><div key={v[0]}><span>0{i+1}</span><div><h3>{v[0]}</h3><p>{v[1]}</p></div><ArrowUpRight size={19}/></div>)}</div></section>
  <section className="container section growth-methodology"><div><Eyebrow>THE NEXT USEFUL IMPROVEMENT</Eyebrow><h2>Growth is a series of <em>better decisions.</em></h2><p>A launch is a beginning. We connect what you learn with what you do next—reviewing the available evidence, refining the experience, and moving forward with purpose.</p><TextLink href="/process">Explore the thinking</TextLink><p className="methodology-note">The curve is a concept demonstration, not a performance claim. Real progress is measured against the goals we agree together.</p></div><GrowthChart series={methodologyIllustration}/></section>
  <section className="brand-statement"><div className="container"><AnimatedDivider/><Eyebrow>BUILT WITH PURPOSE. MADE TO MOVE YOU FORWARD.</Eyebrow><Reveal><h2>We don’t just build<br/>digital experiences.<br/>We build <em>opportunities<br/>for growth.</em></h2></Reveal><span className="statement-asterisk" aria-hidden="true">✳</span></div></section>
  {testimonials.filter(t=>t.approved).length>0&&<section className="container section"><SectionHeading label="IN THEIR WORDS" title="Built on trust."/>{testimonials.filter(t=>t.approved).map(t=><blockquote key={t.name}><p>{t.quote}</p><cite>{t.name}{t.role&&` / ${t.role}`}</cite></blockquote>)}</section>}
  <section className="container section"><SectionHeading label="06 / NOTES, IDEAS & PERSPECTIVES" title="A little food for thought." href="/insights" link="All insights"/><div className="articles-grid">{getArticles().slice(0,3).map((a,i)=><Reveal key={a.slug} delay={i*0.1}><ArticleCard article={a}/></Reveal>)}</div></section><FinalCTA/>
</>;}
