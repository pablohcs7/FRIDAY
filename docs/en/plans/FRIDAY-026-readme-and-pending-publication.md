# FRIDAY-026 — README and pending-work publication

[Português (Brasil)](../../plans/completed/FRIDAY-026-readme-and-pending-publication.md)

> **Status:** DONE — non-force commit and push verified
>
> **Stage:** worktree review and publication

## Goal

Remove the Avengers Campus variant reference from both READMEs and publish the pending FRIDAY repository changes with a commit and push to `origin/main`, preserving explicit validation status and limits.

## Sources of truth

`AGENTS.md`, `README.md`, `README.pt-BR.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, plans and evidence in the worktree, the actual Git index, and the remote destination.

## Dependencies and authorization

On 2026-12-02, the maintainer asked to remove the README reference and commit/push everything pending so far. This authorizes editing both READMEs and publishing the pending FRIDAY changes through a non-force commit/push to the existing remote. It does not accept FRIDAY-025 HIL 3, authorize a release or npm package, or publish the sibling Inventory repository.

## Observed state

`main` points to `337914b`, with `origin` at `git@github.com:pablohcs7/FRIDAY.git`. The worktree contains hundreds of accumulated modified and untracked files, including FRIDAY-020, FRIDAY-018/021–025, paired docs, adapters, and installer code. FRIDAY-025 still awaits independent review and HIL 3. Audit all candidate files before publication.

## Scope and limits

Edit the two README languages, reconcile current docs, audit modified/untracked files and the full index, validate the package, commit, and push without force to `origin/main`. Do not change Inventory data, install to a client, change settings, release/publish npm or CI, claim unrun Windows/Linux/Claude Code validation, or close FRIDAY-025 without its gates.

## Local decisions

Choose a commit message, fix local editorial issues, and exclude generated files or secrets if found. Bring material changes outside the request to HIL with a concrete proposal.

## Impact

The name edit is documentary. The push exposes current code and documents on GitHub. Preserve history, provenance, licenses, and evidence; do not rewrite commits or force push.

## Steps

1. Inspect status, remote, and README references; edit both languages.
2. Audit modified/untracked files, types, sizes, secrets, notices, diffs, and remote divergence.
3. Run applicable checks, review the full index, and record limits.
4. Move the Portuguese plan to `completed/`, update execution state and handoffs, commit, verify locally, push without force, and verify the remote SHA.

## Validation

Search both READMEs; check diff whitespace and relevant links; run installer typecheck/build/tests; inspect the index and diff; verify the remote SHA after push. Earlier checks retain each task's documented limits.

## Risks

The large worktree may include local or not-yet-accepted content. Audit before publishing. FRIDAY-025 may be published as work in progress without claiming independent review or final acceptance. Reconcile any remote divergence without overwriting others' work.

## Acceptance

- [x] Reference removed from both READMEs; links valid.
- [x] Candidate files audited; no unintended secret or generated artifact.
- [x] Applicable checks and limits recorded.
- [x] Commit on the correct branch, non-force push, remote SHA confirmed.
- [x] Plan completed and execution state updated with FRIDAY-025 still pending.

## Execution result

Both READMEs were edited and no longer contain the requested reference. The [local report](../../validation/FRIDAY-026-readme-and-publication.md) records the index audit, zero credential candidates, 1,967 local Markdown links with no missing destination, 27 valid JSON files, parity for 38 entries/38 HIL references/114 notices, typecheck/build, 27/27 Node tests, and 13/13 PTY cases in each color mode. Main content commit `4928a009227d389c95ebf18807485f3868fef647` was pushed without force to `origin/main` and matched the remote SHA. This documentary closure goes in a later commit. FRIDAY-025 still awaits independent review and HIL 3; there was no release, npm publish, or Inventory publication.
