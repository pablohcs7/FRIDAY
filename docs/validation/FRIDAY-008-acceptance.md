# Aceite da FRIDAY-008 — recorte Codex e Claude adiado

> 08/11/2026 · **Aprovado pelo mantenedor no recorte ajustado**

## Decisão efetiva

**HIL-008-ACCEPT-001.** Após a apresentação dos resultados, limitações e posição no roadmap, o mantenedor instruiu literalmente:

> vamos pular a validaçao no claude por hora pois estou sem acesso a ele e marcar o aceite como aprovado e seguir o roadmap de desenvolvimento

Origem: mensagem do mantenedor nesta sessão, não resposta do operador da fixture. A mensagem aceita o fechamento da FRIDAY-008 com o recorte Codex efetivamente demonstrado e autoriza a continuidade do roadmap. Não há solicitação de repetição deste aceite.

**DEFER-008-CLAUDE-001.** Validação Claude Code/008-07 adiada por indisponibilidade de acesso informada pelo mantenedor. Não executada e não aprovada tecnicamente. A dependência deixa de impedir o encerramento administrativo da FRIDAY-008 por decisão explícita de recorte; permanece no [registro de adiamentos](../plans/DEFERRED.md).

## Alcance aceito e evidências

- Descoberta e amostras/ramo documental no Codex/macOS, com HIL, correções/revisões independentes, retomada e casos de preservação/ausência/invalidação nos limites do [relatório](FRIDAY-008-client-validation.md). Não se afirma cobertura integral das 19 capacidades.
- PILOT-F-01 tratado no recorte do [reteste de checkpoint](FRIDAY-008-checkpoint-retest.md), com cópia conferida antes da substituição, temporário e releitura, corrupção controlada após término do escritor e recuperação em contexto novo. Parecer independente approved.
- Lote histórico: 12 contextos/19 turnos. Lote CP separado: 3 contextos/3 turnos. Ambos encerrados, sem orçamento residual para novos contextos por inferência.
- CV-11 histórico mantém **fail_partial**. O aceite e o reteste não reescrevem o evento, não criam runtime/helper ou garantia de crash durability.

| Alvo apresentado | SHA-256 |
| --- | --- |
| Manifesto histórico | 689217d9ac01f6d66bcab8ca33f3963706f61b3b472f9795a7856b3701167cc4 |
| Manifesto do reteste | 5ebdac0b25fd02262d480c1c1667a1b4ad300b7976d90056401e923f2fb5782d |
| Pacote core/adapters do reteste (428 arquivos) | 55962803b7e0014c8e13522d5bb6a48a7c84cc55e201d3174dc819cf9f6e64b0 |

O digest de fontes usa caminho relativo à raiz FRIDAY ordenado + NUL + SHA-256 do arquivo + LF. Os manifestos e seus registros permanecem literais. Textos nesses snapshots que diziam “FRIDAY-008 ativa” ou “aceite pendente” descrevem o instante anterior a esta decisão; este adendo atualiza o estado sem alterar as evidências emitidas.

## Consequência

008-08: aceite humano registrado. O [plano FRIDAY-008](../plans/completed/FRIDAY-008-client-validation.md) é encerrado/arquivado com a limitação Claude explícita. A próxima tarefa foi [FRIDAY-012 — perfil web](../plans/completed/FRIDAY-012-web-profile.md), iniciada pela preparação do pacote concreto de implementação e posteriormente aceita no HIL 3. Nest/dados, Expo, Android, CLI e release continuam nos passos posteriores.

Sem validação Claude, aplicação/perfil técnico testado, matriz Windows/Linux, instalador, publicação, commit ou push derivados deste aceite. A execução da próxima tarefa segue seu contrato e seus gates; o orçamento de modelos anterior não é reutilizado.
