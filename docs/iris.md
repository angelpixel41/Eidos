# Íris — Eidos | implementação inicial, não homologada

Decisão: nome único Íris, GPT-OSS 20B (openai/gpt-oss-20b) pela Groq, nenhuma hospedagem local, backend independente no mesmo monorepo Eidos. Não usar GitHub Actions. Não modificar site institucional, demos, DNS, Worker existente ou CRM.

## Operação
- Workers, D1 e Queues; assinatura HMAC dos webhooks Meta, conexão por conta autorizada, sem intermediário, sem disparos de marketing, sem templates pagos automáticos; janela conservadora de 23h.
- Cadastro de tenant, canal e limites via operador Eidos; painel administrativo inicial /admin e API autenticada por token exclusivo de tenant. Segredos jamais em Git. Não aceitar tenant do corpo nem usar credenciais compartilhadas entre clientes.
- Fluxo: persistência com chave idempotente, fila com referência opaca, processamento serial inicial, histórico de até oito interações, busca lexical em até 500 fatos aprovados, Groq com saída estruturada, renderização determinística de fatos e perguntas. Nenhum preço/prazo/agenda gerado livremente. Saudações, agradecimentos e solicitações de interrupção/humano não consomem tokens.
- Raciocínio low; segunda tentativa medium apenas se decisão inválida. Falhas, limite ou ausência de conhecimento encaminham à equipe. Não prometer atendimento sem erros. Seleção errada de um fato aprovado ainda é possível; homologação é obrigatória.
- Entrega ambígua vira unknown e bloqueia automação da conversa. Não reenviar automaticamente. Cron recupera eventos pendentes e marca processamento abandonado. Humanos precisam acompanhar a fila administrativa e confirmar entrega no canal.
- Orçamento em microdólares: monthly_limit=5000000 equivale a US$5; reserva conservadora de 11000 antes de cada chamada, reconciliada com usage retornado pela Groq (US$0,075/1M entrada, US$0,30/1M saída). Falha conserva reserva. Atualizar valores e limites após mudança de tarifa. reply_limit conta tentativas, inclusive regras locais; não faturar clientes por este contador até conciliação comercial.
- O custo real inclui raciocínio, chamadas repetidas, tarifas Meta, infraestrutura, suporte e impostos. Sem cobrança automática ou assinatura ativada.
- Dados de conversa são pessoais: acesso por tenant, não registrar payloads/secrets em logs. Antes de uso real, implementar política de retenção, exportação, exclusão e auditoria operacional; avaliar DPA/Groq e LGPD. Não usar dados de clientes para treinamento sem autorização e base legal.
- Opt-out bloqueia novas respostas automáticas; reativação depende de opt-in comprovado e intervenção controlada.

## Rodar localmente (Node 22+)
npm test
cp services/iris/wrangler.example.jsonc services/iris/wrangler.jsonc
# preencher database_id real antes de qualquer deploy; manter IRIS_LIVE=false
npx wrangler d1 execute eidos-iris --local --file services/iris/schema.sql --config services/iris/wrangler.jsonc
npx wrangler dev --config services/iris/wrangler.jsonc

Provisionar D1, filas inbox/dlq e os segredos GROQ_API_KEY, META_APP_SECRET, META_VERIFY_TOKEN, META_CHANNEL_TOKENS (JSON de tenant:canal:account -> token), IRIS_ADMIN_TOKENS (JSON tenant -> token aleatório de pelo menos 32 bytes). Não cadastrar dados reais no teste. Conferir versão Graph e permissões Instagram Login/WhatsApp Cloud API antes de qualquer ativação. Configurar assinatura e URL /webhooks/meta. Não usar API não oficial em produção. /health não contém segredos.

## Administração
Bearer por tenant. GET /api/admin/overview, /knowledge, /events; POST /api/admin/knowledge (id,title,answer,active), /mode (channel,account,sender,mode). Cadastro inicial via SQL com binds e operador autorizado. Eventos incluem PII; somente pessoa autorizada. Atendimento humano ocorre pelo canal autorizado após handoff; inbox com envio manual ainda não implementada.

## Próximos gates
1. Testes de integração D1/Queues/concorrência, assinatura e entrega Meta em sandbox, validar formatos Groq com chave real e comportamento em PT-BR com corpus adversarial.
2. Evoluir painel administrativo para RBAC, onboarding/OAuth Meta, rotação de segredos, gestão de operadores, rate limit, alertas, política de retenção e exclusão, revisão de segurança e LGPD.
3. Ferramentas reais de agenda, catálogo dinâmico e Seraphim CRM por API autenticada, sem CRM paralelo, após contrato homologado. Não declarar agendamento concluído sem confirmação real. Neste MVP pedidos de ação são encaminhados a humanos. Mídias também são encaminhadas.
4. Cobrança, franquias, exportação, testes de carga e análise de margem; ativar somente após homologação e autorização. Nenhum gasto/deploy automático.
5. Futuro: RAG semântico, alta escala e fallback homologado. Não treinar modelo com conversas de clientes por padrão.

Referências: https://console.groq.com/docs/model/openai/gpt-oss-20b ; https://console.groq.com/docs/structured-outputs ; https://developers.cloudflare.com/queues/ ; https://developers.facebook.com/documentation/business-messaging/instagram-messaging/
