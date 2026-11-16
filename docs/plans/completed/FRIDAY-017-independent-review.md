# FRIDAY-017 — revisão independente do CLI

> **Status:** DONE
>
> **Etapa:** revisão antes do HIL 3

## Objetivo

Conferir o código, os testes e as evidências da FRIDAY-017 em contexto independente; registrar achados reproduzíveis e um parecer conforme `review-request.md`.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, `docs/plans/TASK-TEMPLATE.md`, `docs/plans/completed/FRIDAY-017-installer-cli.md` (ativo à época), `docs/specs/FRIDAY-017-installer-cli.md`, `docs/validation/FRIDAY-017-installer-cli.md` e `docs/validation/evidence/FRIDAY-017-installer-cli/review-request.md`.

## Dependências e autorização

O pedido do mantenedor autoriza revisão e registro do parecer. Não autoriza instalar em clientes reais, commit ou publicação. Testes mutantes, se necessários, usarão somente temporários próprios.

## Estado identificado

O autor declarou implementação local e 15 testes aprovados em macOS arm64; revisão independente e HIL 3 estão pendentes. O worktree contém muitas alterações prévias; esta revisão preservará esse estado.

## Escopo e não escopo

Revisar pacote, lock, catálogo, fontes, testes, documentação e dossiê FRIDAY-017. Não corrigir a implementação nesta revisão, instalar skills reais, editar configurações de cliente, iniciar serviço, fazer commit ou publicar.

## Decisões permitidas autonomamente

Selecionar reproduções em temporários, classificar severidade e emitir `approved`, `approved_with_notes`, `rejected` ou `blocked` com base nas evidências.

## ADRs e impactos

Revisão documental e testes em temporários não mudam contrato público, persistência nem configuração. Achados materiais serão encaminhados para correção antes do HIL 3.

## Plano de implementação

1. Ler fontes, proposta, relatório, dossiê, código e testes.
2. Verificar invariantes de catálogo, paths, estado, seleção, transação e recuperação; repetir checks relevantes em temporários.
3. Registrar achados com arquivo/linha, reprodução, severidade e parecer; revisar o diff desta revisão.

## Arquivos e módulos esperados

Registro de revisão em `docs/validation/evidence/FRIDAY-017-installer-cli/`; atualização do estado durável se necessária.

## Estratégia de validação

Checks de leitura e, se úteis, `node:test` e execuções com raízes `mkdtemp` próprias; registrar ambiente, comandos, efeitos e limites. Nenhum teste em home/cliente real.

## Riscos conhecidos

macOS local não demonstra Windows/Linux ou Node 26. Falhas de crash, disco cheio e alias de path podem exigir ambientes específicos.

## Critérios de aceite

- [x] Código, relatório e evidências confrontados.
- [x] Achados e parecer independente registrados.
- [x] Checks, efeitos e limites registrados.
- [x] Diff revisado e estado de execução atualizado.

## Resultado da execução

R-017-01 emitiu `rejected`, com duas reproduções P1 em temporários e uma lacuna P2 de portabilidade. Typecheck, build, 15 testes e nove hashes passaram no macOS arm64/Node 24.14.0; os demais checks do autor foram lidos, sem repetição. Efeitos limitados a build local, temporários removidos e documentação. Plano de implementação FRIDAY-017 permanece ativo para correção e nova revisão; HIL 3 pendente. Sem instalação real, commit, push ou publicação.
