# FRIDAY-020 — validação local da migração de idiomas

> 17/11/2026 · Execução local em andamento · HIL-020-LANG-001 aprovado sem ressalvas. Este relatório não é revisão independente nem aceite final.

## Escopo observado

- `README.md` é a entrada inglesa; `README.pt-BR.md` preserva a entrada portuguesa, com navegação recíproca e SVGs próprios por idioma.
- O núcleo de autoria contém catálogo, 19 contratos, nove perfis, três referências, 13 templates Markdown e prosa do exemplo JSON em inglês. As entradas `SKILL.md` de Codex e Claude Code têm corpos e descrições em inglês, orientação local EN/PT-BR e recurso `references/language.md`.
- Os dois adapters permanecem autocontidos. A comparação dos 38 contratos locais confirma igualdade com o núcleo após o remapeamento dos links para a topologia dos adapters; 112 referências, 90 perfis e 48 templates/assets são byte a byte iguais às origens. Notices e atribuições permanecem nas posições existentes.
- O instalador local aceita `--lang en|pt-BR` nos cinco comandos e na abertura do menu. Flag, ambiente e fallback seguem a decisão; o menu começa pela escolha de idioma. Saída humana segue a língua escolhida; `--json` conserva schema e prosa canônica em inglês. Não há preferência persistida.
- `skills/README.md` e `installer/README.md` têm pares ingleses em `docs/en/`. Sete registros de pesquisa têm tradução inglesa integral e o índice distingue documentação corrente, decisões e histórico. A equivalência editorial ainda aguarda nova revisão independente.

## Checks executados

| Check | Resultado e alcance |
| --- | --- |
| `pnpm run typecheck` e `pnpm run build` em `installer/` | Passaram; catálogo compilado com 19 skills e cinco bundles. |
| `pnpm run test` em `installer/` | 26/26 passaram. O teste de idioma compara JSON dos cinco comandos em EN/PT-BR, exercita precedência/fallback e flag inválida sem mutação em raiz temporária. Os testes de lifecycle e proteção existentes também passaram. |
| `python3 test/wizard-pty.py` e `NO_COLOR=1 python3 test/wizard-pty.py` | 13 cenários por execução passaram no host local. Incluem seleção EN/PT-BR, busca por descrição portuguesa, instalação em raiz temporária, cancelamento, revalidação da prévia, modo sem TTY e terminal estreito. |
| Paridade do núcleo e adapters | 38 contratos equivalentes após remapeamento de links, 112 referências, 90 perfis e 48 templates/assets byte a byte iguais às origens. As 38 entradas têm recurso de idioma local e mapa de proveniência. |
| Links locais dos dois READMEs raiz e 10 documentos em `docs/en/` | Destinos relativos existentes. As âncoras apontadas pelos novos companions foram conferidas; os READMEs usam IDs HTML explícitos. Os dois SVGs ingleses passaram parse XML em check anterior. |

## Achados e limites

- A busca do menu em PT-BR consultava apenas a descrição inglesa. Foi corrigida para usar a descrição portuguesa e revalidada no PTY com uma expressão exclusiva dessa descrição.
- A primeira tradução de rótulos do menu estourava o cenário de 42 colunas. O wrapping foi ajustado e o cenário passou. Traduções dinâmicas e mensagens raras ainda precisam de leitura editorial independente; a passagem dos testes não prova paridade semântica completa.
- A ajuda de Commander antes saía em inglês e acrescentava `install: error` após `--help`. A ajuda humana agora traduz seus rótulos principais conforme `--lang` e encerra com código 0; `--json --help` retorna um único envelope de erro de uso. A tradução visual do menu também preserva paths que contêm palavras parecidas com rótulos (cenário temporário `Instalar projeto`).
- Os sete documentos de pesquisa listados no índice `docs/en/README.md` têm traduções inglesas integrais; a equivalência editorial e semântica ainda depende de nova revisão independente. Decisões assinadas, planos concluídos e evidência histórica permanecem no idioma e data originais, conforme o contrato.
- A revisão editorial e visual local dos READMEs e SVGs foi registrada na conferência posterior abaixo. A nova revisão independente dos contratos, traduções e localização e o aceite final são pendências separadas. O plano permanece ativo.
- Não houve instalação em clientes reais, commit, push ou publicação. Estes checks não validam descoberta no Claude Code, Windows/Linux, Node 26, outras arquiteturas ou uma distribuição publicada. Os testes de PTY foram executados somente no host local.

Fontes e decisão: [contrato aprovado](../specs/FRIDAY-020-language-contract.md), [plano ativo](../plans/completed/FRIDAY-020-language-migration.md), [política de idiomas](../research/LANGUAGE-POLICY.md) e [estado de execução](../plans/EXECUTION-STATE.md).

## Correções após a revisão independente 01 — 17/11/2026

O [parecer original](evidence/FRIDAY-020-language-migration/review-independent-01.md) permanece `rejected` e não foi alterado. Esta seção registra correções do autor, sem substituí-lo por uma aprovação.

| Achado | Tratamento | Verificação local |
| --- | --- | --- |
| R01 | Remapeados 48 links de templates e 40 de perfis nos 38 contratos dos adapters; core conserva caminhos próprios. | Varredura de 1.353 links relativos em READMEs, `docs/en/` e Markdown das skills: zero destinos locais ausentes. Teste de pacote compara contratos com transformação explícita e links do payload. |
| R02 | Sete pares ingleses de pesquisa agora contêm o texto integral, inclusive tabelas, fontes, datas, aprovações e limites; índice classifica plano ativo, decisões e histórico. | Estrutura de tabelas e links locais conferida; correções editoriais pontuais aplicadas. Equivalência editorial integral permanece para nova revisão independente. |
| R03 | `references/language.md` registrado nos 38 mapas individuais de proveniência como autoria FRIDAY-020 sob MIT. | Presença conferida em todas as árvores e no teste do instalador. |
| R04 | Idioma explícito processado antes dos erros Commander; mensagens humanas de uso traduzidas. | Testes de opção desconhecida e argumento ausente em PT-BR; probes locais de códigos e saída. |
| R05 | `command` de erro JSON da ajuda sem subcomando normalizado para `menu`. | Testes com `--json --help` e `--lang pt-BR --json --help`, schema e código 2. |
| R06 | Síntese corrente do estado de execução corrigida e cronologia datada preservada. | Leitura do resumo e da nova entrada 50. |

## Conferência posterior — 23/11/2026

O lote 13 foi rechecado no host macOS arm64 com Node 24.14.0 e pnpm 12.4.1: `pnpm run typecheck`, `pnpm run build` (19 skills, cinco bundles, 1.532.534 bytes) e `pnpm run test` (26/26) passaram; `python3 test/wizard-pty.py` e `NO_COLOR=1 python3 test/wizard-pty.py` passaram nos 13 cenários de cada execução. Varredura própria de 1.366 links locais em READMEs, `docs/en/` e Markdown de skills: zero destino ausente. Os 38 contratos dos adapters correspondem ao core após remapear `../templates/` para `../assets/` e `../profiles/` para `profiles/`; os 38 mapas locais incluem `references/language.md`. Erro humano de opção desconhecida em `--lang pt-BR` saiu em português; `--lang pt-BR --json --help` sem subcomando retornou `command: "menu"`, `schemaVersion: 1` e prosa inglesa.

A leitura editorial dos sete pares de pesquisa confirmou seções, linhas de tabelas, URLs externas e revisões congeladas preservadas. Corrigiu três traduções de falas históricas literais, mantendo “aprovado”, “sim” e “MIT, preservando os avisos das duas bases” entre aspas no companion inglês. Também ajustou termos pontuais de escopo, manifest, licença e autoria e alinhou a orientação de aparência provisória no README inglês. Depois das edições, a verificação de citações encontrou zero citações originais ausentes; as sete tabelas traduzidas mantêm o número de linhas e colunas de suas fontes, e 21 links com âncora na navegação resolvem. `git diff --check` passou. Os SVGs EN/PT-BR foram renderizados em PNG temporário com `sips` e vistos integralmente sem texto cortado; os temporários foram removidos.

Essa conferência foi feita no contexto que editou os companions e o README e **não é revisão independente do alvo final**. O parecer independente 01 continua `rejected`; nova revisão por contexto sem autoria, seguida de HIL 3 do mantenedor, permanece obrigatória. Nenhum check acima comprova descoberta em Codex/Claude Code, Windows/Linux, Node 26 ou instalação real.

Os checks de código após estas correções são registrados abaixo; caso algum falhe, o resultado deve ser atualizado antes do handoff. Estes checks cobrem o host local e raízes temporárias. A nova revisão independente e o aceite final são etapas distintas, ambas pendentes. Windows/Linux, Node 26, descoberta em Claude Code e instalação em clientes reais não foram validados.

### Checks após as correções

- `pnpm run typecheck`, `pnpm run build` e `pnpm run test` em `installer/`: passaram; 19 skills, cinco bundles, 1.532.534 bytes de payload, 26/26 testes.
- `python3 installer/test/wizard-pty.py` e `NO_COLOR=1 python3 installer/test/wizard-pty.py`: 13/13 cenários passaram em cada execução, somente no host local e com destinos temporários.
- `git diff --check`: passou.
- Varredura de 1.353 links relativos nos READMEs raiz, `docs/en/` e Markdown das skills: zero destinos locais ausentes. A checagem de 7 pares de pesquisa encontrou a mesma quantidade de linhas de tabela por documento (37, 63, 57, 27, 34, 43, 42); isso não prova equivalência semântica. Os pares ingleses somam 848 linhas, incluindo banners e âncoras para compatibilidade de links, ante 758 linhas dos originais.

## Correções posteriores ao parecer independente 02 — 23/11/2026

O [parecer 02](evidence/FRIDAY-020-language-migration/review-independent-02.md) permanece `rejected` para o alvo que examinou. R07 foi tratado com a tradução inglesa dos 38 mapas de proveniência dos adapters; a orientação `language.md` permanece bilíngue. R08 foi tratado com pares EN/PT-BR de handoff corrente e template de tarefa, índice atualizado, detalhe de aceites restaurado no guia inglês das skills e tabela documental restaurada no README inglês. O handoff extenso anterior foi copiado integralmente para `docs/plans/CHECKPOINT-2026-11-23.md` como registro histórico. R09 foi tratado pela reescrita do handoff corrente para o estado real do CLI. As correções não alteram decisões HIL, revisões congeladas, notices ou validações antigas.

No host local, typecheck e build passaram (19 skills, cinco bundles, 1.532.944 bytes). A primeira execução dos testes falhou só porque a asserção de proveniência ainda procurava texto PT-BR; após atualizar a asserção, os 26 testes passaram. Os 13 cenários PTY passaram com e sem `NO_COLOR=1`. Uma varredura de 1.648 links locais nos READMEs, `docs/en/`, planos correntes e skills encontrou zero destino ausente; os 38 mapas ficaram sem prosa portuguesa acentuada e os pares Codex/Claude são equivalentes após substituir a referência de host. URLs e hashes congelados permanecem, e `git diff --check` passou. Estes checks do autor não constituem nova revisão independente; descoberta em clientes, Windows/Linux, Node 26, instalação real, HIL 3 e publicação permanecem não executados.

## Correções posteriores ao parecer independente 03 — 23/11/2026

O [parecer 03](evidence/FRIDAY-020-language-migration/review-independent-03.md) permanece `rejected` para o alvo anterior. R10: `README.md` agora preserva o resumo PT-BR de aceites por perfil com PostgreSQL 18.6, MongoDB 8.0.34, Android 17 arm64, checks, revisões, HIL 3, links e limites; também explicita a revisão independente da lógica do menu versus a revisão visual do autor e traz o exemplo de HIL. `docs/en/skills.md` recupera a decisão FRIDAY-004/005; `docs/en/installer.md` recupera detalhes do menu, do smoke compilado, das transcrições e da autorização limitada. A comparação de IDs e versões explícitas nos três pares correntes não encontrou item PT-BR ausente no inglês. Esses textos resumem registros antigos, sem transformar a tradução em nova validação.

R11: `humanReason` reconhece a forma de Commander `error: too many arguments for 'install'. Expected 0 arguments but got 1: extra.` e em PT-BR apresenta `erro: argumentos demais para 'install' (esperados: 0; recebidos: 1): extra.`. O teste acrescentado usa raiz temporária, exige código 2, verifica ausência do texto humano inglês, compara envelopes `--json` EN/PT-BR e confirma ausência de escrita. Typecheck, build (19 skills, cinco bundles, 1.532.944 bytes) e 26/26 testes passaram; os 13 cenários PTY passaram com e sem `NO_COLOR=1`. Uma varredura final de 21 documentos correntes/navegação encontrou 501 links relativos, 30 com âncora e nenhum destino ou âncora ausente; `git diff --check` passou. O [prompt agnóstico](../plans/prompts/FRIDAY-020-independent-review-04-agnostic.md) pede um novo parecer 04 do worktree inteiro. Estes são checks do contexto autor; nova revisão independente e HIL 3 permanecem pendentes. Não houve instalação em clientes reais, validação Windows/Linux ou Node 26, descoberta Claude Code, commit, push ou publicação.

## Correção posterior ao parecer independente 04 — 23/11/2026

O [parecer 04](evidence/FRIDAY-020-language-migration/review-independent-04.md) permanece `rejected` para o alvo anterior. R12 demonstrou que o resumo dinâmico de dependências condicionais do menu inglês mostrava `Pode usar 4 other skills depending on workflow` e `Pode usar 17 other skills depending on workflow`. O ramo de `wizard.ts` agora escolhe explicitamente a frase completa EN/PT-BR. `wizard-pty.py` passou a exigir as duas frases inglesas completas e a ausência de `Pode usar` na listagem. A mudança não altera texto JSON, IDs, códigos, schema, flags nem catálogo.

Após a correção, `pnpm run typecheck`, `pnpm run build` (19 skills, cinco bundles, 1.532.944 bytes) e `pnpm run test` (26/26) passaram no host macOS arm64 com Node 24.14.0. Os 13 cenários PTY passaram tanto normalmente quanto com `NO_COLOR=1`, em raízes temporárias. Esses checks foram feitos no contexto que corrigiu R12 e não constituem revisão independente. O [prompt da revisão 05](../plans/prompts/FRIDAY-020-independent-review-05-agnostic.md) requer nova auditoria do worktree inteiro. Revisão independente favorável e HIL 3 continuam pendentes; não houve instalação em clientes reais, teste Windows/Linux ou Node 26, descoberta Claude Code, commit, push ou publicação.

## Revisão independente favorável — 23/11/2026

O [parecer 05](evidence/FRIDAY-020-language-migration/review-independent-05.md) deu `approved_with_notes` ao alvo corrente, sem achado bloqueante, alto ou médio aberto. O revisor declarou independência da autoria e da correção R12, verificou os achados R01–R12 por evidência própria, repetiu typecheck, build, 26/26 testes e 13/13 PTYs em execução normal e `NO_COLOR=1`, e reproduziu a saída dinâmica EN/PT-BR do menu em PTY separado. Sua nota N05-01 delimita a ausência de prova de comportamento em projeto consumidor, descoberta Claude Code, Windows/Linux e Node 26. A [proposta HIL 3](FRIDAY-020-acceptance.md) está pronta, mas o mantenedor ainda não decidiu o aceite final. Os pareceres 01–04 permanecem preservados com seus vereditos históricos.

## Aceite final e limites — 24/11/2026

O mantenedor respondeu **“aceito”** à proposta concreta [HIL-020-ACCEPT-001](FRIDAY-020-acceptance.md), após o parecer independente 05 `approved_with_notes`. O plano foi concluído no recorte documental e macOS temporário observado. N05-01 e os limites de descoberta/instalação em clientes reais, Windows/Linux, Node 26, CI e publicação permanecem explícitos; o aceite não os transforma em validação. Este registro de fechamento é documental e não adiciona teste técnico novo.
