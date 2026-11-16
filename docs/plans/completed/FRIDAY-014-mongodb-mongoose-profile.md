# FRIDAY-014 — Perfil MongoDB e Mongoose

> **Status:** DONE — HIL 3 aceito no recorte local observado
>
> **Etapa:** Roadmap step 3 — minimum technical profiles

## Objetivo

Entregar e validar o perfil técnico NestJS com MongoDB/Mongoose em fixture local descartável, com dependências e servidor identificados, perfil condicional autocontido, evidências de integração e revisão independente.

## Fontes de verdade

[AGENTS](../../../AGENTS.md), [README](../../../README.md), [SOURCES](../../research/SOURCES.md), [estado](../EXECUTION-STATE.md), [handoff](../HANDOFF.md), [template](../TASK-TEMPLATE.md), [roadmap](../../research/KIT-SPECIFICATION.md#validação-prevista-e-sequência-após-hil), [perfis técnicos](../../research/TECHNICAL-PROFILES.md), [aceite FRIDAY-013](../../validation/FRIDAY-013-acceptance.md).

## Dependências e autorização

HIL-003 aprovou perfis condicionais MongoDB/Mongoose e Nest. O mantenedor aprovou em 10/11/2026 a proposta concreta [FRIDAY-014 spec](../../specs/FRIDAY-014-mongodb-mongoose-profile.md). Isso autoriza a fixture, os pins/registries, imagem, container/volume descartável no bind loopback especificado, testes e revisão Orca de até 2 contextos/4 turnos seriais. Docker já estava ativo no preflight; não o iniciar/reativar. Commit/push/publicação, dados reais, cloud, settings e instalação de ferramentas globais/clientes permanecem excluídos.

## Estado identificado

FRIDAY-013 concluiu e recebeu HIL 3 para uma fixture NestJS/PostgreSQL local; não é validação MongoDB. O core já tem `mongodb-mongoose` como perfil documentado, e Nest tem referência oficial para `@nestjs/mongoose`. Precisamos verificar a compatibilidade da combinação escolhida com Node 24.14.0, pnpm 12.4.1, NestJS 12.4.2 e TypeScript 6.0.3 disponíveis, sem inferir compatibilidade pelo perfil PostgreSQL.

## Escopo e não escopo

Escopo aprovado: fixture API de produtos, perfis MongoDB/Mongoose e ajustes necessários no catálogo/contratos/adapters/proveniência, lock e evidência da combinação instalada, banco real descartável, typecheck/build/testes offline e HTTP integrados, revisão Orca independente, relatório, estado e handoff.

Excluído: iniciar/reativar daemon, transações/replica set, cloud, dados reais, migrações, alterar configurações de clientes ou instalar cliente/ferramentas, runtime/helper, instalador, commit/push/release.

## Decisões permitidas autonomamente

Detalhes reversíveis de implementação da fixture e dados fictícios são resolvidos dentro do pacote aprovado. Qualquer troca de versões, porta, imagem/destino, ampliação de acesso ou novo recurso fora do pacote pede nova proposta HIL.

## ADRs e impactos

A direção provável é MongoDB Community com Mongoose e `@nestjs/mongoose`, separada do PostgreSQL/TypeORM. A fixture será local e efêmera, sem compartilhar banco nem alterar FRIDAY-013. Indexes/validação e schema behavior precisam ser testados contra MongoDB real; memória/fakes não serão apresentados como prova equivalente.

## Plano de implementação

| Unidade | Dependência | Entrega |
| --- | --- | --- |
| 014-01 | Continuidade FRIDAY-013 concluída | Inventário de perfil existente, estado do repo e fontes oficiais relevantes |
| 014-02 | 014-01 | Combinação exata proposta, peer/engine audit, imagem/porta/limpeza e critérios da fixture |
| 014-03 | 014-02 | Pacote HIL 2 em `docs/specs/FRIDAY-014-mongodb-mongoose-profile.md`; aguardando decisão |
| 014-04 | HIL 2 aprovado | Implementar fixture, lock, perfis/adapters/proveniência e checks autorizados |
| 014-05 | 014-04 | Revisão Orca independente serial de até 2 contextos/4 turnos; corrigir findings dentro do escopo |
| 014-06 | 014-05 | Relatório, evidências, registros de estado/handoff; submeter aceite HIL 3 |

## Arquivos e módulos esperados

Perfis `mongodb-mongoose`/catálogo, roteamento condicional de backend e dados documentais nos cinco contratos e respectivas dez cópias, proveniência, fixture isolada, relatório e evidências. Atualizar TECHNICAL-PROFILES/SOURCES somente com estado verificado.

## Estratégia de validação

Frozen install, strict typecheck/build, suite offline e integração HTTP/schema/índices/persistência real no MongoDB 8.0.34. Conferir URI allowlist, índices e teardown próprio; registrar versão efetiva/digest/arquitetura, logs, resultados, revisão Orca e limitações. Build/import sem banco não deve iniciar conexão.

## Riscos conhecidos

Versões de Nest, adapter Mongoose e servidor MongoDB têm ciclos independentes. A proposta fixa pins e digest de índice multi-platform; confirmar metadata, digest e plataforma novamente antes do pull. O daemon/porta podem ter mudado. Unique index e teardown podem afetar dados se o target não for isolado; verificar portas, ownership/labels e configuração antes de qualquer execução autorizada. MongoDB Community Server é SSPL, registrado na proposta.

## Critérios de aceite

- [x] Proposta concreta revisada e HIL 2 registrado antes de efeitos locais.
- [x] Implementação/lock/fixture dentro do escopo aprovado.
- [x] Validações e limites efetivamente executados e documentados.
- [x] Proveniência, cópias e paridade verificadas.
- [x] Revisão independente registrada e aprovada no follow-up, dentro do limite autorizado.
- [x] Aceite HIL 3 registrado.
- [x] Plano concluído movido para `completed/` após decisão final.

## Resultado da execução

HIL 2 aprovado sem alteração em 10/11/2026. Preflight encontrou Docker ativo `29.2.0`, servidor `linux/aarch64`, porta 35414 livre e nenhum projeto Compose friday014 preexistente (projeto ativo de outro repositório foi preservado). Instalação frozen, typecheck/build, 6 testes offline e 7 testes MongoDB integrados passaram. Um rerun inicial revelou documento residual e falhou; a limpeza restrita à collection tornou o teste idempotente, e a falha foi preservada. R-014-01 concluiu inicialmente `approved_with_notes` (1 contexto/1 turno), sem achados bloqueantes e com quatro sugestões P3. Tratamos N-01 a N-04, repetimos frozen install, typecheck/build, suíte offline/integrada e teardown, incluindo conferência por ID do volume anônimo de `/data/configdb`; os recursos próprios foram removidos. O follow-up read-only confirmou todas as notas resolvidas, sem regressão ou bloqueador. Consumo Orca total: 1 contexto/2 turnos de 2/4 autorizados. HIL-014-ACCEPT-001 aceitou o recorte observado após resposta literal “aprovado”; [registro](../../validation/FRIDAY-014-acceptance.md). Plano arquivado em `completed/`. Sem commit/push/release.
