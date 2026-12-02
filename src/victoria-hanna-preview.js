import {renderVictoriaHanna} from "./victoria-hanna.js";

const hostname="victoria-hanna.pixelinfinite.com.br";
const baseHeaders={
 "x-content-type-options":"nosniff",
 "referrer-policy":"strict-origin-when-cross-origin",
 "content-security-policy":"default-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; frame-ancestors 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; connect-src 'none'; upgrade-insecure-requests",
 "permissions-policy":"camera=(),microphone=(),geolocation=()"
};
const respond=(body,status=200,headers={})=>new Response(body,{status,headers:{...baseHeaders,...headers}});
const textHeaders={"content-type":"text/plain; charset=utf-8","cache-control":"public, max-age=300"};
const xmlHeaders={"content-type":"application/xml; charset=utf-8","cache-control":"public, max-age=300"};
const sitemap=`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://${hostname}/</loc></url></urlset>`;

export default {async fetch(request,env={}){
 const url=new URL(request.url),path=url.pathname,method=request.method.toUpperCase();
 if(url.hostname!==hostname)return respond("Não encontrado",404,{"content-type":"text/plain; charset=utf-8"});
 if(!["GET","HEAD"].includes(method))return respond("Método não permitido",405,{"content-type":"text/plain; charset=utf-8",allow:"GET, HEAD"});
 if(path==="/robots.txt")return respond(method==="HEAD"?null:`User-agent: *\nAllow: /\nSitemap: https://${hostname}/sitemap.xml\n`,200,textHeaders);
 if(path==="/sitemap.xml")return respond(method==="HEAD"?null:sitemap,200,xmlHeaders);
 if(path.startsWith("/media/")){
  const key=path.slice("/media/".length);
  if(!/^[a-z0-9-]+\.webp$/.test(key)||!env.VICTORIA_MEDIA)return respond("Não encontrado",404,{"content-type":"text/plain; charset=utf-8"});
  const object=await env.VICTORIA_MEDIA.get(key);
  if(!object)return respond("Não encontrado",404,{"content-type":"text/plain; charset=utf-8"});
  return new Response(method==="HEAD"?null:object.body,{headers:{...baseHeaders,"content-type":"image/webp","cache-control":"public, max-age=86400, stale-while-revalidate=86400"}});
 }
 if(path!=="/"&&path!=="/index.html")return respond("Página não encontrada",404,{"content-type":"text/plain; charset=utf-8"});
 return respond(method==="HEAD"?null:renderVictoriaHanna(),200,{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, stale-while-revalidate=300"});
}};
