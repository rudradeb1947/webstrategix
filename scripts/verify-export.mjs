import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join,relative,sep } from 'node:path';
import assert from 'node:assert/strict';
const root='out';
const files=[];
function walk(dir){for(const entry of readdirSync(dir,{withFileTypes:true})){const p=join(dir,entry.name);if(entry.isDirectory())walk(p);else files.push(p);}}
walk(root);
const pages=files.filter(p=>p.endsWith('index.html')&&!p.includes('_next')&&!p.includes('_not-found')&&!/[\\/]404[\\/]/.test(p));
const errors=[];const titles=new Set();
for(const file of files){const parts=relative(root,file).split(sep);const segmentIndex=parts.findIndex(p=>p.startsWith('__next.'));if(segmentIndex>=0&&segmentIndex<parts.length-1&&file.endsWith('.txt')){const alias=join(root,...parts.slice(0,segmentIndex),parts.slice(segmentIndex).join('.'));if(!existsSync(alias))errors.push(`Missing static prefetch payload: ${alias}`);}}
for(const file of pages){
  const html=readFileSync(file,'utf8');const title=html.match(/<title>(.*?)<\/title>/)?.[1];
  if(!title)errors.push(`${file}: missing title`);
  if(titles.has(title))errors.push(`${file}: duplicate title`);titles.add(title);
  for(const pattern of [/<h1\b/, /<main\b/, /<meta name="description" content="[^"]+"/, /<link rel="canonical"/, /property="og:title"/,/name="twitter:card"/, /application\/ld\+json/])if(!pattern.test(html))errors.push(`${file}: missing ${pattern}`);
  if((html.match(/<h1\b/g)||[]).length!==1)errors.push(`${file}: expected one h1`);
  if(/<meta name="robots" content="[^"]*noindex/.test(html))errors.push(`${file}: unexpected noindex`);
  const references=[...html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)].map(m=>m[1]);
  for(const ref of references){const p=join(root,decodeURIComponent(ref));if(!existsSync(p)&&!existsSync(join(p,'index.html')))errors.push(`${file}: broken local reference ${ref}`);}
}
const home=readFileSync('out/index.html','utf8');
assert.match(home,/We turn ideas/);assert.match(home,/digital/);assert.match(home,/growth/);
assert.match(home,/ILLUSTRATIVE VISUALIZATION/);
assert.match(home,/not WebStrategix performance/);
assert.match(home,/Connected disciplines/);
assert.match(home,/From Ideas to Impact/);
assert.match(readFileSync('out/process/index.html','utf8'),/Opportunity mapping/);
assert.match(readFileSync('out/process/index.html','utf8'),/Ongoing support plan/);
assert.match(readFileSync('out/projects/index.html','utf8'),/TrainifyHub/);
assert.match(readFileSync('out/projects/index.html','utf8'),/SpinDine/);
assert.match(readFileSync('out/projects/index.html','utf8'),/Sudhra/);
assert.match(home,/Products in the real world/);
assert.match(readFileSync('out/contact/index.html','utf8'),/Prepare my enquiry/);
assert.match(readFileSync('out/contact/index.html','utf8'),/does not send or store/);
assert.match(readFileSync('out/projects/trainifyhub/index.html','utf8'),/Stripe checkout/);
assert.match(readFileSync('out/projects/spindine/index.html','utf8'),/WhatsApp Business Cloud API/);
assert.match(readFileSync('out/projects/sudhra/index.html','utf8'),/https:\/\/sudhra.com/);
assert.ok(existsSync('out/404.html'),'Static host must serve 404.html for unknown paths');
const sitemap=readFileSync('out/sitemap.xml','utf8');
for(const file of pages){const route=file.replaceAll('\\','/').replace(/^out/,'').replace(/index.html$/,'');if(!sitemap.includes(route))errors.push(`Sitemap missing ${route}`);}
assert.match(readFileSync('out/robots.txt','utf8'),/Allow: \//);
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`Verified ${pages.length} prerendered routes: meaningful HTML, unique titles, descriptions, canonical/OG/Twitter metadata, structured data, internal links, assets, sitemap, robots, and static 404.`);
console.log('Contact copy and project case studies verified. Browser interactions require separate browser QA.');
