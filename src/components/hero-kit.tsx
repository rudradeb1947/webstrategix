import { Fragment } from 'react';
import type { CSSProperties, PointerEvent } from 'react';

/** Splits a phrase into masked words that rise in sequence on first paint (pure CSS, no hydration wait). */
export function Words({text,start,className=''}:{text:string;start:number;className?:string}){
  const words=text.split(' ');
  return <>{words.map((w,i)=><Fragment key={i}><span className={`hx-word ${className}`}><span style={{'--d':`${start+i*0.07}s`} as CSSProperties}>{w}</span></span>{i<words.length-1&&' '}</Fragment>)}</>;
}

/** Drifting aurora, masked grid, cursor spotlight and film grain. Place inside a positioned, isolated section. */
export function Atmosphere({className=''}:{className?:string}){
  return <div className={`hx-bg ${className}`} aria-hidden="true"><span className="hx-aurora hx-aurora-a"/><span className="hx-aurora hx-aurora-b"/><span className="hx-aurora hx-aurora-c"/><span className="hx-grid"/><span className="hx-spot"/><span className="hx-grain"/></div>;
}

/** Feeds the Atmosphere spotlight with the pointer position, via CSS variables (no re-render). */
export function trackSpotlight(e:PointerEvent<HTMLElement>){
  if(e.pointerType!=='mouse')return;
  const r=e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--hx-mx',`${e.clientX-r.left}px`);
  e.currentTarget.style.setProperty('--hx-my',`${e.clientY-r.top}px`);
}
