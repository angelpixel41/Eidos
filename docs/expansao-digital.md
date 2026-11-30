# Expansão Eidos — Digital Growth & Technology

Decisão aprovada em 29/11/2026: ampliar a divisão da Pixel Infinite de web design para presença digital, tecnologia e performance. Preservar nome, marca, domínio e repositório. Slogan existente: Damos forma ao imaginado.

## Portfólio e receita
- Web: sites institucionais, landing pages, e-commerce, domínio, hospedagem e manutenção; projeto ou assinatura.
- Ads: planejamento, configuração, gestão mensal de Meta Ads e Google Ads, otimização, remarketing quando elegível, mensuração e relatórios. Verba de mídia separada e paga pelo cliente.
- Creative: identidade visual, UX/UI, criativos e produção de conteúdo com IA; pacotes ou mensalidade.
- Automation: integrações de atendimento, WhatsApp e CRM; implantação e assinatura conforme escopo e homologação.

Priorizar Web + Ads. Preços e orçamento mínimo permanecem em aberto. Não prometer vendas, ROAS ou volume de leads. Não iniciar campanha ou gasto sem aprovação expressa.

## Reutilização do ecossistema
| Projeto | Responsabilidade |
| --- | --- |
| Eidos | Comercialização, presença digital, gestão de campanhas, implementação de integrações e relacionamento com clientes |
| Seraphim | CRM canônico: contas, contatos, oportunidades, funil, tarefas, interações, propostas e estrutura de WhatsApp |
| Phanes | Potencial motor audiovisual para criativos; usar apenas após validar capacidade e disponibilidade |
| Thoth | Potencial reaproveitamento de componentes de automação/relay, sem compartilhar dados pessoais entre clientes |
| sunamita | Piloto de Web + Ads; preservar repositório e briefing próprios |
| NeedTech | Projeto pagante independente; não migrar nem duplicar |

Evidência do CRM Seraphim: [frontend](https://github.com/angelpixel41/Seraphim/blob/master/src/pages/CRMPage.tsx), [API](https://github.com/angelpixel41/Seraphim/tree/master/services/api/routes/crm), [schema](https://github.com/angelpixel41/Seraphim/blob/master/db/schema.ts) e [testes](https://github.com/angelpixel41/Seraphim/blob/master/tests/api.crm.test.js). Existência de código não comprova operação em produção. Validar módulos independentes, autenticação, RBAC, isolamento por tenant, licenciamento, dados e testes de integração. Não criar CRM paralelo. Recursos genéricos evoluem no Seraphim; Eidos consome API e não escreve diretamente no banco do CRM.

## Roadmap
- P0: atualizar institucional e documentação; organizar catálogo e propostas, sem alterar identidade visual.
- P1: piloto Sunamita, condicionado à aprovação de briefing, oferta, políticas publicitárias, criativos e verba. Contas e ativos pertencem à cliente. Configurar rastreamento somente após aprovação e verificação de privacidade.
- P2: validar eventos de conversão, UTMs e parâmetros de atribuição, relatório mensal com investimento, CTR, CPC, CPL, leads qualificados e vendas confirmadas quando disponíveis. Distinguir dados de plataformas e dados comerciais.
- P3: homologar Seraphim CRM standalone, com possibilidade de integração opcional à supply chain, via tenant isolado, mapeamento idempotente de leads, acesso mínimo, registro de falhas e deduplicação; testar sem dados reais. Somente após validação comercializar como funcional. Ver [preparação Eidos](seraphim-crm.md), [contrato](seraphim-crm-contract.md) e [handoff](seraphim-crm-handoff.md).
- P4: avaliar automação de WhatsApp com canal autorizado, reaproveitamento audiovisual e expansão para novos clientes.

## Operação
Separar honorários e mídia, definir entregáveis, limites de revisões, frequência de relatórios e responsabilidades. Respeitar privacidade, LGPD, opt-out e políticas de anúncios. Não inserir pixels nem coleta de leads em demos não oficiais. Publicação do institucional exige testes e verificação visual; preservar rotas e demos.
