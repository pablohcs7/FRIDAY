# postgres-typeorm

## Seleção e fronteiras

Use somente se o contrato exigir dados relacionais PostgreSQL e o consumidor adotar TypeORM. Inspecione schema, ownership, constraints, transações, pool, configuração por ambiente, backups, testes e ferramentas de migrations. Se já houver outro banco/ORM, preserve-o sem decisão de migração explícita.

## Execução

- Use migrations revisadas/versionadas como autoridade de schema. Mantenha `synchronize: false` fora de protótipos explicitamente descartáveis; nunca aplique sincronização automática destrutiva em dados reais.
- Configure `DataSource` e conexão somente no bootstrap intencional. Import/build/typecheck não devem abrir conexão nem executar SQL.
- Delimite transações por unidade de trabalho e use o manager/runner transacional. Modele constraints no banco; validação de DTO não substitui unicidade, integridade referencial ou concorrência.
- Segredos e endpoints vêm do mecanismo existente do consumidor, nunca de defaults commitados. Reduza privilégios e não use credenciais de produção em teste.
- Ao receber uma URL de conexão, valide o destino efetivamente interpretado pelo driver. Parser e query parameters podem substituir host, porta, credenciais ou opções como `search_path`; não encaminhe uma URL arbitrária após validar apenas seus campos-base.
- Rode migrations apenas no banco/ambiente autorizado. Identifique target, migration aplicada, rollback e compatibilidade; não remova objetos ou volumes que não pertençam ao teste.

## Verificação e alcance

Para a prova relacional, use PostgreSQL real ou serviço equivalente autorizado e identifique versão, isolamento e extensões. Exercite constraints, operações relevantes, migration run/revert e concorrência/transação quando fizerem parte do contrato. SQLite, mocks e build não provam SQL, locks, tipos ou migrations PostgreSQL.

FRIDAY-013 testou TypeORM 1.1.2, `pg` 8.23.1 e PostgreSQL 18.6 em fixture descartável no host macOS arm64, com servidor Linux/aarch64. `synchronize` e migrations automáticas ficam desativados; migration run/revert explícitas e HTTP/persistência passaram no escopo registrado. Consulte o relatório e aceite. Isso não valida outros drivers/versões, projetos consumidores ou produção.

Fontes: [TypeORM PostgreSQL](https://typeorm.io/docs/drivers/postgres/), [TypeORM migrations](https://typeorm.io/docs/migrations/), [Nest database](https://docs.nestjs.com/techniques/database), [PostgreSQL versioning policy](https://www.postgresql.org/support/versioning/). Autoria própria FRIDAY, MIT.
