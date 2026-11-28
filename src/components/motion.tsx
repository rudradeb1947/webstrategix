'use client';
import { motion, useInView, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { useRef } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { motionTokens, revealTransition } from '@/lib/motion';

/**
 * Viewport reveal. The hidden state only applies once the inline `js` class is on <html>,
 * so server HTML stays readable without JavaScript. The transition itself is pure CSS
 * (opacity / transform / blur), which keeps it on the compositor and off React's render path.
 */
export function Reveal({children,className='',delay=0,variant='rise'}:{children:ReactNode;className?:string;delay?:number;variant?:'rise'|'fade'|'scale'}) {
  const ref=useRef<HTMLDivElement>(null);
  const inView=useInView(ref,{once:true,margin:'0px 0px -8% 0px'});
  const style=delay?{'--reveal-delay':`${delay}s`} as CSSProperties:undefined;
  return <div ref={ref} className={`reveal reveal-${variant} ${className}`} data-revealed={inView||undefined} style={style}>{children}</div>;
}

/** Headings rise out of a soft mask, line by line. */
export function AnimatedHeading({children,delay=0}:{children:ReactNode;delay?:number}) {return <Reveal className="heading-reveal" delay={delay}>{children}</Reveal>;}

export function PageTransition({children}:{children:ReactNode}) {const reduced=useReducedMotion();return <motion.div initial={false} animate={reduced?{opacity:1,y:0}:{opacity:[0.85,1],y:[6,0]}} transition={{duration:reduced?0:motionTokens.normal,ease:motionTokens.easeOut}}>{children}</motion.div>;}
export function AnimatedDivider(){const reduced=useReducedMotion();return <motion.div className="animated-divider" aria-hidden="true" initial={false} whileInView={reduced?{}:{scaleX:[0,1]}} viewport={{once:true}} transition={{...revealTransition,duration:1.2}}/>;}
export function ScrollProgress(){const {scrollYProgress}=useScroll();const scaleX=useSpring(scrollYProgress,{stiffness:140,damping:30});return <motion.div className="scroll-progress" style={{scaleX}} aria-hidden="true"/>;}
export function ReadingProgress({children}:{children:ReactNode}){const target=useRef<HTMLDivElement>(null);const {scrollYProgress}=useScroll({target,offset:['start 25%','end 70%']});return <div ref={target} className="reading-scope"><div className="reading-track" aria-hidden="true"><motion.div style={{scaleY:scrollYProgress}}/></div>{children}</div>;}

/** Pulls its content gently toward a mouse pointer. Touch and reduced-motion users get a static element. */
export function Magnetic({children,strength=0.3,className=''}:{children:ReactNode;strength?:number;className?:string}){
  const reduced=useReducedMotion();
  const x=useSpring(0,{stiffness:180,damping:15,mass:0.5});const y=useSpring(0,{stiffness:180,damping:15,mass:0.5});
  const move=(e:PointerEvent<HTMLSpanElement>)=>{if(reduced||e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();x.set((e.clientX-(r.left+r.width/2))*strength);y.set((e.clientY-(r.top+r.height/2))*strength);};
  const reset=()=>{x.set(0);y.set(0);};
  return <motion.span className={`magnetic ${className}`} style={{x,y}} onPointerMove={move} onPointerLeave={reset}>{children}</motion.span>;
}
