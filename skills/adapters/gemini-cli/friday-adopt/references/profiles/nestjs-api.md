# nestjs-api

## Selection and boundaries

Use when the product has a NestJS API. Before choosing versions, inspect the consuming project's Nest version, HTTP adapter, Node, TypeScript, modules, DTOs, authentication, authorization, error contract, configuration, and tests. Do not replace its architecture, framework, or adapter because of a FRIDAY fixture. Data and persistence have separate profiles.

## Execution

- Keep HTTP controllers thin; put business rules in providers and services; organize modules around existing domain boundaries.
- For class DTOs, `ValidationPipe` is the documented option with `class-validator` and `class-transformer`. Configure `transform`, `whitelist`, and `forbidNonWhitelisted` according to the contract; TypeScript types alone do not validate runtime payloads. Import DTO classes as values, without `import type` when reflection is needed.
- Validate environment variables at startup boundaries and do not log secrets. Do not connect to a database or run migrations as a side effect of import or build.
- Preserve established error formats, status codes, and authorization. Do not share UI/backend DTOs without a contract decision.

## Verification and scope

Test relevant valid, invalid, unknown, and unauthorized HTTP cases; check status and body without stack traces or sensitive data. Include dependency failure and shutdown when applicable. Isolated unit tests do not prove HTTP transport or real persistence.

FRIDAY-013 tested typecheck/build, DTO/ValidationPipe, and integrated HTTP transport in a NestJS 12.4.2, TypeScript 6.0.3, Express, and Node 24.14.0 fixture on macOS arm64; persistence was exercised against PostgreSQL 18.6 locally. Consult its report and acceptance for the observed scope. This does not prove all versions or adapters, authentication, production, or other operating systems.

FRIDAY-014 also exercised NestJS 12.4.2 with `@nestjs/mongoose` 12.0.1, Mongoose 9.12.1, TypeScript 6.0.3, and Node 24.14.0 through HTTP and persistence against local MongoDB 8.0.34 on a Linux arm64 server. Scope is limited to the fixture and documented FRIDAY-014 cases, not production or general support.

Sources: [Nest validation](https://docs.nestjs.com/techniques/validation), [Nest controllers](https://docs.nestjs.com/controllers), [Nest providers](https://docs.nestjs.com/providers), [Nest migration guide](https://docs.nestjs.com/migration-guide). Original FRIDAY content, MIT.
