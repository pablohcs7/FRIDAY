# FRIDAY-020 — migração de idioma e experiência bilíngue

> **Status:** DONE — HIL-020-LANG-001 aprovado em 17/11/2026; HIL-020-ACCEPT-001 aceito em 24/11/2026 no recorte observado
>
> **Etapa:** evolução transversal do conteúdo e do instalador; não altera o status da matriz FRIDAY-018

## Objetivo

Adotar inglês como idioma canônico da base FRIDAY e oferecer documentação e interações em inglês e português brasileiro. Publicar o README em duas versões, com inglês como entrada principal. Preservar semântica, decisões HIL, proveniência, avisos e evidência histórica. Esta tarefa registra e acompanha a execução da migração aprovada.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/research/KIT-SPECIFICATION.md`, `docs/research/CONTENT-PROVENANCE.md`, `docs/plans/EXECUTION-STATE.md`, `docs/plans/TASK-TEMPLATE.md`, [catálogo de skills](../../../skills/core/catalog.md), [catálogo do instalador](../../../installer/catalog.yaml), [FRIDAY-017 CLI](FRIDAY-017-installer-cli.md), [FRIDAY-017 menu](FRIDAY-017-interactive-menu.md), [FRIDAY-018](FRIDAY-018-installer-platform-matrix.md) e [contrato HIL-020-LANG-001](../../specs/FRIDAY-020-language-contract.md).

## Dependências e autorização

O mantenedor pediu o planejamento desta migração em 16/11/2026: base em inglês, documentação e interações em inglês/português quando cabível, README nas duas versões com inglês principal. Em 17/11/2026 respondeu “aprovado” à [proposta HIL-020-LANG-001](../../specs/FRIDAY-020-language-contract.md), cobrindo defaults, seleção, fallback, idioma dos artefatos, estrutura documental e compatibilidade CLI/JSON. Depois confirmou a interpretação das seis linhas e pediu a execução. As decisões HIL anteriores continuam válidas para seus respectivos escopos; esta aprovação não amplia autorização para instalar em clientes reais, baixar ferramentas, publicar, fazer commit/push/release ou alegar suporte multiplataforma.

## Estado identificado

> Fotografia inicial do planejamento; o resultado efetivo e o aceite estão registrados ao fim deste plano.

Código, identificadores, nomes de arquivos e `AGENTS.md` já usam inglês como convenção. `docs/plans/EXECUTION-STATE.md` está em inglês. README, muitos contratos/referências/adapters, especificações, relatórios e mensagens do instalador estão em português. Existem 19 skills com adapters independentes para Codex e Claude Code; alterações no núcleo exigem reconciliação das duas cópias. O README atual é uma página em português com links internos e recursos SVG. A FRIDAY-018 ainda não verificou Windows/Linux. Registros de aceite e validação documentam fatos de suas datas e não devem ser reescritos como se a validação tivesse sido feita em outro idioma.

## Escopo e não escopo

Escopo: definir política de idiomas; migrar conteúdo instrucional canônico para inglês; produzir versões EN/PT-BR da documentação de uso e manutenção atual; tornar selecionáveis as mensagens e interações próprias do FRIDAY onde isso cabe; apresentar README em inglês na raiz e versão PT-BR claramente vinculada; atualizar instruções do repositório, catálogos, proveniência e índices. Preservar citações, licenças e notices no texto original quando exigido. Distinguir texto emitido pelo FRIDAY de saída do sistema, do host e de ferramentas terceiras.

Não escopo: retraduzir código/identificadores e paths estáveis; alterar semântica das skills ou fluxo HIL; reescrever logs, transcrições, decisões assinadas e relatórios históricos; instalar skills em clientes reais; concluir FRIDAY-018; release, publicação ou commit. Para documentação histórica, oferecer índice/resumo bilíngue quando necessário e manter o artefato original rastreável.

## Decisões permitidas autonomamente

Executar os detalhes locais da [decisão HIL-020-LANG-001](../../specs/FRIDAY-020-language-contract.md), organizar lotes, escolher termos consistentes e corrigir traduções sem mudar sua semântica. Uma mudança material em relação às seis linhas aprovadas exige nova decisão HIL concreta. Não inferir persistência de preferência nem nova versão de schema.

## ADRs e impactos

Registrar uma decisão durável de idioma canônico, política de tradução, fallback e seleção. Avaliar se a tradução PT-BR dos recursos das skills será distribuída como recurso opcional por adapter ou se a interação será controlada por instrução concisa; evitar duplicar contratos divergentes. Avaliar impacto em snapshot/JSON, testes de terminal, acessibilidade e largura de texto. Manter IDs, nomes de comandos e campos de dados estáveis salvo decisão pública específica. Sem migration de dados presumida; caso uma preferência persistida seja proposta, especificar formato e reversão antes da implementação.

## Plano de implementação

1. Fazer inventário de texto por superfície: README/assets, instruções e documentação de contribuição, core/perfis/adapters/templates, CLI/menu/erros/ajuda, fixtures e documentação atual; marcar artefatos históricos imutáveis. Registrar contagens, ownership e links.
2. Aplicar o contrato HIL-020-LANG-001 já aprovado: idioma canônico, fallback, seleção TTY/sem TTY, artefatos gerados, documentação bilíngue e compatibilidade JSON/CLI. Não repetir o gate para escopo inalterado.
3. Atualizar convenções em `AGENTS.md` e documentos de arquitetura; estabelecer glossário EN↔PT-BR para HIL, SDD, nomes de fases e termos de produto, preservando IDs técnicos.
4. Migrar núcleo, perfis, templates e adapters em lotes coerentes. Reconciliar cada contrato com Codex e Claude Code; preservar referências locais, metadata, notices e proveniência. Revisar instruções que determinam o idioma da conversa e dos artefatos.
5. Implementar seleção e textos do instalador conforme HIL aprovado. Manter as saídas de automação compatíveis; atualizar exemplos e teste de TTY/sem TTY, cancelamento, `NO_COLOR` e largura de terminal.
6. Reestruturar README com inglês na raiz e versão PT-BR acessível pelo topo, navegação simétrica e links funcionais. Traduzir documentação corrente de uso/manutenção e recursos visuais pertinentes; manter registros históricos com idioma e data originais.
7. Validar paridade semântica EN/PT-BR com amostras de fluxos HIL e instalação em raízes temporárias. Executar checks estáticos e testes pertinentes ao código alterado; registrar evidência, lacunas por cliente/plataforma e revisão independente de mudanças de contrato.
8. Atualizar estado, handoff e relatório da tarefa. Concluir o plano somente após critérios verificados; manter pendências explícitas sem afirmar suporte além da evidência.

## Arquivos e módulos esperados

`AGENTS.md`, `README.md`, versão PT-BR do README em local a decidir, `docs/` corrente, `skills/core/`, `skills/adapters/{codex,claude-code}/`, `installer/src/`, testes do instalador, assets visuais pertinentes, `docs/research/CONTENT-PROVENANCE.md` e registros de validação da tarefa. Evitar renomear paths existentes sem mapa de redirecionamento.

## Estratégia de validação

Começar com inventário e comparação de links; conferir metadata, referências, dependências e paridade do core/adapters pelos checks existentes. Para alteração do CLI, executar typecheck, build, testes e cenários TTY/sem TTY em raízes temporárias com ambos os idiomas. Verificar manualmente README, navegação e assets nos dois idiomas. Testar seleção/fallback e preservar JSON/flags conforme contrato aprovado. Validar comportamento dos clientes somente quando houver acesso e autorização próprios; registrar `not run` para Claude e plataformas ausentes. Documentação isolada não exige testes fictícios de aplicação.

## Riscos conhecidos

Tradução pode alterar critérios HIL ou gatilhos de skill sem erro sintático; comparar contratos por critério e revisar exemplos. Duas cópias de adapter e duas línguas de documentação podem divergir; definir fonte canônica, correspondência e checklist. Alterar help/menu pode quebrar automação ou screenshots; estabilizar saída estruturada e registrar nova evidência. Documentos históricos em português continuarão existentes por integridade de auditoria, mesmo com a base corrente em inglês.

## Critérios de aceite

- [x] Contrato de idioma e decisões HIL registrados com defaults, seleção, fallback e limites.
- [x] Base instrucional canônica em inglês; adapters Codex/Claude reconciliados e verificados.
- [x] Documentação corrente navegável em EN/PT-BR; README inglês principal e PT-BR acessível.
- [x] Interações próprias selecionáveis em EN/PT-BR onde aprovado, sem regressão do CLI/JSON.
- [x] Preservados links, notices, proveniência, decisões e evidência histórica.
- [x] Checks e revisão pertinentes concluídos no recorte local; lacunas de cliente/plataforma declaradas.
- [x] Estado atualizado e plano movido para `completed/` após entrega efetiva.

## Resultado da execução

Em 16/11/2026, o inventário das superfícies e a proposta concreta foram registrados em [FRIDAY-020-language-contract](../../specs/FRIDAY-020-language-contract.md). Em 17/11/2026, o mantenedor respondeu “aprovado” à proposta HIL-020-LANG-001 e pediu o prompt para executar em outra sessão. Instalação em clientes reais, commit, push, CI e publicação não foram autorizados.

Em 17/11/2026, o mantenedor confirmou a execução pela interpretação das seis linhas aprovadas. A migração foi retomada nesta sessão; o estado e os checks por lote devem ser registrados abaixo antes do fechamento. Revisão independente e aceite final permanecem etapas separadas.

### Lote 1 — política e inventário corrente

O inventário foi conferido contra a árvore atual: 49 arquivos em `skills/core/`, 239 arquivos por adapter e 19 IDs no catálogo do instalador. `AGENTS.md`, o contrato aprovado e a política em `docs/research/LANGUAGE-POLICY.md` agora registram a precedência de idioma. O parser do catálogo ainda depende dos títulos literais em português e deve ser atualizado junto da tradução do catálogo. Os artefatos históricos, fixtures e notices continuam fora da tradução.

### Lote 2 — tentativa revertida

Uma primeira implementação expôs `--lang en` e uma escolha inicial do menu sem traduzir o restante da interface e a prosa JSON. Ela foi revertida antes da entrega para não anunciar um comportamento incompleto. `pnpm typecheck` passou nessa tentativa, mas não constitui validação funcional da migração; o CLI atual permanece no comportamento anterior. Seleção/fallback, menu, saída humana, JSON canônico e testes de TTY/sem TTY em ambos os idiomas continuam pendentes. A migração do core/adapters, README pareado, documentação corrente, revisão independente e aceite final também continuam pendentes. Não houve instalação em clientes reais, commit, push ou publicação.

### Lote 3 — README pareado

O README anterior foi preservado em `README.pt-BR.md` e recebeu link recíproco; `README.md` agora é a entrada em inglês, com rotas equivalentes para projeto novo, existente, task, mudança nova e retomada, além de fluxo HIL, catálogo, estado, fontes e licença. As versões inglesas dos dois SVGs são arquivos próprios, sem alterar os originais PT-BR. Um check local de caminhos e âncoras encontrou 21 links no README inglês e 47 no PT-BR, sem destinos locais ausentes nem âncoras internas ausentes. Os SVGs ingleses passaram parse XML; revisão visual e editorial ainda pendente. O restante da documentação corrente permanece sem tradução.

### Lote 4 — instrução de idioma nos adapters

As 19 entradas de cada adapter receberam orientação concisa de idioma e recurso local `references/language.md` EN/PT-BR. A orientação define precedência para conversa e artefatos e o registro da escolha, sem duplicar contratos. As 19 descrições de frontmatter foram traduzidas para inglês, iguais entre clientes, e alimentam o catálogo compilado. Uma verificação local confirmou 19 entradas por cliente, exatamente uma seção nova por entrada, recurso local presente e notices idênticos ao core. `pnpm run typecheck`, `pnpm run build` (19 skills, cinco bundles) e `pnpm run test` (24/24) passaram no instalador local, inclusive após a tradução das descrições; esses checks não validam a descoberta nos clientes nem os idiomas do CLI. Contratos, perfis, referências e templates ainda exigem tradução e revisão semântica.

### Lote 5 — catálogo e primeiros contratos canônicos

`skills/core/catalog.md` está em inglês, com os mesmos 19 IDs, cinco bundles, links e arestas de dependência. `installer/src/generate-catalog.ts` usa os novos títulos ingleses para validar a tabela. `friday-flow` e `friday-triage` foram traduzidos e copiados sem divergência para `references/contract.md` dos dois adapters. `pnpm run build` passou com 19 skills e cinco bundles; `pnpm run test` passou 24/24. A revisão semântica independente destes textos, os outros 17 contratos, perfis, referências, templates, documentação corrente e todo o CLI bilíngue permanecem pendentes.

### Lote 6 — perfis, referências e templates

Os nove perfis, três referências transversais, 13 templates Markdown e o exemplo JSON de checkpoint foram traduzidos para inglês no core. Foram reconciliadas 90 cópias locais de perfis, 112 de referências e 48 de templates/assets nos adapters, todas byte a byte iguais à origem canônica atual. IDs, links, versões, gates HIL, avisos e estrutura/chaves do JSON foram mantidos. O installer passou `pnpm run typecheck`, `pnpm run build` (19 skills, cinco bundles) e `pnpm run test` (24/24) após o lote; `git diff --check` passou. A revisão semântica independente continua pendente. Restam 17 contratos, corpos das entradas SKILL.md, documentação corrente e localização do CLI/JSON.

### Lote 7 — contratos e entradas concluídos para autoria

Os 17 contratos restantes foram traduzidos para inglês, preservando IDs, gates, capacidades condicionais, links e critérios de handoff. As 19 cópias `references/contract.md` por cliente são byte a byte iguais ao core. Os 38 corpos de `SKILL.md` também estão em inglês e mantêm orientação local EN/PT-BR. Uma varredura por caracteres acentuados não encontrou prosa PT-BR residual no Markdown do core. Ainda falta revisão semântica independente; a ausência de acentos não prova equivalência. O CLI bilíngue e a documentação corrente pareada são os próximos lotes.

### Lote 8 — CLI bilíngue local

O CLI agora aceita `--lang en|pt-BR` nos cinco comandos e no acesso ao menu TTY, com precedência da flag sobre `FRIDAY_LANG`, `LC_ALL`, `LC_MESSAGES`, `LANG`, fallback inglês e nenhuma persistência. O menu solicita idioma antes da ação; `q`/cancelamento e `y`/`s` nas confirmações permanecem seguros. Descrições PT-BR do menu vieram do frontmatter anterior e são só apresentação; o catálogo e o JSON de comando têm descrição/razões canônicas inglesas. `doctor.reason` foi traduzido para inglês; o output humano usa o idioma escolhido e mantém IDs de comandos e ações estruturadas no JSON. `pnpm run typecheck`, `pnpm run build` e `pnpm run test` passaram (25/25); `python3 test/wizard-pty.py` passou 13 cenários locais e também passou com `NO_COLOR=1`. Testes de flag inválida confirmaram código 2 sem mutação; JSON de `doctor` foi igual em EN/PT-BR. Um cenário de terminal com 42 colunas detectou e corrigiu wrapping após tradução de rótulos. Ainda faltam revisão independente das strings de erro/razão em PT-BR, documentação corrente pareada e aceite final. Nenhuma instalação em clientes reais foi realizada.


### Lote 9 — documentação de uso e índice

`skills/README.md` e `installer/README.md` preservam paths PT-BR e agora apontam para seus pares ingleses em `docs/en/`. O índice `docs/en/README.md` identifica pares prontos, fontes de pesquisa ainda pendentes e registros históricos mantidos no idioma original, com resumo corrente EN/PT-BR. O README das skills teve duas afirmações antigas sobre FRIDAY-017 corrigidas para refletir os aceites locais já registrados. Uma checagem de links locais em ambos READMEs raiz e três documentos `docs/en/` não encontrou destino ausente. Os sete documentos de pesquisa e demais documentos correntes ainda precisam de pares ingleses; o índice os marca `pending` sem alegar tradução. A revisão editorial independente e aceite final seguem separados.

### Lote 10 — auditoria local e relatório

Uma auditoria adicional encontrou que a busca do menu em PT-BR consultava a descrição inglesa; ela agora consulta a descrição portuguesa. O PTY repetiu cancelamento por busca portuguesa e os 13 cenários em execução normal e `NO_COLOR=1`. `pnpm run typecheck`, `pnpm run build` e `pnpm run test` passaram (25/25); o teste de locale agora compara o JSON dos cinco comandos entre EN/PT-BR. A paridade byte a byte foi reconferida: 38 contratos, 112 referências, 90 perfis e 48 templates/assets em ambos adapters. O [relatório local](../../validation/FRIDAY-020-language-migration.md) registra checks e limites. Esta auditoria é do autor da mudança, não a revisão independente.

**Pendências antes do fechamento:** tradução inglesa integral dos sete documentos de pesquisa listados no índice e demais pares correntes aplicáveis; revisão editorial/visual dos dois READMEs e SVGs; revisão independente de semântica HIL, textos do CLI e compatibilidade; aceite final do mantenedor. Erros raros fora dos cenários exercitados ainda precisam de conferência de localização. Não houve instalação em clientes reais, commit, push ou publicação; não estender os checks locais à matriz Windows/Linux ou à descoberta Claude Code.

### Lote 11 — companions ingleses de pesquisa

Foram criados sete arquivos em `docs/en/research/` com resumo inglês das definições, limites e ligações para as tabelas detalhadas originais. O índice de idiomas agora liga cada documento português ao companion inglês e identifica explicitamente que a tradução detalhada e revisão ainda faltam. Os registros originais, seus dados de proveniência, notices e datas não foram editados por esse lote. Esses companions melhoram a navegação inglesa, mas não satisfazem sozinhos o critério de tradução integral da documentação corrente; a pendência acima permanece.

### Lote 12 — ajuda e paths do menu

`--help` agora retorna código 0 sem um erro espúrio e traduz os rótulos principais em PT-BR quando selecionado; a combinação `--json --help` retorna um único envelope de erro de uso, sem saída mista. A tradução visual do wizard protege paths locais antes de substituir rótulos, para não alterar um destino chamado `Instalar projeto`. O PTY passou com esse path e 42 colunas; `pnpm run typecheck`, `pnpm run build`, `pnpm run test` (25/25), PTY normal e PTY com `NO_COLOR=1` passaram após essas alterações. Isso não substitui revisão independente das strings nem dos cenários não exercitados.

### Handoff de revisão independente

O [prompt de revisão completa](../prompts/FRIDAY-020-independent-review-prompt.md) foi preparado para outra sessão/agente. Ele exige inventário do worktree, comparação semântica com o estado anterior, checagem das seis linhas HIL, reprodução local segura de testes e parecer durável com achados por severidade. A revisão independente 01 foi executada e rejeitou a versão inicial; o lote 13 documenta as correções. Nova revisão independente e aceite final continuam pendentes. Pedir novo HIL somente se houver mudança material fora do escopo aprovado.

### Lote 13 — correções do parecer independente 01

O parecer [review-independent-01](../../validation/evidence/FRIDAY-020-language-migration/review-independent-01.md) foi preservado como rejeição histórica. R01: os 38 contratos locais dos adapters remapeiam referências de templates para `../assets/` e perfis para `profiles/`, preservando os links próprios do core. A paridade dos contratos passa a ser semântica com essa transformação de path, não igualdade de bytes. R03: os 38 mapas individuais registram `references/language.md` como autoria FRIDAY-020 sob MIT. R04/R05: o CLI resolve `--lang` antes de formatar erros do parser e normaliza `command` em JSON para um dos cinco comandos ou `menu`; casos de opção desconhecida, argumento ausente e ajuda foram adicionados aos testes. R06: o resumo corrente do estado de execução foi atualizado, sem reescrever os relatos datados.

R02: os sete resumos ingleses foram substituídos por traduções integrais dos sete registros de pesquisa, com tabelas, links, datas, revisões e limites. A tradução foi produzida localmente por ferramenta de tradução do host e recebeu correções editoriais pontuais; não constitui nova evidência de execução ou aprovação. O índice agora distingue plano ativo, decisões aprovadas e registros históricos, e as entradas inglesas apontam para os pares ingleses. Equivalência editorial integral e leitura independente continuam pendentes. A linha de Chrome DevTools MCP em `DEPENDENCIES.md` inglês teve os pipes de versão escapados para formar as quatro colunas pretendidas; o valor de versão foi preservado.

O relatório local foi atualizado com as verificações desta correção. O próximo passo é uma nova revisão independente do alvo completo por outro contexto e, separadamente, aceite final HIL 3. Não houve mudança material fora das seis linhas aprovadas, instalação em cliente real, commit, push ou publicação.

### Lote 14 — conferência editorial e visual em 23/11/2026

Na retomada do parecer 01, as seis correções do lote 13 foram conferidas novamente. `pnpm run typecheck`, `pnpm run build` (19 skills, cinco bundles) e `pnpm run test` (26/26) passaram; os 13 cenários PTY passaram com e sem `NO_COLOR=1`. Uma varredura própria encontrou zero destinos locais ausentes em 1.366 links dos READMEs, `docs/en/` e Markdown de skills. Os 38 contratos locais coincidem com o núcleo após o remapeamento explícito dos paths, e os 38 mapas de proveniência listam `references/language.md`. A saída humana em PT-BR para opção desconhecida e o envelope JSON de ajuda do menu foram repetidos com os valores esperados. `git diff --check` passou.

Na comparação dos sete pares de pesquisa, a contagem de seções e linhas de tabela corresponde em todos os pares; URLs externas e revisões congeladas foram preservadas. A leitura encontrou três citações históricas literais traduzidas indevidamente: “aprovado”, “sim” e “MIT, preservando os avisos das duas bases”. As traduções inglesas agora mantêm as falas originais entre aspas e, quando útil, explicam seu significado fora das aspas. Termos que confundiam escopo, manifesto, licença ou autoria foram ajustados sem mudar IDs, paths, links, datas, notices ou o texto português original. O README inglês ganhou a orientação de aparência provisória já presente no par PT-BR. Nova conferência encontrou as três citações preservadas, estruturas de tabelas coerentes e 21 âncoras locais válidas nos documentos de navegação.

Os quatro SVGs do README foram convertidos localmente por `sips` para PNG temporário e inspecionados em tamanho completo: texto legível, conteúdo EN/PT-BR correspondente e sem recorte evidente. Essa é inspeção visual local, não teste de renderização em todos os navegadores ou revisão humana do mantenedor. As edições editoriais deste lote tornam necessária **nova revisão independente do alvo final por contexto que não o escreveu**; o parecer 01 permanece rejeitado e imutável. Após parecer favorável sem obrigação essencial aberta, preparar HIL 3 para aceite final. O plano segue ativo; não houve instalação real, commit, push ou publicação nesta retomada.

### Lote 15 — correções do parecer independente 02

O [parecer 02](../../validation/evidence/FRIDAY-020-language-migration/review-independent-02.md) foi preservado como rejeição histórica. R07: os 38 mapas `references/provenance.md` dos adapters foram traduzidos para inglês, preservando URLs, hashes, IDs, notices, atribuição e fatos datados; o recurso `language.md` segue bilíngue conforme decisão. R08: o handoff operacional e o template de tarefa agora têm pares em `docs/en/plans/`, indexados; detalhes de aceites locais foram reconciliados no guia inglês das skills e a tabela de navegação documental foi acrescentada ao README inglês. O handoff extenso anterior foi preservado, sem tradução retroativa, em `docs/plans/CHECKPOINT-2026-11-23.md`. R09: o handoff corrente foi refeito para apontar ao CLI e menu existentes e ao estado durável, eliminando a afirmação obsoleta de ausência de CLI.

Checks locais: `pnpm run typecheck` e `pnpm run build` passaram (19 skills, cinco bundles, 1.532.944 bytes). O primeiro `pnpm run test` após a tradução falhou em uma asserção que esperava a frase portuguesa do mapa; a asserção foi atualizada e a repetição passou 26/26. PTY passou 13/13 em execução normal e 13/13 com `NO_COLOR=1`. Uma varredura de 1.648 links relativos em READMEs, `docs/en/`, planos correntes e skills encontrou zero destino ausente; 38 mapas sem prosa portuguesa acentuada, paridade Codex/Claude após transformação de host, URLs e hashes upstream do `HEAD` preservados; `git diff --check` passou. São checks do autor no host macOS/Node 24, não nova revisão independente nem validação de clientes reais, Windows/Linux ou Node 26. O alvo corrigido aguarda um contexto de revisão que não tenha escrito essas correções; HIL 3 segue pendente.

### Lote 16 — correções do parecer independente 03

O [parecer 03](../../validation/evidence/FRIDAY-020-language-migration/review-independent-03.md) permanece `rejected` como registro do alvo que examinou. R10: o README inglês agora inclui os recortes, versões, checks, aprovações e links de validação que estavam apenas no par PT-BR, além da distinção entre revisão independente da lógica do menu e revisão visual pelo autor e do exemplo explicativo de HIL. Os guias ingleses de skills e instalador foram reconciliados com as decisões FRIDAY-004/005, o alcance do menu, o smoke do pacote compilado e os links/limites correspondentes. Os documentos históricos citados não foram reescritos. R11: a mensagem humana de Commander para argumento extra agora é traduzida em PT-BR, mantendo comando, contagens, argumento, código de saída e JSON canônico inglês. Um caso de regressão em raiz temporária confere a saída humana, paridade JSON EN/PT-BR e ausência de escrita.

Checks do autor após as correções: `pnpm run typecheck`, `pnpm run build` (19 skills, cinco bundles, 1.532.944 bytes) e `pnpm run test` (26/26) passaram; PTY passou 13/13 em modo normal e 13/13 com `NO_COLOR=1`. IDs, versões explícitas e número de headings dos pares README raiz, guia de skills, guia do instalador e handoff foram reconciliados por varredura. Uma varredura final de 21 documentos correntes e de navegação encontrou 501 links relativos, 30 com âncora, sem destino ou âncora ausente; `git diff --check` passou. A validação local e seus limites estão no [relatório atualizado](../../validation/FRIDAY-020-language-migration.md). O [prompt agnóstico de nova revisão](../prompts/FRIDAY-020-independent-review-04-agnostic.md) aponta para parecer 04 em contexto sem autoria. Este lote não emite novo parecer independente nem HIL 3; não autoriza instalação real, Windows/Linux, Node 26, descoberta Claude Code, commit, push ou publicação.

### Lote 17 — correção do parecer independente 04

O [parecer 04](../../validation/evidence/FRIDAY-020-language-migration/review-independent-04.md) permanece `rejected` para o alvo que examinou. R12 identificou `Pode usar` sem tradução no resumo de dependências condicionais do menu inglês para `friday-bootstrap` (4) e `friday-flow` (17). `installer/src/wizard.ts` agora constrói essa frase dinâmica diretamente no idioma ativo. O cenário PTY inglês exige ambas as frases completas e a ausência de `Pode usar`; o cenário PT-BR e os demais continuam. Não houve alteração de IDs, JSON, seleção ou autorização.

Checks do contexto autor após o ajuste: `pnpm run typecheck`, `pnpm run build` (19 skills, cinco bundles, 1.532.944 bytes) e `pnpm run test` (26/26) passaram; `python3 test/wizard-pty.py` passou 13/13 em modo normal e 13/13 com `NO_COLOR=1`. O [relatório local](../../validation/FRIDAY-020-language-migration.md) registra o alcance. O [prompt agnóstico da revisão 05](../prompts/FRIDAY-020-independent-review-05-agnostic.md) solicita auditoria do worktree inteiro e reprodução própria de R12, sem tratar estes checks de autor como aprovação. O plano segue ativo; revisão independente favorável e HIL 3 continuam separados e pendentes. Não houve instalação em cliente real, validação Windows/Linux ou Node 26, descoberta Claude Code, commit, push ou publicação.

### Lote 18 — revisão independente favorável e proposta HIL 3

O [parecer independente 05](../../validation/evidence/FRIDAY-020-language-migration/review-independent-05.md), feito por contexto sem autoria da migração ou da correção R12, registrou `approved_with_notes` em 23/11/2026, sem achado bloqueante, alto ou médio aberto. O revisor verificou R01–R12 no alvo corrente, comparou core/adapters, proveniência, notices e pares EN/PT-BR, repetiu typecheck, build, 26 testes e 13 cenários PTY em modo normal e `NO_COLOR=1`, e reproduziu R12 em PTY próprio. O parecer mantém N05-01 como limite de evidência: instrução de idioma dos artefatos não equivale a execução em cliente consumidor; Windows/Linux, Node 26 e descoberta Claude Code não foram validados.

A [proposta concreta de aceite final](../../validation/FRIDAY-020-acceptance.md) foi preparada para HIL-020-ACCEPT-001 no escopo documental e macOS temporário observado. O aviso do mantenedor de que a revisão passou foi tratado como informação sobre o parecer, **não** como aceite HIL 3. A decisão do mantenedor permanece pendente; o plano continua ativo. Não houve instalação em clientes reais, commit, push ou publicação nesta atualização documental.

### Encerramento — HIL-020-ACCEPT-001, 24/11/2026

Após o parecer independente 05 `approved_with_notes` sem achados essenciais abertos, o pacote [FRIDAY-020-acceptance](../../validation/FRIDAY-020-acceptance.md) apresentou ao mantenedor o recorte documental e macOS temporário, a evidência local e a nota N05-01. À pergunta explícita sobre HIL-020-ACCEPT-001 nesse recorte, o mantenedor respondeu **“aceito”** em 24/11/2026. Esse é o aceite final da migração dentro dos limites registrados, não autorização para instalação em clientes reais, matriz Windows/Linux, Node 26, descoberta Claude Code, CI, commit, push ou publicação. O plano foi movido para `completed/`; o estado e os handoffs correntes foram atualizados. Os pareceres 01–04 e o contexto das pendências antigas permanecem como cronologia dos alvos examinados.
