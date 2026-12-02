# FRIDAY-027 — Gemini CLI support implementation

> **Status:** COMPLETED — local scope accepted by maintainer; user pilot pending separately
>
> **Stage:** implementation, validation and local acceptance

## Objective

Implement the approved distinct-name Gemini CLI adapter and compatible installer path, preserve Codex/Claude behavior, validate disposable-root discovery and transaction safety, and prepare independent review and final acceptance.

## Sources of truth

Read `AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, the current installer and adapter sources, and official Gemini CLI documentation. The uncommitted assessment in the main tree is reference only; this workspace owns all FRIDAY-027 edits.

## Dependencies and authorization

The maintainer authorized investigation and later answered “pode executar a alteração e respectivas validaçoes” after the concrete `complete`/distinct-name proposal and compatibility discussion. This approves local implementation and temporary-root validation under HIL-027-LEVEL-001/PRODUCT-001/EXEC-001. Existing FRIDAY-003/017/018/020 decisions remain valid for unchanged scope. Real-client installation, push and publication have no inferred authorization. A later HIL 3 response explicitly authorized this task’s commit. FRIDAY-025 independent review and HIL 3 remain separate.

## Identified state

The baseline kit has 19 Codex skills in `.agents/skills/` and 19 Claude Code skills in `.claude/skills/`; installer state starts at version 1. Official Gemini CLI documentation and a disposable real CLI run confirm `.agents/skills/` wins a same-name collision with `.gemini/skills/`. The selected design assigns distinct `friday-gemini-*` names. Model activation and HIL behavior remain unobserved.

## Scope and exclusions

Deliver research, the approved Gemini adapter, installer compatibility changes, temporary-root validation and a HIL 3 package. Do not edit the main tree, install into a real client/project/home, change client settings, commit, push or publish. Authenticated model behavior remains a separate evidence boundary if no isolated authentication method is available.

## Decisions allowed autonomously

Resolve local mapping, content, tests and documentation inside the approved option. Any further material identity, coexistence, state/JSON or client boundary change returns to HIL.

## ADRs and impacts

The approved architecture affects skill names, discovery precedence, installer paths, ownership/removal semantics, schema/JSON compatibility and documentation. v1 state remains for Codex/Claude-only operations; the first Gemini mutation migrates the temporary target state to v2 through the existing journal and rollback path.

## Plan

1. Verify official Gemini discovery, activation, question and headless contracts; inspect current adapter and installer implementation.
2. Compare three coexistence approaches and map precise installer/state/JSON changes and migration hazards.
3. Define and, where permitted, execute bounded evidence checks, including discovery of the current Codex adapter; record observed results separately from documentation and inference.
4. Implement the 19 Gemini adapter entries and installer mapping, preserving both earlier adapter trees.
5. Verify state compatibility, rollback, manual-file refusal, compiled package, menu and Gemini CLI discovery in temporary roots; document limits.
6. Record author review and the maintainer’s bounded HIL 3 acceptance. Keep independent review and authenticated user validation as explicit later follow-ups.

## Expected files and modules

This active plan, `docs/specs/FRIDAY-027-gemini-support.md`, `docs/validation/FRIDAY-027-gemini-support.md`, paired EN/PT-BR usage documents, `skills/adapters/gemini-cli/`, installer source/catalog/tests, and `docs/plans/EXECUTION-STATE.md`. Codex/Claude adapter files remain unchanged.

## Validation strategy

Run installer typecheck, build, Node tests and PTY scenarios; check all Gemini adapter metadata, local links and notices; run compiled installer and Gemini CLI discovery in disposable project/home; review whitespace and changed-file scope. A Gemini model interaction requires isolated authentication evidence and cannot be inferred from skill listing.

## Known risks

Duplicate skill names can shadow Gemini-specific content; existing Codex installations can be affected by any shared path or naming scheme. Gemini authentication, consent UI and CLI version may prevent a real behavioral test. Preserve those gaps explicitly.

## Acceptance criteria

- [x] Evidence and limitations distinguish official documentation, code inspection and observed behavior.
- [x] Concrete options cover Codex coexistence and installer compatibility, with migration and rollback.
- [x] Distinct Gemini adapter and installer changes are locally implemented and tested in disposable roots.
- [x] Real-client test design and applicable human decisions are reviewable.
- [x] Author review and execution state updated.
- [x] HIL 3 accepted the local scope with independent review explicitly pending as a follow-up.
- [x] Move this locally accepted plan to `completed/` and update execution state.

## Execution result

Local implementation is complete within the approved option. The validation report records exact checks, observed client discovery and limits. The maintainer accepted HIL-027-ACCEPT-001 for this local scope and authorized content commit `31f0d3ab3860b46e330392c825bc3d240cc2e740`, with independent review and authenticated user behavior still unverified. The user pilot has its own handoff. A later explicit request authorized branch push and a fast-forward of remote main; the details are in execution state. No real-client installation or release occurred. The main-tree assessment remained read-only.
