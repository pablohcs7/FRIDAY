# friday-accept

## Trigger

Prepare the final package and obtain human acceptance of a reviewed delivery. Closure does not authorize commit, publication, or deployment.

- Positive example: “Prepare final acceptance with the review, evidence, and open items.”
- Outside this contract: “Push and publish because tests passed.”

## Inputs and ownership

Matching product and solution, current review, integrated checks, decisions, and applicable visual or manual verification.

Own the acceptance package, HIL 3 decision, and route to closure and archiving after valid approval.

## Procedure

1. Reconcile obligations and evidence against the current target, including configuration, environment, and review. A later change invalidates the affected part; status and a moved task are insufficient.
2. Check the verdict and independence required by the level and contract. Review applicable visual/manual checks, limits, and open items. An essential obligation prevents closure even when described as an accepted risk.
3. Present optional items with impact and effort for a human choice of correction or acceptance as pending. Do not use a qualification to bypass a requirement, security obligation, or unvalidated essential environment.
4. Prepare a concrete package with outcome, sources/hashes, review/evidence, and continuity. Ask for HIL 3 only if no prior response remains valid for the same content and scope; without a response retain `waiting_hil`.
5. After valid acceptance, hand the decision to the coordinator to update state, archive the plan, and preserve contracts, reviews, and history. Closure itself does not create publication, commit, push, or deployment.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [acceptance.md](../templates/acceptance.md).

## Acceptance and handoff

No blocking obligation remains open and the current HIL 3 decision is recorded. Without a response, the delivery waits and the plan is not archived as complete.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
