# FRIDAY-017 — CLI local do instalador

> **Status:** DONE — HIL-017-ACCEPT-001 aceitou o recorte local; R-017-03 concluiu a revisão posterior
>
> **Etapa:** Roadmap step 4 — CLI

## Objetivo

Implementar, após HIL 2 próprio, um CLI Node.js/TypeScript para listar, instalar, atualizar e remover skills FRIDAY e diagnosticar pré-requisitos, com catálogo local validado, prévia, proteção de arquivos manuais e recuperação de transações. A primeira validação prática será em macOS arm64 e diretórios temporários; Windows/Linux exigem execução própria antes de alegar suporte verificado ou release.

## Fontes de verdade

[AGENTS](../../../AGENTS.md), [README](../../../README.md), [SOURCES](../../research/SOURCES.md), [KIT-SPECIFICATION](../../research/KIT-SPECIFICATION.md), [INSTALLER-SPECIFICATION](../../research/INSTALLER-SPECIFICATION.md), [DEPENDENCIES](../../research/DEPENDENCIES.md), [catálogo de conteúdo](../../../skills/core/catalog.md), [EXECUTION-STATE](../EXECUTION-STATE.md), [HANDOFF](../HANDOFF.md), [TASK-TEMPLATE](../TASK-TEMPLATE.md) e [pacote HIL 2 FRIDAY-017](../../specs/FRIDAY-017-installer-cli.md).

## Dependências e autorização

HIL-003-05 aprovou a direção do instalador, mas HIL-003-07 exige autorização por tarefa concreta. FRIDAY-012 a 016 validaram perfis em recortes próprios e não autorizam instalar skills em diretórios de clientes. **HIL-017-EXEC-001:** após a pergunta explícita sobre aprovar a opção A da [proposta](../../specs/FRIDAY-017-installer-cli.md), o mantenedor respondeu “vamos prosseguir” em 12/11/2026. O recorte local, os pins candidatos, o tráfego npm limitado e os testes em temporários foram aprovados; HIL 3, instalação em clientes reais, commit, push, release e publicação não foram. Claude permanece adiado.

## Estado identificado

No preflight de 11/11/2026, `installer/` continha somente README; a raiz não tinha `package.json` nem workspace. Existem 19 skills por adapter Codex/Claude, com catálogo documental, bundles e notices. Host observado: macOS arm64, Node 24.14.0, pnpm 12.4.1, npm 11.9.0; nenhum PowerShell foi encontrado no PATH. Git `main...origin/main` possuía muitas alterações locais prévias, preservadas. A execução autorizada e seus efeitos estão no [relatório](../../validation/FRIDAY-017-installer-cli.md).

## Escopo e não escopo

Escopo proposto: pacote local isolado sob `installer/`, catálogo gerado dos adapters existentes com hashes/notices, cinco comandos aprovados (`list`, `install`, `update`, `remove`, `doctor`), seleção explícita de agente/escopo, prévia/JSON, cópia nativa, estado/propriedade, lock/journal/rollback/recuperação, testes de falha e pacote compilado inspecionável. Testes de escrita só em diretórios temporários próprios, inclusive escopo `user` por injeção de caminho de teste.

Fora: instalação em `.agents/`/`.claude/` reais do mantenedor, configs/credenciais/hooks de clientes, raiz do projeto, ferramentas da máquina, bibliotecas de apps, motor externo `skills`, rede em runtime, telemetria, wizard TTY nesta entrega, CI, VMs/containers para matriz, autenticação, commit, push e publicação. Descoberta real em Claude segue adiada. A ausência de wizard é permitida pela especificação; flags explícitas serão a interface da primeira entrega.

## Decisões permitidas autonomamente

Detalhes internos de módulos, nomes de funções, mensagens e organização de testes que preservem o contrato HIL 2. Alterar versões, hosts de download, formato público do CLI/JSON/estado, alcance de escrita, política de conflitos/recuperação, targets ou execução em Windows/Linux exige reconciliação material antes do efeito.

## ADRs e impactos

- Catálogo e payload gerados a partir do conteúdo FRIDAY atual; cada arquivo do adapter mantém seus notices e hash. Nenhum conteúdo upstream novo será incorporado por inferência.
- `installer/` é pacote ESM TypeScript estrito, isolado da raiz; runtime Node 24 como piso proposto e Node 26 como alvo a validar. `@clack/prompts` fica fora porque wizard é opcional; reduz dependências e evita TTY acidental.
- `--dry-run`/`list`/`doctor` não escrevem. Mutação exige alvo e seleção explícitos, prévia revalidada sob lock e confirmação TTY ou `--yes`; arquivos manuais/modificados bloqueiam, sem `--force`.
- Estado e journal ficam no escopo alvo apenas após mutação autorizada. Não há migration de dados de aplicativo, API de rede ou mudança em configurações de cliente.

## Plano de implementação

| Unidade | Dependência | Resultado e evidência esperada |
| --- | --- | --- |
| 017-01 | HIL-017-EXEC-001 | Conferir pins, scripts, licenças, rede e baseline Git; criar pacote isolado e lock |
| 017-02 | 017-01 | Gerar/validar catálogo com 19 IDs, bundles, manifests, hashes, paths e notices; testes de rejeição |
| 017-03 | 017-02 | Implementar parser, seleção, prévia somente leitura, `list`, `doctor` e JSON/exit codes |
| 017-04 | 017-03 | Implementar propriedade, `install`/`update`/`remove`, lock, journal, rollback e recuperação |
| 017-05 | 017-04 | Exercitar lifecycle/fault injection em raízes temporárias, pacote compilado sem tooling dev, revisão independente e relatório |
| 017-06 | 017-05 | Preparar HIL 3 com alcance macOS/limites; arquivar só após aceite específico |

## Arquivos e módulos esperados

`installer/package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `src/`, `test/`, artefatos de catálogo/empacotamento e `installer/README.md`; [Relatório](../../validation/FRIDAY-017-installer-cli.md) e [evidências](../../validation/evidence/FRIDAY-017-installer-cli/README.md) da execução autorizada. Atualizações de `SOURCES`, `DEPENDENCIES`, `EXECUTION-STATE` e `HANDOFF` conforme resultados.

## Estratégia de validação

Após aprovação: instalação isolada com lock/sem lifecycle scripts, typecheck estrito, build, `node:test` e testes de integração em `mkdtemp`/raízes injetadas. Cobrir todos os cinco comandos, ambos adapters/escopos, bundle/closure, manual/modified/extra/missing, idempotência, symlink/junction simulado quando viável, Unicode/case, plano alterado, duas instâncias, falhas injetadas em journal/rename/estado/rollback, JSON em erro, `--dry-run` sem escrita e smoke de pacote compilado sem pnpm. Windows x64/Linux x64 permanecem `not run` até ambientes próprios. Nenhum teste modifica home real, clientes ou projeto consumidor.

## Riscos conhecidos

Lock/journal/rollback e diferenças de filesystem são o risco central; macOS não prova Windows/Linux. Registry metadata não prova scripts, integridade dos tarballs ou licenças transitivas. Hash local detecta drift, não autentica a distribuição. Muitas alterações preexistentes exigem diff por escopo. Sem acesso Claude, descoberta nesse cliente não pode ser atestada. O custo de execução é tráfego npm e CPU/disco locais, sem serviço pago previsto.

## Critérios de aceite

- [x] Próxima tarefa identificada na sequência aprovada e proposta HIL 2 preparada sem efeitos de instalação.
- [x] HIL-017-EXEC-001 explícito antes de pacote, download de tarballs, build ou teste mutante.
- [x] Cinco comandos e catálogo local funcionam no recorte temporário macOS exercitado, com guardas de propriedade e recuperação testadas nos cenários do relatório.
- [x] Checks e limites registrados; revisão da última correção concluída com `approved_with_notes`.
- [x] HIL 3 específico do mantenedor registrado para o recorte local.
- [x] Revisão da última correção e fechamento do plano; arquivado após reconciliar o parecer.

## Resultado da execução

HIL 2 aprovado em 12/11/2026. Antes da execução, a consulta confirmou registry `https://registry.npmjs.org/`, o host Node 24.14.0/pnpm 12.4.1 e a ausência do CLI prévio. O pacote privado foi criado apenas em `installer/`; cinco comandos, catálogo 19 skills/cinco bundles, lock e cópia nativa com estado/journal/recuperação foram implementados. `pnpm install --offline --frozen-lockfile --ignore-scripts`, typecheck, build, 15 testes e `pnpm audit --prod` passaram no recorte local, conforme [relatório](../../validation/FRIDAY-017-installer-cli.md). O primeiro lock com `packageManager`, o build com `nlink` de diretórios e expectativas de teste de path/owner produziram falhas intermediárias, tratadas e registradas. Não houve instalação em cliente/home real. A revisão feita pelo autor não substitui parecer independente; [pacote de revisão](../../validation/evidence/FRIDAY-017-installer-cli/review-request.md) preparado. HIL 3 e arquivo em `completed/` aguardam essa etapa e decisão própria. Sem commit, push ou publicação.

R-017-01 foi concluída em contexto independente e emitiu [`rejected`](../../validation/evidence/FRIDAY-017-installer-cli/review-independent-01.md): duas falhas P1 de preservação/recovery e uma lacuna P2 em nomes Windows. Os checks existentes passaram novamente, mas não cobrem as falhas reproduzidas. A implementação permanece ativa para correções e nova revisão; HIL 3 não foi solicitado.

Após R-017-01, o autor reforçou a revalidação dos destinos depois do journal e após a transferência ao backup, a criação exclusiva de novos destinos, e a verificação de todos os backups antes do rollback ou cleanup. A validação de nomes Windows cobre também os dígitos sobrescritos de COM/LPT. Typecheck, build e 20/20 testes passaram; cinco testes novos exercitam as janelas e a recuperação descritas no [relatório atualizado](../../validation/FRIDAY-017-installer-cli.md). O [pedido de follow-up](../../validation/evidence/FRIDAY-017-installer-cli/review-followup-request.md) está pronto para um contexto que não escreveu as correções. O parecer original e os hashes do checkpoint inicial permanecem históricos. HIL 3, instalação real e distribuição continuam pendentes; sem commit, push ou publicação.

O [follow-up independente R-017-02](../../validation/evidence/FRIDAY-017-installer-cli/review-independent-02.md) repetiu as reproduções dos três achados, `replace` e rollback com arquivo externo, além de typecheck, build, 20 testes e hashes atuais. Parecer `approved_with_notes`, sem novo bloqueio no recorte local. HIL 3 permanece pendente; R-017-01 continua historicamente `rejected`.

Em 12/11/2026, o mantenedor pediu resolver desde já a nota de R-017-02 sobre crash durante cópia parcial. Recorte: marcar a pasta criada pela transação antes de copiar arquivos, permitir rollback automático após crash somente quando o marcador corresponde ao journal e todos os arquivos presentes têm hashes esperados, e preservar journal/lock e conteúdo divergente para revisão manual. Exercitar `create`, `replace` e conteúdo externo em raízes temporárias, atualizar relatório/evidências e pedir revisão independente desta nova mudança antes de HIL 3. Não ampliar clientes, plataformas, dependências, publicação ou formato público do CLI/estado.

A correção foi implementada com marcador de token e validação dos arquivos e diretórios presentes. Quatro testes novos cobrem crash entre arquivos em `create`/`replace`, arquivo externo e diretório externo vazio. Typecheck, build, 24/24 testes e nove hashes atuais passaram no macOS arm64/Node 24.14.0. A recuperação automática continua deliberadamente limitada: arquivo parcialmente gravado ou crash antes do marcador exige revisão manual, com journal/lock preservados. [Relatório](../../validation/FRIDAY-017-installer-cli.md) e [pedido de revisão](../../validation/evidence/FRIDAY-017-installer-cli/review-partial-copy-request.md) atualizados. R-017-02 não cobre esta mudança posterior; HIL 3 estava pendente nessa etapa, antes da decisão seguinte.

**HIL-017-ACCEPT-001:** após explicação explícita do alcance do HIL 3 e da revisão independente ainda pendente para a última correção, o mantenedor respondeu “aceito pode prosseguir” em 12/11/2026. A [decisão](../../validation/FRIDAY-017-acceptance.md) aceita o CLI local no recorte macOS/Node 24/temporários e seus limites. O plano permanece ativo apenas para obter/reconciliar o parecer da última correção antes de declarar fechamento técnico. Não foi autorizada instalação real, commit, push ou publicação.

A [R-017-03](../../validation/evidence/FRIDAY-017-installer-cli/review-independent-03.md) em contexto separado repetiu typecheck, build, 24 testes, nove hashes e reproduções próprias em temporários, com parecer `approved_with_notes` e sem bloqueador. O parecer preserva os limites de bytes incompletos, crash antes do marcador e plataformas não testadas. O aceite HIL 3 não foi ampliado. Plano encerrado e movido para `completed/`; sem instalação real, commit, push ou publicação.
