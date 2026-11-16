# Origem desta skill

Conteúdo da FRIDAY-004 com licença reconciliada na FRIDAY-005, revisão 2, 07/11/2026. Autoria compartilhada; adapter claude-code. Atribuição não exige buscar as fontes para executar a skill.

`SKILL.md`: descrição e roteamento FRIDAY derivados do contrato aprovado; instrução específica de host conforme [documentação Claude Code](https://code.claude.com/docs/en/skills). Metadata mínima, sem pré-autorização de tools, hooks, contexto fork ou dependência de plugin.

## Mapa por arquivo

| Arquivo local | Autoria no núcleo FRIDAY | Origem congelada e adaptação |
| --- | --- | --- |
| [references/contract.md](../references/contract.md) | `contracts/friday-triage.md` | [C: SKILLS/sdd-triar/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-triar/SKILL.md). Síntese/adaptação ao desenho HIL-003: histórico preservado, autorização por escopo, fallback por capacidade, sem defaults .NET/Jira/auto. Contrato recebe somente remapeamento de links locais. |
| [references/hil.md](../references/hil.md) | `references/hil.md` | [C: SKILLS/sdd-triar/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-triar/SKILL.md); [C: SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md); [C: SKILLS/sdd-revisar-design/references/resolucao.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-design/references/resolucao.md). Adaptação concisa ao desenho FRIDAY; texto idêntico ao núcleo, com destinos relativos e perfis condicionais. |
| [references/state-and-recovery.md](../references/state-and-recovery.md) | `references/state-and-recovery.md` | [C: SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md); [C: SKILLS/sdd-snapshot/references/carga.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-snapshot/references/carga.md); [V: templates/task-handoff.md.template](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/templates/task-handoff.md.template). Adaptação concisa ao desenho FRIDAY; texto idêntico ao núcleo, com destinos relativos e perfis condicionais. |
| [assets/decisions.md](../assets/decisions.md) | `templates/decisions.md` | [C: SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md). Adaptação concisa ao desenho FRIDAY; texto idêntico ao núcleo, com destinos relativos e perfis condicionais. |
| [notices/agents-instructions-MIT.txt](../notices/agents-instructions-MIT.txt) | `notices/agents-instructions-MIT.txt` | [C: LICENSE](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/LICENSE). Cópia integral do aviso MIT, sem alteração. |
| [notices/vibe-coding-toolkit-MIT.txt](../notices/vibe-coding-toolkit-MIT.txt) | `notices/vibe-coding-toolkit-MIT.txt` | [V: LICENSE](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/LICENSE). Cópia integral do aviso MIT, sem alteração. |
| [notices/FRIDAY-MIT.txt](../notices/FRIDAY-MIT.txt) | `notices/FRIDAY-MIT.txt` | Autoria própria FRIDAY, MIT escolhida pelo mantenedor na FRIDAY-005; cópia integral do LICENSE da raiz. |

`references/provenance.md` é registro original de atribuição desta árvore e não carrega instruções upstream. Os dois avisos são incluídos conservadoramente porque recursos comuns combinam as bases. Revisões: C = `9c8ca3b1baca119aa2c2f6ded46454530d3e587a`; V = `21b71b68679c11184f49c23168852014bf6dde8b`.

## Licenças e estado

[MIT — Douglas Cunha, 2025](../notices/agents-instructions-MIT.txt) e [MIT — Matheus Gomes, 2026](../notices/vibe-coding-toolkit-MIT.txt) aplicam-se às parcelas upstream identificadas. [MIT — FRIDAY, Pablo Henrique Castelo, 2026](../notices/FRIDAY-MIT.txt) aplica-se ao conteúdo próprio, conforme escolha explícita do mantenedor na FRIDAY-005. Os avisos upstream permanecem aplicáveis às parcelas identificadas. Conteúdo não comprova instalação, descoberta ou execução no host.

A referência `state-and-recovery.md` inclui detalhamento próprio FRIDAY-008/PILOT-F-01 (08/11/2026): cópia independente conferida antes da substituição, temporário validado e releitura de resultado/cópia. Mesmas origens congeladas e avisos MIT; sem runtime/helper.
