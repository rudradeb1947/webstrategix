'use client';
import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

/**
 * Inertial wheel scrolling. The page still scrolls natively (no transformed wrapper),
 * so sticky positioning, Motion's useScroll, find-in-page and scroll restoration keep working.
 * Touch keeps the platform's own scrolling. Disabled entirely for reduced-motion users.
 */
export function SmoothScroll(){
  const lenis=useRef<Lenis|null>(null);
  const pathname=usePathname();
  useEffect(()=>{
    const query=window.matchMedia('(prefers-reduced-motion: reduce)');
    const start=()=>{
      if(query.matches||lenis.current)return;
      lenis.current=new Lenis({
        autoRaf:true,
        lerp:0.09,
        wheelMultiplier:1,
        smoothWheel:true,
        allowNestedScroll:true,
        anchors:{offset:-110},
        stopInertiaOnNavigate:true,
        // Modal dialogs (menu, lightbox) scroll natively and lock the page underneath.
        prevent:node=>node instanceof HTMLElement&&node.closest('dialog[open]')!==null,
      });
    };
    const stop=()=>{lenis.current?.destroy();lenis.current=null;};
    const change=()=>{if(query.matches)stop();else start();};
    start();
    query.addEventListener('change',change);
    return()=>{query.removeEventListener('change',change);stop();};
  },[]);
  // Drop any in-flight inertia when the route changes so the new page starts where Next.js puts it.
  useEffect(()=>{const l=lenis.current;if(!l)return;l.stop();l.start();},[pathname]);
  return null;
}
