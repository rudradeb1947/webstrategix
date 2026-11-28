'use client';
import { Button } from '@/components/ui';
export default function ErrorPage({reset}:{reset:()=>void}){return <section className="container error-state"><p className="eyebrow">A MOMENTARY DETOUR</p><h1>Something didn’t<br/>come together.</h1><p>Please try again, or head back to the homepage.</p><div><button className="button" onClick={reset}>Try again ↗</button><Button href="/" secondary>Back to home</Button></div></section>;}
