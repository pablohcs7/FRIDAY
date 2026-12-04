# FRIDAY-025 — perguntas estruturadas em decisões do usuário

> **Status:** WAITING_INDEPENDENT_REVIEW_AND_HIL3 — piloto Codex/Orca da caixa passou no recorte observado; demais clientes não testados
>
> **Etapa:** desenho de contrato instrucional

## Objetivo

Tornar padrão da FRIDAY uma pergunta estruturada nativa quando houver alternativas claras e o cliente oferecer ferramenta apropriada, com contexto prévio, recomendação explícita, resposta livre quando disponível e decisão humana comprovada. Preservar pergunta aberta e fallback textual quando adequados.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, [contrato HIL](../../../skills/core/references/hil.md), [contrato de fluxo](../../../skills/core/contracts/friday-flow.md), [contrato de triagem](../../../skills/core/contracts/friday-triage.md), as 38 entradas dos dois adapters, suas referências HIL, e o [pacote de decisão](../../specs/FRIDAY-025-structured-user-questions.md). A solicitação do mantenedor em 01/12/2026 define a intenção de produto, sem autorizar implementação antes dos gates aplicáveis.

## Dependências e autorização

O mantenedor respondeu “pode implementar” ao pacote concreto. [HIL-025-LEVEL-001, HIL-025-PRODUCT-001 e HIL-025-EXEC-001](../../validation/FRIDAY-025-decisions.md) registram o alcance inicial. [HIL-025-CHANGE-001](../../validation/FRIDAY-025-decisions.md) esclarece a correção após feedback: chamar a ferramenta nativa adequada para toda pergunta que requer resposta, inclusive campo livre em pergunta aberta. A pergunta estruturada HIL 0 anterior não teve resposta; a autorização inicial é o texto posterior do mantenedor. Autorizações anteriores para FRIDAY-020 não cobrem esta mudança de comportamento. Posteriormente, o mantenedor autorizou explicitamente atualizar as skills Codex gerenciadas no Inventory; a [evidência](../../validation/evidence/FRIDAY-025-structured-user-questions/inventory-update-01.md) delimita essa ação. Commit, push, publicação e alterações de configuração do cliente não foram autorizados.

## Estado identificado

O HIL core já manda preparar fontes, limites, opções e recomendação, usar ferramenta nativa disponível ou texto, e não inferir consentimento de silêncio. Todas as 38 entradas dizem apenas “native tool for questions and progress, or text”; não especificam seleção estruturada, ordem da recomendação, resposta livre nem distinção entre pergunta aberta e escolha. A referência HIL está copiada em 19 skills por adapter. O Codex deste contexto expõe ferramenta de pergunta estruturada com seleção e resposta livre; isso não prova a mesma superfície em todos os modos/clientes. Claude Code não foi testado nesta tarefa.

Após HIL-025-CHANGE-001, o [diagnóstico do Orca](../../validation/evidence/FRIDAY-025-structured-user-questions/inventory-orca-diagnosis.md) encontrou 19 skills Codex instaladas no Inventory com redação anterior à correção, enquanto o CLI Codex local 0.172.0 informou `default_mode_request_user_input=false`. O usuário observou opções em texto. Num reteste posterior, o Inventory estava na geração 4 e a sessão chamou `request_user_input_async` para três perguntas; o usuário informou que as caixas apareceram. O turno terminou antes das respostas. Após a resposta `1. b 2. a 3. a`, o agente afirmou incorretamente que havia apresentado apenas duas perguntas e pediu confirmação. O JSONL da chamada confirma três. O contrato agora instrui preservar e reconciliar o mapa ordenado de pergunta/opções antes de repetir a coleta; o reteste desta correção permanece pendente.

## Escopo e não escopo

Propor atualização da referência canônica HIL, cópias dos adapters, instrução curta nas 38 entradas e validação estática/comportamental proporcional. Fora do pacote HIL 2 inicial: plugin, UI própria, configuração do cliente, instalação no Inventory, mudança dos gates ou da semântica de autorização, alegação de suporte universal de Codex/Claude Code. A atualização pontual das skills Codex no Inventory foi autorizada depois, de forma específica, e não amplia os demais itens.

## Decisões permitidas autonomamente

Depois de HIL 2, resolver redação, ordem das edições e checks de paridade sem mudar o contrato aprovado. Qualquer exigência de ferramenta específica, mudança de gate ou eliminação do fallback textual será material e voltará a HIL.

## ADRs e impactos

Impacto no contrato instrucional público e na experiência de decisão em ambos os adapters. Sem API executável, JSON, persistência ou migration. A ferramenta efetiva depende do host; o conteúdo deve instruir comportamento condicional e registrar limitações observadas.

## Plano de implementação

1. Registrar HIL 0/1/2 sobre o pacote concreto, com fontes e hashes preservados.
2. Reconciliar PRD, solução e tarefas no alcance aprovado, sem ampliar o contrato.
3. Editar core e adapters em lotes, preservando IDs, links, proveniência e notices; conferir paridade.
4. Executar checks estáticos e cenários de decisão/abertura/fallback no contexto disponível, com evidência sem afirmar Claude Code não testado.
5. Revisão independente e HIL 3 separados; somente então arquivar o plano.

## Arquivos e módulos esperados

`skills/core/references/hil.md`, suas cópias nos adapters, `skills/adapters/{codex,claude-code}/*/SKILL.md`, mapas de proveniência locais, READMEs pareados, evidência/relatório de validação e os documentos de plano/estado. A proveniência registra a adição original FRIDAY sem trocar as fontes congeladas.

## Estratégia de validação

Conferir 19 IDs e 38 entradas, paridade da referência HIL, links locais, notices e ausência de configurações/instalações. Exercitar exemplos: escolha com recomendação, resposta livre, pergunta aberta, ausência de ferramenta e nenhuma resposta. Um teste estático prova conteúdo, não comportamento do cliente. Codex real e Claude Code só serão declarados validados se houver sessão/evidência específica.

## Riscos conhecidos

As ferramentas nativas e suas opções variam por superfície e modo. Fixar nome/assinatura em conteúdo comum pode quebrar outro cliente. Pré-seleção pode ser confundida com aprovação; o contrato deve proibir essa inferência. A árvore de trabalho contém alterações anteriores; revisar apenas o diff atribuído.

O Codex CLI local tem um flag de pergunta em modo padrão desativado. A FRIDAY não pode abrir caixa se a ferramenta não for exposta ou permitida pelo host; ativação de feature global ou configuração do Orca não faz parte deste HIL 2 nem é autorizada por inferência.

## Critérios de aceite

- [x] HIL 0, produto e HIL 2 registrados para o contrato concreto.
- [x] Regra consistente no core e nos dois adapters sem obrigar ferramenta ausente.
- [ ] Testes e limites por cliente registrados; revisão independente separada (testes/limites registrados; parecer pendente).
- [ ] HIL 3 final e estado atualizado; plano arquivado somente após aceite.

## Resultado da execução

HIL 0/1/2 e a correção HIL-025-CHANGE-001 registrados em [decisões](../../validation/FRIDAY-025-decisions.md). Referência HIL canônica, 38 cópias locais, 38 entradas e 38 mapas de proveniência atualizados; READMEs EN/PT-BR e notas de proveniência pareadas explicam a regra e sua origem. [Relatório local](../../validation/FRIDAY-025-structured-user-questions.md): 38/38 entradas, 38/38 cópias HIL, 114/114 notices, links locais, typecheck/build e 27/27 testes Node passaram na primeira correção. O [diagnóstico](../../validation/evidence/FRIDAY-025-structured-user-questions/inventory-orca-diagnosis.md) registra a chamada de `request_user_input_async` para três perguntas, a resposta `1. b 2. a 3. a` e a contagem incorreta de duas perguntas na retomada. O mapa foi recuperado no Inventory como descoberta, sem HIL 1. O contrato agora exige preservação e reconciliação do mapa antes de repetir a pergunta; 38/38 cópias HIL e 38/38 entradas reconciliadas, typecheck/build e 27/27 testes Node passaram após essa correção, com payload de 1.645.329 bytes. Uma [atualização específica autorizada](../../validation/evidence/FRIDAY-025-structured-user-questions/inventory-update-01.md) aplicou as 19 skills Codex gerenciadas no Inventory, geração 5, com 258 arquivos equivalentes à fonte. Claude Code `not run`. [Pedido de revisão independente](../../validation/evidence/FRIDAY-025-structured-user-questions/review-request.md) preparado. Reteste da correção em nova sessão, parecer, HIL 3 e arquivamento pendentes. Nenhum commit, push, publicação ou configuração de cliente foi feito.

Novo feedback mostrou a caixa de `request_user_input_async` desaparecendo quando o agente enviava a mensagem final. O [diagnóstico](../../validation/evidence/FRIDAY-025-structured-user-questions/inventory-orca-diagnosis.md) preserva a observação e distingue confirmação de exibição de resposta. Outra conversa Codex/Orca recebeu resposta pela caixa com o turno ainda aberto. O core, as 38 cópias HIL e as 38 entradas agora instruem esperar por resposta com mecanismo suportado pelo host ou usar fallback textual quando não houver forma de manter a caixa utilizável. Typecheck, build e 27/27 testes Node passaram com payload de 1.676.451 bytes. A [segunda atualização autorizada](../../validation/evidence/FRIDAY-025-structured-user-questions/inventory-update-01.md) aplicou 19 skills Codex no Inventory, geração 6; 258 arquivos equivalentes à fonte e prévia posterior `unchanged`. A execução dessa regra pelo agente do Inventory, revisão independente, HIL 3 e arquivamento permanecem pendentes. Nenhuma configuração de cliente, commit, push ou publicação foi alterada.

O [reteste na geração 6](../../validation/evidence/FRIDAY-025-structured-user-questions/inventory-orca-diagnosis.md) observou três respostas pelo formulário com `clock.sleep` mantendo o turno aberto; o agente registrou as escolhas, atualizou o PRD proposto e abriu a caixa HIL 1 sem inferir aprovação. A pergunta HIL 1 é do Inventory e estava sem resposta na inspeção. A validação comportamental limita-se a essa sessão Codex/Orca; revisão independente e HIL 3 da FRIDAY-025 continuam pendentes.

O mantenedor escolheu o Inventory como meio de [validação comportamental](../../validation/evidence/FRIDAY-025-structured-user-questions/inventory-validation-protocol.md) da FRIDAY. O protocolo define evidência por pergunta, resposta e gate sem substituir o parecer independente da implementação nem o aceite humano final. O agente do Inventory pode continuar seu trabalho; esta tarefa não edita seus artefatos durante uma sessão ativa.

Em 03/12/2026, o mantenedor solicitou explicitar a espera pela resposta. O núcleo, as 57 referências HIL e as 57 entradas dos adapters Codex, Claude Code e Gemini orientam repetir esperas limitadas enquanto a caixa continuar utilizável e o host permitir, respeitando resposta, cancelamento, instrução do usuário e limites reais. Um intervalo esgotado não é decisão; sem mecanismo adequado, mantém-se o fallback textual. Mapas de proveniência atualizados. Typecheck, build e 32/32 testes do instalador passaram. A repetição prolongada ainda não foi testada em cliente real; revisão independente e HIL 3 permanecem pendentes. Nenhuma skill foi instalada em cliente real nesta alteração.

O mantenedor autorizou em seguida a atualização no Inventory. A prévia apresentou 19 substituições gerenciadas, aplicadas pelo instalador; uma nova prévia mostrou conteúdo sem mudança e as 19 referências HIL instaladas coincidem com a fonte Codex. Havia uma conversa do Inventory aguardando decisão durante a atualização; a aplicação não prova recarga naquela sessão. Teste comportamental prolongado, revisão independente e HIL 3 permanecem pendentes.
