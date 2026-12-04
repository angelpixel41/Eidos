# Eidos — revisão de linguagem, navegação e movimento

**Data:** 04/12/2026. **Repo:** angelpixel41/Eidos (main). **Site:** https://eidos.pixelinfinite.com.br/

## O que mudou
- Reescrita da home e páginas internas em português natural, com exemplos e serviços concretos.
- Menu superior com apenas Projetos, Serviços, Estúdio e CTA Pedir proposta. Removidos outros menus e blocos redundantes da home.
- Animações no hero geométrico, palavra em gradiente, faixa de palavras em movimento, spotlight de serviços e transição suave entre páginas.
- Galeria de conceitos com swipe no celular, scroll snap, contador e filtros; a NeedTech continua como case real, separada de conceitos não contratados.
- Melhorias responsivas, hover e toque, com adaptação a prefereência do usuário por movimento reduzido.
- Mesmos domínios e Worker; não houve GitHub Actions, alteração de DNS, nem mudança de módulos Maria/Seraphim.

## Ferramentas e limites
- MagicPath: tentativa de iniciar sessão bloqueada por cota externa esgotada (50/50); nenhuma criação foi concluída na plataforma.
- Animação implementada diretamente em CSS/JS nativos, com zero biblioteca adicional.
- Runtime QA: 18 verificações passaram (HTTP, rotas, cópia, navegação, motion, reduced-motion, swipe, projetos e isolamento de demos).
- Inspeção visual: desktop 1440×900 e mobile 390×844 pelo Cloudflare Browser Rendering.
- `npm test` local não foi executado nesta sessão; os testes específicos de conteúdo foram adicionados à suíte e o fluxo foi validado no Worker temporário.
- O ambiente temporário de QA deve ser excluído após confirmar a publicação.
 
## Release
- `eidos` — Cloudflare Workers upload bem-sucedido em 2026-12-04T11:35:14Z.
- Version id `7330165444f04aaca56459d8d4d2ed7c`.
- Não modificar os domínios de prospects ou NeedTech para qualquer correção futura.
