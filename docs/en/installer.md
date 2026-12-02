# FRIDAY installer

[Português (Brasil)](../../installer/README.md) · [Language index](README.md)

The FRIDAY-017 local CLI and menu were accepted **only for their documented macOS arm64 and temporary-directory scopes**. The [FRIDAY-018 local matrix](../validation/FRIDAY-018-installer-platform-matrix.md) added macOS and Linux Docker evidence, with emulated Linux amd64; its [independent review 02](../validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-02.md) returned `approved_with_notes`, and [HIL 3](../validation/FRIDAY-018-acceptance.md) accepted only the observed local scope. There is no published package, release, CI, accepted real-client installation, or Windows/native Linux x64 proof. See the [CLI acceptance](../validation/FRIDAY-017-acceptance.md), [CLI report](../validation/FRIDAY-017-installer-cli.md), [menu acceptance](../validation/FRIDAY-017-menu-acceptance.md), and [independent partial-copy follow-up](../validation/evidence/FRIDAY-017-installer-cli/review-independent-03.md). FRIDAY-020 language changes received [final acceptance](../validation/FRIDAY-020-acceptance.md) within their recorded scope.

For Linux or Windows source testing and feedback, use the [community guide](../validation/FRIDAY-019-community-testing.md) in a temporary directory. Current Linux evidence comes from containers and does not constitute platform-support acceptance; record successes or failures with the environment and version.

## What exists

`installer/` is a private strict TypeScript/Node.js package. `catalog.yaml` declares 19 skill IDs and five bundles; build checks the [content catalog](../../skills/core/catalog.md), copies complete adapters to `dist/payload/`, and writes hashes and notices to `dist/catalog.json`. The CLI does not download content at runtime. `list`, `install`, `update`, `remove`, and `doctor` use the compiled local catalog. `--dry-run`, `list`, and `doctor` do not write to the target scope.

In a TTY, running the compiled CLI without a subcommand opens a numbered menu: language → action → project or home → Codex and/or Claude Code → bundle or search for individual skills when installing, or managed skills when updating/removing → preview → confirmation. `q` quits and the confirmation default is no. Skill entries show descriptions, requirements, conditional uses, and per-client destination status. `list` and `doctor` display results after selection without write confirmation. Without a TTY, a call without arguments returns guidance to use subcommands and flags. The commands and `--json` remain available for automation. The [menu report](../validation/FRIDAY-017-interactive-menu.md) and [pseudo-terminal transcripts](../validation/evidence/FRIDAY-017-installer-menu/README.md) record that earlier scope. Its independent follow-up approved the logic with notes before the later visual refinements, which the author reviewed. The [menu HIL 3](../validation/FRIDAY-017-menu-acceptance.md) accepted only the tested local version; the CLI HIL 3 cited above covers an earlier version.

During the [FRIDAY-020 migration accepted within its documented scope](../validation/FRIDAY-020-acceptance.md), the menu gained an initial English / Português (Brasil) choice. The five commands and menu access accept `--lang en|pt-BR`. It overrides `FRIDAY_LANG`, then `LC_ALL`, `LC_MESSAGES`, and `LANG`; unsupported or absent values fall back to English. No preference is stored. Human output follows the selected language; `--json` keeps structural fields and canonical English prose independent of locale. Text descriptions and reasons are presentation values, not automation keys. FRIDAY-020 local checks are in the [completed plan](../plans/completed/FRIDAY-020-language-migration.md); the FRIDAY-017 transcripts and acceptances remain historical.

Project destinations are `.agents/skills/` and `.claude/skills/`; user scope uses corresponding home paths. Managed state is under `.friday/installer/` in the chosen scope. Mutation needs agent, scope, and confirmation (`--yes` in automation). Install and remove also need a selection; update without IDs selects managed skills in scope, and remove accepts exact IDs only. Manual, modified, or extra files, invalid state, destination symlinks, and pending lock/journal block writes. `--recover --yes` on a mutating command reconciles an interrupted transaction after checking lock, state, and files; it is not a force operation.

## Local development checks

The recorded local environment used Node 24.14.0 and pnpm 12.4.1. The lockfile is `installer/pnpm-lock.yaml`. From `installer/`, with an already populated cache, the verified commands were:

```text
pnpm install --offline --frozen-lockfile --ignore-scripts
pnpm run typecheck
pnpm run build
pnpm run test
python3 test/wizard-pty.py --record ../docs/validation/evidence/FRIDAY-017-installer-menu
```

Without cache, dependency installation may contact the configured npm registry; lifecycle scripts must remain disabled. Build generates Git-ignored `dist/`. Tests use temporary roots and do not install skills in real Codex or Claude Code locations. The compiled-package smoke copied only `dist/` and three runtime dependencies into a temporary directory, without TypeScript or pnpm at the destination. Node 26 was an unexecuted candidate in historical FRIDAY-017; [FRIDAY-018 round 02](../validation/evidence/FRIDAY-018-installer-platform-matrix/round-02/README.md) ran Node 26.13.1 on macOS arm64 and Linux Docker. Doctor checks local Node version, binaries on PATH, selected Android prerequisites, and Docker binary presence without contacting the daemon. Finding a binary does not prove version, authentication, or client skill discovery.

The CLI does not install machine tools, application libraries, extensions, hooks, or services and does not edit `AGENTS.md`, `CLAUDE.md`, client settings, PATH, or `.gitignore`. The [approved installer design](research/INSTALLER-SPECIFICATION.md) describes the multi-platform goal and ownership/recovery contract. The [HIL 2 proposal](../specs/FRIDAY-017-installer-cli.md) limited local execution, later accepted in the [CLI HIL 3](../validation/FRIDAY-017-acceptance.md). Using the CLI in a real project or home requires appropriate authorization and target-environment validation; the local acceptance does not cover that use. See the [completed language migration](../plans/completed/FRIDAY-020-language-migration.md) for its limits.
