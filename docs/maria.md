# Maria — Eidos | implementação inicial, não homologada

Decisão de 30/11/2026: nome comercial único Maria (anteriormente Íris), GPT-OSS 20B (openai/gpt-oss-20b) pela Groq, nenhuma hospedagem local, backend independente no mesmo monorepo Eidos. Não usar GitHub Actions. Não modificar site institucional, demos, DNS, Worker existente ou CRM.

## Operação
- Workers, D1 e Queues; assinatura HMAC dos webhooks Meta, conexão por conta autorizada, sem intermediário, sem disparos de marketing, sem templates pagos automáticos; janela conservadora de 23h.
- Cadastro de tenant, canal e limites via operador Eidos; painel administrativo inicial /admin e API autenticada por token exclusivo de tenant. Segredos jamais em Git. Não aceitar tenant do corpo nem usar credenciais compartilhadas entre clientes.
- Fluxo: persistência com chave idempotente, fila com referência opaca, processamento serial inicial, histórico de até oito interações, busca lexical em até 500 fatos aprovados, Groq com saída estruturada, renderização determinística de fatos e perguntas. Nenhum preço/prazo/agenda gerado livremente. Saudações, agradecimentos e solicitações de interrupção/humano não consomem tokens.
- Raciocínio low; segunda tentativa medium apenas se decisão inválida. Falhas, limite ou ausência de conhecimento encaminham à equipe. Não prometer atendimento sem erros. Seleção errada de um fato aprovado ainda é possível; homologação é obrigatória.
- Entrega ambígua vira unknown e bloqueia automação da conversa. Não reenviar automaticamente. Cron recupera eventos pendentes e marca processamento abandonado. Humanos precisam acompanhar a fila administrativa e confirmar entrega no canal.
- Orçamento em microdólares: monthly_limit=5000000 equivale a US$5; reserva conservadora de 11000 antes de cada chamada, reconciliada com usage retornado pela Groq (US$0,075/1M entrada, US$0,30/1M saída). Falha conserva reserva. Atualizar valores e limites após mudança de tarifa. reply_limit conta tentativas, inclusive regras locais; não faturar clientes por este contador até conciliação comercial.
- O custo real inclui raciocínio, chamadas repetidas, tarifas Meta, infraestrutura, suporte e impostos. Sem cobrança automática ou assinatura ativada.
- Dados de conversa são pessoais: acesso por tenant, não registrar payloads/secrets em logs. Antes de uso real, homologar política de retenção, exportação, exclusão e auditoria operacional; avaliar DPA/Groq e LGPD. Não usar dados de clientes para treinamento sem autorização e base legal.
- Opt-out bloqueia novas respostas automáticas; reativação depende de opt-in comprovado e intervenção controlada.

## Rodar localmente (Node 22+)
npm test
cp services/maria/wrangler.example.jsonc services/maria/wrangler.jsonc
# preencher database_id real antes de qualquer deploy; manter IRIS_LIVE=false
npx wrangler d1 execute eidos-iris --local --file services/maria/schema.sql --config services/maria/wrangler.jsonc
npx wrangler dev --config services/maria/wrangler.jsonc

Provisionar D1, filas inbox/dlq e os segredos GROQ_API_KEY, META_APP_SECRET, META_VERIFY_TOKEN, META_CHANNEL_TOKENS (JSON de tenant:canal:account -> token), IRIS_ADMIN_TOKENS (JSON tenant -> token aleatório de pelo menos 32 bytes). Não cadastrar dados reais no teste. Conferir versão Graph e permissões Instagram Login/WhatsApp Cloud API antes de qualquer ativação. Configurar assinatura e URL /webhooks/meta. Não usar API não oficial em produção. /health não contém segredos.

## Administração
Bearer por tenant. GET /api/admin/overview, /knowledge, /events; POST /api/admin/knowledge (id,title,answer,active), /mode (channel,account,sender,mode). Cadastro inicial via SQL com binds e operador autorizado. Eventos incluem PII; somente pessoa autorizada. Atendimento humano ocorre pelo canal autorizado após handoff; inbox com envio manual disponível no painel após habilitação do canal.

## Próximos gates
1. Testes de integração D1/Queues/concorrência, assinatura e entrega Meta em sandbox, validar formatos Groq com chave real e comportamento em PT-BR com corpus adversarial.
2. Evoluir painel administrativo para RBAC, onboarding/OAuth Meta, rotação de segredos, gestão de operadores, rate limit, alertas, política de retenção e exclusão, revisão de segurança e LGPD.
3. Ferramentas reais de agenda, catálogo dinâmico e Seraphim CRM por API autenticada, sem CRM paralelo, após contrato homologado. Não declarar agendamento concluído sem confirmação real. Pedidos de ação fora da agenda local ou do cadastro CRM explícito são encaminhados a humanos. Mídias também são encaminhadas.
4. Cobrança, franquias, exportação, testes de carga e análise de margem; ativar somente após homologação e autorização. Nenhum gasto/deploy automático.
5. Futuro: RAG semântico, alta escala e fallback homologado. Não treinar modelo com conversas de clientes por padrão.

Referências: https://console.groq.com/docs/model/openai/gpt-oss-20b ; https://console.groq.com/docs/structured-outputs ; https://developers.cloudflare.com/queues/ ; https://developers.facebook.com/documentation/business-messaging/instagram-messaging/

## Complementos implementados (não testados)
- Integração Seraphim CRM standalone via endpoint já existente /api/v1/crm/leads; fonte other e UTM whatsapp/instagram (enum real do Seraphim). Credenciais exclusivas por empresa; secret IRIS_CRM_CONFIG = JSON tenant -> {enabled:true,origin:"https://host-da-instancia/",token:"token"}; IRIS_CRM_LIVE=true apenas após homologação. Sem CRM paralelo: outbox operacional, idempotência, tentativas com backoff, cadastro somente com autorização explícita do consumidor. Uma oportunidade por contato/canal nesta versão; novos ciclos são tratados pela equipe. Não declarar sucesso sem 200/201 e lead_id. CRM exige banco exclusivo por empresa.
- Agenda própria de um recurso por empresa; slots cadastrados por operador, reserva atômica após oferta e confirmação explícita; horário Brasília. Não sincroniza calendários externos; cancelamento de reserva confirmada exige operador. Nenhuma disponibilidade é inventada.
- API administrativa GET slots/crm/billing/audit; POST slots (id,label,starts,ends em epoch ms), slot-cancel (id), billing (period,amount_cents,status,reference), privacy-export (channel,account,sender), privacy-delete (mesmos campos + confirm:true). Faturamento é registro manual, não débito automático; configurar preços/provedor antes de cobrar. Exportação limitada a 10000 eventos; exclusão mantém identificador de supressão e exige conciliar registros externos/pendentes. Retenção de conteúdo padrão 90 dias, configurável 30–365. Backups e dados na Meta/Seraphim precisam de política própria.
- Para bancos existentes, aplicar services/maria/migrations/0002_operations.sql antes do deploy. Instalação nova: schema.sql inclui as tabelas. Não ativar canais/CRM sem permissões e autorização. Testes não executados por solicitação. Sem mudança em DNS, nenhum deploy nem cobrança automática.

### Operação administrativa complementar
Painel /admin inclui agenda, CRM, registro financeiro, atendimento manual e privacidade. Secret IRIS_OPERATOR_TOKENS é JSON tenant -> [{role:"viewer"|"operator"|"admin",token:"..."}]; tokens únicos e de alta entropia, rotacionáveis por operador de infraestrutura. Admin legado continua permitido. O painel não guarda tokens em localStorage. Viewer não acessa mensagens. Admin exclusivo para exclusão, exportação, auditoria e atualização financeira. Resposta humana requer modo humano, canal ativo e janela válida, com registro de envio; não reenviar entrega ambígua sem verificar no canal. Para banco existente aplicar também migrations/0003_manual.sql. Supressão opt-out evita nova ingestão. Exclusão de CRM aceito exige confirmação administrativa de exclusão externa (não apaga automaticamente o Seraphim); eventos de envio pendentes impedem exclusão. Onboarding Meta permanece manual, por credenciais autorizadas, e não houve autorização para contratar provedor financeiro ou cobrar clientes automaticamente.

### Cobrança recorrente opcional (Stripe Billing)
Código de conciliação automática de faturas por webhook assinado /webhooks/stripe, com tolerância de 5 min e cadastro explícito do customer por tenant. Não cria assinatura, preço, débito ou checkout. Para usar cobrança recorrente, Eidos deve configurar Stripe Billing externamente após aprovação de preço, método e cliente; ativar IRIS_STRIPE_LIVE, configurar STRIPE_WEBHOOK_SECRET e IRIS_STRIPE_CUSTOMERS (JSON tenant -> {customer:"cus_...",livemode:false|true}), eventos invoice.finalized, invoice.paid, invoice.payment_failed, invoice.voided. Aplicar migrations/0004_stripe.sql. Valores em centavos BRL; painel distingue registros manuais e faturas Stripe. Não suspende clientes automaticamente, nem deduz cobrança das tarifas de Meta. O webhook não substitui a validação fiscal/financeira.

## Nome comercial e compatibilidade
Maria é o nome único do produto Eidos, inclusive na saudação, instruções do modelo e painel. O código canônico fica em services/maria/. Por compatibilidade operacional, os identificadores internos históricos eidos-iris (Worker, D1 e filas), IRIS_* (variáveis e secrets), iris_* (tabelas), prefixo iris- de IDs de eventos CRM e campo service=iris em /health permanecem estáveis. O health também expõe product=Maria. Novos leads usam utm_medium=maria; registros anteriores não são reescritos. O modelo e provedor continuam GPT-OSS 20B via Groq. Nenhuma migração de dados ou troca de infraestrutura é necessária pelo rebranding.
