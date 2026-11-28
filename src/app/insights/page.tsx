import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getArticles } from '@/features/insights/repository';
import { ArticleExplorer } from '@/components/filters';
import { PageHero, FinalCTA, Eyebrow } from '@/components/ui';
import { ResponsiveImage } from '@/components/media';
import { metadata as makeMetadata } from '@/lib/seo';
export const metadata=makeMetadata('Insights & perspectives','Thoughts on strategy, brand design, websites, and software from WebStrategix. Practical ideas for your next digital move.','/insights');
export default function Insights(){const articles=getArticles();const featured=articles[0];return <><PageHero eyebrow="IDEAS WORTH EXPLORING" title="A fresh" accent="perspective." description="Notes on the ideas, decisions, and disciplines that shape better digital experiences."/>{featured&&<section className="container featured-article"><Link href={`/insights/${featured.slug}`}><ResponsiveImage src={featured.image} alt="Geometric illustration of a focused strategic direction" priority/></Link><div><Eyebrow>FEATURED PERSPECTIVE / {featured.category}</Eyebrow><h2><Link href={`/insights/${featured.slug}`}>{featured.title}</Link></h2><p>{featured.summary}</p><Link className="text-link" href={`/insights/${featured.slug}`}>Read the perspective <ArrowUpRight size={18}/></Link></div></section>}<section className="container section"><ArticleExplorer articles={articles}/></section><FinalCTA title="Turn a fresh perspective into a plan."/></>;}
