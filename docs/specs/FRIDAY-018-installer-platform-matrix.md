# FRIDAY-018 — proposta HIL 2 para a matriz local do instalador

> 25/11/2026 · **HIL-018-EXEC-001 aprovado para a opção A.** A proposta e o inventário abaixo são fotografias anteriores à execução; a decisão e os resultados estão no fim deste documento e no [relatório da matriz](../validation/FRIDAY-018-installer-platform-matrix.md).

## Decisão solicitada

Autorizar a **opção A** abaixo: testar o CLI compilado em macOS arm64 com Node 24/26 extraídos em diretórios temporários e em containers Linux arm64 e Linux amd64 com imagens oficiais fixadas por digest. Linux amd64 no Docker Desktop deste host será explicitamente qualificado como **emulado** se executar; Windows x64 continuará `not run` até ambiente e autorização próprios. O resultado será uma matriz de evidência, não uma declaração de suporte às três plataformas ou uma release.

HIL-017-ACCEPT-001, HIL-017-MENU-ACCEPT-001 e HIL-020-ACCEPT-001 cobrem somente seus recortes anteriores. O “vamos prosseguir” de 25/11/2026 autoriza preparar esta proposta concreta, sem definir downloads ou ambiente novo por inferência.

## Inventário somente leitura em 25/11/2026

| Recurso | Observado | Consequência |
| --- | --- | --- |
| Host e CLI | Darwin arm64, Node 24.14.0, pnpm 12.4.1, branch `main` com migração FRIDAY-020 ainda no worktree; `installer/package.json` declara `>=24.14.0 <25 || >=26 <27`. | Build local possível com dependências já presentes; o patch do host não substitui teste em Node 26. Preservar todas as mudanças existentes. |
| Docker | Contexto `desktop-linux`, daemon 29.2.0 `linux/arm64`; consulta a `docker image ls` não encontrou imagem `node`. Há imagens de outros projetos que não serão removidas. | Pull de quatro variantes de plataforma/versão é efeito novo. Linux amd64, se funcionar, será emulação sobre Docker Desktop, não host Linux x64 nativo. |
| Outros ambientes | Nenhum `pwsh`, `qemu-system-x86_64`, Lima/Colima ou Node 26 local identificado; não foi identificado console Windows. | Windows x64, Windows filesystem/junction/locking e Linux x64 nativo permanecem `not run`. Ausência do comando no PATH não prova ausência de toda infraestrutura externa. |
| Espaço | `df -h /tmp`: cerca de 3,6 GiB livres. | Preflight obrigatório; orçamento máximo de 1,5 GiB de novas imagens, artefatos e temporários nesta rodada, sem limpar dados de outros projetos. |

[Node Releases](https://nodejs.org/en/about/previous-releases) identifica 24 e 26 como LTS na consulta. A [nota oficial de segurança de novembro de 2026](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases) lista 24.22.3 e 26.13.1. A [imagem oficial Node](https://github.com/nodejs/docker-node) documenta o uso de tags e plataformas; o [catálogo Docker Hub](https://hub.docker.com/_/node/tags) fornece o manifesto. A consulta de metadata pública não baixou camadas. Pins e hashes abaixo são a fotografia desta proposta e serão conferidos antes do uso; mudança de digest cancela o pull até reconciliação.

## Runtimes, origem e integridade propostos

| Ambiente | Artefato fixado | Verificação antes da execução |
| --- | --- | --- |
| macOS arm64 / Node 24 | `https://nodejs.org/dist/v24.22.3/node-v24.22.3-darwin-arm64.tar.gz` | SHA-256 `ff6e17d4874b76d272212b908cc020d6e815fba5a6c7eaaa06add725840307fd` do `SHASUMS256.txt` oficial; extrair só em temporário, sem mudar NVM/PATH global. |
| macOS arm64 / Node 26 | `https://nodejs.org/dist/v26.13.1/node-v26.13.1-darwin-arm64.tar.gz` | SHA-256 `aec2514ea1ceb2ba52455e9ec65986f6749a06dd759e5db2a72e6889668c9735`; mesmo isolamento. |
| Linux arm64/amd64 / Node 24 | `node:24.22.3-bookworm-slim@sha256:873f586f3794f52281bd039bf02c048a0be08fde619338f9941bad1eb6b34530` | Digest do índice multiarch consultado em [Docker Hub](https://hub.docker.com/v2/repositories/library/node/tags/24.22.3-bookworm-slim); selecionar `--platform linux/arm64` ou `linux/amd64`, registrar digest efetivo, `node -v`, `process.arch` e `uname -m`. |
| Linux arm64/amd64 / Node 26 | `node:26.13.1-bookworm-slim@sha256:0042e17d232a87a2cd485be1da7900fca4d10a4ad11b29e9285da1d2e54798c9` | Mesmo procedimento com [metadata](https://hub.docker.com/v2/repositories/library/node/tags/26.13.1-bookworm-slim). |

Consultas ao arquivo `SHASUMS256.txt` e à API Docker Hub foram somente leitura. As imagens de teste contêm Node e bibliotecas do sistema sob licenças próprias; não serão incorporadas ao pacote FRIDAY. O digest do índice seleciona manifests por arquitetura; não prova que ambas as arquiteturas executam neste host.

## Efeitos e limites autorizados pela opção A

Após HIL 2: tráfego apenas para os arquivos de Node no domínio `nodejs.org` e imagens oficiais `library/node` via Docker Hub/registry e endpoints de entrega correspondentes; nenhuma dependência npm nova planejada. Verificar SHA-256/digest antes de executar. Downloads, extração, cópia do `installer/dist/` e das três dependências runtime (`commander`, `yaml`, `zod`), logs e raízes consumidoras serão mantidos em diretórios temporários próprios. `pnpm run build` pode atualizar somente `installer/dist/` ignorado. Nenhum `pnpm install` ou `npx` sem nova avaliação. Container sem rede durante os testes (`--network none`), pacote montado somente leitura, destino temporário montado para escrita, sem acesso ao home real nem ao socket Docker no container. Não usar `--privileged`, não alterar settings de clientes, não instalar skills em Codex/Claude reais. Interrupção ou falta de espaço encerra o lote com evidência e sem limpeza de imagens alheias.

Antes de baixar, exigir pelo menos 2 GiB livres e estimativa sob o teto de 1,5 GiB. Se o limite for insuficiente, registrar `not run` e voltar com alternativa; não remover caches, imagens ou volumes de outros projetos. Ao terminar, remover apenas temporários e containers criados nesta rodada, após verificar propriedade. Imagens obtidas ficam identificadas para limpeza própria ou retenção deliberada, sem `docker system prune`.

## Matriz e critérios de evidência

1. Compilar no host uma vez e montar um artefato de smoke somente com `dist/`, `package.json` e dependências runtime, sem TypeScript/pnpm no destino. Conferir lista, hashes de catálogo/payload e notices antes de cada ambiente. Não usar o repo FRIDAY como destino de instalação.
2. Em cada combinação executada, registrar OS/arquitetura real, Node, Docker digest quando houver, filesystem, comando, código e resultado. Exercitar `list`, `doctor`, `install`, `update`, `remove`, `--dry-run`, `--json`, EN/PT-BR, ambos adapters e escopos usando `HOME` e projeto **temporários**. Testar idempotência, manual/modificado/extra, conflito, symlink e retomada quando a plataforma permitir. Comparar hashes antes/depois de arquivos manuais e estado; falha não vira aprovação.
3. Exercitar menu TTY/cancelamento/`NO_COLOR` com PTY quando disponível, sem tratar a prova de menu em Docker como console Windows. Em Linux amd64, confirmar `process.arch === 'x64'`; se a emulação não iniciar, registrar comando e erro como `not run`/falha de ambiente, sem alegar prova Linux x64.
4. Windows x64, junctions, locking e console Windows permanecem explicitamente `not run` nesta opção. Um ambiente Windows concreto, seu custo/acesso e efeitos precisam de proposta complementar antes da execução. A matriz só justificará alegação de suporte Windows/macOS/Linux após cenários essenciais em Windows x64, macOS arm64 e Linux x64 com limites registrados.
5. Preservar logs saneados, hashes, inventário de temporários/imagens e resultados em `docs/validation/evidence/FRIDAY-018-installer-platform-matrix/`; relatório em `docs/validation/FRIDAY-018-installer-platform-matrix.md`. Correção de engine/contrato ou ampliação de ambiente fora deste recorte volta a HIL com evidência. Revisão independente e HIL 3 permanecem posteriores.

## Opções

| Opção | Resultado e custo |
| --- | --- |
| **A — macOS arm64 Node 24/26 + Linux arm64/amd64 Docker (recomendada)** | Maior evidência local sem tocar clientes reais. Quatro variantes de imagem e dois arquivos Node, consumo limitado a 1,5 GiB; Linux amd64 é qualificado como emulado. Windows continua pendente. |
| B — apenas macOS atual + Linux arm64 | Menos download e disco, mas Node 26 e Linux x64 continuam sem execução. Requer ajustar pins e critérios antes de rodar. |
| C — aguardar ambientes nativos Windows/Linux x64 | Evita emulação/download agora; posterga a matriz. Exige disponibilidade de ambiente e proposta própria. |

**Pergunta HIL-018-EXEC-001:** você aprova a opção A com esses pins, downloads, limite de espaço, containers sem rede e testes exclusivamente em temporários, mantendo Windows como `not run`; ou escolhe B/C ou pede ajustes? Uma resposta favorável autoriza apenas esse recorte de execução, não HIL 3, suporte multiplataforma, instalação real, commit, push, CI, release ou publicação.

## Decisão HIL-018-EXEC-001 — 25/11/2026

Após receber a pergunta explícita pela opção A, o mantenedor perguntou se o instalador teria interface e por que exigiria Node, e confirmou a possibilidade futura de distribuição via `npx`. Foi esclarecido que o menu atual é terminal, que Node executa o CLI compilado e que `npx`/publicação são uma decisão de distribuição separada. Em seguida, respondeu **“certo, vamos prosseguir”**. Registro essa resposta como aprovação da **opção A exatamente no recorte descrito acima**: dois arquivos Node macOS fixados por SHA-256, imagens oficiais Node 24/26 fixadas por digest para Linux arm64/amd64, teto de 1,5 GiB, testes em raízes temporárias e Windows `not run`. Isso não aprova `npx`, release, publicação, instalação em clientes reais ou alegação de suporte multiplataforma.

## Resultado do recorte aprovado

A execução e seus limites estão no [relatório FRIDAY-018](../validation/FRIDAY-018-installer-platform-matrix.md). Seis combinações macOS/Linux em Node 24/26 passaram no smoke compilado; Linux amd64 foi emulado. Windows continua `not run`. R-018-01 registra o limite da recuperação quando o hostname muda entre containers. Revisão independente e HIL 3 seguem pendentes.
