# friday-plan-remediation

## Trigger

Turn an evidence-backed audit report into reviewable workstreams and destinations. No particular audit tool or automatic implementation is required.

- Positive example: “Plan workstreams from this audit report.”
- Outside this contract: “Run a new audit and automatically fix everything.”

## Inputs and ownership

An identifiable report with source and evidence, current code, and authorization to plan.

Own a finding map, workstreams or routes and destinations, human selection, and contracts for approved workstreams.

## Procedure

1. Fix the exact report and version or hash; ambiguity requires a choice. A missing report blocks planning from that source; do not infer execution of an external audit tool.
2. Recheck evidence against current code and configuration while preserving the report. Classify every finding with source identity, current state, impact, dependencies, and destination.
3. Propose coherent workstreams: new feature, refactoring, correction, or deferral. Avoid duplicating existing tasks or plans; check dependencies for cycles and collisions.
4. Present priorities, effects, and alternatives for human selection of workstreams. Approved and deferred workstreams remain explicit; authorization to plan does not authorize implementation.
5. Route each selected path to appropriate product, solution, task, or correction capabilities. A missing source, skill, or environment remains an open item for that branch; do not invent success or approval.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

- New feature: `friday-specify-product`.
- Structural change: `friday-plan-refactor`.
- Review findings for correction: `friday-plan-fixes`.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [remediation.md](../templates/remediation.md).

## Acceptance and handoff

Every finding is classified and rechecked, workstream and destination are explicit, the human chooses scope, and nothing is implemented automatically.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
