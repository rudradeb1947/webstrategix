'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '@/features/services/repository';
import { ServiceVisualization } from './service-visualization';

export function ServiceExplorer({ services }: { services: Service[] }) {
  const [active, setActive] = useState(0);
  if (!services.length) return null;
  const selected = services[active] || services[0];
  return <div className="service-explorer">
    <div className="service-explorer-list">{services.map((service, index) => <Link key={service.slug}
      href={`/services/${service.slug}`} className={`service-editorial-link ${active === index ? 'is-active' : ''}`}
      onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)}>
      <span className="service-index">{service.number}</span><div><h3>{service.title}</h3><p>{service.summary}</p></div>
      <ArrowUpRight aria-hidden="true"/><div className="mobile-service-art"><ServiceVisualization slug={service.slug} compact/></div>
    </Link>)}</div>
    <aside className="service-explorer-preview" aria-hidden="true"><span className="small-label">CAPABILITY STUDY / {selected.number}</span>
      <div key={selected.slug} className="service-preview-art"><ServiceVisualization slug={selected.slug}/></div>
      <div className="service-preview-footer"><span>{selected.shortTitle}</span><span>CONNECTED THINKING. ↗</span></div>
    </aside>
  </div>;
}
