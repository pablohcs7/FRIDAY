# friday-flow

## Trigger

Guide or resume a FRIDAY delivery across phases using existing state and gates. Use the phase skill for an isolated artifact.

- Positive example: “Resume the delivery and continue with the next authorized phase.”
- Outside this contract: “Write only the PRD for this change.”

## Inputs and ownership

An unambiguous request or delivery ID, local instructions, existing sources, and authorized scope.

Own the workflow index, decisions and gates, phase selection, and next action. The coordinator maintains checkpoint and decisions; each phase owns its artifact.

## Procedure

1. Reconcile the root, instructions, destination map, actual state, and authorization. If a checkpoint exists, follow selective recovery before choosing a phase. If the delivery cannot be identified, ask only for the fact needed to locate it.
2. Without a decided process level, route to triage. Use discover for an uncertain idea and plan-product for a broad request. New products may use bootstrap; existing projects may use adopt, always within scope and gates. Do not repeat a valid prior decision.
3. For SDD: specify-product → HIL 1 → design-solution and plan-tasks → HIL 2 → run-tasks/execute-task → applicable visual verification → review → accept/HIL 3. Focused permits an equivalent short contract; lean permits a combined package. Concept-design adds concept and review-design at the points defined in HIL.
4. An actionable review leads to plan-fixes → applicable execution HIL → apply-fixes → another independent review. Use plan-refactor for refactoring and plan-remediation for audit findings. Record human selection of optional paths. Do not treat a favorable review as HIL 3.
5. Before each branch, check that the capability is available or that a valid existing artifact satisfies the input. A missing phase blocks only dependent creation or update; report the required ID and how to route work to a suitable session or capability. Do not simulate a skill, lens, approval, or installation.
6. Integrate handoffs and evidence from their owners before updating the index. Do not advance merely because a file moved. While awaiting a gate, record `waiting_hil` and the concrete decision package. When pausing, reconcile writers and processes; do not stop on a snapshot alone.

At phase and unit boundaries, follow context continuity in state and recovery when the host exposes a relevant signal. Prepare a verified handoff and offer a session choice when warranted; preserve pending decisions and continue authorized independent work where appropriate. Do not invent context measurements or automatic session capabilities.

Across handoffs, track material unresolved product questions and their dependencies. Route each to a human decision before a downstream choice would silently settle it. A gate approval covers the concrete package presented; it does not fill in an ambiguity that was not made clear. Preserve unaffected decisions and reopen only the affected scope when the human corrects the intended outcome.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

- Request without a level: `friday-triage`.
- Idea or concept: `friday-discover`.
- Broad scope: `friday-plan-product`.
- New foundation: `friday-bootstrap`.
- Existing-project adoption: `friday-adopt`.
- Product: `friday-specify-product`.
- Solution: `friday-design-solution`.
- Design lenses: `friday-review-design`.
- Plan: `friday-plan-tasks`.
- Execution: `friday-run-tasks`.
- Review: `friday-review`.
- Plan fixes: `friday-plan-fixes`.
- Apply fixes: `friday-apply-fixes`.
- Refactor: `friday-plan-refactor`.
- Audit: `friday-plan-remediation`.
- Save/load: `friday-checkpoint`.
- Acceptance: `friday-accept`.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer installation of tools or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [decisions.md](../templates/decisions.md).
- [checkpoint.example.json](../templates/checkpoint.example.json) is a documentary example, not an executable schema or helper.

## Acceptance and handoff

The phase and next action match current sources and human authorization. Every open item has a destination; the index does not invent progress.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
