# FRIDAY-021 — fluxo do instalador no macOS

> 01/12/2026 · Validação local do autor em raízes temporárias. Este fluxo testa o instalador, não o desenvolvimento de um MVP em cliente real.

## Ambiente e fluxo

Host Darwin arm64, Node 24.14.0, pnpm 12.4.1. Sem instalação de dependências novas. `pnpm run typecheck`, `pnpm run build` e `pnpm run test` passaram; o build registrou 19 skills, cinco bundles e 1.532.944 bytes de payload, e os testes Node passaram **27/27**.

Uma cópia temporária do pacote compilado continha `dist/`, `package.json` mínimo e apenas `commander`, `yaml` e `zod`. `platform-matrix-smoke.py` executou **21/21 checks** com projeto `projeto café` e `HOME` descartáveis: `list` e `doctor` para Codex/Claude Code, paridade JSON EN/PT-BR e prévia sem escrita; conflito manual com bytes preservados; instalação de `friday-triage` nos dois adapters; repetição idempotente; atualização efetiva de payload alterado para ambos; atualização sem mudança; listagem e remoção; instalação/remoção no home injetado; bloqueio de conteúdo gerenciado modificado, arquivo extra e pai symlink; crash injetado e recuperação explícita; idioma inválido. Os códigos 2/3/77 nos cenários de erro e crash foram esperados. O script verificou hashes de arquivos e estado antes/depois dos casos de preservação.

O menu compilado foi executado por `wizard-pty.py` em pseudo-terminal normal e com `NO_COLOR=1`. Cada execução passou **13/13 cenários**, incluindo escolha de idioma, instalação de bundle nos dois adapters, cancelamento, `Ctrl-C`, prévia alterada, listagem, diagnóstico, atualização, remoção e fluxo inglês. O script cria e apaga os próprios destinos temporários. Os [logs e JSON saneado](evidence/FRIDAY-021-macos-installer-flow/README.md) preservam os resultados e os hashes do pacote. O SHA-256 do manifesto do pacote foi `23604755b8b111da9be52edfa00e9a9f758536f9f76764cbd97e7df7144ac8ee`, igual ao registro FRIDAY-018 da mesma árvore compilada.

Na primeira chamada do smoke, o argumento `--node-bin` recebeu literalmente `$(command -v node)` por uma citação de shell e falhou **antes de iniciar o Node**. A chamada foi repetida com o caminho absoluto do Node e passou 21/21; a falha de invocação não foi contada como resultado do produto.

## Limites

Este é um fluxo automatizado local. Ele não observa descoberta, interpretação ou execução das skills por um cliente Codex ou Claude Code real, nem desenvolve um MVP de ponta a ponta. Também não valida Windows, Linux nativo, `npx`, pacote publicado, release, uso em projeto real ou usabilidade humana do menu. A validação FRIDAY-018 e seus limites permanecem separados. Não houve instalação em clientes reais, commit, push ou publicação.
