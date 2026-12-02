# friday-discover

## Trigger

Develop a problem, idea, or concept into a brief before the PRD, including lenses when the process level requires them. Use review-design for an existing specification.

- Positive example: “Turn this idea into a brief with hypotheses and options.”
- Outside this contract: “Review the clarity of this already written PRD.”

## Inputs and ownership

Problem, audience, context, constraints, available evidence, and existing code where relevant.

Own a brief with vision, hypothesis, options, questions, and decisions; evidence from applicable lenses and routing to product work.

## Procedure

1. Discuss the need, current use, outcome, and constraints; inspect local evidence before assuming a new product. Separate fact, assumption, and decision. If external research is absent, identify assumptions.
2. Compare doing nothing, reuse, and reduced scope; record product and technical alternatives separately. Do not choose technology as a substitute for discovery.
3. For simple discovery, produce a proportional brief. On the concept-design branch, prepare hypothesis and options for Hypothesis HIL; only after human anchoring, organize the six concept lenses described in quality and independence.
4. Give lenses a bounded package without the author's conversation or justification; record sources/hashes, results, and failures. Without an authorized available independent context, prepare a package for another session and bring the limit to the gate; do not claim lenses were run.
5. Consolidate questions with proposed answers, tradeoffs, and changes; present Brief HIL where applicable. Preserve brief state and prior decisions; material disagreement goes to the human.
6. Route obligations and rejected alternatives to the PRD and solution, preserving IDs and traceability. A brief does not authorize implementation.

For a new or materially uncertain product, conduct a proportional interview in rounds. Inspect available sources for facts first; do not ask the human to supply facts the agent can establish. Separate human preferences from assumptions. Ask independent questions together when useful, then wait for explicit answers before asking questions that depend on them. Explore concrete consequences and alternatives, summarize the resulting understanding, and record unresolved material questions with their impact and destination. Avoid reopening valid decisions.

When relevant, clarify the user's expected form of delivery and operating context: for example, an installable mobile app, a browser site, or another form; target devices and operating systems; access to camera, offline behavior, sharing and distribution. Do not equate use on a phone, viewport size, or a missing native requirement with a decision for web or native. Ask only questions that can change the product or solution.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

- Decompose a broad product: `friday-plan-product`.
- Draft a PRD: `friday-specify-product`.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [brief.md](../templates/brief.md).

## Acceptance and handoff

The brief supports the slice with explicit hypotheses and limits; branch gates are complete or remain pending without fabricated independence.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
