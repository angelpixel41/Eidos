# Consolidação de Workers — 08/12/2026

Worker canônico: `eidos`, com roteamento por hostname no `src/router.js`. Bocca, Eletroseg, Victoria Hanna e Eidos Stage migrados para o mesmo Worker; preservar os domínios anteriores. Os quatro Workers antigos foram excluídos após validação das páginas. O bucket `VICTORIA_MEDIA` existente é compartilhado por binding, sem migração de objetos. Os módulos Bocca e stage preservam o código implantado; os assets textuais da Eletroseg correspondem ao commit `0058e61b7251dbd8d7ca6d3e4b7ee6f7e2e5418f` do repositório original. Não recriar Workers de clientes ou stage. A configuração standalone de Victoria foi aposentada.

Sunamita permanece independente até migrar com segurança o secret BRIEFING_TOKEN e binding KV BRIEFINGS, preservando a URL privada e dados de briefing. NeedTech permanece independente.

Validação na Cloudflare: páginas iniciais de Bocca, Victoria Hanna e Eletroseg, e /preview/ de Eidos Stage retornaram o título esperado. Ainda executar npm test e QA ampliado no checkout antes de novo deploy. Nenhuma GitHub Action.
