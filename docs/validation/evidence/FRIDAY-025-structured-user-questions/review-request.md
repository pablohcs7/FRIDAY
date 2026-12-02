# Pedido de revisão independente — FRIDAY-025

> Pendente. Este documento não é parecer.

## Objetivo

Revisar a implementação da preferência por perguntas estruturadas para decisões com alternativas claras, sem usar a conversa do autor como fundamento. A tarefa está em [FRIDAY-025](../../../plans/active/FRIDAY-025-structured-user-questions.md), o contrato aprovado em [decisões](../../FRIDAY-025-decisions.md), a proposta original em [especificação](../../../specs/FRIDAY-025-structured-user-questions.md) e os checks do autor em [validação](../../FRIDAY-025-structured-user-questions.md).

## Alvos

- `skills/core/references/hil.md`, 38 cópias `references/hil.md`, 38 `SKILL.md` e 38 mapas locais `references/provenance.md` dos adapters.
- `README.md` e `README.pt-BR.md`.
- `docs/research/CONTENT-PROVENANCE.md` e seu par `docs/en/research/CONTENT-PROVENANCE.md`.
- Plano, decisões, especificação e relatório FRIDAY-025.
- [Diagnóstico do piloto](inventory-orca-diagnosis.md) e [atualização autorizada no Inventory](inventory-update-01.md); a segunda prova conteúdo instalado, não comportamento da próxima sessão.
- O diagnóstico agora inclui reteste comportamental limitado da geração 6: três respostas chegaram pela caixa com turno aberto, e HIL 1 foi perguntado separadamente sem aprovação presumida. Conferir a delimitação dessa evidência.

## Perguntas ao revisor

1. A regra cobre HIL, escolhas claras e perguntas abertas que requerem resposta, usando campo livre nativo quando disponível, sem inventar alternativas nem forçar formulário em hosts sem ferramenta?
2. Contexto, consequências, recomendação, resposta livre e ausência de consentimento por default/silêncio estão inequívocos e consistentes nos dois adapters?
3. O conteúdo evita afirmar capacidades/validação de Codex e Claude Code que não foram observadas? A referência HIL é canônica e os notices/IDs permanecem íntegros?
4. Há contradição com autorização válida, `waiting_hil`, gates HIL 0–3 ou idioma canônico?
5. Os checks do autor sustentam apenas o alcance declarado? Quais achados bloqueiam HIL 3?
6. O [diagnóstico Orca/Inventory](inventory-orca-diagnosis.md) separa corretamente payload anterior, flag Codex desativada, chamada assíncrona real e reteste ainda pendente da correção de reconciliação? Há algum claim indevido de ferramenta disponível para gates?
7. A instrução de preservar o mapa ordenado de perguntas e opções permite recuperar uma resposta explícita posterior sem presumir aprovação nem repetir uma pergunta que já foi respondida?
8. A correção para ferramenta assíncrona distingue `accepted:true` de resposta humana, evita encerrar o turno enquanto a caixa precisa permanecer respondível e usa texto somente quando não há espera suportada? Os limites do teste em outra conversa foram descritos sem generalização para o Inventory ou Claude Code?

Emitir relatório novo com evidência, severidade, destino e veredito. Não editar o alvo na mesma sessão que emite o parecer. A revisão independente e o aceite final do mantenedor são etapas distintas.
