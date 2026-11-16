# Aceite FRIDAY-013 — perfil NestJS e PostgreSQL

> **Data:** 10/11/2026 (America/Sao_Paulo)
>
> **Decisão:** aprovado no escopo e nas evidências apresentados

## Resposta do mantenedor

Após receber o relatório atualizado, as evidências de execução e o parecer Orca R-013-04, o mantenedor respondeu: **“aprovado”**. Esta resposta registra o HIL 3 da FRIDAY-013.

## Alcance aceito

O aceite fecha o catálogo e os perfis condicionais NestJS/PostgreSQL/TypeORM, a fixture local de API de inventário fictícia, as migrações explícitas reversíveis, os checks de build/tipos, a suíte HTTP/persistência contra PostgreSQL real e a revisão independente R-013-04 (`approved_with_notes`). Abrange somente as versões, casos, ambiente e limites descritos no [relatório de validação](FRIDAY-013-nest-postgres-profile.md), nos [pareceres](evidence/FRIDAY-013-nest-postgres-profile/) e nas evidências registradas.

A revisão R-013-04 examinou artefatos/logs após teardown, não repetiu a execução ao vivo. Sua nota editorial P3 sobre uma frase histórica de Compose foi corrigida. R-013-01/02 continuam preservados como `rejected`, e R-013-03 como aprovação restrita a F-06 com dispatch operacional `failed`; nenhum parecer anterior foi reescrito.

## Limites preservados

- A combinação testada foi NestJS 12.4.2, TypeScript 6.0.3, TypeORM 1.1.2, `pg` 8.23.1, Node 24.14.0/pnpm 12.4.1, host macOS arm64 e container PostgreSQL 18.6 em aarch64/Linux. A migration run/revert e os casos HTTP constam do relatório.
- O aceite não generaliza versões, plataformas, drivers, projetos consumidores, produção, autenticação, implantação, concorrência ou perfis não exercitados.
- Claude não recebeu validação de runtime; paridade documental não equivale a execução do cliente.
- Outros perfis, instalador, runtime/helper de checkpoint, CI, release, commit e publicação não fazem parte desta decisão.
- CV-11 histórico da FRIDAY-008 permanece `fail_partial`; este aceite não altera seu resultado.

FRIDAY-013 foi concluída e seu [plano arquivado](../plans/completed/FRIDAY-013-nest-postgres-profile.md). A continuidade do roadmap deve ser registrada em tarefa própria, com seu escopo e gates aplicáveis.
