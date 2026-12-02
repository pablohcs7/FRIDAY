# FRIDAY-020 — revisão independente 05

> 23/11/2026 · Veredito: **approved_with_notes** · Auditoria do worktree corrente por contexto que não escreveu a migração nem a correção R12. Este parecer não é HIL 3 nem aceite final.

## Método e alvo

Li `AGENTS.md`, `README.md`, `README.pt-BR.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, o plano ativo FRIDAY-020, o contrato aprovado, `LANGUAGE-POLICY.md`, o relatório local e os pareceres independentes 01–04. Examinei catálogo, contratos, referências, perfis, templates, entradas, proveniência, notices, documentação pareada e código do instalador. Consultei pontualmente as revisões congeladas [C, fluxo SDD](https://raw.githubusercontent.com/ColibriAgile/agents-instructions/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/SKILL.md) e [V, bootstrap](https://raw.githubusercontent.com/soumatheusgomes/vibe-coding-toolkit/21b71b68679c11184f49c23168852014bf6dde8b/docs/04-project-bootstrap.md), além dos dois `LICENSE` dessas revisões. A consulta pontual não é auditoria integral dos upstreams. Usei `HEAD` apenas para distinguir semântica histórica e comparar a forma do exemplo JSON; os arquivos atuais e o build desta revisão fundamentam o comportamento julgado.

Antes de gravar este parecer, `git status --porcelain=v1 --untracked-files=all` indicava **424 arquivos rastreados modificados e 69 não rastreados**. O diff rastreado tinha 8.038 inserções e 7.966 remoções; esses números não incluem os não rastreados. Modificados: 46 no core, 182 em cada adapter, sete no instalador, quatro em `docs/` e três entre raiz e `skills/README.md`. Não rastreados: 38 recursos `references/language.md` nos adapters, 12 arquivos em `docs/en/`, 16 outros em `docs/` (assets, plano, política, contrato, relatório, prompts, checkpoint e pareceres 01–04), dois módulos do instalador e `README.pt-BR.md`. Este parecer acrescenta um arquivo não rastreado após a fotografia. A base de 16/11 do contrato, com 239 arquivos por adapter, é histórica, não uma contagem corrente.

O core atual tem **49 arquivos**: catálogo, 19 contratos, nove perfis incluindo seu catálogo, três referências, 14 templates incluindo o JSON e três notices. Cada adapter tem **258 arquivos**, 19 entradas e os mesmos 19 IDs do core e de `installer/catalog.yaml`; há cinco bundles. `docs/en/` tem 12 arquivos: índice, dois guias, dois pares de manutenção e sete traduções de pesquisa. As fixtures em `docs/validation/fixtures/` são artefatos de validação e não runtime do FRIDAY. Nenhuma mutação da auditoria tocou cliente ou home real.

## Achados por severidade

**Bloqueante, alta e média: nenhum achado novo aberto.** R12, causa da rejeição 04, foi reproduzido no alvo atual com resultado corrigido, conforme abaixo. Não encontrei alteração material fora das seis linhas aprovadas; **não há novo HIL a propor**. HIL-020-LANG-001 permanece a autorização pertinente, sem ser repetido.

**Nota N05-01 · Limite de evidência, sem defeito no escopo aprovado.** A orientação em `skills/adapters/{codex,claude-code}/friday-*/references/language.md` e a seleção de idioma dos artefatos são instrução documental. Os checks de cópia, build e CLI não demonstram adesão efetiva de um agente em projeto consumidor, descoberta Claude Code, Windows/Linux ou Node 26. `docs/en/README.md:14-24`, `docs/plans/EXECUTION-STATE.md:17` e o plano ativo mantêm a migração em revisão e HIL 3 pendente. Esses limites são declarados, e a tradução não é apresentada como nova validação dos clientes.

## Semântica, recursos e proveniência

Comparei os 38 `references/contract.md` distribuídos com o contrato de mesmo ID no core **depois** de remapear `../templates/` para `../assets/` e `../profiles/` para `profiles/`: zero divergências. As cópias comuns somam 112 referências, 90 perfis, 48 assets/templates e 114 notices, todas iguais às origens no core. Enumerei os recursos de cada skill contra seu `references/provenance.md`; todos os caminhos locais, inclusive os 38 `language.md`, estão citados. Alguns perfis FRIDAY-015/016 são citados em prosa e não em linha de tabela; uma extração apenas de linhas de tabela produziria falsos ausentes. A varredura de destinos relativos confirmou a topologia própria dos dois adapters, além da igualdade de conteúdo. Os 38 frontmatters têm somente `name` e `description`, com descrições inglesas; Codex usa seleção `$friday-*` e Claude Code `/friday-*`, sem diferença de contrato. Os 38 recursos de idioma são iguais entre si.

Na leitura dirigida de `friday-triage`, `friday-flow`, `friday-bootstrap`, `friday-adopt`, `friday-execute-task`, `friday-review`, `friday-accept`, `hil.md`, `quality-and-independence.md` e `state-and-recovery.md`, confrontei acionamentos, exclusões, HIL 0–3, gates de conceito/design, autorização válida por conteúdo e escopo, exceções, qualificações, revisão independente, verificação visual, referências condicionais, limites de instalação e recuperação com o `HEAD` português. Não identifiquei mudança de obrigação: a tradução conserva os ramos, donos e proibições; os perfis continuam condicionais. A referência de idioma acrescenta precedência usuário → documentação corrente do consumidor → conversa → EN e registro da escolha no plano/decisão. Isso prova presença da instrução, não execução em cliente real.

Os notices locais C/V no core coincidem byte a byte com os `LICENSE` das revisões congeladas consultadas; o notice FRIDAY coincide com `LICENSE` da raiz. O mapa individual retém URLs, revisões, atribuição e notices, inclusive a autoria FRIDAY-020 do recurso bilíngue. O exemplo `checkpoint.example.json` conserva forma, tipos e `schemaVersion: 1` contra `HEAD`.

## Documentação EN/PT-BR e história

Conferi os 12 pares correntes: READMEs raiz, guias de skills e instalador, handoff, template e sete pesquisas. Os READMEs têm 14 headings e 35 linhas de tabela cada, links recíprocos e recortes correspondentes de FRIDAY-012–017, incluindo PostgreSQL 18.6, MongoDB 8.0.34, Android 17 arm64, aceites, revisões e limites. Os dois guias e os dois pares de manutenção têm headings, IDs, números e URLs correspondentes. Nos sete pares de pesquisa, headings e linhas de tabela coincidem; as contagens de linhas de tabela são **37/57/43/34/42/63/27** na ordem SOURCES/DEPENDENCIES/UPSTREAM-STUDY/INSTALLER-SPECIFICATION/CONTENT-PROVENANCE/KIT-SPECIFICATION/TECHNICAL-PROFILES. URLs externas, IDs, revisões e números explícitos presentes no PT-BR também aparecem no inglês. Li os trechos de decisões, fontes, perfis e limites; as falas históricas “aprovado”, “sim” e “MIT, preservando os avisos das duas bases” permanecem citadas como originais, com explicação separada. A tabela de Chrome DevTools no PT-BR tem pipes literais sem escape; o par inglês os escapa sem mudar o valor de versão.

`docs/en/README.md:3-24` classifica documentação corrente, contrato HIL aprovado, plano ativo e registros históricos. O plano FRIDAY-020 continua ativo; a política é resumo bilíngue, não nova decisão; aceites, planos concluídos e logs permanecem no idioma e na data originais. Traduções de pesquisa e resumos dos aceites não foram tratados como execução nova. Os quatro SVGs passaram parse XML e renderização PNG local de 1600 px; inspecionei os pares EN/PT-BR sem texto cortado ou troca aparente de idioma. Essa inspeção local não prova renderização em todos os navegadores.

## CLI: reprodução independente

Ambiente: Darwin arm64, Node `v24.14.0`, pnpm `12.4.1`. Usei `installer/dist/cli.js` recém-compilado, projeto e `HOME` temporários. `list`, `install --dry-run`, `update --dry-run`, `remove --dry-run` e `doctor` retornaram, par a par em EN/PT-BR, o mesmo código e envelope JSON: `schemaVersion: 1`, `command`, `status`, IDs, ações, diagnósticos e prosa inglesa iguais. No projeto vazio, os resultados foram respectivamente `ok/0`, `preview/0`, `preview/0`, `preview/0` e `ok/0`. Erros JSON de opção desconhecida, argumento extra, argumento faltante e idioma inválido deram código 2 e prosa inglesa igual entre idiomas; `--json --help` do menu retornou um único envelope com `command: "menu"`, código 2 e schema 1. Ajuda humana saiu 0, com `Usage/Options/Commands` em EN e `Uso/Opções/Comandos` em PT-BR.

Exercitei `FRIDAY_LANG`, `LC_ALL`, `LC_MESSAGES` e `LANG` separadamente, `--lang en` acima de ambiente PT-BR e valor não suportado no primeiro ambiente definido: prevalência e fallback EN corresponderam a `installer/src/locale.ts:3-20`. Em PT-BR, `install ... --lang pt-BR extra` produziu código 2 e `erro: argumentos demais ...`; opção desconhecida e argumento faltante também foram traduzidos. `--lang` sem valor ou inválido deu 2 sem escrita; com `FRIDAY_LANG=pt-BR`, o diagnóstico desse valor inválido saiu em português. Menu sem TTY deu 2 com orientação de usar subcomando. `NO_COLOR=1` preservou o comportamento e removeu ANSI nos cenários PTY.

**R12 reproduzido independentemente:** em um PTY próprio, escolhi `1` English → `4` List skills → `1` project → `1` Codex. A saída listou **19 skills**, código 0, e continha `May use 4 other skills depending on workflow` para `friday-bootstrap` e `May use 17 other skills depending on workflow` para `friday-flow`, sem `Pode usar`. Repeti com `2` Português (Brasil): as frases foram `Pode usar 4 outras skills conforme o fluxo` e `Pode usar 17 outras skills conforme o fluxo`. O ramo atual em `installer/src/wizard.ts:120-128` constrói as frases completas com `tr`, em vez de traduzir somente um sufixo. O teste existente em `installer/test/wizard-pty.py:235-243` agora exige as duas frases completas em EN; a reprodução acima não depende desse teste.

Um arquivo `KEEP\r\n` e um `SKILL.md` manual `MANUAL\r\n` em `.agents/skills/friday-triage/` conservaram os bytes. A tentativa de `install --yes --json` nesse destino saiu 3 com `status: conflict` e `action: conflict`, sem criar `.friday/`. Probes de ajuda, erros e dry-run também não criaram estado. Nenhuma skill foi instalada em cliente real.

## Tratamento dos pareceres anteriores

| Achado | Evidência no alvo atual |
| --- | --- |
| R01, links de contratos | Corrigido: 38 contratos reconciliados após remapeamento de paths e destinos locais verificados. |
| R02, sete pesquisas resumidas | Corrigido: sete traduções integrais com headings, tabelas, URLs, números, revisões, citações e limites correspondentes. |
| R03, idioma sem proveniência | Corrigido: 38 mapas citam `references/language.md`, autoria FRIDAY-020 e notice FRIDAY. |
| R04, erros humanos de uso | Corrigido nos ramos originais: opção desconhecida e argumento faltante em PT-BR, código 2; ajuda humana PT-BR, código 0. |
| R05, `command` JSON da ajuda | Corrigido: ajuda JSON do menu tem `command: "menu"`, schema 1 e código 2 em ambos idiomas. |
| R06, estado durável | Corrigido: `EXECUTION-STATE.md:17` mantém review 05 e HIL 3 pendentes; cronologia datada preservada. |
| R07, proveniência em PT-BR | Corrigido: mapas individuais em inglês, com hashes/URLs/revisões/notices conservados. |
| R08, pares correntes | Corrigido no recorte apontado: handoff/template, guias e índice pareados, com detalhes recuperados. |
| R09, handoff obsoleto | Corrigido: handoff corrente descreve CLI/menu e limites; texto longo anterior é checkpoint datado. |
| R10, README e guias incompletos | Corrigido: versões, checks, revisões, aceites e limites de FRIDAY-012–017 constam no inglês e no PT-BR. |
| R11, argumento extra em inglês | Corrigido: erro humano PT-BR reproduzido, código 2; JSON do erro fica inglês e sem escrita. |
| R12, dependências condicionais no menu EN | Corrigido: PTY próprio observou as frases completas de 4 e 17 dependências em EN e PT-BR, sem prosa PT-BR na listagem inglesa. |

## Matriz HIL-020-LANG-001

| Linha aprovada | Resultado desta revisão | Limite |
| --- | --- | --- |
| 1. Base canônica EN e interação EN/PT-BR | 19 contratos, nove perfis, três referências, 14 templates e 38 frontmatters em inglês; 38 recursos de idioma bilíngues; semântica e topologia reconciliadas. | Instrução de skill não é execução em cliente consumidor. |
| 2. TTY, ambiente e fallback | Escolha inicial EN/PT-BR, precedência de ambiente, fallback EN, `q`/cancelamento e confirmação cobertos pelos PTYs; R12 corrigido. | Host macOS, sem prova de consoles Windows/Linux. |
| 3. `--lang` nos cinco comandos/menu | Cinco comandos, menu, ajuda, erros e `--lang` exercitados; flag válida supera ambiente, inválida sai 2 sem escrita. | Sem Node 26 ou pacote publicado. |
| 4. Idioma dos artefatos | Precedência usuário → documentação corrente → conversa → EN e registro no plano/decisão constam nos adapters, política e `AGENTS.md`. | Contrato documental; adesão de agente não executada. |
| 5. README EN e documentação pareada | README inglês principal e PT-BR recíproco; 12 pares correntes e índice de status conferidos; história classificada sem revalidá-la. | Inspeção visual local dos SVGs, não todos os navegadores. |
| 6. JSON estável com prosa EN | Cinco comandos e erros exercitados preservam envelope, schema 1, IDs/códigos/ações e razões inglesas em ambos idiomas; exemplo JSON conserva forma contra `HEAD`. | Os probes não cobrem todos os ramos raros de erro. |

## Checks e limites

`pnpm run typecheck`: **pass**. `pnpm run build`: **pass**, 19 skills, cinco bundles, 1.532.944 bytes. `pnpm run test`: **pass 26/26**. `python3 test/wizard-pty.py`: **pass 13/13**; `NO_COLOR=1 python3 test/wizard-pty.py`: **pass 13/13**. `git diff --check`: **pass**. Varredura independente de **468 Markdown relevantes e 1.628 links relativos**, incluindo 24 com âncora, não encontrou destino ou âncora ausente; o parser de âncoras cobriu headings usuais e IDs HTML explícitos. Metadata, paridade, notices, JSON de exemplo e quatro SVGs passaram os checks descritos acima. O build escreveu apenas em `installer/dist/`, ignorado; os probes mutáveis usaram raízes temporárias.

**Not run:** instalação/descoberta em Codex ou Claude Code reais, Windows/Linux, Node 26, CI, pacote/release publicado, serviços externos e HIL 3. Tradução, cópias estáticas e testes locais macOS não comprovam esses ambientes. Não fiz commit, push, publicação nem edição do alvo durante esta revisão.

## Veredito

**approved_with_notes.** As seis linhas aprovadas estão atendidas no escopo documental e no comportamento local verificável; R01–R12 foram tratados com evidência própria, inclusive o ramo R12 que motivou a rejeição 04. A nota N05-01 delimita o que as instruções e os testes temporários não provam. O plano FRIDAY-020 pode seguir para a etapa separada de HIL 3; este parecer não concede aceite final nem amplia escopo de instalação, plataforma ou publicação.
