# Eidos — roadmap institucional

## 04/12/2026 — Atualização visual publicada
- Linguagem institucional revisada para texto comercial humano, direto e verificável.
- Menus enxutos, duplicações eliminadas e CTA de proposta mantido.
- Faixa tipográfica animada, transições de páginas, efeitos no hero e nos serviços, indicador de scroll e galeria com swipe mobile.
- Movimento reduzido respeitado; compatibilidade sem JavaScript de animação preservada.
- Teste de QA no runtime Cloudflare: 18/18; screenshots desktop e mobile verificadas.
- MagicPath sem cota externa; animações autorais em CSS/JS, sem biblioteca paga.
- Publicação Cloudflare Worker `eidos`, version id `7330165444f04aaca56459d8d4d2ed7c`.

 (30/11/2026)

## Concluído no código — versão 3.0
- Reforço de proposta comercial e CTAs: sites, anúncios e briefing.
- Portfólio com NeedTech como trabalho real publicado; Bocca, Criative, FASTT CLEAN e Brenna com aviso de conceito não oficial.
- Galeria de conceitos com filtros por nicho e alternância desktop/mobile **ilustrativa**.
- Case NeedTech, com descrição real do site e integração Bling sem métricas fictícias.
- Landing pages `/web` e `/ads`.
- Briefing local e contato explícito por e-mail, sem persistência ou CRM.
- Privacidade, sitemap, metadados sociais, imagem PNG de compartilhamento e JSON-LD.
- Cloudflare Web Analytics configurado sem auto-injeção (somente institucional), além de eventos predefinidos anonimizados nos Workers Logs.
- Gate Maria (antiga Íris) e CRM Seraphim registrado como **não homologado**, sem rotas públicas.
- Testes de rotas e segurança automatizados no repositório e execução de QA no runtime Cloudflare.

## Dependências futuras
1. Homologar Maria separadamente: autenticação dos tenants, assinatura Meta, custeio, fila, limites de segurança, atendimento humano, testes reais.
2. Homologar Seraphim CRM-only isolado: RBAC por tenant, migrações, recuperação, API versionada e integração sintética antes de habilitar ao público.
3. Se autorizado, habilitar Analytics Engine no painel Cloudflare e substituir fallback de logs por consultas agregadas por evento.
4. Validar Web Vitals em tráfego real, consentimento/privacidade, navegação por teclado, screen readers e dispositivos físicos.
5. Melhorar cases reais com resultados **auditados e autorizados**; fotos reais somente mediante autorização.
6. Revisar regularmente domínios públicos e demos não oficiais; manter `noindex`.
7. Não habilitar campanha, gasto ou pixel de anúncios sem autorização do cliente.

## Operação
- Repo `angelpixel41/Eidos` · branch `main` · Worker `eidos`.
- Custom domain `eidos.pixelinfinite.com.br` preservado; todas as demos no mesmo roteador com isolamento.
- Nenhum GitHub Actions; publicação manual e validação.
- [Plano completo](plan-site-eidos-3.md).
