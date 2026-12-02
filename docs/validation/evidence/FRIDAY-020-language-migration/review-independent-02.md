# FRIDAY-020 — revisão independente 02

> 23/11/2026 · Parecer: **rejected** · Revisão do worktree atual, sem autoria ou correção do alvo. Este documento não é HIL 3 nem aceite final.

## Método, alvo e inventário

Li `AGENTS.md`, os READMEs, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, o plano ativo, o contrato aprovado, a política de idiomas, o relatório local e o parecer 01. Conferi o manifesto de fontes e a proveniência local, os notices empacotados, o catálogo e arquivos correntes dos dois adapters. Consultei pontualmente as páginas congeladas de [bootstrap V](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/docs/04-project-bootstrap.md) e dos notices [C](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/LICENSE) e [V](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/LICENSE); a página do fluxo C retornou 503. Usei `HEAD` somente para comparar semântica anterior em contratos, HIL, perfis e exemplo JSON. O comportamento do CLI foi julgado pelo código e pelo build do worktree. As traduções não foram tratadas como nova execução dos trabalhos históricos.

Antes de criar este parecer, `git diff --name-only` listou **423 modificados**: 46 em `skills/core/`, 182 em cada adapter, sete em `installer/`, três outros em `docs/` e três na raiz. `git ls-files --others --exclude-standard` expandiu os `??` para **61 arquivos**: 38 `references/language.md`, dez em `docs/en/`, oito outros em `docs/`, dois SVGs EN, dois módulos do instalador e `README.pt-BR.md`. O diff rastreado sozinho era 7.099 inserções/6.805 remoções; não inclui esses 61 arquivos. O arquivo deste parecer acrescenta mais um não rastreado ao final.

O core atual contém 49 arquivos (19 contratos, nove perfis incluindo catálogo, três referências, 14 templates, catálogo e três notices). Cada adapter contém 258 arquivos e 19 entradas `SKILL.md`, contra 239 arquivos na fotografia pré-migração. O catálogo de conteúdo e `catalog.yaml` têm os mesmos 19 IDs e cinco bundles; o build os conferiu. O instalador passou de seis para oito módulos TypeScript com `locale.ts` e `pt-descriptions.ts`. Há sete pares de pesquisa e três pares de guias/READMEs em `docs/en/`, além do README da raiz. O inventário do contrato, datado de 16/11, é base histórica, não contagem atual.

## Achados

### R07 · Alta · Referências distribuídas permanecem em português

**Evidência:** `skills/adapters/codex/friday-flow/references/provenance.md:1-28` e o equivalente Claude Code são mapas correntes de arquivo, licença, adaptação e estado, escritos em PT-BR. O padrão ocorre nos **38** `references/provenance.md`; uma varredura de acentos em Markdown achou, em cada adapter, apenas os 19 recursos bilíngues `language.md` e os 19 mapas de proveniência em português. O recurso de idioma é a exceção expressamente aprovada; os mapas não são essa exceção. `skills/adapters/*/friday-flow/SKILL.md:14` direciona o usuário ao mapa local. `docs/specs/FRIDAY-020-language-contract.md:22` e `AGENTS.md` definem referências canônicas em inglês, com PT-BR para documentação de uso e recurso de terminologia/interação.

**Impacto e reprodução:** abrir qualquer skill distribuída, seguir `SKILL.md` → `references/provenance.md` e ler título, tabela e limites. A árvore inglesa entrega uma referência atual em português. A linha 1 da decisão fica incompleta apesar de contratos, perfis, templates e frontmatter em inglês. Traduzir o mapa exige preservar literalmente revisões, URLs, notices, atribuições e fatos históricos; não há razão para alterar a proveniência substantiva. Isto é correção dentro de HIL-020-LANG-001, sem novo gate.

### R08 · Alta · Pareamento de documentação corrente ainda incompleto

**Evidência:** `docs/plans/HANDOFF.md:3-36` é o handoff corrente indicado por `docs/plans/EXECUTION-STATE.md:11-13`, mas não existe `docs/en/plans/HANDOFF.md` nem entrada correspondente no índice `docs/en/README.md:7-23`. `docs/plans/TASK-TEMPLATE.md:1-35` é o template corrente de manutenção para novos planos e também não tem par inglês/indexação. Nos guias já pareados, `skills/README.md:29` registra resultados, aprovação e limites específicos de FRIDAY-012 a 016; `docs/en/skills.md:29` os reduz a uma enumeração genérica e omite os detalhes de Expo e Android. O README PT-BR tem tabela de sete destinos documentais em `README.pt-BR.md:212-220`, ausente da seção equivalente `README.md:142-146` (que aponta apenas ao índice). Os sete pares de pesquisa agora têm tabelas completas; isso não encerra o restante da obrigação documental.

**Impacto e reprodução:** navegar pelo índice inglês até documentação de uso/manutenção e procurar os dois documentos correntes; abrir lado a lado os guias de skills e comparar a seção de perfis/aceites. A linha 5 exige pares da documentação corrente, preservando paths PT-BR. Planos ativos e decisões aprovadas são registros próprios e podem ser indexados com resumo; o handoff operacional e o template reutilizável são documentação corrente. Completar os pares e a equivalência dos guias cabe no escopo aprovado.

### R09 · Média · Handoff atual contém afirmação operacional obsoleta

**Evidência:** `docs/plans/HANDOFF.md:51` afirma em tempo presente que não há CLI, dependências instaladas nem `package.json`, embora `installer/package.json`, `installer/src/cli.ts`, `installer/node_modules/` e o build local existam. A linha 5 do mesmo handoff já declara checks atuais do CLI. A seção 2 não marca a frase da linha 51 como fotografia histórica. `EXECUTION-STATE.md:17` contém estado corrente correto, mas o próprio estado recomenda ler o handoff na retomada.

**Impacto e reprodução:** seguir a ordem de leitura `EXECUTION-STATE.md:11-13` → `HANDOFF.md:38-51` e comparar com `installer/`. O leitor encontra duas descrições incompatíveis do estado atual. Atualizar ou datar claramente essa afirmação, preservando fatos antigos como históricos.

Não encontrei mudança material fora das seis linhas aprovadas. R07–R09 não pedem novo HIL; HIL-020-LANG-001 continua válido para o escopo inalterado.

## Verificação do parecer 01

| Achado anterior | Resultado próprio nesta revisão |
| --- | --- |
| R01 recursos locais | Resolvido: as 38 cópias de contrato são iguais ao core **após** remapear `../templates/` → `../assets/` e `../profiles/` → `profiles/`. Varredura de 1.384 links locais em READMEs, `docs/en/` e Markdown de skills encontrou zero destino ausente; 21 links com âncora resolveram. A igualdade de bytes das demais cópias não foi usada como prova de topologia. |
| R02 sete pesquisas resumidas | Resolvido para os sete pares: linhas de tabela 37/63/57/27/34/43/42 e contagens de headings/URLs correspondem; números, IDs, revisões e citações históricas pertinentes foram conferidos. A obrigação de **toda** documentação corrente ainda falha em R08. |
| R03 idioma sem proveniência | Resolvido: os 38 mapas enumeram `references/language.md`, com autoria FRIDAY-020 e notice MIT; nenhum recurso local ficou sem linha no mapa pela enumeração desta revisão. R07 trata do idioma desses próprios mapas. |
| R04 erro humano do parser | Resolvido nos casos reproduzidos: `install --lang pt-BR --bogus` e argumento ausente saem em português, código 2; help PT-BR sai com `Uso/Opções/Comandos`, código 0. |
| R05 ID JSON de ajuda | Resolvido: `--lang pt-BR --json --help` sem subcomando emite um envelope com `command:"menu"`, `schemaVersion:1`, código 2 e prosa inglesa. |
| R06 resumo de estado | Resolvido em `EXECUTION-STATE.md:17`, que distingue execução local, nova revisão e HIL 3 pendentes. O handoff tem o problema separado R09. |

## Matriz HIL-020-LANG-001

| Linha aprovada | Estado verificado | Limite |
| --- | --- | --- |
| 1. Fonte instrucional EN; interação EN/PT-BR | **Parcial** | 19 contratos, nove perfis, três referências do core, 14 templates e 38 frontmatters em inglês; `language.md` bilíngue. R07 deixa 38 referências de proveniência distribuídas em PT-BR. Gatilhos, exclusões, HIL 0–3, permissões, recuperação e perfis condicionais foram conferidos em amostras e contra `HEAD`; nenhum outro desvio semântico observado. |
| 2. TTY, ambiente, fallback, sem persistência | **Atendida no host local** | 13 cenários PTY normais e 13 com `NO_COLOR=1` passaram. Código resolve `FRIDAY_LANG` → `LC_ALL` → `LC_MESSAGES` → `LANG` → EN; escolha inicial antecede ação. Sem prova Windows/Linux. |
| 3. `--lang` nos cinco comandos/menu | **Atendida nos casos exercitados** | Cinco comandos aceitaram EN/PT-BR; flag explícita prevaleceu sobre ambiente, valor inválido saiu 2 sem escrita. Help, ausência de TTY e erros de uso foram exercitados. |
| 4. Idioma dos artefatos | **Atendida como instrução** | `references/language.md:3-7`, `LANGUAGE-POLICY.md:9-19` e `AGENTS.md` registram precedência usuário → documentação corrente do consumidor → conversa → EN e registro no plano/decisão. Não houve execução de skill num consumidor para verificar adesão do agente. |
| 5. README EN principal, PT-BR e documentos correntes pareados | **Parcial** | Links recíprocos e 14 seções equivalentes nos READMEs; sete pesquisas traduzidas com banner que preserva status histórico. R08 cobre pares/ detalhes correntes faltantes. |
| 6. JSON v1 estável; humano localizado | **Atendida nos casos exercitados** | EN/PT-BR produziram envelopes iguais nos cinco comandos (inclusive erro de seleção em `update`), com IDs, ações/status, códigos, chaves e prosa inglesa iguais. Ajuda JSON normalizada. Texto humano observado em ambas línguas. |

## Checks e limites

Ambiente observado: macOS arm64, Node `v24.14.0`; dependências do instalador já presentes. `pnpm run typecheck` passou; `pnpm run build` passou com 19 skills, cinco bundles e 1.532.534 bytes; `pnpm run test` passou **26/26**. `python3 test/wizard-pty.py` passou 13/13 e `NO_COLOR=1 python3 test/wizard-pty.py` passou 13/13. `git diff --check` passou. O build escreveu somente `installer/dist/` ignorado; testes de mutação usaram temporários.

Probes independentes em raiz temporária: `list`, `install --dry-run`, `update --dry-run`, `remove --dry-run` e `doctor` tiveram JSON EN/PT-BR idêntico, com mesmos códigos; `update` sem seleção em raiz vazia deu erro 2 em ambas. Um arquivo manual `manual.txt` preservou bytes `KEEP\r\n` e a raiz não ganhou estado nos probes sem escrita. Uma colisão com `.agents/skills/friday-triage/SKILL.md` manual retornou código 3, `status:conflict`, `action:conflict`, preservou seus bytes e não criou `.friday/`. A opção inválida `--lang xx` retornou código 2 e não escreveu. O exemplo `checkpoint.example.json` manteve estrutura/chaves/tipos contra `HEAD`; os notices dos adapters conferem com o core.

Não executados: descoberta/uso real em Codex ou Claude Code; instalação em home/projeto real; Windows/Linux, Node 26, CI, release, pacote publicado, serviços externos e HIL 3. Tradução, cópia estática e testes macOS em temporários não provam esses ambientes. O manifesto local fixa C `9c8ca3b1baca119aa2c2f6ded46454530d3e587a` e V `21b71b68679c11184f49c23168852014bf6dde8b`; a consulta externa pontual não foi uma nova auditoria dessas revisões ou de fontes opcionais. A página C de fluxo indisponível foi tratada como limite, não como confirmação de conteúdo. Não atribuo às fontes validação atual.

## Parecer

**rejected.** A fonte canônica inglesa ainda inclui 38 referências distribuídas em português (R07), e a documentação corrente não está integralmente pareada (R08). R09 prejudica a retomada. Os seis achados do parecer 01 foram verificados como corrigidos nos pontos específicos, mas isso não encerra o contrato completo. Manter o plano ativo, corrigir essas lacunas e submeter o novo alvo a revisão independente antes de HIL 3; este parecer não autoriza aceite, commit, push ou publicação.
