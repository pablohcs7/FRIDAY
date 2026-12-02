# friday-plan-tasks

## Trigger

Decompose a PRD and TechSpec into a DAG and executable task contracts. Execution of the approved plan belongs to run-tasks.

- Positive example: “Turn this solution into tasks with dependencies and checks.”
- Outside this contract: “Execute an already approved task now.”

## Inputs and ownership

PRD, TechSpec, decisions and risks, and existing plans or handoffs.

Own `tasks.md` as the single manifest, contracts in `tasks/active`, and the HIL 2 package, without implementing.

## Procedure

1. Read stable sources and inventory active/completed tasks, IDs, and evidence. Preserve manual files, handoffs, and the highest existing ID; do not recreate a completed task for new scope.
2. Map every obligation, decision, risk, and test to a unit or destination. For a legacy source without an ID, record a local identifier and origin without rewriting someone else's document.
3. Plan slices with reviewable outcomes, assigned files, dependencies, and validation in the same unit. Check the DAG for cycles, orphans, and collisions; serial execution is sufficient.
4. Specify authorized effects, out-of-scope work, prerequisites, actual commands, and acceptance evidence. A missing environment is an open item with affected tasks, not a fictitiously executable task.
5. Present the coverage matrix and concrete TechSpec, DAG, and tasks for HIL 2. Writing the plan does not authorize its author to implement; preserve unchanged prior approval.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

- Execute an authorized plan: `friday-run-tasks`.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [tasks.md](../templates/tasks.md).
- [task.md](../templates/task.md).

## Acceptance and handoff

Coverage has no orphan or cycle, task responsibilities and boundaries are clear, commands and environment are verifiable or blockers are explicit, and HIL 2 receives a complete package.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
