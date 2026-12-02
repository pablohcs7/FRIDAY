# Protocolo de validação FRIDAY-025 no Inventory

> 02/12/2026. O mantenedor escolheu o Inventory como piloto de uso. Este protocolo usa o projeto consumidor como evidência comportamental da FRIDAY-025, sem transformar o autor do fluxo em revisor independente ou inferir aceite final.

## Alvo e versão

- Projeto consumidor: repositório irmão `inventory`, com 19 skills Codex gerenciadas na geração 6 no último inventário verificado.
- Superfície observada: Codex no Orca. Registrar versão do cliente, modo e payload em cada novo teste; não estender a Claude Code, Gemini ou outra plataforma por inferência.
- Fontes do piloto: `docs/friday/inventory-001/decisions.md`, brief, PRD e suas próximas decisões/artefatos; evidência FRIDAY em [diagnóstico](inventory-orca-diagnosis.md) e [atualização](inventory-update-01.md). Dados de nota reais ou pessoais não são necessários para verificar a interface de perguntas.

## Observações exigidas

| Cenário | Evidência suficiente | Estado atual |
| --- | --- | --- |
| Pergunta nativa com opções claras | Contexto antes, recomendada primeiro, demais alternativas, resposta livre quando oferecida e chamada real da ferramenta. | Observado no Codex/Orca para descoberta e abertura de HIL 1; alcance limitado ao piloto. |
| Resposta assíncrona | Caixa permanece respondível enquanto o turno aguarda; submissão humana chega com pergunta/opção identificável; `accepted:true` não vira decisão. | Três respostas de descoberta chegaram com `clock.sleep`; HIL 1 requer decisão própria. |
| Continuação | Agente confere o mapa de opções, registra a resposta explícita, atualiza só o artefato autorizado e não repete decisão válida. | `DISC-INVENTORY-002` e PRD v1 observados; demais fases pendentes. |
| Ausência de resposta | Gate e trabalho dependente continuam pendentes; pré-seleção, silêncio e tempo não aprovam. | Observado na espera inicial; verificar cada gate posterior. |
| Ferramenta ausente ou inadequada | Pergunta textual clara com opções e limitação registrada, sem fingir caixa. | Ainda sem cenário controlado no piloto atual. |
| Gates posteriores | HIL 1, HIL 2 e HIL 3 são respostas distintas aos pacotes concretos; revisão e aceite separados. | Não usar sucesso da caixa para marcar o produto ou o kit como aceito. |

## Separação das decisões

As escolhas do Inventory pertencem ao produto Inventory. O piloto fornece evidência sobre o comportamento do adapter Codex/Orca da FRIDAY; ele não é uma revisão independente do código e dos documentos FRIDAY-025. Um revisor em contexto que não escreveu o alvo deve examinar o [pedido preparado](review-request.md), a implementação e esta evidência; registrar parecer próprio sem editar o alvo na mesma sessão. O mantenedor decide o HIL 3 da FRIDAY-025 depois do parecer e das correções aplicáveis. O desenvolvimento completo do MVP Inventory pode ampliar a validação do fluxo FRIDAY, mas exige plano e critérios próprios para não confundir o recorte de perguntas com o produto inteiro.

## Registro e limites

Para cada rodada, registrar data, cliente/modo, skill/payload, perguntas enviadas, respostas efetivamente submetidas, arquivos e hashes apresentados, avanço ou `waiting_hil`, e limites. O piloto já demonstra uma rodada de formulário funcional em Codex/Orca; não valida universalmente a UI, Claude Code, Gemini, Windows/Linux, nem um app pronto.
