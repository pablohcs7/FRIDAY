# FRIDAY-020 — revisão independente 04

> 23/11/2026 · Parecer: **rejected** · Revisão do worktree corrente em contexto que não escreveu a migração nem as correções R10–R11. Este parecer não é HIL 3 nem aceite final.

## Método e alvo

Li `AGENTS.md`, os dois READMEs, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, o plano ativo FRIDAY-020, o contrato HIL-020-LANG-001, `LANGUAGE-POLICY.md`, o relatório local e os pareceres 01–03. Conferi catálogo, fontes/proveniência, notices, amostras dos contratos e referências de triagem, fluxo, adoção, bootstrap, execução, revisão, checkpoint e aceite, os pares documentais correntes e o código do instalador. Consultei pontualmente as revisões congeladas [C, fluxo SDD](https://raw.githubusercontent.com/ColibriAgile/agents-instructions/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/SKILL.md) e [V, bootstrap](https://raw.githubusercontent.com/soumatheusgomes/vibe-coding-toolkit/21b71b68679c11184f49c23168852014bf6dde8b/docs/04-project-bootstrap.md), além dos notices [C](https://raw.githubusercontent.com/ColibriAgile/agents-instructions/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/LICENSE) e [V](https://raw.githubusercontent.com/soumatheusgomes/vibe-coding-toolkit/21b71b68679c11184f49c23168852014bf6dde8b/LICENSE). A consulta pontual não é auditoria integral desses upstreams. `HEAD` serviu somente como base histórica de semântica e do exemplo JSON; julguei o comportamento pelos arquivos atuais e pelo build desta revisão.

Antes de criar este parecer, `git status --porcelain=v1 --untracked-files=all` tinha **424 modificados rastreados e 67 arquivos não rastreados**. O diff rastreado somava 8.029 inserções e 7.965 remoções; essas cifras não incluem os 67 arquivos. Distribuição dos modificados: 46 no core, 182 em cada adapter, sete no instalador, quatro em `docs/`, três entre raiz e `skills/README.md`. Distribuição dos não rastreados: 38 recursos `references/language.md`, 12 arquivos em `docs/en/`, 14 outros em `docs/` (assets, plano, prompts, política, contrato, relatório e pareceres anteriores), dois módulos do instalador e `README.pt-BR.md`. Este parecer acrescenta um não rastreado após a fotografia. Não houve edição do alvo.

O core tem **49 arquivos**: catálogo, 19 contratos, nove perfis incluindo o catálogo de perfis, três referências, 14 templates incluindo o JSON, e três notices. Cada adapter tem **258 arquivos**, 19 entradas e os mesmos 19 IDs do core e de `installer/catalog.yaml`; há cinco bundles. `docs/en/` contém 12 arquivos: índice, dois guias, dois pares de manutenção e sete traduções de pesquisa. O inventário de 16/11 no contrato é histórico e não deve ser usado como contagem presente. As fixtures executáveis em `docs/validation/fixtures/` não são runtime do produto ou instalador.

## Achado novo

### R12 · Média · O menu inglês mantém prosa portuguesa em dependências condicionais

**Evidência:** `installer/src/wizard.ts:123-127` monta `Pode usar ${conditional} outras skills conforme o fluxo` quando a skill tem mais de três dependências condicionais. `installer/src/locale.ts:192` traduz somente `outras skills conforme o fluxo`, deixando `Pode usar` intacto. Esse ramo ocorre para `friday-bootstrap` (quatro) e `friday-flow` (17), segundo `installer/catalog.yaml:13-17`.

**Reprodução própria:** depois de `pnpm run build`, abrir `node installer/dist/cli.js` em pseudo-terminal com `HOME` e projeto temporários; escolher idioma `1` (English), ação `4` (List skills), escopo `1` (project) e cliente `1` (Codex). Código de saída 0; a transcrição contém literalmente `Pode usar 4 other skills depending on workflow` e `Pode usar 17 other skills depending on workflow`. O cenário inglês existente em `installer/test/wizard-pty.py:235-243` passa porque procura apenas acentos portugueses, ausentes nessas frases. A saída humana não acompanha inteiramente o idioma selecionado, como exigem as linhas 2 e 6 do HIL-020-LANG-001. Corrigir a tradução desse ramo e ampliar a asserção do menu é trabalho dentro do HIL já aprovado; não muda schema, IDs ou decisões.

Nenhum achado bloqueante ou mudança material de produto, arquitetura, segurança, dados, contrato público ou infraestrutura foi identificado nesta revisão. Portanto, **não há novo HIL a propor**; HIL-020-LANG-001 continua cobrindo o ajuste R12.

## Recursos, semântica e documentação

Comparei os 38 contratos distribuídos com o core **após** remapear `../templates/` para `../assets/` e `../profiles/` para `profiles/`: sem diferenças. Enumerei cada arquivo local e seu mapa individual: nenhum recurso omitido, incluindo os 38 `language.md`. As 112 referências comuns, 90 perfis, 48 assets/templates e 114 notices dos dois adapters coincidem com suas origens no core. A varredura de links verificou destinos na topologia própria de cada árvore; bytes iguais sozinhos não provam isso. Os 38 `SKILL.md` têm somente `name` e `description` no frontmatter, recurso de idioma local e gatilho próprio do cliente (`$friday-*` no Codex, `/friday-*` no Claude Code). As diferenças de entrada entre clientes correspondem à invocação nativa; contratos, referências condicionais e perfis são comuns. Os notices C/V locais coincidem byte a byte com os `LICENSE` das revisões citadas, e o notice FRIDAY com o `LICENSE` raiz.

A leitura de HIL, fluxo, triagem, adoção, bootstrap, revisão e aceite, comparada a `HEAD`, não revelou alteração de gatilhos, exclusões, HIL 0–3, gates de conceito/design, exceções, ressalvas, conferência visual, escopo de autorização, independência, recuperação, dependências condicionais ou limites de ferramentas/instalação. `HEAD` não foi usado como autoridade de comportamento presente. A instrução bilíngue dos 38 `language.md` ordena escolha explícita do usuário, documentação corrente do projeto, conversa e inglês; exige registro no plano/decisão. Isso é **contrato documental**, não prova de adesão por um agente em cliente real.

Os READMEs raiz têm 14 headings correspondentes e links recíprocos; R10 foi resolvido na cobertura de versões, checks, limites e links de FRIDAY-012–017 em `README.md:144-152`, na distinção da revisão do menu em `:9`, e no exemplo HIL em `:174-178`. `docs/en/skills.md` recupera a autorização FRIDAY-004/005; `docs/en/installer.md` cobre os dois aceites de menu/CLI, transcrições, smoke compilado e HIL 2. Handoff e template têm pares EN/PT-BR; o índice classifica plano ativo, decisão aprovada e registros históricos, sem declarar a tradução como nova validação. Nos sete pares de pesquisa, headings, linhas de tabela (37/57/43/34/42/63/27 na ordem SOURCES/DEPENDENCIES/UPSTREAM-STUDY/INSTALLER-SPECIFICATION/CONTENT-PROVENANCE/KIT-SPECIFICATION/TECHNICAL-PROFILES), URLs externas e marcadores de IDs, versões e revisões foram confrontados, com leitura de limites e citações históricas. A tabela de Chrome DevTools em `DEPENDENCIES.md` tem pipes literais mal escapados no original PT-BR; o par inglês os escapa e preserva a expressão de versões, não uma nova decisão. Essa conferência editorial e estrutural não substitui execução das integrações descritas.

## Tratamento dos achados anteriores

| Achado | Verificação no alvo corrente |
| --- | --- |
| R01, links de contratos | Corrigido: os 38 contratos só coincidem após remapeamento explícito; todos os destinos locais verificados existem nas respectivas árvores. |
| R02, sete pesquisas resumidas | Corrigido: os sete arquivos ingleses têm corpo, tabelas, fontes, revisões e limites; banners e índice preservam o status histórico. |
| R03, recurso sem proveniência | Corrigido: os 38 mapas listam `references/language.md` como autoria FRIDAY-020 com notice FRIDAY. |
| R04, erro humano de uso | Corrigido nos casos originais: opção desconhecida e `--lang` sem valor saem em PT-BR com código 2; ajuda humana PT-BR usa `Uso/Opções/Comandos` e código 0. |
| R05, ID JSON da ajuda | Corrigido: `--lang pt-BR --json --help` sem subcomando retorna um envelope com `command:"menu"`, schema 1, código 2 e prosa inglesa. |
| R06, estado durável | Corrigido: `EXECUTION-STATE.md:17` distingue revisão pendente, correções locais e HIL 3; entradas anteriores são cronologia datada. |
| R07, proveniência em PT-BR | Corrigido: os 38 mapas de proveniência estão em inglês, preservando URLs, revisões, atribuições e notices. |
| R08, pares correntes | Corrigido no recorte apontado: handoff/template e guias têm pares indexados, e README inglês recupera a cobertura perdida em R10. |
| R09, handoff obsoleto | Corrigido: `docs/plans/HANDOFF.md:3-20` descreve CLI/menu atuais e limites; texto longo anterior ficou no checkpoint datado. |
| R10, README e guias incompletos | Corrigido pelos trechos e links acima; números PostgreSQL 18.6, MongoDB 8.0.34, Android 17 arm64, testes, revisões, aceites e limites reaparecem no inglês. |
| R11, argumento extra em inglês | Corrigido: `install ... --lang pt-BR extra` retorna código 2 e `erro: argumentos demais para 'install' (esperados: 0; recebidos: 1): extra.`; o JSON permanece inglês e não há escrita. |

## Matriz HIL-020-LANG-001

| Linha aprovada | Parecer verificável | Limite |
| --- | --- | --- |
| 1. Base instrucional EN e interação EN/PT-BR | Base canônica e árvores locais reconciliadas; `language.md` bilíngue. **Parcial na interação** por R12. | Nenhuma execução de skill em consumidor real. |
| 2. TTY, ambiente e fallback | Seleção inicial e sugestão `FRIDAY_LANG` → `LC_ALL` → `LC_MESSAGES` → `LANG` → EN, sem preferência persistida; PTY e `NO_COLOR` passam. **Parcial na apresentação inglesa** por R12. | Host macOS apenas. |
| 3. `--lang` nos cinco comandos/menu | Cinco comandos e entrada do menu exercitados; flag supera ambiente; valor inválido e argumentos faltantes/extras dão erro sem escrita. | Sem prova de consoles Windows/Linux. |
| 4. Idioma de artefatos | Precedência usuário → documentação corrente do consumidor → conversa → EN e registro em plano/decisão presentes nos arquivos. | Instrução documental; adesão efetiva não executada. |
| 5. README EN e documentação corrente pareada | READMEs, guias, sete pesquisas, handoff/template e índice pareados, com fatos históricos datados e links; R10 verificado como corrigido. | Traduções não revalidam aceites antigos. |
| 6. JSON v1 estável e prosa canônica inglesa | Envelopes EN/PT-BR iguais nos cinco comandos e erros exercitados; chaves, status/ações/IDs/códigos, schema 1 e prosa inglesa estáveis. **Parcial na saída humana** por R12. | Igualdade JSON não cobre todos os ramos de terminal. |

## Checks e limites

Ambiente observado: Darwin arm64, Node `v24.14.0`, pnpm `12.4.1`; dependências já presentes. `pnpm run typecheck`, `pnpm run build` (19 skills, cinco bundles, **1.532.944 bytes**) e `pnpm run test` (**26/26**) passaram. `python3 test/wizard-pty.py` e `NO_COLOR=1 python3 test/wizard-pty.py` passaram **13/13** cada. O PTY próprio de listagem inglesa reproduziu R12. O build escreveu apenas `installer/dist/`, ignorado. `git diff --check` passou.

Varredura própria de **464 Markdown relevantes, 1.553 links relativos entre documentos e oito referências com âncora entre arquivos**: nenhum destino/âncora ausente; também conferi IDs HTML e headings dos READMEs. Os quatro SVGs passaram parse XML. Metadados das 38 entradas, 38 mapas individuais, paridade de recursos, notices e forma/chaves/tipos de `checkpoint.example.json` versus `HEAD` passaram; `schemaVersion` ficou 1. A verificação de tabela revelou somente o pipe já descrito no original PT-BR.

Em raiz e home temporários, `list`, `install --dry-run`, `update --dry-run`, `remove --dry-run` e `doctor` produziram códigos e JSON iguais em EN/PT-BR; `update` sem seleção em raiz vazia saiu 2 nos dois idiomas. Testei flag explícita sobre ambiente PT-BR, as quatro variáveis isoladamente, ajuda humana/JSON, opção desconhecida, `--lang` inválido/sem valor, argumento extra e menu sem TTY. Arquivo manual `KEEP\r\n` ficou idêntico e não surgiu estado nos probes sem escrita. Em colisão real com `.agents/skills/friday-triage/SKILL.md` manual, `install --yes --json` saiu 3 com `status:conflict`/`action:conflict`, preservou `MANUAL\r\n` e não criou `.friday/`. Nenhuma mutação tocou home ou cliente real.

**Not run:** descoberta/execução em Codex ou Claude Code reais, instalação em projeto/home real, Windows/Linux, Node 26, CI, release/pacote publicado, serviços externos e HIL 3. Cópias estáticas, traduções e testes macOS com raízes temporárias não provam esses ambientes. Não houve commit, push, publicação nem alteração externa.

## Veredito

**rejected.** R10–R11 foram corrigidos por evidência própria, mas R12 viola o idioma da saída humana do menu inglês em dois itens do catálogo. Os testes existentes não cobrem esse ramo textual. A correção cabe na decisão HIL-020-LANG-001 já aprovada; após alterar o alvo, é necessária nova revisão independente antes de HIL 3. O plano FRIDAY-020 permanece ativo e este parecer não constitui aceite final.
