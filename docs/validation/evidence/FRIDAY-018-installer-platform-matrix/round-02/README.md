# FRIDAY-018 — complementação após revisão 01

> 01/12/2026 · Evidência do autor, com [revisão independente 02](../review-independent-02.md) `approved_with_notes` e [HIL 3](../../../FRIDAY-018-acceptance.md) aceito no recorte local. A [revisão 01](../review-independent-01.md) permanece historicamente `rejected` para o alvo que examinou.

## Resultados e rastreabilidade

| Ambiente | Smoke compilado | Menu TTY Docker |
| --- | --- | --- |
| macOS arm64 / Node 24.22.3 | `darwin-arm64-node24.json`: 21 checks | `darwin-24.22.3-{normal,no-color}-pty.log`: 13 cenários cada |
| macOS arm64 / Node 26.13.1 | `darwin-arm64-node26.json`: 21 checks | `darwin-26.13.1-{normal,no-color}-pty.log`: 13 cenários cada |
| Linux arm64 / Node 24.22.3 | `linux-arm64-node24.json`: 22 checks | `linux-arm64-node24-tty.json`: 4 sessões |
| Linux arm64 / Node 26.13.1 | `linux-arm64-node26.json`: 22 checks | `linux-arm64-node26-tty.json`: 4 sessões |
| Linux amd64 emulado / Node 24.22.3 | `linux-amd64-node24.json`: 22 checks | `linux-amd64-node24-tty.json`: 4 sessões |
| Linux amd64 emulado / Node 26.13.1 | `linux-amd64-node26.json`: 22 checks | `linux-amd64-node26-tty.json`: 4 sessões |

Cada JSON de smoke registra `argv`, código, stdout/stderr saneados por comando; identidade de Node/OS/arquitetura, `uname`, tipo de filesystem do destino, digest de índice da imagem, manifesto selecionado, inventário/hash do catálogo, do pacote compilado completo (1.612 arquivos) e de todos os 516 arquivos de payload (114 arquivos de notices), hashes antes/depois de arquivos manual, modificado, extra, settings e, em Linux, lock/journal recusados entre hostnames. O manifesto do pacote original tem SHA-256 `23604755b8b111da9be52edfa00e9a9f758536f9f76764cbd97e7df7144ac8ee`, e o do payload original `aa97debcabd318d7a5c5418cbec524f39a78cff8bace5b50300739f9950116d4`; todos os seis JSONs concordam. A cópia de payload alterado também é inventariada em cada caso, e `update` substituiu o conteúdo gerenciado em ambos os adapters. Os quatro JSONs TTY preservam transcrições saneadas de lista e cancelamento em EN/PT-BR com `NO_COLOR=1`. Códigos 2/3/5/130 nos cenários de erro, conflito, recusa de recuperação e cancelamento são resultados esperados.

`metadata.json` registra a consulta aos `SHASUMS256.txt` oficiais, os SHA-256 dos arquivos Node baixados, metadata Docker Hub de cada tag, digests dos índices e dos manifests arm64/amd64, e o resultado de `docker image inspect --platform` para cada variante. O ID local selecionado coincide com o digest filho da metadata oficial. Os arquivos `host-{typecheck,build,test}.log` preservam os checks locais, com **27/27 testes Node**; `host-filesystem.log` identifica APFS no volume Data do host. O tipo do bind mount visto pelo container foi reportado pelo Linux como `UNKNOWN (0x6a656a63)` e também está preservado numericamente; isso não identifica um filesystem Linux nativo. `host-disk.log` é uma fotografia posterior, não o preflight inicial.

Os comandos Docker usaram `--network none`, raiz e pacote somente leitura, usuário não privilegiado e raízes consumidoras temporárias. Os logs substituem caminhos pessoais por `<TEMP_ROOT>`, `<PACKAGE>`, `<NODE_BIN>` e `<HOST_HOME>`. Os arquivos da rodada 01 no diretório pai continuam históricos; não foram reescritos. Windows, Linux x64 nativo, clientes reais, descoberta Claude Code, `npx`, CI e release continuam fora da evidência.

Depois de preservar estes registros, os arquivos Node extraídos, tarballs e pacote temporário da rodada 02 foram removidos. Os dois índices de imagem Node identificados em `metadata.json` ficaram no cache Docker até a revisão independente 02; após o parecer, foram removidos por digest exato, sem container em uso. Não houve limpeza global de imagens ou volumes.
