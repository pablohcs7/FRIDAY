# expo-mobile

## Selection and limits

Use when the product chooses Expo/React Native. Inspect the consuming project's `package.json`, lockfile, SDK, platforms, and architecture. Preserve existing navigation, components, and conventions. Native Kotlin/Compose Android and web UI have separate profiles; Mantine, styled-components, and DOM React Hook Form are not native components.

## Implementation

- Pin coordinated versions for the Expo SDK and check `expo install --check`; do not update React Native or native modules in isolation.
- Use the existing router for navigation. Expo Router is an option when selected; validate routes, back navigation, relevant deep links, and empty/error states.
- SQLite supports local offline data; migrations and schema updates need their own plan. Parameterize SQL values, validate input, and handle read/write failure.
- Preserve accessible components, labels, touch targets, focus, keyboard, and scrolling. Without final visual direction, record appearance as provisional and limit it to the current slice.
- Expo Go, development builds, EAS, and app stores have different capabilities and effects. Check required native modules before choosing. Do not install services, credentials, or a global CLI because of this profile.

## Verification and evidence

Strict TypeScript, relevant Jest/RNTL tests, export, and local build do not replace interaction on the target device. Check navigation, validation, keyboard, CRUD, states, and persistence after restarting the app. Record SDK, versions, OS, architecture, AVD/device, commands, screenshots, failures, and teardown. Do not extrapolate Android to iOS or a web preview to native behavior.

FRIDAY-015 validated local Expo 58.0.23, React Native 0.88.1, Expo Router 58.0.30, and expo-sqlite 58.0.15 on macOS arm64 and an Android 17 arm64 AVD. Frozen install, strict TypeScript, four tests, and export passed after corrections. Android build and interaction were observed before those JavaScript corrections; the independent follow-up approved them with notes without repeating the AVD. The maintainer accepted that scope in HIL-015-ACCEPT-001. Consult the report and acceptance for limits; iOS, Claude, and production were not validated.

Sources: [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/), [Expo Router](https://docs.expo.dev/versions/v58.0.0/sdk/router/), [SQLite](https://docs.expo.dev/versions/v58.0.0/sdk/sqlite/), [testing](https://docs.expo.dev/develop/unit-testing/), [development builds](https://docs.expo.dev/develop/development-builds/introduction/). Original FRIDAY content under HIL-003/FRIDAY-015, MIT; no upstream code incorporated.
