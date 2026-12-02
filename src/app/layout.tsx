import type { Metadata, Viewport } from 'next';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-500.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import 'lenis/dist/lenis.css';
import './globals.css';
import './premium.css';
import './experience.css';
import './hero.css';
import './work.css';
import { Header, Footer } from '@/components/layout';
import { JsonLd } from '@/lib/seo';
import { SmoothScroll } from '@/components/smooth-scroll';
import { site } from '@/config/site';
export const metadata: Metadata = {metadataBase:new URL(site.url),title:{default:'WebStrategix — Smart Strategy. Real Growth.',template:'%s | WebStrategix'},description:site.description,icons:{icon:'/branding/favicon.svg'},robots:{index:true,follow:true}};
export const viewport: Viewport = {width:'device-width',initialScale:1,themeColor:'#07080a'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"document.documentElement.classList.add('js')"}}/></head><body><SmoothScroll/><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main" tabIndex={-1}>{children}</main><Footer/><JsonLd data={{'@context':'https://schema.org','@graph':[{'@type':'Organization','@id':`${site.url}/#organization`,name:site.name,url:site.url,logo:`${site.url}/branding/webstrategix-logo.jpg`,...(site.email?{email:site.email}:{}),sameAs:site.socials.map(s=>s.url)},{'@type':'WebSite','@id':`${site.url}/#website`,name:site.name,url:site.url,publisher:{'@id':`${site.url}/#organization`}}]}}/></body></html>;}
