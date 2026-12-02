# friday-design-solution

## Trigger

Design a TechSpec traceable to an approved PRD and current code. Task decomposition belongs to plan-tasks; implementation requires authorization.

- Positive example: “Design the technical solution for this approved PRD.”
- Outside this contract: “Create new product requirements without validating the slice.”

## Inputs and ownership

Approved PRD, decisions, current contracts and code, constraints, and applicable profiles.

Own `techspec.md` with decisions and alternatives, components, contracts and data, tests, risks, observability, and relevant rollout.

## Procedure

1. Check the PRD, planning authorization, current code, and any prior TechSpec. Preserve IDs; a historical plan for another feature does not prove implemented behavior.
2. Map every obligation to a technical consequence, component or interface, and verification. Inspect affected callers, data, errors, concurrency, and configuration; choose the smallest coherent change.
3. Reuse architecture and UI and select conditional profiles with reasons and versions. Consult official documentation for APIs and compatibility; an unexecuted candidate is not a proven integration.
4. Document real alternatives, material impacts, security, migrations, and reversal. Bring an open material decision to the human with a proposal; without a credential or service, record the missing scenario and evidence.
5. Define actual commands or blockers, baseline, and proportional tests, including applicable visual/manual checks. At concept-design level, detail changes by file and route a design review with tasks.
6. Route to plan-tasks. HIL 2 receives a concrete TechSpec, DAG, and tasks. Do not implement or treat a standalone technical document as execution authorization.

Before selecting a platform or profile, reconcile the product's expected delivery form, devices, installation and relevant capabilities against the brief, PRD and decisions. If a material preference is missing or ambiguous, present concrete alternatives and consequences to the human and wait for the decision before committing dependent work. A product approval or absence of a stated native requirement does not itself select a browser application. Include the selected delivery form and practical user experience in the HIL 2 summary.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

- DAG and task contracts: `friday-plan-tasks`.
- In-depth design review: `friday-review-design`.

If a necessary source, capability, authorization, or environment is missing, record exactly what is missing, the dependent work, and the next possible action. Do not infer tool installation or client configuration, and do not fabricate evidence. Preserve independent authorized work.

## Contextual references

- For level selection, valid prior authorization, or a human decision: [hil.md](../references/hil.md).
- For destinations, ownership, state, or resumption: [state-and-recovery.md](../references/state-and-recovery.md).
- For profile selection, validation, verdicts, or independent contexts and lenses: [quality-and-independence.md](../references/quality-and-independence.md).
- Only when TypeScript, web, forms, backend, or data is in scope: [profile catalog](../profiles/catalog.md); load only applicable profiles. Reuse the consuming project's stack and do not treat fixtures as universal defaults.
- When the contract chooses a NestJS API with MongoDB/Mongoose documents: also load [mongodb-mongoose](../profiles/mongodb-mongoose.md) with `nestjs-api`; do not assume fixture persistence or topology in consuming projects.
- For Expo/React Native, load [expo-mobile](../profiles/expo-mobile.md); check SDK, native modules, and target platform without inferring web UI or Kotlin.
- For native Kotlin/Jetpack Compose Android, load [android-native](../profiles/android-native.md); check Gradle, AGP, Kotlin, and SDK without inferring Expo or web UI.

## Supporting outputs

Adapt only necessary templates, respecting manual files and existing conventions. Do not create placeholders in the consuming project.

- [techspec.md](../templates/techspec.md).

## Acceptance and handoff

The PRD is fully covered, dependencies and effects are clear, tests have commands and environment or explicit blockers, and material decisions are resolved before execution.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
