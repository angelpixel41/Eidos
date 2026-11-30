import {normalize,HANDOFF} from './engine.js';
const st=(env,s,...p)=>env.DB.prepare(s).bind(...p);
const all=async(env,s,...p)=>(await st(env,s,...p).all()).results||[];
const get=(env,s,...p)=>st(env,s,...p).first();
const id=s=>typeof s==='string'&&/^[A-Za-z0-9_.:-]{1,100}$/.test(s);
const now=()=>Date.now();
const ckeys=e=>[e.tenant,e.channel,e.account,e.sender];
const crmConfig=(env,tenant)=>{try{const m=JSON.parse(env.IRIS_CRM_CONFIG||'{}');return Object.hasOwn(m,tenant)?m[tenant]:null}catch{return null}};
const audit=(env,tenant,action)=>st(env,'INSERT INTO iris_audit(tenant,id,action,created) VALUES(?,?,?,?)',tenant,crypto.randomUUID(),action,now()).run();
export async function crmSend(config,payload,key,fetchImpl=fetch){
 const u=new URL(config.origin);
 if(u.protocol!=='https:'||u.pathname!=='/'||u.username||u.password||u.search||u.hash||!(/^[A-Za-z0-9_-]{32,128}$/.test(config.token||'')))throw Error('invalid_crm_config');
 const r=await fetchImpl(new URL('/api/v1/crm/leads',u),{method:'POST',redirect:'error',signal:AbortSignal.timeout(12000),headers:{Authorization:'Bearer '+config.token,'Idempotency-Key':key,'Content-Type':'application/json'},body:JSON.stringify(payload)});
 if(![200,201].includes(r.status))return {ok:false,retry:r.status===429||r.status>=500};
 const x=await r.json();return typeof x.lead_id==='string'&&x.lead_id.length<=200&&x.status==='accepted'?{ok:true,id:x.lead_id}:{ok:false,retry:true};
}
export async function flushLead(env,row){
 const c=crmConfig(env,row.tenant);if(c?.enabled!==true||env.IRIS_CRM_LIVE!=='true')return 'pending';
 const claimed=await st(env,"UPDATE iris_crm_outbox SET status='sending',attempts=attempts+1,changed=? WHERE tenant=? AND id=? AND status='pending'",now(),row.tenant,row.id).run();
 if(!claimed.meta?.changes)return 'pending';
 let r;try{r=await crmSend(c,JSON.parse(row.payload),row.id)}catch{r={ok:false,retry:true}}
 const status=r.ok?'accepted':r.retry&&row.attempts<5?'pending':'failed';
 await st(env,"UPDATE iris_crm_outbox SET status=?,lead_id=?,next_attempt=?,changed=? WHERE tenant=? AND id=? AND status='sending'",status,r.id||null,now()+Math.min(3600000,60000*2**row.attempts),now(),row.tenant,row.id).run();
 return status;
}
const format=ms=>new Intl.DateTimeFormat('pt-BR',{dateStyle:'short',timeStyle:'short',timeZone:'America/Sao_Paulo'}).format(ms);
export async function action(env,e){
 const t=normalize(e.body);
 if(/^(quero (um )?orcamento|quero ser contatado|quero cadastrar meu contato|quero uma proposta)[.!?]?$/.test(t)){
  const c=crmConfig(env,e.tenant);
  if(c?.enabled!==true||env.IRIS_CRM_LIVE!=='true')return {reply:HANDOFF,mode:'human',reason:'crm_disabled'};
  return {reply:'Posso registrar seu contato no CRM da empresa para que a equipe trate seu pedido. Se concordar, responda AUTORIZO CADASTRO: seu nome | seu telefone ou e-mail. É opcional.',reason:'lead_offer'};
 }
 if(/^autorizo cadastro:/.test(t)){
  const offer=await get(env,"SELECT id FROM events WHERE tenant=? AND channel=? AND account=? AND sender=? AND reason='lead_offer' AND state='sent' AND received<=? AND received>? LIMIT 1",...ckeys(e),e.received,e.received-86400000);
  const c=crmConfig(env,e.tenant);if(!offer||c?.enabled!==true||env.IRIS_CRM_LIVE!=='true')return {reply:HANDOFF,mode:'human',reason:'consent_missing'};
  const match=/^AUTORIZO CADASTRO:\s*([^|]{1,160})\|\s*(.{1,254})$/iu.exec(e.body.trim());
  if(!match)return {reply:'Informe seu nome e telefone ou e-mail no formato AUTORIZO CADASTRO: nome | contato.',reason:'lead_format'};
  const name=match[1].trim(), contact=match[2].trim(), phone=contact.replace(/[ ()-]/g,'');
  const value=/^\+?[0-9]{8,15}$/.test(phone)?{phone}: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)?{email:contact}:null;
  if(!name||!value)return {reply:'Não consegui validar o contato. Confira o telefone ou e-mail.',reason:'lead_format'};
  const key='iris-'+crypto.randomUUID();
  const payload={external_id:key,source:'other',contact:{name,...value},attribution:{utm_source:e.channel,utm_medium:'maria'},captured_at:new Date(e.received).toISOString()};
  await st(env,'INSERT OR IGNORE INTO iris_crm_outbox(tenant,id,channel,account,sender,payload,next_attempt,changed) VALUES(?,?,?,?,?,?,?,?)',e.tenant,key,e.channel,e.account,e.sender,JSON.stringify(payload),now(),now()).run();
  const row=await get(env,'SELECT * FROM iris_crm_outbox WHERE tenant=? AND channel=? AND account=? AND sender=?',...ckeys(e));
  const status=row.status==='pending'?await flushLead(env,row):row.status;
  return status==='accepted'?{reply:'Seu contato foi registrado. A equipe poderá dar continuidade ao atendimento.',mode:'human',reason:'crm_accepted'}:{reply:'Vou encaminhar seu pedido à equipe para concluir o cadastro.',mode:'human',reason:'crm_pending'};
 }
 if(/^(agendar|quero agendar|horarios disponiveis|marcar horario)[.!?]?$/.test(t)){
  const rows=await all(env,'SELECT id,label,starts FROM iris_slots WHERE tenant=? AND active=1 AND sender IS NULL AND starts>? ORDER BY starts LIMIT 5',e.tenant,now());
  if(!rows.length)return {reply:HANDOFF,mode:'human',reason:'no_slots'};
  return {reply:'Horários disponíveis (Brasília):\n'+rows.map(r=>r.id+' — '+r.label+' — '+format(r.starts)).join('\n')+'\nPara reservar, responda CONFIRMO seguido do código do horário.',reason:'slot_offer'};
 }
 const confirm=/^CONFIRMO\s+([A-Za-z0-9_.:-]{1,100})$/i.exec(e.body.trim());
 if(confirm){
  const offered=await get(env,"SELECT reply FROM events WHERE tenant=? AND channel=? AND account=? AND sender=? AND reason='slot_offer' AND state='sent' AND received<=? AND received>? ORDER BY received DESC LIMIT 1",...ckeys(e),e.received,e.received-86400000);
  if(!offered?.reply?.split('\n').some(line=>line.startsWith(confirm[1]+' — ')))return {reply:'Peça os horários disponíveis antes de confirmar.',reason:'slot_not_offered'};
  const slot=await st(env,"UPDATE iris_slots SET channel=?,account=?,sender=?,booked_at=? WHERE tenant=? AND id=? AND active=1 AND sender IS NULL AND starts>? RETURNING label,starts",e.channel,e.account,e.sender,now(),e.tenant,confirm[1],now()).first();
  return slot?{reply:'Reserva confirmada: '+slot.label+' — '+format(slot.starts)+' (horário de Brasília).',reason:'slot_booked'}:{reply:'Esse horário não está mais disponível. Envie AGENDAR para ver outras opções.',reason:'slot_taken'};
 }
 return null;
}
export async function maintenance(env){
 const stale=now()-5*60000;
 await st(env,"UPDATE iris_crm_outbox SET status='pending',next_attempt=?,changed=? WHERE status='sending' AND changed<?",now(),now(),stale).run();
 const jobs=await all(env,"SELECT o.* FROM iris_crm_outbox o JOIN tenants t ON t.id=o.tenant WHERE o.status='pending' AND o.next_attempt<=? AND t.enabled=1 ORDER BY o.next_attempt LIMIT 20",now());
 for(const row of jobs){await flushLead(env,row);}
 const days=Number(env.IRIS_RETENTION_DAYS||90);
 if(Number.isInteger(days)&&days>=30&&days<=365){
  const cutoff=now()-days*86400000;
  await st(env,"DELETE FROM events WHERE created<? AND state IN ('sent','handoff','ignored','unknown')",cutoff).run();
  await st(env,"DELETE FROM iris_manual_sends WHERE created<? AND state<>'sending'",cutoff).run();
  await st(env,"UPDATE iris_crm_outbox SET payload='{}' WHERE changed<? AND status IN ('accepted','failed','cancelled')",cutoff).run();
  await st(env,"UPDATE iris_slots SET sender=NULL,channel=NULL,account=NULL,active=0 WHERE ends<? AND sender IS NOT NULL",cutoff).run();
 }
}
const response=(value,status=200)=>({value,status});
export async function adminOps(env,tenant,path,method,b={}){
 if(method==='GET'){
  if(path==='slots')return response(await all(env,'SELECT id,label,starts,ends,active,booked_at FROM iris_slots WHERE tenant=? ORDER BY starts DESC LIMIT 200',tenant));
  if(path==='crm')return response(await all(env,'SELECT id,channel,status,attempts,lead_id,changed FROM iris_crm_outbox WHERE tenant=? ORDER BY changed DESC LIMIT 100',tenant));
  if(path==='billing')return response(await all(env,'SELECT * FROM iris_billing WHERE tenant=? ORDER BY period DESC LIMIT 24',tenant));
  if(path==='manual-sends')return response(await all(env,'SELECT id,channel,account,sender,body,state,created FROM iris_manual_sends WHERE tenant=? ORDER BY created DESC LIMIT 100',tenant));
  if(path==='audit')return response(await all(env,'SELECT action,created FROM iris_audit WHERE tenant=? ORDER BY created DESC LIMIT 200',tenant));
  return null;
 }
 if(path==='slots'){
  if(!id(b.id)||typeof b.label!=='string'||!b.label.trim()||b.label.length>120||!Number.isSafeInteger(b.starts)||!Number.isSafeInteger(b.ends)||b.starts<=now()||b.ends<=b.starts||b.ends-b.starts>86400000)return response({error:'invalid_slot'},400);
  // One resource per tenant in this initial agenda: reject overlapping active slots atomically.
  const r=await st(env,'INSERT INTO iris_slots(tenant,id,label,starts,ends) SELECT ?,?,?,?,? WHERE NOT EXISTS (SELECT 1 FROM iris_slots WHERE tenant=? AND active=1 AND starts<? AND ends>?) ON CONFLICT(tenant,id) DO NOTHING',tenant,b.id,b.label.trim(),b.starts,b.ends,tenant,b.ends,b.starts).run();
  if(!r.meta?.changes)return response({error:'slot_conflict'},409);
  await audit(env,tenant,'slot_created');return response({ok:true});
 }
 if(path==='slot-cancel'){
  if(!id(b.id))return response({error:'invalid'},400);
  const r=await st(env,'UPDATE iris_slots SET active=0 WHERE tenant=? AND id=? AND sender IS NULL AND active=1',tenant,b.id).run();
  if(!r.meta?.changes)return response({error:'booked_or_missing'},409);
  await audit(env,tenant,'slot_cancelled');return response({ok:true});
 }
 if(path==='billing'){
  if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(b.period||'')||!Number.isSafeInteger(b.amount_cents)||b.amount_cents<0||b.amount_cents>100000000||!['draft','issued','paid','cancelled'].includes(b.status)||typeof b.reference!=='string'||b.reference.length>200)return response({error:'invalid'},400);
  await st(env,'INSERT INTO iris_billing(tenant,period,amount_cents,status,reference,updated) VALUES(?,?,?,?,?,?) ON CONFLICT(tenant,period) DO UPDATE SET amount_cents=excluded.amount_cents,status=excluded.status,reference=excluded.reference,updated=excluded.updated WHERE iris_billing.status<>\'paid\'',tenant,b.period,b.amount_cents,b.status,b.reference,now()).run();
  await audit(env,tenant,'billing_record_updated');return response({ok:true});
 }
 if(path==='privacy-export'||path==='privacy-delete'){
  if(!['whatsapp','instagram'].includes(b.channel)||!id(b.account)||!id(b.sender))return response({error:'invalid'},400);
  const k=[tenant,b.channel,b.account,b.sender];
  if(path==='privacy-export'){
   await audit(env,tenant,'privacy_export');
   return response({events:await all(env,'SELECT body,reply,received,state FROM events WHERE tenant=? AND channel=? AND account=? AND sender=? ORDER BY received LIMIT 10000',...k),manual:await all(env,'SELECT body,state,created FROM iris_manual_sends WHERE tenant=? AND channel=? AND account=? AND sender=?',...k),crm:await all(env,'SELECT id,status,lead_id FROM iris_crm_outbox WHERE tenant=? AND channel=? AND account=? AND sender=?',...k),slots:await all(env,'SELECT id,label,starts,ends FROM iris_slots WHERE tenant=? AND channel=? AND account=? AND sender=?',...k)});
  }
  if(b.confirm!==true)return response({error:'confirmation_required'},400);
  const busy=await get(env,"SELECT id FROM events WHERE tenant=? AND channel=? AND account=? AND sender=? AND state IN ('pending','processing','sending') LIMIT 1",...k);
  const crm=await get(env,"SELECT id,status,lead_id FROM iris_crm_outbox WHERE tenant=? AND channel=? AND account=? AND sender=? AND status IN ('sending','accepted')",...k);
  const sending=await get(env,"SELECT id FROM iris_manual_sends WHERE tenant=? AND channel=? AND account=? AND sender=? AND state='sending' LIMIT 1",...k);
  if(busy||sending||crm?.status==='sending'||(crm?.status==='accepted'&&b.external_erasure_confirmed!==true))return response({error:'reconcile_pending_or_external_crm_first',crm:crm||null},409);
  await env.DB.batch([st(env,'DELETE FROM iris_manual_sends WHERE tenant=? AND channel=? AND account=? AND sender=?',...k),st(env,'DELETE FROM events WHERE tenant=? AND channel=? AND account=? AND sender=?',...k),st(env,"DELETE FROM iris_crm_outbox WHERE tenant=? AND channel=? AND account=? AND sender=?",...k),st(env,'UPDATE iris_slots SET sender=NULL,channel=NULL,account=NULL,active=0 WHERE tenant=? AND channel=? AND account=? AND sender=?',...k),st(env,"INSERT INTO conversations(tenant,channel,account,sender,mode,updated) VALUES(?,?,?,?,'optout',?) ON CONFLICT(tenant,channel,account,sender) DO UPDATE SET mode='optout',updated=excluded.updated",...k,now())]);
  await audit(env,tenant,'privacy_delete_local');return response({ok:true,retained:'optout suppression identifier'});
 }
 return null;
}
