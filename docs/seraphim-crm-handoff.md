# Handoff para desenvolvimento do Seraphim CRM standalone

Trabalhe no repositório angelpixel41/Seraphim, branch master (confirmar branch atual antes de editar). Leia AGENTS.md, README.md, arquitetura, testes e os requisitos da Eidos em https://github.com/angelpixel41/Eidos/tree/main/docs (seraphim-crm.md e seraphim-crm-contract.md).

Objetivo: entregar Seraphim CRM standalone e integrado à suite de supply chain, com o mesmo código-base. Não criar outro repositório, não duplicar domínio CRM e não regredir a suite. Eidos é canal comercial e consumidor da API.

1. Auditar dependências e iniciar pela segurança. Corrigir fallback administrativo da sessão com token desconhecido, revisar todas as rotas/middlewares, RBAC no servidor e isolamento de tenant no PostgreSQL. Não expor dados reais nem executar migrations destrutivas.
2. Criar perfil de execução CRM-only, com UI, API, migrações, seeds mínimos, autenticação, usuários, permissões e cadastros necessários. O modo não pode exigir a instalação/execução de OMS, WMS, TMS ou outros módulos logísticos. Compartilhar componentes de plataforma, domínio e código com a suite.
3. Desacoplar o ciclo de oportunidades, vendedores, agenda, propostas e comissões. Marcar uma oportunidade ganha/perdida sem OMS. Quando OMS disponível e autorizado, permitir criar/vincular pedido por integração explícita e idempotente. Preservar fluxos integrados existentes; usar adaptadores e limites claros.
4. Implementar ingestão de leads conforme o contrato proposto da Eidos (ou documentar alteração compatível), credenciais por tenant, escopos, idempotência transacional, validação, atribuição e auditoria. WhatsApp deve ser opcional e não impedir funcionamento básico.
5. Preparar onboarding e habilitação posterior de módulos sem migrar o cliente para outro produto; não perder dados nem recriar cadastros. Definir licença/entitlements e administração seguros.
6. Testar build e instalação limpos de ambos os perfis; testes unitários, API e E2E de CRM-only e suite; negar token inválido, verificar acesso cross-tenant, replay, concorrência, indisponibilidade do OMS, integração Eidos e rollback. Usar dados sintéticos.
7. Documentar arquitetura, configuração, deploy, operação e contrato final. Entregar evidência de testes executados e pendências. Não publicar serviço inseguro; não usar GitHub Actions. Não modificar Eidos nem habilitar campanha.

Evidências iniciais (revalidar): src/pages/CRMPage.tsx; services/api/routes/crm/; services/api/routes/auth.ts (fallback administrativo); services/api/routes/index.ts; services/api/database.ts; db/schema.ts; tests/api.crm.test.js. No código lido, CRM compartilha PostgreSQL/servidor/auth e conversão depende da tabela orders. A UI contém conversão ainda sinalizada como futura. Não tratar existência de código como homologação.
