# friday-execute-task

## Trigger

Implement one exact task with valid scope and authorization, recording validation and handoff. Do not manage the DAG or approve the delivery.

- Positive example: “Execute only T-03 under its contract and assigned files.”
- Outside this contract: “Choose new workstreams and change every plan dependency.”

## Inputs and ownership

An unambiguous task, applicable sources, proven dependencies, authorization, and writing scope.

Own assigned artifacts and code, proportional checks, and a handoff in the task. Do not change the global DAG or checkpoint.

## Procedure

1. Identify one exact task and current sources, including an equivalent short contract where the process level permits it. Ambiguity or a missing source/dependency blocks that unit; reopen a completed task only with cause and authorization.
2. Check local instructions, files and manual work, callers, and relevant tests. Preserve preexisting changes. Map each criterion to the implementation point and necessary evidence.
3. Make the smallest coherent change in assigned files. Resolve reversible local details autonomously; a material product, contract, data, architecture, or infrastructure change goes to a gate with a concrete proposal.
4. Run checks corresponding to the change and record command, environment, result, and failures. A missing tool or service leaves the obligation pending with error, command, and impact; do not mark an unrun test as passed.
5. Update affected durable documentation within scope and write the handoff, including partial work, risks, active resources, and next action. Return to the coordinator for integration; do not move tasks, change the global DAG, or self-accept.

## Capabilities and missing resources

Use this contract's local resources and verified inputs. An existing valid artifact can satisfy an input without recreating the skill that produced it.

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

- [task.md](../templates/task.md).

## Acceptance and handoff

Each criterion has current evidence or an explicit blocker. Editing a file alone does not complete a task.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
