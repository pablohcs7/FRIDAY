# react-web

## Selection and boundaries

Use for React UI; choose Next.js only when the product justifies its capabilities. Preserve the consuming project's router, components, tokens, icons, and architecture. Without a UI component base, prefer Mantine with styled-components. Do not add Tailwind, shadcn, or optional libraries by default. Expo and native Android have separate profiles.

## Styling and rendering

- Mantine: use CSS imports and providers appropriate to its version; use its theme and Styles API for internal styling, including portal elements. Use styled-components for layouts and custom components with shared tokens or CSS variables.
- Ancestor selectors from styled-components do not reach internals moved into portals. Do not disable a portal to hide the issue; check focus, stacking, and return to the trigger.
- In Next App Router, choose server/client boundaries and the version's SSR/streaming approach. The fixture uses the styled-components compiler and a registry with `useServerInsertedHTML`; do not blindly copy an older recipe or assume a client ThemeProvider in RSC.
- Without final design, record a coherent provisional appearance, build only needed components, and cover complete interaction states. Applicable human visual review still applies.

## Verification and scope

Check HTML and styles before JavaScript, hydration and console, navigation, keyboard and focus, viewports, and overlays. Inspect screenshots of the current state; a build is not visual evidence. Identify simulated services and data.

FRIDAY-012 validated Next 16.4.5, React/DOM 19.3.1, Mantine core/hooks 9.7.5, and styled-components 6.6.0 on macOS arm64 with headless Chromium 158.0.8127.18. Types, build, and 16 schema/API/browser tests passed, including HTML without JavaScript, hydration, navigation, and portal/focus checks. Agent visual inspection does not replace human review or acceptance; independent review and final acceptance are separate. Do not generalize to versions, routers, browsers, or platforms not exercised.

Sources: [Next CSS-in-JS](https://nextjs.org/docs/app/guides/css-in-js), [Mantine/Next](https://mantine.dev/guides/next/), [portals/styles](https://mantine.dev/styles/css-modules/), [Styles API](https://mantine.dev/styles/styles-api/), [styled-components SSR/RSC](https://styled-components.com/docs/advanced). Original FRIDAY content, MIT.
