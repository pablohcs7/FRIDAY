# Origin of this skill

FRIDAY-004 content with licenses reconciled in FRIDAY-005, revision 2, 07/11/2026. Shared authorship; Gemini CLI adapter derived from the Codex adapter in FRIDAY-027. Attribution does not require fetching sources to run the skill.

FRIDAY-025 adds original FRIDAY guidance for native structured human questions to `SKILL.md` and `references/hil.md`. The frozen upstream revisions and MIT notices remain unchanged.

`SKILL.md`: FRIDAY description and routing derived from the approved contract; host-specific instruction follows [Gemini CLI Agent Skills documentation](https://geminicli.com/docs/cli/skills/). Minimal metadata, without preauthorized tools, hooks, forked context, or plugin dependency.

FRIDAY-028 adds original guidance based on the Inventory pilot. The discovery interview approach was informed by Matt Pocock’s [grilling](https://github.com/mattpocock/skills/blob/fe3b143d813e0d9f0b22531e4e4c5f239745d643/skills/productivity/grilling/SKILL.md); no upstream text or tool was incorporated.

FRIDAY-025 clarifies repeated bounded waits for asynchronous questions, subject to actual host limits; no client behavior is presumed.

FRIDAY-029 adds original continuity guidance based on the Inventory workflow and the Colibri continuity protocol; upstream notices remain applicable.

## File-by-file map

| Local file | Authorship in the FRIDAY core | Frozen source and adaptation |
| --- | --- | --- |
| [references/contract.md](../references/contract.md) | `contracts/friday-design-solution.md` | [C: SKILLS/sdd-criar-techspec/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-criar-techspec/SKILL.md); [C: SKILLS/sdd-criar-techspec/assets/techspec.template.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-criar-techspec/assets/techspec.template.md). Synthesis/adaptation to the HIL-003 design: history preserved, scope-bound authorization, capability fallback, and no .NET/Jira/auto defaults. The contract receives local link remapping; Gemini invocations use the adapter name mapping stated in `SKILL.md`. |
| [references/language.md](../references/language.md) | Original FRIDAY-020 work | Local EN/PT-BR guidance per HIL-020-LANG-001; original content under [FRIDAY MIT](../notices/FRIDAY-MIT.txt), without an additional upstream source. |
| [references/hil.md](../references/hil.md) | `references/hil.md` | [C: SKILLS/sdd-triar/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-triar/SKILL.md); [C: SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md); [C: SKILLS/sdd-revisar-design/references/resolucao.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-design/references/resolucao.md). Concise adaptation to the FRIDAY design; content identical to the core, with relative destinations and conditional profiles. |
| [references/state-and-recovery.md](../references/state-and-recovery.md) | `references/state-and-recovery.md` | [C: SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md); [C: SKILLS/sdd-snapshot/references/carga.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-snapshot/references/carga.md); [V: templates/task-handoff.md.template](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/templates/task-handoff.md.template). Concise adaptation to the FRIDAY design; content identical to the core, with relative destinations and conditional profiles. |
| [references/quality-and-independence.md](../references/quality-and-independence.md) | `references/quality-and-independence.md` | [C: SKILLS/sdd-revisar-codigo/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-codigo/SKILL.md); [C: SKILLS/sdd-revisar-design/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-design/SKILL.md); [C: SKILLS/sdd-revisar-design/references/resolucao.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-design/references/resolucao.md); [C: SKILLS/sdd-explorar-conceito/references/lentes-conceito.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-explorar-conceito/references/lentes-conceito.md); [V: docs/06-project-defaults.md](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/docs/06-project-defaults.md). Concise adaptation to the FRIDAY design; content identical to the core, with relative destinations and conditional profiles. |
| [assets/techspec.md](../assets/techspec.md) | `templates/techspec.md` | [C: SKILLS/sdd-criar-techspec/assets/techspec.template.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-criar-techspec/assets/techspec.template.md); [C: SKILLS/sdd-planejar-refatoracao/assets/TEMPLATE_TECHSPEC_REFACTOR.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-planejar-refatoracao/assets/TEMPLATE_TECHSPEC_REFACTOR.md). Concise adaptation to the FRIDAY design; content identical to the core, with relative destinations and conditional profiles. |
| [notices/agents-instructions-MIT.txt](../notices/agents-instructions-MIT.txt) | `notices/agents-instructions-MIT.txt` | [C: LICENSE](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/LICENSE). Complete, unchanged copy of the MIT notice. |
| [notices/vibe-coding-toolkit-MIT.txt](../notices/vibe-coding-toolkit-MIT.txt) | `notices/vibe-coding-toolkit-MIT.txt` | [V: LICENSE](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/LICENSE). Complete, unchanged copy of the MIT notice. |
| [notices/FRIDAY-MIT.txt](../notices/FRIDAY-MIT.txt) | `notices/FRIDAY-MIT.txt` | Original FRIDAY work; the maintainer chose MIT in FRIDAY-005. Complete copy of the root LICENSE. |

`references/provenance.md` is this tree’s original attribution record and carries no upstream instructions. Both notices are included conservatively because shared resources combine the source projects. Revisions: C = `9c8ca3b1baca119aa2c2f6ded46454530d3e587a`; V = `21b71b68679c11184f49c23168852014bf6dde8b`.

## Licenses and status

[MIT — Douglas Cunha, 2025](../notices/agents-instructions-MIT.txt) and [MIT — Matheus Gomes, 2026](../notices/vibe-coding-toolkit-MIT.txt) apply to the identified upstream portions. [MIT — FRIDAY, Pablo Henrique Castelo, 2026](../notices/FRIDAY-MIT.txt) applies to original content, as explicitly chosen by the maintainer in FRIDAY-005. The upstream notices remain applicable to the identified portions. Content does not prove installation, discovery, or execution on the host.

The `state-and-recovery.md` reference includes original FRIDAY-008/PILOT-F-01 detail (08/11/2026): an independent copy checked before replacement, a validated temporary file, and rereading the result and copy. The same frozen sources and MIT notices apply; there is no runtime/helper.

## Conditional profiles FRIDAY-012

The contract adds only conditional routing to applicable profiles. Existing metadata, responsibilities, gates, and notices remain. Each profile states execution/combination status explicitly.

| Local file | Core source | Authorship and treatment |
| --- | --- | --- |
| [references/profiles/catalog.md](profiles/catalog.md) | `profiles/catalog.md` | Original FRIDAY-012 work under MIT per HIL-003 and the official sources cited in the profile; complete copy of the core. |
| [references/profiles/react-web.md](profiles/react-web.md) | `profiles/react-web.md` | Original FRIDAY-012 work under MIT per HIL-003 and the official sources cited in the profile; complete copy of the core. |
| [references/profiles/typescript-base.md](profiles/typescript-base.md) | `profiles/typescript-base.md` | Original FRIDAY-012 work under MIT per HIL-003 and the official sources cited in the profile; complete copy of the core. |
| [references/profiles/web-forms.md](profiles/web-forms.md) | `profiles/web-forms.md` | Original FRIDAY-012 work under MIT per HIL-003 and the official sources cited in the profile; complete copy of the core. |

## Conditional profiles FRIDAY-013

The two new profiles and the catalog are original FRIDAY work under HIL-003/FRIDAY-013 and the official sources listed in each profile. No upstream code was copied. Each adapter remains self-contained; existing notices are byte-for-byte unchanged. Factual validation status is in the profiles and FRIDAY-013 report.

| Local file | Core source | Authorship and treatment |
| --- | --- | --- |
| [references/profiles/catalog.md](profiles/catalog.md) | `profiles/catalog.md` | FRIDAY-013 catalog revision under MIT; complete copy of the core. |
| [references/profiles/nestjs-api.md](profiles/nestjs-api.md) | `profiles/nestjs-api.md` | Original FRIDAY-013 synthesis of HIL decisions and cited official documentation under MIT; complete copy of the core. |
| [references/profiles/postgres-typeorm.md](profiles/postgres-typeorm.md) | `profiles/postgres-typeorm.md` | Original FRIDAY-013 synthesis of HIL decisions and cited official documentation under MIT; complete copy of the core. |

## Conditional profiles FRIDAY-014

The MongoDB/Mongoose fixture was implemented and exercised in the locally approved HIL 2 scope; HIL-014-ACCEPT-001 accepted the observed local scope; the Claude client was not executed. Original FRIDAY content is under MIT. Existing notices remain byte-for-byte unchanged.

| Local file | Core source | Authorship and treatment |
| --- | --- | --- |
| `references/contract.md` | `contracts/friday-design-solution.md` | Conditional routing to `mongodb-mongoose`; links remapped for this self-contained tree. |
| `references/profiles/catalog.md` | `profiles/catalog.md` | Complete copy of the FRIDAY-014 updated catalog. |
| `references/profiles/nestjs-api.md` | `profiles/nestjs-api.md` | Complete copy of the FRIDAY-014 updated factual status. |
| `references/profiles/mongodb-mongoose.md` | `profiles/mongodb-mongoose.md` | Complete copy of the new FRIDAY-014 profile. |

## Conditional profile FRIDAY-015

`references/profiles/expo-mobile.md` and `references/profiles/catalog.md` are complete copies of the FRIDAY core, original work under HIL-003/FRIDAY-015, MIT. `references/contract.md` received only conditional routing and local remapping. Official sources are listed in the profile. Earlier notices remain. HIL-015-ACCEPT-001 accepted the observed Android scope; iOS and Claude were not tested.

## Conditional profile FRIDAY-016

`references/profiles/android-native.md` and `references/profiles/catalog.md` are complete copies of the FRIDAY core, original work under HIL-003/FRIDAY-016, MIT. `references/contract.md` received conditional routing and local remapping. Official sources are listed in the profile. Earlier notices remain. HIL-016-EXEC-001 authorized the local fixture; HIL-016-ACCEPT-001 accepted only the Kotlin/Compose combination observed in the local Android AVD. The Claude copy does not prove execution in that client.

FRIDAY-027 Gemini CLI adapter: copied from the Codex adapter at this repository revision; `SKILL.md` has Gemini-specific name, activation, question-tool and coexistence guidance. Bundled contracts retain logical `friday-*` IDs; Gemini invocations map them to `friday-gemini-*`. All upstream notices are unchanged.
