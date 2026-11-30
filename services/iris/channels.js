export async function signed(raw,signature,secret){
 if(!secret||!/^sha256=[0-9a-f]{64}$/i.test(signature||''))return false;
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(secret),{name:'HMAC',hash:'SHA-256'},false,['verify']);
 const bytes=Uint8Array.from(signature.slice(7).match(/../g),v=>parseInt(v,16));
 return crypto.subtle.verify('HMAC',key,bytes,raw);
}
const idOk=s=>typeof s==='string'&&/^[a-zA-Z0-9_.:-]{1,250}$/.test(s);
export function incoming(payload){
 const out=[];
 const push=(channel,account,id,sender,body,time)=>{
  if(![account,sender].every(idOk)||typeof id!=='string'||!id||id.length>500||!Number.isFinite(time)||time<=0)return;
  out.push({channel,account,id,sender,body:typeof body==='string'?body.trim().slice(0,3500):'[mídia não suportada]',received:Math.floor(time)});
 };
 for(const entry of payload?.entry||[]){
  if(payload.object==='whatsapp_business_account')for(const change of entry.changes||[]){
   const v=change.value;if(change.field!=='messages')continue;
   for(const m of v?.messages||[])push('whatsapp',v.metadata?.phone_number_id,m.id,m.from,m.type==='text'?m.text?.body:null,Number(m.timestamp)*1000);
  }
  if(payload.object==='instagram')for(const m of entry.messaging||[]){
   if(!m.message||m.message.is_echo||m.message.is_deleted||m.sender?.id===entry.id)continue;
   push('instagram',entry.id,m.message.mid,m.sender?.id,m.message.text,Number(m.timestamp));
  }
 }
 return out;
}
export function withinWindow(received,now=Date.now()){return Number.isFinite(received)&&received<=now+60000&&now-received<23*3600000;}
export async function sendMessage({event,reply,token,version,fetchImpl=fetch}){
 if(!withinWindow(event.received)||!token||!/^v\d{1,2}\.\d$/.test(version||'')||!idOk(event.account)||!idOk(event.sender))throw Error('channel_unavailable');
 const wa=event.channel==='whatsapp';
 if(typeof reply!=='string'||!reply.trim()||reply.length>(wa?4096:1000))throw Error('channel_length');
 if(!wa&&event.channel!=='instagram')throw Error('channel_unavailable');
 const host=wa?'graph.facebook.com':'graph.instagram.com';
 const body=wa?{messaging_product:'whatsapp',to:event.sender,type:'text',text:{body:reply,preview_url:false}}:{recipient:{id:event.sender},message:{text:reply}};
 const response=await fetchImpl('https://'+host+'/'+version+'/'+encodeURIComponent(event.account)+'/messages',{method:'POST',redirect:'error',signal:AbortSignal.timeout(15000),headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify(body)});
 if(!response.ok)throw Error('delivery_unconfirmed');
 const data=await response.json(), id=wa?data.messages?.[0]?.id:data.message_id;
 if(typeof id!=='string'||!id)throw Error('delivery_unconfirmed');
 return id;
}
