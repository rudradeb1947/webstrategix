'use client';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { processSteps, processRationale } from '@/content/company';
import { ServiceVisualization } from './service-visualization';
import { motionTokens } from '@/lib/motion';

const shortTitles = ['Discover', 'Strategize', 'Create', 'Launch', 'Grow'];
const stageVisuals = ['seo-organic-growth', 'digital-marketing', 'branding-creative-design', 'website-design-development', 'custom-software-solutions'];

export function ProcessTimeline() {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  const keyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % processSteps.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + processSteps.length) % processSteps.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = processSteps.length - 1;
    else return;
    event.preventDefault(); setActive(next); tabs.current[next]?.focus();
  };
  return <div className="process-explorer">
    <div className="process-tabs" role="tablist" aria-label="From ideas to impact">
      <div className="process-track" aria-hidden="true"><motion.div animate={{ scaleX: active / 4 }} transition={{ duration: reduced ? 0 : motionTokens.normal }}/></div>
      {processSteps.map((step, index) => <button key={step.title} role="tab" id={`${id}-tab-${index}`}
        aria-controls={`${id}-panel-${index}`} aria-selected={active === index} tabIndex={active === index ? 0 : -1}
        ref={element => { tabs.current[index] = element; }} onClick={() => setActive(index)} onKeyDown={event => keyboard(event, index)}>
        <span className="process-node"><span>0{index + 1}</span></span><strong>{shortTitles[index]}</strong><small>{step.short}</small>
      </button>)}
    </div>
    {processSteps.map((step, index) => <div key={step.title} role="tabpanel" id={`${id}-panel-${index}`}
      aria-labelledby={`${id}-tab-${index}`} hidden={active !== index} tabIndex={0} className="process-panel">
      <div className="process-panel-copy"><span className="small-label">0{index + 1} / {shortTitles[index].toUpperCase()}</span><h3>{step.short}</h3><p>{step.description}</p><p className="process-why"><span>WHY IT MATTERS</span>{processRationale[index]}</p>
        <ul className="process-deliverables">{step.deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}</ul></div>
      <div className="process-panel-art"><ServiceVisualization slug={stageVisuals[index]}/><span>THOUGHT → ACTION / STAGE 0{index + 1}</span></div>
    </div>)}
  </div>;
}

export function ProcessJourney() {
  const [active, setActive] = useState(0);
  const target = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target, offset: ['start 30%', 'end 70%'] });
  useEffect(() => {
    const sections = target.current?.querySelectorAll<HTMLElement>('[data-stage]');
    if (!sections) return;
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]) setActive(Number((visible[0].target as HTMLElement).dataset.stage));
    }, { rootMargin: '-20% 0px -40% 0px', threshold: [0, 0.2, 0.5] });
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return <section className="container process-journey" ref={target} aria-label="Our process in detail">
    <aside className="journey-visual"><span className="small-label">FROM FIRST QUESTION TO WHAT’S NEXT</span>
      <div key={active} className="journey-visual-art"><ServiceVisualization slug={stageVisuals[active]}/></div>
      <div className="journey-current"><span>0{active + 1} / 05</span><strong>{shortTitles[active]}</strong></div>
      <nav aria-label="Process stages">{processSteps.map((step, index) => <a key={step.title} href={`#stage-${index}`} aria-current={active === index ? 'step' : undefined}><span>0{index + 1}</span>{shortTitles[index]}<span aria-hidden="true">↗</span></a>)}</nav>
    </aside>
    <div className="journey-stages"><div className="journey-progress-line" aria-hidden="true"><motion.div style={{ scaleY: scrollYProgress }}/></div>
      {processSteps.map((step, index) => <article key={step.title} id={`stage-${index}`} data-stage={index} className={`journey-stage ${active === index ? 'is-current' : ''}`}>
        <span className="journey-stage-number">0{index + 1}</span><p className="eyebrow">{step.short}</p><h2>{step.title}</h2><p className="large-copy">{step.description}</p>
        <p className="stage-rationale">{processRationale[index]}</p><div className="journey-mobile-graphic"><ServiceVisualization slug={stageVisuals[index]} compact/></div>
        <p className="small-label">WHAT COMES OUT OF THIS STAGE</p><ul className="process-deliverables">{step.deliverables.map(deliverable => <li key={deliverable}>{deliverable}</li>)}</ul>
      </article>)}
    </div>
  </section>;
}
