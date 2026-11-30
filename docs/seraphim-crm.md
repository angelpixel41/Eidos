# Seraphim CRM — integração Eidos
Status: PREPARADO / NÃO HOMOLOGADO. Eidos é o canal comercial e de implantação; Seraphim é o produto e fonte de verdade. Nenhum CRM novo, nenhuma cópia de dados ou backend. O trabalho de desacoplamento ocorre no repositório angelpixel41/Seraphim, branch master.

## Oferta
Seraphim CRM standalone, para empresas de serviços, comércio e pequenas equipes, sem obrigação de contratar módulos logísticos. A Eidos pode ofertar implantação, treinamento, suporte e integração com Web/Ads após homologação. CRM e gestão de mídia têm escopos e cobranças separados; valores ainda não definidos. O CRM pode ser contratado sem campanhas, e a suite pode receber os módulos de supply chain posteriormente. Não criar segunda marca de CRM.

## Jornada
Anúncios/landing page/formulário oficial -> captura autorizada e atribuição -> API autenticada do Seraphim -> contato/oportunidade -> atendimento e qualificação -> negociação -> ganho/perda -> relatório agregado. WhatsApp depende de canal autorizado e validado. Eidos não guarda um cadastro paralelo, nem acessa o banco Seraphim.

## Responsabilidades
- Eidos: briefing, estratégia, mídia, implantação, treinamento, configuração de campanhas/UTMs e suporte de primeiro nível.
- Seraphim: autenticação, autorização, tenants, cadastro, funil, tarefas, interações, propostas, deduplicação, persistência, auditoria, exportação, exclusão e integrações com supply chain.
- Cliente: titularidade dos ativos de anúncios, orçamento, responsáveis pelo atendimento, regras de retenção e autorizações.
- Cada cliente recebe tenant próprio. Credenciais de integração são exclusivas do tenant e mantidas em secrets do servidor. Nunca enviar token ao navegador.

## Preparação técnica Eidos
O adaptador em src/integrations/seraphim-crm.js é deliberadamente desacoplado do roteador público. Não recebe tráfego, não coleta dados e vem desativado por padrão. Contrato proposto em docs/seraphim-crm-contract.md, sujeito a implementação e acordo no Seraphim. Não usar rotas legadas de CRM diretamente. Não publicar páginas de CRM como produto disponível até o gate.

## Piloto Sunamita
Usar registros sintéticos na homologação. Após aprovação da cliente, configurar tenant, funil inicial (Novo, Contato, Qualificado, Proposta, Ganho, Perdido), campos mínimos de contato, origem/UTM, atribuição e responsáveis. Não enviar respostas de briefing antigas automaticamente, não coletar CPF ou informações financeiras desnecessárias. Nenhuma campanha ou despesa sem autorização. Medir leads recebidos, deduplicados, qualificados, propostas, vendas confirmadas e custo por lead; atribuição não equivale a causalidade.

## Gate de lançamento (todos obrigatórios)
- [ ] Seraphim inicia em modo CRM-only sem OMS/WMS/TMS e sem importar suas dependências de execução.
- [ ] CRM integrado continua operando na suite; marcar ganho funciona sem OMS e pedidos podem ser emitidos quando OMS contratado.
- [ ] Autenticação fail-closed; revogação; autorização no servidor e isolamento entre tenants comprovados por testes.
- [ ] Contrato versionado de ingestão e idempotência implementado e validado entre Eidos e Seraphim.
- [ ] Retenção, exportação, exclusão, logs sem PII, recuperação e backups homologados.
- [ ] Testes de integração em sandbox com registros sintéticos, falhas, timeout, retries e deduplicação.
- [ ] Teste de operação CRM-only e suite, documentação de provisionamento, suporte e rollback.
- [ ] Revisão comercial, privacidade, aprovação do piloto e publicação do institucional.

## Encaminhamento
Executar docs/seraphim-crm-handoff.md no projeto Seraphim. Enquanto o gate estiver aberto, manter site com indicação de homologação pendente, não ativar integração nem criar tenant real.
