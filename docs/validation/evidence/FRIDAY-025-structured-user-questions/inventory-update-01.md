# Atualização autorizada das skills Codex no Inventory

> 01/12/2026. O mantenedor autorizou explicitamente: “Pode rodar a atualização de forma autônoma”. Escopo: atualização das skills Codex gerenciadas no projeto consumidor Inventory para o pacote local FRIDAY-025.

## Execução observada

1. A prévia `node ../FRIDAY/installer/dist/cli.js update --agent codex --scope project --cwd . --dry-run --json` no Inventory informou geração 4, 19 ações `replace` e nenhum diagnóstico.
2. O mesmo comando com `--yes --json` retornou `status: applied`, 19 ações `replace`, nenhum diagnóstico e exit code 0.
3. O estado do instalador passou à geração 5, com 19 skills Codex gerenciadas. Comparação byte a byte entre o adapter fonte `../FRIDAY/skills/adapters/codex/` e `.agents/skills/` conferiu 258 arquivos. `friday-flow/SKILL.md` e sua referência HIL contêm a correção do mapa ordenado de perguntas e respostas.
4. Uma nova prévia retornou 19 ações `unchanged`, todas com razão `same managed content`; nenhum diagnóstico. `docs/friday/inventory-001/decisions.md`, `brief.md` e `prd.md` permaneceram presentes, com `DISC-INVENTORY-001` registrado.

Esta atualização comprova conteúdo instalado no projeto, não que uma nova sessão Codex leu ou seguiu as instruções. Não houve alteração de `~/.codex/config.toml`, sessão do Orca, Claude Code, app, commit, push ou publicação. O próximo teste é retomar o Inventory em nova sessão Codex e observar se ela utiliza as respostas já registradas sem repetir as três perguntas; revisão independente e HIL 3 de FRIDAY-025 continuam separados.

## Segunda atualização no mesmo piloto

Após o relato de que a caixa assíncrona desaparecia quando o agente concluía o turno, a orientação de adequação/espera foi incorporada ao core e aos dois adapters. Dentro da autorização do mantenedor para atualizar autonomamente as skills FRIDAY deste piloto, uma nova prévia no Inventory, então geração 5, informou 19 `replace` e nenhum diagnóstico. A aplicação retornou `status: applied`, 19 `replace`, nenhum diagnóstico e exit code 0. O estado passou à geração 6. Novamente, os 258 arquivos instalados das 19 skills Codex coincidiram byte a byte com o adapter fonte; a prévia posterior retornou 19 `unchanged`, sem diagnósticos. O registro `DISC-INVENTORY-002` e os rascunhos do produto não foram substituídos. Esta verificação é de conteúdo instalado, sem nova sessão Codex ou prova de que a espera mantém a caixa visível.

O `AGENTS.md` do Inventory recebeu uma instrução local compatível com o contrato: aguardar a resposta submetida após a chamada assíncrona, sem confundir `accepted:true` com decisão; usar texto se a caixa não puder permanecer utilizável e reconciliar o mapa de opções antes de repetir escolhas. É um arquivo de instruções do projeto, não configuração do cliente. A próxima sessão ainda precisa comprovar o comportamento efetivo.
