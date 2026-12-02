# typescript-base

## Selection

Use when the scope introduces or changes executable TypeScript. Reuse the consuming project's runtime, module system, package manager, lockfile, and commands. A new project prefers pnpm; this profile does not authorize global tool installation. Documentation without code does not require application dependencies or tests.

## Execution and checks

- Enable `strict`; model errors, boundaries, and external input. Do not disable checks to accommodate an integration or use a cast to claim external data was validated.
- Pin the actual runtime, compiler, and library combination in the project and lockfile. Compatible engines and peers are prerequisites, not functional evidence. Do not impose a fixture version on another project.
- Separate input and output of transforming schemas; `z.input` and `z.output` can differ. Avoid `any` at form and HTTP boundaries.
- Run type checks and tests for affected behavior, plus a build when relevant. Do not mark a combination `tested` if an essential environment or check is missing.
- Preserve manual and untracked files, settings, and existing lockfiles. Present dependency and command effects at the task's HIL gate.

## Observed combination and limits

The FRIDAY-012 fixture exercised Node 24.14.0, pnpm 12.4.1, and TypeScript 6.0.3 on macOS arm64, with esnext library, strict mode, and declaration checks. Types, build, and 16 tests passed; independent review and final acceptance are separate stages. The originally proposed TypeScript 5.9.3 pin failed because Next required DOM types and is not marked tested. This does not establish support for all TypeScript versions, mobile environments, or platforms. Commands exist only when implemented and checked in the consuming project.

Sources: [TypeScript strict](https://www.typescriptlang.org/tsconfig/strict.html), [pnpm install](https://pnpm.io/cli/install). Original FRIDAY content, MIT; guidance and metadata do not replace evidence.
