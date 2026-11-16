# FRIDAY-013 — Revisão independente da evidência integrada R-013-04

Data: 10/11/2026. Quarto e último turno autorizado, no mesmo contexto independente de R-013-02/03, sem novo contexto ou worker. **Parecer: `approved_with_notes` para o conjunto de evidências locais examinado**, com uma nota editorial opcional P3 e sem achado técnico obrigatório novo. **Não é aceite do perfil inteiro nem HIL 3**; a decisão do mantenedor continua pendente.

Esta é uma **revisão de artefatos/logs após o teardown**, não repetição independente da execução PostgreSQL/HTTP. O revisor não usou banco, container, Docker ou rede nesta rodada. A identidade, execução e limpeza descritas abaixo são sustentadas pelos registros autorais preservados, confrontados com os fontes atuais; não são observações diretas do serviço pelo revisor.

## Escopo e checks realizados

Lidos o relatório principal FRIDAY-013, plano ativo, README de evidências, `postgres-environment.txt`, `postgres-migration-run.txt`, `postgres-http-integration.txt`, `postgres-migration-revert.txt`, logs de cópia limpa/diagnóstico, manifestos de hashes, Compose, migration, datasource, configuração Nest, DTO/entity/controller/service e todos os testes da fixture. Os pareceres R-013-01/02/03 foram preservados; seus resultados históricos não foram reescritos.

| Check desta rodada | Resultado real |
| --- | --- |
| Leituras locais com `cat`, `nl` e Python | Exit 0. Nenhum fonte ou documento preexistente editado. |
| `git ls-files --cached --others --exclude-standard` e comparação com arquivos de evidência | Exit 0. Os 17 artefatos não `.log` preexistentes da pasta estão visíveis no inventário normal; nenhum deles está excluído por ignore. Isso inclui os quatro novos registros PostgreSQL. Não houve git add/commit. |
| Conferência SHA-256 via Python/hashlib | Exit 0. Os 22 fontes coincidem com `source-sha256.json`; package/lock/Compose coincidem com os três hashes de `input-sha256.txt`. |
| `git diff --check` | Exit 0. Abrange deltas rastreados; o novo relatório recebe conferência própria de whitespace/newline no fechamento. |
| Inventário de preservação | 712 arquivos rastreados ou não ignorados no início. Fingerprint SHA-256 do mapa path/hash, JSON ordenado compacto: `5d00c6f89ffa26f6e376786a3a1ffca160936f831bdd161f7240a732bf65d702`. A única escrita desta rodada é este novo relatório. |

**Nenhuma falha auxiliar nesta rodada:** todos os comandos de revisão executados terminaram com exit 0. Não foram executados typecheck/build/testes, instalação, comandos Docker, consultas de banco, migrations, HTTP ou sondas de ambiente/rede. O exit 1 do `lsof` citado no registro autoral é o resultado histórico de ausência de listener; não foi produzido por um comando deste revisor, nem representa teste de aplicação falhando. Os erros auxiliares anteriores continuam registrados nos pareceres imutáveis.

## Cobertura da prova integrada

| Obrigação | Evidência confrontada com o fonte | Avaliação e alcance |
| --- | --- | --- |
| Versão, imagem e digest | `postgres-environment.txt` registra Docker Server 29.2.0, container saudável, imagem `postgres:18.6-alpine`, PostgreSQL 18.6 em aarch64/Linux musl e RepoDigest `postgres@sha256:123b17998ccaf47e53b502e8c6a1e79afd8f579c6f3eec83c563da026f957395` | Identifica a combinação usada segundo o registro autoral. Não foi consultado registry nem verificado o digest por rede; não se afirma equivalência entre qualquer imagem futura sob a mesma tag e esta execução. |
| Target e ownership | Preflight sem container anterior do projeto e sem listener 35413; inspect resumido identifica `/friday013-db-1`, labels de projeto `friday013`/serviço `db`, bind `127.0.0.1:35413`; SQL registra database/user `friday|friday` | Cadeia coerente para o banco descartável da fixture. URL allowlisted e sem query/fragmento nos fontes; ambos os consumidores usam o guard. A allowlist não prova ownership de outro serviço local futuro. |
| Isolamento e ausência de persistência durável | Compose com tmpfs em `/var/lib/postgresql`, sem volume persistente configurado; registro relata ausência de mounts persistentes e restart desativado | Coerente com fixture efêmera. Não é prova geral sobre outros recursos ou sobre o estado atual da máquina; o revisor não inspecionou Docker. |
| Migration run | Log completo mostra zero migrations carregadas, uma pendente, `START TRANSACTION`, `CREATE TABLE "items"`, PK/checks, INSERT de `CreateItems1762800000000` em `migrations`, `COMMIT`, sucesso e `exit_code=0` | Sustenta aplicação real do SQL versionado e do registro da migration. O SQL corresponde ao fonte. `synchronize` e `migrationsRun` permanecem false no datasource e Nest; schema não é criado por sincronização automática. |
| HTTP e persistência | Log registra teste integrado aprovado, 9 testes/9 pass/0 fail/0 skip, `exit_code=0`; teste importa AppModule/entity de `dist`, cria app real e consulta repository real | O teste faz POST e exige 201, nome aparado/quantity 3, aumento de contagem em uma linha; GET exige 200 e corpo igual. Sustenta persistência/releitura no PostgreSQL selecionado, sem SQLite/mock. O corpo de resposta não é impresso no log: o vínculo é a asserção no fonte mais o teste aprovado. |
| Rejeição e ausência de gravação inválida | Teste exige 400 para propriedade extra, nome curto, quantidade vazia/true/null/-1/1000 e caso combinado de fração/status inválido; ao final exige contagem igual à posterior ao único POST válido | Sustenta esses payloads e ausência de linhas extras no cenário serial. Também exige ID malformado 400 e ID ausente 404. Não prova todos os limites possíveis, todas as mensagens de erro ou concorrência. |
| Metadata e DTO | Suíte integrada registra também o teste da metadata compilada e testes offline aprovados | Preserva a correção de F-01/F-02 na execução relatada. Não se infere cobertura HTTP de cada caso offline isoladamente. |
| Migration revert e SQL de rollback | Log completo mostra a última migration, `START TRANSACTION`, `DROP TABLE "items"`, DELETE do registro correspondente em `migrations`, `COMMIT`, sucesso e `exit_code=0` | Sustenta reversão da tabela criada e remoção do registro da migration. Não é remoção do banco nem do namespace `public`; a tabela administrativa `migrations` permanece vazia. |
| Inspeção pós-revert | Registro de ambiente relata SQL com exit 0 e `items_absent|0` | Coerente com tabela items ausente e zero registros de migrations. O comando SQL exato e sua saída bruta separada não foram preservados nesse arquivo; a evidência principal do rollback é o log explícito de DROP/DELETE/COMMIT, complementado pelo resumo autoral. |
| Cleanup | Registro relata conferência de ownership e `docker compose -p friday013 --file compose.yaml down --volumes --remove-orphans` exit 0; somente container/rede próprios removidos, consulta posterior sem linhas e listener ausente | Sustenta teardown conforme registrado. Imagem mantida em cache é um efeito remanescente declarado. Não foi repetida inspeção de recursos nem verificada uma negativa global sobre toda a máquina. |

Os registros de versão/inspect/ownership, SQL pós-revert e cleanup são **resumos autorais com comandos e resultados**, enquanto os três logs de migration/HTTP preservam saídas completas dos respectivos comandos. Essa diferença limita a força de auditoria independente, mas os artefatos são coerentes entre si e com a implementação no recorte pedido. Não há assinatura, transcript bruto integral ou nova execução que permita comprovar autonomamente todos os eventos passados.

Os checks de quantidade/status existem no SQL criado; rejeições pelo HTTP exercitam a validação do DTO antes da gravação. Não houve no material examinado tentativa de SQL inválido direto para demonstrar cada constraint, teste de concorrência/transação de negócio ou falha no meio da migration. O teste integrado combina status inválido com quantidade fracionária em uma entrada; não isola esse status pelo HTTP. Esses limites não são convertidos em testes realizados.

## Nota opcional

### R04-N01 — P3 — Frase histórica de Compose no fechamento do relatório

Path: `docs/validation/FRIDAY-013-nest-postgres-profile.md:60`. A frase “A configuração Compose passou validação, mas não foi executada” ficou no fechamento, embora o corpo atualizado e os novos registros descrevam `compose up`, uso do serviço e `compose down`. É uma inconsistência editorial localizada: os resultados e limites atuais são claros nas demais seções, no plano e nas evidências.

Encaminhamento opcional ao autor: substituir essa frase por uma indicação da execução local e do teardown registrados, para eliminar ambiguidade na leitura isolada do fechamento. Nenhum check técnico depende dessa edição; não foi feita correção pelo revisor. A linha da tabela sobre `compose config` pode permanecer identificando o efeito daquele comando específico, que por si só não inicia container.

## Claims, preservação e limites finais

O relatório e plano mantêm HIL 3 pendente e restringem o resultado a Node 24.14.0/pnpm 12.4.1, Nest 12.4.2, TypeORM 1.1.2, pg 8.23.1, TypeScript 6.0.3 e PostgreSQL 18.6 no ambiente local macOS arm64 com servidor Linux/aarch64 da imagem. Essa evidência sustenta os cenários registrados, não suporte geral ao perfil, produção, outros drivers/versões/plataformas, Claude, auth, deploy, instalador ou runtime do kit. A autorização posterior para usar o daemon já ativo está registrada no plano; este parecer não concede nova autorização nem aceita a entrega em nome do mantenedor.

Hashes dos quatro registros integrados examinados, SHA-256:

```text
a2c0a12cae147c1419b06e70cc8c2c1358fd1f8f9d7a9929e71abef595a512cb  postgres-environment.txt
d392cab79c9d7b0ec8eb4afb7a6c5a85fa540a3c375ef7b8af9d78eca640a1b7  postgres-migration-run.txt
90ff8a0a5c750ea11e10064cc67bde43c9c9c33c6a96dc160a9a275a072f12ce  postgres-http-integration.txt
0f72517604b2d3c4a3ab7546275059611d896552bf74aae7f83bae915475dfda  postgres-migration-revert.txt
```

Hashes preservados dos pareceres anteriores:

```text
bdd589f2337e4ab71519a75ad9abc67dbc49061a66544b926dad3fb6c0c30ac4  review-R-013-01.md
6ebdec8e23cd4f889b517a84ef992f35f0148d59471fccb7339b22f63f48f04b  review-R-013-02.md
e73cb80884c7cc90761252655d98e3f518c30eaee7817a67d8b690414374fd45  review-R-013-03.md
```

Concluída a revisão de artefatos autorizada, com aprovação técnica restrita e nota opcional. Não foi usado banco/container/rede nem repetida execução viva. O orçamento informado de 2 contextos/4 turnos termina nesta rodada; não foi aberto contexto adicional. Consolidação do estado e decisão HIL 3 ficam com o coordenador e mantenedor, sem alteração dos pareceres históricos ou aceite global por este revisor.
