# FRIDAY-029 — Continuidade de contexto

> **Status:** IN PROGRESS
>
> **Etapa:** implementação instrucional

## Objetivo e fontes

Preparar retomada quando houver evidência de pressão de contexto, com decisão humana e preservação dos gates. Fontes: AGENTS.md, README, SOURCES, EXECUTION-STATE, [estudo](../../research/CONTEXT-CONTINUITY-ASSESSMENT.md), contratos de fluxo, tarefas, checkpoint e recuperação.

## Autorização e limites

Em 03/12/2026 o mantenedor pediu preparar e implementar a proposta conversada: sinais reais quando disponíveis, estimativas identificadas, checkpoint e opção de retomar, ContextBrake opcional e nenhuma aprovação por inferência. Essa autorização cobre o contrato instrucional e paridade dos adapters. Integração executável, hooks, alteração de cliente, instalação em projeto real e automatização de HIL não estão autorizadas por esse pedido; continuam propostas separadas. Preservar as alterações locais preexistentes da FRIDAY-025 e a pesquisa de continuidade.

## Estado e desenho

Checkpoint já recupera decisões e fontes, mas fluxo e execução não orientam avaliação da continuidade nas fronteiras. Usar sinal do host, quando disponível; registrar proveniência e distinguir medição, estimativa informada pelo host e ausência. Sem leitura confiável não inventar percentuais, tamanho de janela ou contador. Os limiares 65%/75% da origem são referências, não gatilhos universais comprovados. Ao haver sinal de pressão ou aviso do host, preservar estado, recomendar nova sessão e oferecer escolha contextual; evitar repetição automática de pergunta sem nova informação. Contexto crítico requer ponto consistente e estado parcial. Estado `waiting_hil`, autorizações e atividades independentes permanecem válidos.

## Plano e validação

1. Reconciliar core de recuperação, fluxo, execução e checkpoint com comportamento e fallback.
2. Sincronizar referências e contratos em Codex, Claude Code e Gemini e registrar proveniência.
3. Atualizar documentação de uso EN/PT-BR e relatório com cenários, verificações e limites.
4. Executar paridade, links, typecheck/build e testes aplicáveis; separar validação estática de comportamento real, revisão independente e aceite.

## Riscos e critérios de aceite

- [ ] O fluxo reage a sinais disponíveis sem afirmar telemetria ou reinício inexistentes.
- [ ] Estado parcial, decisões, gates, escritores e retomada são preservados; respostas explícitas continuam exigidas.
- [ ] Três adapters reconciliados e verificações registradas.
- [ ] Revisão independente e HIL 3 separados; plano só é encerrado após aceite.

## Resultado

Implementação instrucional concluída no core e nos três adapters, com README EN/PT-BR. Typecheck, build, 32/32 testes e paridade de 57 referências e nove contratos passaram; detalhes e cenários em [validação](../../validation/FRIDAY-029-context-continuity.md). A verificação comportamental por cliente, revisão independente e HIL 3 permanecem pendentes; sem autorização de commit, push ou instalação em cliente real nesta tarefa.

Depois, mediante pedido explícito, o instalador atualizou as 19 skills Codex do Inventory. Uma nova prévia ficou sem mudanças e 19 referências de estado coincidiram com a fonte. A sessão em andamento não comprova recarga; teste comportamental permanece pendente.
