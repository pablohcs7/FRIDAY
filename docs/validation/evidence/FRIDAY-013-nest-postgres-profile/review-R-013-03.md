# FRIDAY-013 — Follow-up independente R-013-03

Data: 10/11/2026. Continuação no mesmo contexto independente que emitiu R-013-02, sem novo worker/contexto nem autoria da correção. **Parecer técnico: `approved`, exclusivamente para a correção de F-06 nos fontes atuais e sua evidência de build limpo.** Nenhum achado obrigatório novo neste recorte. Este parecer não aprova o perfil PostgreSQL inteiro, sua integração ou HIL 3.

**Estado operacional do despacho: `failed`, conservadoramente.** Houve uma falha auxiliar no JavaScript de composição dos resultados, registrada integralmente abaixo; todos os comandos de shell desta continuação terminaram com exit 0. O resultado técnico disponível não apaga essa ocorrência nem altera os despachos anteriores.

## Escopo e evidência

Reavaliados `database/fixture-database-url.ts`, `tests/database-url.test.ts`, seus consumidores `database/data-source.ts` e `src/app.module.ts`, configuração TypeScript, scripts, README da fixture, testes de metadata/integração, Compose, relatório de validação, plano ativo, README de evidências, manifestos e os logs `post-fix-clean-copy-checks.txt` e `post-fix-diagnostics.txt`. Foi relida a lógica de query/credenciais/host/porta no `pg-connection-string` 2.14.1 instalado. Não foi executado o parser, o datasource ou o aplicativo nesta continuação.

Os 22 hashes de fontes em `source-sha256.json` conferem com o conteúdo atual. Os três hashes de `input-sha256.txt` também conferem. Inputs principais desta correção, SHA-256:

```text
a4c4f37703991116305dd91fb025477e83406f577fd20c26ebf3e2c24d0a8381  database/fixture-database-url.ts
92b64d621d3e198608d8560a69b827c2635d42b75e81369bb56c4e476076fb8b  tests/database-url.test.ts
```

O plano ativo existente continua sendo o plano persistente; não foi editado nem arquivado. A única escrita autorizada é este relatório. Os pareceres anteriores mantêm os hashes observados no despacho anterior:

```text
bdd589f2337e4ab71519a75ad9abc67dbc49061a66544b926dad3fb6c0c30ac4  review-R-013-01.md
6ebdec8e23cd4f889b517a84ef992f35f0148d59471fccb7339b22f63f48f04b  review-R-013-02.md
```

## Resultado de F-06

Identidade original: `review-R-013-02.md` + F-06, **P1**. Situação: **tratado nos fontes atuais**. A causa era permitir parâmetros de query na URL devolvida ao driver; esses parâmetros podiam sobrescrever o destino e as credenciais ou fornecer `options` com outro `search_path`.

A função corrigida exige todos os campos anteriores e acrescenta:

```ts
const hasQueryOrFragment =
  url.search !== '' || url.hash !== '' || value.includes('?') || value.includes('#');
```

`matchesFixture` exige `!hasQueryOrFragment`, e somente depois devolve `url.toString()`. Isso bloqueia query e fragmento preenchidos e também os delimitadores vazios, que podem desaparecer dos getters normalizados. O bloqueio dos caracteres na entrada impede que uma query relevante ao parser chegue ao consumidor, inclusive se a normalização modificar sua representação. Caracteres codificados nos campos restantes não oferecem uma query alternativa: os campos precisam coincidir exatamente com a allowlist.

| Fronteira | Inspeção independente | Resultado |
| --- | --- | --- |
| Overrides de host/porta/usuário/senha | O parser instalado popula configuração a partir de `searchParams`; a função agora rejeita qualquer query antes do retorno | A causa de F-06 foi removida. O teste inclui `?host=db.example.com&port=5432&user=other&password=other`. |
| Opções de conexão/schema | Query integralmente proibida | `?options=-csearch_path%3Dother` foi incluído como caso inválido. Não pode ser encaminhado por essa URL. |
| Query/fragmento vazios ou preenchidos | Getters normalizados mais verificação dos delimitadores na entrada | Teste inclui query vazia `?` e fragmento `#fragment`. Fragmento vazio também é rejeitado pelo mesmo `value.includes('#')`, embora não tenha caso dedicado. |
| Destino aceito | Protocol `postgres:` ou `postgresql:`, hostname `127.0.0.1`, porta `35413`, pathname `/friday`, username/password `friday`, sem query/fragmento | O destino derivado dessa URL limpa permanece loopback `127.0.0.1:35413`, banco `friday`, credenciais fictícias da fixture. Não é prova de ownership do serviço que eventualmente escutar nessa porta. |
| Datasource e módulo Nest | Ambos usam `readFixtureDatabaseUrl()`; ambos mantêm `synchronize: false` e `migrationsRun: false` | Nenhuma sincronização ou execução automática de migrations foi habilitada pela correção. Não há chamada `initialize()` no arquivo do datasource. |
| Configuração Compose | Bind `127.0.0.1:35413:5432`, banco/usuário fictícios, tmpfs, restart desativado | Coerente com o destino do código. Configuração lida, sem consultar ou iniciar Docker. |
| Documentação | README e relatório agora explicam proibição de query/fragmento e mantêm PostgreSQL não testado | Coerente com os fontes corrigidos e o recorte autorizado. |

Não há motivo para reabrir F-01 a F-05 nesta correção delimitada. A transformação de quantidade continua restrita; metadata e integração continuam importando o build, o script start continua em `dist/src/main.js`, e o README permanece em português. As conclusões e limitações anteriores continuam históricas, sem edição dos pareceres emitidos.

## Checks e resultados efetivos

Nesta continuação foi feita revisão estática independente e leitura da evidência atual. **Não foram reexecutados typecheck, build ou testes.** Os resultados de execução abaixo pertencem ao log autoral da cópia limpa v5, identificado como tal; não são apresentados como execução independente deste revisor.

| Operação | Resultado observado |
| --- | --- |
| `git status --short` nos dois diretórios e leituras `cat`/Python dos arquivos de escopo | Exit 0. Nenhuma alteração aplicada por essas operações. |
| Inventário SHA-256 de arquivos rastreados/não ignorados, via Python e `git ls-files` | Exit 0; 707 arquivos no início desta continuação. Hashes de R-013-01/02 coincidem com os anteriores. |
| Conferência `source-sha256.json` e `input-sha256.txt`, via Python/hashlib | Exit 0; 22/22 fontes e 3/3 inputs coincidem, zero divergências. |
| Leitura estática do parser instalado e dos consumidores | Exit 0; `pg-connection-string` 2.14.1 aceita overrides pela query, agora impedidos pelo guard do fonte. Nenhum código da fixture/driver foi inicializado. |
| Log autoral `post-fix-clean-copy-checks.txt` | Frozen install de 155 pacotes: status 0; typecheck: status 0; build: status 0; suíte: status 0, 9 testes/8 pass/0 fail/1 skip; check de entrypoint/JS: status 0. |
| Casos de regressão no teste lido | URL válida preservada; ausência, host remoto, porta/base diferentes, query com overrides de conexão, `options`, query vazia e fragmento rejeitados. O log registra o teste agrupado como aprovado, sem saída individual de cada entrada. |
| Log autoral `post-fix-diagnostics.txt` | Registra host `127.0.0.1`, porta `35413`, `database: "/friday"`, synchronize/migrationsRun false e initialized false. O campo database é o pathname da URL nesse diagnóstico; não é saída de uma consulta ao servidor. Não há comando/exit status no próprio arquivo de uma linha. |

Os logs são consistentes com o fonte atual e o manifesto, mas o vínculo entre log e cópia temporária é evidência autoral, não uma execução repetida nesta continuação. A instalação frozen, Docker, porta e banco não foram sondados pelo revisor.

## Artefato local ignorado e limites

A leitura de `dist/database/fixture-database-url.js` no checkout mostrou o **build local anterior**, ainda sem o guard de query/fragmento. Esse arquivo é ignorado e não faz parte dos 22 fontes versionáveis. A aprovação acima corresponde ao código fonte corrigido e ao build limpo v5 relatado; **não certifica esse dist local antigo**. Antes de usar start/migrations neste checkout, é necessário cumprir o rebuild já exigido pelo README. Não foi feito rebuild nesta revisão nem usado esse artefato para abrir conexão. O datasource compilado lido ainda mantém synchronize/migrationsRun false.

A prova PostgreSQL/HTTP, versão/digest efetivos da imagem, constraints executadas, migrations run/revert, isolamento e ownership continuam pendentes. Não constituem defeito do recorte parcial aprovado para revisão, nem recebem pass por inferência. A allowlist da URL não substitui confirmar que o serviço local pertence à fixture e não controla toda configuração externa possível do processo/driver; essa revisão trata especificamente dos overrides pela connection string de F-06.

**Nenhum banco ou container foi usado nesta continuação.** Não foram executados Docker, unpause/start, instalação, migration, bootstrap, conexão PostgreSQL, requisição HTTP ou comandos de impressão/sondagem de variáveis de ambiente. Não houve commit, publicação ou edição da implementação.

## Falha auxiliar desta continuação

O shell que conferiu hashes e leu o parser/build terminou com **exit 0** e produziu os resultados acima. Depois dele, o JavaScript do wrapper tentou comparar o inventário atual com `load("reviewBaseline")`, uma chave que não estava disponível nesta continuação; a comparação opcional falhou antes de produzir seu resultado. Saída exata da falha do wrapper:

```text
TypeError: Cannot read properties of undefined (reading 'docs/validation/fixtures/nest-postgres-profile/.gitignore')
    at exec_main.mjs:3:137
    at Array.filter (<anonymous>)
    at exec_main.mjs:3:54
```

Isso é erro do revisor ao pressupor persistência de uma chave auxiliar, não defeito do código ou falha de typecheck/build/testes. Não foi alegado sucesso daquela comparação. A preservação desta continuação usa o inventário novo de 707 arquivos e os hashes explícitos dos dois pareceres. Para manter a regra operacional conservadora da revisão original, o encaminhamento deste despacho usa `outcome failed`; essa ocorrência não muda a conclusão técnica de que a causa de F-06 foi corrigida nos fontes.

## Encaminhamento

F-06/P1 está tratado neste alvo, sem novos achados obrigatórios. O coordenador pode consolidar esta aprovação técnica restrita junto aos relatórios imutáveis e registrar separadamente a falha operacional auxiliar. PostgreSQL continua documentado e não testado, FRIDAY-013 permanece parcial e HIL 3 depende da decisão do mantenedor; nenhuma dessas condições é convertida em sucesso por este parecer.
