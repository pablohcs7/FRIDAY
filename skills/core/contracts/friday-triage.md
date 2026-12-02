# friday-triage

## Trigger

Recommend and record the process level for a new change, fix, or refactor request. Resumption with a valid level belongs to the flow coordinator.

- Positive example: “Does this request need a complete workflow or a focused adjustment?”
- Outside this contract: “Resume a delivery with an unchanged, approved process level.”

## Inputs and ownership

A comprehensible request, local instructions, and a short inspection. An issue key without a description is insufficient.

Produce sourced signals, a recommendation of focused/lean/complete/concept-design, and a HIL 0 decision package or record.

## Procedure

1. Inspect only what is needed to identify the intended result, affected files or modules, contracts, data, and reversibility. Do not build or conduct a broad audit merely to choose a process level.
2. Apply the level rubric in the HIL reference. Classify signals with evidence, unknowns, and consequences. A critical area, public contract, or open material decision points to complete. Concept-design depends on the specified uncertainty signals, not high risk alone.
3. Present the recommended level, effort, alternatives, and availability of independent lenses where relevant. Do not impose a roadmap or stack to finish triage.
4. Obtain HIL 0 unless an explicit prior human decision remains valid for the same request and scope. Prepare the record for the decision coordinator; do not write the global index unless that is your responsibility.
5. Keep a missing source marked unknown. Ask only for information that changes the level or acceptance, and route to the next capability without inventing a requirement or approval.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer installation of tools or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [decisions.md](../templates/decisions.md).

## Acceptance and handoff

The level is chosen by a human or supported by proven prior authorization. Signals and scope are documented; execution is not authorized by inference.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
