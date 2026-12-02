import {renderVictoriaHanna} from "./victoria-hanna.js";
// Eidos commercial concepts. Non-official prototypes; no forms, lead collection or invented proof.
const listings = {
  "ph-ar": {
    name:"PH Ar Condicionado", tagline:"CLIMATIZAÇÃO & REFRIGERAÇÃO", headline:"O clima ideal para o seu próximo capítulo.", sub:"Soluções para ambientes que pedem mais conforto. Conheça as opções de instalação, manutenção e refrigeração em Planaltina.", location:"Planaltina · Distrito Federal", services:[["01","Instalação","Planejamento e instalação de sistemas de climatização."],["02","Manutenção","Cuidados periódicos e suporte técnico."],["03","Higienização","Limpeza técnica para mais conforto no dia a dia."]], accent:"#b4f36b",secondary:"#e8ffcb",background:"#10261d", type:"clima",eyebrow:"TEMPERATURA CERTA. EXPERIÊNCIA MELHOR.",instagram:null,source:"https://www.locaisdobrasil.com.br/encontre/fornecedor-de-ar-condicionado/brasilia-df/ph-ar-condicionado-e-refrigeracao/67afc0ad9b19f6369f766ebd",footnote:"Consulte a empresa para confirmar escopo e disponibilidade dos serviços."
  },
  "brenna-vilas-boas": {
    name:"Espaço Brenna Vilas Bôas",tagline:"BELEZA & AUTOCUIDADO",headline:"A beleza de ser você, em cada detalhe.",sub:"Um espaço para valorizar rituais de cuidado, expressão e confiança. Experiência digital criada como proposta visual para o Espaço Brenna Vilas Bôas.",location:"Mestre D'Armas · Planaltina-DF",services:[["01","Olhar em destaque","Cílios e design de sobrancelhas."],["02","Pele & cuidado","Limpeza de pele e experiências de estética."],["03","Beleza que acompanha","Conheça os procedimentos e explore o perfil oficial."]],accent:"#f2c9af",secondary:"#fef0e5",background:"#41282d",type:"beleza",eyebrow:"UM CONVITE PARA CUIDAR DE SI.",instagram:"https://www.instagram.com/espacobrennavilasboas/",source:"https://esteticaguia.com/clinicas-de-depilacao-a-laser/brasilia/espaco-brenna-vilas-boas/",footnote:"Serviços exemplificativos baseados em descrições públicas; confirme procedimentos e agendamentos no perfil da empresa."
  },
  "fastt-clean": {
    name:"FASTT CLEAN",tagline:"ESTÉTICA AUTOMOTIVA",headline:"Seu carro não volta igual. Volta extraordinário.",sub:"Cuidado técnico, acabamento e atenção a cada detalhe. Uma nova experiência digital para quem valoriza o próprio carro.",location:"Planaltina · Distrito Federal",services:[["01","Lavagem técnica","Atenção a cada detalhe, de dentro para fora."],["02","Higienização interna","Uma nova sensação a cada viagem."],["03","Polimento & vitrificação","Tratamentos de acabamento e proteção."]],accent:"#d9ff54",secondary:"#d5dee6",background:"#101820",type:"auto",eyebrow:"DETALHES QUE TRANSFORMAM.",instagram:"https://www.instagram.com/fasttclean/",source:"https://www.autoyas.com/BR/Bras%C3%ADlia/100815022931508/FASTT-CLEAN---Est%C3%A9tica-Automotiva",footnote:"Serviços descritos em diretório público. Endereço e disponibilidade precisam de confirmação diretamente com a empresa."
  },
  "victoria-hanna": {
    name:"Victoria Hanna Laser & Estética", tagline:"LASER & ESTÉTICA", headline:"Cuidado que acompanha você.", sub:"Tecnologia, escuta e atenção em cada etapa do seu cuidado.", location:"Planaltina · Distrito Federal", services:[], accent:"#d4b47b", secondary:"#f4eee5", background:"#15120f", type:"beleza", eyebrow:"LASER · ESTÉTICA · PLANALTINA", instagram:"https://www.instagram.com/victoriahannaclinica/", source:"https://victoriahannaclinica.my.canva.site/", footnote:"Informações reunidas a partir dos canais públicos da clínica. Confirme disponibilidade, indicações e detalhes diretamente com a equipe."
  }
};
const escapeHtml = x => String(x).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export const isFeatured = slug => Object.prototype.hasOwnProperty.call(listings,slug);
const imagery = {
  clima:`<svg class="hero-art" viewBox="0 0 660 620" role="img" aria-label="Ilustração conceitual de ar-condicionado e fluxo de ar"><defs><linearGradient id="ac" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f1ffde"/><stop offset="1" stop-color="#9aba91"/></linearGradient></defs><circle cx="345" cy="290" r="220" fill="#244b38"/><circle cx="345" cy="290" r="170" fill="none" stroke="#b4f36b" opacity=".3"/><path d="M90 375q95-78 178-15t192 0" fill="none" stroke="#b4f36b" opacity=".6" stroke-width="3"/><path d="M80 413q123-66 190-16t204 2" fill="none" stroke="#b4f36b" opacity=".3" stroke-width="2"/><g transform="rotate(-8 350 240)"><rect x="120" y="194" width="465" height="135" rx="22" fill="#f0f8e9"/><rect x="133" y="205" width="439" height="97" rx="14" fill="url(#ac)"/><path d="M145 289H562" stroke="#507562" stroke-width="4"/><path d="M178 313H530" stroke="#638b77" stroke-width="8" stroke-linecap="round"/><circle cx="538" cy="231" r="5" fill="#4b8064"/><path d="M215 231h160" stroke="#9fc9a5" stroke-width="3" stroke-linecap="round"/></g><g fill="#b4f36b"><circle cx="135" cy="135" r="7"/><circle cx="570" cy="390" r="9"/><circle cx="270" cy="530" r="4"/></g></svg>`,
  beleza:`<svg class="hero-art" viewBox="0 0 660 620" role="img" aria-label="Arte editorial abstrata em tons rosados, inspirada em autocuidado"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fbe1ce"/><stop offset="1" stop-color="#b47c75"/></linearGradient></defs><ellipse cx="352" cy="320" rx="220" ry="270" fill="url(#bg)"/><path d="M321 104c141 14 186 123 134 218-29 50-11 83-4 154-102 90-247 50-290-58 87-43 92-137 83-186-9-44 16-123 77-128Z" fill="#65404a"/><path d="M292 159c-68 33-82 125-57 184 17 39 51 82 98 93 63-19 92-58 106-107 19-61-13-152-91-171Z" fill="#efb89f"/><path d="M271 290q28-14 54 2m48-2q23-12 45-2" stroke="#683e46" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M330 355q24 13 48-2" stroke="#b16e68" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M183 464q152-57 321 35l-30 74H190Z" fill="#d69c97"/><circle cx="525" cy="175" r="35" fill="none" stroke="#f2c9af" stroke-width="3"/><path d="M525 151v48m-24-24h48" stroke="#f2c9af" stroke-width="2"/></svg>`,
  auto:`<svg class="hero-art" viewBox="0 0 660 620" role="img" aria-label="Ilustração estilizada de carro esportivo em um estúdio escuro"><defs><linearGradient id="car" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#eceff1"/><stop offset=".5" stop-color="#7994a3"/><stop offset="1" stop-color="#253f4d"/></linearGradient></defs><ellipse cx="337" cy="475" rx="300" ry="66" fill="#000" opacity=".3"/><circle cx="347" cy="298" r="235" fill="none" stroke="#d9ff54" stroke-width="2" opacity=".4"/><path d="M42 382l77-68 94-16 74-82q57-40 157-10l81 88 84 33 31 62-24 67H63Z" fill="url(#car)"/><path d="M242 292l55-66q62-24 139 0l63 66Z" fill="#101820"/><path d="M251 284l54-57 5 57m40-57 75 0 49 57H350Z" fill="#233843" stroke="#bed2d9" stroke-width="3"/><path d="M65 383h547" stroke="#d9ff54" stroke-width="5"/><path d="M80 397q56 8 105-11M525 391q57 15 96 0" stroke="#f7ffe2" stroke-width="13" stroke-linecap="round"/><circle cx="196" cy="440" r="62" fill="#101820"/><circle cx="196" cy="440" r="37" fill="#a2b4bf"/><circle cx="196" cy="440" r="17" fill="#2b4350"/><circle cx="514" cy="440" r="62" fill="#101820"/><circle cx="514" cy="440" r="37" fill="#a2b4bf"/><circle cx="514" cy="440" r="17" fill="#2b4350"/><path d="M74 499h545" stroke="#d9ff54" opacity=".5" stroke-width="3"/></svg>`
};
export function renderFeatured(slug,options={}) {
 if(slug==="victoria-hanna")return renderVictoriaHanna(options);
 if(slug==='brenna-vilas-boas')return renderBrenna();
 if(slug==="fastt-clean")return renderFasttClean();
 const p=listings[slug];if(!p)return null;
 const instagram=p.instagram?'<a href="'+escapeHtml(p.instagram)+'" class="button secondary" target="_blank" rel="noopener noreferrer">Ver Instagram ↗</a>':'';
 const cards=p.services.map(([n,title,desc])=>'<article class="service"><div class="service-top"><span>'+n+'</span><span>↗</span></div><h3>'+escapeHtml(title)+'</h3><p>'+escapeHtml(desc)+'</p></article>').join('');
 const profile=p.instagram?'<a href="'+escapeHtml(p.instagram)+'" target="_blank" rel="noopener noreferrer">Instagram do estabelecimento ↗</a>':'<a href="'+escapeHtml(p.source)+'" target="_blank" rel="noopener noreferrer">Consultar perfil comercial ↗</a>';
 return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><meta name="theme-color" content="${p.background}"><title>${escapeHtml(p.name)} | ${escapeHtml(p.tagline)}</title><meta name="description" content="${escapeHtml(p.name)} · ${escapeHtml(p.tagline)} em Planaltina. Consulte serviços e disponibilidade."><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet"><style>
 :root{--base:${p.background};--lime:${p.accent};--pale:${p.secondary}}
 *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--base);color:#f7f7f0;font:16px "DM Sans",sans-serif;overflow-x:hidden}a{color:inherit;text-decoration:none}a:focus-visible{outline:3px solid var(--lime);outline-offset:5px}
 .notice{background:#f5f3ee;color:#202020;font-size:12px;line-height:1.5;text-align:center;padding:10px 20px}.notice a{font-weight:800;text-decoration:underline}.container{width:min(1250px,calc(100% - 48px));margin:0 auto}.nav{display:flex;align-items:center;justify-content:space-between;padding:30px 0;border-bottom:1px solid #ffffff29;gap:22px}.brand{font:800 19px Manrope,sans-serif;letter-spacing:-.055em;max-width:350px}.brand em{font-style:normal;color:var(--lime)}.links{display:flex;align-items:center;gap:28px;font-size:12px;font-weight:800;letter-spacing:.06em}.links a:hover{color:var(--lime)}.nav .pill{border:1px solid #ffffff6b;padding:12px 18px;border-radius:100px}
 .hero{display:grid;grid-template-columns:1.03fr .97fr;min-height:670px;gap:0;align-items:center;padding:65px 0 45px}.eyebrow{color:var(--lime);font-size:11px;font-weight:800;letter-spacing:.17em}.hero h1{font:800 clamp(46px,6.1vw,88px)/1.035 Manrope,sans-serif;letter-spacing:-.075em;margin:26px 0}.hero h1 span{color:var(--lime)}.hero p{font-size:17px;line-height:1.8;max-width:555px;color:#c9d3cd}.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:35px}.button{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:15px 24px;background:var(--lime);border:1px solid var(--lime);color:#172017;border-radius:50px;font-weight:800;font-size:13px}.button.secondary{background:transparent;color:white;border-color:#ffffff69}.button:hover{transform:translateY(-3px)}.visual{position:relative;isolation:isolate}.visual:before{content:"";position:absolute;inset:12%;border-radius:50%;background:radial-gradient(circle,#ffffff17,transparent 65%)}.hero-art{width:100%;height:auto;max-height:630px;filter:drop-shadow(0 35px 45px #0005)}.visual-label{position:absolute;right:0;bottom:10%;padding:16px 22px;background:#fff;color:#253029;border-radius:4px;font-size:12px;font-weight:800;max-width:240px}
 .meta{padding:25px 0;border-top:1px solid #ffffff33;border-bottom:1px solid #ffffff33;display:flex;justify-content:space-between;gap:22px;flex-wrap:wrap;color:#ccd3cf;font-size:11px;letter-spacing:.1em;font-weight:800}.meta strong{color:var(--lime)}
 .section{padding:110px 0}.section-head{display:flex;justify-content:space-between;gap:30px;align-items:end;margin-bottom:42px}.section h2{font:800 clamp(32px,4.5vw,61px)/1.08 Manrope,sans-serif;letter-spacing:-.06em;margin:14px 0 0;max-width:700px}.section-head>p{max-width:320px;color:#bdc9c4;line-height:1.7}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.service{border:1px solid #ffffff30;border-radius:14px;background:#ffffff08;min-height:280px;padding:30px;display:flex;flex-direction:column}.service-top{display:flex;justify-content:space-between;color:var(--lime);font-weight:800;font-size:13px}.service-top span:last-child{font-size:26px}.service h3{font:800 26px/1.15 Manrope,sans-serif;letter-spacing:-.035em;margin:auto 0 12px}.service p{color:#c6cfca;font-size:14px;line-height:1.65;margin:0}.feature{background:var(--pale);color:#1d2421}.feature .inner{display:grid;grid-template-columns:.85fr 1.15fr;gap:65px;align-items:center;padding:110px 0}.feature h2{font:800 clamp(35px,5vw,64px)/1.1 Manrope,sans-serif;letter-spacing:-.065em;margin:15px 0}.feature p{font-size:16px;line-height:1.8;max-width:600px;color:#35423c}.feature .eyebrow{color:#4b655a}.poster{height:380px;border-radius:12px;background:var(--base);color:var(--lime);display:flex;flex-direction:column;justify-content:space-between;padding:36px;overflow:hidden;position:relative}.poster:after{content:"";width:340px;height:340px;border:65px solid var(--lime);opacity:.65;border-radius:50%;position:absolute;right:-80px;bottom:-170px}.poster span{font:800 clamp(48px,7vw,83px)/.98 Manrope;letter-spacing:-.08em;z-index:1}.poster small{font-weight:800;letter-spacing:.14em;z-index:1}.footer{padding:75px 0 30px}.footer h2{font:800 clamp(32px,4vw,55px) Manrope;letter-spacing:-.06em;margin:16px 0}.footer-links{display:flex;flex-wrap:wrap;gap:20px;margin:35px 0}.footer-links a{border-bottom:1px solid #ffffff70;padding-bottom:6px}.legal{border-top:1px solid #ffffff35;padding-top:25px;margin-top:60px;color:#aebbb4;font-size:12px;line-height:1.7}
 @media(max-width:800px){.container{width:calc(100% - 34px)}.links{gap:12px}.links a:not(.pill){display:none}.hero{grid-template-columns:1fr;padding:65px 0 18px;min-height:0}.hero h1{font-size:clamp(43px,10vw,68px)}.visual{max-width:530px;margin:0 auto}.visual-label{right:0;bottom:8%}.meta{font-size:10px}.section{padding:76px 0}.section-head{display:block}.cards{grid-template-columns:1fr}.service{min-height:215px}.feature .inner{grid-template-columns:1fr;padding:78px 0}.poster{height:310px}.footer{padding-top:75px}}
 @media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.button:hover{transform:none}}
 </style></head><body><div class="container"><header class="nav"><a class="brand" href="#inicio">${escapeHtml(p.name)}<em> ✳</em></a><nav class="links" aria-label="Navegação"><a href="#servicos">SERVIÇOS</a><a href="#estabelecimento">O ESTABELECIMENTO</a><a class="pill" href="#contato">CONHEÇA MAIS ↗</a></nav></header><main><section class="hero" id="inicio"><div class="hero-copy"><div class="eyebrow">${escapeHtml(p.eyebrow)}</div><h1>${escapeHtml(p.headline)}</h1><p>${escapeHtml(p.sub)}</p><div class="actions"><a href="#servicos" class="button">Explore os serviços ↗</a>${instagram}</div></div><div class="visual">${imagery[p.type]}<div class="visual-label">${escapeHtml(p.tagline)} / PLANALTINA</div></div></section></main><div class="meta"><span>01 / SERVIÇOS</span><span><strong>${escapeHtml(p.location)}</strong></span><span>INFORMAÇÕES · ATENDIMENTO</span></div><section class="section" id="servicos"><div class="section-head"><div><div class="eyebrow">CONHEÇA OS SERVIÇOS</div><h2>Uma experiência que valoriza cada detalhe.</h2></div><p>Explore as opções e consulte a disponibilidade diretamente com a empresa.</p></div><div class="cards">${cards}</div></section></div><section class="feature" id="estabelecimento"><div class="container inner"><div class="poster"><small>${escapeHtml(p.tagline)}</small><span>${p.type==="auto"?"MAIS QUE<br>BRILHO.":p.type==="beleza"?"SUA<br>ESSÊNCIA.":"MAIS<br>CONFORTO."}</span><small>PLANALTINA · BRASÍLIA</small></div><div><div class="eyebrow">CUIDADO EM CADA DETALHE</div><h2>Conheça as opções de atendimento.</h2><p>Consulte os canais do estabelecimento para obter informações sobre os serviços, valores e disponibilidade.</p><a class="button" href="#contato" style="background:var(--base);color:white;border-color:var(--base)">Consultar atendimento ↗</a></div></div></section><footer class="container footer" id="contato"><div class="eyebrow">CONHEÇA O ESTABELECIMENTO</div><h2>Continue pelos canais públicos.</h2><p style="color:#bac6bf;line-height:1.8;max-width:650px">Para solicitar informações ou agendar, consulte diretamente os canais do estabelecimento.</p><div class="footer-links">${profile}<a href="${escapeHtml(p.source)}" target="_blank" rel="noopener noreferrer">Fonte pública ↗</a></div><div class="legal">${escapeHtml(p.footnote)}</div></footer></body></html>`;
}

 // FASTT CLEAN: dedicated concept, retaining the shared router and security headers.
 function renderFasttClean() {
 const services=[
 ["01","Lavagem técnica","Limpeza detalhada da carroceria, rodas e pontos de difícil acesso."],
 ["02","Higienização interna","Cuidado com estofados, superfícies e áreas internas do veículo."],
 ["03","Polimento","Tratamento estético voltado ao acabamento da pintura."],
 ["04","Vitrificação","Proteção e conservação estética da superfície, conforme avaliação."],
 ["05","Restauração de faróis","Recuperação estética de lentes e acabamento."],
 ["06","Interior e couro","Serviços de restauração e customização de componentes internos."]
 ];
 const cards=services.map(([n,t,d])=>'<article class="fc-card" style="--fc-delay:'+((Number(n)-1)%3*65)+'ms"><span class="fc-num">'+n+' /</span><h3>'+t+'</h3><p>'+d+'</p><a class="fc-card-link" href="#contato">Consultar serviço <span aria-hidden="true">↗</span></a></article>').join('');
 const insta="https://www.instagram.com/fasttclean/";
 const maps="https://www.google.com/maps/search/?api=1&amp;query=Fastt+Clean+Planaltina&amp;query_place_id=ChIJs7KawikTWpMR8tN-haC_vlM";
 return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow,noarchive"><meta name="theme-color" content="#101212"><title>FASTT CLEAN | Estética automotiva em Planaltina - DF</title><meta name="description" content="Estética automotiva em Planaltina, DF. Lavagem técnica, higienização, polimento e vitrificação."><style>
 :root{color-scheme:dark;--ink:#101212;--panel:#1a1d1b;--line:#3c403b;--lime:#d9ff54;--muted:#c2c8bf;--white:#f6f7f2}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--ink);color:var(--white);font:16px/1.6 system-ui,sans-serif}a{color:inherit}a:focus-visible{outline:3px solid var(--lime);outline-offset:5px}.fc-wrap{width:min(1240px,calc(100% - 48px));margin:auto}.fc-notice{padding:9px 16px;text-align:center;background:#292d26;color:#f6f7f2;font-size:12px;line-height:1.5}.fc-notice a{text-decoration:underline}.fc-skip{position:absolute;left:12px;top:-100px;background:var(--lime);color:#101212;padding:12px;z-index:10}.fc-skip:focus{top:12px}.fc-nav{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:92px;border-bottom:1px solid var(--line)}.fc-brand{font-weight:950;font-style:italic;letter-spacing:-.07em;font-size:clamp(24px,3vw,36px);text-decoration:none;white-space:nowrap;line-height:1}.fc-brand span{color:var(--lime)}.fc-brand small{display:block;font-size:9px;letter-spacing:.18em;color:var(--muted);font-style:normal;margin-top:8px}.fc-nav nav{display:flex;gap:25px;align-items:center;font-size:13px;font-weight:700}.fc-nav nav a{text-decoration:none}.fc-nav nav a:hover{color:var(--lime)}.fc-cta{display:inline-flex;align-items:center;justify-content:center;gap:16px;min-height:48px;padding:12px 23px;background:var(--lime);color:#151810;font-weight:850;text-decoration:none;font-size:14px;transition:transform .2s,background .2s}.fc-cta:hover{transform:translateY(-2px);background:#edff9e}.fc-outline{background:transparent;border:1px solid #777d74;color:var(--white)}.fc-outline:hover{background:#33382f}.fc-kicker{font-size:11px;letter-spacing:.18em;font-weight:850;color:var(--lime);text-transform:uppercase}.fc-hero{min-height:590px;display:grid;grid-template-columns:1.04fr .96fr;align-items:center;gap:22px;padding:72px 0 45px}.fc-hero h1{font-size:clamp(48px,6.8vw,96px);line-height:.94;letter-spacing:-.075em;margin:20px 0 24px;font-weight:950}.fc-hero h1 em{color:var(--lime);font-style:normal}.fc-copy{max-width:490px;color:var(--muted);font-size:17px}.fc-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}.fc-visual{position:relative;min-width:0;overflow:hidden;background:radial-gradient(ellipse at 65% 50%,#354032 0%,#1a211b 36%,#101212 75%)}.fc-visual:before{content:"";position:absolute;inset:8% 0;background:repeating-linear-gradient(120deg,transparent 0 47px,#caff5013 48px 49px);pointer-events:none}.fc-visual svg{position:relative;width:100%;height:auto;display:block}.fc-caption{font-size:11px;color:var(--muted);text-align:right;letter-spacing:.03em;margin:8px 0}.fc-band{border-block:1px solid var(--line);display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;padding:19px 0;color:var(--muted);font-size:11px;font-weight:800;letter-spacing:.12em}.fc-section{padding:88px 0}.fc-head{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:34px}.fc-head p{max-width:400px;color:var(--muted);margin:0}.fc-section h2{font-size:clamp(34px,4.8vw,64px);line-height:1.02;letter-spacing:-.055em;margin:10px 0 0}.fc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.fc-card{padding:24px;min-height:200px;background:var(--panel);border:1px solid var(--line);display:flex;flex-direction:column}.fc-num{font:700 13px monospace;color:var(--lime)}.fc-card h3{font-size:25px;line-height:1.1;letter-spacing:-.04em;margin:auto 0 8px;padding-top:26px}.fc-card p{color:var(--muted);font-size:14px;margin:0}.fc-showcase{display:grid;grid-template-columns:1.35fr 1fr 1fr;gap:12px}.fc-showcase figure{margin:0;min-width:0}.fc-art{background:#1d221e;aspect-ratio:4/3;overflow:hidden;border:1px solid var(--line)}.fc-art svg{width:100%;height:100%;display:block}.fc-showcase figcaption{padding:12px 0;font-size:13px;color:var(--muted)}.fc-showcase strong{display:block;color:var(--white);font-size:18px}.fc-note{color:var(--muted);font-size:13px;margin-top:20px}.fc-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:25px}.fc-step{border-top:2px solid var(--lime);padding-top:18px}.fc-step h3{font-size:26px;letter-spacing:-.04em;margin:12px 0 4px}.fc-step p{color:var(--muted);margin:0}.fc-contact{background:var(--lime);color:#151810;padding:54px 0}.fc-contact .fc-kicker{color:#384716}.fc-contact .fc-wrap{display:grid;grid-template-columns:1.2fr 1fr;gap:40px;align-items:center}.fc-contact h2{font-size:clamp(36px,5vw,64px);line-height:1;letter-spacing:-.06em;margin:12px 0}.fc-contact .fc-cta{background:#151810;color:white}.fc-contact .fc-outline{background:transparent;border:1px solid #151810;color:#151810}.fc-footer{padding:30px 0;color:var(--muted);font-size:12px}.fc-footer a{display:inline-block;padding:8px 0;margin-right:16px}.fc-footer p{max-width:780px}.fc-divider{border-top:1px solid var(--line)}@media(max-width:820px){.fc-wrap{width:calc(100% - 36px)}.fc-nav{min-height:78px;flex-wrap:wrap;padding:18px 0}.fc-nav nav{gap:12px;flex-wrap:wrap}.fc-nav nav a{min-height:44px;display:inline-flex;align-items:center}.fc-hero{grid-template-columns:1fr;min-height:0;padding:52px 0 30px}.fc-hero h1{font-size:clamp(47px,11vw,76px)}.fc-head{display:block}.fc-head p{margin-top:15px}.fc-section{padding:60px 0}.fc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.fc-showcase{grid-template-columns:repeat(2,minmax(0,1fr))}.fc-showcase figure:first-child{grid-column:1/-1}.fc-steps,.fc-contact .fc-wrap{grid-template-columns:1fr}.fc-card{padding:18px;min-height:195px}}@media(max-width:430px){.fc-grid,.fc-showcase{grid-template-columns:1fr}.fc-nav nav{font-size:12px}.fc-hero h1{font-size:clamp(42px,12vw,54px)}.fc-cta{width:100%}}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.fc-cta{transition:none}.fc-cta:hover{transform:none}}
 .fc-editorial{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:30px;min-height:410px;padding:clamp(24px,5vw,60px);border:1px solid var(--line);margin:0;isolation:isolate}.fc-editorial:before{z-index:-1}.fc-editorial strong{font-size:clamp(50px,6vw,94px);font-weight:950;line-height:.92;letter-spacing:-.07em}.fc-editorial em{font-style:normal;color:var(--lime)}.fc-social{display:grid;grid-template-columns:1.1fr .9fr;gap:30px;align-items:stretch}.fc-social p{max-width:460px;color:var(--muted);margin:20px 0 26px}.fc-social-link{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:20px;padding:36px;border:1px solid var(--line);background:var(--panel);text-decoration:none;color:var(--lime);min-width:0}.fc-social-link svg{width:48px;height:48px}.fc-social-link span{font-weight:850;font-size:clamp(25px,4vw,48px);letter-spacing:-.05em;overflow-wrap:anywhere}.fc-social-link small{color:var(--muted)}@media(max-width:820px){.fc-social{grid-template-columns:1fr}.fc-editorial{min-height:320px}.fc-editorial strong{font-size:clamp(44px,10vw,80px)}} 
 /* Kinetic Detailing: CSS motion, no external runtime. */
 .fc-motion-track{position:fixed;z-index:20;inset:0 0 auto;height:3px;background:var(--lime);transform-origin:left;transform:scaleX(0);pointer-events:none}
 .fc-hero h1{font-size:clamp(42px,6.6vw,96px);overflow-wrap:normal}
 .fc-line{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
 .fc-line>span{display:block;animation:fc-reveal-line .82s cubic-bezier(.22,1,.36,1) both}
 .fc-line:nth-child(2)>span{animation-delay:.10s}.fc-line:nth-child(3)>span{animation-delay:.20s}
 .fc-hero .fc-copy,.fc-hero .fc-actions{animation:fc-rise .65s cubic-bezier(.22,1,.36,1) both}
 .fc-hero .fc-copy{animation-delay:.22s}.fc-hero .fc-actions{animation-delay:.32s}
 .fc-editorial{background:repeating-linear-gradient(123deg,#17201a 0 34px,#263328 35px 36px,#17201a 37px 68px)}
 .fc-editorial:after,.fc-social-link:after{content:"";position:absolute;z-index:-1;inset:-40%;pointer-events:none;background:linear-gradient(110deg,transparent 35%,#d9ff541c 47%,#f6f7f28c 50%,#d9ff541c 53%,transparent 65%);transform:translateX(80%)}
 .fc-editorial:after{animation:fc-polish 1.6s .16s cubic-bezier(.22,1,.36,1) both}
 .fc-social-link{position:relative;isolation:isolate;overflow:hidden}
 .fc-social-link.fc-seen:after{animation:fc-polish 1.3s cubic-bezier(.22,1,.36,1) both}
 .fc-motion-target.fc-seen{animation:fc-rise .58s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--fc-delay,0ms)}
 .fc-card{position:relative;overflow:hidden;transition:transform .25s cubic-bezier(.22,1,.36,1),border-color .25s,background .25s;min-width:0}
 .fc-card:before{content:"";position:absolute;top:0;left:0;width:100%;height:2px;background:var(--lime);transform:scaleX(0);transform-origin:left;transition:transform .35s cubic-bezier(.22,1,.36,1)}
 .fc-card:focus-within,.fc-card.fc-tapped{border-color:var(--lime);background:#22291d}.fc-card:focus-within:before,.fc-card.fc-tapped:before{transform:scaleX(1)}
 .fc-card-link{display:inline-flex;align-items:center;min-height:44px;color:var(--lime);font-size:13px;font-weight:800;text-decoration:none;margin-top:14px;align-self:flex-start}
 .fc-card-link span{display:inline-block;margin-left:8px;transition:transform .25s}
 .fc-card-link:focus-visible span,.fc-card-link:active span{transform:translateX(4px)}
 .fc-step{position:relative;border-top:2px solid var(--line)}.fc-step:before{content:"";position:absolute;left:0;top:-2px;height:2px;width:100%;background:var(--lime);transform-origin:left}
 .fc-step.fc-seen:before{animation:fc-track .7s cubic-bezier(.22,1,.36,1) both;animation-delay:var(--fc-delay,0ms)}
 .fc-cta:active{transform:scale(.97)}.fc-mobile-action{display:none}
 .fc-footer .fc-disclosure{font-size:12px;color:var(--muted);margin-top:16px}
 @keyframes fc-reveal-line{from{transform:translateY(105%);opacity:.3}to{transform:translateY(0);opacity:1}}
 @keyframes fc-rise{from{opacity:.55;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
 @keyframes fc-polish{from{transform:translateX(-80%)}to{transform:translateX(80%)}}
 @keyframes fc-track{from{transform:scaleX(0)}to{transform:scaleX(1)}}
 @media(hover:hover) and (pointer:fine){.fc-card:hover{transform:translateY(-4px);border-color:var(--lime);background:#22291d}.fc-card:hover:before{transform:scaleX(1)}.fc-card-link:hover span{transform:translateX(4px)}.fc-social-link:hover:after{animation:fc-polish .85s cubic-bezier(.22,1,.36,1) both}}
 @media(max-width:820px){.fc-hero h1{font-size:clamp(42px,11vw,76px)}.fc-editorial{min-height:300px}.fc-mobile-action{display:block;position:fixed;z-index:10;left:0;right:0;bottom:0;padding:9px 16px calc(9px + env(safe-area-inset-bottom));background:#101212;border-top:1px solid var(--line);transform:translateY(110%);visibility:hidden;transition:transform .28s cubic-bezier(.22,1,.36,1),visibility .28s}.fc-mobile-action.fc-show{transform:translateY(0);visibility:visible}.fc-mobile-action .fc-cta{width:100%}.fc-footer{padding-bottom:100px}}
 @media(max-width:430px){.fc-hero h1{font-size:clamp(36px,10.6vw,54px)}.fc-card{min-height:0}}
 @media(prefers-reduced-motion:reduce){.fc-line>span,.fc-hero .fc-copy,.fc-hero .fc-actions,.fc-motion-target.fc-seen,.fc-step.fc-seen:before{animation:none!important}.fc-editorial:after,.fc-social-link:after{display:none}.fc-card,.fc-card:before,.fc-card-link span,.fc-mobile-action,.fc-cta{transition:none!important}.fc-card:hover,.fc-cta:active,.fc-card-link:hover span{transform:none!important}}
 </style></head><body><div class="fc-motion-track" aria-hidden="true"></div><a class="fc-skip" href="#inicio">Pular para conteúdo</a><header class="fc-wrap fc-nav"><a class="fc-brand" href="#inicio" aria-label="Fastt Clean, início">FASTT<span>CLEAN</span><small>ESTÉTICA AUTOMOTIVA</small></a><nav aria-label="Navegação principal"><a href="#servicos">Serviços</a><a href="#galeria">Portfólio</a><a href="#processo">Processo</a><a href="#contato">Contato ↗</a></nav></header>
 <main id="inicio"><section class="fc-wrap fc-hero"><div><span class="fc-kicker">Planaltina / DF · Detalhamento automotivo</span><h1><span class="fc-line"><span>Cuidado.</span></span><span class="fc-line"><span>Precisão.</span></span><span class="fc-line"><span><em>Acabamento.</em></span></span></h1><p class="fc-copy">Da limpeza técnica ao cuidado com a pintura e o interior: conheça serviços que ajudam a preservar a aparência do seu carro.</p><div class="fc-actions"><a class="fc-cta" href="#contato">Solicitar orçamento ↗</a><a class="fc-cta fc-outline" href="${insta}" target="_blank" rel="noopener noreferrer">Instagram ↗</a></div></div><aside class="fc-visual fc-editorial"><span class="fc-kicker">FASTT CLEAN / DETAILING</span><strong>O brilho<br>está nos<br><em>detalhes.</em></strong><a class="fc-cta fc-outline" href="${insta}" target="_blank" rel="noopener noreferrer">Conheça os trabalhos no Instagram ↗</a></aside></section>
 <div class="fc-wrap fc-band"><span>01 / ESTÉTICA</span><span>02 / CONSERVAÇÃO</span><span>03 / ACABAMENTO</span><span>PLANALTINA · DF</span></div>
 <section id="servicos" class="fc-wrap fc-section"><div class="fc-head"><div><span class="fc-kicker">01 / Especialidades</span><h2>Cada superfície.<br>Cada detalhe.</h2></div><p>Tratamentos para o exterior, interior e acabamento do seu veículo. Consulte a disponibilidade de cada serviço.</p></div><div class="fc-grid">${cards}</div></section>
 <section id="galeria" class="fc-wrap fc-section fc-divider"><div class="fc-social"><div><span class="fc-kicker">02 / Portfólio</span><h2>O cuidado que<br>faz a diferença.</h2><p>Acompanhe as publicações da FASTT CLEAN, conheça os detalhes dos serviços e veja os veículos no perfil da empresa.</p><a class="fc-cta" href="${insta}" target="_blank" rel="noopener noreferrer">Ver trabalhos no Instagram ↗</a></div><a class="fc-social-link" href="${insta}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><rect x="5" y="5" width="38" height="38" rx="11"/><circle cx="24" cy="24" r="9"/><circle cx="35" cy="13" r="1.5" fill="currentColor"/></svg><span>@fasttclean</span><small>Instagram · Publicações do estabelecimento ↗</small></a></div></section>
 <section id="processo" class="fc-wrap fc-section fc-divider"><div class="fc-head"><div><span class="fc-kicker">03 / Atendimento</span><h2>Do interesse ao cuidado.</h2></div><p>Encontre o cuidado certo para seu veículo e consulte a equipe sobre valores e disponibilidade.</p></div><div class="fc-steps"><article class="fc-step"><span class="fc-num">01</span><h3>Converse.</h3><p>Informe o modelo do veículo e o cuidado desejado pelos canais da empresa.</p></article><article class="fc-step" style="--fc-delay:90ms"><span class="fc-num">02</span><h3>Confirme.</h3><p>Verifique as opções, valores e disponibilidade diretamente com o estabelecimento.</p></article><article class="fc-step" style="--fc-delay:180ms"><span class="fc-num">03</span><h3>Agende.</h3><p>Combine o atendimento diretamente com a equipe, sem intermediários.</p></article></div></section>
 <section id="contato" class="fc-contact"><div class="fc-wrap"><div><span class="fc-kicker">04 / Planaltina · Distrito Federal</span><h2>Seu carro merece esse cuidado.</h2><p>Solicite seu orçamento pelos canais de atendimento e confirme a localização antes da visita.</p></div><div class="fc-actions"><a class="fc-cta" href="${insta}" target="_blank" rel="noopener noreferrer">Solicitar orçamento no Instagram ↗</a><a class="fc-cta fc-outline" href="${maps}" target="_blank" rel="noopener noreferrer">Consultar Google Maps ↗</a></div></div></section></main>
 <footer class="fc-wrap fc-footer"><strong>FASTT CLEAN</strong><p>Estética automotiva · Planaltina, DF.</p><a href="${insta}" target="_blank" rel="noopener noreferrer">Instagram</a><a href="${maps}" target="_blank" rel="noopener noreferrer">Localização</a><p class="fc-disclosure">Site não oficial · Sem vínculo comercial com a empresa.</p></footer><div class="fc-mobile-action" inert><a class="fc-cta" href="#contato">Solicitar orçamento ↗</a></div><script>(()=>{const reduced=matchMedia("(prefers-reduced-motion: reduce)");const track=document.querySelector(".fc-motion-track");const dock=document.querySelector(".fc-mobile-action");const hero=document.querySelector(".fc-hero");const contact=document.querySelector("#contato");let queued=false;function update(){queued=false;const max=document.documentElement.scrollHeight-innerHeight;if(track)track.style.transform="scaleX("+Math.max(0,Math.min(1,max>0?scrollY/max:0))+")";if(dock&&hero&&contact){const show=hero.getBoundingClientRect().bottom<0&&contact.getBoundingClientRect().top>innerHeight;dock.classList.toggle("fc-show",show);dock.inert=!show;}}function requestUpdate(){if(!queued){queued=true;requestAnimationFrame(update);}}addEventListener("scroll",requestUpdate,{passive:true});addEventListener("resize",requestUpdate,{passive:true});update();if("IntersectionObserver" in window&&!reduced.matches){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add("fc-seen");observer.unobserve(entry.target);}}},{threshold:.12});document.querySelectorAll(".fc-head,.fc-card,.fc-social-link,.fc-step,.fc-contact .fc-wrap").forEach(el=>{el.classList.add("fc-motion-target");observer.observe(el);});}document.querySelectorAll(".fc-card-link").forEach(link=>link.addEventListener("pointerdown",()=>{const card=link.closest(".fc-card");if(card){card.classList.add("fc-tapped");setTimeout(()=>card.classList.remove("fc-tapped"),350);}}));})();</script></body></html>`;
 }


// Dedicated editorial concept, scoped to this prospect.
function renderBrenna() {
 const instagram = "https://www.instagram.com/espacobrennavilasboas/";
 const whatsapp = "https://wa.me/5561996242166";
 const browHighlight = "https://www.instagram.com/stories/highlights/18016048510504262/";
 const chapters = [
  { key: "sobrancelhas", label: "Sobrancelhas", text: "Veja em detalhe o look de cílios e sobrancelhas publicado pelo espaço. O perfil também reúne trabalhos de sobrancelhas em um destaque.",
    work: [{ id: "DaIUK1HDfDd", label: "Cílios e sobrancelhas", image: "Detalhe de cílios e sobrancelhas publicado pelo espaço" }] },
  { key: "faciais", label: "Cuidados faciais", text: "Veja publicações sobre cuidados faciais e os produtos apresentados pelo espaço.",
    work: [
     { id: "DQfTHPNj2NO", label: "Máscara facial", image: "Publicação sobre cuidados faciais com aplicação de máscara" },
     { id: "DTQ2DixD7Gd", label: "Produto profissional", image: "Produto profissional de cuidados de pele" }
    ] },
  { key: "unhas", label: "Unhas", text: "Veja um trabalho publicado pelo espaço e consulte a disponibilidade pelo WhatsApp.",
    work: [{ id: "DaGfYsFEQNq", label: "Manicure", image: "Trabalho de unhas e assinatura visual do espaço" }] },
  { key: "laser", label: "Depilação a laser", text: "Conheça o equipamento mostrado pelo espaço e veja a publicação sobre foliculite.",
    work: [
     { id: "DMA8R1HM4bf", reel: true, label: "Equipamento do espaço", image: "Vídeo com o equipamento de depilação a laser mostrado no perfil" },
     { id: "DQKouSVj-w-", label: "Foliculite", image: "Publicação informativa sobre foliculite" }
    ] },
  { key: "estetica", label: "Estética", text: "Veja uma publicação do espaço e consulte a programação e as condições atuais pelo WhatsApp.",
    work: [{ id: "DQXfh9gD_qM", label: "Botox Day", image: "Publicação de Botox Day" }] }
 ];
 const postUrl = ({id,reel}) => `https://www.instagram.com/${reel ? "reel" : "p"}/${id}/`;
 const photo = (entry, loading = "lazy") => `<figure class="photo">
  <div class="photo-frame"><iframe title="Instagram: ${entry.image}" src="${postUrl(entry)}embed/" loading="${loading}" referrerpolicy="strict-origin-when-cross-origin" width="400" height="660"></iframe><div class="work-light" aria-hidden="true"></div></div>
  <figcaption><a href="${postUrl(entry)}" target="_blank" rel="noopener noreferrer">Ver publicação original no Instagram <span class="arrow" aria-hidden="true"></span></a></figcaption>
 </figure>`;
 const workSelection = (entries) => entries.length < 2 ? "" : `<div class="work-selection" role="group" aria-label="Publicações desta categoria">
  ${entries.map((entry,index) => `<a href="${postUrl(entry)}" data-work-title="${entry.image}" target="_blank" rel="noopener noreferrer"><small aria-hidden="true">${String(index+1).padStart(2,"0")}</small>${entry.label}</a>`).join("")}
 </div>`;
 const link = (url, label, className = "") => `<a class="${className}" href="${url}" target="_blank" rel="noopener noreferrer">${label} <span class="arrow" aria-hidden="true"></span></a>`;
 const fan = `<div class="fan" aria-hidden="true">${Array.from({length: 9}, (_, index) => `<span style="--i:${index}"></span>`).join("")}</div>`;

 return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="theme-color" content="#1e1915">
<title>Espaço Brenna Vilas Bôas | Beleza e autocuidado em Planaltina</title>
<meta name="description" content="Cílios, sobrancelhas, unhas, cuidados faciais e depilação a laser em Planaltina. Conheça os trabalhos e consulte o espaço.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;1,500&display=swap" rel="stylesheet">
<style>
 :root {
  --ink:#1e1915; --paper:#f8f2e9; --muted:#655449; --gold:#e8bd87; --auburn:#42281f;
  --serif:"Playfair Display",Georgia,serif; --ease:cubic-bezier(.22,1,.36,1);
 }
 * {box-sizing:border-box}
 html {scroll-padding-top:1rem}
 body {margin:0;background:var(--paper);color:var(--ink);font:16px/1.55 "DM Sans",system-ui,sans-serif}
 p,h1,h2,h3,figure {margin:0}
 h1,h2,h3 {font:500 1em/1.08 var(--serif);letter-spacing:-.045em}
 h2 {font-size:clamp(2.6rem,6.2vw,6rem)}
 p {max-width:54ch}
 a {color:inherit;text-underline-offset:.22em}
 :focus-visible {outline:3px solid #bc633e;outline-offset:5px}
 .wrap {width:min(1240px,calc(100% - 64px));margin-inline:auto}
 .skip {position:absolute;z-index:10;top:.6rem;left:.6rem;padding:.75rem;background:var(--paper);transform:translateY(-150%)}
 .skip:focus {transform:none}
 .notice {padding:.55rem 1rem;background:#12100e;color:var(--paper);text-align:center;font-size:.74rem}
 .dark {background:var(--ink);color:var(--paper)}
 .nav {display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1.15rem 0;border-bottom:1px solid #eacfa540}
 .brand {text-decoration:none;display:grid;gap:.16rem;font:500 1.25rem var(--serif)}
 .brand small,.eyebrow {font:700 .68rem/1.45 "DM Sans",system-ui,sans-serif;letter-spacing:.17em;text-transform:uppercase}
 .brand small,.dark .eyebrow {color:var(--gold)}
 .nav nav,.actions {display:flex;flex-wrap:wrap;align-items:center;gap:clamp(.75rem,2vw,1.65rem)}
 .nav nav>a:not(.btn) {padding:.6rem .1rem;text-decoration:none;font-size:.86rem}
 .nav nav>a:hover:not(.btn) {text-decoration:underline}
 .btn {display:inline-flex;align-items:center;justify-content:center;gap:.7rem;min-height:46px;padding:.65rem 1rem;border:1px solid currentColor;text-decoration:none;font-size:.86rem;font-weight:700}
 .btn:hover {background:#ac744027}
 .btn.primary {background:var(--gold);border-color:var(--gold);color:var(--ink)}
 .btn.primary:hover {background:#ffdab0;border-color:#ffdab0}
 .arrow {display:inline-block;position:relative;width:.72em;height:.72em;vertical-align:.05em;flex:none}
 .arrow::before,.arrow::after {content:"";position:absolute}
 .arrow::before {top:0;right:0;width:.42em;height:.42em;border-top:1px solid;border-right:1px solid}
 .arrow::after {bottom:0;left:0;width:.83em;height:1px;background:currentColor;transform:rotate(-45deg);transform-origin:left center}
 .hero-stage {position:relative;isolation:isolate}
 .hero-light {position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 87% 37%,#543423 0%,var(--ink) 65%)}
 .hero {position:relative;display:grid;grid-template-columns:minmax(0,1.22fr) minmax(0,1fr);align-items:center;gap:2rem;padding-block:clamp(2.5rem,6vw,5.2rem)}
 .hero-copy {position:relative;z-index:1}
 .hero h1 {font-size:clamp(3.3rem,7.3vw,7.6rem);line-height:.99;margin:.8rem 0 1.2rem}
 .hero h1 em {color:var(--gold);font-weight:500}
 .title-line {display:block;overflow:hidden;padding-bottom:.14em;margin-bottom:-.1em}
 .title-line>span {display:block}
 .intro {max-width:38ch;color:#daccbc}
 .hero-copy .actions,.contact .actions,.chapter-copy .actions {margin-top:1.35rem}
 .photo {min-width:0;width:min(100%,420px);margin-inline:auto}
 .hero .photo {width:min(100%,445px);justify-self:end;margin:0}
 .photo-frame {position:relative;background:linear-gradient(150deg,#5c3d2b,#35241b);border:1px solid #eed1a94f;box-shadow:0 18px 65px #140b0863}
 .photo iframe {display:block;width:100%;height:660px;border:0}
 .photo figcaption {padding-top:.6rem;font-size:.74rem;color:inherit}
 .fan {position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:-1;color:#e8bd8755}
 .fan span {position:absolute;inset:48% auto auto 64%;width:calc(62vw + var(--i)*2.7vw);height:calc(27vw + var(--i)*1.4vw);border:1px solid currentColor;border-radius:49% 62% 48% 58%;transform-origin:0 50%;rotate:calc(-48deg + var(--i)*5deg)}
 .gallery {position:relative;background:var(--paper);color:var(--ink);padding-block:clamp(3.5rem,7vw,7rem)}
 .gallery-head {display:flex;flex-wrap:wrap;justify-content:space-between;gap:1rem 2rem;align-items:end;margin-bottom:1.5rem}
 .gallery-head p {color:var(--muted);max-width:31ch}
 .chapter-nav {display:flex;flex-wrap:wrap;gap:0 .65rem;border-bottom:1px solid #8d6c514d}
 .chapter-nav a {position:relative;display:inline-flex;align-items:center;min-height:48px;padding:.45rem .5rem;text-decoration:none;font-size:.88rem;font-weight:700}
 .chapter-nav a::after {content:"";position:absolute;inset:auto 0 -1px;height:3px;background:#925236;transform:scaleX(0);transform-origin:left}
 .chapter-nav a:hover::after,.chapter-nav a[aria-selected="true"]::after {transform:scaleX(1)}
 .chapter-nav a[aria-selected="true"] {color:#743f2a}
 .chapter {--accent:#d6a57a;--glow:#78543d;position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:clamp(1.5rem,5vw,5rem);color:var(--paper);background:#30211a;padding:clamp(1.25rem,5vw,4.6rem);margin-top:1rem;overflow:hidden}
 .chapter[hidden] {display:none}
 #unhas {--accent:#f0ada2;--glow:#884c50}
 #estetica {--accent:#eac084;--glow:#805130}
 .chapter::before {content:"";position:absolute;z-index:-1;inset:0;background:radial-gradient(ellipse at 74% 45%,var(--glow),transparent 68%);pointer-events:none}
 .chapter::after {content:"";position:absolute;z-index:-1;inset:5% 5% 5% 41%;border:1px solid var(--accent);opacity:.4;border-radius:50%;transform:rotate(-20deg);pointer-events:none}
 .chapter h3 {font-size:clamp(2.5rem,5.4vw,5.2rem);margin-bottom:1rem;color:var(--accent)}
 .chapter-copy p {color:#faecdf}
 .chapter-copy .btn {color:var(--paper)}
 .contact {color:var(--ink);padding-block:clamp(3.15rem,7vw,6rem);background:#ece0d1}
 .contact-grid {display:grid;grid-template-columns:1.1fr 1fr;align-items:end;gap:1.6rem 3rem}
 .contact .eyebrow {margin-bottom:.75rem;color:var(--muted)}
 .contact-copy p+p {margin-top:.5rem}
 footer {padding:1.5rem 0;color:#e7d8c8;font-size:.78rem}
 footer p {max-width:none}
 .mobile-cta {display:none}
 @media (prefers-reduced-motion:no-preference) {
  html {scroll-behavior:smooth}
  .btn span,.chapter-nav a::after {transition:transform .35s var(--ease)}
  .btn:hover span,.btn:focus-visible span {transform:translate(2px,-2px)}
  .title-line>span {animation:unfold .92s var(--ease) both}
  .title-line+.title-line>span {animation-delay:.13s}
  .hero .photo {animation:arrive 1.05s .13s var(--ease) both}
  .fan span {animation:open-fan 1.35s calc(var(--i)*.045s) var(--ease) both}
  .chapter[data-enter] .photo {animation:slide-print .62s var(--ease) both}
  .chapter[data-enter] .chapter-copy {animation:arrive .55s var(--ease) both}
  .chapter[data-enter]::after {animation:trace-light .85s var(--ease) both}
  .chapter[data-enter="back"] {--shift:-1.55rem}
  @supports (animation-timeline:view()) and (animation-range:entry 0% cover 35%) {
   .gallery-head::after {content:"";flex:0 0 100%;height:1px;background:#925236;transform-origin:left;animation:draw-line linear both;animation-timeline:view();animation-range:entry 0% cover 35%}
  }
 }
 @keyframes unfold {from {transform:translateY(108%)} to {transform:translateY(0)}}
 @keyframes arrive {from {opacity:0;transform:translateY(1.2rem)} to {opacity:1;transform:translateY(0)}}
 @keyframes open-fan {from {opacity:.15;transform:rotate(-21deg) scale(.75)} to {opacity:1;transform:rotate(0) scale(1)}}
 @keyframes slide-print {from {opacity:0;transform:translateX(var(--shift,1.55rem))} to {opacity:1;transform:translateX(0)}}
 @keyframes trace-light {from {opacity:.04;transform:rotate(0deg) scale(.82)} to {opacity:.4;transform:rotate(-20deg) scale(1)}}
 @keyframes draw-line {from {transform:scaleX(0)} to {transform:scaleX(1)}}
 @media (max-width:850px) {
  .wrap {width:calc(100% - 36px)}
  .hero,.chapter,.contact-grid {grid-template-columns:1fr}
  .hero .photo {justify-self:center}
  .fan {color:#e8bd8780}
  .fan span {
   inset:clamp(3.5rem,14vw,7rem) auto auto 57%;
   width:calc(104vw + var(--i)*2.7vw);
   height:calc(38vw + var(--i)*2.1vw);
   rotate:calc(-31deg + var(--i)*6deg);
  }
  .photo iframe {height:clamp(520px,161vw,660px)}
 }
 @media (max-width:470px) {
  html {scroll-padding-bottom:5rem}
  footer {padding-bottom:calc(6rem + env(safe-area-inset-bottom))}
  .mobile-cta {position:fixed;z-index:4;inset:auto 0 0;display:flex;justify-content:center;background:var(--ink);padding:.5rem 1rem calc(.5rem + env(safe-area-inset-bottom));border-top:1px solid #eacfa540}
  .mobile-cta .btn {width:100%}
  .nav {align-items:start;flex-direction:column}
  .nav nav {width:100%;justify-content:space-between;gap:.5rem}
  .hero h1 {font-size:clamp(2.85rem,12.6vw,4.5rem)}
  .hero .actions {gap:.55rem}
  .hero .btn {padding-inline:.72rem}
  .gallery-head {margin-bottom:.9rem}
 }

/* Golden thread: one motion language, native scroll, touch and keyboard. */
:root{--gold-bright:#ffe1ac;--rose:#bd7d6a;--thread:#be8a52}
.hero-stage{overflow:clip}
.hero-light{background:radial-gradient(ellipse at 85% 25%,#62402c 0%,#302119 33%,#1e1915 72%)}
.hero{min-height:min(820px,90svh);gap:clamp(2rem,6vw,7rem)}
.hero-copy .eyebrow{display:flex;align-items:center;gap:.8rem}
.hero-copy .eyebrow::before{content:"";width:35px;height:1px;background:var(--gold)}
.hero h1{font-size:clamp(3.4rem,8.2vw,8.4rem);line-height:.99;letter-spacing:-.068em}
.hero h1 em{font-style:italic;color:var(--gold-bright)}
.hero .intro{max-width:40ch;line-height:1.7}
.hero .photo{position:relative;z-index:1}
.hero .photo-frame{padding:8px;background:#231912;border:1px solid #e8bd8780;border-radius:6px;overflow:hidden;box-shadow:0 25px 80px #08050380}
.hero .photo::before{content:"";position:absolute;inset:-16px 17px 35px -16px;border:1px solid #e8bd8760;border-radius:6px;pointer-events:none;z-index:-1}
.hero .photo iframe{background:#fff}
.hero .photo figcaption{color:#e8d5bf}
.hero-mark{font:500 clamp(6rem,18vw,19rem)/.8 var(--serif);position:absolute;inset:auto auto -2rem 2%;color:#e9be8712;pointer-events:none;user-select:none;z-index:-1}
.hero-ribbon{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:.9}
.hero-ribbon path{fill:none;stroke:#e8bd87;stroke-width:.55;vector-effect:non-scaling-stroke;stroke-linecap:round}
.hero-ribbon .thread-glow{stroke:#e8bd8740;stroke-width:18}
.hero-ribbon .thread-secondary{stroke:#e8bd8740}
.scroll-cue{display:inline-flex;gap:.8rem;align-items:center;margin-top:2.1rem;text-decoration:none;font-size:.7rem;letter-spacing:.15em;text-transform:uppercase;color:#e9cda8}
.scroll-cue .cue-icon{width:26px;height:42px;border:1px solid #e8bd8770;border-radius:20px;display:grid;place-items:center}
.scroll-cue .cue-icon::after{content:"";width:1px;height:13px;background:var(--gold-bright);transform-origin:top}
.read-progress{position:fixed;top:0;left:0;right:0;height:3px;background:transparent;z-index:9;pointer-events:none}
.read-progress i{display:block;height:100%;transform:scaleX(0);transform-origin:left;background:linear-gradient(90deg,#b9794f,#ffe1ac)}
.ritual{position:relative;isolation:isolate;overflow:hidden;background:#f8f2e9;color:#31231c;padding:clamp(3.8rem,9vw,8rem) 0;border-bottom:1px solid #b88a5940}
.ritual .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.7fr);align-items:end;gap:2rem}
.ritual h2{font-size:clamp(2.5rem,7vw,6.8rem);line-height:1.04;letter-spacing:-.06em}
.ritual h2 em{color:#925236;font-weight:500}
.ritual .eyebrow{color:#925236;margin-bottom:1.1rem}
.ritual-copy{border-left:1px solid #b88a5970;padding-left:1.4rem;color:#655449;line-height:1.8}
.ritual svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
.ritual svg path{fill:none;stroke:#b47d4f55;stroke-width:1.1;vector-effect:non-scaling-stroke}
.gallery{background:linear-gradient(180deg,#f8f2e9,#eaddce);padding-top:clamp(3.5rem,7vw,6.5rem)}
.gallery-head h2{font-size:clamp(3rem,8vw,7rem);line-height:.98}
.gallery-head .eyebrow{color:#925236;margin-bottom:.65rem}
.chapter-nav{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0;border-top:1px solid #b39a8270}
.chapter-nav a{min-width:0;justify-content:center;gap:.5rem;padding:.95rem .4rem;font-size:clamp(.75rem,1.5vw,.98rem)}
.chapter-nav a small{font-size:.65rem;color:#805e47;letter-spacing:.07em}
.chapter-nav a[aria-selected=true]{background:#92523610}
.chapter{margin-top:0;border-radius:0 0 5px 5px;min-height:700px;padding:clamp(1.2rem,5vw,4.6rem)}
.chapter-copy{position:relative;min-width:0;z-index:2}
.chapter h3{font-size:clamp(2.5rem,6vw,6rem);overflow-wrap:anywhere}
.chapter-index{display:flex;gap:.7rem;align-items:center;margin-bottom:1.15rem;font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--accent)}
.chapter-index::before{content:"";width:35px;height:1px;background:currentColor}
.chapter::after{inset:7% -14% 4% 33%;border-radius:49%;opacity:.5;transform:rotate(-20deg)}
.chapter .photo-frame{overflow:hidden;padding:6px;border-radius:4px;background:#fff}
.chapter .photo iframe{background:#fff}
.chapter-controls{display:none;align-items:center;justify-content:space-between;padding:.8rem .2rem;gap:1rem;border-bottom:1px solid #b39a8270;color:#654d3b}
.chapter-controls[data-ready]{display:flex}
.chapter-controls button{appearance:none;font:inherit;min-width:44px;min-height:44px;border:1px solid #8d6c5170;background:transparent;color:#41281f;border-radius:50%;cursor:pointer}
.chapter-controls button:active{background:#41281f;color:#fff}
.chapter-controls button[disabled]{opacity:.35;cursor:default}
.chapter-count{font-size:.77rem;letter-spacing:.14em}
.chapter-progress{flex:1;height:1px;background:#a7826040;max-width:150px;overflow:hidden}
.chapter-progress i{display:block;height:100%;width:100%;transform:scaleX(.33333);transform-origin:left;background:#925236}
.contact{position:relative;isolation:isolate;overflow:hidden;background:#2e2019;color:#f8f2e9;padding-block:clamp(4rem,9vw,8rem)}
.contact .eyebrow{color:#e8bd87}
.contact h2 em{color:var(--gold-bright)}
.contact .contact-copy{color:#e6d6c5}
.contact::after{content:"";position:absolute;pointer-events:none;z-index:-1;inset:-30% -20% -35% 35%;border:1px solid #e8bd8750;border-radius:50%;transform:rotate(-24deg);box-shadow:0 0 0 28px #e8bd8709,0 0 0 62px #e8bd8709}
.motion-pause{position:absolute;right:1rem;top:1rem;background:#1e1915;color:#f8f2e9;border:1px solid #e8bd8755;padding:.55rem .75rem;font:600 .72rem/1.3 "DM Sans",system-ui;z-index:2;cursor:pointer;min-height:44px}
.motion-pause[hidden]{display:none}
@media(prefers-reduced-motion:no-preference){
 .hero .photo{animation:cover-open 1.05s .08s var(--ease) both}
 .hero .photo::before{animation:frame-arrive 1.2s .12s var(--ease) both}
 .hero-copy .eyebrow,.hero .intro,.hero .actions,.scroll-cue{animation:arrive .75s var(--ease) both}
 .hero .intro{animation-delay:.12s}.hero .actions{animation-delay:.18s}.scroll-cue{animation-delay:.28s}
 .hero-ribbon .thread-main{stroke-dasharray:1;stroke-dashoffset:1;animation:thread-draw 1.65s .05s var(--ease) both}
 .hero-ribbon .thread-secondary{animation:arrive 1.2s .12s var(--ease) both}
 .fan span{animation-duration:1.65s}
 .scroll-cue .cue-icon::after{animation:cue-pulse 1.45s .25s var(--ease) 3}
 .chapter[data-enter] .photo{animation:cover-open .68s var(--ease) both}
 .chapter[data-enter] .chapter-copy{animation:chapter-in .55s var(--ease) both}
 .chapter-progress i{transition:transform .55s var(--ease)}
 .btn{position:relative;overflow:hidden;transition:background .22s,transform .22s var(--ease)}
 .btn.primary::after{content:"";position:absolute;inset:-50% auto -50% -50%;width:20%;background:#fff5;transform:skewX(-25deg);pointer-events:none}
 .btn.primary:hover::after,.btn.primary:focus-visible::after{animation:sheen .7s var(--ease)}
 .btn:active{transform:scale(.97)}
 .motion-on [data-reveal]:not([data-seen]){opacity:.22;transform:translateY(22px)}
 .motion-on [data-reveal]{transition:opacity .75s var(--ease),transform .75s var(--ease)}
 .motion-on [data-reveal][data-seen]{opacity:1;transform:none}
}
@keyframes cover-open{from{clip-path:inset(0 0 92% 0);transform:translateY(12px);opacity:.65}to{clip-path:inset(0);transform:none;opacity:1}}
@keyframes frame-arrive{from{opacity:0;transform:translate(12px,12px)}to{opacity:1;transform:none}}
@keyframes thread-draw{to{stroke-dashoffset:0}}
@keyframes cue-pulse{0%,100%{transform:translateY(-4px) scaleY(.5);opacity:.5}50%{transform:translateY(5px) scaleY(1);opacity:1}}
@keyframes chapter-in{from{opacity:.25;transform:translateX(var(--shift,1.55rem))}to{opacity:1;transform:none}}
@keyframes sheen{to{left:130%}}
@media(max-width:850px){
 .hero{min-height:0;gap:2.6rem;padding-top:3.3rem;padding-bottom:2.7rem}
 .hero h1{font-size:clamp(3.1rem,11.6vw,6.2rem)}
 .hero .photo{max-width:420px;width:calc(100% - 8px);justify-self:center}
 .hero .photo::before{inset:-10px 12px 28px -8px}
 .hero-ribbon{width:165%;left:-40%;opacity:.85}
 .hero-mark{font-size:44vw;bottom:0}
 .ritual .wrap{grid-template-columns:1fr;gap:1.25rem}
 .ritual-copy{max-width:42ch}
 .chapter{min-height:0;gap:1.5rem;padding:1.35rem}
 .chapter .photo{width:min(100%,420px)}
 .motion-pause{right:.65rem;top:.4rem}
 .hero-copy .eyebrow{padding-right:0;margin-top:.3rem}
 .chapter-nav a{flex-direction:column;gap:.12rem;text-align:center;line-height:1.25}
 .chapter h3{font-size:clamp(2.65rem,9vw,4.6rem)}
 .contact h2{font-size:clamp(3.2rem,10vw,5rem)}
 .mobile-cta{display:flex;position:fixed;inset:auto 0 0;justify-content:center;background:#1e1915;z-index:4;padding:.5rem 1rem calc(.5rem + env(safe-area-inset-bottom));border-top:1px solid #e8bd8755}
 .mobile-cta .btn{width:100%}
 footer{padding-bottom:calc(6rem + env(safe-area-inset-bottom))}
 html{scroll-padding-bottom:5rem}
}
html.motion-paused *,html.motion-paused *::before,html.motion-paused *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
html.motion-paused [data-reveal]{opacity:1!important;transform:none!important}
html.motion-paused .thread-main{stroke-dashoffset:0!important}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.read-progress,.motion-pause{display:none!important}}


/* Scroll choreography: continuous, reversible, no scroll trapping. */
.hero-light{--hero-scroll:0;--hero-shift:0px;--hero-zoom:1;--hero-rise:0px}
.ritual{--scene:0;--orbit:0deg;--bloom:.7;--word-shift:18px;--veil:.85;--thread-dash:1}
.gallery{--gallery-shift:0px;--gallery-progress:0}
.contact{--contact-orbit:0deg}
.ritual .ritual-sticky{position:relative;min-height:inherit;display:grid;align-items:center}
.ritual .ritual-sticky>.wrap{position:relative;z-index:2}
.ritual-orbit{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;overflow:hidden;z-index:0}
.ritual-orbit svg{position:relative;inset:auto;width:min(100vw,780px);height:auto;overflow:visible;opacity:.55}
.ritual-orbit .orbit-line{fill:none;stroke:#b07a4d;stroke-width:.65;vector-effect:non-scaling-stroke}
.ritual-orbit .orbit-gold{fill:none;stroke:#ac7140;stroke-width:1.5;stroke-linecap:round;vector-effect:non-scaling-stroke}
.ritual-orbit .orbit-core{fill:#d7b892;opacity:.23}
.ritual-kicker{font-size:.7rem;letter-spacing:.18em;text-transform:uppercase;color:#925236;margin-top:1.4rem;display:flex;align-items:center;gap:.7rem}
.ritual-kicker i{display:block;width:48px;height:1px;background:#b98f6e;position:relative}
.ritual-kicker i::after{content:"";position:absolute;inset:0;background:#925236;transform-origin:left;transform:scaleX(1)}
.scene-divider{height:4px;background:#bc8a5950;overflow:hidden}
.scene-divider i{display:block;height:100%;background:linear-gradient(90deg,#925236,#e9bf83);transform-origin:left}
@media(prefers-reduced-motion:no-preference){
 html.scroll-cinema:not(.motion-paused) .hero-light .hero-ribbon{transform:translate3d(0,var(--hero-shift),0) scale(var(--hero-zoom));transform-origin:65% 30%}
 html.scroll-cinema:not(.motion-paused) .hero-light .hero-copy{transform:translate3d(0,var(--hero-rise),0)}
 html.scroll-cinema:not(.motion-paused) .hero-light .photo-frame{transform:scale(var(--hero-zoom));transform-origin:center;overflow:hidden}
 html.scroll-cinema:not(.motion-paused) .ritual{padding:0;overflow:clip;min-height:145svh}
 html.scroll-cinema:not(.motion-paused) .ritual .ritual-sticky{position:sticky;top:0;min-height:0;height:100svh;padding-block:2.5rem 4.8rem}
 html.scroll-cinema:not(.motion-paused) .ritual-orbit svg{transform:rotate(var(--orbit)) scale(var(--bloom))}
 html.scroll-cinema:not(.motion-paused) .ritual-orbit .orbit-gold{stroke-dasharray:1;stroke-dashoffset:var(--thread-dash)}
 html.scroll-cinema:not(.motion-paused) .ritual h2{transform:translate3d(0,var(--word-shift),0);opacity:var(--veil)}
 html.scroll-cinema:not(.motion-paused) .ritual-kicker i::after{transform:scaleX(var(--scene))}
 html.scroll-cinema:not(.motion-paused) .gallery-head>div{transform:translate3d(0,var(--gallery-shift),0)}
 html.scroll-cinema:not(.motion-paused) .scene-divider i{transform:scaleX(var(--gallery-progress))}
 html.scroll-cinema:not(.motion-paused) .contact::after{transform:rotate(var(--contact-orbit)) scale(1.08)}
 @media(max-width:850px){
  html.scroll-cinema:not(.motion-paused) .ritual{min-height:132svh}
  html.scroll-cinema:not(.motion-paused) .ritual .ritual-sticky{height:92svh;padding:2rem 0 5rem}
  .ritual-orbit svg{width:124vw;max-width:none}
  .ritual .ritual-sticky>.wrap{align-content:center;gap:1.7rem}
 }
 @media(max-height:520px){html.scroll-cinema:not(.motion-paused) .ritual{min-height:0;padding-block:3rem}html.scroll-cinema:not(.motion-paused) .ritual .ritual-sticky{position:relative;height:auto;padding:0}}
}
@media(prefers-reduced-motion:reduce){.ritual-orbit{opacity:.35}}


/* Silk Scroll — editorial chapter navigation; native scrolling remains in control. */
.silk-nav{position:fixed;top:max(10px,env(safe-area-inset-top));left:50%;z-index:8;width:min(510px,calc(100% - 28px));transform:translate(-50%,-140%);opacity:0;visibility:hidden;pointer-events:none;border:1px solid #e5bd8460;border-radius:99px;background:#231a15;color:#f8f2e9;box-shadow:0 8px 25px #1e19154d;display:flex;align-items:center;padding:5px 8px;gap:3px}
.silk-nav[data-visible]{transform:translate(-50%,0);opacity:1;visibility:visible;pointer-events:auto}
.silk-nav a{flex:1;display:flex;justify-content:center;align-items:center;gap:5px;padding:8px 4px;min-height:44px;font-size:clamp(.68rem,1.6vw,.79rem);line-height:1.15;font-weight:600;text-decoration:none;text-align:center;border-radius:99px;white-space:nowrap}
.silk-nav a span{font:italic 500 .8rem var(--serif);color:#e8bd87}
.silk-nav a[aria-current="location"]{background:#e8bd87;color:#231a15}
.silk-nav a[aria-current="location"] span{color:#6d472f}
.silk-nav a:focus-visible{outline-offset:1px}
.silk-art{position:absolute;inset:0;display:grid;place-items:center;pointer-events:none;z-index:0;overflow:hidden;opacity:.8}
.silk-art svg{position:relative;inset:auto;width:min(1100px,125vw);height:auto;overflow:visible}
.silk-art .silk-fabric{fill:url(#silk-satin);opacity:.7}
.silk-art .silk-fold{fill:none;stroke:#ae784e;stroke-width:.7;vector-effect:non-scaling-stroke;opacity:.5}
.silk-art .silk-highlight{fill:none;stroke:#f6e1bd;stroke-width:1.7;stroke-linecap:round;vector-effect:non-scaling-stroke}
.ritual-orbit{opacity:.25}
.ritual .ritual-sticky>.wrap{z-index:2}
.silk-title-line{display:block;overflow:hidden;padding-bottom:.09em}
.silk-title-line>span{display:block}
.silk-section-number{position:absolute;bottom:8%;right:6%;font:italic 500 clamp(6rem,23vw,17rem)/.8 var(--serif);color:#9b6d411b;pointer-events:none;user-select:none}
.silk-chapter-end{position:absolute;top:0;left:0;right:0;height:4px;overflow:hidden;pointer-events:none}
.silk-chapter-end i{display:block;height:100%;background:linear-gradient(90deg,#be8a52,#f4d2a0);transform-origin:left}
html.scroll-cinema .hero-light{--silk-hero:0;--silk-hero-y:0px;--silk-hero-zoom:1}
html.scroll-cinema .ritual{--silk-x:0px;--silk-y:0px;--silk-scale:1;--silk-turn:0deg;--silk-draw:0;--silk-type:0px;--silk-type2:0px;--silk-opacity:1}
html.scroll-cinema .gallery{--silk-gallery:1;--silk-gallery-y:0px}
@media(prefers-reduced-motion:no-preference){
 .silk-nav{transition:transform .42s var(--ease),opacity .3s,visibility .42s}
 .silk-nav a{transition:background .32s var(--ease),color .32s}
 html.scroll-cinema:not(.motion-paused) .hero-light .hero-copy{transform:translate3d(0,var(--silk-hero-y),0)}
 html.scroll-cinema:not(.motion-paused) .hero-light .photo-frame{transform:scale(var(--silk-hero-zoom));transform-origin:center}
 html.scroll-cinema:not(.motion-paused) .silk-art svg{transform:translate3d(var(--silk-x),var(--silk-y),0) rotate(var(--silk-turn)) scale(var(--silk-scale))}
 html.scroll-cinema:not(.motion-paused) .silk-art .silk-highlight{stroke-dasharray:1;stroke-dashoffset:var(--silk-draw)}
 html.scroll-cinema:not(.motion-paused) .ritual .silk-title-line:first-child>span{transform:translate3d(0,var(--silk-type),0);opacity:var(--silk-opacity)}
 html.scroll-cinema:not(.motion-paused) .ritual .silk-title-line:nth-child(2)>span{transform:translate3d(0,var(--silk-type2),0);opacity:var(--silk-opacity)}
 html.scroll-cinema:not(.motion-paused) .gallery .chapter:not([hidden]) .photo-frame{transform:translate3d(0,var(--silk-gallery-y),0);opacity:var(--silk-gallery)}
 html.scroll-cinema:not(.motion-paused) .silk-chapter-end i{transform:scaleX(var(--gallery-progress))}
}
@media(max-width:850px){
 .silk-nav{width:calc(100% - 20px);top:max(8px,env(safe-area-inset-top))}
 .silk-nav a{min-height:44px;padding:6px 2px;gap:4px}
 .silk-nav a span{font-size:.7rem}
 .silk-art svg{width:172vw;max-width:none}
 .ritual .ritual-sticky>.wrap{padding-top:3rem}
 .silk-section-number{bottom:13%;right:5%}
 html{scroll-padding-top:76px}
}
@media(max-width:350px){.silk-nav a span{display:none}}
@media(max-height:520px){.silk-nav{display:none}.ritual .ritual-sticky>.wrap{padding-top:0}}



.work-selection {display:grid;gap:.45rem;margin-top:1.1rem}
.work-selection a,.work-selection button {position:relative;display:flex;gap:.75rem;align-items:center;min-height:44px;padding:.45rem .75rem;border:1px solid #ebbf8855;background:#17100e45;color:inherit;text-align:left;text-decoration:none;font:inherit;font-size:.84rem}
.work-selection a::before,.work-selection button::before {content:"";position:absolute;inset:0 auto 0 0;width:2px;background:var(--accent,#e8bd87);transform:scaleY(.15);opacity:.25}
.work-selection a[aria-current="true"],.work-selection button[aria-current="true"] {background:#efba831a;border-color:#efba8385}
.work-selection a[aria-current="true"]::before,.work-selection button[aria-current="true"]::before {transform:scaleY(1);opacity:1}
.work-selection small {font-variant-numeric:tabular-nums;color:var(--accent,#e8bd87)}
.work-light {position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:4}
.work-light::before {content:"";position:absolute;inset:-25% auto -25% -55%;width:45%;background:linear-gradient(90deg,transparent,#ffd89c8c 44%,#ffebc63b 56%,transparent);transform:translateX(0) skewX(-15deg);opacity:0}
@media (prefers-reduced-motion:no-preference) {
 html:not(.motion-paused) .work-selection :is(a,button)::before {transition:transform .38s cubic-bezier(.22,1,.36,1),opacity .3s ease}
 html:not(.motion-paused) .work-light[data-sweep]::before {animation:work-light-sweep .78s cubic-bezier(.22,1,.36,1) both}
}
@keyframes work-light-sweep {
 0% {transform:translateX(0) skewX(-15deg);opacity:0}
 26% {opacity:.95}
 100% {transform:translateX(370%) skewX(-15deg);opacity:0}
}

#sobrancelhas {--accent:#efc38c;--glow:#794b3b}
#laser {--accent:#e4c7ab;--glow:#55424b}
.chapter-copy .collection-link {display:inline-flex;align-items:center;gap:.5rem;min-height:44px;margin-top:.7rem;color:var(--accent)}
@media(max-width:850px) {
 .chapter-nav {display:flex;flex-wrap:wrap}
 .chapter-nav a {flex:1 0 33.333%;min-height:52px}
}
 /* Portfolio carousel: native vertical scrolling, horizontal gestures and timed chapters. */
.portfolio-carousel{min-width:0}
.chapter-viewport{overflow:hidden;position:relative;touch-action:pan-y pinch-zoom}
.chapter-viewport .chapter{border-radius:0 0 5px 5px}
.chapter-controls[data-ready]{border-bottom:0;padding:.7rem .25rem;gap:.65rem}
.chapter-controls button[data-autoplay]{font-size:1rem;font-weight:700}
.chapter-progress{height:3px;max-width:none}
.chapter-progress i{transform:scaleX(0);transition:none!important}
.chapter-progress i[data-running]{animation:portfolio-countdown var(--duration,8000ms) linear forwards}
.chapter-nav a[aria-selected=true]{background:#92523610}
@keyframes portfolio-countdown{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes portfolio-slide{from{opacity:.45;transform:translate3d(var(--portfolio-direction,6%),0,0)}to{opacity:1;transform:translate3d(0,0,0)}}
@media(prefers-reduced-motion:no-preference){
 .chapter[data-enter]{animation:portfolio-slide .6s var(--ease) both}
 .chapter[data-enter=back]{--portfolio-direction:-6%}
 .chapter[data-enter] .photo,.chapter[data-enter] .chapter-copy{animation:none}
}
@media(max-width:850px){
 .chapter-controls[data-ready]{gap:.45rem}
 .chapter-controls button{min-width:44px;min-height:44px}
 .chapter-count{white-space:nowrap;font-size:.7rem}
 .chapter-viewport .chapter{padding:1.25rem}
 .chapter-viewport .chapter-copy{min-height:218px;display:flex;flex-direction:column;justify-content:flex-start}
 .chapter-viewport .chapter-copy .actions{margin-top:auto;padding-top:.9rem}
}
@media(prefers-reduced-motion:reduce){.chapter-progress i{animation:none!important}}


/* Direct manipulation: both the outgoing and incoming card follow the pointer. */
.portfolio-gesture-hint{display:flex;justify-content:space-between;gap:10px;max-width:none;padding:0 .25rem .65rem;font-size:.75rem;color:#654d3b}
.portfolio-gesture-hint[hidden]{display:none}
.portfolio-gesture-hint span{font-size:1rem;line-height:1}
.chapter-viewport{touch-action:pan-y pinch-zoom;cursor:grab}
.chapter-viewport a,.chapter-viewport button{cursor:pointer}
.chapter-viewport[data-dragging]{cursor:grabbing;user-select:none;-webkit-user-select:none}
.chapter-viewport[data-dragging] .chapter{animation:none!important;transition:none;transform:translate3d(var(--drag-x,0px),0,0)}
.chapter-viewport[data-dragging] .chapter[data-drag-neighbor][hidden]{display:grid;position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;overflow:hidden}
.chapter-viewport[data-settling] .chapter{transition:transform .24s cubic-bezier(.2,.75,.25,1)!important}
.chapter-viewport[data-dragging] .chapter .photo,.chapter-viewport[data-dragging] .chapter .chapter-copy{animation:none!important}
.chapter-viewport[data-dragging] .chapter[data-drag-neighbor] .photo-frame{transform:none;opacity:1}
.chapter-viewport .photo-frame{position:relative}
.portfolio-swipe-shield{position:absolute;inset:0;z-index:3;touch-action:pan-y pinch-zoom;cursor:grab;background:transparent}
.portfolio-swipe-shield[hidden]{display:none}
.chapter-viewport[data-dragging] .portfolio-swipe-shield{cursor:grabbing}
.portfolio-embed-toggle{display:inline-flex;align-items:center;min-height:44px;margin-top:4px;padding:4px 0;border:0;background:transparent;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;text-align:left}
.portfolio-embed-toggle:focus-visible{outline-offset:2px}
@media(max-width:850px){.portfolio-gesture-hint{font-size:.72rem}.portfolio-embed-toggle{min-height:44px}.chapter-viewport .chapter{gap:1.1rem}}
@media(prefers-reduced-motion:reduce){.chapter-viewport[data-settling] .chapter{transition:none!important}}

</style>
</head>
<body data-motion-version="silk-portfolio-v6">
<div class="read-progress" aria-hidden="true"><i></i></div><nav class="silk-nav" aria-label="Navegação por seções" inert><a href="#main"><span>00</span>Início</a><a href="#ritual"><span>01</span>Ritual</a><a href="#servicos"><span>02</span>Portfólio</a><a href="#espaco"><span>03</span>Contato</a></nav>
<a class="skip" href="#main">Pular para o conteúdo</a>

<div class="hero-stage dark">
 <header class="wrap nav">
  <a class="brand" href="#main">Brenna Vilas Bôas<small>Espaço de beleza</small></a>
  <nav aria-label="Navegação principal"><a href="#servicos">Portfólio</a><a href="#espaco">O espaço</a>${link(whatsapp,"WhatsApp","btn")}</nav>
 </header>
 <main id="main">
  <div class="hero-light">
   ${fan}
   <svg class="hero-ribbon" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path class="thread-glow" d="M-70 700 C220 820 380 50 640 200 S870 810 1280 70"/><path class="thread-secondary" d="M-80 640 C220 790 370 10 660 170 S900 790 1280 10"/><path class="thread-main" pathLength="1" d="M-70 700 C220 820 380 50 640 200 S870 810 1280 70"/></svg><span class="hero-mark" aria-hidden="true">B.</span><button class="motion-pause" type="button" hidden aria-pressed="false">Pausar movimento</button>
  <section class="wrap hero" aria-labelledby="hero-title">
   <div class="hero-copy">
    <p class="eyebrow">Beleza &amp; autocuidado · Planaltina, DF</p>
    <h1 id="hero-title"><span class="title-line"><span>Sua beleza,</span></span> <span class="title-line"><span>seu <em>momento.</em></span></span></h1>
    <p class="intro">Cílios, sobrancelhas, unhas, cuidados faciais e depilação a laser em Planaltina.</p>
    <div class="actions">${link(whatsapp,"Consultar pelo WhatsApp","btn primary")}<a class="btn" href="#servicos">Explorar portfólio</a></div>
    <a class="scroll-cue" href="#ritual"><span class="cue-icon" aria-hidden="true"></span>Descubra seu ritual</a>
   </div>
   ${photo(chapters[0].work[0],"eager")}
  </section>
  </div>
  <section id="ritual" class="ritual" aria-labelledby="ritual-title"><svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path pathLength="1" class="ritual-thread" d="M-50 330 C230 30 340 470 620 230 S930 50 1240 320"/></svg><div class="ritual-sticky"><div class="silk-art" aria-hidden="true"><svg viewBox="0 0 920 700"><defs><linearGradient id="silk-satin" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#ba8759" stop-opacity=".05"/><stop offset=".28" stop-color="#cfab84" stop-opacity=".8"/><stop offset=".47" stop-color="#f6e1c3" stop-opacity=".95"/><stop offset=".61" stop-color="#a66c43" stop-opacity=".7"/><stop offset=".77" stop-color="#e6c59d" stop-opacity=".9"/><stop offset="1" stop-color="#c1926f" stop-opacity=".05"/></linearGradient></defs><path class="silk-fabric" d="M-80 550 C140 590 170 80 410 136 S655 645 1000 100 L1000 310 C722 762 530 261 386 260 S142 770 -80 670 Z"/>${Array.from({length:12},(_,n)=>`<path class="silk-fold" d="M-80 ${550+n*10} C140 ${590+n*15} 170 ${80+n*8} 410 ${136+n*10} S655 ${645+n*8} 1000 ${100+n*17}"/>`).join("")}<path class="silk-highlight" pathLength="1" d="M-80 606 C140 674 170 126 410 192 S655 690 1000 191"/></svg></div><div class="silk-section-number" aria-hidden="true">01.</div><div class="ritual-orbit" aria-hidden="true"><svg viewBox="0 0 640 640"><circle class="orbit-core" cx="320" cy="320" r="136"/><ellipse class="orbit-line" cx="320" cy="320" rx="268" ry="156" transform="rotate(-36 320 320)"/><ellipse class="orbit-line" cx="320" cy="320" rx="270" ry="186" transform="rotate(32 320 320)"/><ellipse class="orbit-line" cx="320" cy="320" rx="234" ry="270"/><path class="orbit-gold" pathLength="1" d="M320 50 C540 50 630 340 470 510 S100 600 73 350 S200 50 320 50"/></svg></div><div class="wrap"><div><p class="eyebrow">Um tempo para você · 01</p><h2 id="ritual-title"><span class="silk-title-line"><span>A beleza mora</span></span><span class="silk-title-line"><span>nos <em>detalhes.</em></span></span></h2></div><div class="ritual-copy">Do olhar às unhas, da pele ao autocuidado. Conheça os trabalhos divulgados pelo espaço e encontre o cuidado que combina com você.<span class="ritual-kicker"><i aria-hidden="true"></i>O cuidado continua</span></div></div></div></section>
  <section id="servicos" class="gallery" aria-labelledby="gallery-title">
   <div class="wrap">
    <div class="gallery-head" data-reveal><div><p class="eyebrow">02 · Portfólio</p><h2 id="gallery-title">De perto.</h2></div><p>Explore publicações do Espaço Brenna Vilas Bôas sobre seus cuidados e trabalhos.</p></div>
    <div class="scene-divider" aria-hidden="true"><i></i></div><div class="portfolio-carousel" data-carousel><div class="chapter-nav" data-chapter-nav>
     ${chapters.map(({key,label},index) => `<a id="tab-${key}" href="#${key}"><small aria-hidden="true">0${index+1}</small>${label}</a>`).join("")}
    </div>
    <div class="chapter-controls"><button type="button" data-prev aria-label="Serviço anterior">←</button><span class="chapter-count" aria-live="off">01 / ${String(chapters.length).padStart(2,"0")}</span><span class="chapter-progress" aria-hidden="true"><i></i></span><button type="button" data-autoplay aria-label="Pausar carrossel automático" title="Pausar carrossel automático">Ⅱ</button><button type="button" data-next aria-label="Próximo serviço">→</button></div>
    <p class="portfolio-gesture-hint" hidden>Deslize para os lados ou arraste para explorar <span aria-hidden="true">↔</span></p><div class="chapter-viewport">${chapters.map(({key,label,work,text},index) => `<div id="${key}" class="chapter">
     <div class="chapter-copy"><p class="chapter-index">Ritual ${String(index+1).padStart(2,"0")} / ${String(chapters.length).padStart(2,"0")}</p><h3>${label}</h3><p>${text}</p>${workSelection(work)}${key==="sobrancelhas" ? link(browHighlight,"Ver destaque de sobrancelhas","collection-link") : ""}<div class="actions">${link(whatsapp,"Consultar serviço","btn")}</div></div>
     ${photo(work[0])}
    </div>`).join("")}</div></div>
   </div>
  </section>
  <section id="espaco" class="contact" aria-labelledby="contact-title"><div class="silk-chapter-end" aria-hidden="true"><i></i></div>
   <div class="wrap contact-grid">
    <div data-reveal><p class="eyebrow">03 · Estância 5 · Planaltina-DF</p><h2 id="contact-title">Seu próximo<br><em>momento.</em></h2></div>
    <div class="contact-copy" data-reveal>
     <p>Consulte horários, procedimentos e o endereço pelo WhatsApp do espaço.</p>
     <p><a href="tel:+5561996242166">(61) 99624-2166</a></p>
     <div class="actions">${link(whatsapp,"Conversar no WhatsApp","btn primary")}${link(instagram,"Instagram","btn")}</div>
    </div>
   </div>
  </section>
 </main>
 <footer class="dark"><div class="wrap"><p><strong>Espaço Brenna Vilas Bôas</strong> · Planaltina, DF.</p></div></footer>
 <div class="mobile-cta">${link(whatsapp,"Consultar pelo WhatsApp","btn primary")}</div>
</div>
<script>

 (() => {
  const carousel=document.querySelector("[data-carousel]"),nav=carousel.querySelector("[data-chapter-nav]"),tabs=[...nav.querySelectorAll("a")],panels=tabs.map(tab=>document.getElementById(tab.hash.slice(1))),viewport=carousel.querySelector(".chapter-viewport"),controls=carousel.querySelector(".chapter-controls");
  const prev=controls.querySelector("[data-prev]"),next=controls.querySelector("[data-next]"),toggle=controls.querySelector("[data-autoplay]"),count=controls.querySelector(".chapter-count"),progress=controls.querySelector(".chapter-progress i");
  const root=document.documentElement,media=matchMedia("(prefers-reduced-motion: reduce)"),duration=8000;
  let selected=-1,timer=0,visible=false,hover=false,manualPause=media.matches,gesture=null,settling=0,suppressClickUntil=0;
  controls.dataset.ready="";carousel.querySelector(".portfolio-gesture-hint").hidden=false;carousel.setAttribute("role","region");carousel.setAttribute("aria-roledescription","carrossel");carousel.setAttribute("aria-label","Portfólio do espaço");
  const wrap=n=>(n+tabs.length)%tabs.length;
  function stop(){clearTimeout(timer);timer=0;progress.removeAttribute("data-running");progress.style.transform="scaleX(0)";}
  function canRun(){return visible&&!manualPause&&!hover&&!gesture&&!settling&&!document.hidden&&!media.matches&&!root.classList.contains("motion-paused");}
  function sync(){
   stop();toggle.textContent=manualPause?"▶":"Ⅱ";const label=manualPause?"Ativar carrossel automático":"Pausar carrossel automático";toggle.setAttribute("aria-label",label);toggle.title=label;
   toggle.disabled=media.matches;count.setAttribute("aria-live",canRun()?"off":"polite");
   if(!canRun())return;progress.style.setProperty("--duration",duration+"ms");void progress.offsetWidth;progress.dataset.running="";timer=setTimeout(()=>select(wrap(selected+1),true,"forward"),duration);
  }
  function select(index,animate=false,direction=index<selected?"back":"forward"){
   if(gesture||settling)resetDrag();index=wrap(index);
   if(selected!==index){
    tabs.forEach((tab,position)=>{const active=position===index;tab.setAttribute("aria-selected",String(active));tab.tabIndex=active?0:-1;const panel=panels[position];panel.hidden=!active;panel.inert=!active;panel.setAttribute("aria-hidden",String(!active));if(!active)lockEmbed(panel);if(active&&animate)panel.dataset.enter=direction;else delete panel.dataset.enter;});
    selected=index;count.textContent=String(index+1).padStart(2,"0")+" / "+String(tabs.length).padStart(2,"0");
   }
   sync();
  }
  function manual(index,direction){manualPause=true;select(index,true,direction);}
  prev.addEventListener("click",()=>manual(selected-1,"back"));next.addEventListener("click",()=>manual(selected+1,"forward"));
  toggle.addEventListener("click",()=>{manualPause=!manualPause;sync();});
  nav.setAttribute("role","tablist");nav.setAttribute("aria-label","Categorias do portfólio");
  tabs.forEach((tab,index)=>{
   const panel=panels[index];tab.setAttribute("role","tab");tab.setAttribute("aria-controls",panel.id);panel.setAttribute("role","tabpanel");panel.setAttribute("aria-labelledby",tab.id);panel.tabIndex=0;
   tab.addEventListener("click",event=>{event.preventDefault();manual(index,index<selected?"back":"forward");});
   tab.addEventListener("keydown",event=>{const destinations={ArrowLeft:wrap(index-1),ArrowRight:wrap(index+1),Home:0,End:tabs.length-1};if(event.key===" "||event.key==="Enter"){event.preventDefault();manual(index);return;}if(!Object.hasOwn(destinations,event.key))return;event.preventDefault();manual(destinations[event.key],event.key==="ArrowLeft"?"back":"forward");tabs[destinations[event.key]].focus();});
  });
  carousel.addEventListener("focusin",event=>{if(event.target!==toggle){manualPause=true;sync();}});
  carousel.addEventListener("pointerenter",event=>{if(event.pointerType==="mouse"){hover=true;sync();}});
  carousel.addEventListener("pointerleave",event=>{if(event.pointerType==="mouse"){hover=false;sync();}});
  // Cross-origin Instagram frames cannot forward gestures. Default to swipe mode;
  // visitors can explicitly unlock each publication, or open its original link.
  const embeds=new Map();
  function lockEmbed(panel){const e=embeds.get(panel);if(!e)return;e.shield.hidden=false;e.frame.tabIndex=-1;e.button.textContent="Interagir com publicação";e.button.setAttribute("aria-pressed","false");}
  panels.forEach(panel=>{
   const frame=panel.querySelector("iframe"),box=panel.querySelector(".photo-frame"),caption=panel.querySelector("figcaption");if(!frame||!box||!caption)return;
   const shield=document.createElement("div");shield.className="portfolio-swipe-shield";shield.setAttribute("aria-hidden","true");box.append(shield);
   const button=document.createElement("button");button.type="button";button.className="portfolio-embed-toggle";caption.append(document.createElement("br"),button);
   embeds.set(panel,{frame,shield,button});lockEmbed(panel);
   const publications=[...panel.querySelectorAll("[data-work-title]")];
   if(publications.length){
    const original=caption.querySelector("a"), light=box.querySelector(".work-light");
    publications[0].setAttribute("aria-current","true");
    publications.forEach(entry=>entry.addEventListener("click",event=>{
     if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
     event.preventDefault();
     if(entry.getAttribute("aria-current")==="true")return;
     manualPause=true;sync();lockEmbed(panel);
     publications.forEach(item=>item.removeAttribute("aria-current"));
     entry.setAttribute("aria-current","true");
     original.href=entry.href;
     frame.title="Instagram: "+entry.dataset.workTitle;
     frame.src=entry.href+"embed/";
     light.removeAttribute("data-sweep");
     void light.offsetWidth;
     light.dataset.sweep="";
    }));
   }
   button.addEventListener("click",()=>{if(shield.hidden){lockEmbed(panel);return;}manualPause=true;sync();shield.hidden=true;frame.tabIndex=0;button.textContent="Voltar ao modo deslizar";button.setAttribute("aria-pressed","true");});
  });
  function resetDrag(){
   if(settling){clearTimeout(settling);settling=0;}
   const id=gesture?.id;gesture=null;viewport.removeAttribute("data-dragging");viewport.removeAttribute("data-settling");
   panels.forEach(panel=>{panel.removeAttribute("data-drag-neighbor");panel.style.removeProperty("--drag-x");});
   if(id!==undefined&&viewport.hasPointerCapture?.(id))viewport.releasePointerCapture(id);
  }
  function paintDrag(dx){
   const width=gesture.width;dx=Math.max(-width,Math.min(width,dx));gesture.dx=dx;
   const direction=dx<0?1:-1;const neighbor=panels[wrap(selected+direction)];
   panels.forEach(panel=>{if(panel!==neighbor)panel.removeAttribute("data-drag-neighbor");});
   neighbor.dataset.dragNeighbor="";panels[selected].removeAttribute("data-enter");neighbor.removeAttribute("data-enter");
   panels[selected].style.setProperty("--drag-x",dx+"px");neighbor.style.setProperty("--drag-x",(dx+direction*width)+"px");
  }
  function endDrag(commit){
   const g=gesture;if(!g)return;const id=g.id,dx=g.dx||0,direction=dx<0?1:-1,target=wrap(selected+direction);
   if(!g.horizontal){resetDrag();sync();return;}
   gesture=null;suppressClickUntil=performance.now()+350;
   if(viewport.hasPointerCapture?.(id))viewport.releasePointerCapture(id);
   if(commit)manualPause=true;
   if(media.matches||root.classList.contains("motion-paused")){resetDrag();if(commit)manual(target,direction<0?"back":"forward");else sync();return;}
   viewport.dataset.settling="";void viewport.offsetWidth;
   panels[selected].style.setProperty("--drag-x",(commit?-direction*g.width:0)+"px");
   panels[target].style.setProperty("--drag-x",(commit?0:direction*g.width)+"px");
   settling=setTimeout(()=>{settling=0;resetDrag();if(commit)select(target,false);else sync();},250);
  }
  viewport.addEventListener("pointerdown",event=>{
   if(!event.isPrimary||event.button!==0||settling||event.target.closest("a,button,input,iframe"))return;
   gesture={id:event.pointerId,x:event.clientX,y:event.clientY,dx:0,width:Math.max(1,viewport.clientWidth),started:performance.now(),horizontal:false};stop();
  });
  viewport.addEventListener("pointermove",event=>{
   if(!gesture||gesture.id!==event.pointerId)return;
   const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
   if(!gesture.horizontal){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){resetDrag();sync();return;}if(Math.abs(dx)<9||Math.abs(dx)<Math.abs(dy)*1.2)return;gesture.horizontal=true;viewport.dataset.dragging="";viewport.setPointerCapture?.(event.pointerId);}
   if(event.cancelable)event.preventDefault();paintDrag(dx);
  });
  viewport.addEventListener("pointerup",event=>{
   if(!gesture||gesture.id!==event.pointerId)return;
   const dx=gesture.dx,elapsed=Math.max(1,performance.now()-gesture.started),commit=gesture.horizontal&&(Math.abs(dx)>Math.max(45,gesture.width*.18)||(Math.abs(dx)>30&&Math.abs(dx)/elapsed>.38));
   endDrag(commit);
  });
  viewport.addEventListener("pointercancel",()=>{if(gesture)endDrag(false);});
  viewport.addEventListener("lostpointercapture",()=>{if(gesture)endDrag(false);});
  viewport.addEventListener("pointerleave",event=>{if(gesture&&!gesture.horizontal&&event.pointerType==="mouse"){resetDrag();sync();}});
  viewport.addEventListener("click",event=>{if(performance.now()<suppressClickUntil){event.preventDefault();event.stopImmediatePropagation();}},true);
  // Instagram embeds are separate documents: do not rotate away while the visitor interacts with one.
  window.addEventListener("blur",()=>{if(carousel.contains(document.activeElement)){manualPause=true;sync();}});
  document.addEventListener("visibilitychange",sync);
  media.addEventListener?.("change",()=>{if(media.matches)manualPause=true;sync();});
  if("MutationObserver" in window){let wasPaused=root.classList.contains("motion-paused");new MutationObserver(()=>{const paused=root.classList.contains("motion-paused");if(paused!==wasPaused){wasPaused=paused;sync();}}).observe(root,{attributes:true,attributeFilter:["class"]});}
  if("IntersectionObserver" in window)new IntersectionObserver(entries=>{const now=entries[0].isIntersecting;if(now!==visible){visible=now;sync();}},{threshold:0,rootMargin:"-80px 0px -80px 0px"}).observe(viewport);
  function hashIndex(){return tabs.findIndex(tab=>tab.hash===location.hash);}
  select(Math.max(0,hashIndex()));
  window.addEventListener("hashchange",()=>{const index=hashIndex();if(index>=0){manual(index);panels[index].scrollIntoView();}});
 })();
 (()=>{
  const root=document.documentElement,media=matchMedia("(prefers-reduced-motion: reduce)"),toggle=document.querySelector(".motion-pause"),progress=document.querySelector(".read-progress i"),thread=document.querySelector(".ritual-thread"),ritual=document.querySelector(".ritual");
  let paused=media.matches,raf=0,observer;
  const apply=()=>{root.classList.toggle("motion-paused",paused);root.classList.toggle("motion-on",!paused&&!!observer);toggle.setAttribute("aria-pressed",String(paused));toggle.textContent=paused?"Ativar movimento":"Pausar movimento";if(!paused)schedule();else{progress.style.transform="scaleX(0)";thread.style.strokeDashoffset="0";}};
  const update=()=>{raf=0;if(paused)return;const total=root.scrollHeight-innerHeight;progress.style.transform="scaleX("+Math.max(0,Math.min(1,total>0?scrollY/total:0))+")";const rect=ritual.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight+rect.height*.25)));thread.style.strokeDasharray="1";thread.style.strokeDashoffset=String(1-p);};
  function schedule(){if(!raf&&!paused)raf=requestAnimationFrame(update);}
  if("IntersectionObserver" in window){observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.dataset.seen="";observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll("[data-reveal]").forEach(el=>observer.observe(el));}
  toggle.hidden=media.matches;toggle.addEventListener("click",()=>{paused=!paused;apply();});
  media.addEventListener?.("change",e=>{paused=e.matches;toggle.hidden=e.matches;apply();});
  addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});apply();
 })();

 (() => {
  const root=document.documentElement, media=matchMedia("(prefers-reduced-motion: reduce)");
  const hero=document.querySelector(".hero-light"),ritual=document.querySelector(".ritual"),gallery=document.querySelector(".gallery"),contact=document.querySelector(".contact");
  const clamp=n=>Math.max(0,Math.min(1,n));let pending=0;const silkNav=document.querySelector(".silk-nav"),silkLinks=[...silkNav.querySelectorAll("a")],navHeader=document.querySelector(".hero-stage>.nav");let activeScene=-1;
  function set(node,values){for(const [key,value] of Object.entries(values))node.style.setProperty(key,String(value));}
  function update(){
   pending=0;const vh=innerHeight||1;
   const h=hero.getBoundingClientRect(),r=ritual.getBoundingClientRect(),g=gallery.getBoundingClientRect(),c=contact.getBoundingClientRect();
   const active=c.top<vh*.43?3:g.top<vh*.43?2:r.top<vh*.43?1:0;const show=navHeader.getBoundingClientRect().bottom<0;if(show!==silkNav.hasAttribute("data-visible")){silkNav.toggleAttribute("data-visible",show);silkNav.inert=!show;}if(active!==activeScene){activeScene=active;silkLinks.forEach((a,index)=>{if(index===active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});}if(media.matches||root.classList.contains("motion-paused"))return;
   const hp=clamp(-h.top/Math.min(h.height,vh));
   const rp=clamp((vh*.8-r.top)/Math.max(1,r.height-vh*.12));
   const gp=clamp((vh*.9-g.top)/(vh*.68));
   const cp=clamp((vh-c.top)/(vh*.9));
   set(hero,{"--hero-scroll":hp.toFixed(4),"--hero-shift":(hp*64).toFixed(2)+"px","--hero-rise":(-hp*25).toFixed(2)+"px","--hero-zoom":(1+hp*.065).toFixed(4)});
   set(ritual,{"--scene":rp.toFixed(4),"--orbit":(-36+rp*110).toFixed(2)+"deg","--bloom":(.62+rp*.65).toFixed(4),"--word-shift":(18*(1-rp)).toFixed(2)+"px","--veil":(.84+rp*.16).toFixed(4),"--thread-dash":(1-rp).toFixed(4)});
   set(gallery,{"--gallery-shift":((1-gp)*22).toFixed(2)+"px","--gallery-progress":gp.toFixed(4)});
   set(contact,{"--contact-orbit":(-48+cp*30).toFixed(2)+"deg","--gallery-progress":cp.toFixed(4)});
   const pin=clamp(-r.top/Math.max(1,r.height-ritual.querySelector(".ritual-sticky").offsetHeight));const enter=clamp((vh-r.top)/(vh*.85));const sweep=clamp(.18*enter+.82*pin);const panel=gallery.querySelector(".chapter:not([hidden])");const pp=panel?clamp((vh-panel.getBoundingClientRect().top)/(vh*.72)):1;
   set(hero,{"--silk-hero":hp.toFixed(4),"--silk-hero-y":(-hp*46).toFixed(2)+"px","--silk-hero-zoom":(1+hp*.09).toFixed(4)});
   set(ritual,{"--silk-x":((sweep-.5)*Math.min(innerWidth*.32,140)).toFixed(2)+"px","--silk-y":(30-75*sweep).toFixed(2)+"px","--silk-scale":(.78+sweep*.6).toFixed(4),"--silk-turn":(-18+sweep*39).toFixed(2)+"deg","--silk-draw":(1-sweep).toFixed(4),"--silk-type":((1-enter)*26).toFixed(2)+"px","--silk-type2":((1-enter)*44).toFixed(2)+"px","--silk-opacity":(.72+enter*.28).toFixed(4)});
   set(gallery,{"--silk-gallery":(.86+pp*.14).toFixed(4),"--silk-gallery-y":((1-pp)*18).toFixed(2)+"px"});
  }
  function schedule(){if(!pending)pending=requestAnimationFrame(update);}
  function sync(){root.classList.toggle("scroll-cinema",!media.matches&&!root.classList.contains("motion-paused"));schedule();}
  if("MutationObserver" in window){new MutationObserver(records=>{if(records.some(record=>record.attributeName==="class"))sync();}).observe(root,{attributes:true,attributeFilter:["class"]});}
  media.addEventListener?.("change",sync);
  addEventListener("scroll",schedule,{passive:true});addEventListener("resize",schedule,{passive:true});sync();
 })();
</script>
</body>
</html>`;
}
