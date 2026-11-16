# FRIDAY-014 — aceite HIL 3

> **Status:** aceito pelo mantenedor no recorte local observado.

## Recorte aceito

A FRIDAY-014 implementou o perfil condicional NestJS/MongoDB/Mongoose e uma fixture fictícia de produtos. A combinação observada foi Node 24.14.0, pnpm 12.4.1, NestJS 12.4.2, `@nestjs/mongoose` 12.0.1, Mongoose 9.12.1, driver transitivo 7.8.0, TypeScript 6.0.3 e MongoDB Community 8.0.34 em container Linux arm64 no host macOS arm64. Instalação frozen, typecheck strict, build, seis testes offline e sete testes integrados HTTP/persistência/índice passaram após as correções. A revisão Orca R-014-01 foi `approved_with_notes`; o follow-up read-only confirmou as quatro notas P3 resolvidas e emitiu `approved`, sem bloqueador. [Relatório](FRIDAY-014-nest-mongodb-profile.md) e [evidências](evidence/FRIDAY-014-mongodb-profile/README.md).

O primeiro rerun integrado falhou com 409 por dado residual; o registro foi preservado, a limpeza da collection própria tornou o teste idempotente e o rerun passou. Container, rede e volumes próprios foram removidos após conferir ownership, inclusive o volume anônimo `/data/configdb`; o daemon Docker permaneceu ativo e a imagem pode continuar no cache. A revisão follow-up foi somente leitura e não repetiu serviços ou testes.

O aceite não cobre cliente Claude executado, produção, outras versões/plataformas/topologias, Atlas/cloud, replica set, transações, autenticação HTTP, dados reais ou avaliação jurídica da SSPL. A fixture não é runtime nem instalador da FRIDAY.

## Decisão

**HIL-014-ACCEPT-001 — 10/11/2026:** após ser informado de que o HIL 3 da FRIDAY-014 permanecia pendente em decisão separada do aceite FRIDAY-015, o mantenedor respondeu literalmente “aprovado”. A resposta aceita o resultado e os limites específicos da FRIDAY-014 apresentados no relatório e neste registro; não se estende a FRIDAY-015 ou a etapas futuras.

Plano FRIDAY-014 arquivado; estado e handoff reconciliados. Sem commit, push, release ou publicação nesta decisão.
