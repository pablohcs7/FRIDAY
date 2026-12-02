# Agent Instructions

## Project context

FRIDAY is a standalone AI skills kit. Current work implements and validates instructional content and conditional technical profiles. Read `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, and the relevant task plan before implementation. Use the repository as the durable source of progress.

The `skills/` directory contains instructional core/adapters. `installer/` contains a local TypeScript CLI and interactive menu. FRIDAY-017 accepted their macOS temporary-root scope; FRIDAY-018 accepted a separate bounded macOS/Linux Docker matrix after independent review 02 approved its corrective round with notes. Executable fixtures under `docs/validation/fixtures/` are validation artifacts, not a FRIDAY application runtime or installer. Do not generalize local evidence to real client installation, native Linux x64, Windows, Claude Code discovery, CI, or distribution.

## Confirmed direction

- Preserve the product discovery and bootstrap intent of vibe-coding-toolkit and the SDD workflow of agents-instructions. Record source revisions, adaptations, attribution, and applicable notices when incorporating upstream content.
- Build separate skills for Codex and Claude Code with an independent core and conditional technical profiles. Keep instructions concise and load supporting references only when relevant.
- Preserve the Colibri HIL concept: triage, product, technical solution and execution, exceptions, qualifications, visual verification when applicable, and final acceptance. Additional concept/design gates apply to the selected workflow level. Retain valid prior authorization for unchanged scope.
- Preserve completed specifications, task plans, decisions, and evidence in version control. Runtime behavior is established by code, tests, and current durable documentation, not by old plans. Do not require Jira.
- Reuse a consuming project's architecture, UI, components, and conventions. For a web project without a UI component base, prefer Mantine with styled-components. Use React Hook Form with Zod and `@hookform/resolvers`; do not add `@mantine/form` by default.
- Keep Mantine's theme and Styles API responsible for its internal styling where appropriate. Use styled-components for layouts and custom components, with shared tokens and documented portal limitations. Do not require Tailwind or shadcn/ui by default.
- When final visual guidance is absent, create only the components needed for the current work with a coherent provisional appearance and complete interaction states. Record that the visual design is provisional.
- Keep Expo/React Native and native Kotlin/Android as separate mobile profiles. Web UI libraries do not imply native component reuse.
- The future installer manages skills and diagnoses prerequisites on Windows, macOS, and Linux. It must preserve manual files and client settings; installing machine tools or project libraries is not its default responsibility.

## Language and documentation

- Write canonical skill contracts, profiles, references, templates, and frontmatter in English. Keep current use and maintenance documentation paired in English and Brazilian Portuguese, with `README.md` as the English entry and `README.pt-BR.md` as its counterpart. Keep `AGENTS.md` and `docs/plans/EXECUTION-STATE.md` in English. Preserve historical records in their original language.
- For user interaction and generated artifacts, follow the approved language precedence in `docs/specs/FRIDAY-020-language-contract.md`. Record an artifact language choice in the delivery plan or decision. Keep IDs, paths, JSON keys, quotations, and notices stable.
- Use English for code, identifiers, filenames, and technical terminology. Use strict TypeScript when executable TypeScript is introduced.
- Keep the README informal, direct, and inspired by a developer's workshop. Keep technical documents concise and precise.
- Separate observed facts, approved decisions, proposals, and unverified integrations. Do not invent installation commands, validation evidence, or source authority.
- The acronym expansion is associated with the Avengers Campus variant. The year 1719 refers to Daniel Defoe's novel, not to the later English idioms. Preserve these distinctions.

## Task execution

- Before substantive implementation, create or resume a persistent task plan based on `docs/plans/TASK-TEMPLATE.md` under `docs/plans/active/`.
- Work within the approved task. Resolve routine local details independently; bring material product, architecture, security, data, public-contract, infrastructure, or scope changes to HIL with concrete evidence and a proposal.
- Validate the actual deliverable, review every change, and record checks and limitations. A documentary change does not require speculative application tests or new dependencies.
- Move successful task plans to `docs/plans/completed/` and update `docs/plans/EXECUTION-STATE.md`. Preserve blocked work and identify the specific missing decision or evidence.
- Creating a local repository does not imply publication. Follow the authorization recorded for the task for commits, remotes, push, releases, external configuration, and paid services.
