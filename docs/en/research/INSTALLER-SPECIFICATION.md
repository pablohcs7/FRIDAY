<a id="especificacao-do-instalador-multiplataforma"></a>

> **English translation of the [Portuguese original](../../research/INSTALLER-SPECIFICATION.md).** Dates, approvals, source revisions, and validation limits describe the original record; this translation is not new evidence.

# Multiplatform installer specification

> **FRIDAY-003 · Revision 1 · APPROVED.** There is no CLI, package, binary or installation command available. Examples of names/flags below are interface design, not executable usage instructions.

Design approved in 07/11/2026 by the HIL-003-05/06 decisions, in [kit specification](KIT-SPECIFICATION.md). Proposal terms describe the future approved design; implementation and verification remain pending.

<a id="objetivo-e-recorte"></a>
## Objective and scope

Manage FRIDAY skills for Codex/Claude Code in project/user scopes and diagnose prerequisites. Strict Node.js/TypeScript and standard copy are already approved direction. The proposed v1 has no runtime remote download, `skills` backend, symlinks, adoption of manual files, or client configuration changes. The local package will contain compiled/validated catalog and payloads; distribution via npm/GitHub has not yet been decided or authorized.

Do not install tools, application libraries, browser, Docker, JDK/Android SDK or MCP; do not modify PATH, login, templates, permissions, hooks, `AGENTS.md`, `CLAUDE.md`, `.codex/config.toml` or Claude settings. Listing an absent tool does not authorize installing it. Do not implicitly perform telemetry, login or external call.

Architecture reference: [Colibri study](UPSTREAM-STUDY.md), [Dependencies](DEPENDENCIES.md) and [HIL-003-05/06 decisions](KIT-SPECIFICATION.md). Reuse catalog, plan and ownership ideas; implement own contract, preserving attribution when deriving code.

<a id="catalogo-bundles-e-requisitos"></a>
## Catalog, bundles and requirements

Propose a distributed catalog with a versioned schema, YAML for authorship and strict validation before packaging. Content: `catalogVersion`, `kitVersion`, `skills`, `bundles`, `profiles`, `agentAdapters` and `requirements`. Each skill declares unique ID/name, description, files per client, SHA-256 per file, origin/revision/license/notices, `requires`, `requiresWhen` and required/conditional capabilities. Bundles reference existing IDs; cycles, invalid paths, incorrect hashes and missing notices reject the catalog.

The package contains only regular allowed files; destinations are derived from agent/scope and validated ID, never an arbitrary destination string from the catalog. Reject absolute paths, `..`, drive/UNC prefixes in the payload, symlinks, hardlinks, devices, Windows reserved names, components with colon/trailing dot/space, case-insensitive duplicates and normalized Unicode collisions. Limit count/size and reject content outside the resolved root. Unknown schema or modified catalog without valid hashes blocks writing.

No arbitrary `--catalog`, URLs, post-installation archives or scripts in the proposed v1. Updating the kit requires obtaining another distribution through an authorized external process; `update` reconciles the selected local catalog, does not consult `latest`. Local hash integrity detects divergence; it does not prove the authenticity of a distribution, which should be handled in the publishing stage.

Requirements are given: capability, need, platform, version/range, allowed probe, effect, fallback and documentation. Absence of entry means unknown. Do not copy the status of a prerequisite from one system to another nor treat a declaration as detection.

<a id="escopos-e-destinos"></a>
## Scopes and destinations

|Agent|Project|User|
| ----------- | ------------------------------- | ------------------------------- |
|Codex|`<root>/.agents/skills/<name>/`|`<home>/.agents/skills/<name>/`|
|Claude Code|`<root>/.claude/skills/<name>/`|`<home>/.claude/skills/<name>/`|

These destinations have document support in [OpenAI Docs](https://learn.chatgpt.com/docs/build-skills) and [Claude Code Docs](https://code.claude.com/docs/en/skills), consulted in 07/11/2026. They do not imply support for all versions/cloud modes. A different directory configuration must be detected and reported as unsupported destination in this first interface, without writing elsewhere or overwriting the configuration. The implementation should define the client version range after proving real discovery; there is no minimum tested yet.

`--cwd` resolves the target root explicitly, without silently climbing up to the parent. Displays resolved path and eventual relationship with Git/monorepo in the preview; Git is not required. Outside the repository, operate in the explicit directory with registered limitation. Root and home are local paths resolved by the system, without assuming specific system prefixes. On Windows, use native path and argument APIs, supporting PowerShell/cmd without requiring pwsh/fzf.

Project and user can coexist. Detect name duplication and warn about host discovery/precedence; do not remove copy of the other scope nor treat it as managed. The inventory is independent by scope and agent. Installing for both clients produces two self-contained payloads; removing one does not erase the other.

<a id="interfaces-propostas"></a>
## Proposed interfaces

Binary/package name is left for implementation/publication; the five actions and flags below specify behavior. CLI without arguments can only open wizard in TTY. The absence of a saved preference does not imply consent to a future mutation.

|Action|Selection and reading|Result and limits|
| --------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|`list`|Catalog, bundles, agents/scopes and local inventory|Distinguishes available/managed/modified/manual/missing/unknown; shows versions/hashes and duplicates. Read-only; does not adopt content.|
|`install`|Skills or bundles, agent(s), scope and packaged catalog|Expands dependencies, builds a preview and applies copy only to free/compatible destinations. Idempotent: same content and state produces `unchanged`.|
|`update`|Selected managed items; without selection, all from that scope/agents, displayed in the preview|Updates to the local catalog payload; does not silently increase selection for new bundles. Inclusion of new dependency enters the preview; downgrade is explicit and highlighted, without applying by inference.|
|`remove`|Exact managed IDs and agent(s)/scope|Removes only files that have been proven to be managed and intact; installed dependencies prevent removal without consistent selection. Preserves manuals/modified files and directories with extras; never deletes shared parent folder.|
|`doctor`|Kit/state, agent and requirements of the selected skills/profiles|Tool report, unproven discovery, conflicts, journal and manual correction instructions. No installation/repair or login opening required.|

Common proposed flags: `--agent codex|claude-code` repeatable; `--scope project|user`; `--cwd`; selection by `--skill`/`--bundle`; `--dry-run`; `--json`. `--yes` accepts a preview without prompt only within the guards, never suppresses conflict. Lack of essential flags in automation produces an actionable error; do not choose user/global by default. Wizard can recommend a project, but requires explicit choice before writing. Ambiguous combinations are an error; read flags cannot accidentally activate mutation.

`--dry-run` does not write lock, journal, directories, preferences or caches; reads and produces plan. Real mutation recalculates/checks the preview under lock immediately before applying. In TTY, show selection, closure, scope, destinations, previous and new version/hash, inclusion/removal, requirements, conflicts and limitations, before confirmation. In automated use, arguments + `--yes` authorize only this revalidated plan; changes in files since the preview require a new plan and safe failure.

`--json` guarantees stdout with an object, no ANSI/spinner/prompt; human diagnosis can go to stderr without sensitive data. Proposal for envelope v1: `schemaVersion`, `command`, `scope`, `agents`, `catalogVersion`, `status`, `plan`, `changes`, `diagnostics`, `recovery`. Actions are `create`, `replace`, `remove`, `unchanged`, `conflict`, with local paths displayed only in the local context. Proposed codes: 0 success/no conflict preview; 1 operational failure; 2 invalid arguments/schema; 3 conflict; 4 missing/incompatible mandatory prerequisite in the diagnosis; 5 recovery required; 130 cancellation/SIGINT. Tests should set the contract, including valid JSON in error.

<a id="propriedade-e-arquivos-manuais"></a>
## Ownership and manual files

Propose local project state in `.friday/installer/state.json` and user state in `<home>/.friday/installer/state.json`. Locks/journal/staging/backups live in the same state domain, with payload staging along with the destination for renaming in the same filesystem. Local metadata are not product contracts and should be ignored in the consumer; do not automatically edit `.gitignore`. The adoption documentation explains how to ignore it, if the maintainer wishes.

Proposed state v1: `schemaVersion`, `generation`, `kitVersion`, `catalogDigest`, `scope`, `installationId`, `managedSkills`; by item: `skillId`, `agent`, `adapterVersion`, `sourceRevision`, `payloadDigest`, `installedFiles` with paths/hashes, `installedAt` and `updatedAt`. The root is resolved on each execution; do not run absolute target saved in imported state. Preferences do not include credentials, template or permissions.

A state entry alone does not authorize deletion: compare list of files, hashes and actual destination. Identical directory without ownership is `manual`, without automatic adoption. Invalid state is preserved and prevents mutation; `doctor` explains recovery without inventing owner. Do not implement `--force` in v1.

|Situation|Proposed behavior|
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|Free destination|Create after preview/authorization and prepared journal|
|Managed, current hash is the same as installed|Update/remove as planned; repeated operation without change is no-op|
|Manual, same name, same content|Ownership conflict; show alternative of keeping/renaming manually, without taking possession|
|Managed but edited|Conflict; preserve content and show conflicting files. User can save outside and reconcile manually before new execution|
|Extra file in a managed folder|Preserve; do not remove the entire directory; block replacement/removal that would erase the extra|
|Managed file missing|Report drift; `install` can plan to recreate only missing ones if all the others match; `remove` can clear the log after checking for no unexpected remnants|
|Parent/destination symlink or junction|Reject mutation and show the real path, without going outside the displayed root|
|State/catalog with unknown schema|Only diagnosis; do not reinterpret or recreate the file on top|

Do not promise absolute protection against another malicious process altering paths during copying. The contract requires revalidating parents/types/hashes under lock, using exclusive operations and avoiding following links; concurrent changes detected fail preserving evidence. Untrusted repositories/machines and remote file systems do not enter initial support without their own tests.

<a id="transacao-concorrencia-e-interrupcoes"></a>
## Transaction, concurrency and interruptions

Propose atomic operation at the logical level of the entire selection, with journal for recovery. Do not promise a single renaming covering multiple directories. Phases:

1. Solve scope, validate catalog/status and prepare read-only plan; in conflict, do not partially apply valid items.
2. After authorization, acquire exclusive lock for the scope, check current generation/hash and paths; two processes on the same root/state do not write together. Detect aliases/case for the same scope. Lock state includes token/PID/host; reused PID or inaccessible host does not authorize automatic lock removal.
3. Write journal `prepared` with selection, expected hashes, destinations and backup location; complete and validated stage before any swap. If journal/stage creation fails, destinations remain intact.
4. For each item, preserve previous backup, record intention, replace/create at the destination with secure local operation and check hash. Update journal after each transition; any record necessary for reversal must precede the corresponding mutation.
5. Check entire selection; safely record new state with incremented generation; mark journal `committed`; only then clean stage/backups and release lock. Cleaning failure is housekeeping pending, not unknown installation.
6. Failure before logical commit initiates rollback of applied items in reverse order, provided their hashes still match what the operation recorded. Third-party modified file prevents destructive rollback: preserve backups and signal `recovery_required`, with paths and actions, without overwriting manual intervention.

In cooperative SIGINT/SIGTERM, stop new mutations and try rollback before exiting. Crash, SIGKILL, power failure, and Windows shutdown do not guarantee handler: next operation detects journal and blocks new writes until reconciliation. `doctor` presents state and procedure; repeating the same action with explicit recovery confirmation should offer restoring the incomplete transaction, or finalizing cleanup if the commit is already proven, without creating a new mandatory subcommand. Recovery revalidates hashes/owner, generates a preview, and has its own journal; it does not only rely on lock age.

First v1 should only support local filesystem with proven semantics. Even with local renaming, durability after power outage depends on the filesystem/OS; flush strategy and Windows file locking need testing. Do not declare physical batch atomicity or infallible rollback. Upstream code and its tests are reference, not evidence of these FRIDAY guarantees.

<a id="diagnostico-e-ferramentas-ausentes"></a>
## Diagnosis and missing tools

Status per check: `found`, `missing`, `incompatible`, `unverified`, `not_applicable`; separate severity from need. Each record brings ID, command/probe, observed version, required range and reason, platform, consequence and alternative. Found binary does not prove credential; configured credential does not prove service.

Short and allowed local probes: Node version; client binary/version, Git/pnpm when applicable; JDK/Gradle/Android SDK for selected profile; availability of Docker executable without starting daemon. Use separate arguments, timeout and output limits; do not arbitrarily execute catalog strings. Consultation to daemon, browser, network/cloud or authentication does not enter basic `doctor`; additional tests require own scope. Do not trigger `npx`/download when verifying a missing item.

For clients, report destination directory, conflicts, metadata and instruction to reopen/verify discovery. The CLI cannot prove discovery without running the host; marks `unverified`. Client absence allows copying skills if that is the explicit intention and destination is valid, with pending discovery; Node absence prevents running the CLI. Absence of tool from a profile does not block copying instructions, but keeps their execution/acceptance pending.

<a id="matriz-de-validacao-futura"></a>
## Future validation matrix

No case below was executed during this research. Propose Node 24 and 26, both LTS in the query; the actual floor and pins will come from the implementation plan. Validate at least Windows x64, macOS arm64 and Linux x64; do not promise support for other architectures without execution.

|Dimension|Cases and acceptance criteria|
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|Windows/macOS/Linux|Install/update/remove/list/doctor in both agents and scopes, from compiled package in temporary path; no mandatory PowerShell, Git, symlink or global build dependency|
|Portability|Spaces, accents/Unicode, directory without Git, CRLF/LF in manual file, case-insensitive, Windows names, long paths, junction/symlink and denied permissions; no root escape|
|Ownership|Manual/modified/extra/missing/invalid state and duplicate project/user; manual and settings hashes remain the same before/after|
|Idempotency and bundles|Install twice; update without change; transitive dependency/missing cycle; remove dependent/provider; selection of the two agents; no-op without changing generation unjustifiably|
|Concurrency|Two processes in the same scope/aliases; state changed after preview; active/orphaned lock/reused PID; no automatic takeover and no data loss|
|Interruptions|Failure injection in each phase; SIGINT/SIGTERM; forced termination/SIGKILL and re-execution; rollback/recovery preserves content and does not announce partial success|
|I/O and recovery|Full disk/rename error/backup/journal/status/cleanup; external change during rollback; preserved backups and JSON with clear recovery|
|Automation/TTY|`--dry-run` with intact filesystem snapshot; JSON parseable in success/error; cancellation without recording; no TTY and no required flags fails without waiting; `--yes` does not ignore conflict|
|Diagnosis|Empty PATH, incompatible versions, missing tools and timeout probes; found does not turn authenticated/working; no network/download/configuration changed|
|Discovery|Real Codex/Claude Code sessions with registered versions, loading of references and a document operation; without simulating discovery from the folder alone|
|Packaging|Complete catalog/payload and notices, no credentials/personal files/inappropriate source maps; execution without TypeScript/pnpm dev on the destination; artifact inspection before publication|

Release criterion: essential lifecycle and protection/recovery scenarios pass through all three systems; persistent results with known versions/architectures and failures. If a system is not available, log `not run` and limit the support claim, without using the macOS result as a Windows/Linux validation. CI and publication belong to future authorized stages.
