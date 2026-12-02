# friday-plan-refactor

## Trigger

Plan a behavior-preserving structural change with a baseline, R-IDs, and a safety net. Do not implement the refactor or add a feature.

- Positive example: “Plan a refactor of this module without changing public behavior.”
- Outside this contract: “Rewrite the product and add new flows without scope.”

## Inputs and ownership

Exact target, current behavior, motivation, boundaries, and code/test evidence.

Own a refactoring PRD and TechSpec with R-IDs, baseline, measurable structural improvement, validation, sequence, and rollback.

## Procedure

1. Identify target and operation and preserve prior documents and IDs. Inspect inputs, outputs, errors, effects, callers, persistence, and edge cases. Plans from another delivery do not describe current runtime.
2. Number behaviors R-01 onward with source and check. Separate intent, apparent defect, and requested change; a gap that changes acceptance goes to the human.
3. Plan characterization where protection is missing; a baseline or snapshot requires review of the captured behavior. Sequence the safety net before mutation and reversible slices before irreversible risk.
4. Describe measurable structural improvement, contracts that remain, applicable data and migrations, and rollback. Reuse PRD and TechSpec with a refactoring section, without new features or a full rewrite by preference.
5. Prepare product and solution for applicable gates and route to plan-tasks after necessary decisions. Planning does not implement; a critical gap remains an explicit blocker.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

- Tasks for an authorizable solution: `friday-plan-tasks`.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [prd.md](../templates/prd.md).
- [techspec.md](../templates/techspec.md).

## Acceptance and handoff

Every in-scope behavior has an R-ID, source, and protection or open item. Structural improvement is verifiable without feature expansion, and execution remains subject to authorization.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
