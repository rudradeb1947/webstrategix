import { PageHero, FinalCTA } from '@/components/ui';
import { ProcessTimeline, ProcessJourney } from '@/components/process';
import { metadata as makeMetadata } from '@/lib/seo';
export const metadata=makeMetadata('Our process','From discovery and strategy to design, launch, and improvement. A transparent, collaborative process for purposeful digital work.','/process');
export default function Process(){return <><PageHero eyebrow="HOW WE GET THERE, TOGETHER" title="Good work has" accent="a clear direction." description="An intentional process that connects the first question with the next opportunity. Clear steps, shared decisions, and room for good ideas."/><div className="container process-preview"><ProcessTimeline/></div><ProcessJourney/><FinalCTA title="Let’s start with a conversation." label="Tell us where you are. We’ll figure out the next step together."/></>;}
