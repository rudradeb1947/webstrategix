import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/config/site';
export function metadata(title:string, description:string, path:string, image='/branding/social-card.png'): Metadata {
  if(image.endsWith('.svg')) image='/branding/social-card.png';
  const url = `${site.url}${path === '/' ? '/' : `${path}/`}`;
  return {title,description,alternates:{canonical:url},openGraph:{title:`${title} — WebStrategix`,description,url,siteName:site.name,type:'website',images:[{url:`${site.url}${image}`,width:1200,height:630,alt:title}]},twitter:{card:'summary_large_image',title,description,images:[`${site.url}${image}`]}};
}
export function JsonLd({data}:{data:Record<string,unknown>}) {return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>;}
export function Breadcrumbs({items}:{items:{name:string;path:string}[]}) {
  return <><nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/">Home</Link>{items.map(i=><span key={i.path}><span aria-hidden="true"> / </span><Link href={i.path}>{i.name}</Link></span>)}</nav><JsonLd data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{name:'Home',path:'/'},...items].map((i,index)=>({'@type':'ListItem',position:index+1,name:i.name,item:`${site.url}${i.path}`}))}}/></>;
}
