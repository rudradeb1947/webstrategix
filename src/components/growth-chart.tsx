'use client';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { chartGeometry, type ChartSeries } from '@/lib/visualization';
import { motionTokens } from '@/lib/motion';

export function GrowthChart({ series }: { series: ChartSeries }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const reduced = useReducedMotion();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  if (!series.points.length || series.points.some(point => !Number.isFinite(point.value))) return null;
  const { coordinates, path } = chartGeometry(series.points);
  const current = coordinates[Math.min(active, coordinates.length - 1)];
  const keyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % coordinates.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + coordinates.length) % coordinates.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = coordinates.length - 1;
    else return;
    event.preventDefault(); setActive(next); buttons.current[next]?.focus();
  };
  return <figure className="growth-chart" aria-labelledby={`${id}-title`}>
    <div className="chart-header"><div><p className="small-label">{series.verified ? 'VERIFIED DATA' : 'ILLUSTRATIVE VISUALIZATION'}</p><h3 id={`${id}-title`}>{series.title}</h3></div><span className="chart-mark" aria-hidden="true">↗</span></div>
    <div className="chart-output"><output aria-live="polite">{current.label}<strong>{current.value}<small> {series.unit}</small></strong></output><span>SELECT A STAGE<br/>TO EXPLORE THE CURVE</span></div>
    <svg viewBox="0 0 640 270" className="chart-svg" aria-hidden="true">
      <defs><linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".12"/><stop offset="1" stopColor="currentColor" stopOpacity="0"/></linearGradient></defs>
      {[55, 115, 175, 240].map(y => <line key={y} x1="32" y1={y} x2="608" y2={y} className="chart-gridline"/>)}
      <path d={`${path} L608,240 L32,240 Z`} fill={`url(#${id}-fill)`}/>
      <motion.path d={path} fill="none" stroke="currentColor" strokeWidth="2" initial={false} whileInView={reduced ? {} : { pathLength: [0, 1] }} viewport={{ once: true }} transition={{ duration: motionTokens.slow, ease: motionTokens.easeOut }}/>
      <line x1={current.x} x2={current.x} y1={current.y} y2="240" className="chart-active-line"/>
      {coordinates.map((point, index) => <g key={point.label} onPointerEnter={() => setActive(index)} onClick={() => setActive(index)}><circle cx={point.x} cy={point.y} r="22" fill="transparent"/>{active === index && <circle cx={point.x} cy={point.y} r="13" fill="currentColor" opacity=".12"/>}<circle cx={point.x} cy={point.y} r={active === index ? 5 : 3} fill={active === index ? 'currentColor' : '#1c1e20'} stroke="currentColor" strokeWidth="1.5"/></g>)}
    </svg>
    <div className="chart-selectors" aria-label="Chart stages">{coordinates.map((point, index) => <button key={point.label} ref={element => { buttons.current[index] = element; }} aria-pressed={active === index} onClick={() => setActive(index)} onKeyDown={event => keyboard(event, index)} aria-label={`${point.label}: ${point.value} ${series.unit || ''}`}><span>0{index + 1}</span>{point.label}</button>)}</div>
    <figcaption>{series.disclosure}</figcaption>
    <details className="chart-data"><summary>View data as a table</summary><table><caption>{series.verified ? series.title : 'Illustrative concept data'}</caption><thead><tr><th scope="col">Stage</th><th scope="col">{series.unit || 'Value'}</th></tr></thead><tbody>{series.points.map(point => <tr key={point.label}><th scope="row">{point.label}</th><td>{point.value}</td></tr>)}</tbody></table></details>
  </figure>;
}
