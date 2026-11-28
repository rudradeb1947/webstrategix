'use client';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { motionTokens } from '@/lib/motion';

interface CounterProps {
  value: number; decimals?: number; suffix?: string; prefix?: string;
  duration?: number; currency?: string; compact?: boolean;
}
export function AnimatedCounter({ value, decimals = 0, suffix = '', prefix = '', duration = 1.4, currency, compact = false }: CounterProps) {
  const element = useRef<HTMLSpanElement>(null);
  const viewed = useInView(element, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals,
    notation: compact ? 'compact' : 'standard', ...(currency ? { style: 'currency', currency } : {}),
  });
  const finalValue = `${prefix}${formatter.format(value)}${suffix}`;
  useEffect(() => {
    const node = element.current;
    if (!node || !viewed) return;
    const numberFormat = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: decimals, maximumFractionDigits: decimals,
      notation: compact ? 'compact' : 'standard', ...(currency ? { style: 'currency', currency } : {}),
    });
    const render = (n: number) => { node.textContent = `${prefix}${numberFormat.format(n)}${suffix}`; };
    if (reduced) { render(value); return; }
    const controls = animate(0, value, {
      duration, ease: motionTokens.easeOut, onUpdate: render, onComplete: () => render(value),
    });
    return () => controls.stop();
  }, [viewed, reduced, value, decimals, compact, currency, prefix, suffix, duration]);
  return <span className="animated-counter"><span className="sr-only">{finalValue}</span><span ref={element} aria-hidden="true">{finalValue}</span></span>;
}
