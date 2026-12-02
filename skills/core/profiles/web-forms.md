# web-forms

## Selection

Use when a DOM form is in scope. Reuse the consuming project's components and contracts; prefer React Hook Form, Zod, and `@hookform/resolvers`, without `@mantine/form` by default. This does not define native components or replace server authorization and validation.

## Value contract

- Define control input, transformation, and output. Empty values, null, zero, negative or fractional numbers, trimming, and enums need product rules. Avoid coercion that inadvertently turns empty input into zero.
- Use `Controller` or `useController` for external controls when needed; forward `ref`, `name`, `value`, `onChange`, and `onBlur` coherently. Avoid double registration and uncontrolled/controlled switching. Make defaults and reset explicit, without `undefined` for controls that reject it.
- Use `useForm<Input, Context, Output>` when the resolver transforms data. Validate `unknown` again at the HTTP boundary; client validation does not establish server trust.
- During submit, prevent duplicates, preserve data after failure, and offer recovery. Distinguish field errors, network/server errors, and real success; do not claim persistence that does not exist.

## Verification and scope

Test valid and invalid submission, error focus, blur/touched, defaults/reset, loading/disabled, preservation/retry, and actual payload. Check keyboard use and appearance in the web profile. Network interception proves UI response, not integration with an external backend.

The FRIDAY-012 fixture exercised React Hook Form 7.91.0, Zod 4.6.7, and resolvers 7.0.3 with Mantine 9.7.5 controls on macOS arm64 and headless Chromium 158.0.8127.18. The 16 schema/API/browser tests passed, including these cases; independent review and human acceptance remain separate. Keep the state documented outside the observed combination and cases.

Sources: [RHF Controller](https://react-hook-form.com/docs/usecontroller/controller), [resolvers/Zod and types](https://github.com/react-hook-form/resolvers), [Zod](https://zod.dev/). Original FRIDAY content, MIT.
