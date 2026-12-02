<a id="estudo-das-bases-e-matriz-de-reaproveitamento"></a>

> **English translation of the [Portuguese original](../../research/UPSTREAM-STUDY.md).** Dates, approvals, source revisions, and validation limits describe the original record; this translation is not new evidence.

# Study of the bases and reuse matrix

> **Date:** 07/11/2026 · **FRIDAY-003** · Documentary research, no upstream execution.
>
> The classifications underpin the design approved in FRIDAY-003, as per [Acceptance record](KIT-SPECIFICATION.md). Confirmed definitions are in [SOURCES](SOURCES.md); no adaptation has been implemented.

<a id="metodo-e-alcance"></a>
## Method and scope

Comparison fixed in `vibe-coding-toolkit@21b71b68679c11184f49c23168852014bf6dde8b` (V) and `agents-instructions@9c8ca3b1baca119aa2c2f6ded46454530d3e587a` (C). The revision of the bases was not replaced by the current branch. 67 files from V and 68 from C were recovered: documentation, prompts, templates, the 16 SDD skills and their references, installer code and manifests. [Research manifest](../../research/source-manifest.json) records paths, Git blob SHAs and URLs for query playback; the selection is explicit, does not represent auditing of all the code in the repositories.

There was focused reading of the contracts, flows, templates and dependency boundaries. No scripts, tests or external installers were executed. Test results described by C are upstream claims, not validation of FRIDAY. Full trees were consulted to check the composition of the bundles and the absence of a manifest npm in the toolkit. No executable content from the bases was incorporated into the repository.

**Reuse** preserves the foundation; **adapt** changes contract or context; **replace** delivers capacity by another solution; **exclude** keeps out of the core and the first distribution. None of these words means that the implementation already exists.

<a id="toolkit-produto-bootstrap-e-adocao"></a>
## Toolkit: product, bootstrap and adoption

V distributes recipes and examples, not an application or a single installable package. Its product path is: inspect target → define product → compatible scaffold → select dependencies and capabilities → document → validate → deliver foundation and next tasks. The adoption path inspects and reconciles the existing application. Machine preparation is a separate flow. Sources: [bootstrap](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/docs/04-project-bootstrap.md), [defaults](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/docs/06-project-defaults.md), [adoption](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/docs/prompts/12-existing-project-setup.md).

|Origin in V|Proposed destination|Treatment and reason|
| ----------------------------------------------------------------------- | ---------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|`docs/02-playbook-onboarding.md`; prompts 04, 11 and 12|`friday-discover`, `friday-bootstrap`, `friday-adopt`|**Adapt:** discovery before the stack; small foundation; adoption conserves conventions. HIL delimits product and execution.|
|`templates/product.md.template`|Vision of a durable product and PRDs per delivery|**Adapt:** separate product contract vision from feature; avoid two competing PRDs.|
|`templates/project-docs/*`; `task-handoff.md.template`|Architecture, design, quality, setup and recovery documentation|**Reuse** of responsibilities; **adapt** names/paths to the consumer, without generating nine mandatory files.|
|`templates/AGENTS.md.template`; `CLAUDE.md.template`|Integration with existing instructions|**Adapt:** short references, specific to the consuming project; no overrides or automatic installation of preferences.|
|`docs/03-environment-setup.md`; prompt 10; environment manifest|Inventory/diagnosis|**Replace** automatic preparation by `doctor` and prerequisite plan; machine installation remains separate action.|
|`templates/next/*` and bootstrap with Tailwind/Drizzle/Pino|Web profiles and data|**Replace** defaults with FRIDAY choices: Mantine/styled-components, RHF/Zod and TypeORM when relevant relational. Preserve an existing compatible stack. Do not port `cn` utilities, Drizzle rules or fictional schema.|
|Prompts 01, 02, 07–09; `templates/eslint/*`; `scripts/check-eslint.mjs`|Quality profile and existing debt|**Adapt:** measure baseline, block relevant regressions and use existing tools. Do not impose a universal line limit, duplicate formatters or copy the entire lint infrastructure.|
|Prompts 03 and 05; waves rule|Review and execution|**Adapt:** independent review when available/authorized; one writer per scope. Waves only with authorized isolation and delegation, without requirement for parallelism.|
|Prompt 06; tools 08–10|Memory and recovery|**Replace** vault/hook dependency with versionable documents; native memory is an auxiliary index with validity, not an exclusive source.|
|Prompts 13 and 16; `security-review.md.template`|`friday-review`; requested audit|**Adapt:** findings with cause and evidence; sensitive report in private destination approved. Advanced audit does not run due to bootstrap effect.|
|Prompts 14 and 15; tools 23; `templates/harness-evaluation/*`|Behavioral evaluation of future skills|**Reuse** of discardable cases and measured comparison; **exclude** CLI Harness² and core benchmarks. Do not transform harness improvement into a mandatory step for every feature.|
|Tools 01–05, 07–22; MCP settings and hooks|Optional adapters|**Adapt/exclude** according to [inventory](DEPENDENCIES.md); no complete marketplace, model exchange, proxy or implied broad permission.|

The 16 prompts are covered by the table groups; the 23 tool guides are capability references, not 23 FRIDAY dependencies. The presence of commands with `latest` in V does not constitute a reproducible pin.

<a id="colibri-fluxo-e-estado"></a>
## Colibri: flow and state

The `sdd` bundle contains **16 skills**, as per [bundles.yaml](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/bundles.yaml). The operational dependency goes beyond this bundle: concept uses `grilling`; conclusion can call `commit`; audit expects `architectural-analysis`; profiles use .NET helpers; resumption cites ContextBrake and host progress communication.

Monitored flow: triage/HIL 0 → optional concept → PRD/HIL 1 → TechSpec + DAG/HIL 2 → serial execution and evidence → visual verification when appropriate → independent review → corrections/re-review or decision about qualifications → HIL 3. Broad requests generate cuts; audits generate fronts; refactoring characterizes behaviors before changing them.

The `sdd-egm` level adds interview/brief with HIL Hypothesis and HIL Brief, six concept lenses, two-lens product review and five-lens technical review. The product has up to two rounds; in the design, convergence asks for two clean rounds, three-round ceiling, with human decision at the ceiling. The upstream triage estimates 18-25 additional subagent executions, before retries and iterations. This cost and the availability of independent contexts need to be explicit when choosing the level. [screening](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-triar/SKILL.md), [design](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-design/SKILL.md).

<a id="matriz-das-16-skills-sdd"></a>
## Matrix of the 16 SDD skills

All destinations are proposed names, not available commands. Each origin is `SKILL.md` under `SKILLS/<nome>/` in revision C, with related references and assets in the research manifest.

|Origin in C|Responsibility and exit observed|Treatment → destination FRIDAY|
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
|[sdd-triar](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-triar/SKILL.md)|S1–S9 signals, level, log and HIL 0|**Adapt** → `friday-triage`: preserve risk/uncertainty rubric, remove Jira as a required entry, do not infer auto mode.|
|[sdd-explorar-conceito](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-explorar-conceito/SKILL.md)|Brief, hypothesis, interview, six lenses and decisions|**Adapt** → `friday-discover` with an in-depth concept branch; internal interview avoids requiring `grilling`.|
|[sdd-criar-prd](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-criar-prd/SKILL.md)|RF/RNF/US requirements with acceptance, no architecture|**Adapt** → `friday-specify-product`: maintain IDs, sources and brief reconciliation.|
|[sdd-orquestrar-prds](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-prds/SKILL.md)|Approved cuts and several PRDs with prefix|**Adapt** → `friday-plan-product` branch, without imposing backlog tool.|
|[sdd-criar-techspec](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-criar-techspec/SKILL.md)|DEC/CMP/TC, contracts, validation, baseline and alternatives|**Adapt** → `friday-design-solution`, change .NET references to conditional profiles.|
|[sdd-planejar-tasks](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-planejar-tasks/SKILL.md)|Manifest/DAG + vertical tasks and traceability|**Take advantage/adapt** → `friday-plan-tasks`, preserve completed tasks/evidence.|
|[sdd-orquestrar-fluxo](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/SKILL.md)|Coordination, checkpoint, gates and routing|**Adapt** → `friday-flow`, permanent preservation, portable paths and autonomy only expressed.|
|[sdd-orquestrar-tasks](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-tasks/SKILL.md)|Reconciliation, eligible selection, writer, manifest, and task moves|**Adapt** → `friday-run-tasks`, optional host features.|
|[sdd-executar-task](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-executar-task/SKILL.md)|A task, implementation, validation and handoff|**Adapt** → `friday-execute-task`; proportional validation, no universal .NET desktop policy.|
|[sdd-revisar-codigo](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-codigo/SKILL.md)|Complete matrix, findings and immutable opinion|**Adapt** → `friday-review`, documentary revision and code according to delivery; declared independence.|
|[sdd-planejar-correcoes](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-planejar-correcoes/SKILL.md)|Tasks linked to review + CR-ID; does not change opinion|**Take advantage/adapt** → `friday-plan-fixes`, without a plan competing with the current DAG.|
|[sdd-executar-correcoes](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-executar-correcoes/SKILL.md)|Serial corrections and re-review in another context|**Adapt** → `friday-apply-fixes`, reuse common execution, preserve history.|
|[sdd-planejar-refatoracao](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-planejar-refatoracao/SKILL.md)|R-ID behaviors, characterization, PRD/TechSpec|**Adapt** → `friday-plan-refactor`, without adding features or imposing WinForms/DevExpress.|
|[sdd-planejar-auditoria](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-planejar-auditoria/SKILL.md)|Report → AA-ID findings → fronts → destination map|**Adapt** → `friday-plan-remediation`: accept reports with evidence, without requiring `architectural-analysis`.|
|[sdd-revisar-design](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-design/SKILL.md)|Understanding lenses, zoom-out, criticism, readiness and code|**Adapt** → `friday-review-design`; specification revision, distinct from visual verification. Lack of independent context becomes explicit.|
|[sdd-snapshot](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-snapshot/SKILL.md)|Distilled context, layers, sources, validity and next action|**Adapt** → `friday-checkpoint`, branches save/load; without depending on ContextBrake or estimating percentages as measures.|

<a id="templates-estado-e-retomada"></a>
## Templates, status and resumption

|Element of C|Proposed treatment|
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|PRD, TechSpec and refactoring templates|**Adapt:** Stable IDs, bond coverage, alternatives when there is real choice, risks, verifiable commands. Do not load .NET profile in every project.|
|`tasks.template.md`, `task.template.md`, `TEMPLATE_TASK.md`|**Adapt:** single DAG source, result/limits/acceptance/handoff per unit; never recycled IDs.|
|Review template and destination map|**Reuse** of the matrix and composite identity of the finding; **adapt** the preserved history, without tolerating broken links due to automatic cleaning.|
|Brief, lens reports and reconciliation|**Reuse** of human decision-making and comparison between intention and reading; **adapt** adapters and evidence of independence.|
|`checkpoint.template.json` / `estado-hil.md`|**Adapt:** version, generation, sources, hash permissions, owner, processes, gate and next action; do not version absolute personal paths.|
|`snapshot-contexto.template.md` / `carga.md`|**Adapt:** selective summary with trigger, source and expiration. Snapshot loses to current contract/evidence and never creates authorization.|
|`continuidade-sessao.md`|**Adapt:** persist in consistent boundaries and before stopping; real telemetry, if any, without a presumed 200k window or invented percentage.|
|Autonomous mode|**Exclude from the first distribution:** decision not necessary to the confirmed scope. Specific prior authorization remains valid; does not equate to eliminating gates by inference.|
|`commit` and post-completion cleaning|**Replace:** explicit Git integration, without deleting contracts, reviews or decisions; acceptance does not automatically commit/push.|

The sources of these lines are the assets and references of the above skills, with paths/SHAs in [manifest](../../research/source-manifest.json). The checkpoint is operational index; manifest and handoffs prove units; reviews prove the issued opinion; code, tests and current documentation establish the actual behavior. Preserved history does not become the current specification of another feature.

<a id="instalador-o-que-c-oferece-e-o-que-muda"></a>
## Installer: what C offers and what changes

C has CLI Node/TypeScript ESM, Commander, Clack wizard, YAML catalog/bundles, ownership state with hashes, locks, preview and a backend that runs `skills@1.7.4`. Supports copy and symlink; `--force` can replace manual/modified destinations. Requirements are declared warnings, not detection. Sources: [package.json](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/package.json), [manager](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/src/manager.ts), [Storage](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/src/storage.ts), [backend](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/src/backend.ts).

Proposal: **take advantage** of plan before mutation, hashes and ownership; **adapt** lock, journal and interruption recovery by platform; **replace** backend with native packaged catalog copy; **exclude** symlinks, `--force`, automatic adoption and arbitrary sources in v1. This reduces subprocesses, telemetry and dependencies and makes manual file protection verifiable. It is the architecture design approved in HIL in [KIT-SPECIFICATION](KIT-SPECIFICATION.md), still without implementation at that time; Node/TypeScript preference and default copy have already been approved.

<a id="origem-licencas-e-lacunas"></a>
## Origin, licenses and gaps

V: MIT, Matheus Gomes, 2026. C: MIT, Douglas Cunha, 2025. The two frozen licenses have been reviewed; the notes of this submission summarize the study, without copying templates or skills. When implementing derivative content, record the source, review, changes and license for each file and distribute the applicable complete MIT notices. Consult the individual files before reusing assets or vendorized dependencies. FRIDAY's own license was pending at this research stage; do not assume it is MIT because of the bases. [License V](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/LICENSE), [License C](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/LICENSE).

The current reviews of optional dependencies were consulted separately and are in [inventory](DEPENDENCIES.md). There is no evidence of discovery of future skills, execution on clients, version compatibility or installation on the three systems. This makes up the criteria for the next tasks, not a validated integration in this study.
