# Origem desta skill

Conteúdo da FRIDAY-004 com licença reconciliada na FRIDAY-005, revisão 2, 07/11/2026. Autoria compartilhada; adapter claude-code. Atribuição não exige buscar as fontes para executar a skill.

`SKILL.md`: descrição e roteamento FRIDAY derivados do contrato aprovado; instrução específica de host conforme [documentação Claude Code](https://code.claude.com/docs/en/skills). Metadata mínima, sem pré-autorização de tools, hooks, contexto fork ou dependência de plugin.

## Mapa por arquivo

| Arquivo local | Autoria no núcleo FRIDAY | Origem congelada e adaptação |
| --- | --- | --- |
| [references/contract.md](../references/contract.md) | `contracts/friday-design-solution.md` | [C: SKILLS/sdd-criar-techspec/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-criar-techspec/SKILL.md); [C: SKILLS/sdd-criar-techspec/assets/techspec.template.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-criar-techspec/assets/techspec.template.md). Síntese/adaptação ao desenho HIL-003: histórico preservado, autorização por escopo, fallback por capacidade, sem defaults .NET/Jira/auto. Contrato recebe somente remapeamento de links locais. |
| [references/hil.md](../references/hil.md) | `references/hil.md` | [C: SKILLS/sdd-triar/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-triar/SKILL.md); [C: SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md); [C: SKILLS/sdd-revisar-design/references/resolucao.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-design/references/resolucao.md). Adaptação concisa ao desenho FRIDAY; texto idêntico ao núcleo, com destinos relativos e perfis condicionais. |
| [references/state-and-recovery.md](../references/state-and-recovery.md) | `references/state-and-recovery.md` | [C: SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/estado-hil.md); [C: SKILLS/sdd-snapshot/references/carga.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-snapshot/references/carga.md); [V: templates/task-handoff.md.template](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/templates/task-handoff.md.template). Adaptação concisa ao desenho FRIDAY; texto idêntico ao núcleo, com destinos relativos e perfis condicionais. |
| [references/quality-and-independence.md](../references/quality-and-independence.md) | `references/quality-and-independence.md` | [C: SKILLS/sdd-revisar-codigo/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-codigo/SKILL.md); [C: SKILLS/sdd-revisar-design/SKILL.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-design/SKILL.md); [C: SKILLS/sdd-revisar-design/references/resolucao.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-revisar-design/references/resolucao.md); [C: SKILLS/sdd-explorar-conceito/references/lentes-conceito.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-explorar-conceito/references/lentes-conceito.md); [V: docs/06-project-defaults.md](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/docs/06-project-defaults.md). Adaptação concisa ao desenho FRIDAY; texto idêntico ao núcleo, com destinos relativos e perfis condicionais. |
| [assets/techspec.md](../assets/techspec.md) | `templates/techspec.md` | [C: SKILLS/sdd-criar-techspec/assets/techspec.template.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-criar-techspec/assets/techspec.template.md); [C: SKILLS/sdd-planejar-refatoracao/assets/TEMPLATE_TECHSPEC_REFACTOR.md](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-planejar-refatoracao/assets/TEMPLATE_TECHSPEC_REFACTOR.md). Adaptação concisa ao desenho FRIDAY; texto idêntico ao núcleo, com destinos relativos e perfis condicionais. |
| [notices/agents-instructions-MIT.txt](../notices/agents-instructions-MIT.txt) | `notices/agents-instructions-MIT.txt` | [C: LICENSE](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/LICENSE). Cópia integral do aviso MIT, sem alteração. |
| [notices/vibe-coding-toolkit-MIT.txt](../notices/vibe-coding-toolkit-MIT.txt) | `notices/vibe-coding-toolkit-MIT.txt` | [V: LICENSE](https://github.com/soumatheusgomes/vibe-coding-toolkit/blob/21b71b68679c11184f49c23168852014bf6dde8b/LICENSE). Cópia integral do aviso MIT, sem alteração. |
| [notices/FRIDAY-MIT.txt](../notices/FRIDAY-MIT.txt) | `notices/FRIDAY-MIT.txt` | Autoria própria FRIDAY, MIT escolhida pelo mantenedor na FRIDAY-005; cópia integral do LICENSE da raiz. |

`references/provenance.md` é registro original de atribuição desta árvore e não carrega instruções upstream. Os dois avisos são incluídos conservadoramente porque recursos comuns combinam as bases. Revisões: C = `9c8ca3b1baca119aa2c2f6ded46454530d3e587a`; V = `21b71b68679c11184f49c23168852014bf6dde8b`.

## Licenças e estado

[MIT — Douglas Cunha, 2025](../notices/agents-instructions-MIT.txt) e [MIT — Matheus Gomes, 2026](../notices/vibe-coding-toolkit-MIT.txt) aplicam-se às parcelas upstream identificadas. [MIT — FRIDAY, Pablo Henrique Castelo, 2026](../notices/FRIDAY-MIT.txt) aplica-se ao conteúdo próprio, conforme escolha explícita do mantenedor na FRIDAY-005. Os avisos upstream permanecem aplicáveis às parcelas identificadas. Conteúdo não comprova instalação, descoberta ou execução no host.

A referência `state-and-recovery.md` inclui detalhamento próprio FRIDAY-008/PILOT-F-01 (08/11/2026): cópia independente conferida antes da substituição, temporário validado e releitura de resultado/cópia. Mesmas origens congeladas e avisos MIT; sem runtime/helper.

## Perfis condicionais FRIDAY-012

O contrato acrescenta somente roteamento condicional para os perfis aplicáveis. Metadata, responsabilidades, gates e avisos existentes permanecem. Estado de execução/combinação fica explícito em cada perfil.

| Arquivo local | Fonte no núcleo | Autoria e tratamento |
| --- | --- | --- |
| [references/profiles/catalog.md](profiles/catalog.md) | `profiles/catalog.md` | Autoria própria FRIDAY-012 conforme HIL-003 e fontes oficiais citadas no perfil, MIT; cópia integral do core. |
| [references/profiles/react-web.md](profiles/react-web.md) | `profiles/react-web.md` | Autoria própria FRIDAY-012 conforme HIL-003 e fontes oficiais citadas no perfil, MIT; cópia integral do core. |
| [references/profiles/typescript-base.md](profiles/typescript-base.md) | `profiles/typescript-base.md` | Autoria própria FRIDAY-012 conforme HIL-003 e fontes oficiais citadas no perfil, MIT; cópia integral do core. |
| [references/profiles/web-forms.md](profiles/web-forms.md) | `profiles/web-forms.md` | Autoria própria FRIDAY-012 conforme HIL-003 e fontes oficiais citadas no perfil, MIT; cópia integral do core. |

## Perfis condicionais FRIDAY-013

Os dois perfis novos e o catálogo são autoria própria FRIDAY conforme HIL-003/FRIDAY-013 e as fontes oficiais listadas em cada perfil. Não há código upstream copiado. Cada adapter conserva sua árvore autocontida; notices existentes seguem byte a byte. Estado de validação factual consta nos perfis e no relatório FRIDAY-013.

| Arquivo local | Fonte no núcleo | Autoria e tratamento |
| --- | --- | --- |
| [references/profiles/catalog.md](profiles/catalog.md) | `profiles/catalog.md` | Catálogo revisado FRIDAY-013, MIT; cópia integral do core. |
| [references/profiles/nestjs-api.md](profiles/nestjs-api.md) | `profiles/nestjs-api.md` | Síntese própria FRIDAY-013 de decisões HIL e documentação oficial citada, MIT; cópia integral do core. |
| [references/profiles/postgres-typeorm.md](profiles/postgres-typeorm.md) | `profiles/postgres-typeorm.md` | Síntese própria FRIDAY-013 de decisões HIL e documentação oficial citada, MIT; cópia integral do core. |

## Perfis condicionais FRIDAY-014

A fixture MongoDB/Mongoose foi implementada e exercitada no recorte local aprovado em HIL 2; HIL-014-ACCEPT-001 aceitou o recorte local observado; cliente Claude não executado. Conteúdo próprio FRIDAY sob MIT. Avisos existentes continuam byte a byte.

| Arquivo local | Fonte no núcleo | Autoria e tratamento |
| --- | --- | --- |
| `references/contract.md` | `contracts/friday-design-solution.md` | Roteamento condicional para `mongodb-mongoose`; links remapeados para esta árvore autocontida. |
| `references/profiles/catalog.md` | `profiles/catalog.md` | Cópia integral do catálogo atualizado FRIDAY-014. |
| `references/profiles/nestjs-api.md` | `profiles/nestjs-api.md` | Cópia integral do estado factual atualizado FRIDAY-014. |
| `references/profiles/mongodb-mongoose.md` | `profiles/mongodb-mongoose.md` | Cópia integral do perfil novo FRIDAY-014. |

## Perfil condicional FRIDAY-015

`references/profiles/expo-mobile.md` e `references/profiles/catalog.md` são cópias integrais do core FRIDAY, autoria própria conforme HIL-003/FRIDAY-015, MIT. `references/contract.md` recebeu apenas roteamento condicional e remapeamento local. Fontes oficiais constam no perfil. Avisos anteriores permanecem. HIL-015-ACCEPT-001 aceitou o recorte Android observado; iOS e Claude não testados.

## Perfil condicional FRIDAY-016

`references/profiles/android-native.md` e `references/profiles/catalog.md` são cópias integrais do core FRIDAY, autoria própria conforme HIL-003/FRIDAY-016, MIT. `references/contract.md` recebeu roteamento condicional e remapeamento local. Fontes oficiais constam no perfil. Avisos anteriores permanecem. HIL-016-EXEC-001 autorizou a fixture local; HIL-016-ACCEPT-001 aceitou somente a combinação Kotlin/Compose observada no AVD Android local. A cópia para Claude não prova execução nesse cliente.
