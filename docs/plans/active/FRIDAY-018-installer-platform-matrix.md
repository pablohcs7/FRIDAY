# FRIDAY-018 — matriz de plataformas do instalador

> **Status:** PLANNED — HIL 2 pendente
>
> **Etapa:** restante do passo 4 do roadmap

## Objetivo

Verificar o CLI compilado e o menu em sistemas e arquiteturas distintos antes de alegar suporte multiplataforma ou preparar release. Registrar combinações executadas e `not run` por ambiente ausente.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/research/KIT-SPECIFICATION.md` (sequência), `docs/research/INSTALLER-SPECIFICATION.md` (matriz), `docs/plans/EXECUTION-STATE.md`, `docs/plans/TASK-TEMPLATE.md`, [CLI aceito](../completed/FRIDAY-017-installer-cli.md), [menu aceito](../completed/FRIDAY-017-interactive-menu.md) e seus relatórios/aceites.

## Dependências e autorização

HIL-017-ACCEPT-001 e HIL-017-MENU-ACCEPT-001 aceitam somente macOS arm64/Node 24/raízes temporárias. O “pode aprovar e prosseguir” autoriza fechar o menu e preparar o próximo passo; ainda não fixa novos ambientes, downloads, clientes reais ou publicação. A execução da matriz requer proposta HIL 2 específica para ambientes e efeitos.

## Estado identificado

O host atual é Darwin arm64 com Node 24.14.0 e pnpm 12.4.1. Docker Desktop responde com daemon Linux aarch64; não há imagem Node/Ubuntu/Debian/Alpine em cache nesta inspeção. Node 26 não está instalado no NVM local. Nenhum console Windows, VM Windows, `pwsh`, `qemu-system-x86_64` ou ambiente Linux x64 foi identificado por comando local. A presença de Docker aarch64 não comprova Linux x64 nem Windows x64.

## Escopo e não escopo

Preparar e, após HIL 2, executar cenários de pacote compilado em raízes descartáveis: lifecycle nos dois clientes/escopos, preservação de conteúdo manual, conflitos, falhas/recuperação, JSON, TTY e caminhos portáveis conforme a matriz aprovada. Registrar sistema, arquitetura, Node, filesystem, comandos, resultados e limitações. Fora até autorização própria: instalação em home/cliente real, alteração de settings, commit, push, CI, release, publicação e alegação de suporte para sistema não executado.

## Decisões permitidas autonomamente

Inventário somente leitura, desenho da fixture, organização de evidência e validação documental. Escolhas de imagem/VM, downloads, execução fora do macOS atual e mudanças no contrato/engine devem ser reconciliadas em HIL 2 antes do efeito.

## ADRs e impactos

Teste em container Linux arm64 pode ampliar evidência de sistema, mas não substitui Linux x64; emulação x64 precisará de prova de execução e qualificação. Windows exige ambiente próprio. O pacote de release segue separado do teste da matriz.

## Plano de implementação

1. Preparar proposta HIL 2 com ambientes disponíveis, origem/pins de runtime, tráfego, limites de escrita, comandos e critérios por plataforma.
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

- [ ] HIL 2 concreto aprovado para ambientes e efeitos.
- [ ] Matriz executada ou lacunas `not run` explicitadas por combinação.
- [ ] Falhas corrigidas e verificadas no ambiente afetado.
- [ ] Revisão e parecer dentro do recorte executado.
- [ ] HIL 3 e documentação de limites reconciliados.

## Resultado da execução

Somente inventário e plano preparados. Nenhum container/VM foi iniciado, nenhuma imagem baixada e nenhuma instalação em cliente real, commit ou publicação ocorreu.
