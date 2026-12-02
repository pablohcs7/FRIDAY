# FRIDAY-021 — fluxo de teste do instalador no macOS

> **Status:** COMPLETE — fluxo local macOS verificado em 01/12/2026
>
> **Etapa:** verificação local após FRIDAY-018

## Objetivo

Executar um fluxo observável do instalador compilado no macOS em projeto e home descartáveis, com menu e comandos, e registrar resultado e limites. Responder se isso prova o funcionamento local do instalador sem confundir a prova com desenvolvimento de um MVP em cliente real.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, [FRIDAY-017 CLI](../completed/FRIDAY-017-installer-cli.md), [FRIDAY-017 menu](../completed/FRIDAY-017-interactive-menu.md), [FRIDAY-018 matriz](../completed/FRIDAY-018-installer-platform-matrix.md), [aceite local](../../validation/FRIDAY-018-acceptance.md) e scripts `installer/test/`.

## Dependências e autorização

O pedido do mantenedor autoriza executar o fluxo no macOS. As validações anteriores autorizam somente raízes temporárias; não há autorização para instalar skills em Codex/Claude Code reais, alterar configurações, fazer commit/push ou publicar. Dependências Node/pnpm já estão presentes; não instalar novas.

## Estado identificado

Host Darwin arm64, Node 24.14.0 e pnpm 12.4.1. O CLI privado tem `dist/` gerado localmente, três dependências runtime e scripts de smoke/PTY que usam temporários. FRIDAY-018 aceitou matriz local limitada; Windows, Linux x64 nativo e descoberta em cliente real não foram provados.

## Escopo e não escopo

Validar build, tests, pacote compilado isolado, fluxo install/list/doctor/update/remove para Codex e Claude Code em diretórios temporários, conflito/preservação e menu EN/PT-BR. Registrar comandos, saídas saneadas, hashes e limpeza. Fora: cliente real, instalação no home real, projeto de usuário, MVP end-to-end, release e distribuição.

## Decisões permitidas autonomamente

Escolher nomes de temporários, ordem de checks e formato de logs. Qualquer mudança de engine/contrato causada por falha real exige evidência e reconciliação antes de execução fora do recorte.

## ADRs e impactos

Sem mudança de produto ou contrato planejada. O teste usa cópia do pacote compilado e `HOME` injetado; observações sobre descoberta pelo cliente permanecem ausentes.

## Plano de implementação

1. Conferir build e 27 testes locais sem instalar dependências.
2. Montar cópia compilada descartável e executar smoke macOS com hashes e comandos saneados.
3. Executar fluxo do menu em pseudo-terminal normal e `NO_COLOR=1`, com EN/PT-BR, instalação e cancelamento.
4. Revisar logs, registrar relatório e limpar apenas temporários próprios.

## Arquivos e módulos esperados

Este plano, `docs/validation/FRIDAY-021-macos-installer-flow.md`, evidência em `docs/validation/evidence/FRIDAY-021-macos-installer-flow/`, e estado/handoff. Código do instalador apenas se uma falha reproduzida justificar correção.

## Estratégia de validação

`pnpm run typecheck`, `pnpm run build`, `pnpm run test`, `python3 installer/test/platform-matrix-smoke.py` com Node local e pacote compilado temporário, `python3 installer/test/wizard-pty.py` com e sem `NO_COLOR=1`. Conferir códigos, arquivos no destino temporário, preservação, links e `git diff --check`.

## Riscos conhecidos

Uma execução temporária prova o caminho local do CLI/menu, não a descoberta ou o comportamento de skills num cliente real. O menu PTY automatizado não é uma avaliação humana de usabilidade. Falha detectada fica registrada e corrigida antes de declarar sucesso.

## Critérios de aceite

- [x] Build/tests e fluxo compilado executados no macOS com evidência.
- [x] Menu EN/PT-BR e `NO_COLOR` exercitados em temporários.
- [x] Preservação, idempotência e remoção verificadas; limites explícitos.
- [x] Resultado e estado registrados; plano arquivado.

## Resultado da execução

O [relatório](../../validation/FRIDAY-021-macos-installer-flow.md) e a [evidência](../../validation/evidence/FRIDAY-021-macos-installer-flow/README.md) registram typecheck/build, 27/27 testes Node, 21/21 checks do pacote compilado e 13/13 cenários de menu em cada modo normal/`NO_COLOR`. O projeto e home descartáveis exercitaram instalação, atualização efetiva, diagnóstico, conflitos, recuperação e remoção nos dois adapters; hashes e settings foram preservados onde esperado. A primeira invocação de harness falhou antes de iniciar Node por argumento literal de shell; a chamada corrigida passou. Nenhuma mudança de engine/contrato ou ampliação de HIL ocorreu. Os temporários foram removidos. O fluxo não prova um MVP desenvolvido com FRIDAY em cliente real, descoberta Claude Code, distribuição ou suporte fora do macOS observado. Nenhum commit, push ou publicação ocorreu.
