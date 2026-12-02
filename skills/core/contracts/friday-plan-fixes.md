# friday-plan-fixes

## Trigger

Turn findings from one exact review into traceable correction tasks. Do not apply fixes or retroactively change the verdict.

- Positive example: “Plan fixes for the findings in this specific review.”
- Outside this contract: “Fix the code and declare the findings closed now.”

## Inputs and ownership

An exact immutable review, current findings, relevant code and contracts, and human selection of optional items.

Own correction tasks and a DAG integrated into the canonical manifest, linked to review path and finding ID.

## Procedure

1. Identify one review by path and ID; multiple candidates require a choice. Preserve the issued report and composite finding identities.
2. Classify each item as actionable, informational, proven resolved, or pending. Recognize duplicates by identity and cause; unknown status permits only explicit actionable work. Optional items require human selection.
3. Recheck evidence against current state and give every item a destination. Group a common cause only when it yields a reviewable outcome. Do not reclassify the verdict or edit the report to remove a finding.
4. Write tasks with files, outcome, tests and prerequisites, and a local correction DAG integrated into the delivery's single source. Reuse existing IDs and handoffs; do not create a competing plan.
5. Prepare applicable execution authorization with effects and scope. Planning does not apply a fix; route to apply-fixes only after valid authorization.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

- Execute authorized fixes: `friday-apply-fixes`.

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

Every actionable finding has a destination without duplication, optional items are selected, the DAG is acyclic, the verdict is preserved, and execution remains subject to its gate.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
