'use client';
import { motion, useReducedMotion, useSpring } from 'motion/react';
import type { PointerEvent, ReactNode } from 'react';

/** Tilts its content toward a mouse pointer with a soft light glare. Touch and reduced-motion users get a flat element. */
export function Tilt({children,max=4,className=''}:{children:ReactNode;max?:number;className?:string}){
  const reduced=useReducedMotion();
  const rx=useSpring(0,{stiffness:140,damping:18});const ry=useSpring(0,{stiffness:140,damping:18});
  const move=(e:PointerEvent<HTMLDivElement>)=>{
    if(reduced||e.pointerType!=='mouse')return;
    const r=e.currentTarget.getBoundingClientRect();const x=(e.clientX-r.left)/r.width;const y=(e.clientY-r.top)/r.height;
    ry.set((x-0.5)*max*2);rx.set(-(y-0.5)*max*2);
    e.currentTarget.style.setProperty('--gx',`${x*100}%`);e.currentTarget.style.setProperty('--gy',`${y*100}%`);
  };
  const leave=()=>{rx.set(0);ry.set(0);};
  return <motion.div className={`tilt ${className}`} style={{rotateX:rx,rotateY:ry,transformPerspective:1400}} onPointerMove={move} onPointerLeave={leave}>{children}<span className="tilt-glare" aria-hidden="true"/></motion.div>;
}
