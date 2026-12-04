import {test} from "node:test";
import assert from "node:assert/strict";
import router from "../src/router.js";
const base="https://eidos.pixelinfinite.com.br";
const get=async path=>router.fetch(new Request(base+path));
test("Eidos home is commercial and distinguishes published work from non-official studies",async()=>{
 const r=await get("/");assert.equal(r.status,200);
 const h=await r.text();
 for(const s of ["Pedir um orçamento","NeedTech","PROJETO PUBLICADO","ESTUDO NÃO OFICIAL","/briefing","/web","/ads"])assert.ok(h.includes(s),s);
 assert.match(h,/data-gallery-filter="todos"/);assert.match(h,/data-device-switch/);
 assert.match(h,/https:\/\/needtechdf\.com\.br\//);
 assert.match(h,/Espaço Brenna Vilas Bôas/);assert.match(h,/FASTT CLEAN/);
 assert.doesNotMatch(h,/<form[^>]*action=["']https?:/);
});
test("public service pages have distinct canonical and no fabricated numbers",async()=>{
 for(const [path,token] of [["/web","Sites institucionais"],["/ads","Google Ads"],["/cases/needtech","Bling"]]){
 const r=await get(path);assert.equal(r.status,200,path);
 const html=await r.text();assert.ok(html.includes(token),path);
 assert.ok(html.includes('href="'+base+path+'"'),path);
 assert.match(html,/property="og:image"/);assert.match(html,/data-track/);
 }
 const ads=await(await get("/ads")).text();assert.match(ads,/sem autorização/);
 const c=await(await get("/cases/needtech")).text();assert.match(c,/não uma captura de tela|NÃO É SCREENSHOT/);
 assert.doesNotMatch(c,/\d+% de (aumento|conversão)/i);
});
test("briefing stays client-side and unconnected to CRM",async()=>{
 const r=await get("/briefing"),h=await r.text();
 assert.equal(r.status,200);assert.match(r.headers.get("x-robots-tag"),/noindex/);
 assert.match(h,/id="eidos-brief"/);assert.match(h,/mailto:angel@pixelinfinite\.com\.br/);
 assert.match(h,/Nenhum conteúdo do briefing é enviado/);
 assert.doesNotMatch(h,/action="\/(api|crm)|fetch\(["']https:\/\/.*seraphim/i);
});
test("SEO sitemap, OG image and strict unknown routing",async()=>{
 const site=await(await get("/sitemap.xml")).text();
 for(const path of ["/web","/ads","/cases/needtech","/privacidade"])assert.ok(site.includes(base+path));
 assert.ok(!site.includes(base+"/briefing"));
 const og=await get("/og-cover.png");assert.equal(og.status,200);assert.match(og.headers.get("content-type"),/png/);
 assert.ok((await og.arrayBuffer()).byteLength>1000);
 assert.equal((await get("/unknown-route")).status,404);
 assert.equal((await get("/contato")).status,302);
});
test("analytics API only accepts anonymous allowlisted event names from official origin",async()=>{
 const events=[];const env={EIDOS_ANALYTICS:{writeDataPoint:item=>events.push(item)}};
 const post=(body,headers={},url=base+"/events")=>router.fetch(new Request(url,{method:"POST",headers:{"content-type":"text/plain",origin:base,...headers},body}),env);
 assert.equal((await post('{"event":"cta_briefing"}')).status,204);
 assert.deepEqual(events[0].blobs,["cta_briefing","eidos-site"]);
 assert.equal((await post('{"event":"cta_briefing","email":"x@example.com"}')).status,400);
 assert.equal((await post('{"event":"email:x@example.com"}')).status,400);
 assert.equal((await post('{"event":"cta_ads"}',{origin:"https://evil.example.com"})).status,403);
 assert.equal((await post('not-json')).status,400);
 assert.equal((await post('{"event":"cta_ads"}',{},'https://fastt-clean.pixelinfinite.com.br/events')).status,405);
 assert.equal((await router.fetch(new Request(base+"/other",{method:"POST"}))).status,405);
 assert.equal(events.length,1);
});
test("prospect previews preserve noindex and final presentation",async()=>{
 for(const slug of ["bocca","criative","fastt-clean","brenna-vilas-boas"]){
  const r=await get("/preview/"+slug);assert.equal(r.status,200);
  assert.match(r.headers.get("x-robots-tag"),/noindex/);
  const html=await r.text();assert.doesNotMatch(html,/DEMONSTRAÇÃO NÃO OFICIAL|Proposta visual (da )?Eidos|Conceito Eidos/i);
 }
});

test("Eidos navigation stays concise, animations are progressive, and copy stays natural",async()=>{
 const html=await(await get("/")).text();
 const nav=html.match(/<nav class="nav" id="nav"[\s\S]*?<\/nav>/)?.[0];
 assert.ok(nav,"primary navigation");
 assert.equal((nav.match(/<a /g)||[]).length,4,"only three menu links and one CTA");
 for(const label of ["Projetos","Serviços","Estúdio","Pedir proposta"])assert.ok(nav.includes(label));
 assert.doesNotMatch(nav,/Expertise|Método|<a[^>]*>Web<\/a>|<a[^>]*>Ads<\/a>/);
 assert.match(html,/craft-rail__line/);
 assert.match(html,/site-progress/);
 assert.match(html,/studio-orbit/);
 assert.match(html,/prefers-reduced-motion/);
 assert.match(html,/scroll-snap-type:x mandatory/);
 assert.match(html,/Uma boa ideia merece mais do que um modelo pronto/);
 assert.doesNotMatch(html,/Form follows feeling|IMAGINATION \/ IN MOTION|Sua próxima grande ideia/);
 assert.doesNotMatch(html,/home-proof|eidos-finalcta|home-quickline/);
 const web=await(await get("/web")).text();
 assert.match(web,/Seu site precisa/);
 assert.match(web,/site-progress/);
 const ads=await(await get("/ads")).text();
 assert.match(ads,/A gente ajuda você a anunciar/);
 assert.match(ads,/Pedir proposta/);
});
