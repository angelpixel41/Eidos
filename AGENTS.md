# AGENTS.md — Eidos (Pixel Infinite)

- Este é o monorepo canônico da divisão Eidos, branch padrão `main`. Não usar GitHub Actions.
- NeedTech é cliente pagante e permanece em repositório independente; incluir somente link no portfólio, nunca copiar código privado do produto.
- Todas as páginas de prospects são conceitos não oficiais. Exibir aviso visível em todas as páginas, bloquear indexação e nunca inventar avaliação, portfólio, foto real, parceria, endereço, certificação ou preço de um prospect.
- Adicionar novos clientes ao catálogo `src/demos.js`; indicar status comercial e verificação das fontes. A publicação pública de domínios depende de validação de identidade e revisão humana.
- `src/index.js` é o site institucional existente, preservado; `src/router.js` faz roteamento por hostname e `/preview/:slug`.
- Qualquer mudança em roteamento deve rodar `npm test` antes do deploy na Cloudflare; testar pelo menos o portal Eidos, 1 demo por nicho, acessibilidade e mobile.
- Não declarar uma demo como projeto contratado. NeedTech é a exceção que pode ser apresentada como projeto real, com site original externo.
- Não tocar nas zonas DNS ou Workers de produção não relacionados sem validação de impactos e rollback.
- Evitar deploy automático de todos os sites quando somente um prospect mudar; usar Workers Builds/controles da Cloudflare, sem GitHub Actions.

## Expansão comercial — 29/11/2026

- Eidos é a agência de presença digital, tecnologia e performance da Pixel Infinite; manter identidade visual e o monorepo existente.
- Frentes: Web, Ads, Creative e Automation. Priorizar Web e Ads; não apresentar integrações ainda não homologadas como disponíveis em produção.
- CRM canônico: `angelpixel41/Seraphim`. Proibido criar CRM paralelo, duplicar entidades comerciais ou copiar seu backend para Eidos. Integrar por API autenticada após validar isolamento de tenants, permissões e contratos. Evoluir recursos genéricos no Seraphim.
- Reaproveitar Phanes e Thoth apenas quando houver capacidade validada, sem duplicar motores ou infraestrutura. Projetos de clientes existentes permanecem separados.
- Contas de anúncios, orçamento, cobrança, ativos e dados devem pertencer ao cliente; nenhuma campanha ou despesa sem autorização. Relatórios distinguem leads de vendas, sem promessa de desempenho. Tratamento de dados e rastreamento exigem base legal, transparência e controles de acesso.
- Para novos serviços e mudanças no institucional, manter catálogo, site e documentação consistentes; testar antes de publicar.

## Seraphim CRM standalone
- Seguir docs/seraphim-crm.md e docs/seraphim-crm-contract.md. Desenvolvimento do CRM-only e integrações supply chain ocorre no Seraphim; Eidos é canal comercial e consumidor da API.
- Não conectar o adaptador a formulários públicos nem habilitar tráfego real antes de homologação documentada, autorização e revisão de segurança. Instância server-side por tenant; nunca expor credenciais no cliente. O contrato é proposto, não API publicada.
- Não vender CRM como disponível antes dos gates de lançamento. Manter oferta independente de Ads e permitir habilitar supply chain no Seraphim sem duplicar cadastros.
