# FRIDAY-026 — README e publicação das mudanças pendentes

[English](../../en/plans/FRIDAY-026-readme-and-pending-publication.md)

> **Status:** DONE — commit e push sem força verificados
>
> **Etapa:** revisão e publicação do worktree

## Objetivo

Remover dos dois READMEs a referência à variante Avengers Campus e publicar, por commit e push em `origin/main`, as mudanças pendentes do repositório FRIDAY, mantendo os estados e limites de validação explícitos.

## Fontes de verdade

`AGENTS.md`, `README.md`, `README.pt-BR.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, planos e evidências presentes no worktree, `git status`, conteúdo real do index e destino remoto.

## Dependências e autorização

O mantenedor pediu em 02/12/2026: “remova a referencia do avenger campus do readme e faça o commit e push do que estiver pendente até aqui”. Isso autoriza editar os READMEs e publicar as alterações pendentes deste repositório por commit/push sem força no remoto existente. Não equivale a aceite HIL 3 de FRIDAY-025, release, pacote npm ou publicação do repositório irmão Inventory.

## Estado identificado

`main` aponta para `337914b` e `origin` é `git@github.com:pablohcs7/FRIDAY.git`. O worktree contém centenas de modificações e arquivos não rastreados acumulados, inclusive FRIDAY-020, FRIDAY-018/021–025, documentação pareada, adapters e instalador. FRIDAY-025 segue com revisão independente e HIL 3 pendentes. É preciso auditar o index antes de publicar, sem presumir que todos os arquivos não rastreados são adequados.

## Escopo e não escopo

Escopo: remover a referência dos READMEs EN/PT-BR, reconciliar documentação corrente, auditar todo arquivo candidato, validar o pacote, criar commit e fazer push sem força para `origin/main`. Fora: alterar dados de Inventory, instalar em cliente, modificar configurações, release/npm/CI, inventar validações de Windows/Linux/Claude Code ou fechar FRIDAY-025 sem seus gates.

## Decisões permitidas autonomamente

Selecionar mensagem de commit, corrigir problemas editoriais locais e excluir arquivos gerados/segredos se encontrados. Mudança material fora do pedido será documentada e levada a HIL com proposta concreta.

## ADRs e impactos

A edição do nome é documental. A publicação torna visível o estado atual do código e dos documentos no GitHub. Preservar histórico, proveniência, licenças e evidências; não reescrever commits existentes nem usar push forçado.

## Plano de implementação

1. Inspecionar status, remoto e referência nos READMEs; editar os dois idiomas.
2. Auditar arquivos modificados/não rastreados, tamanho, tipos, segredos, notices e diferenças; verificar se o remoto avançou.
3. Executar checks aplicáveis, revisar o index completo e registrar limites.
4. Mover este plano para `completed/`, atualizar `EXECUTION-STATE` e handoffs, criar commit, confirmar o commit local e fazer push sem força; verificar o SHA remoto.

## Arquivos e módulos esperados

READMEs, este plano e `EXECUTION-STATE`; os demais arquivos já pendentes entram após auditoria, sem edição desnecessária.

## Estratégia de validação

Busca da referência nos READMEs; `git diff --check` e verificação de links/documentos relevantes; typecheck/build/testes do instalador para alterações executáveis; inspeção do index e diff; verificação de SHA remoto após push. Checks históricos permanecem com os limites próprios de cada plano.

## Riscos conhecidos

O worktree amplo pode conter material local ou conteúdo ainda não aceito. A auditoria deve identificar arquivos sensíveis e manter pendências explícitas. `FRIDAY-025` pode ser publicado como trabalho em andamento, sem alegar revisão/aceite final. O remoto pode divergir antes do push; conciliar sem sobrescrever trabalho alheio.

## Critérios de aceite

- [x] Menção removida dos dois READMEs e links íntegros.
- [x] Todos os arquivos candidatos auditados, sem segredo ou artefato gerado indevido.
- [x] Validações aplicáveis concluídas e limites registrados.
- [x] Commit criado na branch correta, push sem força e SHA remoto conferido.
- [x] Plano concluído e estado de execução atualizado, com FRIDAY-025 ainda pendente.

## Resultado da execução

Os dois READMEs foram editados e não contêm a referência removida. O [relatório local](../../validation/FRIDAY-026-readme-and-publication.md) registra auditoria do index, zero candidatos de credenciais, 1.967 links relativos sem destino ausente, 27 JSON válidos, paridade de 38 entradas/38 referências HIL/114 notices, typecheck/build, 27/27 testes Node e 13/13 cenários PTY em cada modo. O commit principal `4928a009227d389c95ebf18807485f3868fef647` foi criado em `main`, enviado sem força a `origin/main` e confirmado por `git ls-remote` com SHA idêntico. O fechamento documental deste plano entra em commit posterior. FRIDAY-025 continua aguardando revisão independente e HIL 3; não houve release, npm publish ou publicação do Inventory.
