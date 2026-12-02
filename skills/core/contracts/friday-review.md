# friday-review

## Trigger

Review a delivery, document set, or diff against contracts and evidence with declared independence. Do not correct the target while issuing a verdict.

- Positive example: “Review this diff against the PRD and tasks and issue a report.”
- Outside this contract: “Implement fixes while reviewing.”

## Inputs and ownership

Reviewable target and base, contracts and obligations, tasks and handoffs, and corresponding evidence.

Own a new `reviews/<id>/review.md`, coverage matrix, findings, verdict, and limits. An issued report is immutable.

## Procedure

1. Fix the target, file inventory, resolved base or null without HEAD, sources and hashes, and environment. Do not discard untracked files; list the actual set without inventing a commit.
2. Declare independence. A context that wrote the target does not satisfy independent review. Without authorized and available delegation, prepare a package for another session; identify a requested self-review as such.
3. Map all obligations to implementation or documents and current evidence. Check diffs, extras, limits, relevant security, and preexisting failures without changing the target to hide a finding.
4. Run available and necessary proportional checks. An old result applies only to matching code, configuration, environment, and obligation. A contract-specific optional test is not universal; missing essential verification prevents success.
5. Give each finding an identity of this review's path and ID, plus cause, evidence, impact, and destination. Issue `approved`, `approved_with_notes`, `rejected`, or `blocked` under the quality reference; notes are optional only.
6. Route findings without editing the issued verdict. Corrections need a plan and a new independent review for the new target. Technical approval does not replace HIL 3.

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

- [review.md](../templates/review.md).

## Acceptance and handoff

Coverage is complete, verdict and independence are explicit, and sources and limits are traceable. No approval is issued with an unverified essential obligation.

Report artifacts, sources, checks actually run, limitations, and the next action to the responsible role. Source references provide attribution, not an execution dependency.
