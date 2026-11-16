# FRIDAY-013 — Validação do perfil NestJS e PostgreSQL

> **Estado:** concluído e aceito em HIL 3 pelo mantenedor em 10/11/2026; somente no escopo registrado no [aceite](FRIDAY-013-acceptance.md)
>
> **HIL 2:** pacote aprovado em 10/11/2026. Em mensagem posterior no mesmo dia, o mantenedor informou que Docker estava em execução e autorizou prosseguir. Uso restrito ao container descartável desta fixture, migrations, teste integrado e remoção do projeto Compose próprio; sem infraestrutura existente, volumes persistentes ou dados reais.

## Escopo executado

O perfil condicional NestJS e o perfil PostgreSQL/TypeORM foram acrescentados ao core e roteados pelos contratos bootstrap, adopt, design-solution, execute-task e review. As duas árvores de adapter Codex/Claude receberam cópias autocontidas do catálogo e dos perfis, com proveniência individual. O notice existente foi preservado. Nenhuma alegação de validação Claude foi feita.

A fixture isolada contém API de inventário fictícia, DTOs com `ValidationPipe`, entidade, datasource, migration explícita e configuração de Compose para PostgreSQL 18.6 sem volume persistente. Pacotes ficam no escopo da fixture; a raiz continua sem dependências.

## Combinação observada

| Peça | Versão/ambiente |
| --- | --- |
| Node / pnpm | 24.14.0 / 12.4.1 |
| NestJS core/common/platform-express | 12.4.2 |
| `@nestjs/typeorm` / TypeORM / `pg` | 12.0.3 / 1.1.2 / 8.23.1 |
| `class-validator` / `class-transformer` | 0.15.1 / 0.5.1 |
| TypeScript / `tsx` | 6.0.3 / 4.23.15 |
| Sistema | macOS arm64 |
| PostgreSQL | 18.6-alpine; execução real observada no container descartável; digest registrado nas evidências |

O lock fixa resolução direta e transitiva. `@nestjs/testing` foi removido antes da instalação congelada por não ser usado pela suíte final. Scripts de lifecycle foram desabilitados nas instalações; a fixture passou pelo lock congelado e checks locais sem habilitá-los.

## Resultados

| Check | Resultado | Evidência/limite |
| --- | --- | --- |
| `pnpm install --frozen-lockfile --ignore-scripts --ignore-workspace --store-dir /tmp/friday013-pnpm-store` | Passou em cópia limpa | 155 pacotes resolvidos/reutilizados pelo lock; manifesto de dependências sanitizado em `evidence/FRIDAY-013-nest-postgres-profile/dependencies.json` |
| `pnpm run typecheck` | Passou | TypeScript strict e `skipLibCheck: false` |
| `pnpm run build` | Passou | Compila app, datasource e migration sem conexão |
| `pnpm test` sem `DATABASE_URL` | 8 passaram, 0 falharam, 1 pulado | Inclui coerção/ValidationPipe, allowlist da URL e metadata do Nest emitida pelo build. O skip foi esperado antes de iniciar o serviço |
| `pnpm test` com `DATABASE_URL` allowlisted | 9 passaram, 0 falharam, 0 pulados | Execução local contra PostgreSQL real; HTTP create/read, persistência, validação de payloads e ausência de gravação para entradas inválidas |
| `docker compose ... config --quiet` | Passou | Arquivo resolvido; nenhum container iniciado |
| Import do datasource compilado / TypeORM CLI help | Passou sem conexão | Datasource permaneceu `initialized: false`, `synchronize: false`, `migrationsRun: false` |
| `start` | Entry verificado | Build produz `dist/src/main.js`; o entrypoint agora corresponde ao script |
| PostgreSQL 18.6 | Saudável e identificado | Container Compose `friday013-db-1`, digest e bind `127.0.0.1:35413` registrados em `postgres-environment.txt`; tmpfs e sem mounts persistentes |
| Migration run | Passou | `CreateItems1762800000000` aplicada em transação; saída completa em `postgres-migration-run.txt` |
| Migration revert | Passou | Migration revertida em transação; SQL confirmou `items_absent|0`; saída em `postgres-migration-revert.txt` |
| Limpeza | Passou | Somente container/network com label do projeto `friday013` removidos; imagem ficou no cache. Sem container ou listener após cleanup |

O typecheck inicial em CommonJS falhou porque NestJS 12 publica módulos ESM; também faltava ativar explicitamente os tipos Node e lib ESNext no TypeScript 6. A fixture passou a usar NodeNext/package ESM, `types: ["node"]` e lib ESNext. A revisão independente R-013-01 entregou parecer `rejected` e despacho `failed`: encontrou perda de metadata quando `tsx` carregava fontes, coerção ampla de quantidade, script `start` incorreto, logs `.log` ignorados pelo Git e README da fixture em inglês. O parecer está preservado, sem edição.

Correções no alvo após R-013-01: teste de integração agora importa app/controller emitidos pelo build; um teste offline confirma a metadata real de constructor/DTO. A transformação da quantidade converte apenas texto inteiro decimal e rejeita vazio, booleano e `null`. `DATABASE_URL` é restrito a `127.0.0.1:35413/friday`, credencial local descartável e sem query/fragmento; `start` aponta para `dist/src/main.js`. O README da fixture foi traduzido. Logs históricos foram copiados para `.txt` visíveis ao Git, com manifestos de comando/status e hashes atualizados. A segunda revisão independente R-013-02 encontrou F-06: parâmetros da query poderiam substituir os campos-base do destino em `pg`. A correção rejeita query strings e fragmentos vazios ou preenchidos, com testes para overrides de host/porta/usuário/senha, `options`, query vazia e fragmento. Cópia limpa v5 passou lock frozen, typecheck, build, oito testes e entrypoint. R-013-03, no mesmo contexto Orca de R-013-02, aprovou a correção no fonte e sua evidência; foi revisão estática e não repetiu execução. O despacho ficou `failed` por TypeError auxiliar do wrapper após comandos shell exit 0. A integração com banco foi executada após autorização posterior do mantenedor. R-013-04 aprovou a revisão dos artefatos/logs com nota editorial P3, corrigida no fechamento. O mantenedor aprovou HIL 3 neste escopo; consulte o registro de aceite.

## Efeitos e limitações

Foram baixados pacotes na fixture, store temporário `/tmp/friday013-pnpm-store` e imagem Docker `postgres:18.6-alpine`. `node_modules` e `dist` são ignorados pela fixture. A migration, teste HTTP/persistência e rollback foram executados somente no banco descartável e vazio da fixture. Após verificar o label `friday013`, removemos seu único container e sua rede; não há volume persistente, container ou listener restante. A imagem permanece em cache local. A URL rejeita targets fora da allowlist. Não houve ferramenta global, credenciais reais, outros recursos Docker tocados ou commit/push.

Nest API tem agora evidência de HTTP integrado. PostgreSQL/TypeORM foi testado nesta combinação local: conexão real, migration run/revert, persistência e validação HTTP passaram. Isso não prova segurança/ownership de qualquer serviço fora do container efêmero, outras plataformas, versões ou produção. SQLite/mock não foi usado como substituto. O parecer R-013-02 está preservado como `rejected`; o despacho `failed` registrou dois erros operacionais do revisor, embora os checks técnicos principais tenham passado. O follow-up R-013-03 aprovou F-06 no alvo fonte, dentro do orçamento original; veja o parecer separado. O dispatch falhou conservadoramente por erro auxiliar documentado e o perfil completo continua parcial.

## Revisão e próxima ação

Revisão Orca independente autorizada até **2 contextos Codex / 4 turnos**, serial. R-013-01 usou **1 contexto/1 turno** contado conservadoramente e rejeitou o alvo inicial; R-013-02 usou o segundo contexto e também rejeitou por F-06. Ambos os despachos registraram `failed` por comandos auxiliares do revisor com exit 1; os checks técnicos principais passaram. R-013-03 aprovou F-06 no fonte, mas não repetiu execução; o dispatch ficou `failed` por TypeError auxiliar do wrapper, registrado no parecer. Após autorização posterior do mantenedor, executamos a prova PostgreSQL/HTTP e a limpeza. R-013-04 concluiu a revisão de artefatos/logs após teardown como `approved_with_notes`, sem achado técnico obrigatório novo; a nota editorial P3 foi corrigida neste relatório. A revisão usou o quarto e último turno do orçamento Orca (2 contextos/4 turnos), sem repetição viva. O mantenedor respondeu “aprovado” após receber este resultado; o [registro de aceite](FRIDAY-013-acceptance.md) conserva o alcance estreito e os limites. O plano foi arquivado.

## Evidências

Logs e metadados sanitizados em [`evidence/FRIDAY-013-nest-postgres-profile/`](evidence/FRIDAY-013-nest-postgres-profile/). Logs `.txt` e manifesto hash entram no inventário normal; não preservar logs privados não sanitizados. A configuração Compose foi validada e executada para subir/aguardar o serviço e depois removê-lo; os efeitos estão nos logs de evidência. A evidência é local a esta combinação; não generaliza para Windows/Linux, outros drivers, versões, auth ou produção.
