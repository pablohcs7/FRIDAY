<a id="especificacao-do-kit-friday"></a>

> **English translation of the [Portuguese original](../../research/KIT-SPECIFICATION.md).** Dates, approvals, source revisions, and validation limits describe the original record; this translation is not new evidence.

# FRIDAY kit specification

> **Revision version:** 1 · **07/11/2026** · **Status: APPROVED**
>
> Design and sequence approved by the maintainer. Implementation of skills/CLI continues to depend on a concrete authorized task, as per HIL-003-07.

<a id="registro-de-aprovacao-hil"></a>
## HIL approval registration

On 07/11/2026, the maintainer responded **"aprovado"** (approved) to the acceptance question of the proposals **HIL-003-01 to HIL-003-07**, presented with this specification in revision 1. The recommendations of the seven lines below were fully approved, without requested adjustments. Approval concludes FRIDAY-003; [Completed plan](../../plans/completed/FRIDAY-003-kit-specification.md) records the delivery and its validations.

The submitted technical content remains unchanged in this closure; only status and continuity records have been updated. The proposal expressions preserved in the text identify the approved future design, not existing functionalities. Auxiliary libraries remain candidates according to the design itself; pins and practical compatibility depend on future tasks. The project license is still to be defined. Acceptance covers research, contracts and the sequence; it does not authorize immediate implementation, installation of tools or publication.

<a id="pacote-aprovado"></a>
## Approved package

The study recommends **19 skills**, with common contracts and separate distributions for Codex and Claude Code; on-demand technical profiles; durable documentation per delivery; and own CLI for local copy, without an external engine in v1. The responsibilities derive from [Matrix of the bases](UPSTREAM-STUDY.md), with dependency requirements in [DEPENDENCIES](DEPENDENCIES.md), [profiles](TECHNICAL-PROFILES.md) and [installation](INSTALLER-SPECIFICATION.md).

The definitions approved in [SOURCES](SOURCES.md) are invariant: discovery and bootstrap + SDD/HIL, independent core, two skill families, preserved history, no mandatory Jira, conditional stack, reuse of architecture/UI, Mantine/styled-components and RHF/Zod under the registered conditions, separate Expo from Kotlin Android, limited multi-platform Node/TypeScript installer to skills/diagnostics. Names, cardinality, storage, formats, and v1 scope are new proposals.

|ID / requested decision|Recommendation and consequence|Alternative and cost|
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
|HIL-003-01 — Catalog and composition|Approve the 19 contracts and bundles below; shared core in authorship, two packages per client, verifiable parity|Mirror the 16 SDD skills and add discovery without consolidation: greater duplication between concept, snapshot and new entries.|
|HIL-003-02 — Status and history|Approve versioned contracts and separate runtime; adaptable standard layout; permissions linked to content and scope|Only Markdown, without structured checkpoint: less format, recovery and more fragile automated validation.|
|HIL-003-03 — HIL and levels|Preserve gates, four levels, no auto mode in v1; advanced concept/design preserves additional gates and declared independence|Including auto mode would require an authority contract and own tests, expanding the first delivery.|
|HIL-003-04 — Profiles|Approve the conditional organization and orientation of TECHNICAL-PROFILES; auxiliary libraries remain candidates until selection by need|Packaging each profile as a skill adds competing triggers and context without a distinct user result.|
|HIL-003-05 — Installer v1|Local catalog packaged, native copy, project/user, five commands planned, recoverable transactions; without `skills`, symlink or `--force`; Node 24/26 target support|Reusing the `skills` engine reduces own copy, but adds subprocesses, state, network/telemetry and another chain of compatibility.|
|HIL-003-06 — Optional integrations|Initial distribution without automatic vendorization of plugins/MCP/hooks; use already authorized capabilities and explicit fallback|External bundles would require pins, auditing, effect consent and additional host tests.|
|HIL-003-07 — Implementation sequence|Approve only the design and sequence described at the end; authorize future execution by concrete task|Authorizing everything at once would make it difficult to review the first code plan and its actual pins.|

The project license remains the decision of the maintainer. It is not necessary to choose it to review the research; it must be defined before distributing own code. Publication, installation of tools and external changes continue outside this stage, regardless of the approval of the design.

<a id="arquitetura-de-conteudo-e-adapters"></a>
## Content architecture and adapters

Proposed future authorship: contract/references/templates core independent of the host; technical profile layer; Codex and Claude Code adapters; catalog with dependencies and bundles; validation/packaging. Concise central instructions only point to references necessary for the phase. Do not load the 19 bodies or all profiles in the entry.

Each skill receives `name`, `description` with trigger and exclusions, instructions, outputs/acceptance and local references. Required features must travel with the installed skill: without pointing to the FRIDAY clone, plugin cache or sister folder not included. Generation may share authorship, but the installed package must be self-contained; implementation must test references and prevent contract divergence between clients. Do not use links to share files on the consuming machine.

|Aspect|Codex|Claude Code|
| ------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
|Documentary basis|[OpenAI Docs: skills](https://learn.chatgpt.com/docs/build-skills)|[Claude Code: skills](https://code.claude.com/docs/en/skills)|
|Proposed form|`SKILL.md` + references/assets; UI metadata only as per official client support|`SKILL.md` + references/assets; invocation control frontmatter according to official support|
|Project destination / user|`.agents/skills/<name>` / `~/.agents/skills/<name>`|`.claude/skills/<name>` / `~/.claude/skills/<name>`|
|Activation|Natural language/explicit selection, native syntax when available|Natural language and native `/name` invocation when available|
|Question/progress|Native tool available or plain text with IDs/artifacts|Native tool available or plain text with IDs/artifacts|
|Delegation|Only if authorized and supported, with real scope/handles|Same rule; specific frontmatter options do not pass to the core|
|Necessary evidence|Discovery in real client/session and execution of the scenario|Same requirement; presence on disk does not prove loading|

These paths are document support observed in 07/11/2026, not an executed test. Managed policies, additional scopes, versions, and configurations may prevent discovery; the installer does not circumvent them. Equal names in multiple scopes should not be treated as guaranteed merge. Do not edit `AGENTS.md`, `CLAUDE.md`, TOML/settings, hooks, or authentication when installing. An adoption task may propose an instruction patch with its own authorization.

<a id="catalogo-proposto-e-contratos"></a>
## Proposed catalog and contracts

All table names are **proposed project IDs**, not installed commands. Dependencies mention artifacts or capabilities, do not require installation of the source repositories. Each skill preserves local instructions, existing changes, valid permissions and sources with IDs.

|Skill / trigger|Required inputs|Owned outputs and artifacts|Dependencies, acceptance and missing-resource behavior|
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|`friday-flow`: conduct or resume delivery between phases|Order or ID; existing status; authorization|Flow index, decisions, gates and next action; invokes the owner of each artifact|Requires steps from the chosen branch; only proceed with valid sources. Missing step blocks the branch and informs which to install/follow; never simulates approval.|
|`friday-triage`: new order without a decided level|Comprehensible order, local instructions and short inspection|Signs, recommendation and registration of HIL 0|Local search is enough; unavailable source receives `unknown`. Accept: level chosen by the human or previous explicit corresponding authorization. Does not use Jira key as description.|
|`friday-discover`: mature idea/problem/concept|Audience, problem, context, constraints; code if existing|Vision/brief, hypothesis, options, decisions and open questions|Internal interview; in-depth concept uses independent lenses and HIL Hypothesis/Brief. If external research is absent, mark assumptions. Without independent context, do not declare lenses performed.|
|`friday-plan-product`: decompose wide result|Vision/brief or request, results and dependencies|Map of delivery slices and criteria for each delivery; forwarding to PRDs|Requires cut decision, preserves existing IDs. Accept: each obligation has an explicit slice or destination, DAG without cycle. A simple product does not require artificial roadmap.|
|`friday-bootstrap`: create new product foundation|Product/cut approved; authorized bootstrap solution/plan; directory granted|Minimum foundation implemented and setup/quality docs according to the contract|Implementation only runs after HIL 2; it depends on the tools actually available in the profile. Missing scaffolding tool becomes a pending/proposal, without installing the machine. It does not implement the entire product.|
|`friday-adopt`: integrate flow into existing project|Instructions, code, manifests/lock, docs and objective|Stack/UI/command inventory, gaps, proposal and authorized patch|Without regenerating the project; preserves dependencies and manual changes. Accept: traceable diagnosis and adoption limited to the plan, without uniformizing stack by preference.|
|`friday-specify-product`: write/update PRD|Order/brief, evidence, scope, and existing decisions|`prd.md` with stable RF/RNF/US IDs, acceptance criteria and out of scope|No architecture/tasks. Accept: covered obligation or explicit pendency; HIL 1 before dependent execution. Lack of source does not become an invented requirement.|
|`friday-design-solution`: draw PRD solution|PRD approved, code/contracts, relevant profiles|`techspec.md`, decisions/alternatives, components, data, tests, risks and rollout|Official docs by version. Accept: full coverage and real commands or blocks. Open material choices go to HIL; no service/credential, do not claim integration.|
|`friday-review-design`: test clarity/consistency of the specification|PRD or TechSpec + tasks, personas and delimited sources|New lens report, paraphrase and findings with destinations|Authorized independent context or new session. Accept: all planned lenses completed or limitation submitted to the gate, without self-approval due to lack of tool. Does not change code.|
|`friday-plan-tasks`: transform solution into executable work|PRD, TechSpec, risks, existing state|`tasks.md` with DAG/traceability and task contracts|Accept: coverage without orphans/cycles, limits/files/commands/prerequisites per task; no implementation. HIL 2 receives these files ready.|
|`friday-run-tasks`: execute authorized sequence|Approved plan, current status and evidence|Eligible selection, manifest, task moves, and progress|Uses executor of a task at a time; sole owner of the DAG. Accept: each conclusion supported by integrated evidence. Blocking only allows independent ones; no parallelism, serial is normal behavior.|
|`friday-execute-task`: implement a unit|Exact task, relevant sources, completed dependencies and authorization|Assigned code/artifacts, checks and a handoff in the task|Does not alter global DAG. Accept: proven criteria and quality, without marking an unexecuted test as passed. Absent environment maintains pending obligation with command/error/impact.|
|`friday-review`: review delivery/documents/diff|Base and revisable set, contracts, tasks/handoffs and evidence|`reviews/<id>/review.md`, matrix, findings and opinion|Declared independence; optional test tool according to contract. Accept: full coverage, explicit status and limitations; does not correct code while issuing an opinion.|
|`friday-plan-fixes`: convert findings into corrections|Exact/immutable review and current findings|Correction tasks linked to the review path + finding ID, local DAG|Accept: each actionable item has a destination, no duplication or retroactive editing of the opinion. Optional reservations need human selection.|
|`friday-apply-fixes`: execute planned corrections|Correction plan and authorized scope|Corrections, evidence and handoffs; request for re-review|Reuse executor and unit control. Accept: treated cause and integrated validation; new review by independent context. Does not close finding just by moving file.|
|`friday-plan-refactor`: change structure while preserving behavior|Goal, current behavior, motivation and limits|PRD/TechSpec for refactoring with R-IDs, baseline, safety net and rollback|Characterization tests where they are missing; no rewriting/extra feature. Accept: measurable behaviors and structural improvement, explicit critical gaps.|
|`friday-plan-remediation`: plan fronts from audit|Report with origin/evidence, current code and authorization to plan|Map of findings/fronts/destinations and contracts by approved route|Does not require a specific audit mark. Accept: all classified/reconfirmed findings, approved/postponed fronts, no automatic implementation.|
|`friday-checkpoint`: save/load context and resume|Exact feature/unit, partial state and sources|Selective snapshot, index updated by the coordinator and resumption instructions|Accept: existing sources, consistent state and next authorized action; corruption preserved to recover. No Git, `base: null` and limitation, no inventing HEAD.|
|`friday-accept`: prepare delivery and obtain final acceptance|Current review, tests/validations, pending issues and product/solution|Acceptance package, HIL 3 decision and closure/archiving after approval|Accept: no open blocking obligation and current decision registered. Without response, `waiting_hil` remains; no commit/push/deploy due to closure.|

Separating `plan-fixes` from `apply-fixes` keeps the planning revisable. Separating executor from coordinator prevents two skills from owning the DAG. `discover` combines toolkit discovery and Colibri concept, with distinct references per level; `checkpoint` exposes save/load, without converting snapshot to contract. `accept` makes an explicit human result that the source left inside the orchestrator explicit.

<a id="bundles-e-grafo-de-capacidades"></a>
## Bundles and capacity graph

|Proposed bundle|Direct content|Dependencies by capacity|
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
|`workflow`|Flow, triage, specify-product, design-solution, plan-tasks, run-tasks, execute-task, review, plan-fixes, apply-fixes, checkpoint, accept|12 skills; basic full mode, without mandatory external tools|
|`product`|Discover, plan-product, bootstrap, adopt|Requires the workflow contracts for implementation, but allows loose document discovery|
|`maintenance`|Plan-refactor, plan-remediation|Requires workflow when proceeding to execution; generic report replaces dependency on specific auditor|
|`design`|review-design|Requires discover for in-depth concept and workflow artifacts; independent contexts are a conditional capability|
|`full`|Union of the four bundles|19 unique IDs per client; no application library installed|

Short table names correspond to IDs prefixed with `friday-`. The catalog should separate `requires` (skill/resource required by the installed contract) from `requiresWhen` (chosen branch). The installation plan expands transitive dependencies, identifies cycles, and shows closure before copying. An already existing valid artifact can satisfy the entry without re-executing the skill that created it; absence of that skill only blocks its creation/update. Bundle does not define process level: it only provides capabilities.

<a id="niveis-e-gates-humanos"></a>
## Human levels and gates

ID proposal: `focused`, `lean`, `complete`, `concept-design`, mapping `pontual`, `sdd-enxuto`, `sdd-completo`, `sdd-egm`. Preserve the concept, not the original .NET or Jira nomenclature.

|Level|Triggers and effort|Artifacts and gates|
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|`focused`|Unambiguous, reversible local change, no public contract, critical area, concurrency, or open decision; initial reference up to 3 production files in one module|Short plan with result/acceptance, authorized implementation, proportional review and acceptance. HIL 0 registers level and scope; product/technique authorizations may be contained in the order, explicitly registered.|
|`lean`|Limited change that does not meet all focused-level conditions|Short PRD + compact solution/tasks; HIL 1 and 2 can be a concrete package decision; independent review and HIL 3 preserved.|
|`complete`|Public contract, critical area, irreversible data, open product/architecture decision or multiple obligations/modules|PRD, TechSpec, DAG/tasks, HIL 0/1/2/3 and conditional gates.|
|`concept-design`|Complete with design uncertainty: multiple architectures, unprecedented subsystem, ≥3 modules/service boundary or insufficient screening; at least two signs, one with evidence|Complete + hypothesis/brief, six concept lenses; product review with two lenses, technical review with five; resolution/design ceiling. Costs and availability presented in HIL 0.|

Unknown signals that may decide the level are conservative; high risk with known solution does not require in-depth concept. The human can choose a different level, recording scope and consequences. If a material signal arises during execution, reconcile the affected gates with evidence and proposal, preserving the ongoing work.

In the deepened branch, the six concept lenses cover need/reuse, performance/resources, UX/ergonomics, migration/compatibility, observability and debt/coupling. The two product lenses cover understanding and vision of the whole set; the technical review adds critique, readiness and adherence to code. Each context receives only the defined artifacts/sources and records its result; it does not receive the conversation or the author's justification. Recording hashes before/after detects a contaminated round. Product ends with a clean round within the two-round ceiling; the project requires two consecutive cleans within the three-round ceiling. In the ceiling or in corrections that reopen previous findings, present findings and edits without re-audit for human decision: optional pending items, an extra round or return to the drafting. Missing lens never counts as a clean round; essential pending validation cannot be accepted as technical success.

|Gate|Concrete package before asking|Continuation rule|
| -------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
|HIL 0|Signs, recommended level, costs and alternatives|Human choice or previous valid decision for the same request|
|HIL Hypothesis / Brief|Hypothesis and options; then brief, lenses/limitations and proposed answers|Human anchor/approves, iterates or closes; only at the relevant level/branch|
|HIL 1|PRD and, when applicable, product review|Product approval; does not imply paid service or deployment|
|HIL 2|TechSpec + DAG + tasks, profiles, dependencies, effects, risks and validation|Authorizes implementation/corrections within the stated contract|
|Resolution / design ceiling|Classified findings, correction proposal and cost of the additional round|Decide on corrections, returns or pending issues; a ceiling never turns a blockage into success.|
|Exception|New fact, impact, options and recommendation on an existing plan|Only dependent work waits; authorized independent work may continue|
|Visual verification|Current application/artifact, script and relevant evidence|Human checks the visual result before the overall review; without environment, record pending|
|Qualifications|Optional items, impact and effort|Correct selected or accept pending; essential missing requirement/security/validation is blocking|
|HIL 3|Review, integrated evidence, limitations, visual/manual and final decisions|Only a valid response closes the delivery; publication is a separate authorization.|

Do not ask again for what the maintainer has already authorized for unchanged content/scope. Silence, time, snapshot, agent's opinion and passing test do not create consent. Only editorial change that preserves the decision can be registered without reopening the gate; material change invalidates the approvals/affected derivatives, without restarting the entire flow.

<a id="artefatos-propriedade-e-preservacao"></a>
## Artifacts, ownership and preservation

Propose as fallback `docs/friday/features/<slug>/`, maintaining existing equivalent convention when applicable. Do not migrate this repository to this layout in this task. Adoption registers a single destination map; never maintain two competing sources. By delivery: `brief.md` if necessary, `prd.md`, `techspec.md`, `tasks.md`, contracts in `tasks/active/` and `tasks/completed/`, `decisions.md`, `checkpoint.json`, `snapshot.md`, revisions in `reviews/<id>/`. Only create what the phase needs, without placeholders.

The completed history remains versionable and navigable. Tasks are not deleted; issued reports are immutable and new versions reference them. Update a delivery specification only by its owner, with IDs and links preserved; contracts of other features are not rewritten to accommodate new behavior. Durable product documentation is updated in the task that changes behavior.

The coordinator owns the checkpoint, decisions and movements; the executor writes only assigned scope and handoff; the reviewer writes a new report, without changing code; the PRD/TechSpec author only changes their explicitly reconciled contracts and derivatives. Do not run competing writers on the same unit. Delegation requires host authorization/capability and verifiable scope; it is not a core requirement.

<a id="contrato-de-estado-e-recuperacao"></a>
## State and recovery contract

`checkpoint.json` proposal, without implementing schema in this delivery: `schemaVersion`, `generation`, `featureId`, `level`, `phase`, `status`, `objective`, `sources`, `approvedSources`, `pendingHil`, `blockers`, `reviewStatus`, correction counters and `nextAction`. Phases: triage/concept/product/solution/tasks/execution/review/fixes/acceptance/completed. States: active/waiting_hil/paused/blocked/completed. Final fields and enums should be validated in the first code.

`approvedSources` binds relative path, SHA-256, decision and scope; `decisions.md` stores the relevant text of the authorization and its source, without transcribing unnecessary private conversation. The hash identifies the version; who decides whether the change has changed the scope records the analysis. Updating the hash does not forge human decision.

The durable index uses relative paths and does not contain home, tokens or personal handles. Real session owner, PID/host, processes/handles and local worktree evidence stay in ignored local runtime, proposed in `.friday/runtime/`, separated from the versionable index. After clone/move, reconcile current root and never execute inherited absolute path. No Git/HEAD, save file limitation and scope; untracked file is not disposable.

Persist authoritative source first; then validated temporary index and secure local replacement with the latest valid version. Paused, confirm that there are no active writers/processes; inaccessible handle does not prove termination. Invalid checkpoint is preserved; recover by previous version and current sources, without inferring missing approval. Manual document fallback maintains the same rule even before an executable helper exists.

On resumption: local instructions → index/relevant decisions → check sources/hash/real state → snapshot with triggers → artifacts of the next unit. Snapshot is limited summary with source/validity; loses to current evidence and is not authority. Do not read full history or reopen completed phase automatically.

Review is only reusable for code/configuration/environment and obligations that remain corresponding. Code change invalidates the affected part; material product change invalidates corresponding derivatives. Moved tasks and status at the checkpoint are not enough as proof. Reopening preserves previous evidence, ID and cause.

<a id="qualidade-independencia-e-falhas"></a>
## Quality, independence and failures

Proposed review verdicts: `approved`, `approved_with_notes`, `rejected`, `blocked`. Notes only for optional, without essential obligation pending. Code or environment impossible to verify does not receive technical approval by consent. Two rounds without proven progress must produce exception diagnosis and HIL; no ceiling equals acceptance.

Independent review uses a context that did not author the target. If delegation is not authorized/available, prepare a package for a new independent session. Review made by the author himself is declared as such and does not meet the criterion of independence; do not simulate Goldfish by switching personas in the same conversation. Lenses can run sequentially in new contexts, respecting the host's limits. Persistent lens failure is logged and taken to the gate, without inventing a verdict.

Tests are proportional to delivery and risk; documentation does not require fictional application. Reuse results only from the corresponding state, perform missing/invalid checks and preserve pre-existing failures separately. Lack of test is not approved test; pending essential manual prevents closure. Logs, browser and external integrations receive their own scope and credentials; do not put secrets in versioned evidence.

<a id="validacao-prevista-e-sequencia-apos-hil"></a>
## Planned validation and sequence after HIL

1. **Contracts/templates and adapters:** concrete persistent plan and file assignment; resolve own license before distribution and generate first skills and validate metadata/references, on-demand load and contract parity. Cases: correct/incorrect trigger, previous authorization, missing source, manual file and resumption without HEAD. No skill should depend on upstream clone.
2. **Complete document flow:** disposable fixture in both clients, with HIL 0/1/2/3, corrections, reservations, checkpoint interruption/corruption and partial invalidation. Evidence of discovery and resumption in a real session, not just a parser test.
3. **Minimum profiles:** web with Mantine/styled-components/RHF/Zod and portal/hydration cases; Nest/data, Expo and Android in distinct tasks with explicit combinations and environments. Untested profiles remain documented, without promise of practical support.
4. **CLI:** plan with versions/pins and contracts of [Installer specification](INSTALLER-SPECIFICATION.md); tests in temporary directories, real Windows/macOS/Linux matrix and failure/recovery tests. Integration of the generated catalog and diagnostic alerts.
5. **Release/publication:** only authorized subsequent task, with license, notices, verified package/artefact, real use documentation and evidence of the platforms. Do not invent installation command before that.

These steps are a proposed sequence, not authorized implementation tasks. Acceptance of this FRIDAY-003 records the HIL-003 decisions and allows the next plan to be prepared; the execution of skills/CLI requires explicit authorization on this plan, as per the resumption request.
