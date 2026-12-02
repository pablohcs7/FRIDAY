# FRIDAY-022 — repositório e handoff do piloto de MVP

> **Status:** COMPLETE — preparação local em 01/12/2026
>
> **Etapa:** preparação de projeto consumidor

## Objetivo

Criar um repositório local separado para o app de compras/estoque descrito pelo mantenedor, com handoff suficiente para outro agente conduzir descoberta, decisões HIL, implementação e avaliação prática da FRIDAY.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, `docs/plans/HANDOFF.md`, `docs/validation/FRIDAY-021-macos-installer-flow.md` e a descrição do projeto enviada pelo mantenedor em 01/12/2026.

## Dependências e autorização

O pedido autoriza criar um repositório e preparar o handoff. Não autoriza instalar skills em clientes reais, criar remoto/publicar, fazer commit/push ou iniciar serviços pagos. A autorização prévia para a matriz local do instalador não se estende ao piloto de produto.

## Estado identificado

FRIDAY tem 19 contratos e adapters locais para Codex e Claude Code. FRIDAY-021 validou o instalador compilado em macOS com raízes temporárias, não a descoberta em cliente real nem o desenvolvimento de um MVP. O repositório FRIDAY contém alterações locais ainda não registradas em commit. Há outro repositório irmão `MakerBuddy`, que não será alterado.

## Escopo e não escopo

Criar diretório irmão com `git init`, orientações locais e handoff do produto/piloto, incluindo hipóteses, fases, critérios de evidência e pendências. Fora do escopo: app executável, stack, OCR, instalação em cliente real, remoto, commit, publicação e aceite de produto.

## Decisões permitidas autonomamente

Escolher nome provisório e estrutura documental mínima, preservando a decisão de renomear. Registrar prioridades sugeridas como propostas, não como requisitos aprovados.

## ADRs e impactos

Sem contrato público, persistência, integração ou migration nesta preparação. O tratamento de fotos e dados de compras exigirá decisão explícita na descoberta.

## Plano de implementação

1. Criar repositório local irmão, sem remoto ou commit.
2. Registrar intenção, contexto FRIDAY, limites de validação, fluxo proposto e decisões abertas em handoff legível por outro agente.
3. Conferir caminhos, estado Git e ausência de instalação/publicação; atualizar este plano e EXECUTION-STATE.

## Arquivos e módulos esperados

Repositório consumidor atualmente em `../inventory/` com `README.md`, `AGENTS.md`, `docs/HANDOFF.md` e plano de descoberta. Este plano e `docs/plans/EXECUTION-STATE.md` no FRIDAY.

## Estratégia de validação

Ler todos os arquivos criados, conferir links e `git status` nos dois repositórios. Testes de app/CLI são inaplicáveis a esta entrega documental.

## Riscos conhecidos

Nome, público, plataforma, privacidade, processamento de notas e política de dados ainda não foram decididos. O próximo agente não deve inferir aprovação de escopo técnico pelo simples handoff.

## Critérios de aceite

- [x] Repositório local criado sem remoto/commit.
- [x] Handoff distingue fatos, propostas, decisões e limites de evidência.
- [x] Plano de descoberta e próxima ação claros para outro agente.
- [x] Estado FRIDAY atualizado e alterações revisadas.

## Resultado da execução

O repositório local, criado como `../receipt-pantry-mvp/` e depois renomeado para `../inventory/`, foi inicializado na branch `main` com `README.md`, `AGENTS.md`, `docs/HANDOFF.md` e `docs/plans/active/MVP-001-discovery.md`. Não há app, dependências, remoto, commit ou skills instaladas. A primeira fatia e a proposta `complete` aguardam descoberta/HIL. Verificação documental: presença dos quatro arquivos, links locais, `git status` e ausência de remoto; testes executáveis são inaplicáveis. Nenhum commit, push ou publicação ocorreu.
