# Handoff — FRIDAY

[Português (Brasil)](../../plans/HANDOFF.md)

> **Current state:** 2026-12-02. FRIDAY-026 prepares the authorized commit/push of pending work after removing the Avengers Campus reference from both READMEs. FRIDAY-025 passed a bounded Codex/Orca retest and awaits independent review and HIL 3. The Inventory pilot has not demonstrated end-to-end MVP development in a real client.

## Resume

1. Open this repository root and inspect `git status`, including untracked files. Do not assume the earlier conversation describes the worktree.
2. Read [AGENTS](../../../AGENTS.md), [README](../../../README.md), [SOURCES](../../research/SOURCES.md), [execution state](../../plans/EXECUTION-STATE.md), [completed FRIDAY-020 plan](../../plans/completed/FRIDAY-020-language-migration.md), [approved language contract](../../specs/FRIDAY-020-language-contract.md), [final acceptance](../../validation/FRIDAY-020-acceptance.md), [policy](../../research/LANGUAGE-POLICY.md), and [local report](../../validation/FRIDAY-020-language-migration.md).
3. Read independent reviews [01](../../validation/evidence/FRIDAY-020-language-migration/review-independent-01.md), [02](../../validation/evidence/FRIDAY-020-language-migration/review-independent-02.md), [03](../../validation/evidence/FRIDAY-020-language-migration/review-independent-03.md), [04](../../validation/evidence/FRIDAY-020-language-migration/review-independent-04.md), and [05](../../validation/evidence/FRIDAY-020-language-migration/review-independent-05.md). Review 05 is favorable with an evidence-limit note; earlier reviews remain historical records of the targets they examined.
4. Use the [task template](TASK-TEMPLATE.md) for new tasks. The [dated checkpoint](../../plans/CHECKPOINT-2026-11-23.md) preserves the earlier long handoff, with its chronology and claims from that time; [completed plans](../../plans/completed/) and [validation records](../../validation/) preserve historical decisions and evidence.

## Next authorized action

Submit [FRIDAY-025](../../plans/active/FRIDAY-025-structured-user-questions.md) for the [prepared independent review](../../validation/evidence/FRIDAY-025-structured-user-questions/review-request.md). The [pilot retest](../../validation/evidence/FRIDAY-025-structured-user-questions/inventory-orca-diagnosis.md) observed generation 6 guidance in Codex/Orca: the agent kept its turn open with `clock.sleep`, received three answers through the box, and opened HIL 1 without inferring approval. HIL 1 is a pending Inventory decision; independent review and FRIDAY-025 HIL 3 are separate. Claude Code and other surfaces were not validated. No configuration, commit, push or publication changed.

The consumer pilot is in `../inventory/`. Its [handoff](../../../../inventory/docs/HANDOFF.md) and [discovery plan](../../../../inventory/docs/plans/active/INVENTORY-001-discovery.md) record the idea and open decisions. That local repository has no app, remote, or commit; installer state records 19 managed Codex skills at generation 6, and a previous session used `friday-flow`. The latest correction's behavior has not been observed in the Inventory agent. Resume discovery there before choosing the product slice, stack, and integration; other installations or configuration changes require specific authorization.

The [FRIDAY-021 macOS flow](../../validation/FRIDAY-021-macos-installer-flow.md) passed against a compiled package: 27/27 Node tests, 21/21 CLI checks, and 13/13 menu scenarios both with and without `NO_COLOR`. It does not validate skill discovery by Codex or Claude Code or an MVP built with FRIDAY. That pilot needs its own task and evidence.

Prepare a separate task and concrete proposal for the next chosen gap: Windows x64, native Linux x64, further real-client discovery, or packaging/distribution. [HIL-018-ACCEPT-001](../../validation/FRIDAY-018-acceptance.md), [review 02](../../validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-02.md), and the [completed plan](../../plans/completed/FRIDAY-018-installer-platform-matrix.md) define that platform matrix; the Codex installation in Inventory has separate evidence. [Review 01](../../validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-01.md) remains historically `rejected`. Windows and native Linux x64 are `not run`; the executed Linux amd64 environment was emulated. Commit, push, publication, and release are not authorized.

## Observed scope

The repository has 19 core contracts, 19 skill trees per client, and a local CLI/menu in `installer/`. The FRIDAY-017 CLI and menu were accepted only in their recorded macOS temporary-root scopes. Application fixtures and their acceptances have separate limits. The kit has no application runtime or executable checkpoint helper. Reuse the consuming project's conventions and preserve HIL decisions valid for the same content/scope. Current status for each workstream is in [EXECUTION-STATE](../../plans/EXECUTION-STATE.md); the dated checkpoint does not replace it.
