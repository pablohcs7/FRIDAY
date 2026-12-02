# Handoff — FRIDAY

[English](../en/plans/HANDOFF.md)

> **Estado corrente:** 02/12/2026. FRIDAY-026 publicou por commit/push autorizado as mudanças pendentes após remover dos READMEs a referência a Avengers Campus. FRIDAY-025 passou no reteste limitado Codex/Orca e aguarda revisão independente e HIL 3. O piloto Inventory ainda não provou um MVP de ponta a ponta em cliente real.

## Retomada

1. Abra a raiz deste repositório e confira `git status`, inclusive arquivos não rastreados. Não presuma que a conversa anterior descreve o worktree.
2. Leia [AGENTS](../../AGENTS.md), [README](../../README.md), [SOURCES](../research/SOURCES.md), [estado de execução](EXECUTION-STATE.md), [plano concluído FRIDAY-020](completed/FRIDAY-020-language-migration.md), [contrato de idioma aprovado](../specs/FRIDAY-020-language-contract.md), [aceite final](../validation/FRIDAY-020-acceptance.md), [política](../research/LANGUAGE-POLICY.md) e [relatório local](../validation/FRIDAY-020-language-migration.md).
3. Leia os pareceres [01](../validation/evidence/FRIDAY-020-language-migration/review-independent-01.md), [02](../validation/evidence/FRIDAY-020-language-migration/review-independent-02.md), [03](../validation/evidence/FRIDAY-020-language-migration/review-independent-03.md), [04](../validation/evidence/FRIDAY-020-language-migration/review-independent-04.md) e [05](../validation/evidence/FRIDAY-020-language-migration/review-independent-05.md). O parecer 05 é favorável com nota de limite; os anteriores permanecem como histórico dos alvos examinados.
4. Use [TASK-TEMPLATE](TASK-TEMPLATE.md) para novas tarefas. O [checkpoint datado](CHECKPOINT-2026-11-23.md) preserva o handoff extenso anterior, com sua cronologia e alegações próprias de então; os [planos concluídos](completed/) e [registros de validação](../validation/) mantêm decisões e evidências históricas.

## Próxima ação autorizada

Submeter [FRIDAY-025](active/FRIDAY-025-structured-user-questions.md) à [revisão independente preparada](../validation/evidence/FRIDAY-025-structured-user-questions/review-request.md). O [reteste do piloto](../validation/evidence/FRIDAY-025-structured-user-questions/inventory-orca-diagnosis.md) mostrou a geração 6 no Codex/Orca mantendo o turno aberto com `clock.sleep`, recebendo três respostas pela caixa e abrindo HIL 1 sem aprová-lo por inferência. HIL 1 é decisão separada do Inventory; revisão independente e HIL 3 da FRIDAY-025 continuam pendentes. Claude Code e outras superfícies não foram validados. A [publicação de fonte FRIDAY-026](completed/FRIDAY-026-readme-and-pending-publication.md) não substitui esses gates nem constitui release.

O projeto consumidor do piloto está em `../inventory/`. Seu [handoff](../../../inventory/docs/HANDOFF.md) e [plano de descoberta](../../../inventory/docs/plans/active/INVENTORY-001-discovery.md) registram a ideia e as decisões ainda abertas. O repositório local ainda não tem app, remoto ou commit; o instalador registra 19 skills Codex gerenciadas na geração 6, e a sessão anterior usou `friday-flow`. O comportamento da última correção ainda não foi observado no agente do Inventory. Retomar lá a descoberta antes de escolher produto, stack e integração; outras instalações ou alterações de configuração exigem autorização específica.

O [fluxo macOS FRIDAY-021](../validation/FRIDAY-021-macos-installer-flow.md) passou em pacote compilado: 27/27 testes Node, 21/21 checks de CLI e 13/13 cenários de menu com e sem `NO_COLOR`. Ele não valida descoberta das skills em Codex ou Claude Code nem um MVP desenvolvido com FRIDAY. Esse piloto precisa de tarefa e evidência próprias.

Preparar tarefa separada e proposta concreta para a próxima lacuna escolhida: Windows x64, Linux x64 nativo, descoberta adicional em clientes reais ou empacotamento/distribuição. O [aceite HIL-018-ACCEPT-001](../validation/FRIDAY-018-acceptance.md), a [revisão 02](../validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-02.md) e o [plano concluído](completed/FRIDAY-018-installer-platform-matrix.md) delimitam o recorte daquela matriz; a instalação Codex no Inventory tem evidência própria. A [revisão 01](../validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-01.md) permanece historicamente `rejected`. Windows e Linux x64 nativo estão `not run`; Linux amd64 executado foi emulado. O commit/push FRIDAY-026 não autoriza release, npm publish nem publicação futura sem escopo próprio.

## Escopo observado

Existem 19 contratos no core, 19 árvores de skill por cliente e CLI/menu local em `installer/`. O CLI e o menu FRIDAY-017 tiveram aceite apenas nos recortes macOS com raízes temporárias registrados. As fixtures de aplicação e seus aceites têm limites separados. O kit não contém runtime de aplicação nem helper executável de checkpoint. Reutilize convenções do projeto consumidor e preserve decisões HIL válidas no mesmo conteúdo/escopo. O estado corrente de cada frente está em [EXECUTION-STATE](EXECUTION-STATE.md); o checkpoint datado não o substitui.
