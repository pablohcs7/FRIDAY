# Origin of this skill

FRIDAY-004 content with licenses reconciled in FRIDAY-005, revision 2, 07/11/2026. Shared authorship; Gemini CLI adapter derived from the Codex adapter in FRIDAY-027. Attribution does not require fetching sources to run the skill.

FRIDAY-025 adds original FRIDAY guidance for native structured human questions to `SKILL.md` and `references/hil.md`. The frozen upstream revisions and MIT notices remain unchanged.

`SKILL.md`: FRIDAY description and routing derived from the approved contract; host-specific instruction follows [Gemini CLI Agent Skills documentation](https://geminicli.com/docs/cli/skills/). Minimal metadata, without preauthorized tools, hooks, forked context, or plugin dependency.

FRIDAY-025 clarifies repeated bounded waits for asynchronous questions, subject to actual host limits; no client behavior is presumed.

FRIDAY-029 adds original continuity guidance based on the Inventory workflow and the Colibri continuity protocol; upstream notices remain applicable.

## File-by-file map

| Local file | Authorship in the FRIDAY core | Frozen source and adaptation |
| --- | --- | --- |
| [references/contract.md](../references/contract.md) | `contracts/friday-triage.md` | [C: SKILLS/sdd-triar/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-triar/SKILL.md). Synthesis/adaptation to the HIL-003 design: history preserved, scope-bound authorization, capability fallback, and no .NET/Jira/auto defaults. The contract receives local link remapping; Gemini invocations use the adapter name mapping stated in `SKILL.md`. |
| [references/language.md](../references/language.md) | Original FRIDAY-020 work | Local EN/PT-BR guidance per HIL-020-LANG-001; original content under [FRIDAY MIT](../notices/FRIDAY-MIT.txt), without an additional upstream source. |
| [references/hil.md](../references/hil.md) | `references/hil.md` | [C: SKILLS/sdd-triar/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-triar/SKILL.md); [C: SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md); [C: SKILLS/sdd-revisar-design/references/resolucao.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-design/references/resolucao.md). Concise adaptation to the FRIDAY design; content identical to the core, with relative destinations and conditional profiles. |
| [references/state-and-recovery.md](../references/state-and-recovery.md) | `references/state-and-recovery.md` | [C: SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md); [C: SKILLS/sdd-snapshot/references/carga.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-snapshot/references/carga.md); [V: templates/task-handoff.md.template](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/templates/task-handoff.md.template). Concise adaptation to the FRIDAY design; content identical to the core, with relative destinations and conditional profiles. |
| [assets/decisions.md](../assets/decisions.md) | `templates/decisions.md` | [C: SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md). Concise adaptation to the FRIDAY design; content identical to the core, with relative destinations and conditional profiles. |
| [notices/agents-instructions-MIT.txt](../notices/agents-instructions-MIT.txt) | `notices/agents-instructions-MIT.txt` | [C: LICENSE](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/LICENSE). Complete, unchanged copy of the MIT notice. |
| [notices/vibe-coding-toolkit-MIT.txt](../notices/vibe-coding-toolkit-MIT.txt) | `notices/vibe-coding-toolkit-MIT.txt` | [V: LICENSE](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/LICENSE). Complete, unchanged copy of the MIT notice. |
| [notices/FRIDAY-MIT.txt](../notices/FRIDAY-MIT.txt) | `notices/FRIDAY-MIT.txt` | Original FRIDAY work; the maintainer chose MIT in FRIDAY-005. Complete copy of the root LICENSE. |

`references/provenance.md` is this tree’s original attribution record and carries no upstream instructions. Both notices are included conservatively because shared resources combine the source projects. Revisions: C = `9c8ca3b1baca119aa2c2f6ded46454530d3e587a`; V = `21b71b68679c11184f49c23168852014bf6dde8b`.

## Licenses and status

[MIT — Douglas Cunha, 2025](../notices/agents-instructions-MIT.txt) and [MIT — Matheus Gomes, 2026](../notices/vibe-coding-toolkit-MIT.txt) apply to the identified upstream portions. [MIT — FRIDAY, Pablo Henrique Castelo, 2026](../notices/FRIDAY-MIT.txt) applies to original content, as explicitly chosen by the maintainer in FRIDAY-005. The upstream notices remain applicable to the identified portions. Content does not prove installation, discovery, or execution on the host.

The `state-and-recovery.md` reference includes original FRIDAY-008/PILOT-F-01 detail (08/11/2026): an independent copy checked before replacement, a validated temporary file, and rereading the result and copy. The same frozen sources and MIT notices apply; there is no runtime/helper.

FRIDAY-027 Gemini CLI adapter: copied from the Codex adapter at this repository revision; `SKILL.md` has Gemini-specific name, activation, question-tool and coexistence guidance. Bundled contracts retain logical `friday-*` IDs; Gemini invocations map them to `friday-gemini-*`. All upstream notices are unchanged.
