import stage from './consolidated/stage-router.js';
import bocca from './consolidated/bocca.js';
import eletroseg from './consolidated/eletroseg.js';
import victoria from './victoria-hanna-preview.js';
import { fasttMediaPaths } from "./fastt-clean-gallery.js";
import institutional from "./index.js";
import {projects, bySlug, renderProject} from "./demos.js";
import {isFeatured, renderFeatured} from "./featured.js";
const zone="pixelinfinite.com.br";
const headers={
 "content-type":"text/html; charset=utf-8",
 "cache-control":"public, max-age=120",
 "x-robots-tag":"noindex, nofollow, noarchive",
 "x-content-type-options":"nosniff",
 "referrer-policy":"strict-origin-when-cross-origin",
 "content-security-policy":"default-src 'none'; base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'none'; upgrade-insecure-requests",
 "permissions-policy":"camera=(),microphone=(),geolocation=()"
};
const respond=(body,status=200,extra={})=>new Response(body,{status,headers:{...headers,...extra}});
const equalSecret=(a,b)=>{if(typeof a!=="string"||typeof b!=="string"||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;};
const hasVictoriaPreviewCookie=(request,secret)=>{const raw=request.headers.get("cookie")||"";const value=raw.split(";").map(x=>x.trim()).find(x=>x.startsWith("vh_preview="))?.slice("vh_preview=".length);return equalSecret(value,secret);};
const privatePreviewPage=()=>`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><title>Acesso privado</title><body style="font:16px system-ui;background:#15120f;color:#f2eee7;min-height:100svh;display:grid;place-items:center;margin:0"><main style="width:min(400px,calc(100% - 40px));padding:32px;border:1px solid #ffffff30"><h1 style="font-size:24px">Prévia privada</h1><p>Insira a chave de revisão para abrir esta página.</p><form method="post" action="/preview/victoria-hanna/unlock"><label for="key">Chave de acesso</label><input id="key" name="key" type="password" autocomplete="current-password" required style="display:block;width:100%;padding:12px;margin:12px 0 20px;background:#211d18;color:white;border:1px solid #887454"><button style="padding:12px 18px;background:#d4b47b;border:0">Acessar</button></form></main></body></html>`;
export default {
 async fetch(request,env,ctx){
  env=env||{};
  const u=new URL(request.url);
  const hostname=u.hostname.toLowerCase();
  const method=request.method.toUpperCase();
  // Existing customer hostnames retain their independent handlers inside Eidos.
  if(hostname==="eidos-stage."+zone)return stage.fetch(request,env,ctx);
  if(hostname==="bocca."+zone)return bocca.fetch(request,env,ctx);
  if(hostname==="eletroseg."+zone)return eletroseg.fetch(request,env,ctx);
  if(hostname==="victoria-hanna."+zone)return victoria.fetch(request,env,ctx);
  if(method==="POST" && hostname==="eidos."+zone && u.pathname==="/preview/victoria-hanna/unlock"){
    const secret=env.VICTORIA_HANNA_PREVIEW_KEY;
    if(!secret)return respond("Prévia indisponível",404,{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"});
    const type=request.headers.get("content-type")||"";
    if(!type.startsWith("application/x-www-form-urlencoded"))return respond("Requisição inválida",400,{"content-type":"text/plain; charset=utf-8"});
    const form=new URLSearchParams((await request.text()).slice(0,4096));
    if(!equalSecret(form.get("key"),secret))return respond(privatePreviewPage(),401,{"cache-control":"no-store"});
    return new Response(null,{status:303,headers:{location:"/preview/victoria-hanna", "set-cookie":"vh_preview="+secret+"; Path=/preview/victoria-hanna; Max-Age=3600; HttpOnly; Secure; SameSite=Strict", "cache-control":"no-store","x-robots-tag":"noindex"}});
  }
  if(method==="POST" && hostname==="eidos."+zone && u.pathname==="/events"){
    return institutional.fetch(request,env,ctx);
  }
  if(!["GET","HEAD"].includes(method))return respond("Método não permitido",405,{"allow":"GET, HEAD","content-type":"text/plain; charset=utf-8"});
  if (u.pathname.startsWith("/media/fastt-clean/")) {
   const allowedHost = ["fastt-clean." + zone, "eidos." + zone, "localhost", "127.0.0.1"].includes(hostname);
   if (!allowedHost || !fasttMediaPaths.has(u.pathname) || !env.ASSETS) {
    return respond("Não encontrado", 404, {"content-type":"text/plain; charset=utf-8"});
   }
   const asset = await env.ASSETS.fetch(request);
   if (asset.status !== 200) return respond("Não encontrado", 404, {"content-type":"text/plain; charset=utf-8"});
   return respond(method === "HEAD" ? null : asset.body, 200, {
    "content-type":"image/webp", "cache-control":"public, max-age=86400"
   });
  }
  // Preview is intentionally non-indexable and makes no claims of affiliation.
  let slug=null;
  if(hostname==="eidos-stage."+zone){
   const match=u.pathname.match(/^\/preview\/victoria-hanna\/?$/);
   if(match)slug="victoria-hanna";
   else if(u.pathname.startsWith("/preview/victoria-hanna/media/"))slug="victoria-hanna";
   else return respond("Não encontrado",404,{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"});
  }else if(hostname==="eidos."+zone || hostname==="localhost" || hostname==="127.0.0.1"){
   const match=u.pathname.match(/^\/preview\/([a-z0-9-]+)\/?$/);
   if(match)slug=match[1];
   else if(u.pathname.startsWith("/preview/victoria-hanna/media/"))slug="victoria-hanna";
   else if(u.pathname==="/preview" || u.pathname==="/preview/"){
    return respond("<!doctype html><html lang=\"pt-BR\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><meta name=\"robots\" content=\"noindex\"><title>Eidos — Pré-visualizações internas</title><body style=\"font:16px system-ui;background:#0d1428;color:white;padding:30px\"><h1>Eidos · Conceitos de clientes</h1><p>Protótipos não oficiais, criados para propostas comerciais e sem autorização ou contrato.</p><ul>"+projects.map(p=>'<li style=\"margin:9px 0\"><a style=\"color:#9bd5ff\" href=\"/preview/'+p.slug+'\">'+p.name+'</a></li>').join("")+"</ul><p><a style=\"color:#9bd5ff\" href=\"/\">Voltar à Eidos</a></p></body></html>");
   } else return institutional.fetch(request,env,ctx);
  }else if(hostname.endsWith("."+zone)){
   const prefix=hostname.slice(0,-("."+zone).length);
   if(bySlug.has(prefix))slug=prefix;
  }
  if(slug==="victoria-hanna"&&u.pathname.startsWith("/preview/victoria-hanna/media/")){
   const secret=env.VICTORIA_HANNA_PREVIEW_KEY;
   if(!secret||!hasVictoriaPreviewCookie(request,secret))return respond("Não encontrado",404,{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"});
   const objectKey=u.pathname.slice("/preview/victoria-hanna/media/".length);
   if(!/^[a-z0-9-]+\.webp$/.test(objectKey)||!env.VICTORIA_MEDIA)return respond("Não encontrado",404,{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"});
   const object=await env.VICTORIA_MEDIA.get(objectKey);
   if(!object)return respond("Não encontrado",404,{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"});
   return new Response(object.body,{headers:{"content-type":"image/webp","cache-control":"private, no-store","x-content-type-options":"nosniff","x-robots-tag":"noindex"}});
  }
  if(!slug)return respond("Host não configurado",404,{"content-type":"text/plain; charset=utf-8"});
  const project=bySlug.get(slug);
  if(!project)return respond("Conceito não encontrado",404,{"content-type":"text/plain; charset=utf-8"});
  if(slug==="victoria-hanna"){
   const secret=env.VICTORIA_HANNA_PREVIEW_KEY;
   if(!secret)return respond("Prévia indisponível",404,{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"});
   if(!hasVictoriaPreviewCookie(request,secret))return respond(privatePreviewPage(),200,{"cache-control":"no-store","x-robots-tag":"noindex, nofollow, noarchive"});
  }
  if(u.pathname==="/health")return new Response(JSON.stringify({status:"ok",project:slug,demo:true}),{headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store","x-robots-tag":"noindex"}});
  if(u.pathname==="/robots.txt")return new Response("User-agent: *\nDisallow: /\n",{headers:{"content-type":"text/plain; charset=utf-8","cache-control":"public,max-age=3600"}});
  if(u.pathname!=="/" && !u.pathname.startsWith("/preview/"))return respond("Página não encontrada",404,{"content-type":"text/plain; charset=utf-8"});
  const page=isFeatured(slug)?renderFeatured(slug,slug==="victoria-hanna"?{mediaBase:"/preview/victoria-hanna/media/",robots:"noindex,nofollow,noarchive"}:{}):renderProject(project);
  const extra=slug==="brenna-vilas-boas"?{"content-security-policy":headers["content-security-policy"].replace("frame-ancestors 'none'","frame-src https://www.instagram.com; frame-ancestors 'none'")}:{};
  return respond(method==="HEAD"?null:page,200,extra);
 }
};
