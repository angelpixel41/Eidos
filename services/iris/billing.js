const st=(env,s,...p)=>env.DB.prepare(s).bind(...p);
const configs=env=>{try{return Object.entries(JSON.parse(env.IRIS_STRIPE_CUSTOMERS||'{}'))}catch{return []}};
const now=()=>Date.now();
const json=(x,status=200)=>new Response(JSON.stringify(x),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
async function verified(raw,header,secret){
 if(!secret||!header||header.length>4096)return false;
 const parts=header.split(',').map(x=>x.split('=')),times=parts.filter(x=>x[0]==='t');
 if(times.length!==1||!/^\d{10}$/.test(times[0][1]))return false;
 const timestamp=times[0][1];if(Math.abs(now()/1000-Number(timestamp))>300)return false;
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify']);
 const prefix=new TextEncoder().encode(timestamp+'.'),data=new Uint8Array(prefix.length+raw.length);data.set(prefix);data.set(raw,prefix.length);
 for(const [type,sig] of parts)if(type==='v1'&&/^[a-f0-9]{64}$/i.test(sig||'')){
  if(await crypto.subtle.verify('HMAC',key,Uint8Array.from(sig.match(/../g),x=>parseInt(x,16)),data))return true;
 }return false;
}
export async function stripeWebhook(request,env,raw){
 if(request.method!=='POST')return json({error:'method'},405);
 if(env.IRIS_STRIPE_LIVE!=='true')return json({error:'disabled'},503);
 if(!await verified(raw,request.headers.get('Stripe-Signature'),env.STRIPE_WEBHOOK_SECRET))return json({error:'signature'},401);
 let event;try{event=JSON.parse(new TextDecoder().decode(raw))}catch{return json({error:'invalid'},400)}
 if(!['invoice.paid','invoice.payment_failed','invoice.voided','invoice.finalized'].includes(event.type))return json({ok:true});
 const invoice=event.data?.object, matches=configs(env).filter(([,x])=>x?.customer===invoice?.customer);
 if(matches.length!==1)return json({ok:true});
 const [tenant,c]=matches[0];
 if(event.livemode!==c.livemode||invoice.currency!=='brl'||!/^in_[A-Za-z0-9]+$/.test(invoice.id||'')||!/^evt_[A-Za-z0-9]+$/.test(event.id||'')||!Number.isSafeInteger(event.created)||!Number.isSafeInteger(invoice.total)||invoice.total<0||!Number.isSafeInteger(invoice.period_start))return json({error:'invalid_invoice'},400);
 const status=event.type==='invoice.paid'&&invoice.status==='paid'?'paid':event.type==='invoice.voided'?'cancelled':event.type==='invoice.payment_failed'?'payment_failed':'issued';
 const period=new Date(invoice.period_start*1000).toISOString().slice(0,7);
 await env.DB.batch([
 st(env,"INSERT OR IGNORE INTO iris_stripe_events(id,tenant,received) VALUES(?,?,?)",event.id,tenant,now()),
 st(env,"INSERT INTO iris_stripe_invoices(tenant,id,period,amount_cents,status,event_created,updated) VALUES(?,?,?,?,?,?,?) ON CONFLICT(tenant,id) DO UPDATE SET amount_cents=excluded.amount_cents,status=excluded.status,event_created=excluded.event_created,updated=excluded.updated WHERE excluded.event_created>=iris_stripe_invoices.event_created AND iris_stripe_invoices.status NOT IN ('paid','cancelled')",tenant,invoice.id,period,invoice.total,status,event.created,now())
 ]);
 return json({ok:true});
}
export async function stripeInvoices(env,tenant){
 return (await st(env,'SELECT id,period,amount_cents,status,updated FROM iris_stripe_invoices WHERE tenant=? ORDER BY updated DESC LIMIT 100',tenant).all()).results||[];
}
