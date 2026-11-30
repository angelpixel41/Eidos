// Anonymous, allowlisted, aggregated navigation events for the institutional Eidos site.
// No cookies, user IDs, URLs, form content or other personal data are collected.
export const EIDOS_EVENTS = new Set([
  "home_view","web_view","ads_view","case_view","briefing_view",
  "portfolio_link","demo_link","cta_briefing","cta_web","cta_ads",
  "briefing_email","briefing_copy"
]);
const HEADERS = {"cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer"};
export async function recordEidosEvent(request,env){
  if(request.method!=="POST")return new Response("Método não permitido",{status:405,headers:{...HEADERS,"allow":"POST"}});
  const origin=request.headers.get("origin");
  if(origin && origin!=="https://eidos.pixelinfinite.com.br")return new Response("Origem não permitida",{status:403,headers:HEADERS});
  const type=request.headers.get("content-type")||"";
  if(!/^(text\/plain|application\/json)(?:\s*;|$)/i.test(type))return new Response("Formato inválido",{status:415,headers:HEADERS});
  const size=Number(request.headers.get("content-length")||0);
  if(size>256)return new Response("Corpo grande demais",{status:413,headers:HEADERS});
  let obj;
  try {
    const raw=await request.text();
    if(raw.length>256)return new Response("Corpo grande demais",{status:413,headers:HEADERS});
    obj=JSON.parse(raw);
  }catch{return new Response("JSON inválido",{status:400,headers:HEADERS});}
  if(!obj || typeof obj!=="object" || Array.isArray(obj) || !EIDOS_EVENTS.has(obj.event) || Object.keys(obj).length!==1){
    return new Response("Evento inválido",{status:400,headers:HEADERS});
  }
  if(env?.EIDOS_ANALYTICS?.writeDataPoint){
    try { env.EIDOS_ANALYTICS.writeDataPoint({blobs:[obj.event,"eidos-site"],doubles:[1]}); }
    catch{return new Response(null,{status:204,headers:HEADERS});}
  }
  else { console.log("eidos-site-event",obj.event); }
  return new Response(null,{status:204,headers:HEADERS});
}
