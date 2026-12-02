# android-native

## Selection and limits

Use when the product chooses **native Android in Kotlin**. Inspect the consuming project's Gradle, AGP, Kotlin, SDK, UI, architecture, and conventions before proposing changes. Expo/React Native has a separate profile; web components are not reused by inference. This reference does not install a toolchain or convert an existing project.

## Conditional solution

- Align JDK, Gradle, AGP, Kotlin/Compose Compiler, and `compileSdk` using documentation for the actual versions. Compose BOM aligns Compose libraries, not the compiler; pin versions and record the resolved graph. In AGP 9, assess built-in Kotlin before applying `org.jetbrains.kotlin.android`.
- Reuse the existing Activity, navigation, theme, design system, and dependency injection. For a new project without UI, Compose with Material 3 is an option; implement only the current slice's components. Record provisional appearance if visual direction is absent.
- Lift state to the appropriate owner. `rememberSaveable` preserves only short UI state; persistent data needs its own storage. Add Room, DataStore, WorkManager, Hilt, coroutines/Flow, or Retrofit/OkHttp only for an explicit need and corresponding tests.
- Handle keyboard, focus, semantics, contrast, touch sizes, configuration/recreation, Back, permissions, and error states according to the real flow. Do not treat the FRIDAY fixture as a universal scaffold.
- Gradle may download artifacts and SDK components. Before a build, present repositories, downloads, and effects. To prevent implicit SDK installation where that is the approved limit, use `android.builder.sdkDownload=false` in the project.

## Verification and evidence

Record effective versions, SDK/AVD/device, commands, and failures. Test pure logic on the host and Compose UI through instrumentation when native interaction is in scope. Check recreation, keyboard, accessibility, and screenshots on the actual target; a build alone is not behavior proof. Distinguish AVD tests from physical devices, production, and other Android versions. Claim migrations, network, or background work as tested only with their own scenarios.

FRIDAY-016 received HIL 3 only for the local macOS arm64/JDK 17, Gradle 9.4.1, AGP 9.2.1, Kotlin/Compose plugin 2.2.10, Compose BOM 2026.09.00, SDK 37, and Android 17 arm64 AVD combination. Debug build, two unit tests, three instrumented Compose tests, and visual inspection passed; a clean copy repeated checks offline using the local cache. Landscape interaction with “Increase” and “Clear” is a manual observation without a preserved dump. This does not prove a physical device, other versions, production, execution in Claude, or installation without cache. FRIDAY-015 accepted Expo/React Native separately.

Sources: [AGP 9.2](https://developer.android.com/build/releases/agp-9-2-0-release-notes), [built-in Kotlin](https://developer.android.com/build/migrate-to-built-in-kotlin), [Compose BOM](https://developer.android.com/develop/ui/compose/bom), [Compose Compiler](https://developer.android.com/develop/ui/compose/setup-compose-dependencies-and-compiler), [state](https://developer.android.com/develop/ui/compose/state-saving), [Compose testing](https://developer.android.com/develop/ui/compose/testing), [SDK auto-download](https://developer.android.com/studio/intro/update). Original FRIDAY content under HIL-003/FRIDAY-016, MIT; no upstream code incorporated.
