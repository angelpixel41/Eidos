import {SITE_V3_CSS} from './site-v3-styles.js';
import {SITE_V3_CLIENT} from './site-v3-client.js';
function cardHTML(p){
 const e=(v)=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 return `<article class="gallery-card" data-portfolio-card data-category="${e(p.category)}">
<div class="gallery-art" data-device="desktop" style="--accent-a:${p.a};--accent-b:${p.b};--accent-c:${p.c}">
<span class="gallery-art__badge">CONCEITO NÃO OFICIAL</span>
<div class="gallery-screen" aria-hidden="true"><div class="gallery-screen__banner"><span class="gallery-screen__tag">${e(p.tag)}</span><span class="gallery-screen__title">${e(p.headline)}</span><span class="gallery-screen__cta"></span><span class="gallery-screen__shape"></span></div></div>
<span class="gallery-art__foot">VISUALIZAÇÃO ILUSTRATIVA</span>
</div><div class="gallery-card__body"><h3>${e(p.name)}</h3><p>${e(p.desc)}</p>
<div class="gallery-card__bottom"><div class="device-toggle" data-device-switch role="group" aria-label="Formato de visualização de ${e(p.name)}"><button type="button" data-device="desktop" aria-pressed="true">Desktop</button><button type="button" data-device="mobile" aria-pressed="false">Mobile</button></div>
<a class="gallery-visit" data-track="demo_link" href="/preview/${e(p.slug)}" target="_blank" rel="noopener noreferrer">Explorar demo ↗</a></div></div></article>`;
}

function portfolioHTML(){
 const projects=[
 {slug:"bocca",name:"Bocca Odontologia",category:"saude",tag:"SAÚDE / CONFIANÇA",headline:"Uma nova forma de sorrir.",desc:"Exploração de identidade digital para uma clínica odontológica.",a:"#598e85",b:"#224e51",c:"#b8eee0"},
 {slug:"criative",name:"Criative Ambientes",category:"interiores",tag:"DESIGN / ESPAÇOS",headline:"Espaços com identidade.",desc:"Proposta conceitual para presença digital de interiores e móveis.",a:"#a47f60",b:"#3d2e2b",c:"#f9c68e"},
 {slug:"brenna-vilas-boas",name:"Espaço Brenna Vilas Bôas",category:"beleza",tag:"BELEZA / EXPRESSÃO",headline:"O cuidado tem beleza.",desc:"Experiência visual demonstrativa para o setor de estética e beleza.",a:"#a7788c",b:"#422936",c:"#ffd0d9"},
 {slug:"fastt-clean",name:"FASTT CLEAN",category:"auto",tag:"AUTO / DETALHAMENTO",headline:"O detalhe transforma.",desc:"Conceito digital para estética e cuidados automotivos.",a:"#51616c",b:"#101922",c:"#d9f55c"}
 ];
 return `<section class="work" id="projetos"><div class="container">
 <div class="section-head"><div class="reveal"><div class="eyebrow">03 / PORTFÓLIO</div><h2>Ideias em<br><em>movimento.</em></h2></div><p class="reveal">Um projeto real publicado e experimentações visuais identificadas com transparência. Veja a diferença entre entrega e proposta.</p></div>
 <div class="portfolio-real" id="projetos-reais">
 <div class="portfolio-group-label">01 / Projeto real · publicado para cliente</div>
 <article class="work-card work-card--needtech reveal"><div class="work-art work-art--needtech"><div class="work-art__label">PROJETO REAL / EM PRODUÇÃO</div>
 <div class="nt-showcase"><span class="nt-showcase__eyebrow">Website + experiência de serviço</span><strong class="nt-showcase__wordmark">NeedTech<span>.</span></strong><span class="nt-showcase__caption">Um projeto que conecta a presença digital ao atendimento de assistência técnica.</span></div>
 <div class="nt-device" aria-hidden="true"><div class="nt-device__inner"><div class="nt-device__headline">Sua OS, mais perto.</div><div class="nt-device__line"></div><div class="nt-device__line nt-device__line--short"></div><div class="nt-device__pill"></div><div class="nt-device__cells"><i></i><i></i></div></div></div>
 <div class="work-art__code">01 / NEEDTECH</div></div>
 <div class="work-card__bottom"><div><h3>NeedTech</h3><p>Site, acompanhamento de ordens de serviço e integração com o Bling.</p><div class="project-actions"><a data-track="portfolio_link" href="/cases/needtech">Conhecer o case ↗</a><a data-track="portfolio_link" href="https://needtechdf.com.br/" target="_blank" rel="noopener noreferrer">Visitar site real ↗</a></div></div></div></article>
 </div>
 <div class="portfolio-concepts" id="conceitos">
 <div class="portfolio-group-label">02 / Estudos de design · demonstrações não oficiais</div>
 <p class="portfolio-pitch">Cada conceito é um exercício autoral de design da Eidos. Não representa contrato, parceria, aprovação ou site oficial das empresas.</p>
 <div class="gallery-toolbar"><div class="gallery-filters" role="group" aria-label="Filtrar conceitos">
 <button type="button" data-gallery-filter="todos" aria-pressed="true">Todos</button>
 <button type="button" data-gallery-filter="saude" aria-pressed="false">Saúde</button>
 <button type="button" data-gallery-filter="interiores" aria-pressed="false">Interiores</button>
 <button type="button" data-gallery-filter="beleza" aria-pressed="false">Beleza</button>
 <button type="button" data-gallery-filter="auto" aria-pressed="false">Automotivo</button>
 </div><span class="gallery-hint">Alterne entre Desktop e Mobile para explorar a composição ilustrativa.</span></div>
 <div class="gallery-layout">${projects.map(cardHTML).join("\n")}</div>
 <p class="gallery-disclaimer">Pré-visualizações visuais ilustrativas; os links abrem demonstrações de conceito com aviso e bloqueio de indexação. As marcas e empresas citadas não endossaram estes estudos.</p>
 </div></div></section>`;
}

function enhanceHome(legacy,css,client){
 let html=legacy;
 if(!html.includes('<section class="work" id="projetos">'))throw Error("portfolio section missing");
 const beg=html.indexOf('<section class="work" id="projetos">');
 const end=html.indexOf('<section class="method"',beg);
 if(end<=beg)throw Error("portfolio end missing");
 html=html.slice(0,beg)+portfolioHTML()+"\n"+html.slice(end);
 html=html.replace('<a href="#estudio">O estúdio</a><a href="#expertise">Expertise</a>',
 '<a href="#estudio">O estúdio</a><a class="service-nav" data-track="cta_web" href="/web">Web</a><a class="service-nav" data-track="cta_ads" href="/ads">Ads</a><a href="#expertise">Expertise</a>');
 html=html.replace('href="#contato">Iniciar um projeto','href="/briefing" data-track="cta_briefing">Solicitar proposta');
 html=html.replace('<a href="#projetos" class="primary-btn">Descobrir nosso trabalho','<a href="/briefing" data-track="cta_briefing" class="primary-btn primary-btn--glow">Solicitar um projeto');
 html=html.replace('<a class="text-link" href="#estudio">Conheça o Eidos','<a class="text-link" data-track="portfolio_link" href="#projetos">Explorar projetos');
 html=html.replace('<div class="marker reveal">Design, tecnologia e performance</div>', '<div class="marker reveal">Web design + tráfego pago + experiências digitais</div>');
 html=html.replace('Criamos experiências digitais, conectamos marcas a novos clientes e ajudamos negócios a evoluir com design, tecnologia e tráfego pago.',
 'Sites que fazem sua marca ser lembrada. Campanhas que ajudam as pessoas certas a encontrá-la. Design e tecnologia construídos em torno do seu negócio.');
 html=html.replace('  </div>\n </div>\n <div class="art"','  </div>\n </div>\n <div class="art"');
 const actionsEnd=html.indexOf('  </div>\n </div>\n <div class="art"');
 if(actionsEnd>=0){html=html.slice(0,actionsEnd)+'  </div>\n  <div class="home-quickline"><span>Sites sob medida</span><span>Meta &amp; Google Ads</span><span>Design com identidade</span></div>\n </div>\n <div class="art"'+html.slice(actionsEnd+'  </div>\n </div>\n <div class="art"'.length);}
 html=html.replace('<div class="ticker" aria-label="Especialidades do estúdio">',
 `<div class="home-proof"><div class="container"><strong>Design que apresenta. Estratégia que aproxima.</strong><p>Não vendemos modelos prontos: alinhamos identidade, desenvolvimento e objetivos de negócio, com escopo e resultados acompanháveis.</p><a href="/web" data-track="cta_web">Como trabalhamos ↗</a></div></div>\n<div class="ticker" aria-label="Especialidades do estúdio">`);
 const webService=/<article class="service reveal"><div class="service__top">[\s\S]*?01 \/ EIDOS WEB[\s\S]*?<\/article>/;
 const adsService=/<article class="service reveal" data-delay="1"><div class="service__top">[\s\S]*?02 \/ EIDOS ADS[\s\S]*?<\/article>/;
 html=html.replace(webService,match=>match.replace('</article>','<a class="service-detail-link" data-track="cta_web" href="/web">Conheça Eidos Web ↗</a></article>'));
 html=html.replace(adsService,match=>match.replace('</article>','<a class="service-detail-link" data-track="cta_ads" href="/ads">Conheça Eidos Ads ↗</a></article>'));
 html=html.replace('<section class="contact" id="contato">', `<section class="eidos-finalcta"><div class="container"><div><h2>Seu próximo projeto começa por uma conversa.</h2><p>Conte o que você precisa em um briefing simples, sem cadastro ou compromisso.</p></div><a data-track="cta_briefing" href="/briefing">Descrever meu projeto ↗</a></div></section>\n<section class="contact" id="contato">`);
 html=html.replace('href="mailto:angel@pixelinfinite.com.br?subject=Quero%20criar%20com%20o%20Eidos">Vamos criar juntos',
 'href="/briefing" data-track="cta_briefing">Vamos criar juntos');
 html=html.replace('<div class="footer__links"><a href="#expertise">Expertise</a><a href="#projetos">Projetos</a>','<div class="footer__links"><a href="/web">Web</a><a href="/ads">Ads</a><a href="#projetos">Projetos</a><a href="/privacidade">Privacidade</a>');
 html=html.replace('<meta name="twitter:card" content="summary">','<meta name="twitter:card" content="summary_large_image"><meta property="og:image" content="https://eidos.pixelinfinite.com.br/og-cover.png"><meta name="twitter:image" content="https://eidos.pixelinfinite.com.br/og-cover.png">');
 const jsonLd=JSON.stringify({"@context":"https://schema.org","@type":"ProfessionalService","name":"Eidos — Pixel Infinite","description":"Estúdio de websites e gestão de tráfego pago.","url":"https://eidos.pixelinfinite.com.br/","email":"angel@pixelinfinite.com.br","areaServed":"Brasil","parentOrganization":{"@type":"Organization","name":"Pixel Infinite","url":"https://pixelinfinite.com.br/"}, "hasOfferCatalog":{"@type":"OfferCatalog","name":"Serviços Eidos","itemListElement":[{"@type":"OfferCatalog","name":"Web design","url":"https://eidos.pixelinfinite.com.br/web"},{"@type":"OfferCatalog","name":"Tráfego pago","url":"https://eidos.pixelinfinite.com.br/ads"}]}});
 html=html.replace('</head>','<script type="application/ld+json">'+jsonLd+'</script></head>');
 html=html.replace('</style>',css+'</style>');
 html=html.replace('</body>','<script>'+client+'</script></body>');
 return html;
}
export const enhanceEidosHome = html => enhanceHome(html,SITE_V3_CSS,SITE_V3_CLIENT);
