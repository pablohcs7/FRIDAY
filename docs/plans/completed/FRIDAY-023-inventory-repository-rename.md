# FRIDAY-023 — nomear o repositório piloto Inventory

> **Status:** COMPLETE — nomes e links reconciliados em 01/12/2026
>
> **Etapa:** reconciliação documental do piloto

## Objetivo

Alinhar o nome local do projeto piloto e seu plano ativo ao nome inicial do app, **Inventory**, pedido pelo mantenedor, preservando os arquivos convencionais de entrada e links entre repositórios.

## Fontes de verdade

`AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, `docs/plans/completed/FRIDAY-022-mvp-pilot-handoff.md` e os arquivos atuais do repositório consumidor.

## Dependências e autorização

O pedido atual autoriza renomear diretórios e arquivos locais relacionados ao nome do projeto. Não há autorização para commit, remoto, push, publicação ou instalação de skills.

## Estado identificado

O diretório irmão `../receipt-pantry-mvp/` é um repositório Git local sem commits/remoto. Seu plano se chama `MVP-001-discovery.md`. `README.md` já usa Inventory como nome do app. FRIDAY e o projeto consumidor têm referências ao caminho e ao plano antigos.

## Escopo e não escopo

Renomear o diretório para `../inventory/`, o plano para `INVENTORY-001-discovery.md` e atualizar referências internas e cruzadas. Manter `README.md`, `AGENTS.md` e `HANDOFF.md` como nomes convencionais. Não alterar produto, stack ou escopo do piloto.

## Decisões permitidas autonomamente

Usar `inventory` em minúsculas para caminho local e `Inventory` para título do app. Corrigir links afetados e preservar o histórico de criação no plano FRIDAY-022, acrescentando a localização atual.

## ADRs e impactos

Nenhum contrato de aplicação, persistência, migration ou configuração de cliente. O caminho de retomada muda; arquivos históricos devem apontar a localização corrente sem apagar que o repositório nasceu com outro slug.

## Plano de implementação

1. Renomear plano e repositório local.
2. Atualizar referências em README, AGENTS, handoff, estado e planos pertinentes.
3. Verificar links, estado Git, ausência de remoto/commit e ausência de instalação.

## Arquivos e módulos esperados

Repositório `../inventory/` e documentos FRIDAY de handoff, estado e plano de preparação.

## Estratégia de validação

`rg` para nomes antigos, verificação de links locais, whitespace, `git status` e remoto. Testes executáveis não se aplicam.

## Riscos conhecidos

Referências externas ao caminho antigo, se existirem fora desses dois repositórios, não podem ser corrigidas pelo inventário local.

## Critérios de aceite

- [x] Diretório e plano usam Inventory.
- [x] Links locais resolvem e referências correntes usam o novo caminho.
- [x] Repositórios preservados, sem commit/remoto/instalação.

## Resultado da execução

O repositório foi movido para `../inventory/`, e o plano ativo para `docs/plans/active/INVENTORY-001-discovery.md`. Os arquivos `README.md`, `AGENTS.md` e `docs/HANDOFF.md` mantêm nomes convencionais e conteúdo atualizado. As referências correntes em ambos os handoffs da FRIDAY e no estado de execução apontam para o novo caminho; os registros FRIDAY-022 preservam o nome original como histórico. Verificação documental: nove arquivos Markdown inspecionados, links locais e whitespace sem erro após arquivar este plano, `git diff --check` sem erro; Git do consumidor continua em `main`, sem commits/remoto ou skills instaladas. Nenhum teste de app se aplica. Nenhum commit, push ou publicação ocorreu.
