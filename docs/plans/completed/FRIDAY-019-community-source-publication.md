# FRIDAY-019 — publicação do código-fonte para testes comunitários

> **Status:** DONE — código-fonte publicado e conferido
>
> **Etapa:** publicação experimental do estado atual, antes da matriz Windows/Linux

## Objetivo

Publicar no repositório GitHub existente o código-fonte atual do instalador, conteúdo e documentação necessários para usuários de Linux e Windows testarem e reportarem feedback, sem declarar suporte verificado nessas plataformas.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/research/KIT-SPECIFICATION.md`, `docs/plans/EXECUTION-STATE.md`, `docs/plans/TASK-TEMPLATE.md`, os planos/aceites FRIDAY-017, [matriz planejada](../active/FRIDAY-018-installer-platform-matrix.md), `installer/README.md`, `installer/package.json` e o índice Git exato preparado para publicação.

## Dependências e autorização

O mantenedor pediu em 16/11/2026 “vamos subir da forma que esta e conforme um usuário linux e windows testarem vemos os feedbacks”. A instrução atual autoriza preparar e publicar o estado atual como código-fonte no `origin/main` existente, com qualificação experimental e sem esperar a matriz. A restrição anterior a commit/push/publicação foi substituída para este escopo. Não autoriza instalar skills em clientes reais, publicar pacote npm, criar release binária, configurar CI ou declarar compatibilidade verificada.

## Estado identificado

`main` local e `origin/main` estão em `d5b67ef` no início da tarefa; o repositório público é `git@github.com:pablohcs7/FRIDAY.git`. O working tree contém documentação, perfis, fixtures, evidências e o pacote privado `installer/` ainda não publicados. O CLI/menu têm HIL 3 somente no recorte macOS arm64/Node 24/raízes temporárias; Windows/Linux e Node 26 não foram executados. Não há artefato distributivo publicado.

## Escopo e não escopo

Revisar e publicar somente arquivos de fonte, lock, docs, testes e evidências adequados ao repositório público, preservando notices/atribuição e todas as mudanças locais preexistentes. Preparar instruções de teste comunitário em diretórios descartáveis e formato de feedback com OS, arquitetura, Node, shell, filesystem, comandos e resultado. Conferir index, commit, push sem força e árvore remota. Fora: instalação no home/cliente real, npm publish, GitHub Release, tag, CI, edição remota de settings, deploy ou promessa de suporte Windows/Linux.

## Decisões permitidas autonomamente

Organização documental, mensagem de commit, agrupamento de commits e exclusão de caches/artefatos gerados/segredos. Qualquer exclusão de conteúdo de produto necessário ao teste ou mudança de contrato do instalador deve ser reconciliada antes da publicação.

## ADRs e impactos

Publicar fonte experimental permite reprodução e feedback, mas usuários precisam montar o pacote localmente; `installer/package.json` continua `private`. A publicação não fornece binário pré-compilado, instala skills ou marca suporte multiplataforma. Branch main público sem tag/release.

## Plano de implementação

1. Inventariar mudanças, arquivos grandes/gerados, segredos, licenças/notices, links e escopo da árvore exata.
2. Escrever roteiro de teste Linux/Windows em diretórios temporários e indicação de feedback; atualizar README e estado sem prometer suporte.
3. Rodar checks proporcionais sobre o snapshot a publicar, revisar staged diff e preservar falhas históricas.
4. Criar commit(s) escopados e push sem força para `origin/main`; verificar SHA/árvore remotos e registrar resultado/limites.

## Arquivos e módulos esperados

`README.md`, `installer/README.md`, `docs/validation/FRIDAY-019-community-testing.md`, `docs/validation/FRIDAY-019-source-publication.md`, `docs/plans/EXECUTION-STATE.md`, `docs/plans/HANDOFF.md`, este plano e o conjunto já existente de conteúdo/fixtures/relatórios elegíveis. Nenhum arquivo gerado em `installer/dist` ou `node_modules`.

## Estratégia de validação

`pnpm run typecheck`, `pnpm run build`, `pnpm run test` e fixture PTY do instalador no macOS local; verificação estática de links, privacidade/segredos, notices e `git diff --cached --check`; inspeção do index e comparação remota após push. Não inferir testes Linux/Windows a partir do macOS.

## Riscos conhecidos

O working tree é grande e inclui vários ciclos de tarefas ainda não publicados; staging indiscriminado pode incluir fixtures pesadas, dados pessoais ou documentos inconsistentes. O repositório público pode receber feedback antes de suporte real. Windows/Linux têm apenas verificação por colaboradores e devem ser rotulados `not run` até evidência examinada.

## Critérios de aceite

- [x] Árvore publicada contém fonte/instruções necessárias e exclui caches/segredos identificados.
- [x] Instruções de teste e feedback distinguem experimental de validado.
- [x] Checks locais e links do snapshot preparado passaram; whitespace histórico está registrado.
- [x] Commit/push sem força concluídos e SHA/árvore remotos conferidos.
- [x] Estado e plano reconciliados; nenhuma instalação real/npm release/CI.

## Resultado da execução

Preparação: 572 alterações no index antes deste relatório (470 novos/102 modificados), com lock frozen offline, typecheck, build, 24 testes e onze cenários PTY com e sem cor aprovados. 1.873 links locais em 511 Markdown resolveram no working tree. Varredura por padrões comuns de segredo sem achado; arquivos novos sem symlink ou tamanho acima de 1 MB. O `git diff --cached --check` global acusou whitespace em logs brutos e no batch CRLF histórico; o check de Markdown/código/YAML/JSON/XML/scripts passou. Primeira prova da árvore staged detectou asserção excessiva de `NO_COLOR`; foi corrigida e a árvore `456f8c23a719465336dcdf3b8d4148e8a8c7932f` passou frozen install, typecheck, build, 24 testes e onze cenários PTY em cada modo. [Relatório](../../validation/FRIDAY-019-source-publication.md) preserva a falha intermediária. Commit/push e clone de conferência ainda pendentes neste checkpoint.

Fechamento: o commit `7055b6ead22a3da1df4328ff1a05d439235198d5` foi enviado sem força a `origin/main`; `git ls-remote` e clone limpo confirmaram o SHA e a árvore `5b2380a42799bc452f44f3bcf72d34ae3ed97150`. No clone passaram frozen install offline, typecheck, build, 24 testes e onze cenários PTY coloridos. O [relatório](../../validation/FRIDAY-019-source-publication.md) registra os limites. Este plano e o estado são encerrados em commit documental separado. Nenhuma instalação em cliente real, release, tag, CI ou npm publish.
