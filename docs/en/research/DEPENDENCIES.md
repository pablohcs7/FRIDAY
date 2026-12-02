<a id="inventario-de-dependencias-e-integracoes"></a>

> **English translation of the [Portuguese original](../../research/DEPENDENCIES.md).** Dates, approvals, source revisions, and validation limits describe the original record; this translation is not new evidence.

# Dependencies and integrations inventory

> **FRIDAY-003 · 07/11/2026.** Documentary inventory accepted in [HIL of the kit](KIT-SPECIFICATION.md); approved design, conditional libraries/pins according to the contract. No package installed.

<a id="fronteiras-do-inventario"></a>
## Inventory boundaries

The proposed instruction core requires a client capable of reading/writing files and running the checks relevant to the project. It does not require Node, MCP, Python, Jira, paid services or both upstream repositories for document discovery and planning. Git is required for Git operations, not for describing a request. The future CLI, being Node/TypeScript, has its own requirements. Application libraries belong to profiles, not to the kit's dependencies.

[manifest](../../research/source-manifest.json) fixes the two bases and 12 optional upstreams consulted. [snapshot npm](../../research/dependency-snapshot.json) records 51 packages with observed published version, declared license, `engines`, peers, direct dependencies and URL. It is evidence of metadata; it is neither a lockfile nor a list of selected versions. Transitive dependencies of application libraries will only be resolved in the implementation lock. There is no SBOM for a FRIDAY distribution that does not yet exist.

<a id="instalador-colibri-cadeia-resolvida-observada"></a>
## Colibri Installer: resolved chain observed

In revision C, `package.json` declares Node `>=22.20.0` and four production dependencies: `@clack/prompts@1.8.1`, `commander@15.0.0`, `skills@1.7.4`, `yaml@2.9.1`. Dev: `@types/node ^22.0.0`, TypeScript `^5.9.3`. The v3 lock contains **18 entries beyond the root: 15 production and 3 development**. [manifest](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/package.json), [Lock](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/package-lock.json).

|Resolved node|Direct dependencies resolved in the same lock|Declared license / Minimum declared node|
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------- |
|`@clack/prompts 1.8.1`|`@clack/core 1.5.1`, `fast-string-width 3.0.2`, `fast-wrap-ansi 0.2.2`, `sisteransi 1.0.5`|MIT / 20.12|
|`@clack/core 1.5.1`|`fast-wrap-ansi`, `sisteransi`|MIT / 20.12|
|`fast-string-width 3.0.2`|`fast-string-truncated-width 3.0.3`|MIT / not declared|
|`fast-wrap-ansi 0.2.2`|`fast-string-width`|MIT / not declared|
|`fast-string-truncated-width 3.0.3`; `sisteransi 1.0.5`|No declared edges|MIT / not declared|
|`commander 15.0.0`|No declared edges|MIT / 22.12|
|`skills 1.7.4`|`tar 7.5.22`, `yaml 2.9.1`|MIT / 22.20|
|`tar 7.5.22`|`@isaacs/fs-minipass 4.0.1`, `chownr 3.0.0`, `minipass 7.1.3`, `minizlib 3.1.0`, `yallist 5.0.0`|BlueOak-1.0.0 / 18|
|`@isaacs/fs-minipass 4.0.1`|`minipass`|ISC / 18|
|`chownr 3.0.0`; `yallist 5.0.0`|No declared edges|BlueOak-1.0.0 / 18|
|`minipass 7.1.3`|No declared edges|BlueOak-1.0.0 / 16 or 14.17+|
|`minizlib 3.1.0`|`minipass`|MIT / 18|
|`yaml 2.9.1`|No declared edges|ISC / 14.6|
|`typescript 5.9.3` (dev)|No declared edges|Apache-2.0 / 14.17|
|`@types/node 22.20.5` (dev)|`undici-types 6.21.0` (MIT)|MIT / not declared|

The above licenses come from the lock, without inspection of the tarballs. The `skills` backend can use Git/network, remote sources and repository authentication, and writes skills/engine state files. The Node runtime platform does not verify operation on Windows/macOS/Linux. The v1 FRIDAY proposes eliminating this download/indirect copy chain; without `skills`, `tar` and its transitive dependencies are no longer necessary for this route. Do not attribute Commander the engine requirement 22.20.

<a id="dependencias-candidatas-do-cli-friday"></a>
## CLI FRIDAY candidate dependencies

|Component|Role, declared license and observed version|Runtime/platforms and fallback|
| ---------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|Node.js|Runtime already approved; propose support for LTS 24 and 26, with exact floor defined by the final selection|Windows/macOS/Linux; absent or outside the proposed range only blocks the CLI. Skill documentation remains legible. [Official table](https://nodejs.org/en/about/previous-releases) lists 22, 24, and 26 as LTS in the query; support for 22 is not promised.|
|Commander|Parser required in the proposal; MIT; `15.1.0` observed, Node >=22.12|Subcommands and errors in TTY or automation; without wizard, flags continue to be sufficient.|
|`@clack/prompts`|Optional Wizard; MIT; `1.8.1`, Node >=20.12|Only TTY; cancellation does not write. Without TTY, complete arguments or actionable error, without hanging prompt.|
|`yaml`|Reading of the catalog/bundles if YAML is approved; ISC; `2.9.1`|Strict schema, size limits/aliases, no executable tags. JSON would be an alternative format, not silent conversion.|
|Zod|Validate catalog/state/outputs; MIT; `4.6.7`|Only validates data; does not execute strings from the catalog. Manual validation would be an alternative implementation, without duplicating rules.|
|TypeScript, Node types, pnpm|Build/dev, no TypeScript runtime on the consumer|Strict TypeScript; types aligned to the lowest supported Node line; pnpm and lock fixed in the implementation. Without dev tooling, compiled artifact should still work.|
|Native Node APIs|`fs`, `path`, `crypto`, processes with separate arguments|Copy, hashes, journal and diagnosis; no concatenated shell or CLI downloads in the proposed v1.|

No accounts or service fees for local copy; client/model access maintains its own terms. Installation may only save the destinations and metadata displayed in the preview. The installer does not read tokens, does not change PATH, does not install Node/pnpm, and does not edit agent settings. Complete npm metadata and URLs of each observed version are in the snapshot; final pins, integrity, and transitive licenses await a concrete distribution.

<a id="ferramentas-referenciadas-pelo-toolkit"></a>
## Tools referenced by the toolkit

Full revisions are in the source manifest. Prefixes below identify the current additional query, **not** the revision used by the toolkit nor an approved version. All are optional or excluded from the initial distribution; the absence does not block the core.

|Capacity / primary origin|Additional review / observed license|Runtime, transitives and declared platforms|Authentication/cost, effects and alternative|
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|[Superpowers](https://github.com/obra/superpowers)|`22f0b463e7a5` / MIT; manifest version 7.0.2|Skills/plugins per host; root manifest without production npm dependencies|Uses existing client/model; can add bootstrap/plugin. **Exclude mandatory dependency:** FRIDAY will have its own flow. Reuse only if requested and without coordination dispute.|
|[Ponytail](https://github.com/DietrichGebert/ponytail)|`96608e078b2d` / MIT; 5.3.3|Hooks/scripts and client formats; portability needs testing by integration|Change instructions/hooks; with no separate cost established by this study. **Exclude from the core:** conciseness and minimal scope can be internal instructions.|
|[Caveman](https://github.com/JuliusBrussee/caveman)|`c310c9d300df` / Apache-2.0, LICENSE-MIT and NOTICE; 4.1.0|Node root installer >=18, README asks for 22.13+ for current paths; depends on `@caveman-ai/cli`; includes Go runtimes, sources and packages with their own warnings|Integrations can touch hooks/proxy/logins; do not assume it is just a MIT skill. **Exclude from v1:** brief communication in Portuguese is enough, without changing authentication or traffic.|
|[RTK](https://github.com/rtk-ai/rtk)|`bd7f87eb6e21` / CLI Apache-2.0; engine BUSL-1.1|0.49.0, Rust 1.91 for build; standard binary links engine with its own license; guide declares Windows/macOS/Linux|Filters commands and can register hooks/local use. **Optional:** preserve raw output for failures; alternative is direct command. Do not distribute binary assuming only root license.|
|[Context7](https://github.com/upstash/context7)|`078c0c731d19` / MIT|Remote MCP or CLI; current README asks for Node >=22.13 for `ctx7`; MCP package runtime/deps are not those of the root manifest of the monorepo|OAuth/API key and limits according to service; query sends identifier/question. Reuse authorized connection; **fallback:** official documentation via web. No sending of secrets/private code by inference.|
|[Graphify](https://github.com/Graphify-Labs/graphify)|`16218bfc80d4` / Apache-2.0 + LICENSE-MIT/NOTICE; `graphifyy 0.9.103`|Python >=3.10 declared; NetworkX, NumPy, RapidFuzz, PyYAML and grammars tree-sitter; wheels/compiler by platform; separate extras|AST code can be local; semantic can use model/API and costs. Saves graph/cache and optionally hooks. **Optional:** direct searches/callers. Do not install extras or activate automatically detected provider.|
|Obsidian/native memory (guides 08–09)|No auditable single distribution|Application/vault or client; plugins/sync have their own chains|Synchronization can transmit data and store personal memory. **Replace in the core:** versioned docs + auxiliary index.|
|Hooks (guide 10)|Integration per client, without a single package|Shell/runtime and events vary by host|Changes configuration and executes code in events. **Exclude automatic installation:** checkpoints and explicit instructions work without hooks.|
|[Agent-browser](https://github.com/vercel-labs/agent-browser)|`d44f6989bf5e` / Apache-2.0; 0.41.2|Node >=22 per the manifest; binaries by OS/architecture and browser; current build Node 24/pnpm 11/Rust|Download of browser/libs, profile and screenshots; authenticated sessions are sensitive data. **Optional:** available browser, approved Playwright or manual script with evidence.|
|[Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp)|`0b37364dc0a8` / Apache-2.0; 1.12.0|Node `^20.19 \| ^22.12 \| >=23`, Chrome; bundle includes third parties and requires distribution notices|Access to console/network/browser and possible telemetry according to configuration; do not implicitly open personal profile. **Optional:** existing browser tool or manual verification.|
|[Anthropic skills](https://github.com/anthropics/skills)|`2c5958ecac7c` / root without a single license detected by the API|License by skill, own scripts and renderers; Office/PDF artifacts have different requirements|Costs/effects per tool. **Exclude indiscriminate bundling:** evaluate concrete skill and license; use already available mechanism. README distinguishes examples and documentary skills with own terms.|
|[Vercel skills CLI](https://github.com/vercel-labs/skills)|`d3701c11b110` / MIT; 1.7.6|Node >=22.20; current manifest adds `diagnostics`, in addition to `tar`/`yaml`|Network/Git, copy/links and own state. **Replace in the FRIDAY CLI:** native copy; do not automatically inherit telemetry or agent selection.|
|Vercel agent-skills; Next runtime/analyzer; PostgreSQL/Supabase (guides 16–18)|Not vendored or additionally pinned|Skills/packages by capacity; Next can point to `canary`; browser/analyzer/database have their own requirements|**Optional:** validate individual skill license/review before installing. Do not change ORM, provider, bundler or project version to meet guide. Fallback: official docs and local checks.|
|GitHub CI repair (guide 19)|External skill not additionally pinned|Git and `gh` authenticated or connector; only project with GitHub Actions|Log reading requires access; reruns/push are separate actions. **Optional:** logs provided by the maintainer, without inventing remote checking.|
|[Trail of Bits](https://github.com/trailofbits/skills) (guide 20)|`e4dd0bb5b155` / CC-BY-SA-4.0 at the root|Tools by plugin and language; scanners are not universal requirements|Reports may contain exploitation/private data. **Exclude initial vendorization:** consider file license and sharing; evidence-based review may use own instructions.|
|shadcn/ui (guide 21)|Not additionally fixed|Requires corresponding UI and tooling|**Exclude as a default**, preserving existing adoption. No migration to Mantine just to standardize FRIDAY.|
|[Sentry MCP](https://mcp.sentry.dev/) (guide 22)|Remote service; no frozen versions/terms in this study|MCP client with OAuth, chosen organization/project|Account, limits/costs and production data; connection is a future external change. **Optional:** anonymized logs and local diagnosis.|
|[Harness²](https://github.com/google-research/harness2)|`686881751887` / Apache-2.0, separate third parties; 0.1.0|Python >=3.12,<3.14; README Linux; extras render (`openpyxl`, `python-pptx`) and bridge (`litellm`, FastAPI, google-auth); benchmarks add runtimes|Demo and benchmarks are not equivalent; models/cloud can charge and require isolation. **Exclude from the initial CLI:** native behavioral cases without a new paid backend.|

The difference in revisions matters: guide 23 of V cites Harness² `1cfe254e...`; the additional query uses `686881...`. The Colibri engine is still analyzed in `skills 1.7.4`, while the upstream queried declares 1.7.6 with a new dependency. These findings do not change the frozen target nor authorize upgrades.

<a id="dependencias-fora-do-bundle-sdd"></a>
## Dependencies outside the SDD bundle

|Element of C|Observed need and destination FRIDAY|
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|`grilling`|Mandatory in the upstream concept branch; **replace** with internal interview/recommendation protocol in `friday-discover`. Do not bring in all skills without evaluating each origin.|
|`commit`|Called when commit is requested; **replace** with explicit integration that preserves artifacts. Missing Git only blocks this operation; no implicit acceptance push.|
|`architectural-analysis`, `deep-review`, `refactoring-analysis`|Conditional inputs/assists, not part of the 16 SDD. **Adapt** generic reporting contract. `deep-review` declares Python/Git and `gh` in PR; complexity for non-native runtimes, outside of v1.|
|ContextBrake|Telemetry and pause; local reference to hook/configuration, without established distribution and public review in the studied selection. **Do not install or require.** Use real host signals and checkpoints at consistent boundaries; unavailability must be listed as not verified.|
|Graft/context graph|Example of screening search; there is no pin or mandatory contract. **Optional:** `rg` and direct reading.|
|Progress, questions and host subagents|Specific features (`report_progress`, question tools, handles). **Adapters:** structured text and new session when absent; no pretending independent report.|
|`dotnet-efficient-validation`, .NET references, WinForms/DevExpress|Conditional at the source. **Exclude from these profiles:** stack not selected for FRIDAY; preserve conventions if a future consumer requires another profile for HIL.|
|PowerShell, fzf, `.bat`, legacy scripts|Legacy upstream installation, not a requirement of the prompts. **Exclude from v1:** native Node and portable arguments; no global installation.|
|Jira and Colibri tools for release/database/environment|**Exclude requirement:** text entry/files and local evidence; external connection only for authorized tasks.|

<a id="pendencias-verificaveis"></a>
## Verifiable pending items

The licenses declared in the registries do not replace the texts of the distributed packages. Before incorporating a component: fix revision/version, resolve lock, review licenses and notices of the files actually included, check advisories and installation scripts, measure supported platforms and run the intended scenario. There is no authorization nor need to resolve transitive trees of all the extras excluded in this task. The limits are identified by line; a future selection only reopens the analysis of the chosen capacity.

<a id="selecao-local-friday-017--12112026"></a>
### Local selection FRIDAY-017 — 12/11/2026

HIL-017-EXEC-001 authorized [Isolated CLI](../../../installer/README.md). [Lock](../../../installer/pnpm-lock.yaml) resolved `commander@15.1.0`, `yaml@2.9.1` and `zod@4.6.7` as runtime; `typescript@6.0.3` and `@types/node@24.19.2` as dev, with `undici-types@7.24.6` transitively dev. `@clack/prompts` was left out because the wizard is optional in the approved design. The installation used `--ignore-scripts`; the five inspected direct packages had LICENSE text and no lifecycle script. `pnpm audit --prod` returned zero advisories for three runtimes in the query. [report](../../validation/FRIDAY-017-installer-cli.md) and [Evidence](../../validation/evidence/FRIDAY-017-installer-cli/README.md) record local builds/tests, distribution/license limits and the still pending independent review. This selection does not convert the other candidate libraries into universal dependencies.

For server/services of profiles, separate client license, server version license, image license and hosting terms. Redis illustrates this distinction: the Node package does not define the server terms; consult [Official licenses page](https://redis.io/legal/licenses/) for the selected distribution. Do not infer the license terms for MongoDB, Docker Desktop, AWS, or source/assets from the MIT license of an npm client.
