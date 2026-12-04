# friday-run-tasks

## Trigger

Coordinate a DAG and execute an authorized task sequence with one executor per unit. Use execute-task for one exact task.

- Positive example: “Execute the authorized plan and continue among eligible tasks.”
- Outside this contract: “Draft a new, unapproved implementation plan.”

## Inputs and ownership

Valid plan and HIL 2, current state, dependencies, and evidence-backed handoffs.

Own eligible selection, updated manifest and DAG, evidence integration, and task moves. The flow coordinator receives an index update.

## Procedure

1. Reconcile plan, local changes, sources and hashes, authorization, and actual state; a file in completed is not proof. Maintain one DAG source and one writer per unit.
2. Select a pending task with proven completed dependencies and no file or process collision. A blocker permits only already authorized independent work; do not expand the plan to avoid waiting.
3. Use `friday-execute-task` for one unit at a time with exact contract, files, and sources. Without that capability, block execution and report the needed ID; do not simulate implementation or handoff. Delegate only with authorization and support.
4. Check results and integrated evidence before marking completion or moving a task. The executor does not change the DAG; this coordinator integrates status and informs the checkpoint owner.
5. Continue among eligible tasks within the caller's limit. For a single-task request, return after its integration. On plan completion, prepare independent review and applicable visual verification without accepting your own work.
6. Failures or two rounds without progress require diagnosis or exception. Pausing requires writer/process reconciliation and a consistent checkpoint; an inaccessible handle does not prove completion.

Between task units and before large dependent work, check available host signals and apply context continuity in state and recovery. Preserve a partial unit at a consistent point if an urgent host signal prevents completion; the task remains incomplete until its evidence is integrated. Do not manufacture a usage percentage or interrupt a running writer without reconciling its state.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it. This capability requires `friday-execute-task`.

- Overall review after completion: `friday-review`.
- Save/load context: `friday-checkpoint`.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [tasks.md](../templates/tasks.md).

## Acceptance and handoff

Every completion has evidence and satisfied dependencies; DAG and moves are reconciled without false completion from a file or count.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
