# friday-plan-product

## Trigger

Decompose a broad outcome into slices with acceptance and dependencies before PRDs. Use specify-product for a single PRD that needs no slicing.

- Positive example: “Organize this product into cohesive deliveries before writing PRDs.”
- Outside this contract: “Detail only the requirements of an already bounded delivery.”

## Inputs and ownership

Vision, brief, or broad request; outcomes, constraints, decisions, and existing slices.

Own a slice map, criteria, a delivery DAG, and destinations for obligations, with human choice of material slicing.

## Procedure

1. Inventory obligations and sources; reuse existing IDs and destinations. An incomplete source is an open item, not an invented requirement.
2. Propose slices with one verifiable main outcome, cohesion, and explicit dependencies. A simple product may have one slice; do not create an artificial roadmap.
3. Map every obligation to a slice, deferral, or explicit out-of-scope decision. Check the graph for cycles, coverage, priorities, and workstreams that can proceed independently.
4. Present slicing options and effects; preserve a valid prior choice. Obtain the material decision before writing dependent PRDs.
5. Route each selected slice to specify-product without implementing or reopening a completed delivery because of new scope.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

- Create or update slice PRDs: `friday-specify-product`.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [product-plan.md](../templates/product-plan.md).

## Acceptance and handoff

Every obligation has a destination, the DAG is acyclic, and slices have outcome, acceptance, and a traceable decision.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
