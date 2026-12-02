import { FinalCTA } from '@/components/ui';
import { ProjectExplorer } from '@/components/filters';
import { WorkHero } from '@/components/work-hero';
import { getProjects } from '@/features/projects/repository';
import { metadata as makeMetadata, JsonLd } from '@/lib/seo';
import { site } from '@/config/site';
export const metadata=makeMetadata('Selected work','Learning platforms, restaurant software and brand websites designed and built by WebStrategix, from TrainifyHub to SpinDine and Sudhra.','/projects');
export default function Projects(){
  return <>
    <WorkHero projects={getProjects()}/>
    <section className="container portfolio-section"><ProjectExplorer/></section>
    <FinalCTA title="Your vision could be next."/>
    <JsonLd data={{'@context':'https://schema.org','@type':'CollectionPage',name:'Selected Work. Real Products.',description:'Platforms, products and websites designed and built end to end by WebStrategix.',isPartOf:{'@id':`${site.url}/#website`},hasPart:getProjects().map(p=>({'@type':'CreativeWork',name:p.title,url:`${site.url}/projects/${p.slug}/`}))}}/>
  </>;
}
