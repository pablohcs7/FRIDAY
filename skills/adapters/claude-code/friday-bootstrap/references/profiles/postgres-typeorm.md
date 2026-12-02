# postgres-typeorm

## Selection and boundaries

Use only when the contract requires relational PostgreSQL data and the consuming project adopts TypeORM. Inspect schema, ownership, constraints, transactions, pool, per-environment configuration, backups, tests, and migration tooling. Preserve an existing different database or ORM without an explicit migration decision.

## Execution

- Treat reviewed, versioned migrations as schema authority. Keep `synchronize: false` except in explicitly disposable prototypes; never run destructive automatic synchronization against real data.
- Configure `DataSource` and connect only during intentional bootstrap. Import, build, and typecheck must not open connections or execute SQL.
- Bound transactions by unit of work and use the transactional manager or runner. Model constraints in the database; DTO validation does not replace uniqueness, referential integrity, or concurrency handling.
- Use the consuming project's existing secret and endpoint mechanism, never committed defaults. Limit privileges and never use production credentials in tests.
- Validate the destination actually interpreted by the driver for a connection URL. Parsers and query parameters may override host, port, credentials, or options such as `search_path`; do not forward an arbitrary URL after validating only its base fields.
- Run migrations only against an authorized database and environment. Identify target, applied migration, rollback, and compatibility; do not remove objects or volumes outside the test's ownership.

## Verification and scope

For relational proof, use real PostgreSQL or an authorized equivalent service and identify version, isolation, and extensions. Exercise constraints, relevant operations, migration run/revert, and concurrency or transactions when in contract. SQLite, mocks, and build do not prove PostgreSQL SQL, locks, types, or migrations.

FRIDAY-013 tested TypeORM 1.1.2, `pg` 8.23.1, and PostgreSQL 18.6 in a disposable fixture on macOS arm64 with a Linux/aarch64 server. `synchronize` and automatic migrations were disabled; explicit migration run/revert and HTTP/persistence passed within recorded scope. Consult the report and acceptance. This does not validate other drivers or versions, consuming projects, or production.

Sources: [TypeORM PostgreSQL](https://typeorm.io/docs/drivers/postgres/), [TypeORM migrations](https://typeorm.io/docs/migrations/), [Nest database](https://docs.nestjs.com/techniques/database), [PostgreSQL versioning policy](https://www.postgresql.org/support/versioning/). Original FRIDAY content, MIT.
