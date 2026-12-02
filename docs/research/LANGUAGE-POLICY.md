# Approved language policy / Política de idiomas aprovada

This records the approved FRIDAY-020 contract. The English instructional base, documentation pairs, and local installer localization were completed under the [FRIDAY-020 plan](../plans/completed/FRIDAY-020-language-migration.md), independently reviewed with notes, and accepted within the observed scope in [HIL-020-ACCEPT-001](../validation/FRIDAY-020-acceptance.md).

## Canonical content

English will be the authoring language for skill contracts, profiles, references, templates, and skill frontmatter. The Codex and Claude Code adapters must carry equivalent local resources. IDs, HIL gates, paths, JSON keys, quoted sources, and license notices retain their established form. Historical decisions and evidence remain in their original language and date.

## Interaction and artifacts

For conversation, follow the user's explicit language. Otherwise use the predominant language of the consuming project's current documentation, then the conversation language, then English. For an artifact, an explicit user instruction wins; otherwise use the project's predominant current documentation language, then the conversation language, then English. Record the artifact choice in the delivery plan or decision. Ask only when competing language signals materially affect the result. Canonical English templates describe structure; they do not force a consuming project's output language.

## Installer

The TTY menu must offer English and Português (Brasil) before selecting an action. `--lang en|pt-BR` will override `FRIDAY_LANG`, `LC_ALL`, `LC_MESSAGES`, and `LANG`, in that order. An absent or unsupported value falls back to English. No preference is persisted. Human output must use the selected language; `--json` must retain schema version 1, stable structural values, and canonical English prose. Free text such as descriptions and reasons is presentation text, not an automation key.

## Português brasileiro

O inglês é a fonte de autoria das skills. Na conversa e nos artefatos, uma instrução explícita do usuário prevalece; depois vêm a documentação corrente do projeto, o idioma da conversa e o inglês. O idioma escolhido para artefatos deve constar no plano ou decisão. No instalador, `--lang` prevalece sobre as variáveis de ambiente, sem preferência persistida. O JSON conserva sua estrutura e prosa canônica em inglês. Registros históricos e avisos de licença mantêm o idioma original.

## Terminology / Terminologia

| English | Português (Brasil) | Stable marker |
| --- | --- | --- |
| human decision gate | ponto de decisão humana | HIL |
| specification driven development | desenvolvimento guiado por especificações | SDD |
| triage | triagem | `friday-triage` |
| product | produto | HIL 1 |
| solution and execution | solução e execução | HIL 2 |
| final acceptance | aceite final | HIL 3 |
| independent review | revisão independente | `friday-review` |
| checkpoint | checkpoint | `friday-checkpoint` |

Approved contract: [FRIDAY-020](../specs/FRIDAY-020-language-contract.md). Implementation, validation, and limits are recorded in the [completed plan](../plans/completed/FRIDAY-020-language-migration.md) and [acceptance](../validation/FRIDAY-020-acceptance.md).
