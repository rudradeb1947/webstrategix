import { PageHero, FinalCTA } from '@/components/ui';
import { ProjectExplorer } from '@/components/filters';
import { metadata as makeMetadata } from '@/lib/seo';
export const metadata=makeMetadata('Selected work','Learning platforms, restaurant software and brand websites designed and built by WebStrategix, from TrainifyHub to SpinDine and Sudhra.','/projects');
export default function Projects(){return <><PageHero eyebrow="STRATEGY, IN PRACTICE" title="Selected Work." accent="Real Products." description="Platforms, products and websites we have designed and built end to end — each one shaped by strategy, creativity and technology."/><section className="container portfolio-section"><ProjectExplorer/></section><FinalCTA title="Your vision could be next."/></>;}
