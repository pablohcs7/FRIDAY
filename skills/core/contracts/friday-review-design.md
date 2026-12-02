# friday-review-design

## Trigger

Assess clarity and coherence of a brief, PRD, or TechSpec/tasks through independent lenses before implementation. Use review for delivered code.

- Positive example: “Test whether this PRD and TechSpec make sense to a new reader.”
- Outside this contract: “Correct the code while issuing the delivery verdict.”

## Inputs and ownership

A bounded product, design, or concept package; permitted sources, hashes, required lenses, and round state.

Own a new report per round with paraphrases, findings and destinations, independence, sources, and convergence. Author resolution stays separate.

## Procedure

1. Fix the package and scope: product has two lenses, design five, and concept six when discovery requests it. Apply roles and criteria from quality and independence.
2. Confirm an authorized available independent context. Otherwise prepare a package for a new session and record the open item; do not simulate Goldfish by persona or give the lenses the author's conversation or justification.
3. Record before/after hashes and each lens's sources. Target changes invalidate affected assessment. Collect paraphrases and findings with severity, evidence, identity, and destination without editing the target in the verdict.
4. Route separate resolution to the author: contest only with accessible proof, escalate when a source is absent or the approved product changes, correct with a concrete edit, and decline only an optional minor item. Do not reclassify a finding to obtain convergence.
5. Judge a clean round before fixes: product needs one within two; design needs two consecutive within three. A missing lens never counts as clean. A ceiling or reopened finding goes to HIL with edits and cost, without automatic re-audit.
6. Preserve issued reports and communicate which gates can proceed. A material PRD change requires reconciliation and approval and invalidates affected derivatives.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [design-review.md](../templates/design-review.md).

## Acceptance and handoff

Required lenses run with independence and sources, or their limitation reaches the gate. Convergence is demonstrated without treating a ceiling as approval.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
