# FRIDAY-014 — Proposta do perfil MongoDB e Mongoose

> 10/11/2026 · Pacote HIL 2 aprovado; execução local autorizada no escopo registrado

## Resultado proposto

Próximo recorte do passo 3: um perfil NestJS com MongoDB/Mongoose, separado da fixture PostgreSQL da FRIDAY-013. Criar API fictícia de produtos com validação HTTP, documento Mongoose e índice único, demonstrando persistência contra MongoDB real local descartável. Não é um template de produção nem prova de migração/schema evolution.

O roadmap já aprova condicionalmente MongoDB/Mongoose e NestJS como famílias de tecnologia. Esta combinação exata, os pacotes, a imagem/container, o bind local e a fixture pedem HIL 2 próprio. A preparação atual não baixou pacotes/imagens, não iniciou serviço e não alterou skills/perfis.

## Critérios observáveis

| ID | Critério | Evidência prevista |
| --- | --- | --- |
| M-01 | `POST /products` aceita dados válidos e devolve ID; `GET /products/:id` relê os mesmos valores persistidos | Requisições HTTP na app real ligada ao MongoDB |
| M-02 | `name` (2–80 chars após trim), `sku` (formato limitado) e `priceCents` (inteiro positivo) são validados; campos extras e entrada inválida recebem 400 sem inserir documento | Respostas HTTP e contagem/documentos no MongoDB |
| M-03 | `sku` tem índice único criado explicitamente; duplicata resulta em 409 e o catálogo de índices comprova a constraint | Inspeção `listIndexes()` e conflito HTTP após index build |
| M-04 | ID que não é ObjectId recebe 400 e ID válido ausente recebe 404 | Casos HTTP com códigos conferidos |
| M-05 | app, typecheck, build e testes passam com lock frozen e contra a versão do servidor registrada | Logs com versões, digest, comandos e status |
| M-06 | nenhuma conexão MongoDB acontece ao importar módulos ou executar build; conexão ocorre no bootstrap explícito da app | Teste offline/bootstrap e build sem serviço |
| M-07 | documentação descreve perfil, proveniência, combinação testada e limitações sem sugerir produção ou suporte universal | Revisão dos artefatos e paridade |

Não incluir transações multi-documento: isso exigiria topologia replica set e não é necessário para esses critérios. Não inventar migrations relacionais para MongoDB; evolução de schema fica fora da fixture.

## Combinação candidata e verificação estática

Proposta de pins observada em 10/11/2026. Versões exatas não garantem que o conjunto integrado passe; isso será demonstrado somente após HIL 2 com instalação congelada e testes.

| Pacote | Versão proposta | Observação |
| --- | --- | --- |
| `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express` | `12.4.2` cada | Reaproveita a base concreta FRIDAY-013 |
| `@nestjs/mongoose` | `12.0.1` | Peer ranges aceitam Nest 11/12, Mongoose 7/8/9 e RxJS 7; publicado como ESM |
| `mongoose` | `9.12.1` | Requer Node `>=20.19.0`; tipos TypeScript incluídos; usa driver MongoDB `~7.8` |
| `rxjs`, `reflect-metadata` | `7.8.2`, `0.2.2` | Compatíveis com base Nest observada |
| `class-validator`, `class-transformer` | `0.15.1`, `0.5.1` | Validação de DTO no limite HTTP |
| `typescript`, `tsx` | `6.0.3`, `4.23.15` | Typecheck/build estritos e testes Node |
| `@types/node`, `@types/express` | `26.6.6`, `5.0.6` | Tipos de desenvolvimento observados na FRIDAY-013 |
| MongoDB Community image | `mongo:8.0.34-noble@sha256:3c64937121b9437095921c4bb2569911084c05f7b88e4a263d62a8959d2b2399` | Índice multi-platform observado; confirmar plataforma/digest novamente antes do pull |

`mongoose@9.12.1` depende de driver `~7.8`; a tabela oficial do driver indica compatibilidade completa da linha 7.6–7.8 com MongoDB 8.0 e Node 24. O servidor 8.0 é proposta de linha estável de suporte longo; a política publicada registra EOL em 31/10/2029. O patch 8.0.34 é o patch oficial consultado em 10/11/2026. Node `24.14.0` e pnpm `12.4.1` estavam disponíveis localmente durante a preparação. A compatibilidade de TypeScript 6 e a resolução conjunta permanecem por provar na fixture limpa.

Fontes de metadata foram consultadas sem instalar dependências: registry npm para as versões e integridades dos tarballs (`@nestjs/mongoose@12.0.1`: `sha512-EWNrekMnHaQKj1O4NoROy4wXvFfQzVlRb5c3ibR/L/SpjqexoPFPuVK4MXx8NrEyYQpb1guE6gfI9nHddpL+uw==`; `mongoose@9.12.1`: `sha512-wPw1NKurTDShT+kr/JJvhdwPKIJkxFJv5GEbv++QahN8snPR9Fp/BFg6nQbbCyUHBB8DexwwlCQW6SfBD99QCg==`), e tags/release oficiais. Ver também [MongoDB no NestJS](https://docs.nestjs.com/data/mongodb), [release de `@nestjs/mongoose` 12.0.1](https://github.com/nestjs/mongoose/releases/tag/12.0.1), [release Mongoose](https://github.com/Automattic/mongoose/releases), [guia Mongoose 9](https://mongoosejs.com/docs/migrating_to_9.html), [compatibilidade dos drivers](https://www.mongodb.com/docs/drivers/compatibility/), [release notes 8.0](https://www.mongodb.com/docs/v8.0/release-notes/8.0/), [ciclo de suporte](https://www.mongodb.com/legal/support-policy/lifecycles) e [digest Docker](https://hub.docker.com/layers/library/mongo/8.0.34-noble/images/sha256-8d7ff5cd8f6034e8cdcf52f57f2cd0296de428cd258f19bcfc87ca3c1ab0bf76).

Licença operacional: MongoDB Community Server distribuído no container está sob SSPL. Isso deve constar do inventário da fixture e não é convertido em alegação de licença open source aprovada pela OSI; avaliação jurídica organizacional não faz parte desta tarefa. Referência: [licenciamento MongoDB](https://www.mongodb.com/legal/licensing/community-edition).

## Desenho da fixture

Diretório previsto: `docs/validation/fixtures/nest-mongodb-profile/`. API usa schema/documento `Product`, `strict: 'throw'`, validação de schema e DTO estrito via `ValidationPipe` com `transform`, `whitelist` e `forbidNonWhitelisted`. `autoIndex: false` e `autoCreate: false`; o teste abre a conexão, solicita `ProductModel.createIndexes()` e confere `listIndexes()` antes de iniciar assertions HTTP. Não usar `syncIndexes()`, que pode remover índices fora do alvo. Erro MongoDB de chave duplicada (`11000`) é mapeado a 409, com teste. Limpeza restringe documentos à collection e banco nominados pela fixture.

MongoDB usa projeto Compose `friday014-mongodb`, banco `friday014`, serviço `db`, bind exclusivo `127.0.0.1:35414:27017`, sem listener público. Compose usa a imagem imutavelmente endereçada acima, autenticação inicial habilitada e volume descartável pertencente ao projeto; sem replica set, serviços acessórios ou dados reais. Conta administrativa de bootstrap é usada somente pelo healthcheck/inicialização. Um script init cria usuário de aplicação fictício com `readWrite` apenas no banco `friday014`; a API usa essa conta e `authSource=friday014`. Credenciais são valores públicos descartáveis, não segredos nem configurações reutilizadas. Um teste de readiness faz ping autenticado. A URI é allowlisted para loopback, porta 35414, database `friday014` e parâmetros definidos; rejeitar hosts, portas, database, query e fragmento inesperados.

Preflight exigido antes de execução autorizada: daemon já disponível (não iniciar/reativar Docker Desktop), porta livre, `docker compose config --quiet`, nenhuma instalação/serviço antigo com o nome/projeto escolhido, plataforma local suportada pela imagem e digest conferido. Se daemon estiver pausado, porta ocupada ou ownership ambíguo, não parar/remover recurso alheio; interromper somente essa prova e relatar. Depois dos testes, confirmar labels/ownership e remover somente o projeto `friday014-mongodb` com seu volume. Confirmar que porta/listener e recursos próprios foram encerrados; imagem pode permanecer em cache.

## Comandos e efeitos solicitados no HIL 2

Autorização pedida: criar/modificar apenas a fixture e os documentos/perfis citados, baixar dependências npm e a imagem pinada, iniciar container/volume efêmero com bind loopback, executar testes e remover recursos identificados como próprios. Sem iniciar daemon pausado. Efeitos esperados: `node_modules`, lock e build/logs locais dentro da fixture; cache pnpm fora do checkout em `/tmp/friday014-pnpm-store`; tráfego aos registries npm e Docker Hub; container/volume de curta duração; porta local 35414 durante o teste.

Comandos candidatos, sempre com diretório de trabalho na fixture (não executados nesta fase):

```sh
pnpm install --ignore-scripts --ignore-workspace --store-dir /tmp/friday014-pnpm-store
pnpm install --frozen-lockfile --ignore-scripts --ignore-workspace --store-dir /tmp/friday014-pnpm-store
pnpm run typecheck
pnpm run build
docker compose -p friday014-mongodb --file compose.yaml config --quiet
docker compose -p friday014-mongodb --file compose.yaml up -d --wait db
pnpm test
docker compose -p friday014-mongodb --file compose.yaml down --volumes --remove-orphans
```

Revisar lock/scripts/peers antes da segunda instalação e iniciar container somente após preflight e HIL. Confirmar os artefatos Compose por labels antes do teardown. A suíte terá testes offline de DTO/rotas e bootstrap, mais teste integrado de criação/leitura, entradas inválidas sem insert, duplicata/índice, ObjectId inválido e ID ausente. Build deve funcionar sem banco.

## Revisão independente, orçamento e exclusões

Após implementação, solicitar revisão Orca independente e serial de no máximo **2 contextos Codex / 4 turnos**, para fonte, logs, lock/digest, ownership/teardown, cenários/limites e paridade/proveniência. Contadores ficam separados das FRIDAY-008, 012 e 013. A preparação atual não criou worker nem consumiu esse orçamento. Se o limite não bastar para corrigir um achado material, parar e apresentar proposta concreta.

Fora do pedido: instalar ferramentas globais ou Claude, editar settings dos clientes, iniciar daemon pausado, usar cloud/Atlas, dados reais, transações distribuídas/replica set, publicar pacote, executar migration de aplicação, implementar runtime/helper/instalador, commit/push/release. HIL 2 aprovado não equivale a aceite HIL 3. Claude continua adiado por decisão anterior e não bloqueia esta tarefa.

## Decisão

- [x] HIL 2 aprovado para o pacote acima, sem alterações.
- [ ] HIL 2 recusado/adiado.
- [ ] HIL 2 aprovado com alterações listadas abaixo.

Em 10/11/2026, o mantenedor respondeu **“aprovado”** após receber a proposta concreta. Isso autoriza a implementação da fixture e perfis locais descritos, downloads somente dos pacotes e imagem pinados, container/volume descartável no bind loopback `127.0.0.1:35414`, testes, teardown próprio e revisão Orca independente serial de até 2 contextos/4 turnos. O daemon já estava disponível no preflight. Não autoriza iniciar/reativar Docker Desktop, alterar settings/clientes, infraestrutura remota, dados reais, commit, push, release ou publicação. Não substitui HIL 3.
