# Quality, independence, and conditional profiles

## Evidence and verdict

Map every obligation to implementation or documentation and evidence. Use existing commands relevant to the change; record command, environment, file state, result, and limitation. Missing tests are not approval. Reuse a result only while code, configuration, environment, and obligation still correspond; run checks that were missing or invalidated. Distinguish a preexisting failure from a regression without hiding its impact.

Tests are proportional to risk. Documentation does not require a fictional application or new dependencies. For UI and visual artifacts, verify states and interactions and obtain human visual review where applicable. An unperformed essential manual check prevents closure. Browsers, logs, and services have their own scope and credentials; record only necessary evidence without secrets or private payloads.

Verdicts: `approved`, `approved_with_notes`, `rejected`, `blocked`. Notes are exclusively optional; a pending essential requirement, security obligation, or verification prevents a favorable verdict. Give findings a composite identity of review path and ID, plus cause, evidence, impact, and destination. Each review is new and immutable. The session issuing a verdict does not simultaneously correct the target.

## Independent contexts

Independence requires a context that did not write the target. Prepare a bounded package with artifacts, sources, hashes, and a question, without the author's conversation or justification. Delegate only with authorization and host support; otherwise prepare a handoff to a new independent session. Author self-review must be declared and does not satisfy independence; adopting a different persona does not create another context. A reviewer snapshot carries only necessary operational facts, without author framing.

On the `concept-design` branch, consult applicable HIL gates before starting lenses. Each lens receives only its permitted package and records result and sources; before/after hashes detect changes or contamination during a round. If the target changes during assessment, invalidate the affected round.

- Concept: need/reuse, performance/resources, UX/ergonomics, migration/compatibility, observability, and debt/coupling; six independent contexts, sequential when necessary.
- Product: comprehension (paraphrase of outcome and acceptance) and whole-product view (coverage/conflicts); one clean round within two.
- Design: comprehension, whole-design view, critique (risks/alternatives), readiness (steps/commands/environment), and code (fit with current contracts and callers); two consecutive clean rounds within three.

Judge a clean round before its own corrections: no open or reopened blocking/major obligation and no missing lens. Corrections do not make that round retroactively clean. A finding that reappears in the same scope is a reopening; preserve identity and cause. Reaching the limit or making a correction that reopens an earlier finding goes to the gate with findings, edits, and cost, without automatic re-audit.

The author resolves findings in a separate document without editing the issued report: contest only with evidence accessible to the reviewer; escalate when a source is missing or the approved product changes; fix with an exact edit; decline only an optional minor improvement. Do not reclassify severity to obtain approval. A comprehension gap needs context in the artifact, not oral defense. An unavailable lens remains pending and never counts as clean. Two rounds without proven progress require diagnosis and a HIL exception; no ceiling creates success.

## Technical selection by need

Inspect the consuming project's architecture, manifests and lockfile, components, tokens, tests, and commands. Reuse what exists. The core does not require Jira, plugins, MCP, or installed upstream repositories. Use available, authorized integrations or an explicit fallback without configuring authentication or hooks as a side effect of a skill.

When a stack choice is needed, record version, reason, official source, and actual validation in the solution; do not turn a candidate into a mandatory dependency. New executable TypeScript uses strict mode. Untested profiles remain documentary guidance.

For web without a component base, prefer Mantine with styled-components: theme and Styles API for Mantine internals; styled-components for layouts and custom components, shared tokens, and documented portal limits. Forms use React Hook Form, Zod, and `@hookform/resolvers`, with Controller/useController when needed; do not add `@mantine/form`, Tailwind, or shadcn/ui by default. Check coercion, empty fields, input/output, and callbacks in the actual version. Without final design, build only needed components with coherent provisional appearance and complete states; record that appearance as provisional.

Expo/React Native and native Kotlin/Android have separate profiles; a web library does not imply native reuse. NestJS, relational or document data, AWS, Docker, RabbitMQ, and Redis are conditional on the product. Machine preparation, tool installation, stack migration, and service contracting require their own scope. A missing scaffolder or service becomes an open item or proposal, never a claim of execution.
