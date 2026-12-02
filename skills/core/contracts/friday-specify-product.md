# friday-specify-product

## Trigger

Create or update a PRD with requirements and acceptance for a bounded delivery. Architecture and tasks belong to technical phases.

- Positive example: “Write this delivery's PRD with RF/RNF/US and acceptance.”
- Outside this contract: “Choose the architecture and implement the tasks.”

## Inputs and ownership

Request or brief, evidence, slice, decisions, and any existing PRD.

Own `prd.md` with stable obligations, journeys, acceptance, boundaries, assumptions, and a HIL 1 package.

## Procedure

1. Identify the delivery, destination map, and authorized create/update operation. Preserve the existing PRD and IDs; an approved brief is an input, not a competing product document.
2. Map the problem, users, journeys, RF/RNF/US, edge cases, accessibility, metrics, and relevant constraints. Use user or organization sources for internal rules without inventing norms.
3. Reconcile every brief or slice obligation to a requirement or explicit destination. Separate fact, assumption, decision, and out-of-scope work; do not design architecture or a DAG.
4. At concept-design level, route product review with two independent lenses before HIL 1. Without the capability, prepare a package for a new session and keep the limitation explicit.
5. Prepare the PRD and acceptance for HIL 1; send the proposal to the decision coordinator. A material change to an approved PRD invalidates affected derivatives and requires renewed acceptance only for that part.

Before HIL 1, reconcile material open questions from discovery, including expected delivery form and device capabilities when relevant. Explain unresolved questions and their consequences in the package; do not replace an unanswered product preference with a technical proxy such as viewport size. Obtain an explicit decision before accepting an assumption that would materially constrain the product. Record the answer and its source, or leave the dependent decision pending.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

- In-depth product review: `friday-review-design`.
- Solution for an approved PRD: `friday-design-solution`.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [prd.md](../templates/prd.md).

## Acceptance and handoff

Every obligation is covered or explicitly pending, criteria are observable, IDs are preserved, and HIL 1 is valid before dependent execution.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
