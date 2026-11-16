# FRIDAY-017 — follow-up independente R-017-02

> **Status:** DONE
>
> **Etapa:** revisão das correções antes do HIL 3

## Objetivo

Revisar em contexto independente as correções dos achados R-017-01 e registrar novo parecer no dossiê.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, `docs/plans/TASK-TEMPLATE.md`, `docs/plans/completed/FRIDAY-017-installer-cli.md` (ativo à época), `docs/specs/FRIDAY-017-installer-cli.md`, `docs/validation/FRIDAY-017-installer-cli.md`, `docs/validation/evidence/FRIDAY-017-installer-cli/review-independent-01.md` e `review-followup-request.md`.

## Dependências e autorização

O pedido do mantenedor autoriza revisão, testes em temporários próprios e registro. Instalação em clientes reais, commit e publicação seguem fora do escopo.

## Estado identificado

O autor declara correções e 20 testes aprovados; R-017-01 permanece historicamente `rejected` até novo parecer. O worktree contém alterações prévias e não está commitado.

## Escopo e não escopo

Conferir as três correções, janelas de `replace` e rollback, testes, evidências e afirmações. Não corrigir código nesta revisão, instalar em clientes reais ou publicar.

## Decisões permitidas autonomamente

Escolher reproduções em temporários, classificar achados e emitir parecer independente.

## ADRs e impactos

Revisão e documentação não mudam contratos do CLI. Achados materiais permanecem na tarefa de implementação.

## Plano de implementação

1. Ler pedido, correções, testes, relatório e hashes.
2. Repetir checks e reproduções em raízes temporárias; examinar casos próximos.
3. Registrar achados, parecer, limites e estado durável; revisar mudanças.

## Arquivos e módulos esperados

Novo parecer sob `docs/validation/evidence/FRIDAY-017-installer-cli/`, estado/plano atualizados.

## Estratégia de validação

Executar `pnpm run typecheck`, `pnpm run build`, `pnpm run test`, conferir hashes atuais e reproduzir os casos do pedido com `mkdtemp` próprio. Registrar resultados reais. Não iniciar serviço.

## Riscos conhecidos

macOS/Node 24 não prova Windows/Linux/Node 26. Sem teste completo de disco cheio, energia ou concorrência em aliases.

## Critérios de aceite

- [x] Correções comparadas com R-017-01.
- [x] Checks e reproduções registrados.
- [x] Parecer e limites registrados.
- [x] Estado atualizado, plano arquivado e diff revisado.

## Resultado da execução

R-017-02 emitiu `approved_with_notes` para o recorte local macOS/Node 24.14.0. Typecheck, build, 20 testes, nove hashes e reproduções independentes em temporários passaram. Não houve novo bloqueio; HIL 3 permanece decisão específica do mantenedor. Efeitos: build local, temporários removidos e documentação. Sem instalação real, commit, push ou publicação.
