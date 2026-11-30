import {SITE_V3_CSS} from './site-v3-styles.js';
import {SITE_V3_CLIENT} from './site-v3-client.js';
function pageShell(page,css,client){
 const title=page.title+" | Eidos — Pixel Infinite";
 const base="https://eidos.pixelinfinite.com.br";
 const url=base+page.path;
 const schema=JSON.stringify({"@context":"https://schema.org","@type":"WebPage","name":title,"description":page.desc,"url":url,"isPartOf":{"@type":"WebSite","name":"Eidos","url":base}});
 return `<!doctype html><html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#070b16"><meta name="description" content="${page.desc}">
<meta name="robots" content="${page.noindex?"noindex,follow":"index,follow"}">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${title}"><meta property="og:description" content="${page.desc}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${base}/og-cover.svg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:image" content="${base}/og-cover.svg">
<link rel="canonical" href="${url}"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet">
<title>${title}</title><script type="application/ld+json">${schema}</script>
<style>:root{--bg:#070b16;--surface:#0e1424;--line:#252c42;--text:#f4f7ff;--muted:#a5aec4;--blue:#1388ff;--cyan:#4db7ff;--indigo:#3d66ff;--violet:#7a46ff}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--text);font-family:"Space Grotesk",sans-serif;-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}button,input,textarea,select{font:inherit}a:focus-visible,button:focus-visible{outline:2px solid #4db7ff;outline-offset:4px}::selection{background:#405ff6;color:white}${css}</style></head>
<body class="lp-page">
<header class="lp-nav"><div class="lp-nav__inner"><a class="lp-logo" href="/">EIDOS<small>BY PIXEL INFINITE</small></a><nav class="lp-nav__links" aria-label="Navegação"><a href="/web" data-track="cta_web">Web</a><a href="/ads" data-track="cta_ads">Ads</a><a href="/#projetos">Portfólio</a><a href="/briefing" data-track="cta_briefing">Iniciar projeto ↗</a></nav></div></header>
<main>${page.body}</main>
<footer><div class="lp-container lp-footer"><span>© 2026 Eidos · Uma divisão Pixel Infinite</span><div><a href="/">Início</a> · <a href="/privacidade">Privacidade</a> · <a href="https://pixelinfinite.com.br/" target="_blank" rel="noopener noreferrer">Pixel Infinite ↗</a></div></div></footer>
<script>${client}</script></body></html>`;
}

function subPage(path){
 const base={
 "/web":{
  title:"Web design e sites sob medida",
  desc:"Sites, landing pages, experiências web e manutenção: conheça o Eidos Web, divisão de desenvolvimento da Pixel Infinite.",
  body:`<section class="lp-hero"><div class="lp-container"><span class="lp-kicker">Eidos / Web</span><h1>Sites com forma,<br><em>identidade e intenção.</em></h1><p>Uma presença digital precisa parecer sua marca, explicar seu valor e funcionar bem para as pessoas. O Eidos Web une direção criativa e engenharia para isso.</p><div class="lp-hero__actions"><a class="lp-btn" data-track="cta_briefing" href="/briefing">Solicitar meu site ↗</a><a class="lp-btn lp-btn--ghost" href="/#projetos">Explorar projetos</a></div></div></section>
  <div class="lp-body"><div class="lp-container">
  <section class="lp-section"><span class="lp-kicker">01 / Soluções</span><h2>Uma experiência para cada objetivo.</h2><div class="lp-grid">
   <article class="lp-card"><h3>Sites institucionais</h3><p>Mostre o que sua empresa faz com uma identidade original, navegação clara e contato fácil.</p></article>
   <article class="lp-card"><h3>Landing pages</h3><p>Páginas focadas em uma oferta ou campanha, com conteúdo, CTA e mensuração planejados.</p></article>
   <article class="lp-card"><h3>E-commerce sob medida</h3><p>Estrutura, catálogo, navegação e integrações avaliadas conforme operação, plataforma e escopo.</p></article>
   <article class="lp-card"><h3>Manutenção e evolução</h3><p>Acompanhamento técnico, atualizações e melhorias contratadas conforme a necessidade.</p></article></div></section>
  <section class="lp-section"><span class="lp-kicker">02 / Entrega</span><h2>O cuidado está no detalhe.</h2><div class="lp-grid">
   <article class="lp-card"><h3>Direção de arte e UX</h3><p>Organização das informações, hierarquia tipográfica e comportamento responsivo.</p></article>
   <article class="lp-card"><h3>Engenharia web</h3><p>Performance, acessibilidade, metadados e arquitetura pensada para crescer.</p></article>
   <article class="lp-card"><h3>Autonomia</h3><p>Escopo transparente, propriedade dos ativos definida em contrato e orientações para operar o site.</p></article>
   <article class="lp-card"><h3>Conversão com clareza</h3><p>CTAs coerentes com o serviço e parâmetros de campanha quando autorizados.</p></article></div></section>
  <section class="lp-section"><span class="lp-kicker">03 / Processo</span><h2>Da ideia à presença digital.</h2><div class="lp-steps"><div class="lp-step"><h3>Descobrir</h3><p>Entender a empresa, público, referências e objetivo da página.</p></div><div class="lp-step"><h3>Desenhar</h3><p>Propor identidade e jornada antes de avançar para o código.</p></div><div class="lp-step"><h3>Construir e validar</h3><p>Desenvolver, revisar em diferentes telas e publicar após aprovação.</p></div></div><p class="lp-note">Prazos, integrações, hospedagem, manutenção e revisões são definidos na proposta. Não usamos modelos prontos como promessa de identidade personalizada.</p></section>
  <a class="lp-btn" href="/briefing" data-track="cta_briefing">Quero conversar sobre meu site ↗</a></div></div>`
 },
 "/ads":{
  title:"Meta Ads e Google Ads para negócios",
  desc:"Eidos Ads: planejamento, gestão, criativos e mensuração de campanhas Meta Ads e Google Ads, com orçamento de mídia separado.",
  body:`<section class="lp-hero"><div class="lp-container"><span class="lp-kicker">Eidos / Ads</span><h1>Mais do que aparecer.<br><em>Ser encontrado pelas pessoas certas.</em></h1><p>Estratégia de mídia paga conectada ao seu site, à sua oferta e ao atendimento. Campanhas precisam ter objetivo, acompanhamento e oportunidade de aprendizado.</p><div class="lp-hero__actions"><a class="lp-btn" data-track="cta_briefing" href="/briefing">Planejar minha campanha ↗</a><a class="lp-btn lp-btn--ghost" href="/web" data-track="cta_web">Conheça Eidos Web</a></div></div></section>
  <div class="lp-body"><div class="lp-container">
   <section class="lp-section"><span class="lp-kicker">01 / Canais</span><h2>O canal certo para a jornada certa.</h2><div class="lp-grid">
   <article class="lp-card"><h3>Google Ads</h3><p>Campanhas de pesquisa e outros formatos elegíveis, voltadas a pessoas que buscam soluções ou serviços relevantes.</p></article>
   <article class="lp-card"><h3>Meta Ads</h3><p>Campanhas no Instagram e Facebook com criativos, públicos e estratégias adequadas ao objetivo aprovado.</p></article>
   <article class="lp-card"><h3>Criativos e landing pages</h3><p>Alinhamento entre anúncio, mensagem e experiência de destino para evitar fricção.</p></article>
   <article class="lp-card"><h3>Mensuração e melhoria</h3><p>Eventos autorizados, UTMs e relatórios de investimento, cliques, leads e resultados verificáveis.</p></article></div></section>
   <section class="lp-section"><span class="lp-kicker">02 / Operação responsável</span><h2>Clareza antes de investir.</h2>
   <div class="lp-steps"><div class="lp-step"><h3>Diagnóstico</h3><p>Compreender a oferta, a região, o público e as contas disponíveis.</p></div><div class="lp-step"><h3>Planejamento</h3><p>Definir verba, hipóteses, peças, calendário e responsabilidades para aprovação.</p></div><div class="lp-step"><h3>Acompanhamento</h3><p>Revisar indicadores e testar hipóteses sem tratar cliques como vendas.</p></div></div>
   <p class="lp-note">A verba de anúncios é distinta dos honorários de gestão. A conta e os ativos pertencem ao cliente. Não iniciamos campanhas nem gastos sem autorização e não prometemos volume de leads, vendas ou retorno financeiro.</p></section>
   <a class="lp-btn" href="/briefing" data-track="cta_briefing">Quero conversar sobre anúncios ↗</a></div></div>`
 },
 "/cases/needtech":{
  title:"Case NeedTech — site e acompanhamento de OS",
  desc:"Case real da NeedTech: website institucional e experiência de acompanhamento de ordens de serviço com integração ao Bling.",
  body:`<section class="lp-hero"><div class="lp-container"><span class="lp-kicker">Case real / Projeto para cliente</span><h1>NeedTech.<br><em>Tecnologia que acompanha o serviço.</em></h1><p>Uma experiência digital para uma assistência técnica de Planaltina–DF: apresentação institucional, jornada de acompanhamento de ordem de serviço e integração com a operação.</p><div class="lp-hero__actions"><a class="lp-btn" href="https://needtechdf.com.br/" target="_blank" rel="noopener noreferrer" data-track="portfolio_link">Visitar site real ↗</a><a class="lp-btn lp-btn--ghost" href="/briefing" data-track="cta_briefing">Quero um projeto assim</a></div></div></section>
  <div class="lp-body"><div class="lp-container"><div class="lp-case-visual" role="img" aria-label="Composição gráfica autoral da identidade tecnológica NeedTech, não uma captura de tela"><strong>NeedTech<em>.</em></strong><small>CONCEITO VISUAL EDITORIAL · NÃO É SCREENSHOT</small></div>
  <section class="lp-section"><span class="lp-kicker">01 / Contexto</span><h2>Além de uma vitrine digital.</h2><p>A NeedTech precisava apresentar seus serviços e conectar a experiência online ao acompanhamento das ordens de serviço. O trabalho exige conciliar comunicação visual, experiência do cliente e dados operacionais.</p>
  <div class="lp-stats"><div class="lp-stat"><strong>Web</strong><span>Site institucional responsivo com identidade editorial.</span></div><div class="lp-stat"><strong>OS</strong><span>Consulta pública protegida para acompanhamento de ordens de serviço.</span></div><div class="lp-stat"><strong>Bling</strong><span>Integração com ERP como fonte de verdade operacional.</span></div></div></section>
  <section class="lp-section"><span class="lp-kicker">02 / Solução</span><h2>Design, operação e confiança.</h2><div class="lp-grid">
   <article class="lp-card"><h3>Presença institucional</h3><p>Website com apresentação de serviços, localização, contatos e identidade visual própria da NeedTech.</p></article>
   <article class="lp-card"><h3>Jornada de acompanhamento</h3><p>Fluxo de consulta de OS com validação do titular e etapas que refletem informações efetivamente observadas.</p></article>
   <article class="lp-card"><h3>Integração responsável</h3><p>Bling permanece como origem dos dados operacionais; camadas de leitura e projeção oferecem uma experiência integrada.</p></article>
   <article class="lp-card"><h3>Privacidade</h3><p>Tratamento cuidadoso de dados pessoais, com autorização, proteções de acesso e separação de informações privadas.</p></article></div>
  <p class="lp-note">Este é um projeto real em produção, não uma demonstração fictícia. Não publicamos métricas de aumento de vendas, conversões ou satisfação porque não há resultados auditados disponíveis para divulgação. Código e dados do cliente permanecem no projeto independente NeedTech.</p></section>
  <a class="lp-btn" href="/briefing" data-track="cta_briefing">Conversar sobre meu projeto ↗</a></div></div>`
 },
 "/briefing":{
  title:"Solicitar projeto e briefing",
  desc:"Descreva seu projeto de site, tráfego pago ou design para a Eidos. Briefing preenchido no navegador, enviado apenas por decisão do visitante.",
  noindex:true,
  body:`<section class="lp-hero"><div class="lp-container"><span class="lp-kicker">Comece por uma ideia</span><h1>Vamos dar forma<br><em>ao seu projeto?</em></h1><p>Preencha o que já souber. O resumo é preparado no seu dispositivo e só será compartilhado se você escolher enviá-lo.</p></div></section>
  <div class="lp-body"><div class="lp-container"><section class="lp-section"><span class="lp-kicker">Briefing inicial / sem compromisso</span><h2>Conte o que você imagina.</h2><div class="lp-brief">
  <form id="eidos-brief" class="lp-form" novalidate="false" autocomplete="on">
   <label>Seu nome (opcional)<input name="nome" maxlength="100" autocomplete="name" placeholder="Como podemos chamar você?"></label>
   <label>Empresa ou projeto (opcional)<input name="empresa" maxlength="110" autocomplete="organization" placeholder="Nome do negócio ou ideia"></label>
   <label>Qual serviço procura? <select name="servico" required><option value="">Selecione</option><option>Site institucional</option><option>Landing page</option><option>E-commerce</option><option>Meta Ads</option><option>Google Ads</option><option>Web + Ads</option><option>Identidade visual / interface</option><option>Outro projeto</option></select></label>
   <label>Qual objetivo deseja alcançar? <textarea name="objetivo" maxlength="900" required placeholder="Ex.: preciso de um site com catálogo e contato simples"></textarea></label>
   <label>Prazo desejado (opcional)<select name="prazo"><option value="">A combinar</option><option>Até 30 dias</option><option>1 a 3 meses</option><option>Sem prazo definido</option></select></label>
   <label>Faixa de investimento (opcional)<select name="investimento"><option value="">Prefiro conversar</option><option>Até R$ 1.000</option><option>R$ 1.000 a R$ 3.000</option><option>R$ 3.000 a R$ 8.000</option><option>Acima de R$ 8.000</option></select></label>
   <label class="lp-check"><input name="consent" type="checkbox" required> Entendo que o texto será compartilhado somente quando eu escolher enviar o e-mail ou copiar o resumo. Li a <a href="/privacidade" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:#b9dcff">política de privacidade</a>.</label>
   <div class="lp-form__actions"><button id="brief-send" type="button" class="lp-btn">Revisar e-mail para enviar ↗</button><button id="brief-copy" type="button" class="lp-btn lp-btn--ghost">Copiar resumo</button></div><p class="lp-form__status" id="brief-status" role="status" aria-live="polite"></p>
  </form>
  <aside class="lp-summary"><h3>Seu resumo</h3><pre id="brief-summary" tabindex="0">Preencha os campos para gerar um resumo.</pre><small>Nenhum conteúdo do briefing é enviado ao servidor Eidos, armazenado ou cadastrado em CRM. O envio de e-mail depende da confirmação no seu aplicativo.</small><p style="font:13px/1.7 'DM Sans',sans-serif;color:#adc0dd;margin-top:20px">Prefere começar diretamente? <a style="color:#b8d9ff;text-decoration:underline" href="mailto:angel@pixelinfinite.com.br?subject=Projeto%20Eidos">Entre em contato por e-mail.</a></p></aside>
  </div></section></div></div>`
 },
 "/privacidade":{
  title:"Privacidade e transparência",
  desc:"Como o site Eidos trata informações de navegação, dados do briefing e contato comercial.",
  body:`<section class="lp-hero"><div class="lp-container"><span class="lp-kicker">Transparência</span><h1>Privacidade<br><em>desde o começo.</em></h1><p>O site institucional Eidos evita coletar dados pessoais sem necessidade e dá controle sobre como você entra em contato.</p></div></section>
  <div class="lp-body"><div class="lp-container lp-privacy">
  <h2>Briefing e contato</h2><p>O formulário de briefing é processado no próprio navegador. O site não envia nome, empresa, objetivo ou orçamento ao servidor e não cria cadastro automaticamente. Se você optar por abrir seu aplicativo de e-mail, seu provedor enviará as informações ao endereço comercial indicado; se copiar o resumo, você decide onde compartilhá-lo.</p>
  <h2>Mensuração agregada</h2><p>O site pode registrar contagens agregadas de ações predefinidas (por exemplo, visita à página Web, clique em portfólio ou opção de enviar briefing). Esses eventos não contêm os textos do briefing, nome, telefone, e-mail, IP ou identificador persistente. Respeitamos sinais de não rastrear do navegador. A infraestrutura de hospedagem pode processar dados técnicos necessários para entrega e segurança da página.</p>
  <h2>Cookies e integrações</h2><p>O site institucional não usa cookies próprios para publicidade nem carrega o atendimento automatizado Maria ou o CRM Seraphim. As demonstrações de clientes e os destinos externos possuem políticas e operações independentes. Não habilitamos integrações comerciais ou rastreadores publicitários sem a revisão apropriada.</p>
  <h2>Contato</h2><p>Para solicitar informações sobre tratamento de dados e comunicações comerciais: <a style="color:#c9e0ff;text-decoration:underline" href="mailto:angel@pixelinfinite.com.br">angel@pixelinfinite.com.br</a>.</p>
  <p><small>Informação atualizada em 30/11/2026.</small></p></div></div>`
 }
 };
 return base[path]||null;
}

function publicPage(path,css,client){
 const item=subPage(path);
 if(!item)return null;
 return pageShell({path,...item},css,client);
}

function ogCover(){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="Eidos — Damos forma ao imaginado">
 <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#070b16"/><stop offset="1" stop-color="#15234f"/></linearGradient><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4db7ff"/><stop offset=".5" stop-color="#1388ff"/><stop offset="1" stop-color="#7a46ff"/></linearGradient></defs><rect width="1200" height="630" fill="url(#bg)"/>
 <g stroke="#ffffff" stroke-opacity=".06"><path d="M0 100H1200M0 200H1200M0 300H1200M0 400H1200M0 500H1200"/><path d="M100 0V630M200 0V630M300 0V630M400 0V630M500 0V630M600 0V630M700 0V630M800 0V630M900 0V630M1000 0V630M1100 0V630"/></g>
 <circle cx="945" cy="300" r="202" fill="none" stroke="#4db7ff" stroke-opacity=".2"/><circle cx="945" cy="300" r="165" fill="none" stroke="#7a46ff" stroke-opacity=".18"/>
 <g transform="translate(835 160) scale(3.8)"><path d="M18 12 34 4 58 16 41 25 18 15Z" fill="#4db7ff"/><path d="M18 14V49L35 59 58 46 41 38 18 48Z" fill="#7a46ff"/><path d="M18 29 42 17 58 26 36 40 18 31Z" fill="#1388ff"/><rect x="5" y="26" width="8" height="8" rx="1.5" fill="#1388ff"/></g>
 <text x="86" y="205" fill="#8bc3ff" font-size="22" font-family="sans-serif" letter-spacing="7">PIXEL INFINITE / ESTÚDIO</text>
 <text x="72" y="355" fill="#f4f7ff" font-size="128" font-weight="700" font-family="sans-serif" letter-spacing="8">EIDOS</text>
 <text x="85" y="426" fill="#bfd2f0" font-size="39" font-family="sans-serif">Damos forma ao imaginado.</text>
 <path d="M86 488H550" stroke="url(#g)" stroke-width="5" stroke-linecap="round"/>
 </svg>`;
}

function publicSitemap(){
 const urls=["/","/web","/ads","/cases/needtech","/privacidade"];
 return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(p=>'<url><loc>https://eidos.pixelinfinite.com.br'+p+'</loc></url>').join('')+'</urlset>';
}
export const renderEidosPage = path => publicPage(path,SITE_V3_CSS,SITE_V3_CLIENT);
export const renderEidosOg = ogCover;
export const renderEidosSitemap = publicSitemap;
