# Conditional technical profiles

Profiles support the selected capability. They are not skills, an installer, or automatic stack choices. Inspect the consuming project's manifests, lockfile, architecture, UI, and commands before selection. Preserve its existing base; a fixture combination does not authorize migration or universal versions.

| ID | Load when | Status and scope |
| --- | --- | --- |
| [typescript-base](typescript-base.md) | Executable TypeScript is in scope | Documented; practical combination in FRIDAY-012 validation |
| [react-web](react-web.md) | The selected solution uses React/Next.js UI | Documented; SSR, hydration, and portals in FRIDAY-012 validation |
| [web-forms](web-forms.md) | A web form is in scope | Documented; RHF/Zod/Mantine in FRIDAY-012 validation |
| [nestjs-api](nestjs-api.md) | The selected solution has a NestJS API | Tested in the documented local FRIDAY-013 scope; does not generalize to authentication, production, or other combinations |
| [postgres-typeorm](postgres-typeorm.md) | The relational requirement selects PostgreSQL and TypeORM | Tested in FRIDAY-013 with PostgreSQL 18.6, migration run/revert, and HTTP/persistence locally; see acceptance limits |
| [expo-mobile](expo-mobile.md) | The product selects Expo/React Native | HIL 3 accepted the local FRIDAY-015 Android 17 arm64 scope; iOS untested |
| [android-native](android-native.md) | The product selects native Kotlin/Jetpack Compose Android | HIL 3 accepted the local FRIDAY-016 Kotlin/Compose Android 17 arm64 AVD scope; no generalization to other combinations |
| [mongodb-mongoose](mongodb-mongoose.md) | The contract selects MongoDB documents in a Mongoose application | HIL 3 accepted the local FRIDAY-014 scope; no generalization to other versions, topologies, or production |

Load only applicable profiles. `tested` requires an actual combination, platform, commands, evidence, and limits; resource presence or an isolated build is insufficient. A fixture is a local validation instrument, not a default scaffold. NestJS has local PostgreSQL/TypeORM (FRIDAY-013) and MongoDB/Mongoose (FRIDAY-014) evidence limited to their recorded combinations, not production or client execution. Expo was accepted for the FRIDAY-015 Android scope; native Kotlin/Android was accepted separately for the local FRIDAY-016 scope. None of these acceptances proves client execution or reuse of DOM libraries on mobile.

Original FRIDAY authorship under HIL-003/FRIDAY-012/FRIDAY-013/FRIDAY-014/FRIDAY-015/FRIDAY-016, MIT; no upstream code incorporated. Official references are in the profiles; consulting a source does not prove integration.
