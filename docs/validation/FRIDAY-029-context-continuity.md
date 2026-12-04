# FRIDAY-029 — Continuidade de contexto

## Escopo e origem

O mantenedor autorizou em 03/12/2026 implementar a proposta de checkpoint e recomendação de nova sessão, condicionada a sinais disponíveis, com estimativas identificadas e sem transformar reinício em aprovação. A origem Colibri e as opções estão em [avaliação](../research/CONTEXT-CONTINUITY-ASSESSMENT.md). Nenhuma instrução de modo autônomo HIL, integração executável ou instalação do ContextBrake foi incorporada.

O núcleo orienta verificar sinais nas fronteiras, registrar origem e confiabilidade, preservar estado parcial e gates, verificar o checkpoint e oferecer escolha de continuidade. Sem sinal utilizável, não inventa percentuais ou presume uma janela. O fluxo e o coordenador de tarefas encaminham ao protocolo; checkpoint prepara a retomada. As três famílias de adapters recebem o conteúdo e os mapas de proveniência. A documentação de uso é pareada.

## Cenários a verificar

| Cenário | Comportamento esperado | Estado |
| --- | --- | --- |
| Sinal ausente | Continuar trabalho autorizado, sem fabricar percentual ou perguntas recorrentes. | Contrato escrito; comportamento real pendente. |
| Aviso ou limite do host | Concluir unidade compatível, validar handoff e recomendar nova sessão com escolha humana. | Contrato escrito; comportamento real pendente. |
| Aviso urgente no meio da unidade | Registrar parcial em ponto consistente, reconciliar processos, manter trabalho incompleto. | Contrato escrito; comportamento real pendente. |
| HIL pendente ou usuário escolhe continuar | Não inferir aprovação; preservar a escolha e não repetir sem novo motivo. | Contrato escrito; comportamento real pendente. |
| Falha de escrita ou processo desconhecido | Preservar evidência, informar limite e não declarar pausa segura. | Contrato escrito; comportamento real pendente. |
| Compactação ou retomada | Reconciliar fontes e decisões atuais; não inferir independência de revisão. | Contrato escrito; comportamento real pendente. |

## Verificações e limites

Em macOS, `pnpm --dir installer typecheck`, `build` e `test` passaram; foram 32/32 testes Node, com payload de 2.718.162 bytes. Uma conferência adicional comparou 57 referências de estado byte a byte com o core e nove contratos com o remapeamento de links esperado; `git diff --check` passou. Esses checks não exercitam o comportamento de uma sessão de agente.

A FRIDAY não mede automaticamente a janela nem instala o ContextBrake por essa alteração. Codex/Orca, Claude Code e Gemini exigem evidência de sessão para declarar o comportamento de continuidade validado. Revisão independente e aceite humano final são etapas separadas e pendentes. Não houve atualização de cliente real, commit ou push nesta tarefa.

Após solicitação explícita do mantenedor, as 19 skills Codex gerenciadas no Inventory foram atualizadas. A prévia posterior mostrou 19 itens sem mudança e as 19 referências de estado instaladas coincidem com a fonte. Uma sessão Inventory estava ativa; não foi verificado se recarregou as instruções. Essa atualização não demonstra que a recomendação ou a retomada ocorreram em sessão real.
