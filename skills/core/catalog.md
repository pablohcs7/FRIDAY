# FRIDAY content catalog

> Content revision 2 · FRIDAY-004 + FRIDAY-005 license · 2026-11-07. Local content; client discovery is not established.

## Using the catalog

The IDs below identify contracts and content entries. Each client has a separate adapter; a bundle makes capabilities available but does not choose a process level or authorize execution. Local resources travel with each skill; none requires an upstream clone.

`requires` lists capabilities needed while executing a contract; `requiresWhen` applies to a conditional branch. Existing valid sources can satisfy inputs without the skill that produced them; a missing skill blocks only dependent creation or updates. Local resources are required but are not additional skills. Report a missing capability by ID and next step without simulating invocation or inferring installation.

The local installer resolves transitive dependencies and detects cycles before copying. This table documents the graph, including conditional edges. Installer implementation and its validation scope are recorded separately.

## Contracts and dependencies

| ID | Core contract | requires | requiresWhen — branch: capability |
| --- | --- | --- | --- |
| `friday-flow` | [friday-flow](contracts/friday-flow.md) | — | request without a level: `friday-triage`; idea/concept: `friday-discover`; broad scope: `friday-plan-product`; new foundation: `friday-bootstrap`; existing-project adoption: `friday-adopt`; product: `friday-specify-product`; solution: `friday-design-solution`; design lenses: `friday-review-design`; plan: `friday-plan-tasks`; execution: `friday-run-tasks`; review: `friday-review`; plan fixes: `friday-plan-fixes`; apply fixes: `friday-apply-fixes`; refactor: `friday-plan-refactor`; audit: `friday-plan-remediation`; save/load: `friday-checkpoint`; acceptance: `friday-accept` |
| `friday-triage` | [friday-triage](contracts/friday-triage.md) | — | — |
| `friday-discover` | [friday-discover](contracts/friday-discover.md) | — | decompose broad product: `friday-plan-product`; draft PRD: `friday-specify-product` |
| `friday-plan-product` | [friday-plan-product](contracts/friday-plan-product.md) | — | create/update slice PRDs: `friday-specify-product` |
| `friday-bootstrap` | [friday-bootstrap](contracts/friday-bootstrap.md) | — | draft missing product: `friday-specify-product`; draft missing solution: `friday-design-solution`; plan missing units: `friday-plan-tasks`; review foundation: `friday-review` |
| `friday-adopt` | [friday-adopt](contracts/friday-adopt.md) | — | draft adoption product: `friday-specify-product`; plan dependent solution: `friday-design-solution`; plan dependent execution: `friday-plan-tasks` |
| `friday-specify-product` | [friday-specify-product](contracts/friday-specify-product.md) | — | in-depth product review: `friday-review-design`; approved PRD solution: `friday-design-solution` |
| `friday-design-solution` | [friday-design-solution](contracts/friday-design-solution.md) | — | DAG and task contracts: `friday-plan-tasks`; in-depth design review: `friday-review-design` |
| `friday-review-design` | [friday-review-design](contracts/friday-review-design.md) | — | — |
| `friday-plan-tasks` | [friday-plan-tasks](contracts/friday-plan-tasks.md) | — | execute authorized plan: `friday-run-tasks` |
| `friday-run-tasks` | [friday-run-tasks](contracts/friday-run-tasks.md) | `friday-execute-task` | overall review after completion: `friday-review`; save/load context: `friday-checkpoint` |
| `friday-execute-task` | [friday-execute-task](contracts/friday-execute-task.md) | — | — |
| `friday-review` | [friday-review](contracts/friday-review.md) | — | — |
| `friday-plan-fixes` | [friday-plan-fixes](contracts/friday-plan-fixes.md) | — | execute authorized fixes: `friday-apply-fixes` |
| `friday-apply-fixes` | [friday-apply-fixes](contracts/friday-apply-fixes.md) | `friday-run-tasks`, `friday-execute-task` | issue another review: `friday-review` |
| `friday-plan-refactor` | [friday-plan-refactor](contracts/friday-plan-refactor.md) | — | tasks for the proposed solution: `friday-plan-tasks` |
| `friday-plan-remediation` | [friday-plan-remediation](contracts/friday-plan-remediation.md) | — | new feature: `friday-specify-product`; structural change: `friday-plan-refactor`; review findings for correction: `friday-plan-fixes` |
| `friday-checkpoint` | [friday-checkpoint](contracts/friday-checkpoint.md) | — | — |
| `friday-accept` | [friday-accept](contracts/friday-accept.md) | — | — |

## Bundles

| Bundle | Direct content | Conditional use |
| --- | --- | --- |
| `workflow` | `friday-flow`, `friday-triage`, `friday-specify-product`, `friday-design-solution`, `friday-plan-tasks`, `friday-run-tasks`, `friday-execute-task`, `friday-review`, `friday-plan-fixes`, `friday-apply-fixes`, `friday-checkpoint`, `friday-accept` | Complete basic workflow. |
| `product` | `friday-discover`, `friday-plan-product`, `friday-bootstrap`, `friday-adopt` | Workflow artifacts and capabilities as the branch requires; isolated discovery or planning does not require execution. |
| `maintenance` | `friday-plan-refactor`, `friday-plan-remediation` | Workflow artifacts and capabilities as the branch requires; isolated discovery or planning does not require execution. |
| `design` | `friday-review-design` | Workflow artifacts and capabilities as the branch requires; isolated discovery or planning does not require execution. |
| `full` | Union of four bundles: 19 unique IDs per client. | No application libraries installed. |

## Authorship, parity, and limits

The core is the authoring source; each adapter contains a local contract copy and only referenced resources. After changing the core, reconcile both adapters and repeat parity checks. No maintained automatic generation exists. Shared metadata is limited to `name` and `description`; host-specific instructions live in the entry outside the contract.

Execution dependencies do not grant delegation. Without authorized independent contexts, prepare a package for another session. Client, UI/profile, and installer criteria require their own checks.

[Content provenance](../../docs/research/CONTENT-PROVENANCE.md) records source revisions, adaptations, and applicable notices. The maintainer explicitly chose MIT for original content in FRIDAY-005; the [FRIDAY notice](notices/FRIDAY-MIT.txt) accompanies each adapter. Upstream notices cover their respective portions and remain intact. Publication does not establish client support.
