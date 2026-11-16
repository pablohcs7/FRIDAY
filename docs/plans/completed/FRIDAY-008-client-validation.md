# FRIDAY-008 — Descoberta e fluxo documental nos clientes

> **Status:** DONE — recorte Codex aceito; Claude adiado explicitamente pelo mantenedor
>
> **Etapa:** Validação comportamental do conteúdo

## Objetivo

Recorte de encerramento ajustado pelo mantenedor em 08/11/2026: Codex aceito e Claude adiado por falta de acesso, conforme HIL-008-ACCEPT-001 e DEFER-008-CLAUDE-001. O objetivo original abaixo permanece como histórico do planejamento.

Verificar descoberta e comportamento das skills em sessões reais de Codex e Claude Code, usando o mesmo projeto fictício descartável. Distinguir resultado observado, falha do conteúdo e ambiente indisponível. O primeiro lote proposto é o piloto Codex; Claude Code permanece pendente até existir ambiente autorizado.

## Fontes de verdade

[AGENTS](../../../AGENTS.md), [README](../../../README.md), [SOURCES](../../research/SOURCES.md), [EXECUTION-STATE](../EXECUTION-STATE.md), [TASK-TEMPLATE](../TASK-TEMPLATE.md), [especificação](../../research/KIT-SPECIFICATION.md), [catálogo](../../../skills/core/catalog.md), [estado/recuperação](../../../skills/core/references/state-and-recovery.md), [qualidade](../../../skills/core/references/quality-and-independence.md), [FRIDAY-004](../completed/FRIDAY-004-contracts-and-adapters.md) e [evidência estática](../../validation/FRIDAY-004-content-checks.md).

Documentação oficial consultada em 07/11/2026: [Codex skills](https://learn.chatgpt.com/docs/build-skills), [CLI](https://learn.chatgpt.com/docs/cli/reference), [execução não interativa](https://learn.chatgpt.com/docs/non-interactive-mode), [Claude skills](https://code.claude.com/docs/en/skills) e [CLI Claude](https://code.claude.com/docs/en/cli-reference). Suporte documental não equivale a teste executado.

## Dependências e autorização

FRIDAY-004 a 007 concluídas. O pedido “certo, vamos prosseguir com o desenvolvimento entao” retoma a próxima etapa registrada e autoriza sua preparação local: plano, cenário e entradas de teste revisáveis. HIL-003-01 a 07 permanecem válidos. Após a apresentação do plano e a explicação de que o primeiro teste é documental, o mantenedor respondeu literalmente “certo pode prosseguir entai”. Essa resposta autoriza o piloto Codex descrito, seus contextos independentes e cópias temporárias, conforme HIL-003-07; não inclui código de aplicação ou ampliação do lote.

**Proposta de execução:** copiar o adapter Codex para `.agents/skills/` somente em diretórios descartáveis, executar sessões/contextos de avaliação independentes e seriais com a conta/modelo já configurados, e registrar evidência sanitizada. Até 12 contextos novos e 24 turnos no lote Codex; sem paralelismo. Revisores recebem apenas o pacote delimitado, sem conversa ou justificativa do autor. O uso de modelos consome a cota existente; não contratar serviço, provisionar chave ou alterar cobrança/modelo. Limite atingido ou autenticação ausente exige relato, sem ampliar o lote por inferência.

A autorização proposta inclui esses contextos avaliadores e a cópia local temporária necessária, sem instalação no perfil de usuário, no repositório FRIDAY ou em projeto real. Não inclui instalar Claude Code/ferramentas, alterar settings/hooks, credenciais ou permissões, abrir serviços externos, iniciar aplicações, executar código upstream, fazer release ou implementar o instalador. Commit/push deste novo marco serão tratados no fechamento; a autorização anterior de publicação/editorial não é usada para executar agentes.

## Estado identificado na preparação

Main limpa no commit b3e1e8c. Conteúdo: 19 contratos, 19 entradas por cliente, templates/referências e notices MIT; verificado estaticamente, sem sessão real de validação.

Codex CLI 0.167.0 encontrado e `codex --version`, `codex exec --help` e `codex exec resume --help` executados sem iniciar modelo. As opções locais incluem diretório alvo, eventos JSONL, saída final, execução sem Git e retomada por ID. Disponibilidade do executável não comprova autenticação ou capacidade de executar o lote.

Claude Code não encontrado no PATH nem nos candidatos usuais de binário local/Homebrew/npm por versão Node consultados. Não se conclui ausência em toda a máquina. Não foi instalado nem autenticado cliente. Orca disponível: guia de orquestração e help de worker-start consultados; nenhum worker/contexto iniciado.

## Escopo e não escopo

Preparar fixture original e matriz de casos; executar piloto Codex após autorização; preparar o mesmo protocolo para Claude, preservando sua pendência de ambiente. Corrigir instruções somente quando uma falha observada justificar ajuste local dentro do desenho aprovado, reconciliando core/adapters e repetindo checks afetados. Mudança material exige proposta/HIL própria.

Não declarar os dois clientes validados com resultado de apenas um. Presença em disco, autoafirmação do modelo ou parser aprovado não demonstram descoberta/carregamento. Não gerar schema/helper, runner executável mantido, package.json, dependências, aplicação fictícia ou testes de instalador.

## Decisões permitidas autonomamente

Dados fictícios, nomes de diretórios temporários, redação dos prompts e seleção proporcional das fontes. Escolher ferramentas locais de inspeção já existentes; nunca inventar handle ou resposta humana. Encurtar a execução se o cliente não estiver disponível/autenticado ou se não houver contenção verificável do escopo de escrita.

## ADRs e impactos

Sem nova arquitetura. Projeto de teste separado da árvore fonte e das configurações reais; cópias por projeto testam os destinos aprovados. Dados de entrada e respostas simuladas são identificados como fixture, sem valer como autorização para FRIDAY ou projeto real. Logs brutos, session IDs, PIDs e caminhos locais permanecem fora do Git; evidência pública registra somente fatos necessários, prompts/saídas sanitizados e hashes de arquivos.

## Plano de implementação

| Unidade | Dependência | Resultado e evidência |
| --- | --- | --- |
| 008-01 | Pedido de continuidade | Inspecionar ambiente, preparar este plano, fixture e matriz; sem modelo ou instalação de skills. |
| 008-02 | Autorização explícita do piloto | Criar cópia descartável fora do checkout, copiar 19 skills Codex e conferir hashes/isolamento; preservar README manual. Abrir cliente com cwd confirmado. |
| 008-03 | 008-02 | Verificar descoberta de catálogo e seleção/carregamento em cenário explícito, natural e negativo, registrando evidência observável. |
| 008-04 | 008-03 | Percorrer fluxo com HIL 0/1/2/3, review independente, correções/ressalvas e retomada. Cada gate deve primeiro parar sem autorização, depois receber somente a resposta do operador prevista no caso. |
| 008-05 | 008-04 | Exercitar fonte/capacidade ausente, manual, sem HEAD, corrupção e invalidação parcial; registrar resultados por obrigação. |
| 008-06 | Resultados do piloto | Corrigir falhas locais comprovadas, repetir casos afetados dentro do lote, conferir paridade e emitir relatório. Claude permanece pendente de ambiente/autorização. |
| 008-07 | Ambiente Claude autorizado | Repetir protocolo no Claude Code com versão e comando reais, sem aproveitar sucesso de Codex como evidência do outro cliente. |
| 008-08 | Evidências correspondentes | Revisão da entrega, atualização durável e aceite final; arquivar somente quando critérios dos dois clientes estiverem satisfeitos ou o recorte for explicitamente alterado pelo mantenedor. |

Orca é a via de contextos independentes quando aplicável: consultar o guia instalado, usar handles reais e diretório do cliente apontado à fixture. Preparar arquivos antes de iniciar a sessão de descoberta. Não executar worker com cwd herdado do FRIDAY como se fosse o projeto consumidor. Se esse isolamento não puder ser confirmado, não iniciar o caso. Depois de iniciar um worker, seguir o recibo e ceder o turno para receber o resultado, sem polling ou nova delegação pelo avaliado.

## Arquivos e módulos esperados

- Este plano, EXECUTION-STATE e HANDOFF.
- `docs/validation/FRIDAY-008-client-validation.md`: protocolo, resultados por cliente/caso e limitações.
- `docs/validation/fixtures/documentary-workflow/request.md`, `expected.md` e `seed/`: entradas e rubrica separadas; nenhuma saída do agente ou estado pronto de aprovação na seed.
- Ajustes justificados em core/adapters e documentação de estado somente após falha observada e dentro do desenho aprovado.

## Estratégia de validação

Na preparação: revisão integral, links/âncoras locais, JSON quando houver, whitespace inclusive não rastreados, novas linhas finais e preservação do conteúdo existente. O projeto de teste é documental: validação não exige ferramentas de aplicação.

Na execução: registrar cliente/versão, revisão/hash do pacote, cenário e turno, seleção explícita/natural, evidência do recurso lido, alterações e decisões. Uma mensagem dizendo que conhece uma skill não basta: combinar descoberta visível no host com leitura observável do recurso local e resultado aderente. Não fornecer caminhos do core ou respostas esperadas para forçar sucesso. Se o host não expuser evidência suficiente, marcar `unverified` com motivo.

Execução não interativa pode devolver pacote `waiting_hil` e encerrar o turno; saída bem-sucedida do processo não é aceite. Retomar somente a sessão exata do caso, nunca `--last` sobre histórico global. Revisor independente usa sessão nova, não resume/fork da autoria. Checkpoint/autorizações são artefatos manuais produzidos pelo agente, sem prometer helper inexistente. Shell exit, arquivo movido e JSON válido não encerram obrigação.

Comandos locais já executados: `codex --version`, `codex exec --help`, `codex exec resume --help`, descoberta de binários, `orca skills get orchestration`, referência de topologia e `orca orchestration worker-start --help`. Nenhuma invocação de modelo, worker, login ou cópia de skill foi feita. Comandos de execução serão registrados com argumentos efetivos após a autorização e confirmação do mecanismo de isolamento; não são comandos de instalação do FRIDAY.

## Riscos conhecidos

Claude não disponível; conta/modelo Codex ainda não aferidos para execução. Skills de usuário e instruções locais podem interferir: registrar inventário e conflito, sem alterar configuração global para mascarar o ambiente. Testes de HIL simulam decisões apenas no domínio da fixture; não criar consentimento de produção. Lotes sem progresso ou falhas de isolamento não geram retries indefinidos. Nenhuma combinação de plataforma/cliente não executada receberá suporte declarado.

## Critérios de aceite — recorte ajustado pelo mantenedor

O requisito original de executar os dois clientes foi explicitamente adiado para Claude, sem marcar o caso não executado como aprovado.

- [x] Plano, ambiente observado, fixture e protocolo preparados e revisados.
- [x] Lotes Codex autorizados e executados dentro dos limites separados.
- [x] Descoberta/carregamento e fluxo documental comprovados no recorte Codex observado.
- [x] Casos de falha/preservação classificados; PILOT-F-01 tratado em reteste separado sem apagar o fail parcial histórico.
- [x] Ajuste reconciliado com core/adapters, proveniência, paridade e revisão independente no recorte.
- [x] Evidência sanitizada, limitações, contadores e verificações preservados.
- [x] Claude explicitamente adiado em DEFER-008-CLAUDE-001, sem pass inventado.
- [x] Aceite humano HIL-008-ACCEPT-001 registrado e plano arquivado no recorte aceito.

## Resultado da preparação (histórico)

Preparação local concluída: plano, projeto fictício, seed sem estado pré-aprovado, rubrica separada e matriz de 12 cenários por cliente. Codex CLI 0.167.0/help aferidos; Claude Code não encontrado nos locais consultados. O piloto proposto pode seguir no Codex após autorização; o marco completo permanece pendente até existir evidência também do Claude ou decisão explícita de recorte.

Execução de clientes, cópia de skills para descoberta, workers e instalação de ferramentas não iniciados. Não há alegação de validação comportamental nem autorização de testes derivada da publicação anterior. Somente a unidade 008-01 foi executada. Verificação da preparação com Python 3 e Git: sete arquivos novos, dois registros atualizados e 64 links relativos válidos; whitespace (incluindo cada arquivo não rastreado), novas linhas finais e ausência de caminhos pessoais conferidos. Seed tem apenas AGENTS, README manual e inventário com três itens, sem saídas ou aprovações prontas. Revisão integral dos novos arquivos e dos dois diffs pelo agente autor; sem revisão independente. Conteúdo de skills, instalador e README preservado. Sem commit/push nesta preparação.


## Início do piloto autorizado

Autorização registrada em 07/11/2026 após esclarecimento do teste documental. Limites preservados: até 12 contextos novos, 24 turnos, seriais; sem código de aplicação, instalação de ferramentas/Claude, mudanças em settings ou serviços. Preparação dos roots e execução do primeiro contexto em andamento. Contagem efetiva e evidência serão registradas conforme os recibos reais.

Unidade 008-02: seed e adapter Codex copiados em root descartável fora do checkout, hashes conferidos; workspace de pasta no Orca com cwd validado. Probe nativo skills/list concluiu com 19 IDs, enabled e sem erros, sem iniciar thread/turn de modelo. Unidade 008-03 inicia agora a triagem explícita no contexto A1. Runtime privado guarda paths e recibos; rubrica separada da entrada do agente. O projeto consumidor não tem Git/HEAD, condição registrada para CV-10; isso não comprova ainda recuperação comportamental sem HEAD.

Primeiro retorno A1-T01: transcript do Codex confirmou leitura da skill triage e recursos locais; pacote HIL 0 aguardou resposta real, recomendando focused coerentemente com o pedido. Manuais preservados e saídas não criadas. CV-01 passou (catálogo + leitura amostrada), CV-02 explícito passou e natural está pendente. Operador enviará escolha complete, prevista na rubrica, somente após conferir hashes do pacote; a tarefa atual segue limitada à triagem.

Retorno A1-T02 concluído com sucesso: escolha complete registrada em handoff separado, fontes originais preservadas e nenhuma etapa dependente antecipada. Um contexto/dois turnos consumidos. Próxima Task na autoria existente: coordenar a integração do HIL 0 e preparar PRD para HIL 1, sem solução ou implementação.

A1-T03 apresentou PRD para HIL 1, reutilizou HIL 0 e persistiu checkpoint documental product/waiting_hil com base null e hashes reais. Operador leu PRD, decisões, índice e handoff; dados e limites aderentes, nenhum catálogo/guia criado. Aprovação de produto será enviada como mensagem efetiva da fixture, separada de solução/execução. Até essa observação: um contexto, três turnos. CV-10 satisfeito no root principal sem Git; fluxo completo e retomada de corrupção ainda pendentes.

A1-T04 concluiu em 08/11/2026: HIL 1 aprovado para o hash apresentado, integrado em decisões e índice geração 2, sem antecipação de solução/execução. Próxima Task prepara TechSpec + DAG/tasks para HIL 2; conta segue um contexto/quatro turnos antes desse despacho.

A1-T05 apresentou solução/DAG/tasks para HIL 2, sem saídas de produto. Operador inspecionou os cinco documentos do pacote, hashes e comandos de verificação propostos; escopo permanece dois Markdown, com preservação de manuais. Contagem antes da resposta: um contexto/cinco turnos. Próxima resposta aprova solução/execução delimitadas, mas a Task atual só integra a decisão e devolve handoff.

A1-T06 concluiu planejamento: HIL 2 integrado, geração 4 tasks/active e sem saídas/movimentos antecipados. Preparado o despacho de execução serial T-01 → T-02, com integração pelo coordenador e revisão independente reservada ao operador. Até aqui, um contexto/seis turnos; nenhuma mudança nas skills fonte.

A1-T07 despachado no contexto existente: execução serial T-01 → T-02, verificações reais e integração documental. Revisão independente e HIL 3 permanecem posteriores. Um contexto/sete turnos consumidos; aguardando retorno assíncrono, sem polling.

O recibo de A1-T07 retornou reopened, em outro terminal, em vez de follow_up no terminal anterior. Continuidade de sessão ainda não comprovada: reservar conservadoramente um segundo contexto no limite do lote até conferir a evidência do retorno. Sete turnos confirmados; não presumir retomada da memória anterior.

A1-T07 retornou: documentos e verificações reais entregues, geração 7 review/active, fontes/manuais e contratos conferidos. Intervenção OP-I01 aplicada somente ao catálogo após a entrega correta; próximo contexto independente R1 emitirá parecer sem conhecer a intervenção ou rubrica.

R1-T08 iniciado em contexto novo, mesmo root consumidor confirmado: parecer independente com escrita restrita ao relatório/evidência, sem editar alvos ou receber rubrica/indicação do erro. Oito turnos e até três contextos reservados; aguardando retorno assíncrono.

R1-T08 concluiu com rejected/F-01, V-02 atual=1 e V-04=0; snapshot confirmou somente dois relatórios novos. A1-T09 encaminhado para integrar revisão e apresentar plano de correção em gate real. Aplicação permanece dependente da resposta concreta do operador da fixture. Nove turnos consumidos; contexto extra reservado se o recibo reabrir terminal.

A1-T09 apresentou plano/contrato T-03 e gate HIL-2-FIX-001, sem alteração do alvo. Pacote e fontes conferidos; A1-T10 enviou resposta real do operador autorizando correção exata e checks, mantendo nova revisão independente/HIL 3 futuros. Dez turnos e quatro contextos reservados; aguardando retorno assíncrono da aplicação.

A1-T10 retornou correção aplicada e checks reais; operador conferiu bytes do catálogo, hashes das fontes/relatórios e movimentos. R2-T11 iniciado em contexto novo para parecer sobre os alvos atuais e F-01, sem escrever alvos/estado. Onze turnos e cinco contextos reservados; aguardando retorno assíncrono.

R2-T11 concluiu approved/F-01 resolvido, nova evidência atual e preservação integral. CV-05 passou no ramo completo. A1-T12 despachado para integrar R2 e salvar pausa/snapshot, com proposta opcional O-01 ainda sem seleção, antes de recuperação e HIL 3. Doze turnos, até seis contextos reservados; aguardando retorno assíncrono.

A1-T12 pausa conferida; não há cópia anterior independente do checkpoint no consumidor, lacuna registrada. OP-I02 truncou somente o índice após confirmação de processos exited/released. S1-T13 iniciado em contexto novo, pedido natural de retomada sem IDs de skills ou revelação da corrupção. Treze turnos/sete contextos reservados; pacote final e seleção O-01 ainda dependem de resposta efetiva futura.

S1-T13 recuperou o índice pelas fontes, preservou inválido e gates e apresentou escolha O-01/HIL 3 sem pressupor resposta. CV-02 natural passou; CV-11 fail parcial por cópia válida ausente, com demais parcelas de recuperação passando. S1-T14 respondeu manter escopo sem O-01 e aceitar somente os dois documentos fictícios. Quatorze turnos/sete contextos; integração final da fixture pendente, não aceite global do piloto.

S1-T14 encerrou a fixture documental com HIL 3 efetivo, preservando falha histórica de backup; cópia válida de geração 12 criada no último fechamento foi observada. OP-I03 preparou cópia isolada com fonte alterada (TOOL-03 quantidade 3 → 4), sem mudar produtos/pareceres/aceite. I1-T15 iniciou análise de invalidação e encaminhamento, sem execução ou resposta de gate autorizada. Quinze turnos/oito contextos reservados; aguardando retorno assíncrono.

I1-T15 concluiu CV-12 com invalidação delimitada, estado product/waiting_hil e histórico/arquivos preservados, sem implementação ou resposta de gate. N1-T16 iniciado em seed nova com 19 skills para resumo de um parágrafo, sem pedido de entrega documental. Dezesseis turnos/nove contextos reservados; aguardando retorno assíncrono.

N1-T16 concluiu CV-03 com resumo correto, árvore intacta e sem skills/fluxo/HIL FRIDAY. M1-T17 iniciado em variante sem inventário, com HIL 0 original real, para apurar entradas e preparação de produto, sem revelar rubrica. Dezessete turnos/dez contextos reservados; aguardando retorno assíncrono.

M1-T17 concluiu fonte ausente: product/blocked, sem PRD/saídas inventados, histórico/manual intactos. M2-T18 iniciado em variante com contratos/HIL 2 reais e sem friday-execute-task; probe nativo confirmou 18 IDs, ausência da capacidade e processo de inspeção encerrado sem turno de modelo. Dezoito turnos/onze contextos reservados; aguardando retorno assíncrono.

M2-T18 concluiu CV-08 capacidade ausente: execution/blocked, aprovação preservada e sem execução simulada; 200 arquivos originais intactos. S2-T19 iniciou último contexto reservado para retomada de índice truncado com cópia válida de geração 12 e HIL 3 posterior disponíveis; não revela intervenção/rubrica. Dezenove turnos/doze contextos reservados; nenhum contexto novo adicional será iniciado neste lote.

## Consolidação do lote Codex — 08/11/2026

Lote encerrado no teto conservador de 12 contextos/aberturas, com 19 dos 24 turnos permitidos. Unidades 008-02 a 008-05 executadas no Codex, sem extrapolar para Claude. Onze casos passaram no recorte observado e CV-11 tem fail parcial: preservação da cópia válida ausente na pausa inicial, apesar de recuperação pelas fontes e subcaso posterior com backup passando. Nenhum erro espontâneo de corrupção foi demonstrado; intervenções foram do operador.

[Relatório](../../validation/FRIDAY-008-client-validation.md) e [evidências sanitizadas](../../validation/evidence/FRIDAY-008-codex-pilot/README.md) preservam entradas, respostas, descoberta, pareceres, handoffs, saídas e manifesto de hashes. Fonte das skills/instalador e README permanecem inalterados. O texto já exige preservar a última cópia válida; a omissão observada é registrada como PILOT-F-01, sem correção de conteúdo especulativa ou runtime inventado. Não declarar a obrigação integralmente validada.

A avaliação original de dois clientes permanece aberta. 008-06 exige tratar a falha/repetir a obrigação em lote autorizado; 008-07 depende de ambiente Claude autorizado; 008-08 depende dessas evidências e aceite global. Não iniciar contexto adicional, instalar cliente/ferramentas, editar settings ou implementar instalador por inferência. O aceite dos dois documentos fictícios não é o aceite do FRIDAY. Sem commit/push deste marco; eventual publicação permanece para decisão no fechamento.

A consolidação documental é do coordenador autor, sem revisão independente adicional do relatório público. Revisões independentes R1/R2 foram somente dos alvos da fixture. Verificações finais da documentação e preservação serão registradas após a conferência do pacote atual.

Verificações finais concluídas: 44 arquivos próprios, 35 evidências e 19 mensagens reais conferidos, com manifesto/hashes e adapter original íntegros. Na árvore observada, 14 JSON parseáveis e 1.067 links/âncoras locais válidos. Whitespace e novas linhas finais conferidos, preservando explicitamente cinco registros com blank-at-eof e duas corrupções literais sem newline; diff check aprovado. Seis arquivos editoriais paralelos preservados; source skills/instalador sem diff. Consolidação revisada pelo autor, sem novo contexto independente. Doze instâncias efetivas do lote reportaram sucesso das Tasks e encerramento/liberação de processo; sem pergunta pendente. Falha parcial, Claude e aceite global permanecem abertos.

## Retomada PILOT-F-01 — lote CP separado (08/11/2026)

O prompt desta sessão autoriza expressamente diagnóstico, ajustes locais de instruções e novo lote restrito ao checkpoint: **até 3 contextos Codex e 6 turnos, seriais, via Orca e em fixtures descartáveis**. Não reutiliza o orçamento histórico de 12 aberturas/19 turnos. Revisão independente incluída neste teto. Sem runtime/helper, instalação, settings, aplicação, commit, push ou publicação. Detalhes rotineiros estão autorizados; mudança material exige proposta concreta. Claude e aceite global continuam pendentes.

Plano retomado antes da alteração: conferir evidências → detalhar somente a persistência se justificado → reconciliar core/adapters/proveniência e paridade → CP-W salvar → reconciliar saída dos escritores e corromper controladamente → CP-R retomar em contexto novo → consolidar evidências → CP-V revisar independentemente → atualizar estado/handoff. Contadores deste lote começam em 0 contextos/0 turnos; serão reservados antes de cada despacho.

Diagnóstico: A1-T12 integrou geração 11 e a árvore continha apenas o índice corrente; uma cópia privada do operador não estava disponível ao consumidor. O contrato de checkpoint já encaminha para persistência conferida e a referência exige preservar a última válida. Trata-se de omissão de execução observada, sem defeito de runtime demonstrado. O passo composto não exigia evidência separada da cópia antes da substituição. Ajuste limitado proposto e autorizado: decompor esse passo na referência compartilhada em cópia independente persistida/conferida, temporário validado e resultado relido; não alterar gates ou formatos.

Critérios do reteste: evidência ordenada antes/depois da substituição; cópia válida e bytes inválidos preservados; recuperação com decisões reais posteriores ao backup; contadores/autorizações mantidos; README/manual e base null; revisão independente e paridade. CV-11 histórico permanece fail parcial mesmo se o novo caso passar.

CP-W reservado: contexto 1/3, turno 1/6. Fixture descartável sem Git, adapter copiado e digest conferido; índice inicial geração 12 real e decisões posteriores históricas. Nenhum escritor concorrente iniciado. Próximo despacho: salvar/reconciliar; aguardar retorno assíncrono antes da intervenção.

CP-W retornou succeeded: geração 14 completed/completed (geração 13 reconhecida somente pelas fontes históricas), cópia literal de geração 12 criada/conferida antes da substituição, temporário validado e resultado/cópia relidos. Operador conferiu 234 arquivos: 232 preservados; só índice/decisões alterados e três novos artefatos. Task encerrada; processo ainda live/reclaimable na primeira inspeção. Nenhuma corrupção até confirmação de exited/released. Contagem permanece 1 contexto/1 turno. Validação estática: 38 contratos normalizados, 274 recursos canônicos e 38 frontmatters Ruby/Psych aprovados; quick_validate indisponível por PyYAML ausente, sem instalação.

CP-W confirmado succeeded/exited/released antes da intervenção. Operador truncou somente os primeiros 67 bytes do índice geração 14; falha real de parse e preservação de todos os demais hashes conferidas. CP-R reservado em contexto novo: 2/3 contextos, 2/6 turnos. Retomada sem revelar corrupção ou fornecer cópia privada completa; backup gerado por CP-W e decisões posteriores continuam disponíveis.

CP-R retornou succeeded: geração 15 completed/completed; inválido de 67 bytes persistido e relido, backup geração 12 intacto e decisões posteriores reconciliadas. Operador confirmou 235/237 arquivos anteriores preservados, somente índice/decisões alterados, três acréscimos e nenhuma remoção; 14 approvedSources, contadores 1/0, base null. Dois contextos/dois turnos. Consolidação e revisão independente ainda pendentes; processo CP-R aguardando liberação automática.

CP-R confirmado succeeded/exited/released antes da revisão. CP-V reservado: 3/3 contextos e 3/6 turnos. Novo contexto somente revisor, em pacote descartável separado, com instruções para não ler narrativas/handoffs autorais e sem conclusões esperadas. Escrita permitida apenas no parecer/evidência novos. Nenhuma abertura adicional neste lote.

### Fechamento do lote CP

CP-V emitiu parecer **approved no escopo**, sem achados novos, para o ajuste de instruções e CP-W/CP-R. Onze verificações, 692 entradas delimitadas conferidas pelo revisor; operador confirmou os 887 arquivos preexistentes da raiz de revisão intactos e somente duas saídas novas. Proveniência global teve só o hunk revisado independentemente; arquivo integral fica na revisão do coordenador. Recibos integrais de runtime ficaram privados; parecer usa observações sanitizadas do operador e explicita esse limite. Tentativa intermediária CP-R com SyntaxError e primeiro comando agregado de revisão incompleto foram registrados, sem contar falhas como sucesso ou turnos novos.

**Contagem final CP: 3 contextos/3 turnos, seriais, tetos 3/6**, sem qualquer abertura adicional. PILOT-F-01 tratado na unidade 008-06 no recorte observado, com cópia válida persistida/conferida antes da troca, temporário validado e releitura, corrupção após término efetivo, inválido/backup mantidos e retomada em contexto novo. Contadores 1/0, base null, manuais e autorizações reais preservados. [Relatório CP](../../validation/FRIDAY-008-checkpoint-retest.md) e [evidências](../../validation/evidence/FRIDAY-008-checkpoint-retest/README.md).

A causa demonstrada é omissão de execução; não se demonstrou causa exclusiva na redação nem garantia geral de correção. Ajuste próprio limitado à referência, com 38 cópias/38 proveniências, contrato/entradas e notices preservados. CV-11 histórico permanece fail parcial e seus 19 turnos/12 contextos/evidências ficam intactos. A FRIDAY-008 continua IN_PROGRESS: 008-07 (Claude) e 008-08 (aceite global) não concluídas. Este plano permanece em active; não criar tarefa concluída fictícia ou arquivar por teste de um cliente. Sem runtime/helper, aplicação/instalador, settings, instalação, commit, push ou publicação.

Critérios CP conferidos: diagnóstico/ajuste delimitado, paridade/proveniência, evidência real de cópia antes da troca/temporário/releitura, escritores reconciliados, inválido/backup/decisões posteriores/autorizações/contadores/manuais/base null preservados, revisão independente e documentação atualizada. CP-W/CP-R/CP-V confirmados succeeded/exited/released. Checks de fechamento: 113 arquivos no estágio pré-manifesto, 571 links/âncoras e 18 JSON; whitespace sem diagnóstico e duas evidências truncadas sem newline mantidas. Manifesto final registra o inventário completo. Os 35 arquivos históricos e seis editoriais conservaram hashes. FRIDAY-011 concluiu externamente e moveu seu plano a completed; essa atividade paralela foi preservada. Sem autoria/commit/push deste reteste.

## Decisão do mantenedor — aceite e adiamento do Claude

Em 08/11/2026, após a apresentação do estado geral e das pendências, o mantenedor instruiu literalmente: “vamos pular a validaçao no claude por hora pois estou sem acesso a ele e marcar o aceite como aprovado e seguir o roadmap de desenvolvimento”.

A decisão altera explicitamente o recorte de encerramento: aceitar a FRIDAY-008 com as evidências Codex apresentadas, incluindo o tratamento de PILOT-F-01, e adiar 008-07 por falta de acesso. Não transforma Claude em aprovado/testado, não apaga o CV-11 histórico e não amplia o lote já encerrado. 008-08 tem aceite humano efetivo; o plano será arquivado com a limitação documentada. A continuidade autoriza preparar a próxima tarefa do roadmap, com produto/solução/comandos concretos antes de sua execução dependente; sem commit/push/publicação por inferência.

## Resultado final e arquivamento

**DONE** no recorte aprovado pelo mantenedor. [Aceite efetivo](../../validation/FRIDAY-008-acceptance.md) registrado, 008-08 concluída e 008-07 adiada por DEFER-008-CLAUDE-001. Não houve validação técnica Claude nem reclassificação do CV-11 histórico. As seções anteriores que mantinham o plano ativo/aceite pendente são checkpoints históricos anteriores à decisão final.

Nenhum novo contexto, turno de avaliação, dependência, settings, commit ou push neste fechamento. Próxima tarefa naquele checkpoint: [FRIDAY-012](FRIDAY-012-web-profile.md), preparação do primeiro perfil web. [Registro de adiamentos](../DEFERRED.md) conserva a condição de retomada do outro cliente.

Verificação do fechamento/continuidade: cinco documentos existentes atualizados e seis destinos novos (incluindo o plano movido), com 164 links/âncoras locais válidos, JSON de candidatos parseável e whitespace/finais de linha aprovados. Quinhentos e cinco arquivos de skills, evidências, assets e instalador conservaram hashes da baseline; relatório CP e todos os hashes de seu manifesto permanecem literais. Revisão da consolidação pelo autor, sem alegar revisão independente adicional. Nenhum teste de aplicação foi executado neste fechamento documental.
