# FRIDAY-013 — Perfil NestJS e PostgreSQL

> **Status:** DONE — HIL 3 aprovado pelo mantenedor em 10/11/2026; escopo e limites no registro de aceite
>
> **Etapa:** Roadmap step 3 — minimum technical profiles

## Objetivo

Preparar a segunda fixture prática do passo 3: API NestJS com DTOs validados, PostgreSQL/TypeORM e migração reversível em banco descartável. Provar a combinação somente no recorte e ambiente aceitos; não generalizar os demais perfis.

## Fontes de verdade

[AGENTS](../../../AGENTS.md), [README](../../../README.md), [SOURCES](../../research/SOURCES.md), [estado](../EXECUTION-STATE.md), [handoff](../HANDOFF.md), [template](../TASK-TEMPLATE.md), [roadmap aprovado](../../research/KIT-SPECIFICATION.md#validação-prevista-e-sequência-após-hil), [perfis condicionais](../../research/TECHNICAL-PROFILES.md), [proposta FRIDAY-013](../../specs/FRIDAY-013-nest-postgres-profile.md), [qualidade e independência](../../../skills/core/references/quality-and-independence.md).

## Dependências e autorização

FRIDAY-012 aceita HIL 3 no escopo web; não cobre Nest ou dados. HIL-003 aprovou a direção condicional NestJS/PostgreSQL/TypeORM, não as versões, fixture ou execução desta tarefa. Em 10/11/2026 o mantenedor respondeu literalmente “aprovado” à proposta concreta FRIDAY-013. Autoriza implementação, dependências locais, checks da fixture e revisão independente Orca até dois contextos/quatro turnos seriais. A mensagem posterior do mantenedor em 10/11/2026 (“docker esta rodando agora pode prosseguir”) autorizou o uso do daemon já ativo para esta fixture descartável, incluindo migration run/revert, teste HTTP/PostgreSQL e limpeza exclusiva do projeto Compose `friday013`. Sem outros recursos, dados reais, commit/push/release.

## Estado identificado

Não existe app ou dependência executável na raiz. Node `v24.14.0`, pnpm `12.4.1` e Docker CLI `29.2.0` observados. Inicialmente o daemon estava pausado; após a autorização posterior, o daemon respondeu e a fixture foi executada. Imagem local permanece em cache; container/rede do projeto foram removidos; sem volume persistente. O working tree contém muitas modificações locais anteriores de FRIDAY-008/012, documentação editorial e conteúdo; preservar integralmente.

## Escopo e não escopo

Escopo aprovado: perfis autocontidos Nest API + PostgreSQL/TypeORM, fixture Nest CRUD fictícia com DTO validation, PostgreSQL real descartável, migrations run/revert, tipos/build/testes HTTP e revisão independente Orca com orçamento novo. A autorização posterior liberou o daemon já ativo para essa fixture e a limpeza de recursos rotulados `friday013`; nenhuma outra infraestrutura é permitida.

Fora: iniciar/reativar Docker Desktop, infraestrutura/banco existente ou não pertencente à fixture, SQLite/mock como prova do perfil PostgreSQL, auth, filas/cache, Mongo, cloud/deploy, web/mobile, runtime/helper, installer, Claude/settings, commit/push/release.

## Decisões permitidas autonomamente

Revisão documental, proveniência, nomes internos, dados fictícios e pequenos detalhes reversíveis da fixture dentro do HIL aprovado. Versões/peers, recurso Docker/porta/limpeza, comandos, escopo HTTP/persistência e orçamento de revisão dependem do HIL 2 proposto. Nunca remover volume/container sem provar ownership desta fixture.

## ADRs e impactos

Proposta usa PostgreSQL e TypeORM por ser a combinação declarada pelo perfil relacional condicional; migrations explícitas, `synchronize: false`, sem persistência por import/build. O serviço seria efêmero e local, sem dado real. Sem migration em projeto consumidor ou impacto público do kit.

## Plano de implementação

| Unidade | Dependência | Entrega |
| --- | --- | --- |
| 013-01 | Continuidade concluída | Pacote produto/solução/tasks, versões e efeitos para HIL 2 |
| 013-02 | HIL 2 aprovado | Perfis, recursos condicionais, proveniência/paridade |
| 013-03 | 013-02; daemon disponível por aprovação explícita | Fixture, lock e serviço PostgreSQL descartável |
| 013-04 | 013-03 | Typecheck/build, migrations e cenários HTTP/DB |
| 013-05 | 013-04 | Revisão independente, correções autorizadas e pacote para HIL 3 |

## Arquivos e módulos entregues

Pacote em `docs/specs/FRIDAY-013-nest-postgres-profile.md`; perfis em `skills/core/profiles/`, cópias nas cinco skills pertinentes de cada adapter, proveniência, fixture em `docs/validation/fixtures/nest-postgres-profile/`, relatório/evidências e atualização de estado/handoff.

## Estratégia de validação

A instalação congelada (scripts desabilitados), TypeScript strict, build e testes offline foram verificados. Após autorização do mantenedor, a imagem real Postgres 18.6 foi iniciada na fixture, migration run/revert e HTTP/persistência passaram; a suíte integrada totalizou 9/9 sem skip. O rollback confirmou tabela ausente e tabela de migrations vazia. Container/rede foram removidos após comprovar ownership. R-013-04 revisou as novas evidências como `approved_with_notes`; o mantenedor depois aprovou HIL 3 no escopo registrado.

## Riscos conhecidos

O daemon foi usado após autorização expressa para a fixture descartável; integração local passou. R-013-04 concluiu a revisão independente dos artefatos/logs com nota editorial resolvida; o mantenedor aprovou HIL 3. Permanecem os limites de plataforma/produção descritos no aceite. NestJS 12, TypeORM 1 e TypeScript 6 foram resolvidos no lock e passaram typecheck/build. A fixture agora rejeita qualquer URL fora do loopback, porta, credencial e base locais exatos. Migrations/teardown podem destruir dados se o target não for da fixture; validar ownership dos containers antes de cleanup.

## Critérios de aceite

- [x] HIL 2 aprova escopo, pacote/versionamento, efeitos locais, checks e orçamento Orca; Docker unpause ficou excluído.
- [x] Perfis/documentos e adapters têm proveniência/paridade verificadas.
- [x] Fixture isolada e lock resolvido/reproduzível, sem dependência na raiz.
- [x] DTO/HTTP, persistência PostgreSQL e migration run/revert demonstrados na combinação local observada.
- [x] Typecheck/build e testes offline e integrados executados; escopo observado e limitações registrados.
- [x] R-013-03 aprovou independentemente a correção F-06 no fonte e evidência v5, em follow-up no mesmo contexto R-013-02; R-013-01/02 `rejected` permanecem preservadas. O dispatch R-013-03 ficou `failed` por TypeError auxiliar do wrapper, apesar de comandos shell exit 0.
- [x] Revisão independente R-013-04 `approved_with_notes`; nota editorial P3 resolvida no relatório, sem achado técnico obrigatório novo.
- [x] Mantenedor aprovou HIL 3 no escopo registrado em [FRIDAY-013-acceptance.md](../../validation/FRIDAY-013-acceptance.md).
- [x] Plano movido para `completed/` após conclusão e atualização dos registros.

## Resultado da execução

HIL 2 aprovado em 10/11/2026. Perfis/contratos/adapters/proveniência e fixture implementados. A instalação frozen, strict typecheck, build e oito testes offline passaram em cópia limpa v5; um teste HTTP/PostgreSQL foi pulado. R-013-01 encontrou cinco achados e rejeitou o alvo inicial; R-013-02 confirmou F-01 a F-05 tratados, mas encontrou F-06 (parâmetros query URL podem redirecionar o driver `pg`) e rejeitou. Correção rejeita query strings/fragments e tem novos casos no teste allowlist. R-013-03 aprovou esse ajuste por revisão estática no mesmo contexto de R-013-02; não repetiu os testes. O dispatch ficou `failed` por TypeError auxiliar do wrapper, embora comandos shell tenham saído 0. Revisão Orca encerrada no limite: 2/2 contextos e 4/4 turnos. R-013-04 `approved_with_notes` examinou artefatos/logs após teardown, sem nova execução viva; a nota editorial P3 foi corrigida. Nenhum achado técnico obrigatório novo. Após autorização do mantenedor, PostgreSQL 18.6 real passou migration run, teste HTTP/persistência 9/9 e migration revert; `items_absent|0` confirmou rollback. A fixture foi desmontada com sucesso; somente a imagem permanece em cache. O mantenedor respondeu “aprovado” ao relatório final e ao parecer R-013-04. FRIDAY-013 concluída e arquivada no escopo observado; combinações externas, Claude, produção e outros perfis permanecem sem inferência. Nenhum commit/push.
