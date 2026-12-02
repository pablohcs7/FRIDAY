# FRIDAY-024 — contagem de skills no menu de bundles

> **Status:** COMPLETE — rótulo corrigido e validado localmente em 01/12/2026
>
> **Etapa:** correção local de texto do instalador

## Objetivo

Mostrar no menu de instalação a quantidade efetiva de skills de cada bundle, inclusive bundles aninhados, para que `full` não apareça como apenas quatro itens diretos.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, `installer/catalog.yaml`, `installer/src/model.ts`, `installer/src/wizard.ts` e o relato do mantenedor sobre a opção `full`.

## Dependências e autorização

O pedido do mantenedor autoriza a correção de texto e sua lógica de contagem. Não autoriza instalação em cliente real, commit, push ou publicação. A seleção de bundles e o motor de instalação permanecem como estão.

## Estado identificado

`full` tem quatro sub-bundles diretos e expande para 19 skills. O menu usa `members.length` e exibe `full (4 itens diretos)`, confundindo a seleção. `expandSelection` já resolve bundles aninhados e dependências no modelo validado.

## Escopo e não escopo

Usar `expandSelection` para rotular cada bundle com a contagem final de skills, em EN/PT-BR. Verificar que `full` mostra 19 e outros bundles mostram suas contagens. Sem alterar catálogo, dependências, seleção, execução ou estado instalado.

## Decisões permitidas autonomamente

Escolher a frase curta do rótulo e sua tradução, mantendo `bundle` e ID intactos.

## ADRs e impactos

Somente apresentação do menu; sem mudança de contrato CLI/JSON, persistência, segurança ou migration.

## Plano de implementação

1. Reusar a expansão do modelo no rótulo dos bundles e atualizar traduções.
2. Acrescentar verificação de PT-BR/EN ao cenário PTY existente.
3. Rodar typecheck, build, testes aplicáveis e revisar diffs.

## Arquivos e módulos esperados

`installer/src/wizard.ts`, `installer/src/locale.ts`, `installer/test/wizard-pty.py`, este plano e o estado de execução.

## Estratégia de validação

`pnpm run typecheck`, `pnpm run build`, `pnpm run test`, `python3 test/wizard-pty.py` em modo normal e `NO_COLOR=1` usando apenas raízes temporárias, além de `git diff --check`. Não instalar skills em Inventory.

## Riscos conhecidos

O catálogo já validado evita ciclos; a contagem deve usar a mesma expansão do motor para não divergir. Teste PTY local não valida cliente real ou outras plataformas.

## Critérios de aceite

- [x] `full` exibe 19 skills em PT-BR e EN.
- [x] Outros bundles refletem a seleção expandida.
- [x] Checks locais passam; limites registrados.
- [x] Plano arquivado e estado atualizado.

## Resultado da execução

O menu usa `expandSelection` do modelo para contar skills finais por bundle. `full` agora mostra `19 skills incluídas` em PT-BR e `19 included skills` em EN; `workflow` mostra 12 e `design` mostra uma. A seleção e o motor não mudaram. `pnpm run typecheck` e `pnpm run build` passaram; `pnpm run test` passou 27/27; `wizard-pty.py` passou 13/13 em modo normal e 13/13 com `NO_COLOR=1`. `git diff --check` passou. Os testes PTY usam temporários e não provam descoberta em cliente real ou suporte Windows/Linux. Nenhuma instalação no Inventory, commit, push ou publicação ocorreu nesta correção.
