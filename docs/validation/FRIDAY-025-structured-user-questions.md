# FRIDAY-025 — validação local das perguntas estruturadas

> 01/12/2026 · Validação do autor, documental/estática e de empacotamento. Revisão independente e HIL 3 pendentes.

## Entrega examinada

O [contrato HIL](../../skills/core/references/hil.md) agora instrui chamar a ferramenta nativa para toda pergunta que requer resposta quando ela estiver exposta e puder ser usada no modo atual. Diferencia escolha clara, pergunta aberta com campo livre e ausência de ferramenta adequada. Exige contexto anterior, opção recomendada primeiro, alternativas com consequência, resposta livre quando suportada e resposta humana enviada antes de avançar. As 38 entradas de [Codex](../../skills/adapters/codex/) e [Claude Code](../../skills/adapters/claude-code/) contêm orientação curta por cliente. Os [READMEs EN](../../README.md) e [PT-BR](../../README.pt-BR.md) explicam o comportamento condicional. IDs e gates não mudaram.

## Verificações executadas

| Check | Resultado |
| --- | --- |
| Inventário de adapters | 19 diretórios Codex e 19 Claude Code; 38/38 entradas mandam chamar ferramenta nativa quando exposta e utilizável, com recomendação primeiro para escolhas e campo livre para perguntas abertas. Codex cita `request_user_input`; Claude Code cita `AskUserQuestion` condicionalmente. |
| Paridade HIL | 38/38 referências `hil.md` byte-idênticas ao core após a edição. |
| Recursos e avisos | Links locais dos 38 `SKILL.md` resolvem; 114/114 notices nos adapters byte-idênticos aos avisos core correspondentes. |
| Proveniência | 38 mapas locais indicam a adição original FRIDAY-025; notas pareadas EN/PT-BR no registro global preservam revisões e avisos upstream. |
| TypeScript/empacotamento | `pnpm run typecheck` e `pnpm run build` passaram no instalador local após HIL-025-CHANGE-001; catálogo com 19 skills, cinco bundles, 1.613.485 bytes de payload. O payload compilado contém a nova orientação em `friday-flow` para ambos os adapters. |
| Testes existentes | `pnpm run test`: 27/27 passaram após a edição final, em raízes temporárias. Esses testes não avaliam a UI de perguntas dos clientes. |
| Integridade documental | Links relativos dos novos documentos verificados; `git diff --check` sem erro. |

Após a correção do mapa de respostas assíncronas, 38/38 cópias HIL foram reconciliadas com o core e 38/38 entradas receberam orientação curta; `pnpm run typecheck`, `pnpm run build` (19 skills, cinco bundles, 1.645.329 bytes) e `pnpm run test` (27/27) passaram novamente. Esses checks não testam a recuperação pelo agente em uma nova sessão real.

Após o relato de que o formulário desaparecia ao final do turno, a regra de adequação ganhou orientação de espera por resposta submetida ou fallback textual. 38/38 cópias HIL e 38/38 entradas foram verificadas; typecheck, build (19 skills, cinco bundles, 1.676.451 bytes) e 27/27 testes Node passaram. A [segunda atualização do Inventory](evidence/FRIDAY-025-structured-user-questions/inventory-update-01.md) instalou esta redação na geração 6, com 258 arquivos equivalentes à fonte e nova prévia `unchanged`. Na etapa de instalação, a persistência da caixa e a espera efetiva ainda não estavam validadas.

Reteste posterior no [Inventory/Orca](evidence/FRIDAY-025-structured-user-questions/inventory-orca-diagnosis.md): a caixa permaneceu respondível, três escolhas explícitas chegaram ao agente enquanto `clock.sleep` mantinha o turno aberto, e o mapeamento foi registrado antes de preparar a proposta HIL 1. Uma nova caixa HIL 1 estava aberta e aguardava resposta no momento da inspeção; não havia aprovação de produto. O comportamento foi observado somente nessa sessão Codex/Orca; Claude Code e outras superfícies permanecem não testados.

## Cenários revisados no contrato

| Situação | Instrução presente | Evidência nesta rodada |
| --- | --- | --- |
| HIL com alternativas mutuamente exclusivas | Contexto antes; ferramenta nativa adequada; recomendação primeira e identificada; outras opções com consequências; seleção única. | Revisão do texto, sem execução de gate em cliente após a mudança. |
| Resposta livre ou nova proposta | Preservar campo livre/outra opção quando suportado; reconciliar novo escopo antes de executar. | Revisão do texto. |
| Pergunta aberta | Chamar campo livre nativo quando exposto e adequado; texto somente como fallback, sem alternativas inventadas. | Revisão do texto, sem teste de UI com o novo payload. |
| Ferramenta indisponível/inadequada | Texto claro com opções e recomendação; registrar limitação relevante, sem simular formulário. | Revisão do texto. |
| Opção pré-selecionada ou nenhuma resposta | Sem decisão; manter trabalho dependente em `waiting_hil`. | Revisão do texto. |
| Resposta posterior a pergunta assíncrona | Preservar mapa ordenado de perguntas/opções, conferir resposta contra a chamada real e não repetir escolha mapeável. | Falha observada no Inventory; contrato corrigido, reteste pendente. |
| Autorização anterior válida | Não repetir o gate apenas para trocar a interface. | Revisão do texto. |

## Limites e continuidade

Esta rodada prova presença, paridade e empacotamento do conteúdo, não obediência geral do modelo. O [diagnóstico do piloto no Orca](evidence/FRIDAY-025-structured-user-questions/inventory-orca-diagnosis.md) registra a primeira tentativa com payload anterior e opções em texto. Em reteste posterior, o Inventory estava na geração 4 e o Codex chamou `request_user_input_async` para três perguntas. O usuário informou que as caixas apareceram; o terminal mostrou o turno encerrado sem resposta. Ao receber `1. b 2. a 3. a`, o agente afirmou incorretamente que havia feito apenas duas perguntas e pediu confirmação; o JSONL da chamada confirma três. O contrato foi corrigido para preservar e consultar o mapa ordenado antes de repetir uma pergunta. As escolhas foram recuperadas no Inventory como descoberta, sem HIL 1. Com autorização específica posterior, a [atualização das skills Codex](evidence/FRIDAY-025-structured-user-questions/inventory-update-01.md) foi aplicada e verificada na geração 5. A ferramenta assíncrona explica o encerramento do turno, mas a retomada correta após a nova instrução ainda não foi testada. O Codex CLI local 0.172.0 informou `default_mode_request_user_input=false` fora do override por processo; a combinação exata de flags da sessão anterior não foi inspecionada. Claude Code não foi executado e não está disponível no PATH local observado. Esta tarefa não alterou settings, testou Windows/Linux, fez commit, push ou publicação.

Preparar [revisão independente](evidence/FRIDAY-025-structured-user-questions/review-request.md) de semântica, paridade e claims. Corrigir achados antes de HIL 3. Aceite humano final é separado do parecer.
