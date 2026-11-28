import type { Project } from '@/features/projects/types';
import { AnimatedCounter } from './animated-counter';
import { GrowthChart } from './growth-chart';

export function ProjectImpact({ project }: { project: Project }) {
  const metrics = project.metrics?.filter(metric => metric.verified) || [];
  const charts = project.resultSeries?.filter(series => series.verified && series.points.length > 0 && series.points.every(point => Number.isFinite(point.value))) || [];
  if (!metrics.length && !charts.length) return null;
  return <div className="verified-impact" aria-label="Verified project results">
    {metrics.length > 0 && <div className="verified-impact-grid">{metrics.map(metric => <div className="metric" key={metric.label}><strong>{typeof metric.numericValue === 'number' && Number.isFinite(metric.numericValue)
      ? <AnimatedCounter value={metric.numericValue} decimals={metric.decimals} prefix={metric.prefix} suffix={metric.suffix}/>
      : metric.value}</strong><span>{metric.label}</span></div>)}</div>}
    {charts.map(series => <GrowthChart key={series.id} series={series}/>)}
  </div>;
}
