import {decide,groq,HANDOFF,fixed} from './engine.js';
import {signed,incoming,withinWindow,sendMessage} from './channels.js';
import {dashboard, dashboardScript} from './dashboard.js';
import {action,maintenance,adminOps} from './operations.js';
import {stripeWebhook,stripeInvoices} from './billing.js';
const json=(x,status=200)=>new Response(JSON.stringify(x),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const now=()=>Date.now(), period=()=>new Date().toISOString().slice(0,7);
const stmt=(env,s,...p)=>env.DB.prepare(s).bind(...p);
const changes=r=>r.meta?.changes||0;
const list=async(env,s,...p)=>(await stmt(env,s,...p).all()).results||[];
const keys=e=>[e.tenant,e.channel,e.account,e.id];
const where='tenant=? AND channel=? AND account=? AND id=?';
const convWhere='tenant=? AND channel=? AND account=? AND sender=?';
const convKeys=e=>[e.tenant,e.channel,e.account,e.sender];
const safeMap=s=>{try{return JSON.parse(s||'{}')}catch{return {}}};
const own=(obj,k)=>Object.hasOwn(obj,k)?obj[k]:undefined;
const validId=s=>typeof s==='string'&&/^[a-zA-Z0-9_.:-]{1,250}$/.test(s);
async function equal(a,b){
 if(typeof a!=='string'||typeof b!=='string'||!a||!b)return false;
 const hash=async x=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(x)));
 const [x,y]=await Promise.all([hash(a),hash(b)]);let diff=0;for(let i=0;i<x.length;i++)diff|=x[i]^y[i];return diff===0;
}
async function auth(request,env){
 const token=request.headers.get('Authorization')?.match(/^Bearer (.+)$/)?.[1];
 if(!token||token.length>256)return null;
 const entries=Object.entries(safeMap(env.IRIS_ADMIN_TOKENS));
 const matches=[];for(const [tenant,secret] of entries)if(await equal(token,secret))matches.push({tenant,role:'admin'});
 for(const [tenant,operators] of Object.entries(safeMap(env.IRIS_OPERATOR_TOKENS)))if(Array.isArray(operators))for(const op of operators)if(['viewer','operator','admin'].includes(op?.role)&&await equal(token,op.token))matches.push({tenant,role:op.role});
 return matches.length===1?matches[0]:null;
}
async function readBody(request,max=16384){
 const length=Number(request.headers.get('content-length')||0);if(length>max)throw Error('body_limit');
 const reader=request.body?.getReader();if(!reader)return new Uint8Array();
 let chunks=[],total=0;while(true){const {value,done}=await reader.read();if(done)break;total+=value.length;if(total>max){await reader.cancel();throw Error('body_limit');}chunks.push(value);}
 const result=new Uint8Array(total);let offset=0;for(const c of chunks){result.set(c,offset);offset+=c.length;}return result;
}
const parse=b=>JSON.parse(new TextDecoder().decode(b));
async function state(env,e,next,reason,reply=null,provider=null){
 await stmt(env,'UPDATE events SET state=?,reason=?,reply=?,provider_id=?,changed=? WHERE '+where,next,reason,reply,provider,now(),...keys(e)).run();
}
async function setMode(env,e,mode){
 await stmt(env,'INSERT INTO conversations(tenant,channel,account,sender,mode,updated) VALUES(?,?,?,?,?,?) ON CONFLICT(tenant,channel,account,sender) DO UPDATE SET mode=excluded.mode,updated=excluded.updated WHERE conversations.mode<>\'optout\' OR excluded.mode=\'optout\'',...convKeys(e),mode,now()).run();
}
async function usageRow(env,tenant,p){await stmt(env,'INSERT OR IGNORE INTO usage(tenant,period) VALUES(?,?)',tenant,p).run();}
async function claimReply(env,e,p){
 await usageRow(env,e.tenant,p);
 return changes(await stmt(env,'UPDATE usage SET replies=replies+1 WHERE tenant=? AND period=? AND replies<(SELECT reply_limit FROM tenants WHERE id=? AND enabled=1)',e.tenant,p,e.tenant).run())===1;
}
export async function metered(env,e,p,args){
 // Conservative upper bound at the published list price (micro-USD). Failure retains reservation.
 const reserve=11000;
 await usageRow(env,e.tenant,p);
 const result=await stmt(env,'UPDATE usage SET reserved=reserved+? WHERE tenant=? AND period=? AND reserved+?<=(SELECT monthly_limit FROM tenants WHERE id=? AND enabled=1)',reserve,e.tenant,p,reserve,e.tenant).run();
 if(changes(result)!==1)throw Error('budget');
 let r;try{r=await groq({key:env.GROQ_API_KEY,...args});}catch{throw Error('provider_unavailable');}
 const actual=Math.ceil(r.input*0.075+r.output*0.30);
 await stmt(env,'UPDATE usage SET reserved=reserved-?+?,input_tokens=input_tokens+?,output_tokens=output_tokens+? WHERE tenant=? AND period=?',reserve,actual,r.input,r.output,e.tenant,p).run();
 return r.content;
}
async function webhook(request,env,url){
 if(request.method==='GET'){
  const token=url.searchParams.get('hub.verify_token'), challenge=url.searchParams.get('hub.challenge');
  return url.searchParams.get('hub.mode')==='subscribe'&&challenge&&challenge.length<512&&await equal(token,env.META_VERIFY_TOKEN)?new Response(challenge):json({error:'forbidden'},403);
 }
 if(request.method!=='POST')return json({error:'method'},405);
 if(env.IRIS_LIVE!=='true')return json({error:'disabled'},503);
 const raw=await readBody(request,262144);
 if(!await signed(raw,request.headers.get('X-Hub-Signature-256'),env.META_APP_SECRET))return json({error:'signature'},401);
 for(const m of incoming(parse(raw))){
  const route=await stmt(env,'SELECT c.tenant FROM channels c JOIN tenants t ON c.tenant=t.id WHERE c.channel=? AND c.account=? AND c.enabled=1 AND t.enabled=1',m.channel,m.account).first();
  if(!route)continue;
  const e={...m,tenant:route.tenant};
  const suppressed=await stmt(env,'SELECT mode FROM conversations WHERE '+convWhere,...convKeys(e)).first();
  if(suppressed?.mode==='optout')continue;
  await stmt(env,'INSERT OR IGNORE INTO events(tenant,channel,account,id,sender,body,received,created,changed) VALUES(?,?,?,?,?,?,?,?,?)',...keys(e),e.sender,e.body,e.received,now(),now()).run();
  // Queue carries only the internal event identifier; duplicate notifications are safe.
  await env.INBOX.send({tenant:e.tenant,channel:e.channel,account:e.account,id:e.id});
 }
 return json({ok:true});
}
export async function processEvent(env,ref){
 if(!ref||!['tenant','channel','account'].every(k=>validId(ref[k]))||typeof ref.id!=='string'||ref.id.length>500||!ref.id)return;
 if(env.IRIS_LIVE!=='true')return;
 const e=await stmt(env,'SELECT * FROM events WHERE '+where,...keys(ref)).first();
 if(!e||e.state!=='pending')return;
 const claim=await stmt(env,"UPDATE events SET state='processing',changed=? WHERE "+where+" AND state='pending'",now(),...keys(e)).run();
 if(changes(claim)!==1)return;
 try{
  const route=await stmt(env,'SELECT t.enabled,c.enabled AS channel_enabled FROM tenants t JOIN channels c ON c.tenant=t.id WHERE t.id=? AND c.channel=? AND c.account=?',e.tenant,e.channel,e.account).first();
  if(!route?.enabled||!route.channel_enabled||!withinWindow(e.received)){await state(env,e,'handoff','disabled_or_expired');return;}
  const mode=await stmt(env,'SELECT mode FROM conversations WHERE '+convWhere,...convKeys(e)).first();
  if(mode&&mode.mode!=='auto'){if(fixed(e.body)?.mode==='optout')await setMode(env,e,'optout');await state(env,e,'ignored',mode.mode);return;}
  const newer=await stmt(env,"SELECT id FROM events WHERE "+convWhere+" AND state='sent' AND received>? LIMIT 1",...convKeys(e),e.received).first();
  if(newer){await setMode(env,e,'human');await state(env,e,'handoff','out_of_order');return;}
  const p=period();
  if(!await claimReply(env,e,p)){await setMode(env,e,'human');await state(env,e,'handoff','reply_limit');return;}
  const rows=await list(env,'SELECT id,title,answer FROM knowledge WHERE tenant=? AND active=1 ORDER BY id LIMIT 500',e.tenant);
  const history=(await list(env,"SELECT body,reply FROM events WHERE tenant=? AND channel=? AND account=? AND sender=? AND state='sent' AND received<=? AND id<>? ORDER BY received DESC LIMIT 8",...convKeys(e),e.received,e.id)).reverse();
  const decision=(await action(env,e))||(e.body==='[mídia não suportada]'?{reply:HANDOFF,mode:'human',reason:'unsupported_media'}:await decide({text:e.body,history,rows,complete:args=>metered(env,e,p,args)}));
  if(e.channel==='instagram'&&decision.reply.length>1000){decision.reply=HANDOFF;decision.mode='human';decision.reason='channel_length';}
  if(decision.mode)await setMode(env,e,decision.mode);
  const token=own(safeMap(env.META_CHANNEL_TOKENS),e.tenant+':'+e.channel+':'+e.account);
  const enabled=await stmt(env,'SELECT t.enabled,c.enabled AS channel_enabled FROM tenants t JOIN channels c ON c.tenant=t.id WHERE t.id=? AND c.channel=? AND c.account=?',e.tenant,e.channel,e.account).first();
  if(!enabled?.enabled||!enabled.channel_enabled){await state(env,e,'handoff','disabled_before_send');return;}
  const latest=await stmt(env,'SELECT mode FROM conversations WHERE '+convWhere,...convKeys(e)).first();
  if(latest&&latest.mode!=='auto'&&latest.mode!==decision.mode){await state(env,e,'handoff','human_override');return;}
  // Persist before network I/O. Ambiguous outbound requests are never retried automatically.
  await state(env,e,'sending',decision.reason,decision.reply);
  try{
   const id=await sendMessage({event:e,reply:decision.reply,token,version:env.META_GRAPH_VERSION});
   await state(env,e,'sent',decision.reason,decision.reply,id);
  }catch{await state(env,e,'unknown','delivery_unconfirmed',decision.reply);await setMode(env,e,'human');}
 }catch{await state(env,e,'handoff','processing_failure');await setMode(env,e,'human');}
}
async function admin(request,env,url,authn){
 const {tenant,role}=authn;
 const exists=await stmt(env,'SELECT id,name,enabled,monthly_limit,reply_limit FROM tenants WHERE id=?',tenant).first();
 if(!exists)return json({error:'not_found'},404);
 const path=url.pathname.slice('/api/admin/'.length);
 if(role==='viewer'&&!(request.method==='GET'&&['overview','knowledge','slots','billing','stripe-invoices'].includes(path)))return json({error:'forbidden'},403);
 if(role!=='admin'&&(['privacy-export','privacy-delete','audit'].includes(path)||(path==='billing'&&request.method!=='GET')))return json({error:'forbidden'},403);
 if(request.method==='GET'){
  if(path==='stripe-invoices')return json(await stripeInvoices(env,tenant));
  if(path==='overview')return json({role,tenant:exists,usage:await list(env,'SELECT * FROM usage WHERE tenant=? ORDER BY period DESC LIMIT 12',tenant),channels:await list(env,'SELECT channel,account,enabled FROM channels WHERE tenant=?',tenant)});
  if(path==='knowledge')return json(await list(env,'SELECT id,title,answer,active FROM knowledge WHERE tenant=? ORDER BY id LIMIT 500',tenant));
  const extra=await adminOps(env,tenant,path,'GET');if(extra)return json(extra.value,extra.status);
  if(path==='events')return json(await list(env,"SELECT channel,account,id,sender,body,received,state,reply,reason FROM events WHERE tenant=? ORDER BY created DESC LIMIT 100",tenant));
  return json({error:'not_found'},404);
 }
 if(request.method!=='POST')return json({error:'method'},405);
 const b=parse(await readBody(request));
 const extra=await adminOps(env,tenant,path,'POST',b);if(extra)return json(extra.value,extra.status);
 if(path==='manual-send'){
  if(env.IRIS_LIVE!=='true'||!['whatsapp','instagram'].includes(b.channel)||!validId(b.account)||!validId(b.sender)||!validId(b.id)||typeof b.body!=='string'||!b.body.trim()||b.body.length>(b.channel==='instagram'?1000:4096))return json({error:'invalid_or_disabled'},400);
  const e={tenant,channel:b.channel,account:b.account,sender:b.sender};
  const route=await stmt(env,"SELECT t.enabled,c.enabled AS channel_enabled FROM tenants t JOIN channels c ON c.tenant=t.id WHERE t.id=? AND c.channel=? AND c.account=?",tenant,b.channel,b.account).first();
  const mode=await stmt(env,'SELECT mode FROM conversations WHERE '+convWhere,...convKeys(e)).first();
  const last=await stmt(env,'SELECT received FROM events WHERE '+convWhere+' ORDER BY received DESC LIMIT 1',...convKeys(e)).first();
  if(!route?.enabled||!route.channel_enabled||mode?.mode!=='human'||!withinWindow(last?.received))return json({error:'manual_send_not_allowed'},409);
  const result=await stmt(env,"INSERT OR IGNORE INTO iris_manual_sends(tenant,id,channel,account,sender,body,state,created) VALUES(?,?,?,?,?,?,'sending',?)",tenant,b.id,b.channel,b.account,b.sender,b.body.trim(),now()).run();
  if(!changes(result))return json({error:'already_requested'},409);
  try{
   const latest=await stmt(env,'SELECT mode FROM conversations WHERE '+convWhere,...convKeys(e)).first();
   if(latest?.mode!=='human')throw Error('mode_changed');
   const token=own(safeMap(env.META_CHANNEL_TOKENS),tenant+':'+b.channel+':'+b.account);
   const provider=await sendMessage({event:{...e,received:last.received},reply:b.body.trim(),token,version:env.META_GRAPH_VERSION});
   await stmt(env,"UPDATE iris_manual_sends SET state='sent',provider_id=? WHERE tenant=? AND id=?",provider,tenant,b.id).run();
   return json({ok:true});
  }catch{
   await stmt(env,"UPDATE iris_manual_sends SET state='unknown' WHERE tenant=? AND id=?",tenant,b.id).run();
   return json({error:'delivery_unconfirmed_do_not_retry'},409);
  }
 }
 if(path==='knowledge'){
  if(!validId(b.id)||typeof b.title!=='string'||!b.title.trim()||b.title.length>150||typeof b.answer!=='string'||!b.answer.trim()||b.answer.length>900||typeof b.active!=='boolean')return json({error:'invalid'},400);
  const count=await stmt(env,'SELECT COUNT(*) AS n FROM knowledge WHERE tenant=?',tenant).first();
  const old=await stmt(env,'SELECT id FROM knowledge WHERE tenant=? AND id=?',tenant,b.id).first();
  if(!old&&count.n>=500)return json({error:'limit'},409);
  await stmt(env,'INSERT INTO knowledge(tenant,id,title,answer,active) VALUES(?,?,?,?,?) ON CONFLICT(tenant,id) DO UPDATE SET title=excluded.title,answer=excluded.answer,active=excluded.active',tenant,b.id,b.title.trim(),b.answer.trim(),Number(b.active)).run();return json({ok:true});
 }
 if(path==='mode'){
  if(!['whatsapp','instagram'].includes(b.channel)||!validId(b.account)||!validId(b.sender)||!['auto','human','optout'].includes(b.mode))return json({error:'invalid'},400);
  const channel=await stmt(env,'SELECT account FROM channels WHERE tenant=? AND channel=? AND account=?',tenant,b.channel,b.account).first();
  if(!channel)return json({error:'not_found'},404);
  const previous=await stmt(env,'SELECT mode FROM conversations WHERE '+convWhere,tenant,b.channel,b.account,b.sender).first();
  if(previous?.mode==='optout'&&b.mode!=='optout')return json({error:'requires_verified_optin'},409);
  await setMode(env,{tenant,channel:b.channel,account:b.account,sender:b.sender},b.mode);return json({ok:true});
 }
 return json({error:'not_found'},404);
}
export default {
 async fetch(request,env){
  const url=new URL(request.url);
  try{
   if(request.method==='GET'&&(url.pathname==='/admin'||url.pathname==='/admin.js'))return new Response(url.pathname==='/admin'?dashboard:dashboardScript,{headers:{'Content-Type':url.pathname==='/admin'?'text/html; charset=utf-8':'text/javascript; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; connect-src 'self'; form-action 'none'; frame-ancestors 'none'; base-uri 'none'"}});
   if(url.pathname==='/health'&&request.method==='GET')return json({service:'iris',product:'Maria',live:env.IRIS_LIVE==='true'});
   if(url.pathname==='/webhooks/stripe')return request.method==='POST'?await stripeWebhook(request,env,await readBody(request,262144)):json({error:'method'},405);
   if(url.pathname==='/webhooks/meta')return await webhook(request,env,url);
   if(url.pathname.startsWith('/api/admin/')){
    const tenant=await auth(request,env);return tenant?await admin(request,env,url,tenant):json({error:'unauthorized'},401);
   }
   return json({error:'not_found'},404);
  }catch(e){return json({error:e?.message==='body_limit'?'body_limit':'request_failed'},e?.message==='body_limit'?413:500);}
 },
 async queue(batch,env){
  for(const msg of batch.messages){try{await processEvent(env,msg.body);msg.ack();}catch{msg.retry({delaySeconds:30});}}
 },
 async scheduled(controller,env){
  if(env.IRIS_LIVE!=='true')return;
  await maintenance(env);
  await stmt(env,"UPDATE iris_manual_sends SET state='unknown' WHERE state='sending' AND created<?",now()-5*60000).run();
  const stale=now()-5*60000;
  // Stale sends require human reconciliation; never blindly replay an ambiguous delivery.
  const stuck=await list(env,"SELECT * FROM events WHERE state IN ('processing','sending') AND changed<? LIMIT 100",stale);
  for(const e of stuck){await setMode(env,e,'human');await state(env,e,e.state==='sending'?'unknown':'handoff','stale_processing',e.reply);}
  const pending=await list(env,"SELECT tenant,channel,account,id FROM events WHERE state='pending' AND created<? ORDER BY created LIMIT 100",now()-60000);
  for(const e of pending)await env.INBOX.send(e);
 }
};
