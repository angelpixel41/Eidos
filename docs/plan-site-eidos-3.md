# Eidos 3.0 — site institucional, conversão e portfólio

**Data:** 30/11/2026. **Repositório:** `angelpixel41/Eidos`, branch `main`. **Worker:** `eidos`. **Sem GitHub Actions**.

## Escopo aprovado
1. Home: mensagem explícita Web + Ads, CTA primário para briefing, secundário para portfólio, hero refinado e acessível.
2. Portfólio: separar **NeedTech (trabalho comercial publicado)** de **conceitos não oficiais** (Bocca, Criative, Brenna, FASTT CLEAN). Sem métricas, depoimentos, afiliações ou imagens falsas. Demos permanecem no roteador legado e seguem `noindex`.
3. Case NeedTech em `/cases/needtech`: contexto, solução, site, acompanhamento de OS e integração Bling; sem copiar o código de `angelpixel41/NeedTech`, sem revelar dados privados ou inventar resultados.
4. Página de briefing em `/briefing`: campos opcionais, consentimento informado, resumo gerado no próprio navegador, envio **deliberado** por e-mail via `mailto:` e opção de copiar. Sem armazenamento, backend de leads ou CRM não homologado.
5. Página `/web`: escopo, processo, entregáveis, manutenção, SEO técnico e contato.
6. Página `/ads`: Meta/Google Ads, estratégia, mensuração e acompanhamento; mídia paga à parte; sem promessa de performance nem gastos automáticos.
7. SEO: títulos únicos, description, canonical, OG/Twitter preview, JSON-LD compatível e sitemap. Preservar `/preview` e os subdomínios com `noindex`.
8. Mensuração: eventos **agregados sem PII**, com nomes predefinidos para clique em CTA, navegação e início do briefing. Usar Cloudflare Web Analytics manual no site institucional para visitas/Web Vitals. Analytics Engine foi tentado, mas a conta não o habilitou (erro 10089), portanto o binding NÃO é publicado; até autorização, eventos permitidos são registrados somente por nome nos Workers Logs (sem PII). Respeitar DNT/GPC e não instalar beacon nos conceitos.
9. Integrações: **Maria** (antiga Íris) e Seraphim CRM continuam **não homologados e fora das rotas públicas**. Preparar gates/contratos e oferecer contato humano. Não criar CRM duplicado.

## Limites
- Manter domínio `eidos.pixelinfinite.com.br`, Worker, branch, demais hosts de demo e marca Pixel Infinite.
- `src/router.js`: aceitar POST somente para telemetria institucional, preservando políticas de host e métodos nas demos.
- Não alterar DNS, não habilitar fluxos financeiros, webhooks ou integração de dados reais, não usar GitHub Actions.
- Responsive, contraste, acessibilidade, `prefers-reduced-motion`, fallback sem JS.

## Testes e release
- Validar testes existentes e novos: home, páginas, SEO, event API, limites de POST, `noindex`, safe preview e contrato Maria/Seraphim desabilitado.
- Fazer publicação manual via Cloudflare no Worker existente, mantendo módulos/roteamento, usando a fonte de `main`.
- Validar conteúdo no domínio público em desktop e mobile, incluindo formulário apenas local e isolamento dos subdomínios.
- Registrar commit e divergências operacionais se houver bloqueio de testes ou deploy.

## Critério de aceite
Site comercial com Web/Ads + contato real por e-mail, portfólio ético, case acessível, captura zero de dados de formulário, medição de interações agregadas, nenhuma rota pública de Maria/Seraphim, domínio/Worker intactos e demos isoladas.
