# Eidos — monorepo de sites e demonstrações

## Inventário (12 conceitos)

- **Legados:** Bocca (aguardando retorno do técnico), Criative (sem resposta), ImplaMaster, John Auto Center e Divas (abordagem não confirmada).
- **Novos leads:** PH Ar, Marmoraria Montes Claros, JL Vidros, FASTT CLEAN, Espaço Brenna Vilas Bôas, Jenni Studio de Beleza, Essência da Beleza Studio.
- **Excluídos:** Martins Móveis (já tem site), Imperium e Vitorino (recusaram); **NeedTech** é projeto pago, mantido fora.

## Código e rotas

- Site institucional pré-existente: `src/index.js` (NÃO remover).
- Protótipos e identidade por nicho: `src/demos.js`.
- Worker multiprojeto: `src/router.js` — `/preview/<slug>`, ou `https://<slug>.pixelinfinite.com.br/` quando DNS + Custom Domain estiverem associados ao mesmo Worker.
- Todos os protótipos exibem **demonstração não oficial**, não coletam nem enviam informações e têm `noindex` e `robots.txt` que proíbe rastreamento.
- Os arquivos de origem nos repositórios satélite continham só README; mantidos em `legacy/README-*.md` para evitar perda de histórico documental.

## Comandos

```bash
npm install
npm test
npm run dev
npm run deploy
```

Atenção: `npm run deploy` publica o Worker de produção `eidos`. Valide em ambiente de laboratório antes. Não há GitHub Actions.

## DNS / Cloudflare

Em 25/11/2026, o Worker `eidos` recebeu 17 novos Custom Domains (todos os projetos, exceto `bocca`, que mantém Worker próprio). O antigo endereço da Criative `criative-ambientes.pixelinfinite.com.br` continua no projeto Pages existente, e o novo `criative.pixelinfinite.com.br` aponta para Eidos. Os conceitos permanecem identificados como **não oficiais** e `noindex`. Validar prospect (razão social, existência, existência de site próprio) antes de contato comercial. O ambiente de validação `eidos-stage.pixelinfinite.com.br` é um Worker separado.

## Migração final GitHub

O conector atual não oferece criação/renomeação/exclusão de repositórios. Usar `angelpixel41/pageflow` como base canônica para manter todo histórico; em GitHub → Settings → General → Repository name → digitar `Eidos`. Depois de confirmar migração e revisão do histórico, os cinco repositórios satélite (que continham somente README) podem ser deletados manualmente em Settings → Danger Zone; a exclusão não é feita por este código.

## Atualização 29/11/2026 — perfis individuais descartados

Os seis cadastros profissionais divulgados por nomes pessoais foram removidos do catálogo e da prospecção ativa por solicitação do proprietário da Eidos: jhulia-alves, gabriela-candido, laicia-costa, sara-barros, henrique-lopes, fabyanne-braz. URLs correspondentes devem ser removidas de Cloudflare Custom Domains. Não recriar nem priorizar esses prospects sem nova autorização explícita.
