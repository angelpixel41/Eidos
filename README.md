# Eidos — Pixel Infinite

**Eidos** é a agência de presença digital, tecnologia e performance da Pixel Infinite. **Damos forma ao imaginado.**

- Site institucional: https://eidos.pixelinfinite.com.br/
- Catálogo interno de conceitos (não oficial): https://eidos.pixelinfinite.com.br/preview
- Repositório canônico atual: https://github.com/angelpixel41/Eidos
- Branch principal: `main`
- Cloudflare Worker: `eidos` (um Worker roteia 12 conceitos e o site institucional)
- Deploy: Cloudflare Workers, sem GitHub Actions

## Frentes comerciais

| Frente | Oferta |
| --- | --- |
| Eidos Web | Sites, landing pages, e-commerce, domínio, hospedagem e manutenção |
| Eidos Ads | Gestão de Meta Ads e Google Ads, mensuração, criativos e otimização |
| Eidos Creative | Identidade visual, interfaces, criativos e conteúdo com IA |
| Eidos Automation | Integrações, automação comercial e CRM Seraphim (sujeito à homologação) |

Prioridade inicial: Web e Ads. Gestão mensal e verba de mídia são separadas; não garantir vendas nem iniciar gastos sem autorização. Creative e Automation são complementares, mediante escopo e validação.

O Seraphim é o projeto canônico de CRM; não criar outro CRM no Eidos. Será oferecido como **Seraphim CRM standalone**, integrável à suite de supply chain, após homologação. Veja [plano de expansão](docs/expansao-digital.md), [preparação comercial e técnica](docs/seraphim-crm.md), [contrato proposto](docs/seraphim-crm-contract.md) e [handoff para Seraphim](docs/seraphim-crm-handoff.md).

## Eidos 3.0 — experiência comercial

Páginas institucionais:
- [Início](https://eidos.pixelinfinite.com.br/) — identidade, CTA e portfólio segmentado.
- [Web](https://eidos.pixelinfinite.com.br/web) — sites, landing pages, manutenção e UX.
- [Ads](https://eidos.pixelinfinite.com.br/ads) — Meta Ads e Google Ads sem promessas de resultado.
- [Case NeedTech](https://eidos.pixelinfinite.com.br/cases/needtech) — projeto real, sem dados operacionais ou números inventados.
- [Briefing](https://eidos.pixelinfinite.com.br/briefing) — formulário local, resumo para e-mail/cópia. Não persiste dados de leads.
- [Privacidade](https://eidos.pixelinfinite.com.br/privacidade).

Galeria de portfólio com filtros por setor, alternância de visualização ilustrativa desktop/mobile e marcação clara de projetos de clientes versus demonstrações. A galeria não usa capturas falsas de sites.

**Mensuração:** Cloudflare Web Analytics manual exclusivamente no institucional (site tag `0c1ae67f0e824f078c704f045b3ece6f`; não instalar automaticamente em outros subdomínios). Métricas de páginas e Web Vitals sem cookies. Eventos pré-definidos e sem PII são aceitos em `POST /events` e registrados apenas pelos nomes nos Workers Logs, pois o Analytics Engine está desabilitado na conta. Ativação posterior do dataset opcional depende de autorização, revisão e configuração da conta. Não armazenar respostas do briefing.

**Integrações:** Maria (antiga Íris) e Seraphim CRM seguem **não homologadas** e não possuem rotas públicas no Eidos. Consultar `src/integrations/launch-gates.js` e [plano de entrega](docs/plan-site-eidos-3.md).

Arquivos: `src/site-v3-{home,pages,styles,client,og,analytics}.js`, `tests/site-v3.test.mjs`. Projeto continua com Worker `eidos` e roteamento `src/router.js`.

## Inventário de demonstrações

Os conceitos são **propostas de design**, não representam contratação, autorização nem conteúdo verificado do estabelecimento. A interface de cada site deve ter acabamento de produto final, sem faixas ou textos de demonstração ou promoção da Eidos. A classificação de prospect fica no catálogo institucional e nos registros internos. As rotas não recebem envios de formulários, não coletam dados, não incluem depoimentos fictícios e usam `noindex`. Antes de utilizar comercialmente, confirmar se o negócio existe, se não tem site e se a abordagem é apropriada.

| Projeto | Subdomínio / preview | Situação |
| --- | --- | --- |
| Bocca Odontologia | https://bocca.pixelinfinite.com.br/ (Worker original) · https://eidos.pixelinfinite.com.br/preview/bocca | Abordado, aguardando |
| Criative Ambientes | https://criative.pixelinfinite.com.br/ · site anterior https://criative-ambientes.pixelinfinite.com.br/ | Abordado, sem resposta |
| ImplaMaster | https://implamaster.pixelinfinite.com.br/ | Abordagem não confirmada |
| John Auto Center | https://john-auto.pixelinfinite.com.br/ | Abordagem não confirmada |
| Divas | https://divas.pixelinfinite.com.br/ | Abordagem não confirmada |
| PH Ar Condicionado | https://ph-ar.pixelinfinite.com.br/ | Novo prospect |
| Marmoraria Montes Claros | https://marmoraria-montes-claros.pixelinfinite.com.br/ | Novo prospect |
| JL Vidros | https://jl-vidros.pixelinfinite.com.br/ | Novo prospect |
| FASTT CLEAN | https://fastt-clean.pixelinfinite.com.br/ | Novo prospect |
| Espaço Brenna Vilas Bôas | https://brenna-vilas-boas.pixelinfinite.com.br/ | Novo prospect |
| Jenni Studio | https://jenni-studio.pixelinfinite.com.br/ | Prospect pendente de validação |
| Essência da Beleza | https://essencia-beleza.pixelinfinite.com.br/ | Prospect pendente de validação |

**NeedTech** é um cliente pagante com projeto independente no repositório `angelpixel41/NeedTech`; está apenas vinculado ao portfólio por https://needtechdf.com.br/. **Martins Móveis Planejados foi excluída** da prospecção (já possui site próprio).


## Atualização de linguagem e movimento — 04/12/2026

A identidade visual Eidos/Pixel Infinite foi preservada, com revisão de tom: menos jargões e slogans genéricos, mais clareza sobre sites, anúncios e atendimento.

- Home: navegação enxuta (**Projetos · Serviços · Estúdio · Pedir proposta**), texto de apresentação direto e retirada de duas seções repetitivas.
- Experiência visual: animações originais sem dependências externas (faixa de tipografia em movimento, movimento geométrico no hero, spotlight em serviços, transições entre páginas, progressão de scroll, efeitos de portfólio).
- Celular: layout e CTAs preservados, galeria horizontal com gesto de swipe e scroll snap.
- Acessibilidade: animações respeitam `prefers-reduced-motion`; menus e links mantêm navegação por teclado.
- Páginas internas Web, Ads, NeedTech, briefing e privacidade com textos ajustados.
- Arquivos: `src/site-v4-motion.js`, `src/site-v3-home.js`, `src/site-v3-pages.js`, `src/index.js`, `src/site-v3-styles.js`, `tests/site-v3.test.mjs`.
- Publicado no Worker `eidos` em 04/12/2026. Versão Cloudflare: `7330165444f04aaca56459d8d4d2ed7c`.
- QA no Worker temporário: 18/18 verificações funcionais aprovadas, com captura renderizada em desktop e mobile.
- O MagicPath foi invocado, mas recusou a sessão por cota de chamadas externas esgotada; as animações foram feitas com CSS/JavaScript nativos, sem API ou cobrança adicional.

As demonstrações de clientes e os domínios vinculados não foram modificados. Maria e Seraphim permanecem isolados e sem homologação comercial.

## Código

- `src/index.js`: site institucional preexistente, preservado.
- `src/demos.js`: metadados e layouts de todas as demonstrações, por nicho.
- `src/router.js`: roteamento por hostname e `/preview/<slug>`.
- `legacy/`: cópias dos cinco READMEs dos repositórios satélites antes da consolidação.
- `AGENTS.md`: regras para Codex e colaboradores.
- `docs/monorepo.md`: guia arquitetural, migração e segurança.
- `src/integrations/seraphim-crm.js`: adaptador server-to-server proposto, desativado por padrão e não conectado a rotas públicas.
- `tests/seraphim-crm.test.mjs`: testes unitários do adaptador com rede simulada.
- `tests/demos.test.mjs`: testes de rotas, segurança e renderização.
- `tests/site-v3.test.mjs`: rotas comerciais, portfólio, segurança, SEO, privacidade e telemetria.

```sh
npm install
npm test
npm run dev
npm run deploy
```

Atenção: `npm run deploy` atualiza o Worker de produção `eidos`. Antes de publicar, executar os testes e conferir o site institucional. Para correções de DNS ou rollback, consultar a Cloudflare. As associações de Custom Domains foram configuradas diretamente na Cloudflare em 25/11/2026.

## Histórico de consolidação

O repositório canônico atual é `angelpixel41/Eidos`, anteriormente PageFlow. Os cinco repositórios satélites foram excluídos após a consolidação. Não excluir `NeedTech`.

Veja [instruções para renomear e limpar os repositórios](docs/github-migration.md).
