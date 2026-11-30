# Contrato proposto Eidos -> Seraphim CRM (v1)
Rascunho para negociação no Seraphim. Não representa API existente ou publicada. Implementar e testar antes de usar.

## Ingestão server-to-server
POST /api/v1/crm/leads
Authorization: Bearer <credencial de serviço, escopo crm:leads:write>
Idempotency-Key: identificador opaco estável, por evento e tenant
Content-Type: application/json

Exemplo sintético:
```json
{
  "external_id": "sandbox-event-001",
  "source": "landing_page",
  "contact": {"name": "Contato QA", "email": "qa@example.invalid"},
  "attribution": {"utm_source": "meta", "utm_medium": "paid_social", "utm_campaign": "sandbox"},
  "captured_at": "2026-11-29T12:00:00Z"
}
```
O servidor deriva tenant da credencial, nunca do corpo. Exigir pelo menos um contato válido (email ou telefone), limitar tamanhos, rejeitar campos desconhecidos, validar origem e data. Registrar base legal/aviso aplicável no fluxo autorizado; não inferir consentimento. Não incluir CPF, informações financeiras, credenciais ou textos livres de briefing.

## Respostas
- 201: criado; 200: evento idempotente já processado, mesmos IDs.
- Corpo de sucesso: {"lead_id":"opaque-id","status":"accepted"}; não devolver PII.
- 400/422: payload inválido; 401/403: autenticação/escopo; 409: mesma chave com conteúdo diferente; 429: limite; 5xx: indisponível.
- Timeout/retry com mesma chave; retries apenas de falhas transitórias (429/5xx/rede), backoff e limites. Não repetir automaticamente erro permanente.
- Deduplicação de eventos por tenant + chave; deduplicação de contato é responsabilidade do Seraphim. Idempotência e criação devem ser atômicas.
- Logs apenas com IDs opacos, status, duração e classe de erro; não registrar corpo, contato ou token.

## Relatórios e conversões (fase posterior)
API de leitura com escopo separado para contagens agregadas por período/campanha e eventos de ganho/perda. Não enviar contato às plataformas de anúncios sem base legal, autorização e configuração apropriadas. Definir limites e atribuição no Seraphim antes de implementar.

## Supply chain
CRM é proprietário do estado comercial. Ganho/perda funciona independentemente. Integração opcional com OMS mediante módulo contratado e adaptador/evento versionado, idempotente, observável. Falha do OMS não deve desfazer a venda comercial; reprocessar explicitamente. Não criar pedidos fictícios para o modo CRM-only.
