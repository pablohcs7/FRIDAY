# friday-apply-fixes

## Trigger

Apply already planned and authorized fixes, integrate evidence, and route to another independent review. Do not create or reclassify findings.

- Positive example: “Apply the approved correction tasks for this review.”
- Outside this contract: “Invent fixes for optional improvements nobody selected.”

## Inputs and ownership

Correction plan, exact review, current scope and authorization, and dependencies.

Own corrections, integrated evidence and handoffs, and the package for a new independent review. Findings do not close because a file moved.

## Procedure

1. Check review identity, canonical correction plan, human selection of optional items, and valid authorization. A missing source blocks dependent work without modifying the verdict.
2. Use run-tasks and execute-task for serial unit control and evidence integration. If these required capabilities are absent, report them; do not duplicate a competing coordinator.
3. Preserve traceability from review path and finding ID to task, change, and verification. Address causes and integrated effects while preserving preexisting failures and pending obligations.
4. On completion, prepare a new review package with current target, hashes, and evidence for `friday-review` in a context that did not write the fixes. Without an authorized context, leave the package for another session.
5. Preserve reports and counters. A recurring cause is a reopened finding. Two rounds without progress go to exception; do not close a finding or delivery merely by moving a task, approving your own code, or reaching a ceiling.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it. This capability requires `friday-run-tasks` and `friday-execute-task`.

- Another review: `friday-review`.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [task.md](../templates/task.md).

## Acceptance and handoff

Authorized fixes and evidence are integrated, causes link to findings, and a new independent review is routed. Closure still depends on valid verdicts and gates.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
