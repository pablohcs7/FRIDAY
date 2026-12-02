# Skills catalog

[Português (Brasil)](../../skills/README.md) · [Language index](README.md)

The instructional kit has **19 shared contracts and 19 entries for each client, Codex, Claude Code, and experimental Gemini CLI**. Local trees passed static metadata, resource, and parity checks. A documentary Codex scope was accepted in FRIDAY-008; Claude Code validation was deferred. FRIDAY-004 was accepted for versioning and publication in FRIDAY-005. These decisions do not establish every contract in both clients. The FRIDAY-020 English migration is under way; its independent semantic review remains pending.

## Where each part lives

- [Catalog](../../skills/core/catalog.md): responsibilities, bundles, `requires`, and `requiresWhen`.
- [Contracts](../../skills/core/contracts): the 19 capability contracts with inputs, outputs, and criteria.
- [References](../../skills/core/references): HIL, state/recovery, and quality/independence, loaded by context.
- [Conditional profiles](../../skills/core/profiles/catalog.md): TypeScript, React web, forms, and other relevant technical guidance, copied only into applicable skill trees, with explicit combination and validation limits.
- [Templates](../../skills/core/templates): consumer artifacts, including a documentary JSON example without an executable schema or helper.
- [Codex adapter](../../skills/adapters/codex), [Claude Code adapter](../../skills/adapters/claude-code), and [Gemini CLI adapter](../../skills/adapters/gemini-cli): self-contained local resources per skill.
- [Content provenance](research/CONTENT-PROVENANCE.md) and [historical content checks](../validation/FRIDAY-004-content-checks.md).

Adapters contain reconciled copies of the core; there is no maintained skill generator. The local CLI and menu received HIL 3 only for their recorded macOS temporary-root scopes in FRIDAY-017. No real-client installation was accepted. Each skill carries only its needed contract and resources, with no runtime dependency on the FRIDAY clone, upstream repositories, symlinks, or sibling directories. Metadata uses only `name` and `description`; host-specific text lives in the entry. No tool preauthorization, hooks, or client settings are embedded.

## Preserved direction

The kit covers discovery, slicing, bootstrap and adoption, specification, tasks, execution, review, fixes, acceptance, and resumption. The core does not require Jira or other external tools. Unavailable capabilities become explicit branch-specific open items.

The workflow preserves HIL participation, authorization bound to content and scope, and valid prior decisions. Specifications, decisions, completed plans, and evidence stay in the consuming project. A snapshot is a clue, not consent. Observed behavior remains limited to the FRIDAY-008 report; do not infer equivalent Claude Code behavior.

## Technical profiles

Technology choices are conditional, not universal dependencies. Reuse existing architecture, UI, tokens, and conventions. For web without a component base, prefer Mantine with styled-components and React Hook Form, Zod, and `@hookform/resolvers` for forms. Without final design, build a coherent provisional appearance with complete states limited to scope. Expo/React Native and native Kotlin/Android are separate profiles.

The [web fixture](../validation/FRIDAY-012-web-profile.md) passed its local checks, independent review with notes, and HIL 3 within the documented scope. [FRIDAY-013](../validation/FRIDAY-013-acceptance.md) accepted only the observed NestJS/PostgreSQL combination; HTTP/persistence tests and migration run/revert passed. [FRIDAY-014](../validation/FRIDAY-014-nest-mongodb-profile.md) passed typecheck, build, and integrated NestJS/Mongoose/MongoDB tests in its local scope; its independent follow-up and HIL 3 accepted that scope. Expo/React Native had an Android AVD build and interaction in FRIDAY-015; the independent follow-up approved fixes with notes, and HIL 3 accepted only the observed Android scope. Native Kotlin/Android received [FRIDAY-016 HIL 3](../validation/FRIDAY-016-acceptance.md) only for the Kotlin/Compose scope in a local Android 17 arm64 AVD. iOS remains without practical validation. None of these results establishes client discovery, production behavior, or other platforms. See [sources](research/SOURCES.md) and [technical profiles](research/TECHNICAL-PROFILES.md).

## Continuity and license

The [approved kit specification](research/KIT-SPECIFICATION.md) led to the documented local fixtures and client pilot. Claude Code validation remains deferred for lack of access. The FRIDAY-017 CLI was accepted for local scope; distribution is separate. Fixtures are not the kit installer.

Applicable MIT notices accompany derived content. Original FRIDAY content is under [MIT](../../LICENSE) by maintainer decision, with upstream notices preserved. There is no published installation package. The public repository contains development state.
