# FRIDAY-027 — validação local do suporte experimental Gemini CLI

> **Estado:** implementação local verificada pelo autor; [HIL 3 local aprovado](FRIDAY-027-acceptance.md) com limites · 02/12/2026
>
> **Idioma:** PT-BR por escolha explícita da conversa; IDs, caminhos e chaves permanecem em inglês.

## Autorização e recorte

O mantenedor respondeu “pode executar a alteração e respectivas validaçoes” após a [proposta HIL 0/1/2](../specs/FRIDAY-027-gemini-support.md) e a discussão de riscos aos clientes anteriores. A execução ocorreu somente nesta workspace e em diretórios temporários no macOS arm64. Não houve instalação em cliente/projeto/home real, alteração de configuração de cliente, commit, push ou publicação. A avaliação inicial não commitada na árvore principal foi lida, sem edição.

## Entrega verificada

- 19 entradas Gemini em `skills/adapters/gemini-cli/` com nomes `friday-gemini-*`; contratos e recursos autocontidos, notices iguais aos do adapter Codex, proveniência FRIDAY-027 e orientação para `ask_user` quando disponível em sessão interativa.
- IDs lógicos `friday-*` permanecem na seleção do instalador; `--agent gemini-cli` grava `.gemini/skills/friday-gemini-<name>/`. Codex e Claude mantêm seus destinos e arquivos. O catálogo compilado é v2.
- O leitor aceita estado v1 e v2. Operações apenas Codex/Claude preservam v1; a primeira mutação Gemini grava v2. O journal guarda bytes anteriores para rollback. A saída JSON usa schema 2 quando o plano inclui Gemini e schema 1 para planos anteriores. O menu e `doctor` incluem Gemini.
- Documentação corrente de uso e manutenção foi atualizada em inglês e PT-BR. O suporte é rotulado experimental.

## Checks executados

| Check | Resultado observado |
| --- | --- |
| `pnpm run typecheck` e `pnpm run build` em `installer/` | Passaram; catálogo com 19 IDs, cinco bundles e payload de 2.530.152 bytes. |
| `pnpm run test` | 32/32 testes Node passaram. Os novos casos cobrem destino/nome Gemini, migração v1→v2, preservação de Codex/Claude, atualização isolada do payload Gemini, recusa de arquivo manual, falha injetada com rollback e `doctor` sem descoberta presumida. |
| `python3 test/wizard-pty.py` e `NO_COLOR=1 python3 test/wizard-pty.py` | 14 cenários passaram em cada modo; o novo cenário instalou Gemini pelo menu e conferiu os diretórios Codex/Claude preservados. |
| `python3 test/platform-matrix-smoke.py --package . --node-bin <node>` no macOS | 21 checks passaram em temporários; inventário de 774 arquivos de payload e 171 notices. Este smoke local não reexecuta Docker/Linux. |
| Auditoria das 19 entradas Gemini | 258 arquivos; links Markdown locais resolvem, newline final presente e todos os notices são byte a byte iguais às cópias Codex. |
| Instalador compilado + Gemini CLI 0.72.0 em projeto/home/cache temporários | `install --agent codex --agent gemini-cli --bundle full` aplicou 38 mudanças, gravou estado v2 com 38 entradas; `gemini skills list` encontrou 38 skills: 19 Codex em `.agents/skills/` e 19 Gemini em `.gemini/skills/`, incluindo `friday-gemini-flow`. Nenhum aviso de colisão de nome. |
| Precedência com nome duplicado (teste anterior da avaliação) | O Gemini CLI escolheu `.agents/skills/friday-flow` sobre `.gemini/skills/friday-flow` e emitiu aviso de conflito. Sem confiança no workspace temporário, encontrou zero skills; com `GEMINI_CLI_TRUST_WORKSPACE=true` somente no processo, descobriu as skills. |

## Limites e continuidade

O teste com cliente real observou a descoberta por `gemini skills list`, sem autenticação, chamada ao modelo, ativação, consentimento, leitura de recurso em conversa ou gate `ask_user`. As variáveis `GEMINI_API_KEY`, `GOOGLE_API_KEY`, `GOOGLE_CLOUD_PROJECT` e `GOOGLE_CLOUD_LOCATION` estavam ausentes no processo; nenhum valor de credencial foi lido ou registrado. A seleção automática pode escolher a skill Codex porque Gemini também a descobre. O adapter instrui seleção explícita de `friday-gemini-*`, mas comportamento do modelo ainda não está validado. Não extrapolar para Windows, Linux nativo, Claude Code, cliente instalado em projeto real ou distribuição.

O mantenedor aprovou [HIL-027-ACCEPT-001](FRIDAY-027-acceptance.md) para o recorte local, ciente de que a revisão independente não ocorreu. O [teste por usuário](FRIDAY-027-user-pilot.md) e eventual revisão independente são acompanhamentos posteriores, sem resultado presumido. Se credenciais ou configuração externa forem necessárias, definir método e autorização sem usar credenciais pessoais por inferência.
