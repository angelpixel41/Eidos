import test from 'node:test';
import assert from 'node:assert/strict';
import {decide,fixed,retrieve,renderDecision,groq,HANDOFF} from '../services/maria/engine.js';
import {incoming,withinWindow,signed,sendMessage} from '../services/maria/channels.js';
const rows=[{id:'p',title:'Preço de limpeza',answer:'A limpeza custa R$ 100.'},{id:'h',title:'Horário',answer:'Atendemos de segunda a sexta.'}];
test('greeting bypasses LLM',async()=>{const d=await decide({text:'Olá!',rows,complete:()=>assert.fail()});assert.equal(d.reason,'greeting')});
test('optout and explicit human',()=>{assert.equal(fixed('parar').mode,'optout');assert.equal(fixed('quero um humano').mode,'human')});
test('grounded reply is approved text only',()=>{assert.equal(renderDecision({action:'answer',ids:['p'],question:'none'},rows).reply,rows[0].answer);assert.throws(()=>renderDecision({action:'answer',ids:['fake'],question:'none'},rows))});
test('retrieval prioritizes relevant content',()=>{assert.equal(retrieve(rows,'Qual preço da limpeza?')[0].id,'p')});
test('invalid output escalates once then human',async()=>{const attempts=[];const d=await decide({text:'Quero desconto',rows,complete:async({effort})=>{attempts.push(effort);return '{}'}});assert.deepEqual(attempts,['low','medium']);assert.equal(d.reply,HANDOFF)});
test('budget stops escalation',async()=>{let n=0;const d=await decide({text:'Quero saber mais',rows,complete:async()=>{n++;throw Error('budget')}});assert.equal(n,1);assert.equal(d.mode,'human')});
test('no knowledge fails closed',async()=>{assert.equal((await decide({text:'Preço?',complete:()=>assert.fail()})).mode,'human')});
test('Groq contract and token accounting',async()=>{const r=await groq({key:'test',messages:[],schema:{},effort:'low',fetchImpl:async(u,opts)=>{assert.equal(u,'https://api.groq.com/openai/v1/chat/completions');const b=JSON.parse(opts.body);assert.equal(b.model,'openai/gpt-oss-20b');assert.equal(b.reasoning_effort,'low');return Response.json({choices:[{message:{content:'{}'}}],usage:{prompt_tokens:10,completion_tokens:20}})}});assert.equal(r.output,20)});
test('Meta signatures',async()=>{const raw=new TextEncoder().encode('{}');const key=await crypto.subtle.importKey('raw',new TextEncoder().encode('secret'),{name:'HMAC',hash:'SHA-256'},false,['sign']);const bytes=new Uint8Array(await crypto.subtle.sign('HMAC',key,raw));const sig='sha256='+Array.from(bytes,x=>x.toString(16).padStart(2,'0')).join('');assert.equal(await signed(raw,sig,'secret'),true);assert.equal(await signed(raw,sig,'other'),false)});
test('WhatsApp normalizes and ignores statuses',()=>{const result=incoming({object:'whatsapp_business_account',entry:[{changes:[{field:'messages',value:{metadata:{phone_number_id:'123'},messages:[{id:'wamid.123',from:'5561999999999',timestamp:'1800000000',type:'text',text:{body:'oi'}}],statuses:[{}]}}]}]});assert.equal(result.length,1);assert.equal(result[0].body,'oi')});
test('Instagram normalizes and ignores echoes',()=>{const m={sender:{id:'2'},timestamp:1800000000000,message:{mid:'m1',text:'oi'}};const r=incoming({object:'instagram',entry:[{id:'1',messaging:[m,{...m,message:{mid:'m2',is_echo:true}}]}]});assert.equal(r.length,1);assert.equal(r[0].account,'1')});
test('expired messages never sent',async()=>{assert.equal(withinWindow(Date.now()-24*3600000),false);await assert.rejects(sendMessage({event:{received:0},fetchImpl:()=>assert.fail()}))});
test('channel validates delivery receipts',async()=>{const event={channel:'whatsapp',account:'1',sender:'2',received:Date.now()};await assert.rejects(sendMessage({event,reply:'oi',token:'test',version:'v27.0',fetchImpl:async()=>Response.json({})}));assert.equal(await sendMessage({event,reply:'oi',token:'test',version:'v27.0',fetchImpl:async()=>Response.json({messages:[{id:'m1'}]})}),'m1')});

test('opaque Meta IDs may contain base64 padding',()=>{const r=incoming({object:'whatsapp_business_account',entry:[{changes:[{field:'messages',value:{metadata:{phone_number_id:'1'},messages:[{id:'wamid.a+/=',from:'2',timestamp:'1800000000',type:'text',text:{body:'oi'}}]}}]}]});assert.equal(r[0].id,'wamid.a+/=')});

test('exact approved FAQ bypasses LLM',async()=>{const d=await decide({text:'Preço de limpeza?',rows,complete:()=>assert.fail()});assert.equal(d.reason,'exact_faq');assert.equal(d.reply,rows[0].answer)});
test('oversized Instagram response is never sent',async()=>{await assert.rejects(sendMessage({event:{channel:'instagram',account:'1',sender:'2',received:Date.now()},reply:'a'.repeat(1001),token:'test',version:'v27.0',fetchImpl:()=>assert.fail()}))});
