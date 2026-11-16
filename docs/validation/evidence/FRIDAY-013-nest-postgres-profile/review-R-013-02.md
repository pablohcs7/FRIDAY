# FRIDAY-013 — Revisão independente R-013-02

Data: 10/11/2026. Segundo contexto independente Orca/Codex, sem autoria do alvo, correções ou workers auxiliares. **Parecer técnico: `rejected`** por F-06, contorno da restrição de destino PostgreSQL por parâmetros de query. F-01 a F-05 do parecer anterior estão tratados no recorte offline observado.

**Estado operacional: incompleto; despacho `outcome failed`.** Dois comandos auxiliares que deveriam terminar com exit 0 retornaram exit 1 por erros do revisor, detalhados abaixo. Typecheck, build e suíte autorizados passaram; isso não elimina a regra operacional expressa do despacho. Os erros auxiliares não são defeitos da implementação e não são a causa técnica do parecer `rejected`.

## Alvo, independência e limites

Alvo: working tree atual, com HEAD de referência `d5b67efcea8463e627b0a0cc6f01a2a824320157`; as alterações FRIDAY-013 não constituem um commit isolado. Foram examinados a especificação e o plano ativo FRIDAY-013, o relatório de validação, os 22 arquivos fonte/configuração/testes da fixture, seus artefatos de evidência, os perfis core, os cinco contratos bootstrap/adopt/design-solution/execute-task/review, suas cópias Codex/Claude e proveniência, SOURCES, TECHNICAL-PROFILES, CONTENT-PROVENANCE, README, skills/README, EXECUTION-STATE e HANDOFF. Também foi consultada a referência core de qualidade/independência.

O plano ativo existente foi usado como plano persistente. Nenhum plano, estado global, implementação ou relatório anterior foi editado. Deltas FRIDAY-008/012 e editoriais foram preservados, sem reavaliar suas aceitações. A comparação com R-013-01 é documental e com o alvo corrigido; não há tentativa de tornar o parecer anterior retroativamente aprovado.

O SHA-256 de `review-R-013-01.md` é `bdd589f2337e4ab71519a75ad9abc67dbc49061a66544b926dad3fb6c0c30ac4`. O manifesto `source-sha256.json` corresponde aos 22 arquivos atuais da fixture; os três hashes de `input-sha256.txt` também conferem. Um inventário inicial de 706 arquivos rastreados ou não ignorados foi comparado após os checks: zero alterações e zero adições antes deste relatório. O build autorizado reemitiu somente artefatos ignorados em `dist`; não foi iniciada a aplicação.

Não houve instalação, acesso a registry/web, comando Docker, unpause/start do daemon, container, conexão PostgreSQL, migration ou requisição HTTP. A prova PostgreSQL continua pendente por limite HIL explícito, **sem ser tratada como defeito deste recorte parcial**. Não se declara o perfil inteiro testado nem se concede HIL 3. Este é o segundo contexto do orçamento de dois contextos/quatro turnos; nenhum contexto adicional foi aberto.

## Matriz de cobertura

| Critério | Implementação/evidência examinada | Resultado independente |
| --- | --- | --- |
| N-01 — DTO, transformação, propriedades extras e HTTP | DTO corrigido, APP_PIPE, testes offline e integração `.mjs` com imports de `dist` | **Parcial autorizado.** Testes offline passam, inclusive vazio, whitespace, booleanos e null inválidos; metadata compilada passa. HTTP real continua pulado, sem alegação de prova do transporte. |
| N-02 — persistir/reler PostgreSQL | Service/repository, entidade e integração compilada | **Pendente autorizado.** Teste preparado para POST, releitura e contagem de linhas antes/depois de entradas inválidas; não executado. Não há equivalência por SQLite/mock. |
| N-03 — migrations e isolamento | Migration, datasource, scripts, Compose e validação de URL | **Execução pendente autorizada; proteção de destino defeituosa (F-06).** `up` cria tabela/constraints e `down` remove `items`; query string pode escapar do target declarado. Nenhuma operação SQL foi tentada. |
| N-04 — import/build sem conexão/migration | Fontes, build independente e diagnóstico autoral do datasource | **Parcial.** Build passa sem DB; `synchronize` e `migrationsRun` são false e não há `initialize` no datasource. Diagnóstico autoral registra `initialized: false`. Não foi repetido o import com URL nem provada uma negativa global de conexões; `main` é entrada executável com bootstrap imediato. |
| N-05 — strict, build, suíte e lock | TS configs, build, testes, lock, inventário e logs `.txt` | **Atendido no recorte offline.** Typecheck/build exit 0; 8 pass/0 fail/1 skip. Lock e inventário direto conferem. Instalação limpa frozen é evidência autoral preservada, não repetida nesta revisão. |
| N-06 — documented/tested, proveniência e limites | Perfis, adapters, documentação e evidências | **Parcial.** A distinção offline/PostgreSQL não testado está preservada e as cópias conferem; a alegação de allowlist exata contradiz F-06. Sem alegação nova de Claude, Windows/Linux, produção, instalador ou runtime do kit. |

## Comparação com o parecer imutável R-013-01

| Identidade anterior | Situação no alvo atual | Evidência |
| --- | --- | --- |
| F-01 — P1 — metadata perdida pelo runner fonte | **Tratado no recorte verificável.** | `tests/postgres.integration.test.mjs` importa AppModule e entidade de `dist`; `tests/metadata.test.mjs` importa controller/service/DTO compilados e verifica `design:paramtypes` do construtor e método `create`. O teste passou no build reemitido. A integração com DB permanece pulada. |
| F-02 — P2 — coerção ampla de quantidade | **Tratado.** | Transformação aceita number ou string decimal inteira após trim; não converte booleanos/vazio. `ValidateIf` ignora somente undefined, preservando a rejeição de null. O pipe rejeitou `''`, `' '`, true, false e null e transformou `'3'` em 3. O contrato agora explicita essas exclusões. |
| F-03 — P2 — start incorreto | **Tratado.** | Script `node dist/src/main.js`; arquivo emitido existe e `node --check` terminou com exit 0. Não foi executado bootstrap nem feita conexão. Scripts de migration continuam em `dist/database/data-source.js`. |
| F-04 — P2 — evidência ignorada | **Tratado.** | Os 11 artefatos não `.log` anteriores a esta revisão aparecem no inventário Git normal; os cinco logs `.txt` são visíveis. Log pós-correção registra comandos e exit status; hashes atuais conferem. Três `.log` antigos continuam ignorados e não são necessários à preservação dos resultados sanitizados. Não houve git add/commit. |
| F-05 — P3 — narrativa em inglês | **Tratado.** | README da fixture em português brasileiro, mantendo comandos, identificadores e termos técnicos. |

## Achado obrigatório

### F-06 — P1 — Query string contorna o destino PostgreSQL autorizado

Identidade: este caminho de revisão + F-06. Paths: `docs/validation/fixtures/nest-postgres-profile/database/fixture-database-url.ts:5`, `:6` e `:16`; consumidores `src/app.module.ts` e `database/data-source.ts`; cobertura incompleta em `tests/database-url.test.ts:24`. Alegações afetadas: `docs/validation/FRIDAY-013-nest-postgres-profile.md:43` e `:47`, plano ativo e handoff.

A função verifica protocol/hostname/port/username/password/pathname de `new URL(value)` e devolve a URL inteira, incluindo `search`. O `pg-connection-string` **2.14.1** instalado permite que os parâmetros de query `host`, `port`, `user` e `password` tenham precedência sobre esses campos. O driver PostgreSQL do TypeORM instalado encaminha `credentials.url` como `connectionString`; o `pg` combina o resultado desse parser sobre a configuração existente. Portanto, validar apenas os campos de WHATWG URL não valida o destino efetivamente interpretado pelo driver.

Probe offline de parsing, sem conexão, sem instanciar app/pool e sem ler variáveis de ambiente: aplicou o mesmo predicado do fonte a URLs literais e passou a URL normalizada ao parser efetivamente instalado, resolvido a partir do pacote `pg`. Saída exata relevante (exit 0):

```json
{"suffix":"","allowed":true,"driver":{"host":"127.0.0.1","port":"35413","user":"friday","database":"friday"}}
{"suffix":"?host=db.example.com&port=5432&user=other&password=other","allowed":true,"driver":{"host":"db.example.com","port":"5432","user":"other","database":"friday"}}
{"suffix":"?options=-csearch_path%3Dother","allowed":true,"driver":{"host":"127.0.0.1","port":"35413","user":"friday","database":"friday","options":"-csearch_path=other"}}
```

O prefixo comum dos três casos é `postgres://friday:friday@127.0.0.1:35413/friday`. A aceitação pela função é estabelecida pelo predicado idêntico e pelo retorno sem restrição de query; o probe não chamou a função com uma variável de ambiente. A interpretação diferente pelo parser é observada; o eventual acesso remoto ou efeito da migration é consequência técnica prevista, **não uma conexão ou destruição observada**.

Impacto: a proteção anunciada como exatamente loopback/porta/base/credencial permite que futuros comandos de migration e bootstrap tentem outro servidor/porta/usuário. `options` também aceita alteração de `search_path`, relevante porque a migration usa `items` sem schema qualificado. Isso viola a fronteira de segurança da própria fixture, independentemente de Docker estar pausado. Os testes atuais cobrem somente alterações nos campos principais, não nos parâmetros de query.

Destino: autor/coordenador. Restringir/rejeitar query string e fragmento ou construir uma configuração canônica com campos aprovados sem repassar opções extras; testar também os destinos interpretados pelo driver, incluindo overrides de host/porta/credencial e opções de schema. Reconciliar as alegações afetadas e obter encaminhamento de revisão compatível com o orçamento/HIL restante. Nenhuma correção foi aplicada por este contexto. A falta de prova PostgreSQL real não é a causa deste achado.

## Checks realmente realizados

Ambiente observado: Node `v24.14.0`, pnpm `12.4.1`; metadados e evidência autoral identificam macOS arm64. Ferramentas locais usadas: Git, Python 3, Ruby/Psych, Node e dependências já instaladas. Nenhuma auditoria remota de versões, vulnerabilidades ou licenças transitivas foi feita.

| Check | Resultado e limite |
| --- | --- |
| `pnpm run typecheck && pnpm run build && pnpm test`, cwd fixture | **Exit 0**; `tsc --noEmit`, `tsc -p tsconfig.build.json` e runner passaram. 9 testes: 8 pass, 0 fail, 1 skip explícito `DATABASE_URL is unset; PostgreSQL integration not run`. Nenhum app foi criado pelo teste pulado. |
| `node --check docs/validation/fixtures/nest-postgres-profile/dist/src/main.js` | Exit 0. Script start e layout conferidos estaticamente; não prova inicialização funcional. |
| Probe Node de parsing descrito em F-06 | Exit 0. Três casos literais, sem DB/rede ou consulta de variáveis de ambiente. Fonte do parser e encaminhamento TypeORM/pg lidos para conferir a cadeia. |
| Hashes via Python/hashlib | 22/22 fontes atuais coincidem com `source-sha256.json`; package/lock/Compose coincidem com `input-sha256.txt`; nenhum arquivo fonte adicional sem hash. |
| Inventário via `git ls-files --cached --others --exclude-standard` | Todos os 11 artefatos não `.log` preexistentes desta pasta são visíveis. Não foi usado `git check-ignore` com ausência esperada nem modificado o index. |
| Paridade por comparação de bytes | 60 cópias de perfis, 10 contratos após apenas remapeamento de links, 30 notices; zero divergências. 60 recursos de perfil presentes nas proveniências individuais. |
| Manifest/inventário/dependências instaladas | 10 dependencies e 5 devDependencies coincidem em package.json, dependencies.json e manifests locais. Engines/peers centrais coerentes com Node/Nest/TypeORM/pg usados. Sem lifecycle preinstall/install/postinstall nos 15 diretos; licenças MIT/Apache-2.0. Não é auditoria transitiva. |
| Ruby/Psych, leitura corrigida do lock | Exit 0 após erro auxiliar descrito abaixo. Dois documentos YAML; segundo documento com importer da aplicação, lock v9, 180 packages/180 snapshots; 15 versões diretas sem divergências. Primeiro documento é o bloco do gerenciador pnpm. |
| Leitura de logs autorais | Logs históricos são identificados como anteriores às correções; `post-fix-clean-copy-checks.txt` registra frozen install/typecheck/build/test/entrypoint com exit 0, 155 pacotes, 8 pass/1 skip. Não foi repetida instalação nem consulta Docker/porta. |
| Links locais via Python | 104 documentos, 507 destinos relativos existentes, zero ausentes. Anchors e links externos não conferidos. A única ocorrência de marcadores de paths pessoais no conjunto é a citação literal do check de higiene no parecer imutável R-013-01; não é um novo caminho privado introduzido. |
| `git diff --check` | Exit 0 antes e após os checks. Verifica deltas rastreados; conteúdo novo foi adicionalmente conferido por leitura/whitespace no fechamento. |
| Preservação | 706 arquivos do inventário inicial mantiveram os hashes após os checks; R-013-01 intacto. A única adição versionável autorizada é este relatório. |

## Erros operacionais do revisor

Ambos eram comandos de leitura/check esperados como exit 0; nenhum foi uma sonda deliberadamente destinada a falhar. Eles tornam **este despacho incompleto** pela regra expressa da tarefa, mesmo com os resultados técnicos disponíveis. Não foram repetidos para ocultar o exit anterior.

1. Foi usado `cat` para ler `node_modules/pg/lib/connection-parameters.js` e um caminho de parser com versão presumida `pg-connection-string@2.11.0`. O primeiro arquivo foi lido normalmente no stdout; o segundo não existia, e o comando terminou com **exit 1**. Saída de erro exata, com paths relativos ao repositório:

```text
cat: docs/validation/fixtures/nest-postgres-profile/node_modules/.pnpm/pg-connection-string@2.11.0/node_modules/pg-connection-string/index.js: No such file or directory
```

A descoberta posterior por `Path.glob('pg-connection-string@*/node_modules/pg-connection-string/index.js')` retornou **2.14.1**, lido com exit 0. O erro foi presumir o caminho; não indica dependência ausente ou lock inválido.

2. Um check Ruby selecionou o primeiro documento que tinha `lockfileVersion`, embora ambos os documentos possuam essa chave. Ao tentar ler dependencies no documento do gerenciador, a entrada era nil. O comando terminou com **exit 1** e esta saída exata:

```text
-e:1:in `block (2 levels) in <main>': undefined method `[]' for nil:NilClass (NoMethodError)
	from -e:1:in `each'
	from -e:1:in `block in <main>'
	from -e:1:in `each'
	from -e:1:in `<main>'
```

A leitura posterior selecionou o documento por `document.dig('importers','.','dependencies')` e conferiu as 15 versões com exit 0. O erro foi no seletor do check, não no YAML/lock. Os dois erros ficam preservados como ocorrências operacionais; o retorno ao coordenador deve usar `--outcome failed`.

## Parecer e pendências

F-01 a F-05 estão tratados no recorte offline. O alvo atual continua **`rejected`** por F-06, com evidência de parsing reproduzível sem banco. Aprovação com notas não é apropriada para uma restrição de segurança obrigatória contornável.

PostgreSQL real, imagem/digest efetivos, constraints/SQL, migration run/revert, ownership e HTTP com persistência continuam pendentes conforme autorização. Não são defeitos acrescentados à revisão parcial nem recebem pass por inferência. A tag Compose e tmpfs expressam configuração, não observação de container/volumes reais. Não há teste independente abrangente de ausência de conexão em todos os imports. A suíte de integração `.mjs` também não é verificada pelo tsc; o TypeScript da aplicação/configuração/testes `.ts` preserva strict e `skipLibCheck: false`.

Cabe ao coordenador registrar o despacho operacional failed, encaminhar F-06 sem editar os pareceres emitidos e respeitar o orçamento já consumido de contextos. A decisão sobre completar ou aceitar/aditar o recorte parcial e qualquer retomada do Docker continua com o mantenedor. Não foram feitas correções, aceitação humana, commit ou publicação.
