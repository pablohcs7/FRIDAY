# FRIDAY-028 — Diagnóstico e validação inicial

Data: 02/12/2026. O Inventory é piloto de descoberta e não comprova execução universal de nenhuma skill.

## Sequência observada

O registro `DISC-INVENTORY-001` associa a resposta humana à opção “uma família no celular”. A descoberta listou a plataforma como aberta. O PRD aprovado definiu jornada no celular e viewport, mas disse que a plataforma técnica não estava escolhida. A TechSpec selecionou SPA web e justificou a escolha pela ausência de necessidade nativa aprovada; o pacote foi aprovado no HIL 2. Na conversa posterior “Verificar tecnologias do app”, o mantenedor esclareceu que esperava um aplicativo mobile. A aprovação do pacote ocorreu, mas o uso no navegador e o significado de aplicativo instalável não foram explicitamente resolvidos na descoberta registrada. Não se conclui, a partir desses documentos, que o usuário tenha escolhido web com compreensão dessa distinção.

O índice de busca do Orca retornou `unavailable: disabled`; foram consultados os resumos das sessões abertas e os artefatos do Inventory, não todas as mensagens históricas. O fluxo HIL formal existia; a lacuna observada é a passagem de uma questão material aberta para uma solução sem confirmar a intenção prática.

## Fontes e candidatos

O estudo anterior FRIDAY-003 registra as revisões fixas das duas bases, matriz de 16 skills SDD, 16 prompts e categorias de 23 ferramentas. Em particular, já decidiu incorporar uma entrevista interna ao `friday-discover`, em lugar de tornar `grilling` uma dependência obrigatória. Essa decisão não prova que o procedimento implementado era suficiente.

Consulta adicional: [mattpocock/skills](https://github.com/mattpocock/skills/tree/fe3b143d813e0d9f0b22531e4e4c5f239745d643), revisão `fe3b143d813e0d9f0b22531e4e4c5f239745d643`, licença MIT, Matt Pocock 2026. `grill-me` encaminha a `grilling`; esta organiza perguntas por dependência, recomenda respostas, aguarda decisões e investiga fatos disponíveis. `grill-with-docs` acrescenta modelagem de domínio; `to-spec` sintetiza em issue tracker. Recomenda-se incorporar princípios de entrevista proporcionais ao fluxo existente, sem obrigar delegação, tracker, instalação externa ou confirmação universal adicional. Não houve cópia textual de código ou instruções upstream; a origem foi identificada nos mapas locais. As demais skills candidatas ainda requerem avaliação individual de relevância, licença e impactos.

Análise paralela em 02/12/2026 releu [grilling da Colibri](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/grilling/SKILL.md), [brainstorm do toolkit](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/docs/prompts/04-brainstorm-to-plan.md) e o [fluxo de conceito](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-explorar-conceito/SKILL.md). Identificou valor adicional em recalcular dependências após cada resposta, comparar interpretações práticas e registrar impacto e destino das perguntas. As instruções da origem que exigem subagentes, opções para toda pergunta ou confirmação universal não são adotadas automaticamente: capacidades e autorizações do host, perguntas abertas e gates FRIDAY prevalecem. Uma avaliação comportamental comparativa em sessões reais continua necessária; o levantamento anterior de todas as categorias não equivale a reauditoria integral de cada ferramenta externa nesta rodada.

Outros candidatos examinados no mesmo pin Matt: `grill-with-docs` combina entrevista e modelagem de domínio; `wayfinder` distingue decisões de tarefas; `to-spec` depende de tracker e sobrepõe documentação existente; `prototype`, `tdd` e `improve-codebase-architecture` atendem necessidades condicionais posteriores. O [brainstorming Superpowers](https://github.com/obra/superpowers/blob/22f0b463e7a5e579904dd6211a520321035526f7/skills/brainstorming/SKILL.md), MIT Jesse Vincent 2025, reforça perguntas na linguagem do usuário e consequências concretas. Recomendação: testar os contratos ajustados antes de adicionar dependências ou skills; não presumir adoção dos fluxos completos.

Cenários propostos: com entrada “uma família no celular”, esclarecer acesso por navegador ou aplicativo instalado e aguardar resposta antes da escolha técnica; após resposta, abrir somente perguntas dependentes pertinentes. Como controle, uma escolha já registrada de Android instalado não deve ser repetida. Verificar rastreabilidade entre resposta, PRD, HIL 1, TechSpec e HIL 2, inclusive ausência de resposta. São cenários propostos, ainda não executados.

## Alterações e verificações

Os contratos `friday-discover`, `friday-specify-product`, `friday-design-solution` e `friday-flow` receberam instruções sobre entrevista em rodadas, consequências concretas, decisões pendentes, forma de entrega e verificação antes dos gates; foram reconciliados com os dois adapters. Typecheck e build passaram. Após correção de caminhos relativos nos adapters, os 27 testes do instalador passaram, incluindo paridade e links do payload. A primeira execução teve falha nessa paridade e foi corrigida. Isto verifica consistência documental e empacotamento, não obediência do agente em cliente real. Revisão independente e ensaio comportamental continuam pendentes.

## Reinício do Inventory

O projeto estava sem commits e possuía arquivos não rastreados, inclusive código e documentação; seu estado não é recuperável pelo Git. Após autorização expressa para limpar, em 02/12/2026, o servidor Vite anteriormente observado já não estava em execução. Todo o conteúdo da raiz do Inventory foi removido, preservando apenas `.git`; `git status --short` ficou vazio. A sequência essencial do incidente está registrada acima; os arquivos anteriores do Inventory foram removidos. O novo desenvolvimento, a avaliação ampliada das fontes e a validação comportamental das mudanças permanecem pendentes.

Posteriormente, o mantenedor executou a instalação `full` Codex no Inventory. A consulta local do instalador listou 19 skills gerenciadas sem alterações; isso confirma o estado gerenciado relatado, não a descoberta ou execução em uma nova sessão. O piloto comportamental segue pendente.

## Reconciliação com Gemini

Após a publicação do suporte Gemini, a tarefa Inventory recebeu o ID FRIDAY-028 para evitar colisão com FRIDAY-027 Gemini. Os quatro contratos foram reconciliados também no adapter Gemini, com o mesmo conteúdo canônico e remapeamento dos links locais; mapas de proveniência dos três adapters foram atualizados. Typecheck, build e 32/32 testes do instalador passaram; paridade dos 12 contratos foi conferida. Isso não executou conversa Gemini nem atualizou as skills instaladas no Inventory. Revisão independente e validação comportamental continuam pendentes.
