import { getContentMetrics } from '@/content/metrics';
import { AnimatedCounter } from './animated-counter';
export function MetricsStrip(){return <section className="container metrics-strip" aria-label="Explore WebStrategix content"><div className="metrics-intro"><span className="small-label">A CONNECTED<br/>BODY OF THINKING.</span><p>Explore what<br/>we bring together.</p></div>{getContentMetrics().map(metric=><div className="content-metric" key={metric.id}><AnimatedCounter value={metric.value}/><h3>{metric.label}</h3><p>{metric.detail}</p></div>)}</section>;}
