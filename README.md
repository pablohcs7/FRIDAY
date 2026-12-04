# FRIDAY

[Português (Brasil)](README.pt-BR.md)

<p align="center"><img src="docs/assets/readme/hero.en.svg" alt="FRIDAY — from idea to product. A skills kit for understanding, deciding, building, and verifying with recorded context." width="1600" /></p>

**From idea to product, one step at a time.**

FRIDAY is a skills kit for Codex and Claude Code, with an experimental Gemini CLI adapter. It helps you understand a request, decide what to build, plan, implement, review, and check the outcome with the person responsible for the work. Specifications guide development (SDD), and human decision gates (HIL) keep scope and acceptance explicit. Plans and decisions stay in the repository so work can continue in another session.

> **Current state:** The 19 skill contracts have local adapters for Codex, Claude Code, and experimental Gemini CLI. A documentary Codex pilot was accepted within its recorded scope; Claude Code client validation was deferred for lack of access. Gemini CLI discovery passed in a disposable project; activation, consent, and workflow behavior remain unverified. The local installer CLI and [interactive menu](docs/validation/FRIDAY-017-menu-acceptance.md) were accepted only in the recorded macOS temporary-root scope. Logic fixes received independent review with notes; later visual refinements were reviewed by the author. No release or real-client installation has been accepted. The examples below illustrate contracts, not validated application scenarios. See [execution state and limits](docs/plans/EXECUTION-STATE.md#client-validation-status).

## 00 / Choose a starting point

| Your situation | Start with | Expected result |
| --- | --- | --- |
| I have an idea for a new project | [New project](#new-project) | Defined product, approved plan, verified minimal foundation |
| I have an existing project | [Existing project](#existing-project) | Diagnosis, reuse of conventions, bounded adoption |
| I have an authorized task | [Single task](#single-task) | Scoped change, relevant checks, handoff |
| I need to fix something without a plan | [New change](#new-change) | Triage and a proportional contract |
| I need to continue later | [Resume](#resume-work) | Reconciled state and next authorized action |

## 01 / Prepare the client

Open the selected client at the root of the consuming project, with access to the files and tools the task requires. The skills provide instructions, references, and templates. Validation commands come from the consuming project.

| Client | Source in this kit | Destination in the consuming project | Explicit selection supported by the adapter |
| --- | --- | --- | --- |
| Codex | [skills/adapters/codex](skills/adapters/codex) | `.agents/skills/<skill-name>/` | `$friday-flow` |
| Claude Code | [skills/adapters/claude-code](skills/adapters/claude-code) | `.claude/skills/<skill-name>/` | `/friday-flow` |
| Gemini CLI (experimental) | [skills/adapters/gemini-cli](skills/adapters/gemini-cli) | `.gemini/skills/friday-gemini-<name>/` | Request `friday-gemini-flow` by name |

Gemini CLI also discovers Codex skills in `.agents/skills/`. With both adapters present, name the Gemini skill explicitly; automatic selection has not been validated. A trusted workspace is required for project skill discovery in the observed CLI run. The installer selects logical `friday-*` IDs with `--agent gemini-cli` and writes distinct Gemini names.

For a manual project copy, copy each complete skill directory, including its resources and notices. For Gemini CLI, rename each destination directory to match its `friday-gemini-*` frontmatter name. Make all 19 directories of the chosen adapter available to explore every example. Preserve manual files and resolve collisions first. Then check whether the client discovers the skills and can read their resources. If discovery fails, record that open item before continuing. This manual preparation is not proof of behavior in every client. The [catalog](skills/core/catalog.md) lists capabilities and dependencies. An existing valid artifact may satisfy a phase without recreating it.

The experimental installer can be exercised in a temporary project using the [community testing guide](docs/validation/FRIDAY-019-community-testing.md). A [local platform-matrix report](docs/validation/FRIDAY-018-installer-platform-matrix.md) records macOS arm64 and Linux Docker temporary-root checks; Linux amd64 was emulated. Independent review 01 rejected the initial matrix, and [review 02](docs/validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-02.md) approved the corrective round with notes. [HIL 3](docs/validation/FRIDAY-018-acceptance.md) accepted only that local scope. Windows, native Linux x64, real-client installation, and a published installation package remain unverified.

## 02 / Put the workflow to use

These names and projects are illustrative. Paste a request into the conversation after making the skills available.

<a id="new-project"></a>
### Start a new project

```text
Use friday-flow to guide a new project in this directory.

Project: a web scheduling tool for a bicycle workshop. Staff register customers
and bicycles, schedule services, and track each work order. The first slice is
scheduling; payments belong to a later delivery.

Inspect the directory and propose the process level. Clarify what is needed to
define the product, then prepare product, solution, and execution decisions.
After the relevant approvals, use friday-bootstrap to build only the authorized
minimal foundation, verify it, and identify the next task.
```

Expected path: triage → discovery or scoping when needed → product → solution and tasks → authorized bootstrap → review and acceptance. Bootstrap delivers the foundation; later features have their own tasks. The stack follows the product. For a web project without a component base, the preference is Mantine with styled-components and React Hook Form with Zod. Without final visual guidance, the appearance is provisional, coherent, and limited to the current scope. Expo/React Native and native Kotlin/Android have separate [technical profiles](docs/en/research/TECHNICAL-PROFILES.md).

<a id="existing-project"></a>
### Work in an existing project

```text
Use friday-flow and friday-adopt to prepare FRIDAY adoption in this project.

We have a production support application. The first improvement is filtering
tickets by owner and status with the existing UI. Inspect instructions,
architecture, tests, commands, documents, and local changes. Reuse the current
conventions and show a small adoption patch with files, effects, reversal,
and checks before applying it. After authorized adoption, guide the improvement
through specification, planning, implementation, review, and acceptance.
```

Expected path: inventory → canonical document map → concrete proposal → authorized and verified adoption → improvement through the workflow. Existing architecture, components, manual files, and ongoing changes are preserved. Changes to instructions or settings belong in the presented patch. After adoption, a new improvement can enter through `friday-flow` with its objective and acceptance criteria, reusing valid existing sources.

<a id="single-task"></a>
### Execute a single task

Use this entry when the task already has a contract, satisfied dependencies, and valid authorization:

```text
Use friday-execute-task for T-03 in docs/plans/active/T-03.md of this project.
Check the contract, current sources, dependencies, and recorded authorization.
Implement only the assigned scope, preserve existing changes, run relevant
checks, and record the result, limits, and handoff for the coordinator.
```

Expected result: assigned files changed, evidence for each criterion, and a handoff. The skill executes that unit; plan coordination, delivery review, and acceptance remain separate. If a source or authorization is missing, the unit stays pending with its reason recorded.

<a id="new-change"></a>
### Handle a change without a task

```text
Use friday-flow for this bug: saving a customer with an empty phone number
shows a generic error, even though the phone number is optional. I want the
save to work without a phone number and validation of the other fields to stay.
Inspect the case, propose the process level, and prepare proportional acceptance
criteria and verification before implementation.
```

Public contracts, data, and risk matter as well as apparent task size.

## 03 / Decide the path and review the delivery

<p align="center"><img src="docs/assets/readme/workflow.en.svg" alt="Understand, define, plan, build, review, and deliver, with HIL decision gates." width="1600" loading="lazy" /></p>

First the agent understands the request and proposes how much planning it needs. You agree on what to build and how to do it before implementation. Decisions include options, consequences, and a recommendation. Previous authorization remains valid while the proposal and scope remain unchanged; a material change reopens only the affected decision.

| Level | Organization |
| --- | --- |
| `focused` | Short contract and proportional checks for a small, clear change |
| `lean` | Compact product, solution, and task package; product and execution can share one decision |
| `complete` | PRD, TechSpec, and dependent tasks for higher-risk work |
| `concept-design` | Concept exploration and product/solution assessments before the complete flow |

HIL 0–3 mark decisions on process level, product, execution, and final acceptance. The [HIL reference](skills/core/references/hil.md) describes additional gates. Relevant UI work also receives visual verification. Review findings lead to approved fixes and another independent review; a favorable review is not final human acceptance.

When a user answer is needed, FRIDAY presents the context and calls a native question tool if it is exposed and callable in that client mode. Clear alternatives put the recommended option first; open questions use free text rather than invented choices. An asynchronous display acknowledgement is not an answer: the agent must keep the form answerable while waiting, or use clear text when the client cannot do that. Without a suitable tool, the agent asks in clear text and records the limitation when relevant. A preselected option or no response never counts as approval. This is an instructional contract, not a claim that every client surface has been tested.

## 04 / Use the right skill and keep context

`friday-flow` coordinates phases. Other skills own specific outputs:

| Goal | Skills |
| --- | --- |
| Understand and scope | `friday-triage`, `friday-discover`, `friday-plan-product` |
| Establish a base | `friday-bootstrap`, `friday-adopt` |
| Specify and plan | `friday-specify-product`, `friday-design-solution`, `friday-review-design`, `friday-plan-tasks` |
| Execute | `friday-run-tasks`, `friday-execute-task` |
| Review and correct | `friday-review`, `friday-plan-fixes`, `friday-apply-fixes` |
| Plan maintenance | `friday-plan-refactor`, `friday-plan-remediation` |
| Preserve context and accept | `friday-checkpoint`, `friday-accept` |

The [complete catalog](skills/core/catalog.md) links each ID to its contract, inputs, outputs, and dependencies. The shared core holds those contracts, references, and templates; each adapter carries the resources its skill needs. Supporting material loads only when the phase calls for it. Jira and external tools are conditional.

<a id="resume-work"></a>
### Resume work

```text
Use friday-flow to resume the workshop scheduling delivery. Find the plan and
decisions in the repository, check current files, and reconcile the checkpoint
with durable sources. Preserve valid authorization, report open items, and
continue with the next authorized action.
```

Completed specifications, plans, decisions, and evidence remain versionable. Current code, tests, and durable documentation establish implemented behavior; a checkpoint helps locate work. See [state and recovery](skills/core/references/state-and-recovery.md).

When the client reports context pressure, FRIDAY prepares a verified checkpoint and can recommend continuing in a new session. It distinguishes measured or estimated signals from unavailable data and preserves pending decisions. Session reset and context telemetry depend on the client; this guidance does not install a monitor or claim automatic restart.

## 05 / What is available today

The repository contains 19 contracts, 19 skill entries per client, references, templates, and license notices. Static checks cover metadata, parity, and local resources. The accepted [documentary Codex scope](docs/plans/EXECUTION-STATE.md#client-validation-status) recorded discovery, workflow, and a checkpoint retest; its historical failures and limits remain visible. Claude Code validation was deferred for lack of access.

The application scenarios on this page illustrate the contracts. The web profile was accepted only within the documented [FRIDAY-012 scope](docs/validation/FRIDAY-012-web-profile.md). [FRIDAY-013](docs/validation/FRIDAY-013-acceptance.md) accepted a local NestJS/PostgreSQL combination: migration run/revert and HTTP/persistence tests passed with PostgreSQL **18.6**. FRIDAY-014 exercised NestJS/Mongoose with MongoDB **8.0.34** and passed local integrated checks; an independent follow-up approved the fixes, and HIL 3 accepted only the observed local scope. See its [report](docs/validation/FRIDAY-014-nest-mongodb-profile.md), [logs](docs/validation/evidence/FRIDAY-014-mongodb-profile/README.md), and [acceptance](docs/validation/FRIDAY-014-acceptance.md).

[FRIDAY-015](docs/validation/FRIDAY-015-expo-mobile-profile.md) accepted the observed Expo/React Native scope in a local Android 17 arm64 AVD: build, interaction, and persistence after restart were observed. Its independent follow-up approved fixes with notes without rerunning the AVD; see the [acceptance](docs/validation/FRIDAY-015-acceptance.md). [FRIDAY-016](docs/validation/FRIDAY-016-android-native-profile.md) received HIL 3 only for the Kotlin/Jetpack Compose fixture in a local Android 17 arm64 AVD: build, two unit tests, three Compose tests, and visual inspection passed; a clean copy repeated offline checks with cache. See the [acceptance](docs/validation/FRIDAY-016-acceptance.md). iOS remains without practical validation; the installer platform matrix received acceptance only for its documented local macOS/Linux Docker scope.

The [local installer CLI](installer/README.md) was accepted in macOS temporary directories in FRIDAY-017, with its [final independent review](docs/validation/evidence/FRIDAY-017-installer-cli/review-independent-03.md) approved with notes. See the [report](docs/validation/FRIDAY-017-installer-cli.md) and [acceptance](docs/validation/FRIDAY-017-acceptance.md). Later Linux Docker checks under FRIDAY-018 received [acceptance](docs/validation/FRIDAY-018-acceptance.md) only within their documented local scope. Windows, native Linux x64, real-client use, and release require their own evidence. The [FRIDAY-020 language migration](docs/plans/completed/FRIDAY-020-language-migration.md) received [final acceptance](docs/validation/FRIDAY-020-acceptance.md) within its documented scope.

Current documentation pairs and translation status are listed in the [language index](docs/en/README.md).

| Document | What it contains |
| --- | --- |
| [Skills](docs/en/skills.md) and [catalog](skills/core/catalog.md) | Organization, contracts, and dependencies |
| [Kit specification](docs/en/research/KIT-SPECIFICATION.md) | Approved design and implementation sequence |
| [Sources and definitions](docs/en/research/SOURCES.md) | Decisions, references, and conditional profiles |
| [Content checks](docs/validation/FRIDAY-004-content-checks.md) | Static evidence and its limits |
| [Technical profiles](docs/en/research/TECHNICAL-PROFILES.md) | Conditional combinations and FRIDAY-012/013 evidence, with limits |
| [Client validation](docs/plans/EXECUTION-STATE.md#client-validation-status) | FRIDAY-008 progress and limitations |
| [Execution state](docs/plans/EXECUTION-STATE.md) | Durable progress and next step |

## Sources and license

FRIDAY adapts the discovery/bootstrap intent and this README's visual organization from [vibe-coding-toolkit](https://github.com/soumatheusgomes/vibe-coding-toolkit), and the SDD, HIL, review, and resumption workflow from [agents-instructions](https://github.com/ColibriAgile/agents-instructions). Original content is under [MIT](LICENSE), with applicable upstream notices preserved. Revisions, adaptations, attribution, and notices are tracked in [source records](docs/en/research/SOURCES.md) and [content provenance](docs/en/research/CONTENT-PROVENANCE.md). The diagrams are original; the [editorial reference](docs/assets/readme/README.md) records the consulted revision and adaptation limits.

## Why FRIDAY?

The name pays tribute to Tony Stark's F.R.I.D.A.Y., which replaced J.A.R.V.I.S. in the films. It also recalls “girl Friday,” a versatile assistant. The literary origin is Friday in Daniel Defoe's *Robinson Crusoe* (1719); the later English idioms have different recorded histories. See the [source notes](docs/en/research/SOURCES.md#fontes-da-homenagem).

**HIL — Human-in-the-Loop** means a person approves the decisions that guide the agent's work. When approval is needed, the agent presents a concrete proposal and options, then waits before doing the work that depends on that decision.

**Example:** for the bicycle workshop scheduler, you approve scheduling as the first delivery, without payments. The agent presents the solution and tasks for that scope. With your approval, it implements and checks the result. After review, it shows the outcome and limits for you to accept or request changes.

In FRIDAY, HIL 0 sets the amount of planning; HIL 1 approves what to build; HIL 2 approves the solution and its execution; HIL 3 accepts the reviewed delivery. The chosen workflow level organizes these decisions. Within already approved content and scope, the agent resolves routine details and continues.
