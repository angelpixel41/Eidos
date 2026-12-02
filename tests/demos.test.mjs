import {test} from "node:test";
import assert from "node:assert/strict";
import router from "../src/router.js";
import victoriaPreview from "../src/victoria-hanna-preview.js";
import {projects,bySlug,renderProject} from "../src/demos.js";
test("catalog has 13 unique non-official concepts",()=>{
 assert.equal(projects.length,13);
 assert.equal(new Set(projects.map(p=>p.slug)).size,13);
 for(const p of projects){
  assert.equal(bySlug.get(p.slug),p);
  const html=renderProject(p);
  assert.doesNotMatch(html,/DEMONSTRAÇÃO NÃO OFICIAL|Proposta visual (da )?Eidos|Conceito Eidos|Projeto Eidos/i);
  assert.match(html,/noindex,nofollow,noarchive/);
  assert.match(html,/Nenhum dado é enviado/);
  assert.doesNotMatch(html,/wa\.me|api\.whatsapp\.com/);
 }
});
test("preview route serves demo and excludes indexing",async()=>{
 const res=await router.fetch(new Request("https://eidos.pixelinfinite.com.br/preview/bocca"));
 assert.equal(res.status,200);
 assert.match(res.headers.get("x-robots-tag"),/noindex/);
 assert.match(await res.text(),/Bocca Odontologia/);
});
test("client subdomain serves only its concept",async()=>{
 const res=await router.fetch(new Request("https://ph-ar.pixelinfinite.com.br/"));
 assert.equal(res.status,200);
 assert.match(await res.text(),/PH Ar Condicionado/);
 assert.equal((await router.fetch(new Request("https://ph-ar.pixelinfinite.com.br/nope"))).status,404);
});
test("wrong host is rejected",async()=>{
 assert.equal((await router.fetch(new Request("https://evil.example.com/"))).status,404);
 assert.equal((await router.fetch(new Request("https://unknown.pixelinfinite.com.br/"))).status,404);
});
test("HEAD and request safety",async()=>{
 const r=await router.fetch(new Request("https://jl-vidros.pixelinfinite.com.br/",{method:"HEAD"}));
 assert.equal(r.status,200);
 assert.equal(await r.text(),"");
 assert.equal((await router.fetch(new Request("https://jl-vidros.pixelinfinite.com.br/",{method:"POST"}))).status,405);
});

test("featured demos include real social references but never fake forms",async()=>{for(const slug of ["ph-ar","brenna-vilas-boas","fastt-clean"]){const r=await router.fetch(new Request("https://"+slug+".pixelinfinite.com.br/"));assert.equal(r.status,200);const html=await r.text();assert.doesNotMatch(html,/DEMONSTRAÇÃO NÃO OFICIAL|Proposta visual (da )?Eidos|Conceito Eidos|Projeto Eidos/i);assert.match(html,/noindex,nofollow,noarchive/);assert.match(html,/name="viewport"/);assert.doesNotMatch(html,/<form/i);if(slug!=="ph-ar")assert.match(html,/instagram.com/);}});

test("FASTT CLEAN dedicated design is safe, responsive and source-linked",async()=>{
 const url="https://fastt-clean.pixelinfinite.com.br/";
 const r=await router.fetch(new Request(url));
 assert.equal(r.status,200);
 assert.match(r.headers.get("x-robots-tag"),/noindex/);
 assert.match(r.headers.get("content-security-policy"),/frame-ancestors 'none'/);
 const h=await r.text();
 for(const id of ["inicio","servicos","galeria","processo","contato"])assert.match(h,new RegExp('id="'+id+'"'));
 for(const label of ["Lavagem técnica","Higienização interna","Polimento","Vitrificação","Restauração de faróis","Interior e couro"])assert.ok(h.includes(label));
 assert.match(h,/Ver trabalhos no Instagram/);
 assert.doesNotMatch(h,/Arte conceitual|Ilustração original de conceito|Jornada sugerida/);
 assert.match(h,/prefers-reduced-motion/);
 assert.match(h,/instagram\.com\/fasttclean/);
 assert.doesNotMatch(h,/<form|wa\.me|api\.whatsapp\.com|99253-8409/i);
 const preview=await router.fetch(new Request("https://eidos.pixelinfinite.com.br/preview/fastt-clean"));
 assert.equal(await preview.text(),h);
});

test("Brenna redesign is isolated and transparent",async()=>{
 const direct=await router.fetch(new Request("https://brenna-vilas-boas.pixelinfinite.com.br/"));
 const preview=await router.fetch(new Request("https://eidos.pixelinfinite.com.br/preview/brenna-vilas-boas"));
 const html=await direct.text();
 assert.equal(await preview.text(),html);
 assert.match(html,/Sua beleza,/);
 assert.match(html,/5561996242166/);
 assert.match(html,/DaIUK1HDfDd/);
 assert.match(html,/DaGfYsFEQNq/);
 assert.match(html,/DTQ2DixD7Gd/);
 assert.match(html,/DQXfh9gD_qM/);
 assert.match(html,/prefers-reduced-motion/);
 for (const category of ["sobrancelhas","faciais","unhas","laser","estetica"]) {
  assert.ok(html.includes('id="tab-'+category+'"'),category);
 }
 assert.match(html,/instagram\.com\/stories\/highlights\/18016048510504262\//);
 assert.match(html,/instagram\.com\/p\/DQfTHPNj2NO\/embed\//);
 assert.match(html,/instagram\.com\/reel\/DMA8R1HM4bf\/embed\//);
 assert.match(html,/href="https:\/\/www\.instagram\.com\/p\/DQKouSVj-w-\/" data-work-title=/);
 assert.match(html,/work-light-sweep/);
 assert.equal((html.match(/<iframe /g)||[]).length,6);
 assert.doesNotMatch(html,/<img |<form\b|pexels/i);
 assert.doesNotMatch(html,/Mestre D’Armas|SH Mestre|8h às 19h|99995-1024|images\.pexels\.com/i);
 assert.match(direct.headers.get("content-security-policy"),/frame-src https:\/\/www\.instagram\.com/);
 assert.match(direct.headers.get("x-robots-tag"),/noindex/);
 const other=await router.fetch(new Request("https://fastt-clean.pixelinfinite.com.br/"));
 assert.doesNotMatch(other.headers.get("content-security-policy"),/images\.pexels\.com/);
 assert.doesNotMatch(await other.text(),/5561999951024/);
});

test("all prospect pages have final-product presentation and remain non-indexable",async()=>{for(const p of projects.filter(p=>p.slug!=="victoria-hanna")){const direct=await router.fetch(new Request("https://"+p.slug+".pixelinfinite.com.br/"));const preview=await router.fetch(new Request("https://eidos.pixelinfinite.com.br/preview/"+p.slug));const html=await direct.text();assert.equal(direct.status,200);assert.equal(await preview.text(),html);assert.match(direct.headers.get("x-robots-tag"),/noindex/);assert.doesNotMatch(html,/demonstração|protótipo|proposta visual|conceito de website|eidos\.pixelinfinite\.com\.br|\bEidos\b/i);}});

test("Victoria Hanna preview fails closed and requires the private key",async()=>{
 const blocked=await router.fetch(new Request("https://victoria-hanna.pixelinfinite.com.br/"));
 assert.equal(blocked.status,404);
 const stageRoot=await router.fetch(new Request("https://eidos-stage.pixelinfinite.com.br/"));
 assert.equal(stageRoot.status,404);
 assert.equal((await router.fetch(new Request("https://eidos-stage.pixelinfinite.com.br/preview/victoria-hanna"))).status,404);
 const key="local-preview-key";
 const gate=await router.fetch(new Request("https://eidos.pixelinfinite.com.br/preview/victoria-hanna"),{VICTORIA_HANNA_PREVIEW_KEY:key});
 assert.equal(gate.status,200);assert.match(await gate.text(),/Prévia privada/);assert.match(gate.headers.get("cache-control"),/no-store/);
 const unlock=await router.fetch(new Request("https://eidos.pixelinfinite.com.br/preview/victoria-hanna/unlock",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:"key=local-preview-key"}),{VICTORIA_HANNA_PREVIEW_KEY:key});
 assert.equal(unlock.status,303);assert.match(unlock.headers.get("set-cookie"),/HttpOnly; Secure; SameSite=Strict/);
 const cookie=unlock.headers.get("set-cookie").split(";")[0];
 const page=await router.fetch(new Request("https://eidos.pixelinfinite.com.br/preview/victoria-hanna",{headers:{cookie}}),{VICTORIA_HANNA_PREVIEW_KEY:key});
 assert.equal(page.status,200);const html=await page.text();assert.match(html,/Laser com quatro comprimentos de onda/);assert.match(html,/Agende sua avaliação/);assert.match(html,/prefers-reduced-motion/);assert.match(html,/name="robots" content="noindex/);assert.doesNotMatch(html,/Eidos|demonstração|avaliações|depoimentos/i);
 const asset=await router.fetch(new Request("https://eidos.pixelinfinite.com.br/preview/victoria-hanna/media/clinic-facade.webp"),{VICTORIA_HANNA_PREVIEW_KEY:key});
 assert.equal(asset.status,404);
});

test("dedicated Victoria preview protects R2 media and serves HTML correctly",async()=>{
 const key="private-review-key";
 const env={VICTORIA_HANNA_PREVIEW_KEY:key,VICTORIA_MEDIA:{async get(name){return name==="clinic-facade.webp"?{body:new Blob([new Uint8Array([1,2,3])]).stream()}:null;}}};
 const gate=await victoriaPreview.fetch(new Request("https://preview.test/preview/victoria-hanna"),env);
 assert.equal(gate.headers.get("content-type"),"text/html; charset=utf-8");assert.match(await gate.text(),/Prévia privada/);
 const unlocked=await victoriaPreview.fetch(new Request("https://preview.test/preview/victoria-hanna/unlock",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded"},body:"key=private-review-key"}),env);
 assert.equal(unlocked.status,303);const cookie=unlocked.headers.get("set-cookie").split(";")[0];
 const page=await victoriaPreview.fetch(new Request("https://preview.test/preview/victoria-hanna",{headers:{cookie}}),env);
 assert.equal(page.headers.get("content-type"),"text/html; charset=utf-8");const html=await page.text();assert.match(html,/clinic-facade/);assert.match(html,/meta name="robots" content="noindex/);assert.match(html,/aria-roledescription="carousel"/);assert.match(html,/aria-label="Próxima foto"/);assert.match(html,/touch-action:pan-x/);assert.match(html,/scroll-snap-type:x mandatory/);assert.match(html,/setInterval\(\(\)=>move\(1\),6500\)/);assert.match(html,/rail\.scrollLeft>=max-1/);assert.match(html,/prefers-reduced-motion/);
 const denied=await victoriaPreview.fetch(new Request("https://preview.test/preview/victoria-hanna/media/clinic-facade.webp"),env);assert.equal(denied.status,404);
 const media=await victoriaPreview.fetch(new Request("https://preview.test/preview/victoria-hanna/media/clinic-facade.webp",{headers:{cookie}}),env);assert.equal(media.headers.get("content-type"),"image/webp");assert.equal(media.headers.get("cache-control"),"private, no-store");assert.equal(media.headers.get("x-robots-tag"),"noindex");
});

test("FASTT CLEAN motion is scoped, mobile-ready and respects reduced motion",async()=>{
 const r=await router.fetch(new Request("https://fastt-clean.pixelinfinite.com.br/"));
 const h=await r.text();
 for(const marker of ["fc-motion-track","fc-polish","fc-reveal-line","fc-mobile-action","IntersectionObserver","prefers-reduced-motion","Consultar serviço"])assert.ok(h.includes(marker),marker);
 assert.match(h,/Site não oficial/);
 assert.doesNotMatch(h,/<script[^>]+src=/i);
 for(const p of projects.filter(p=>p.slug!=="fastt-clean")){
  const other=await router.fetch(new Request("https://"+p.slug+".pixelinfinite.com.br/"));
  assert.doesNotMatch(await other.text(),/fc-motion-track/);
 }
});
