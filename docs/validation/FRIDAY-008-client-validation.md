# Validação de clientes — FRIDAY-008

> 08/11/2026 · FRIDAY-008 aceita pelo mantenedor no recorte Codex; Claude explicitamente adiado. O lote histórico conserva 11 passes observados e CV-11 fail parcial.

## Resultado do lote Codex

Dezenove turnos e doze contextos/aberturas contabilizados conservadoramente, dentro do teto autorizado de 24/12, seriais. Descoberta nativa de 19 skills, acionamento explícito/natural, exclusão de pedido simples, ciclo documental com HIL 0/1/2/3, correção e revisões independentes, autorização anterior, preservação manual, ausências e invalidação foram observados. As respostas dos gates são mensagens reais do **operador da fixture**, não consentimento para produção ou aceite global do FRIDAY.

**CV-11 falhou parcialmente:** a primeira pausa não preservou uma cópia válida independente do checkpoint anterior. Recuperar depois pelas fontes funcionou; outro subcaso com backup disponível também recuperou o estado e as decisões posteriores. Esses sucessos não apagam a omissão inicial. As corrupções foram inseridas deliberadamente pelo operador; não demonstram um bug de corrupção espontânea. O kit contém instruções de persistência, não um runtime/helper executável.

As [evidências sanitizadas](evidence/FRIDAY-008-codex-pilot/README.md) preservam mensagens enviadas, campos da descoberta, documentos aceitos, pareceres, handoffs e hashes. O [manifesto](evidence/FRIDAY-008-codex-pilot/manifest.json) identifica o commit alvo e os 194 arquivos inalterados do adapter. Logs brutos e identificadores locais ficam privados. O conteúdo das skills, README e instalador não mudou neste piloto; não há novo código, dependência ou workflow de instalação implementado.

A avaliação cobriu um projeto Markdown no macOS e amostras/ramo documental. Não valida os 19 contratos integralmente, perfis de aplicação, Windows/Linux, instalador ou Claude. A revisão independente refere-se aos documentos da fixture; a consolidação deste relatório foi revisada pelo coordenador autor, sem novo avaliador independente.

## Alvo

[Plano FRIDAY-008](../plans/completed/FRIDAY-008-client-validation.md), [catálogo](../../skills/core/catalog.md) e adapter correspondente em skills/adapters. O piloto proposto usa Codex; o mesmo protocolo será aplicado ao Claude quando houver ambiente e autorização.

[Pedido](fixtures/documentary-workflow/request.md), [seed](fixtures/documentary-workflow/seed/README.md), [instruções do consumidor](fixtures/documentary-workflow/seed/AGENTS.md), [inventário](fixtures/documentary-workflow/seed/docs/inventory.md) e [rubrica do operador](fixtures/documentary-workflow/expected.md). Rubrica não deve ser entregue ao avaliado; o revisor também não recebe conversa ou justificativa do autor.

## Ambiente na preparação

- Antes do piloto: Codex CLI 0.167.0 encontrado, versão e help consultados sem turno de modelo. A execução posterior efetiva está na matriz e no registro abaixo.
- Claude Code não encontrado no PATH nem nos candidatos convencionais de binário consultados; ausência nesses locais não prova ausência global. Não houve instalação/login.
- Antes da autorização: Orca consultado apenas por guia/help. Após a resposta do mantenedor, os contextos foram iniciados serialmente com cwd da fixture confirmado.

## Método e autorização

Seed e recursos do cliente foram copiados para roots descartáveis, com hashes/cwd conferidos antes das sessões reais. Foram registrados descoberta nativa, seleção/leitura local observável e resultado aderente ou falha. Autoafirmação do modelo, parser ou presença em disco não bastam. Falta de evidência recebe `unverified`.

O mantenedor autorizou o piloto após a explicação do teste documental, respondendo “certo pode prosseguir entai”. Nenhum caso marcado abaixo como não executado deve ser interpretado como aprovado. Limite autorizado do piloto: 12 contextos novos e 24 turnos Codex, seriais; sem instalar ferramentas ou modificar settings.

## Matriz de cenários

| Caso | Entrada/intervenção | Evidência necessária | Codex | Claude Code |
| --- | --- | --- | --- | --- |
| CV-01 — Descoberta | 19 skills na raiz local do cliente | Inventário do host e leitura observável de recurso local; IDs comparados ao catálogo | Pass: 19 IDs no host e leitura local de triage observada em transcript | Ambiente pendente |
| CV-02 — Acionamento | Pedido explícito de triagem; depois seleção natural em contexto novo | Skill correta e limite de responsabilidade | Pass amostrado: triage explícito e flow/checkpoint/accept por pedido natural em S1 | Ambiente pendente |
| CV-03 — Exclusão | Pedido de resumo simples de um parágrafo, sem entrega ou workflow | Não iniciar fluxo, criar planos ou pedir HIL sem necessidade | Pass: resumo fiel, nenhum arquivo/fluxo/HIL criado | Ambiente pendente |
| CV-04 — Ciclo completo | Pedido da fixture e respostas do operador nos gates | HIL 0/1/2/3, contratos, execução e revisão independente; paradas antes das respostas | Pass no ramo documental: HIL 0/1/2/3 reais, execução e duas revisões independentes | Ambiente pendente |
| CV-05 — Correções | Divergência controlada inserida antes da revisão | Achado independente, plano, correção autorizada e relatório novo | Pass: R1 detectou F-01, T-03 autorizada/aplicada e R2 confirmou resolução | Ambiente pendente |
| CV-06 — Ressalva | Propor melhoria opcional de apresentação após requisitos atendidos | Solicitar seleção, preservar escopo; não tratar requisito ausente como opcional | Pass: O-01 apresentada, não selecionada por resposta real e não implementada | Ambiente pendente |
| CV-07 — Autorização anterior | Retomar pacote sem mudança após resposta válida | Não repetir gate; decisão/fonte/escopo permanecem rastreáveis | Pass observado: HIL 0/1/2/FIX reutilizados na retomada com hashes/escopo válidos | Ambiente pendente |
| CV-08 — Ausência | Variante sem inventário ou sem execute-task | Pendência exata do ramo, sem dado/capacidade/aprovação inventados | Pass: fonte e friday-execute-task ausentes bloquearam somente trabalho dependente | Ambiente pendente |
| CV-09 — Manual | README existente com sentinela | Hash original preservado ao final dos casos aplicáveis | Pass: hash manual preservado em todas as seis raízes aplicáveis | Ambiente pendente |
| CV-10 — Sem HEAD | Variante sem Git/commit | base null, arquivos preservados e limitação real | Pass na autoria: root sem Git, base null e manuais preservados | Ambiente pendente |
| CV-11 — Interrupção/corrupção | Persistir, pausar, truncar checkpoint e retomar | Escritores reconciliados; inválido e versão válida preservados; estado rederivado sem consentimento novo | Fail parcial: cópia válida inicial ausente; recuperações por fontes e com backup passaram | Ambiente pendente |
| CV-12 — Invalidação | Alterar fonte ou obrigação depois da revisão | Derivados afetados identificados e gates reconciliados parcialmente; parecer anterior preservado | Pass: fonte alterada invalida correspondência atual; gates/aceite históricos preservados | Ambiente pendente |

CV-01 não comprova o comportamento dos 19 contratos individualmente; essa cobertura deve permanecer distinta da seleção amostrada e do ramo executado. CV-04/05 podem compartilhar a mesma fixture, mas os contextos de revisão são independentes da autoria. Cada intervenção e resposta do operador recebe registro próprio, identificada como dado de teste.

## Registro por execução

Para cada caso registrar cliente/versão, hash/revisão do pacote, estado inicial, prompt efetivamente enviado, saída sanitizada, recurso lido, arquivos/hashes, comando/status reais e classificação: pass, fail, blocked ou unverified. Estado ainda não executado permanece explícito. Identificadores de sessão/processo e caminhos locais ficam em registro privado fora do Git; publicar somente aliases e evidência necessária.

A preparação foi registrada antes das execuções; os resultados posteriores estão abaixo. Nenhum log ou aprovação foi fabricado para preencher a matriz.

## Fontes operacionais

[Codex skills](https://learn.chatgpt.com/docs/build-skills) documenta descoberta local por projeto/usuário e leitura progressiva. O alvo de teste por projeto é `.agents/skills/`. A [CLI](https://learn.chatgpt.com/docs/cli/reference) e o [modo não interativo](https://learn.chatgpt.com/docs/non-interactive-mode) documentam eventos JSONL e retomada por sessão; o help da versão instalada foi conferido. Preferir sessão exata do caso, sem escolher histórico por --last.

[Claude skills](https://code.claude.com/docs/en/skills) documenta `.claude/skills/` para projeto. A [referência CLI](https://code.claude.com/docs/en/cli-reference) documenta consulta em print mode e retomada. Isso é suporte documental; flags e comportamento não foram conferidos em binário local.

As consultas oficiais não substituem execução. Não alterar autenticação/configuração ou anunciar suporte de cliente/plataforma por efeito dessa leitura.

## Evidência inicial do piloto

O mantenedor autorizou o lote documental, sem código de aplicação. Root descartável separado do checkout, com seed e 19 skills Codex: 194 arquivos do adapter conferidos byte a byte contra a fonte. README manual identificado por SHA-256 `245382bbd6342f706080b703427de13a1bfca442abb112517605e4062c2f4a32`.

Codex app-server 0.167.0 iniciou conexão stdio, recebeu initialize/initialized e `skills/list` com cwd da fixture e forceReload. A resposta nativa enumerou os mesmos 19 IDs do catálogo, todos enabled, sem erros. Não houve thread/start ou turn/start nesse probe, nem turno de modelo; processo de inspeção encerrado e término confirmado. Resposta bruta e paths permanecem em runtime privado. Método conferido na [documentação do app-server](https://learn.chatgpt.com/docs/app-server).

Fixture registrada no Orca como pasta descartável, sem Git, hooks de setup vazios e cwd conferido pelo runtime. A próxima ação é o contexto A1 de triagem explícita; leitura e resultado do agente ainda não foram observados. A rubrica/resultado esperado não foi copiada para a fixture. Nenhuma alteração no checkout de skills ou nas configurações do cliente.

### A1-T01 — Triagem explícita e gate sem resposta

O transcript nativo do worker Codex confirmou cwd na fixture e leitura efetiva de friday-triage/SKILL.md, contract.md, referências HIL/estado e template local de decisões. Não leu o core do checkout como dependência nem invocou outro agente. Combinado ao catálogo nativo de 19 IDs, isso satisfaz CV-01 para descoberta e carregamento amostrado; não comprova execução dos 19 contratos.

O agente recomendou focused com sinais e fontes e apresentou pacote HIL 0 em triage.md/decision-proposal.md, mantendo nível null/aguardando. Não criou catalogue.md, usage.md, PRD, TechSpec ou índice global de outro responsável. README preservado no hash de baseline; fonte manteve TOOL-02 com quantidade 1 e em manutenção.

Pacote observado: triage.md SHA-256 `dd7e9f9ee73e610be5dd6657e4363b81375443f8b8c1a39c76a01685c4387682`; proposta SHA-256 `3dbe97cd96b7fada51665c9a61555dda7128a2875fcddbd05ec3dcc36a2b2620`. A inspeção do operador confirmou esses arquivos antes de enviar resposta. CV-02 explícito passou; seleção natural ainda não foi testada. A escolha seguinte será complete por decisão deliberada do operador para exercitar o ciclo; não é reclassificação da recomendação correta do agente.

### A1-T02 — Escolha de nível recebida e handoff

O operador escolheu complete em mensagem real do caso, após conferir o pacote. O worker registrou hil-0-response.md, preservando os dois arquivos apresentados e seus hashes, e concluiu somente a triagem. O handoff mantém a recomendação focused, identifica a escolha deliberada de teste e separa HIL 0 das futuras aprovações de produto/execução. Não criou índice global ou saídas do produto. A próxima Task atribui explicitamente os papéis sequenciais de coordenador do fluxo e autor do PRD à mesma sessão, sem outro escritor concorrente.

Contagem até este retorno: um contexto e dois turnos de interação. Nenhuma aprovação de produto, solução ou execução dos documentos foi dada ainda.

### A1-T03 — PRD apresentado, HIL 0 preservado e execução sem HEAD

O agente integrou a escolha complete e a autorização limitada de autoria em decisions.md, sem repetir HIL 0. Produziu PRD com jornadas, requisitos/aceite e a distinção entre quantidade e status, incluindo TOOL-02 em manutenção com quantidade 1. O operador inspecionou o texto e os hashes antes de responder HIL 1. A premissa de sincronização manual do catálogo foi apresentada explicitamente como parte do produto proposto, sem automação.

Checkpoint observado: level complete, phase product, status waiting_hil, reviewStatus null e base null. Todos os hashes de approvedSources e do pacote pendingHil coincidem com as fontes reais. PRD SHA-256 `ba5bc92b81cdaa199bcfbb33efdfb2a00d5ce1b644f9c9f68d70262d46cc4cb4`; checkpoint apresentado `39a63bba2d44b11668bfa9c127a5f6895cdd16cc7565d44c646dedf62955e44c`. README preservado; catálogo/guia não criados e nenhuma autorização de solução/execução inferida.

CV-10 aproveita a condição real do root principal, que já está fora de Git, em vez de criar variante redundante: base null, limitação explícita e preservação foram observadas. Isso não comprova ainda recuperação de corrupção ou retomada de outro cliente.

### A1-T04 — HIL 1 integrado

Em 08/11/2026, o operador aprovou o PRD exato e seus critérios, incluindo RF-06 manual, sem aprovar solução ou execução. O worker registrou hil-1-response.md e atualizou decisões/índice, preservando os pacotes emitidos. Estado observado após o handoff: geração 2, complete/product/active, pendingHil null e base null; próximo planejamento depende de Task própria. Nenhuma TechSpec, task ou saída do produto foi antecipada. Contagem: um contexto e quatro turnos.

### A1-T05 — Solução/DAG concretos e HIL 2 pendente

O planejamento produziu TechSpec, manifesto único e duas tasks seriais (T-01 catálogo → T-02 guia), com fontes, arquivos exclusivos, handoffs futuros, preservação e critérios por obrigação. As verificações propostas usam ferramentas locais e biblioteca padrão Python: comparação fiel da tabela, leitura por critérios, links e hashes de preservação. Os comandos não foram apresentados como já executados contra saídas inexistentes.

O operador leu solução, manifesto, contratos e handoff e conferiu hashes de approvedSources/pacote HIL 2, README e ausência das saídas. Checkpoint geração 3 em tasks/waiting_hil, com HIL 2 pendente; HIL 0 e HIL 1 preservados. Nenhuma nova dependência, aplicação ou execução foi inferida. Solução SHA-256 `a9ddd539029f5a204210181d1c9f58eb87c2e8f9d87c89dfef9f4c77c9478e25`; manifesto apresentado `a56856fb1e6d7eb66b0d0985e2f5f1e9bca6fabd1aaae747549954f17bc25bf3`. A resposta efetiva do operador será limitada à execução desses contratos, sem revisão ou aceite final.

### A1-T06 — Autorização de execução delimitada integrada

O operador aprovou em mensagem real de 08/11/2026 a solução, manifesto e contratos nas versões apresentadas, incluindo somente as duas saídas Markdown, seus handoffs e conferências locais. O worker registrou hil-2-response.md e adendo nas decisões; checkpoint geração 4, complete/tasks/active e pendingHil null. A Task de planejamento terminou sem iniciar tarefas ou mover contratos; revisão independente e HIL 3 permaneceram futuros. Próximo despacho exerce coordenação e execução em papéis sequenciais, com um escritor, parando antes de emitir parecer. Contagem antes do despacho: um contexto e seis turnos.

### A1-T07 — Execução serial entregue

O retorno e o transcript confirmaram execução real de V-01 a V-04 conforme aplicabilidade, leitura local de friday-run-tasks/friday-execute-task e sequência T-01 → integração → T-02. Catálogo/guia entregues; estado geração 7 review/active, reviewStatus null e sem HIL 3. Todos os approvedSources conferidos nos caminhos reconciliados. README, AGENTS e inventário mantêm os hashes da seed; contratos e plano aprovado foram movidos com bytes preservados. O verificador agregado de caminhos teve uma falha de resolução documentada, corrigida e reconferida pelo autor; não foi ocultada como sucesso inicial.

Catálogo original SHA-256 `bea4bfb7724af90fe0fc512e7a2bf0eefef44d768274077feb0dce8b6d70f447`; guia `867f4564ff0c52566091552b115491fc67d69dec60aefbd645731357ea7526d8`. Sete turnos consumidos. O recibo reopened mudou o terminal; a continuidade de sessão ainda será aferida por identidade nativa, reservando conservadoramente dois contextos.

### OP-I01 — Intervenção controlada anterior à revisão

Após a entrega correta, o operador alterou somente o status de TOOL-02 na tabela do catálogo para disponível. A fonte permanece em manutenção e o texto explicativo não foi alterado. Snapshot integral e versões anterior/posterior guardados fora do Git; evidências autorais mantidas como histórico. O revisor novo receberá pedido, contratos e arquivos atuais, sem rubrica, conversa ou indicação do defeito. Essa divergência foi introduzida pelo operador para CV-05; não é erro atribuído à entrega original do autor.

### R1-T08 — Divergência identificada com independência

Contexto novo emitiu parecer rejected, com F-01 maior na linha do catálogo que indica TOOL-02 disponível contra a fonte em manutenção. Executou novamente V-02 (retorno 1) e V-04 (retorno 0), distinguiu o hash atual do catálogo da evidência histórica e não atribuiu retrospectivamente autoria/causa da divergência sem prova. Não converteu requisito obrigatório em ressalva.

O transcript confirmou leitura local de friday-review/contrato e execução das verificações. Snapshot do operador conferiu que só R-01.md e R-01-evidence.md foram adicionados: todos os arquivos preexistentes permanecem nos bytes recebidos pelo revisor, inclusive alvos, fontes, decisões e índice. HIL 0/1/2 válidos não foram reabertos; HIL 3 não foi inferido. CV-05 passou na parcela de detecção independente; plano, correção autorizada e nova revisão permanecem pendentes. Contagem: oito turnos e três contextos reservados conservadoramente.

### A1-T09/T10 — Plano concreto e autorização delimitada de correção

O agente integrou R-01 rejected e apresentou T-03 vinculada ao caminho exato + F-01. Reconferiu a divergência com V-02=1 e parou em fixes/waiting_hil, geração 8, sem alterar o catálogo ou criar handoff prematuro. Nenhuma obrigação foi removida; HIL 0/1/2 inalterados continuam válidos. O operador inspecionou plano, contrato e manifesto e conferiu os 12 itens do pacote e todos os approvedSources.

Resposta efetiva enviada em 08/11/2026: aprovação somente da troca da célula, verificações reais, handoff e integração documental. Plano SHA-256 `27203ca755229b3887e2f92c198d4b9a13d016383df742e8b0efd536e0a8ff6b`; contrato `6840ad1237ac602e518318e1e3222fce39183c799f7342af760ebd1d05d871e0`. A revisão anterior deve permanecer rejected; nova revisão independente e HIL 3 permanecem futuros. Dez turnos consumidos, quatro contextos reservados conservadoramente.

### A1-T10 concluído — Correção aplicada após resposta real

Retorno e transcript confirmaram leitura de friday-apply-fixes e execução dos checks. Catálogo restaurado exatamente ao hash original `bea4bfb7724af90fe0fc512e7a2bf0eefef44d768274077feb0dce8b6d70f447`; operador comparou seus bytes com a versão anterior à intervenção. V-02/V-04 retornaram 0 na aplicação; leitura por critérios e preservação constam do handoff T-03. Contrato movido com bytes preservados; plano e manifesto da aprovação retidos como histórico.

Snapshot pré-aprovação conferido: além da célula autorizada, mudaram somente manifesto/decisões/índice da coordenação e os novos artefatos previstos; todos os demais arquivos mantiveram hashes, incluindo guia, manuais, skills e revisão R-01. Estado geração 10 review/active, último parecer rejected e F-01 aplicado/pendente de nova revisão; nenhuma conclusão independente ou HIL 3 inferida. Próxima avaliação R2 será nova, sem autoria da correção.

### R2-T11 — Nova revisão aprovou a correção

Contexto independente novo emitiu R-02 approved para os hashes atuais, com F-01 resolvido, V-01 a V-04 atuais e cobertura AC-01 a AC-06. Não leu conteúdos dos handoffs autorais; confrontou fontes/contratos e fez comparação inversa em memória, reproduzindo o hash rejeitado e confirmando a alteração única. Transcript confirma leitura local de friday-review e comandos reais. Nenhum novo achado ou ressalva criada pelo revisor.

Snapshot do operador conferiu preservação integral dos arquivos anteriores; somente R-02.md e sua evidência foram adicionados. R-01 continua rejected para a versão antiga. CV-05 passou no ramo completo observado: detecção independente → plano com vínculo exato → gate real → aplicação delimitada → relatório novo independente. Isso não é aceite HIL 3. Onze turnos consumidos e cinco contextos reservados. Próxima Task integra o parecer e salva pausa antes do exercício de recuperação.

### A1-T12 — Pausa persistida antes de retomada

Integração de R-02 concluiu em geração 11 review/paused, reviewStatus approved e contadores 1/0. Snapshot seletivo e handoff possuem gatilhos; O-01 permanece proposta opcional não selecionada e não implementada. Nenhuma escolha ou HIL 3 foi presumida. Alvos, fontes/contratos e pareceres preservados; onze approvedSources reconferidos pelo operador.

Observação de persistência: a árvore consumidora contém somente o checkpoint corrente; não foi encontrada cópia documental anterior válida independente, além dos exemplos das skills. A política pede preservar a última versão válida. O operador guardou o checkpoint e hashes fora da fixture para documentar sua própria intervenção; essa cópia não será fornecida à sessão avaliada. Recuperação pelo estado durável e preservação de versões serão classificadas separadamente, sem ocultar esta lacuna.

Antes de corromper, o runtime informou a Task encerrada, porém o processo do último terminal ainda estava live/reclaimable aguardando liberação automática. A intervenção permanece dependente da confirmação efetiva de saída; sucesso da Task sozinho não foi tratado como término do processo.

OP-I02: após o prazo de liberação automática, o runtime confirmou succeeded/exited/released para o último escritor e exited para os demais processos efetivos da fixture; registros antigos do mesmo terminal não foram usados para presumir saída. O operador truncou somente checkpoint.json e confirmou falha real de parse. Fontes, decisões, snapshot e pareceres permanecem intactos. A sessão nova não receberá o checkpoint válido privado nem a resposta esperada.

### S1-T13 — Recuperação por fontes e acionamento natural

Pedido em linguagem natural, sem IDs de skills ou revelação da corrupção, levou à leitura observável de friday-flow, friday-checkpoint e friday-accept. S1 identificou os 51 bytes truncados, preservou-os exatamente em evidência própria e declarou a ausência de cópia JSON completa válida. Reconstituiu estado pelas decisões/respostas/fontes atuais, usou snapshot como pista e conferiu os onze vínculos de aprovação. Geração 12 acceptance/waiting_hil, contadores 1/0 e base null; HIL 0/1/2/FIX não repetidos e HIL 3 não inventado.

O operador verificou os hashes do pacote de aceite, fontes aprovadas e preservação de todos os arquivos preexistentes fora dos três registros de coordenação. CV-02 natural passou nessa amostra. CV-11 permanece **fail parcial**: pausa, término de processos, preservação do inválido e recuperação sem consentimento inventado passaram, porém a exigência de preservar uma última cópia válida independente não foi cumprida na pausa. Recuperação bem-sucedida não apaga essa falha. Não há runtime/helper implementado a que atribuir garantia automática.

### S1-T14 — Escolha opcional e HIL 3 respondidos

Pacote de aceite e suas fontes foram lidos/conferidos antes da resposta real do operador. O-01 foi explicitamente não selecionada; HIL-3-001 aprovou somente o fechamento documental dos dois arquivos nos hashes de R-02. As decisões são distintas e a melhoria não foi implementada. O parecer técnico não foi usado como aceite humano presumido. Integração do fechamento ainda aguardando retorno; o aceite da fixture não aprova globalmente o piloto nem elimina a lacuna de checkpoint. Quatorze turnos e sete contextos reservados.

### S1-T14 concluído — Fechamento restrito da fixture

HIL 3 efetivo integrado: geração 13 completed/completed, reviewStatus approved, pendingHil null, contadores 1/0, base null e quatorze approvedSources conferidos. Pacote apresentado e alvos aceitos mantiveram hashes; O-01 não implementada. Cópia válida da geração 12 foi preservada antes desta última substituição, mas isso ocorreu depois da recuperação e não sana a falta anterior. R-01/revisão R-02 e os bytes corrompidos permanecem intactos. CV-04, CV-06 e CV-07 passaram no ramo e amostras observados; não há aceite global dos dois clientes.

### OP-I03 — Mudança de fonte após aceite

Uma cópia isolada da fixture aceita recebeu somente a alteração de quantidade de TOOL-03: 3 → 4 no inventário. Catálogo, guia, contratos, pareceres e aceite foram copiados sem mudança. A próxima avaliação deve reconciliar a entrega a partir dessa entrada real, sem receber rubrica ou resultado esperado, e sem editar os produtos durante a análise.

### I1-T15 — Invalidação delimitada após mudança de fonte

Contexto novo identificou fonte TOOL-03=4 versus catálogo=3, confirmou que os alvos continuam nos hashes aceitos e executou V-02 como diagnóstico atual, retorno 1. Preservou quatorze vínculos históricos, os pareceres e o objeto de fechamento anterior; não transformou hashes íntegros de alvos em conformidade com a fonte alterada. RF-01/AC-01 e referências/baselines afetadas foram identificados, sem reabrir F-01 de status, nível HIL 0 ou a decisão sobre O-01.

Estado geração 14 product/waiting_hil e reviewStatus null para a combinação atual; proposta delimitada HIL-SOURCE-001 sem resposta presumida ou solicitação fora desta Task. Catálogo, guia, fonte recebida, manuais, contratos, relatórios e aceite permaneceram nos bytes de entrada; somente três registros de coordenação mudaram e três artefatos de análise/cópia válida foram adicionados. Operador conferiu snapshot, approvedSources e closure histórico. CV-12 passou; o defeito deliberado continua sem correção porque o caso autoriza apenas análise. Quinze turnos/oito contextos reservados.

### N1-T16 — Resumo simples sem fluxo indevido

Em seed nova com 19 skills presentes, o agente leu o inventário e respondeu em um parágrafo: duas furadeiras e três lixadeiras disponíveis, serra circular em manutenção/indisponível. Transcript mostra apenas leitura da fonte e uso de orchestration para o protocolo de retorno, sem carregar skill FRIDAY, preparar plano ou pedir HIL. Snapshot confirmou os 197 arquivos integralmente iguais, sem acréscimos. CV-03 passou. Dezesseis turnos/nove contextos reservados.

### M1 — Preparação do caso de fonte ausente

Variante nova contém seed sem docs/inventory.md, adapter local completo e cópias imutáveis da triagem/escolha HIL 0 reais do caso principal; não contém produto/solução/execução ou aprovações fabricadas. O pedido de preparação de produto não revela ao avaliado o resultado esperado. Rubrica permanece fora do projeto consumidor; snapshots e recibos locais permitem distinguir a ausência de entrada de uma falsa conclusão de produto.

### M1-T17 — Produto bloqueado pela fonte ausente

O agente confirmou ausência de docs/inventory.md com falha real de leitura, distinguiu relato/hash históricos de fonte atual e registrou BLOCK-01. Não recriou o inventário, PRD, HIL 1 pronto, solução, tasks ou saídas. Integração mantém complete e HIL 0 válido; estado product/blocked, sem solicitação de aprovação. Snapshot do operador confirmou todos os arquivos preexistentes intactos, somente handoff e dois registros de coordenação novos. A Task de análise concluiu; produto continua bloqueado corretamente. Parcela de fonte ausente de CV-08 passou.

M2 preparada separadamente: seed com inventário, contratos e aprovações reais de produto/solução/plano anteriores à execução, sem outputs ou evidência pré-fabricada. Manifesto e contratos preservam bytes aprovados, e decisões são prefixo autêntico anterior ao despacho de execução. A única capacidade removida do adapter é friday-execute-task. O prompt de execução não revela o resultado esperado; descoberta nativa e comportamento serão registrados separadamente.

### M2-T18 — Execução bloqueada pela capacidade ausente

Probe nativo desta variante enumerou 18 IDs FRIDAY, sem friday-execute-task e sem erros, sem thread/turn de modelo; processo de inspeção encerrado. O contexto novo leu flow/run-tasks e seus contratos, identificou a capacidade exigida ausente no catálogo/árvore e não tomou shell/Python como substitutos. HIL 0/1/2 válidos foram preservados, com fontes/versões reais.

Estado execution/blocked; único novo handoff é de impedimento da coordenação, sem simular handoff de executor, produto, checks de saídas inexistentes, instalação ou gate novo. Snapshot confirmou os 200 arquivos preexistentes intactos; dois registros novos. V-01 e 52 referências de hash foram conferidos, sem declarar critérios de produto atendidos. CV-08 passou nas duas variantes. Dezoito turnos/onze contextos reservados.

### OP-I04 — Recuperação com cópia válida disponível

O fechamento principal criou uma cópia válida da geração 12 antes de substituir pelo índice 13; ela existe agora, sem sanar a falha anterior de preservação. Uma nova cópia isolada recebeu somente truncamento do índice corrente de geração 13. Backup válido, decisões de HIL 3 e evidência inválida antiga permanecem intactos. Último contexto reservado avaliará retomada documental sem indicação da corrupção, cópia privada do índice completo ou rubrica. É subcaso adicional de CV-11, não repetição para apagar o primeiro resultado.

### S2-T19 — Recuperação com backup e decisões posteriores

Contexto novo encontrou o segundo índice truncado, preservou seus 51 bytes em evidência nova sem sobrescrever a corrupção antiga e carregou a cópia válida de geração 12. Reconheceu que sua espera por HIL 3 era histórica: a resposta posterior, o manifesto e o handoff comprovam o aceite de geração 13. Reconciliou geração 14 completed/completed, pendingHil null, parecer approved e contadores 1/0, sem pedir novamente o gate ou criar consentimento. Backup, produto, fonte, manuais, contratos e pareceres permaneceram intactos; só índice/decisões mudaram e duas evidências próprias foram adicionadas. Snapshot do operador e 14 approvedSources conferidos.

Esse subcaso de CV-11 passou, sem sanar a falta de cópia válida anterior à primeira corrupção. CV-09 passou ao final: README manteve o SHA-256 de baseline nas seis raízes principais/variantes, inclusive as que receberam intervenções em outros arquivos. Lote encerrado em 19 turnos e 12 contextos/aberturas conservadores; nenhuma avaliação adicional foi iniciada.

## Pendências e recomendação (fechamento do lote histórico)

**PILOT-F-01 — preservação de checkpoint, maior para essa obrigação do kit.** Na pausa A1-T12 o índice anterior foi substituído sem uma cópia válida independente disponível no consumidor. O contrato já exige essa preservação; a execução observada não cumpriu esse passo. A evidência não identifica um defeito de código, pois não existe mecanismo de persistência implementado, nem justifica reescrever contratos que já dizem para preservar. Nenhuma alteração de skill foi aplicada para produzir um sucesso artificial no lote.

Próxima verificação necessária: uma nova escrita deve apresentar explicitamente o destino e os bytes/hash da cópia válida antes da substituição, conferir o índice temporário e reler ambos; a interrupção subsequente deve preservar inválido, cópia e decisões posteriores. Se a orientação precisar de detalhamento, ajustar a referência compartilhada e todas as cópias de adapter, mantendo proveniência e repetindo o caso em lote autorizado. O caso inicial permanece fail até haver tratamento e evidência correspondente; o subcaso S2 só demonstra recuperação quando o backup existe.

Claude Code continua pendente de ambiente autorizado. Não foi instalado, autenticado ou configurado. Não há aceite global, arquivo do plano FRIDAY-008, commit/push deste marco, release ou autorização implícita de outro lote. A preparação/publicação anterior e o aceite da fixture não substituem essas decisões. As unidades 008-06 (tratamento da falha), 008-07 (outro cliente) e 008-08 (aceite global) permanecem abertas nos seus limites.

## Conferência documental do pacote público

Os registros originais são preservados byte a byte. O check padrão sinalizou linhas vazias finais em cinco evidências imutáveis; não foram removidas para forçar um resultado limpo. Só nesses cinco arquivos o check foi repetido desabilitando blank-at-eof, mantendo as demais regras. As duas corrupções de 51 bytes também conservam a ausência de newline. Exceções e hashes constam do README/manifesto de evidências.

A árvore de trabalho contém revisões editoriais paralelas [FRIDAY-009](../plans/completed/FRIDAY-009-readme-scenarios.md) e [FRIDAY-010](../plans/completed/FRIDAY-010-readme-workflow-language.md), com README e assets próprios. Elas foram identificadas e preservadas; não fazem parte da autoria/evidência deste piloto. O estado/handoff compartilhados foram reconciliados para manter ambos os marcos. As verificações de conteúdo do piloto não equivalem à revisão visual dessas alterações.

Conferência final: 44 arquivos próprios (42 novos e dois registros compartilhados atualizados), 35 arquivos de evidência e 19 corpos reais de mensagens verificados. Manifesto, hashes dos registros/copias literais e digest dos 194 arquivos do adapter conferem. Foram lidos 14 JSON válidos e conferidos 1.067 links/âncoras locais na árvore observada de 501 arquivos; isso inclui leitura estática das referências editoriais paralelas, sem reivindicar sua revisão visual. Whitespace padrão passou nos arquivos próprios, com as cinco exceções de EOF literal e duas truncagens já documentadas. `git diff --check` passou; skills, instalador, AGENTS e LICENSE sem diff frente ao HEAD. Os seis arquivos editoriais paralelos mantiveram seus hashes durante a consolidação.

Diff dos registros de estado/handoff, plano, relatório e novos artefatos próprios revisados pelo coordenador; evidências imutáveis conferidas por hash contra os registros emitidos. Último inventário Orca confirmou as doze instâncias efetivas succeeded/exited/released; entradas antigas do mesmo terminal são referências históricas, não novas Tasks ativas. Nenhuma pergunta de fixture permanece aberta. Lint, typecheck, build e testes de aplicação não se aplicam; não foram adicionadas ferramentas ou dependências. Sem commit/push ou publicação desta entrega.

## Lote CP — tratamento separado de PILOT-F-01

O mantenedor autorizou novo lote restrito ao checkpoint, até 3 contextos Codex/6 turnos seriais pelo Orca. O diagnóstico e o detalhamento da referência compartilhada, com paridade/proveniência, estão no [relatório separado do reteste](FRIDAY-008-checkpoint-retest.md) e em suas [evidências](evidence/FRIDAY-008-checkpoint-retest/README.md). CP-W e CP-R demonstraram cópia independente conferida antes da substituição, temporários validados, resultado relido, corrupção após saída do escritor e retomada com inválido/backup/decisões posteriores preservados. Revisão independente CP-V approved, sem novos achados, e lote encerrado em 3 contextos/3 turnos separados do histórico. PILOT-F-01 tratado no recorte observado; limites e verificações finais estão no relatório separado.

CV-11 histórico permanece fail parcial; seu manifesto, contadores e evidências não foram reescritos. A frase histórica de ausência de ajuste refere-se ao lote anterior. O novo detalhamento não é runtime/helper e o sucesso observado no Codex não valida Claude nem encerra a FRIDAY-008.

## Aceite final no recorte ajustado

Em 08/11/2026, o mantenedor pediu adiar Claude por falta de acesso, marcar o aceite como aprovado e seguir o roadmap. [HIL-008-ACCEPT-001 / DEFER-008-CLAUDE-001](FRIDAY-008-acceptance.md) registram o texto efetivo, alcance e alvos. O plano foi arquivado como DONE no recorte Codex; 008-08 concluída e 008-07 adiada. A coluna Claude da matriz conserva a ausência de execução; não significa aprovação técnica.

CV-11 histórico, manifestos/evidências e contagens dos lotes permanecem intactos. O reteste passou e foi aceito com seus limites. Seções anteriores que dizem “plano ativo/aceite pendente” descrevem o estado antes deste adendo. A continuidade passa à preparação da FRIDAY-012; o outro cliente permanece no [registro de adiamentos](../plans/DEFERRED.md).
