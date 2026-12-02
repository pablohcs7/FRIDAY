# FRIDAY-018 — validação local da matriz do instalador

> 25/11/2026, complementado em 01/12/2026 · Execução da opção A de HIL-018-EXEC-001. A [revisão independente 01](evidence/FRIDAY-018-installer-platform-matrix/review-independent-01.md) foi `rejected` para o alvo inicial; a [revisão 02](evidence/FRIDAY-018-installer-platform-matrix/review-independent-02.md) retornou `approved_with_notes` para a rodada complementar. [HIL-018-ACCEPT-001](FRIDAY-018-acceptance.md) aceitou apenas o recorte local observado.

## Recorte executado

O `installer` foi compilado no host e copiado para um pacote temporário com `dist/`, `package.json` mínimo e as dependências runtime `commander`, `yaml` e `zod`. Nenhuma instalação foi feita em clientes reais. Os arquivos macOS Node 24.22.3 e 26.13.1 tiveram SHA-256 conferido com os valores da [decisão](../specs/FRIDAY-018-installer-platform-matrix.md). As imagens oficiais Node foram fixadas pelos digests de índice multiarch aprovados; a identidade de `process.platform`, `process.arch` e `process.version` foi registrada em cada execução. O Docker foi executado com rede desabilitada, raiz somente leitura, pacote somente leitura, usuário não privilegiado e volume de trabalho temporário.

| Ambiente | Runtime observado | Smoke compilado | Menu TTY |
| --- | --- | --- | --- |
| macOS arm64 | Node 24.22.3 | 18/18 checks | 13/13 cenários PTY normal e 13/13 com `NO_COLOR=1` |
| macOS arm64 | Node 26.13.1 | 18/18 checks | 13/13 cenários PTY normal e 13/13 com `NO_COLOR=1` |
| Linux arm64, Docker | Node 24.22.3 | 18/18 checks | Lista EN e `NO_COLOR=1` passaram |
| Linux arm64, Docker | Node 26.13.1 | 18/18 checks | Lista EN e `NO_COLOR=1` passaram |
| Linux amd64, Docker Desktop sobre host arm64 | Node 24.22.3, `process.arch=x64` | 18/18 checks | Lista EN e `NO_COLOR=1` passaram |
| Linux amd64, Docker Desktop sobre host arm64 | Node 26.13.1, `process.arch=x64` | 18/18 checks | Lista EN e `NO_COLOR=1` passaram |
| Windows x64 | **not run** | **not run** | **not run** |

Os 18 checks por ambiente cobrem paridade EN/PT-BR do JSON em `list`, `doctor` e prévia de `install` para Codex e Claude Code; conflito manual com bytes preservados; instalação, repetição idempotente, atualização, lista e remoção de ambos os adapters em projeto; instalação e remoção em home injetado; bloqueio de pai symlink; interrupção injetada e `--recover --yes`; instalação após recuperação; idioma inválido. O projeto temporário contém espaço e acento no caminho. `settings.json` manual permaneceu com SHA-256 idêntico. Os 26/26 testes Node, typecheck e build do host também passaram antes da matriz. Os testes PTY completos macOS já exercitam ambos os idiomas; o smoke Docker do menu exercitou a listagem EN.

Os registros estruturados estão em [evidence/FRIDAY-018-installer-platform-matrix/](evidence/FRIDAY-018-installer-platform-matrix/). Os scripts reproduzíveis são [platform-matrix-smoke.py](../../installer/test/platform-matrix-smoke.py) e [platform-matrix-tty.py](../../installer/test/platform-matrix-tty.py). Os registros não contêm os caminhos absolutos das raízes descartáveis nem transcrições com dados do host.

## Complementação após revisão 01 — 01/12/2026

A [rodada 02](evidence/FRIDAY-018-installer-platform-matrix/round-02/README.md) repetiu as seis combinações com logs de comando/saída saneados, identidade de runtime, `uname`, tipo de filesystem, índices e manifests Docker selecionados, SHA-256 dos arquivos Node, inventário/hash de todo o payload e notices, e hashes antes/depois dos arquivos preservados. Foram **21 checks em cada macOS** e **22 em cada Linux Docker**. Os casos novos incluem conflito de arquivo gerenciado modificado, arquivo extra, atualização efetiva do payload em ambos os adapters e recusa de recuperação entre containers de hostnames diferentes com lock/journal intactos. Os quatro TTY Docker exercitaram lista e cancelamento em EN/PT-BR com `NO_COLOR=1`. Os testes PTY completos macOS passaram 13/13 em cada versão de Node com e sem `NO_COLOR`; typecheck, build e **27/27 testes Node** passaram no host.

A atualização efetiva revelou que `update` sem IDs duplicava o mesmo skill ao combinar os dois agentes, causando falha de cópia no estágio. O engine agora deduplica os IDs antes de montar as operações; um teste de regressão com payload alterado para Codex e Claude Code passou. A mudança restaura a operação prevista, sem ampliar o contrato público. Precisa de revisão independente junto com a rodada 02. O tipo do bind mount no Linux Docker foi reportado como `UNKNOWN (0x6a656a63)`; o host macOS reportou APFS. Essas observações não comprovam filesystem Linux x64 nativo.

## Achado e limites

**R-018-01 — recuperação entre containers com hostname diferente.** A simulação de crash em um container e a tentativa de recuperar em outro retornaram `lock/journal mismatch; manual review required` nas quatro variantes Linux. O lock registra o hostname e a recuperação exige a mesma identidade de host. Repetida a sequência no mesmo container, `--recover --yes` passou nas quatro variantes. O comportamento preserva o bloqueio seguro previsto pelo engine; o teste mostra que uma raiz de projeto transferida entre hosts/containers após crash requer revisão manual. Não houve alteração do contrato nem do engine nesta rodada.

Linux amd64 foi executado por emulação no Docker Desktop do macOS arm64; não representa host Linux x64 nativo, filesystem de produção ou console Windows. A presença dos adapters Claude Code no pacote e sua instalação em raízes artificiais não validam descoberta ou execução pelo cliente Claude Code. Não foram testados Windows, junctions, locking de Windows, clientes reais, falha de energia/disco cheio, instalação via `npx`, CI ou publicação. Portanto, esta matriz não sustenta alegação de suporte às três plataformas.

## Aceite e pendências fora do recorte

- A revisão independente 02 concluiu `approved_with_notes` para a rodada 02 e [HIL-018-ACCEPT-001](FRIDAY-018-acceptance.md) aceitou o recorte local. A revisão 01 permanece `rejected` historicamente. As notas de proveniência e redação estão no parecer 02.
- Ambiente Windows x64 concreto e, para ampliar a confiança, Linux x64 nativo, cada um com autorização e evidência próprias.
- Instalação e descoberta em clientes reais, release e distribuição são tarefas posteriores, com decisão própria.

Não houve instalação em cliente real, commit, push, CI, release ou publicação. Após preservar a evidência da **rodada 01**, seu diretório temporário e as duas imagens Node foram removidos. Na **rodada 02**, os temporários foram removidos; as duas imagens identificadas em `metadata.json` ficaram no cache até a revisão 02 e foram removidas por digest exato depois do parecer. Não foi feita limpeza global do Docker.
