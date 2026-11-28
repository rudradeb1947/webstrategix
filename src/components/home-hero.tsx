'use client';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Code2, CreditCard, MessageCircle } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { Fragment } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import type { Project } from '@/features/projects/types';
import { BrowserFrame } from './browser-frame';
import { AnimatedCounter } from './animated-counter';
import { Magnetic } from './motion';

/** Splits a phrase into masked words that rise in sequence on first paint (pure CSS, no hydration wait). */
function Words({text,start,className=''}:{text:string;start:number;className?:string}){
  const words=text.split(' ');
  return <>{words.map((w,i)=><Fragment key={i}><span className={`hx-word ${className}`}><span style={{'--d':`${start+i*0.07}s`} as CSSProperties}>{w}</span></span>{i<words.length-1&&' '}</Fragment>)}</>;
}

/** The home hero: editorial headline on the left, the real portfolio as a tilting 3D deck on the right. */
export function HomeHero({projects,disciplines}:{projects:Project[];disciplines:number}){
  const reduced=useReducedMotion();
  const px=useMotionValue(0);const py=useMotionValue(0);
  const sx=useSpring(px,{stiffness:70,damping:20,mass:0.8});const sy=useSpring(py,{stiffness:70,damping:20,mass:0.8});
  const rotateY=useTransform(sx,v=>-14+v*9);
  const rotateX=useTransform(sy,v=>7-v*7);
  const move=(e:PointerEvent<HTMLElement>)=>{
    if(e.pointerType!=='mouse')return;
    const r=e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--hx-mx',`${e.clientX-r.left}px`);e.currentTarget.style.setProperty('--hx-my',`${e.clientY-r.top}px`);
    if(reduced)return;px.set((e.clientX-r.left)/r.width-0.5);py.set((e.clientY-r.top)/r.height-0.5);
  };
  const leave=()=>{px.set(0);py.set(0);};
  // Deck order: back, main, front. Falls back gracefully if fewer projects exist.
  const [main,back,front]=[projects[0],projects[2],projects[1]];
  const names=projects.map(p=>p.title);
  const shipped=names.length>1?`${names.slice(0,-1).join(', ')} & ${names.at(-1)}`:names[0];
  return <section className="hx" onPointerMove={move} onPointerLeave={leave}>
    <div className="hx-bg" aria-hidden="true"><span className="hx-aurora hx-aurora-a"/><span className="hx-aurora hx-aurora-b"/><span className="hx-aurora hx-aurora-c"/><span className="hx-grid"/><span className="hx-spot"/><span className="hx-grain"/></div>
    <div className="container hx-inner">
      <div className="hx-copy">
        <Link href="#work" className="hx-badge"><i aria-hidden="true"/><span><b>Recently shipped</b>{shipped}</span><ArrowUpRight size={14} aria-hidden="true"/></Link>
        <h1 className="hx-title">
          <span className="hx-line"><Words text="We turn ideas" start={0.15}/></span>{' '}
          <span className="hx-line"><Words text="into" start={0.36}/> <Words text="digital" start={0.43} className="hx-gold"/></span>{' '}
          <span className="hx-line"><Words text="growth" start={0.52} className="hx-gold"/><span className="hx-word"><span className="hx-period" style={{'--d':'0.6s'} as CSSProperties}>.</span></span></span>
        </h1>
        <p className="hx-lede">From Marketing &amp; Branding to Web &amp; Software Solutions, we build strategies that turn clicks into customers and businesses into brands.</p>
        <div className="hx-actions">
          <Magnetic strength={0.18}><Link href="/projects" className="button hx-primary">Explore Our Work<ArrowUpRight size={18} aria-hidden="true"/></Link></Magnetic>
          <Link href="/contact" className="hx-ghost"><span>Let’s Talk Strategy</span><ArrowUpRight size={16} aria-hidden="true"/></Link>
        </div>
        <dl className="hx-stats">
          <div><dt>Products shipped</dt><dd><AnimatedCounter value={projects.length}/></dd></div>
          <div><dt>Connected disciplines</dt><dd><AnimatedCounter value={disciplines}/></dd></div>
          <div><dt>One team, end to end</dt><dd className="hx-stat-text">Strategy <span>→</span> Code</dd></div>
        </dl>
      </div>

      <div className="hx-stage" aria-hidden="true">
        <div className="hx-halo"/>
        <motion.div className="hx-deck" style={reduced?undefined:{rotateX,rotateY}}>
          {back&&<Layer className="hx-layer-back" accent={back.accent}><BrowserFrame project={back} priority/></Layer>}
          {main&&<Layer className="hx-layer-main" accent={main.accent}><BrowserFrame project={main} priority/></Layer>}
          {front&&<Layer className="hx-layer-front" accent={front.accent}><BrowserFrame project={front} priority/></Layer>}
          <Chip className="hx-chip-live"><i className="hx-live"/><span><b>Live</b>{projects.find(p=>p.domain)?.domain||'In production'}</span></Chip>
          <Chip className="hx-chip-pay" icon={<CreditCard size={15}/>}><span><b>Stripe checkout</b>Coupons, VAT &amp; invoicing</span></Chip>
          <Chip className="hx-chip-msg" icon={<MessageCircle size={15}/>}><span><b>WhatsApp campaigns</b>Per-message delivery tracking</span></Chip>
          <Chip className="hx-chip-code" icon={<Code2 size={15}/>}><span><b>React · Django</b>PostgreSQL · Redis · AWS</span></Chip>
        </motion.div>
      </div>
    </div>

    <div className="container hx-foot">
      <a href="#introduction" className="hx-scroll"><span className="hx-mouse"><ArrowDown size={13}/></span>Scroll to discover</a>
      <span className="hx-foot-mid">Strategy · Creativity · Technology</span>
      <span className="hx-foot-end">Independent thinking. Connected solutions.</span>
    </div>
  </section>;
}

function Layer({className,accent,children}:{className:string;accent?:string;children:ReactNode}){
  return <div className={`hx-layer ${className}`} style={{'--accent':accent||'var(--gold)'} as CSSProperties}><div className="hx-float">{children}</div></div>;
}
function Chip({className,icon,children}:{className:string;icon?:ReactNode;children:ReactNode}){
  return <div className={`hx-chip ${className}`}><div className="hx-chip-inner">{icon&&<span className="hx-chip-icon">{icon}</span>}{children}</div></div>;
}
