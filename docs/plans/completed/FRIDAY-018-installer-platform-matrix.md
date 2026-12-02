# FRIDAY-018 — matriz de plataformas do instalador

> **Status:** COMPLETE no recorte local — HIL-018-EXEC-001 aprovado em 25/11/2026; HIL-018-ACCEPT-001 aceito em 01/12/2026
>
> **Etapa:** restante do passo 4 do roadmap

## Objetivo

Verificar o CLI compilado e o menu em sistemas e arquiteturas distintos antes de alegar suporte multiplataforma ou preparar release. Registrar combinações executadas e `not run` por ambiente ausente.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/research/KIT-SPECIFICATION.md` (sequência), `docs/research/INSTALLER-SPECIFICATION.md` (matriz), `docs/plans/EXECUTION-STATE.md`, `docs/plans/TASK-TEMPLATE.md`, [CLI aceito](../completed/FRIDAY-017-installer-cli.md), [menu aceito](../completed/FRIDAY-017-interactive-menu.md) e seus relatórios/aceites.

## Dependências e autorização

HIL-017-ACCEPT-001 e HIL-017-MENU-ACCEPT-001 aceitam somente macOS arm64/Node 24/raízes temporárias. O “pode aprovar e prosseguir” autoriza fechar o menu e preparar o próximo passo; ainda não fixa novos ambientes, downloads, clientes reais ou publicação. A execução da matriz requer proposta HIL 2 específica para ambientes e efeitos.

## Estado identificado

O inventário abaixo é a fotografia inicial. A reconferência somente leitura de 25/11/2026 e os pins concretos estão em [HIL-018-EXEC-001](../../specs/FRIDAY-018-installer-platform-matrix.md).

O host atual é Darwin arm64 com Node 24.14.0 e pnpm 12.4.1. Docker Desktop responde com daemon Linux aarch64; não há imagem Node/Ubuntu/Debian/Alpine em cache nesta inspeção. Node 26 não está instalado no NVM local. Nenhum console Windows, VM Windows, `pwsh`, `qemu-system-x86_64` ou ambiente Linux x64 foi identificado por comando local. A presença de Docker aarch64 não comprova Linux x64 nem Windows x64.

## Escopo e não escopo

Preparar e, após HIL 2, executar cenários de pacote compilado em raízes descartáveis: lifecycle nos dois clientes/escopos, preservação de conteúdo manual, conflitos, falhas/recuperação, JSON, TTY e caminhos portáveis conforme a matriz aprovada. Registrar sistema, arquitetura, Node, filesystem, comandos, resultados e limitações. Fora até autorização própria: instalação em home/cliente real, alteração de settings, commit, push, CI, release, publicação e alegação de suporte para sistema não executado.

## Decisões permitidas autonomamente

Inventário somente leitura, desenho da fixture, organização de evidência e validação documental. Escolhas de imagem/VM, downloads, execução fora do macOS atual e mudanças no contrato/engine devem ser reconciliadas em HIL 2 antes do efeito.

## ADRs e impactos

Teste em container Linux arm64 pode ampliar evidência de sistema, mas não substitui Linux x64; emulação x64 precisará de prova de execução e qualificação. Windows exige ambiente próprio. O pacote de release segue separado do teste da matriz.

## Plano de implementação

1. Preparar proposta HIL 2 com ambientes disponíveis, origem/pins de runtime, tráfego, limites de escrita, comandos e critérios por plataforma. **Preparada e aprovada em 25/11/2026 para a opção A.**
2. Após decisão, criar harness portável em temporários e exercitar somente as combinações autorizadas.
3. Registrar logs, hashes e `not run` por combinação; tratar diferenças reais de path, lock, sinal e filesystem.
4. Revisar independentemente correções materiais, reconciliar HIL 3 e só então discutir release em tarefa separada.

## Arquivos e módulos esperados

`installer/test/`, `docs/specs/FRIDAY-018-installer-platform-matrix.md`, `docs/validation/FRIDAY-018-installer-platform-matrix.md`, `docs/validation/evidence/FRIDAY-018-installer-platform-matrix/`, estado e handoff. Código do engine somente se falha reproduzida justificar correção autorizada.

## Estratégia de validação

Usar a matriz de `docs/research/INSTALLER-SPECIFICATION.md` como checklist, com pelo menos Windows x64, macOS arm64 e Linux x64 para alegar cobertura das três plataformas. Node 24/26 somente onde executados. Testes mutantes em raízes temporárias e cópias compiladas; nenhuma skill em cliente real. Não executar comandos de plataforma antes do HIL 2.

## Riscos conhecidos

Windows e Linux x64 não estão disponíveis neste host inspecionado. Imagens e runtimes exigiriam download; versões/digests e licença precisam ser verificados antes da proposta final. Emulação e containers não comprovam todos os filesystems nem consoles. Caso um ambiente permaneça inacessível, registrar `not run` e restringir qualquer alegação de suporte.

## Critérios de aceite

- [x] HIL 2 concreto aprovado para ambientes e efeitos.
- [x] Matriz executada ou lacunas `not run` explicitadas por combinação.
- [x] Achado R-018-01 caracterizado e recuperação verificada no mesmo container; nenhuma correção de engine foi necessária no recorte.
- [x] Revisão favorável dentro do recorte executado; a [revisão independente 02](../../validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-02.md) foi `approved_with_notes`. A revisão 01 permanece `rejected` para a rodada anterior.
- [x] [HIL 3](../../validation/FRIDAY-018-acceptance.md) aceito no recorte local; limites reconciliados.

## Resultado da execução

Em 25/11/2026, o inventário somente leitura confirmou o host macOS arm64/Node 24.14.0, daemon Docker Linux arm64, ausência de imagens Node em cache e cerca de 3,6 GiB livres. A [proposta HIL-018-EXEC-001](../../specs/FRIDAY-018-installer-platform-matrix.md) fixa Node 24.22.3/26.13.1, os checksums dos arquivos macOS, manifests oficiais Docker multiarch, teto de 1,5 GiB e testes apenas em raízes temporárias. Windows fica `not run`; Linux amd64 em Docker, se executar, será qualificado como emulado. A consulta a Node/Docker Hub foi de metadata pública; nenhum tarball/camada foi baixado. HIL 2 ainda não foi decidido; nenhum container/VM de teste foi iniciado, nenhuma imagem baixada e nenhuma instalação em cliente real, commit ou publicação ocorreu nesta retomada.

### Retomada HIL 2 — 25/11/2026

A resposta “certo, vamos prosseguir” após a pergunta da opção A e o esclarecimento sobre Node/`npx` aprovou [HIL-018-EXEC-001](../../specs/FRIDAY-018-installer-platform-matrix.md) no recorte exato. A execução da matriz começa pelo preflight de espaço e integridade; `npx`, publicação e clientes reais continuam fora do escopo.

### Execução da matriz — 25/11/2026

O [relatório de validação](../../validation/FRIDAY-018-installer-platform-matrix.md) registra seis combinações executadas: macOS arm64 e Linux arm64/amd64, cada uma em Node 24.22.3 e 26.13.1. Os 18 checks do pacote compilado passaram em cada combinação; os testes PTY completos passaram no macOS e o menu de lista EN passou nas quatro variantes Docker. Linux amd64 foi emulado. Windows permanece `not run`. R-018-01 registra que um journal criado em um container não recupera em outro com hostname diferente; recuperação no mesmo container passou. Não houve mudança de engine ou contrato. Revisão independente, ambiente Windows, HIL 3 e discussão de distribuição continuam pendentes. Os registros anteriores nesta seção são fotografias datadas, anteriores a esta execução.

### Revisão independente 01 — 01/12/2026

O [parecer](../../validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-01.md) foi `rejected` para o encerramento da matriz HIL 2. Confirmou a coerência dos dez JSONs e a recusa segura de recuperação entre hostnames, mas encontrou ausência dos cenários de conteúdo gerenciado modificado/extra e de cancelamento/PT-BR no TTY Docker; também faltam registros por combinação de filesystem, `uname`, manifest efetivo, comandos, hashes e logs definidos no HIL 2. O README público contém redação anterior à matriz. Os 18 checks positivos permanecem evidência limitada. Complementar os cenários e a rastreabilidade, ou qualificar formalmente o recorte reduzido, antes de uma nova revisão. HIL 3 segue pendente.

### Correção após revisão 01 — 01/12/2026

O mantenedor pediu para executar todas as correções necessárias para o objetivo. A [rodada 02](../../validation/evidence/FRIDAY-018-installer-platform-matrix/round-02/README.md) complementou os cenários e registros no mesmo recorte HIL 2. O smoke passou 21 checks em cada Node macOS e 22 em cada variante Linux Docker; quatro sessões TTY por variante Docker passaram, com EN/PT-BR, lista/cancelamento e `NO_COLOR`. O pacote compilado, payload e notices foram inventariados com hashes; comandos e saídas foram saneados. Um teste de atualização efetiva reproduziu duplicação de IDs ao atualizar ambos os agentes sem seleção explícita. A deduplicação no engine e a regressão de dois agentes passaram em 27/27 testes Node, sem alterar o contrato público. A mudança restaura a operação prevista e é tratada como correção local solicitada, não ampliação de produto ou escopo. A revisão 01 permanece `rejected` para o alvo anterior; nova revisão independente da rodada 02 e HIL 3 seguem pendentes.

### Revisão independente 02 e proposta HIL 3 — 01/12/2026

O [parecer 02](../../validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-02.md) retornou `approved_with_notes` para a rodada local e confirmou P1/P2 resolvidos nesse recorte, R-018-01 seguro e a correção R-018-02 proporcional ao contrato. A nota de origem lembra que os tarballs e pacote temporário foram descartados, e que o log de disco posterior não comprova o pico; a nota editorial apontou duas frases históricas, corrigidas depois do parecer por revisão do autor. A [proposta HIL-018-ACCEPT-001](../../validation/FRIDAY-018-acceptance.md) está pronta. O aceite final não foi inferido da revisão; o plano permanece ativo até decisão explícita.

### Aceite final e encerramento — 01/12/2026

À pergunta concreta de HIL-018-ACCEPT-001, o mantenedor respondeu “nao ha mais nada bloqueante? caso nao pode prosseguir”. O [registro de aceite](../../validation/FRIDAY-018-acceptance.md) verifica que não há bloqueio no recorte local e interpreta a condição como aceite desse recorte, separado do parecer independente. A matriz local foi encerrada com as notas e limites documentados; não se estende a Windows, Linux x64 nativo, clientes reais, `npx`, CI, release ou publicação. Nenhum commit/push foi autorizado por esta decisão. Este plano foi arquivado em `docs/plans/completed/`.
