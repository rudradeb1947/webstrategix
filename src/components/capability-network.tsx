'use client';
import { useState } from 'react';
const capabilities = [
  {title:'Strategy',description:'Understand the business, define the right problem, and give the work a clear direction.'},
  {title:'Creativity',description:'Make the strategy tangible through a distinctive identity, clear language, and purposeful design.'},
  {title:'Technology',description:'Build dependable experiences and tools that support real people and evolving business needs.'},
];
export function CapabilityNetwork(){const [active,setActive]=useState(0);return <div className="capability-network">
  <span className="small-label">THREE PERSPECTIVES. ONE PURPOSE.</span><div className="capability-map" data-active={active}>
    <svg viewBox="0 0 500 400" aria-hidden="true"><circle cx="185" cy="160" r="112"/><circle cx="315" cy="160" r="112"/><circle cx="250" cy="265" r="112"/><path d="M185 160 315 160 250 265Z"/><circle cx="250" cy="195" r="10" className="capability-center"/><text x="250" y="226" textAnchor="middle">GROWTH</text></svg>
    {capabilities.map((capability,index)=><button key={capability.title} className={`capability-node capability-node-${index}`} aria-pressed={active===index} onClick={()=>setActive(index)}><span>0{index+1}</span>{capability.title}</button>)}
  </div><div className="capability-description" aria-live="polite"><strong>{capabilities[active].title}</strong><p>{capabilities[active].description}</p></div>
  </div>;}
