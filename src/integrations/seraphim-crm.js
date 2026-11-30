// Proposed v1 contract; not wired to public routes. One server-side instance per tenant.
export function createSeraphimCrmClient({enabled=false, baseUrl, token, fetchImpl=globalThis.fetch, timeoutMs=10000}={}) {
  if (!enabled) return {enabled:false, async ingestLead(){throw new Error("CRM integration disabled");}};
  const url=new URL(baseUrl);
  if(url.protocol!=="https:"||url.username||url.password||url.search||url.hash||url.pathname!=="/")throw new Error("Invalid CRM origin");
  if(typeof token!=="string"||!token.trim()||/[\r\n]/.test(token))throw new Error("Missing or invalid service credential");
  if(typeof fetchImpl!=="function"||!Number.isInteger(timeoutMs)||timeoutMs<1||timeoutMs>30000)throw new Error("Invalid client configuration");
  const endpoint=new URL("/api/v1/crm/leads",url).href;
  const field=(v,max)=>typeof v==="string"&&v.trim().length>0&&v.length<=max;
  const keys=(obj,allowed)=>obj&&typeof obj==="object"&&!Array.isArray(obj)&&Object.keys(obj).every(k=>allowed.includes(k));
  return {enabled:true,async ingestLead(payload,idempotencyKey){
    if(!field(idempotencyKey,128)||!/^[a-zA-Z0-9._:-]+$/.test(idempotencyKey))throw new Error("Invalid idempotency key");
    if(!keys(payload,["external_id","source","contact","attribution","captured_at"])||
      !field(payload.external_id,128)||!["landing_page","meta_ads","google_ads","whatsapp","manual"].includes(payload.source)||
      !keys(payload.contact,["name","email","phone"])||
      !field(payload.contact.name,160)||
      (payload.contact.email!==undefined&&(!field(payload.contact.email,254)||!/^\S+@\S+\.\S+$/.test(payload.contact.email)))||
      (payload.contact.phone!==undefined&&(!field(payload.contact.phone,32)||!/^\+?[0-9 ()-]{7,32}$/.test(payload.contact.phone)||payload.contact.phone.replace(/\D/g,"").length<7))||
      (!payload.contact.email&&!payload.contact.phone)||
      !field(payload.captured_at,40)||!Number.isFinite(Date.parse(payload.captured_at)))throw new Error("Invalid lead payload");
    if(payload.attribution!==undefined&&(!keys(payload.attribution,["utm_source","utm_medium","utm_campaign","utm_content","utm_term"])||!Object.values(payload.attribution).every(v=>field(v,200))))throw new Error("Invalid attribution");
    let response;
    try{
      response=await fetchImpl(endpoint,{method:"POST",redirect:"error",headers:{"Authorization":"Bearer "+token,"Content-Type":"application/json","Idempotency-Key":idempotencyKey},body:JSON.stringify(payload),signal:AbortSignal.timeout(timeoutMs)});
    }catch{ return {ok:false,retryable:true,status:0}; }
    if(![200,201].includes(response.status))return {ok:false,retryable:response.status===429||response.status>=500,status:response.status};
    let result;
    try{result=await response.json();}catch{return {ok:false,retryable:true,status:response.status};}
    if(!field(result?.lead_id,128)||result?.status!=="accepted")return {ok:false,retryable:true,status:response.status};
    return {ok:true,lead_id:result.lead_id,status:response.status};
  }};
}
