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

## Inventário de demonstrações

Os conceitos são **propostas de design**, não representam contratação, autorização nem conteúdo verificado do estabelecimento. As rotas não recebem formulários, não coletam dados, não incluem depoimentos fictícios e usam `noindex`. Antes de utilizar comercialmente, confirmar se o negócio existe, se não tem site e se a abordagem é apropriada.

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
