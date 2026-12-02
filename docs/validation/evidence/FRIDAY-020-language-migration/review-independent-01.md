# FRIDAY-020 — revisão independente 01

> 17/11/2026 · Parecer: **rejected** · Revisor em contexto separado da autoria. O alvo não foi corrigido nesta rodada. HIL-020-LANG-001 permanece aprovado para o escopo inalterado; isto não é HIL 3 nem aceite final.

## Alvo, inventário e método

Base de comparação: `HEAD` local pré-migração, somente como referência semântica. Antes dos resultados, executei `git status --short`, `git diff --stat` e enumerei os não rastreados com `git ls-files --others --exclude-standard -z`. O status mostra 384 arquivos ` M` e 50 entradas `??` (algumas entradas são diretórios); a enumeração expande estas últimas para **59 arquivos**: 38 recursos `language.md`, 18 em `docs/`, dois módulos do instalador e `README.pt-BR.md`. O diff dos rastreados informa 384 arquivos, 7.037 inserções e 6.843 remoções; ele não inclui os 59 novos. Li os documentos mandatórios, os novos arquivos por classe (incluindo os dois prompts, dez documentos `docs/en/`, dois SVGs, módulos de locale e os recursos de idioma), e confrontei conteúdo anterior com `git show HEAD:<path>`.

O inventário do contrato em `docs/specs/FRIDAY-020-language-contract.md:7` é a fotografia de 16/11, não a contagem atual: `skills/core/` segue com 49 arquivos (19 contratos, nove perfis, três referências, 14 templates contando JSON, catálogo, três notices); cada adapter passou de 239 para **258 arquivos** pela adição de 19 recursos de idioma. Há 19 `SKILL.md` por cliente, 19 IDs e cinco bundles. O instalador tem oito módulos TypeScript relevantes após `locale.ts` e `pt-descriptions.ts`, contra seis no inventário anterior. Essas diferenças são esperadas pela migração, mas a afirmação de reconciliação integral não se sustenta pelo achado R01 abaixo.

Comparei as 38 cópias de contrato, 112 de referências compartilhadas, 90 de perfis, 48 de templates/assets e 114 notices com as origens do core: bytes iguais; as 38 orientações `language.md` também têm o mesmo hash. Essa igualdade **não** verifica os caminhos relativos em cada árvore. Nos 19 contratos, a contagem de seções, passos numerados, links de recursos e ocorrências de IDs `friday-*`, flags e HIL 0–3 não diminuiu em relação a `HEAD`. Li os gatilhos, exclusões, procedimentos e aceite, com atenção a `flow`, `triage`, `review`, `accept`, retomada, exceções e perfis. Não identifiquei outra alteração material do fluxo nesses textos; os checks de marcadores e a leitura não substituem execução nos clientes.

## Achados em ordem de severidade

### R01 · Bloqueante · Bug de recursos locais e divergência semântica

**Caminho:** `skills/adapters/codex/friday-flow/references/contract.md:59` e `skills/adapters/codex/friday-review/references/contract.md:36`; padrão também nos equivalentes Claude Code e demais contratos locais.

**Condição e evidência:** 88 links relativos em `references/contract.md` dos adapters não resolvem: 48 usam `../templates/` e 40 usam `../profiles/`. As árvores locais guardam os templates em `assets/` e os perfis em `references/profiles/`. Por exemplo, `friday-flow` liga `../templates/decisions.md`, mas só há `../assets/decisions.md`; `friday-review` liga `../profiles/catalog.md`, mas só há `profiles/catalog.md` ao lado do contrato. A varredura de 1.019 links locais nos Markdown de core/adapters encontrou exatamente esses 88 destinos ausentes. Em `HEAD`, os contratos locais usavam os caminhos de adapter corretos. O build e a paridade byte a byte passaram porque copiaram os links errados do core, que usa outra topologia.

**Impacto:** adapters distribuídos como árvores autocontidas não conseguem carregar recursos exigidos por contratos, incluindo perfis condicionais e templates. Falha um requisito essencial da linha HIL 1, do catálogo e do critério de recursos locais. **Correção recomendada:** remapear os links nas 38 cópias locais conforme a topologia de cada adapter, sem alterar os links válidos do core; repetir a varredura de links em cada árvore e validar que o conteúdo correspondente continua semanticamente alinhado. A verificação de paridade deve considerar a transformação de caminhos, não exigir igualdade de bytes dos contratos.

### R02 · Alta · Lacuna de documentação corrente

**Caminho:** `docs/en/README.md:12` a `:18`; `docs/plans/completed/FRIDAY-020-language-migration.md:117`.

**Condição e evidência:** os sete arquivos em `docs/en/research/` têm 113 linhas no total, contra 758 linhas nos sete originais portugueses. São companions resumidos com links para tabelas e detalhes em PT-BR, não traduções integrais. O índice e o relatório local declaram corretamente a pendência; não há exagero de status nesses dois textos. Contudo, o critério aprovado pede documentação corrente de uso/manutenção pareada, e o plano mantém a tradução detalhada como obrigação antes do fechamento. O índice também não classifica explicitamente os planos ativos e especificações correntes para decidir quais precisam de par EN e quais são registros de decisão preservados no idioma original.

**Impacto:** quem usa a entrada inglesa ainda depende de documentos portugueses para detalhes de dependências, matriz de perfis, instalador, contratos de arquitetura e atribuição por arquivo. A linha HIL 5 não está concluída. **Correção recomendada:** produzir os pares ingleses completos da documentação corrente aplicável, preservando paths PT-BR e links; classificar no índice planos ativos e specs quanto a documento corrente versus registro histórico, sem retraduzir aceites ou evidência passada. Reavaliar equivalência editorial depois.

### R03 · Alta · Lacuna de proveniência por arquivo

**Caminho:** `skills/adapters/codex/friday-triage/references/provenance.md:8` (mesmo padrão nas outras 37 árvores); `docs/research/CONTENT-PROVENANCE.md:61`.

**Condição e evidência:** cada adapter recebeu `references/language.md`, mas nenhum dos 38 mapas individuais `references/provenance.md` o enumera. A varredura de conteúdo local versus mapa encontrou exatamente 38 arquivos sem entrada. O registro central ainda afirma que cada arquivo de conteúdo tem origem individual no mapa da árvore. Revisões congeladas C `9c8ca3b1baca119aa2c2f6ded46454530d3e587a` e V `21b71b68679c11184f49c23168852014bf6dde8b`, notices MIT e registros históricos permaneceram sem alteração; não encontrei atribuição indevida de validação antiga à tradução.

**Impacto:** a nova orientação de idioma fica sem autoria/licença individual rastreável, contrariando a regra de proveniência por arquivo. **Correção recomendada:** adicionar uma linha própria FRIDAY-020 para `references/language.md` em cada mapa local, identificando autoria FRIDAY e aviso aplicável; conferir o inventário de todos os arquivos de cada árvore. Não alterar revisões upstream nem reescrever o histórico FRIDAY-004.

### R04 · Média · Bug de localização de erros de uso

**Caminho:** `installer/src/cli.ts:121` a `:145`; `installer/src/locale.ts:100` a `:145`.

**Condição e evidência:** erros do Commander ocorrem antes de `run()` resolver a flag `--lang`, e `humanReason` não traduz `error: unknown option`. Em raiz temporária, `node installer/dist/cli.js install --scope project --cwd <temp> --agent codex --skill friday-triage --lang pt-BR --bogus` saiu com código 2 e texto `install: error` / `error: unknown option '--bogus'`, apesar de PT-BR explícito. O JSON correspondente permaneceu canônico em inglês, como previsto. Não houve mutação.

**Impacto:** a saída humana própria do CLI não segue sempre o idioma escolhido, em especial erros e flags desconhecidas. **Correção recomendada:** resolver a seleção antes da formatação dos erros do parser e localizar mensagens de uso humanas, mantendo um único envelope e prosa inglesa no `--json`; testar opção desconhecida, argumento ausente e `--help` nos dois idiomas.

### R05 · Média · Bug no ID `command` de erros JSON do menu

**Caminho:** `installer/src/cli.ts:138` a `:143`.

**Condição e evidência:** `node installer/dist/cli.js --lang pt-BR --json --help` retorna `schemaVersion:1`, código 2 e `command:"--lang"`; `node installer/dist/cli.js --json --help` retorna `command:"--json"`. No erro comum sem TTY, a mesma entrada usa `command:"menu"`. Flags aparecem como IDs de comando no envelope por uso direto de `process.argv[2]` no ramo de ajuda.

**Impacto:** consumidor que usa o campo estrutural `command` encontra valor fora dos cinco comandos e `menu`, contrariando estabilidade de IDs na linha HIL 6. **Correção recomendada:** normalizar o comando efetivo antes de emitir qualquer erro JSON; manter o código 2 e a prosa canônica, com teste do caminho de ajuda do menu e das cinco ações.

### R06 · Média · Estado durável contradiz o worktree

**Caminho:** `docs/plans/EXECUTION-STATE.md:15`, `:217`, `:225`, `:237`.

**Condição e evidência:** a síntese inicial ainda diz que migração de CLI, skills e documentação pareada está pendente; entradas de lotes mais antigos repetem que contratos/perfis ou CLI ainda faltam. Entradas posteriores registram parte do avanço, e o plano ativo detalha lotes 8–12, mas a linha inicial é a orientação corrente mais visível. O relatório FRIDAY-020 descreve resumos, testes e revisão pendente com precisão.

**Impacto:** a fonte durável de progresso apresenta estados conflitantes para quem retoma a tarefa. **Correção recomendada:** atualizar a síntese corrente do `EXECUTION-STATE.md`, marcando os lotes antigos como relatos datados e apontando pendências reais: links, proveniência, tradução integral, localização de erros, nova revisão e HIL 3. Preservar as afirmações históricas com seu contexto temporal.

## Matriz das seis linhas HIL-020-LANG-001

| Linha | Status verificável | Evidência e limite |
| --- | --- | --- |
| 1. Base canônica EN e orientação EN/PT-BR | **parcial** | Core, frontmatter e 38 entradas em inglês; orientação igual nos dois clientes. R01 quebra recursos locais, R03 deixa novo recurso sem mapa de origem. |
| 2. Escolha TTY, fallback, sem persistência | **atendida** no host local | Escolha inicial, sugestão de ambiente, `q`, `s`/`y`, `NO_COLOR` e PTY observados. Código não persiste preferência. Sem validação de consoles Windows/Linux. |
| 3. `--lang` em cinco comandos/menu | **parcial** | Cinco comandos aceitam flag; precedência e inválido código 2 sem escrita passaram. Erros de parsing com PT-BR explícito escapam em inglês (R04). |
| 4. Precedência do idioma dos artefatos | **atendida como instrução** | `references/language.md` e `docs/research/LANGUAGE-POLICY.md` registram ordem e obrigação de anotar escolha. Nenhum projeto consumidor foi executado para verificar comportamento do agente. |
| 5. README e documentação pareada | **parcial** | READMEs recíprocos, guides de skills/installer pareados, links locais válidos e distinções Avengers Campus/1719 preservadas. Sete documentos de pesquisa só resumidos (R02). |
| 6. JSON v1 estável e humano localizado | **parcial** | `doctor` e conflitos JSON idênticos EN/PT-BR, schema 1, ações/status e códigos estáveis nos casos testados; prosa livre canônica inglesa. R04 e R05 violam casos de saída humana/ID. |

## Checks executados e limites

Ambiente: macOS Darwin 25.5.0 arm64, Node `v24.14.0`, pnpm `12.4.1`, Python `3.9.6`; dependências do instalador já presentes. Nenhum comando instalou skills em cliente real. Testes de mutação usaram raízes temporárias removidas ao fim; `build` escreveu somente `installer/dist/` ignorado pelo Git.

| Check | Resultado observado |
| --- | --- |
| `pnpm run typecheck` em `installer/` | passou, `tsc --noEmit`, código 0. |
| `pnpm run build` em `installer/` | passou, 19 skills, cinco bundles, 1.523.754 bytes de payload, código 0. |
| `pnpm run test` em `installer/` | 25/25 passaram; 0 falhas, código 0. Inclui JSON por locale, preview, conflitos, rollback e diretórios temporários. |
| `python3 test/wizard-pty.py` e `NO_COLOR=1 python3 test/wizard-pty.py` | 13/13 cenários por execução passaram, códigos 0. Incluem idioma inicial, busca PT-BR, confirmação/cancelamento, 42 colunas, path temporário `Instalar projeto` e sem TTY. |
| `git diff --check` | passou, sem saída. |
| Links e paridade locais | 196 links nos READMEs/guides/companions sem destino ou âncora ausente; 1.019 links nos Markdown de skills com 88 ausentes (R01). Cópias do core e notices iguais nos grupos contados acima. |
| JSON/segurança adicionais | Conflito `install --json` EN/PT-BR em destino manual: códigos 3, envelopes iguais, `schemaVersion:1`, `status:conflict`, bytes manuais preservados, nenhum estado criado. `--lang xx --json --yes`: código 2, `status:error`, sem estado. Ajuda JSON do menu expôs R05. |
| Exemplo JSON e descrições | Formato/chaves/tipos do `checkpoint.example.json` iguais aos de `HEAD`; apenas prosa de exemplo traduzida. As 19 descrições PT-BR do menu coincidem com frontmatter pré-migração. |
| SVG | Quatro arquivos passaram parse XML; títulos, descrições, conteúdo textual e coordenadas dos dois novos SVGs foram inspecionados. `qlmanage` gerou thumbnails locais sem erro, mas sua saída quadrada corta a largura do SVG horizontal; não é prova de layout completo em navegador/README. |

**Não executados:** descoberta e uso efetivo em Codex/Claude Code; instalação em homes/projetos reais; Windows/Linux e Node 26; CI, pacote publicado, serviços externos, combinações de aplicações/fixtures e HIL 3. A cópia no teste local não comprova descoberta nos clientes. Não houve nova consulta de upstream: os commits e notices congelados já estavam registrados no repositório, e nenhum achado dependeu de alegar comportamento atual das fontes externas.

## Parecer e retomada

**rejected.** R01 impede que os adapters cumpram o contrato autocontido; R02 e R03 mantêm obrigações essenciais abertas. Os erros de idioma/JSON e o estado durável também exigem correção. Os checks verdes validam somente os caminhos exercitados. Corrigir no plano FRIDAY-020 já aprovado, preservar este parecer, e emitir nova revisão independente do alvo corrigido. Não identifiquei proposta material fora das seis linhas que exija novo HIL; HIL-020-LANG-001 continua válido para essas correções. Não marcar HIL 3, mover o plano para `completed/`, fazer commit/push ou publicar com base neste relatório.
