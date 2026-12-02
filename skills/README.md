# Catálogo de skills

[English](../docs/en/skills.md)

A primeira implementação de conteúdo está na bancada: **19 contratos comuns e 19 entradas para cada cliente, Codex, Claude Code e Gemini CLI experimental**. As árvores locais passaram por verificações estáticas de metadata, recursos e paridade. A FRIDAY-008 teve recorte documental Codex aceito pelo mantenedor e Claude explicitamente adiado; a FRIDAY-004 foi aceita para versionamento/publicação na FRIDAY-005. Isso não atesta todos os contratos em todos os clientes.

## Onde está cada peça

- [Catálogo](core/catalog.md): responsabilidades, bundles, `requires` e `requiresWhen`.
- [Contratos](core/contracts): autoria das 19 capacidades, com entradas, saídas e critérios.
- [Referências](core/references): HIL, estado/recuperação e qualidade/independência; ler por contexto.
- [Perfis condicionais](core/profiles/catalog.md): TypeScript, React web e formulários, copiados somente às capacidades pertinentes; combinação e limites explícitos.
- [Templates](core/templates): materiais para os artefatos do consumidor, incluindo exemplo JSON sem schema ou helper executável.
- [Adapter Codex](adapters/codex), [adapter Claude Code](adapters/claude-code) e [adapter Gemini CLI](adapters/gemini-cli): SKILL.md por capacidade com recursos locais autocontidos.
- [Origem por arquivo e avisos](../docs/research/CONTENT-PROVENANCE.md) e [verificações/limitações](../docs/validation/FRIDAY-004-content-checks.md).

As saídas são cópias reconciliadas do núcleo; não há gerador mantido das skills. O CLI e o menu locais tiveram HIL 3 nos recortes macOS temporários registrados na FRIDAY-017, sem instalação aceita em clientes reais; a [migração bilíngue FRIDAY-020](../docs/validation/FRIDAY-020-acceptance.md) recebeu aceite final no seu recorte documentado. Cada skill leva apenas seu contrato e recursos necessários, sem depender do clone FRIDAY, repositório upstream, symlink ou pasta irmã. Metadata usa somente name/description; o texto específico de cada host fica na entrada. Não há configuração, hook ou pré-autorização de tools embutida.

## Direção preservada

O kit cobre descoberta de produto, recorte, bootstrap/adoção, especificação, tarefas, execução, revisão, correções, aceite e retomada. O núcleo independe de Jira e de ferramentas externas obrigatórias; capacidades indisponíveis são pendências explícitas do ramo.

O fluxo preserva participação humana HIL, autorização ligada a conteúdo/escopo e decisões anteriores válidas. Especificações, decisões, planos concluídos e evidências permanecem no consumidor. Snapshot é pista e não cria consentimento. A cobertura comportamental observada permanece delimitada no relatório FRIDAY-008; não presumir equivalência com Claude ou outros fluxos.

## Perfis técnicos

As tecnologias são preferências condicionais, não dependências universais. Reutilizar arquitetura, UI, tokens e convenções existentes. Para web sem base de componentes: Mantine + styled-components; formulários com React Hook Form, Zod e `@hookform/resolvers`. Sem design definitivo, usar aparência provisória coerente e estados completos, limitados ao escopo. Expo/React Native e Kotlin/Android são perfis separados.

A primeira fixture web e seus checks práticos estão na [FRIDAY-012](../docs/validation/FRIDAY-012-web-profile.md), com revisão independente aprovada com notas e HIL 3 aceito no recorte documentado. A [FRIDAY-013](../docs/validation/FRIDAY-013-acceptance.md) teve aceite HIL 3 na combinação local NestJS/PostgreSQL documentada; migration run/revert e testes HTTP/persistência passaram. A FRIDAY-014 passou typecheck, build e testes integrados NestJS/Mongoose/MongoDB no recorte local; revisão independente concluída no follow-up e HIL 3 aceito no recorte local do [relatório](../docs/validation/FRIDAY-014-nest-mongodb-profile.md). Expo/React Native teve build e interação no AVD Android na FRIDAY-015; o follow-up independente aprovou as correções com notas e o HIL 3 aceitou o recorte Android observado. Kotlin/Android nativo recebeu HIL 3 somente no recorte Kotlin/Compose em AVD Android 17 arm64 da [FRIDAY-016](../docs/validation/FRIDAY-016-acceptance.md); iOS segue sem validação prática. As definições estão em [SOURCES](../docs/research/SOURCES.md) e nos [perfis técnicos](../docs/research/TECHNICAL-PROFILES.md).

## Continuidade

A [sequência aprovada](../docs/research/KIT-SPECIFICATION.md) avançou pelos perfis web e NestJS/PostgreSQL aceitos em seus recortes locais. Claude segue adiado por falta de acesso. O CLI local da FRIDAY-017 foi aceito no recorte documentado; release continua tarefa separada. As fixtures locais não são o instalador do kit.

Os avisos MIT aplicáveis acompanham o conteúdo derivado. O conteúdo próprio está sob [MIT](../LICENSE), conforme escolha do mantenedor; os avisos upstream foram preservados e cada saída inclui o aviso próprio. Nenhum pacote ou comando de instalação está publicado. O repositório público contém o estado de desenvolvimento.
