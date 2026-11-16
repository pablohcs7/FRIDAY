# FRIDAY-017 — menu interativo do instalador

> **Status:** DONE — HIL-017-MENU-ACCEPT-001
>
> **Etapa:** extensão do CLI local após HIL-017-ACCEPT-001

## Objetivo

Adicionar um menu TTY inicial para escolher ação, escopo, agentes e bundles/skills, conferir a prévia e confirmar a operação, preservando os comandos por flags para automação. Registrar uma sessão de terminal por etapas como evidência.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/research/INSTALLER-SPECIFICATION.md`, `docs/plans/EXECUTION-STATE.md`, `docs/plans/TASK-TEMPLATE.md`, `docs/plans/completed/FRIDAY-017-installer-cli.md`, `docs/validation/FRIDAY-017-installer-cli.md` e o `wizard.ts` do `agents-instructions` na revisão congelada `9c8ca3b1baca119aa2c2f6ded46454530d3e587a`.

## Dependências e autorização

O mantenedor pediu explicitamente criar e testar o menu nesta etapa, semelhante ao `agents-instructions`, e registrar prints do terminal se possível. HIL-017-ACCEPT-001 cobre a versão anterior; esta extensão requer validação e aceite próprios antes de ser classificada como aceita. Nenhuma instalação em clientes reais, commit ou publicação foi autorizada.

## Estado identificado

O CLI privado tem cinco comandos por flags, catálogo local e 24 testes. Não possui wizard; sem argumentos retorna erro. O upstream congelado usa ação → escopo → agentes → bundles/skills → prévia/confirmar. Seu `skills.yaml`, symlink, motor externo e métodos adicionais não pertencem ao FRIDAY.

## Escopo e não escopo

Abrir menu quando o CLI for chamado sem argumentos em TTY. Permitir `install`, `update`, `remove`, `list` e `doctor`; projeto ou usuário; Codex/Claude; seleção múltipla de bundles ou skills no install e gerenciadas em update/remove; prévia e confirmação antes de escrita. Manter flags, JSON e proteção transacional. Testes mutantes apenas em raízes temporárias, com captura de sessão TTY. Fora: instalar em home/cliente real, manifest `skills.yaml`, symlink, `--force`, nova dependência, rede, release e matriz Windows/Linux.

## Decisões permitidas autonomamente

Usar `readline` nativo para menus numerados e busca, sem alterar pins/lock. Escolher textos, navegação e fixture TTY dentro do contrato. Mudança material de targets, estado, dependências ou política de conflito requer nova reconciliação.

## ADRs e impactos

O menu é uma camada TTY sobre o mesmo `prepare`/`apply` e os mesmos caminhos/estado. Não altera schema/JSON dos comandos existentes. Sem TTY, execução sem argumentos deve falhar de modo acionável; não aguardar input. Cancelamento antes da aplicação não escreve no alvo.

## Plano de implementação

1. Implementar seleção TTY e encaminhar ao fluxo existente.
2. Testar navegação, seleção, cancelamento, ausência de TTY e comandos por flags; usar HOME/CWD temporários.
3. Capturar transcrição por etapa de sessão real em pseudo-terminal e revisar paths/dados; registrar limitações.
4. Atualizar README, relatório, estado e preparar revisão independente da nova interface.

## Arquivos e módulos esperados

`installer/src/wizard.ts`, `installer/src/cli.ts`, `installer/test/`, `installer/README.md`, `docs/validation/`, `docs/validation/evidence/FRIDAY-017-installer-menu/`, `docs/plans/EXECUTION-STATE.md` e `docs/plans/HANDOFF.md`.

## Estratégia de validação

Typecheck estrito, build, suíte Node e cenários em pseudo-terminal: fluxo completo, escolha de bundle/skill, cancelamento, EOF/sem TTY e proteção de home real. Evidência de terminal somente em raiz temporária. Repetir smoke dos comandos por flags. Não iniciar serviço.

## Riscos conhecidos

Terminal e sinais variam entre plataformas; macOS arm64/Node 24 não prova Windows/Linux/Node 26. Uma transcrição TTY contém sequências de controle e caminhos; sanitizar apenas a cópia para evidência, preservando arquivo bruto temporário até conferência. O follow-up independente foi concluído; o aceite se limita ao recorte testado.

## Critérios de aceite

- [x] Menu TTY completo e somente leitura até a confirmação nos cenários executados.
- [x] Comandos por flags e JSON preservados nos checks executados.
- [x] Checks e sessão de terminal registrados.
- [x] Revisão independente no recorte observado, com parecer `approved_with_notes`.
- [x] Novo aceite HIL 3 do menu no recorte observado.
- [x] Estado atualizado e plano arquivado após aceite.

## Resultado da execução

`pnpm run typecheck`, `pnpm run build`, 24/24 testes Node e dez cenários PTY/flags passaram em 12/11/2026 no macOS arm64/Node 24.14.0. Os fluxos de instalação, cancelamento, listagem, atualização, diagnóstico, remoção, Ctrl-C e mudança após prévia estão em [transcrições sanitizadas](../../validation/evidence/FRIDAY-017-installer-menu/README.md). [R-017-menu-01](../../validation/evidence/FRIDAY-017-installer-menu/review-independent-01.md) rejeitou a primeira versão por P1/P2 e qualificou P3; o autor corrigiu P1/P2 e delimitou P3 no [relatório](../../validation/FRIDAY-017-interactive-menu.md). [R-017-menu-02](../../validation/evidence/FRIDAY-017-installer-menu/review-independent-02.md) aprovou as correções com notas e sem bloqueador. Novo HIL 3 pendente. Nenhuma instalação real, commit ou publicação.

## Retomada — apresentação do menu — 16/11/2026

O mantenedor experimentou o fluxo e pediu melhoria visual. Ajustar apenas a apresentação TTY: hierarquia de etapas, resumos das escolhas, prévia mais legível e cores opcionais respeitando `NO_COLOR`. Preservar números das opções, ordem do fluxo, confirmação, motor, flags/JSON e escopo de testes temporários. Atualizar capturas e relatório após typecheck, build e cenários PTY. A revisão R-017-menu-02 descreve a versão anterior à melhoria; novo exame da apresentação e aceite do menu continuam pendentes. Sem instalar skills em clientes reais, commit ou publicação.

Resultado: etapas `01` a `05`, escolhas confirmadas, resumo e mudanças da prévia com símbolos/cores opcionais foram adicionados. As [capturas atualizadas](../../validation/evidence/FRIDAY-017-installer-menu/README.md) preservam o layout textual. Typecheck, build, 24/24 testes e dez cenários PTY/flags passaram novamente em 16/11/2026; a fixture repetida com `NO_COLOR=1` confirmou ausência das cores do menu. O autor conferiu a transcrição de instalação, cancelamento e divergência de prévia, ausência de caminhos reais nas cópias e `git diff --check`. R-017-menu-02 continua como parecer da lógica anterior ao ajuste visual; novo aceite segue pendente.

Retomada no mesmo dia: pedido para melhorar `q cancela` e destacá-lo em vermelho. O prompt agora usa `q para sair` com ANSI vermelho somente em TTY e sem `NO_COLOR`. A fixture confere texto sanitizado, cor bruta e modo sem cor; typecheck, build e 24 testes passaram, e os dez cenários PTY/flags passaram com e sem `NO_COLOR`. Capturas atualizadas; sem mudança no motor, no fluxo ou nos limites de autorização. Aceite segue pendente.

## Retomada — listagem das skills — 16/11/2026

O mantenedor pediu uma listagem de skills mais clara e informações úteis por item. Usar metadados já presentes no catálogo e no inventário do escopo selecionado: ID, descrição legível, requisitos diretos, integrações condicionais resumidas e situação por cliente. Aplicar à busca de instalação, à lista gerenciada de atualização/remoção e à ação de listagem, preservando ordem, números e seleção onde houver. Quebrar linhas pela largura do terminal sem cortar palavras; manter `NO_COLOR`. Atualizar capturas e checks em raízes temporárias. Nenhuma alteração em catálogo, motor, destinos, clientes reais, commit ou publicação.

Resultado: a mesma apresentação detalhada serve à busca, às opções gerenciadas e à ação de listagem. O catálogo e o inventário fornecem descrição, requisitos diretos, integrações condicionais e situação por cliente; não há nova fonte de dados. A largura desconhecida do PTY usa 80 colunas como padrão. [Capturas](../../validation/evidence/FRIDAY-017-installer-menu/README.md) atualizadas, inclusive busca de `run-tasks` com requisitos e listagem completa. Typecheck, build, 24 testes Node e onze cenários PTY/flags passaram com cor e sob `NO_COLOR=1` (typecheck/build/testes Node executados uma vez; a fixture PTY foi repetida). Revisão do autor: listagem legível, status gerenciado/disponível, links e `git diff --check`. Aceite do menu pendente.

## Fechamento — 16/11/2026

O mantenedor respondeu “agora parece estar bom pode aprovar e prosseguir” após os ajustes finais. [HIL-017-MENU-ACCEPT-001](../../validation/FRIDAY-017-menu-acceptance.md) aceita somente o menu no macOS arm64/Node 24.14.0 em raízes temporárias, com onze cenários PTY/flags e os limites registrados. O plano foi arquivado. Não houve instalação em cliente real, commit, push ou publicação.
