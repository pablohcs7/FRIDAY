# FRIDAY-028 — Descoberta e planejamento a partir do Inventory

> **Status:** IN PROGRESS
>
> **Etapa:** investigação

## Objetivo

Investigar o desvio entre a expectativa de aplicativo móvel do Inventory e a solução executada; avaliar as bases de inspiração e skills candidatas, implementar melhorias autorizadas e validá-las antes de reiniciar o projeto piloto.

## Fontes e dependências

AGENTS.md, README.md, docs/research/SOURCES.md, UPSTREAM-STUDY.md, EXECUTION-STATE.md, contratos atuais, arquivos e sessões disponíveis do Inventory e revisões das fontes registradas. Preservar licenças e proveniência. FRIDAY-025 continua com revisão independente e aceite próprios pendentes.

## Estado identificado

O Inventory registrou plataforma como questão aberta; o PRD aprovado descreveu uso no celular sem selecionar plataforma, e a TechSpec selecionou web responsiva. Uma conversa posterior registrou que o mantenedor esperava app mobile. A busca Orca informa índice de sessões desativado; a inspeção de conversas pode exigir outras fontes. Há sessão Inventory ativa: evitar edição concorrente.

## Escopo e decisões

Reconstituir a sequência e as apresentações efetivas; comparar descoberta, planejamento, gates e encaminhamentos com as duas bases congeladas e candidatos como grill-me, incluindo origem, licença e capacidades. Identificar alterações proporcionais nas skills, adapters e testes. Mudança material de contrato ou incorporação externa exige pacote concreto para HIL conforme AGENTS.md. A solicitação de reiniciar Inventory aplica-se após os ajustes; delimitar arquivos, estado Git, preservação necessária e sessão ativa antes de qualquer limpeza irreversível.

## Plano de execução

1. Inventariar sessões e evidências, incluindo limites de acesso e divergências de interpretação.
2. Auditar contratos, templates, fluxo e ferramentas reais das fontes; comparar capacidades e lacunas, licenças e alternativas.
3. Preparar proposta rastreável e decisões humanas aplicáveis; implementar os ajustes autorizados no core e adapters.
4. Verificar paridade, testes pertinentes e cenários de descoberta/gates; registrar limites e revisão necessária.
5. Após os ajustes, preparar e executar reinício do Inventory no escopo efetivamente identificado, sem afetar outros projetos ou sessões ativas.

## Critérios de aceite

- [ ] Diagnóstico com fontes e sequência de eventos distinguindo evidência de hipótese.
- [ ] Inventário das fontes e candidatos com proveniência e licenças.
- [ ] Melhorias aprovadas, implementadas e verificadas; limites registrados.
- [ ] Reinício do Inventory realizado após os ajustes, com escopo e resultado documentados.
- [ ] Estado e revisão independente atualizados; aceite final separado.

## Resultado da execução

Diagnóstico e comparação inicial registrados em [FRIDAY-028](../../validation/FRIDAY-028-inventory-discovery.md). Quatro contratos e oito cópias de adapter foram ajustados; typecheck, build e 27 testes passaram após correção de links. Por autorização expressa posterior, a raiz do Inventory foi limpa preservando `.git`; nenhum commit existia. A avaliação ampliada das fontes, validação comportamental, revisão independente e nova execução do Inventory continuam pendentes. Não houve commit ou push.

Após a publicação Gemini, o ID desta tarefa foi alterado de FRIDAY-027 para FRIDAY-028 e os mesmos quatro contratos foram reconciliados no terceiro adapter. Typecheck, build, 32 testes e a paridade das 12 cópias passaram. O mantenedor autorizou commit e push do conjunto; publicação não substitui revisão independente ou validação comportamental.
