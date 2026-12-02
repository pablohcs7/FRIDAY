# mongodb-mongoose

## Selection and boundaries

Use only when the contract chooses MongoDB documents with Mongoose. Inspect the existing schema, indexes, idempotency, queries, concurrency, retention, schema evolution, backup/restore, topology, and credentials. Do not replace PostgreSQL/TypeORM or another store without an explicit decision. The FRIDAY fixture demonstrates only the combination and cases listed in its report; it is not a production template.

## Execution

- Define schema and validation for the document shape; keep DTOs for HTTP-boundary validation. Do not confuse Mongoose validation with database constraints.
- Model needed indexes in the schema and verify that they exist on the server. A unique index enforces uniqueness, including under concurrency; handle duplicate-key errors with a safe public response.
- Configure `autoIndex` and `autoCreate` deliberately. In a controlled environment, apply indexes through an explicit reviewed procedure; do not use `syncIndexes()` as a shortcut if it might remove out-of-scope indexes.
- Validate the URI as actually interpreted by the driver against the allowed destination, including hostname, port, database, authentication, parameters, and fragment. Do not connect to arbitrary destinations after checking only base fields.
- Open the connection during deliberate bootstrap. Imports, typecheck, and build must not connect or change data. Close connections on shutdown and test failure behavior.
- Use a least-privilege user per database or collection. Secrets belong in the consuming project's mechanism; fixed credentials are acceptable only in an isolated disposable fixture without real data.
- MongoDB has no default relational migrations. Plan schema evolution, backfill, and reader/writer compatibility explicitly; changing a Mongoose schema does not migrate existing documents.
- Multi-document transactions require a compatible topology such as a replica set. Do not add that infrastructure without a demonstrated need.

## Verification and scope

Use real MongoDB for integration. Check creation and reading, validation, invalid documents without persistence, server-listed indexes and duplicates, malformed IDs, connection destination, failure and shutdown, and teardown where applicable. Mocks, memory, and builds do not prove server indexes, persistence, or semantics.

FRIDAY-014 exercised `@nestjs/mongoose` 12.0.1, Mongoose 9.12.1, transitive driver 7.8, MongoDB 8.0.34, NestJS 12.4.2, Node 24.14.0, TypeScript 6.0.3, and pnpm 12.4.1 in a local fixture on macOS arm64 with a Docker Linux arm64 server. HIL-014-ACCEPT-001 accepted that scope after an approved independent follow-up. Consult its report and acceptance for commands, logs, digest, cases, and limits. The result does not generalize to other versions, systems, topologies, production, or consuming projects.

Sources: [NestJS MongoDB](https://docs.nestjs.com/data/mongodb), [Nest Mongoose adapter](https://github.com/nestjs/mongoose), [Mongoose](https://mongoosejs.com/docs/), [indexes](https://mongoosejs.com/docs/guide.html#indexes), [transactions](https://mongoosejs.com/docs/transactions.html), [driver compatibility](https://www.mongodb.com/docs/drivers/compatibility/), [MongoDB 8.0](https://www.mongodb.com/docs/v8.0/). MongoDB Community Server uses SSPL; see [licensing](https://www.mongodb.com/legal/licensing/community-edition). Original FRIDAY content under MIT; no upstream code incorporated.
