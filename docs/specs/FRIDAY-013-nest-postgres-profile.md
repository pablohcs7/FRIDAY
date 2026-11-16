# FRIDAY-013 — Proposta do perfil NestJS e PostgreSQL

> 10/11/2026 · Pacote concreto para HIL 2 · Nenhuma instalação ou execução iniciada

## Resultado aprovado

Segundo recorte do passo 3: perfil de API `nestjs-api` combinado somente nesta fixture com `postgres-typeorm`. Criar uma API fictícia de inventário com DTOs validados, persistência PostgreSQL e migração explícita. A fixture valida a combinação em banco descartável; não é template de produção nem altera os perfis web/mobile já existentes.

Nível recomendado: `lean`. A seleção confirma NestJS, PostgreSQL e TypeORM já presentes como direções condicionais aprovadas; a fixture, combinação exata de versões, comandos locais e uso temporário do Docker são decisões específicas desta execução que pedem HIL 2.

### HIL 2 — 10/11/2026

O mantenedor respondeu **“aprovado”** ao pacote concreto. Isso autoriza a implementação local da fixture e dependências propostas, testes locais e revisão Orca nos limites abaixo. O pacote exclui explicitamente iniciar/reativar Docker Desktop; a prova com PostgreSQL permanece condicionada a uma autorização posterior se o daemon continuar pausado. Não há autorização para infraestrutura externa, commit, push ou release.

## Produto e critérios de aceite

API local de catálogo de itens com `POST /items` e `GET /items/:id`. Cada item tem nome aparado (2–80 caracteres), quantidade inteira opcional (0–999; `null`, texto vazio e booleanos são inválidos) e status explícito (`available` ou `maintenance`). `POST` válido persiste e relê a entidade; entrada inválida ou propriedade extra recebe 400 sem gravar; ID inválido recebe 400, ID ausente recebe 404. Teste de integração consulta PostgreSQL real isolado.

| ID | Critério observável | Evidência prevista |
| --- | --- | --- |
| N-01 | DTO preserva transformação/validação e bloqueia campos extras | Requisições HTTP válidas e inválidas com códigos/corpos conferidos |
| N-02 | API persiste e relê no PostgreSQL da fixture | Teste HTTP de integração contra PostgreSQL descartável |
| N-03 | Migração cria schema e rollback remove somente o schema da fixture | Execução de `migration:run`, inspeção e `migration:revert` no banco descartável |
| N-04 | Nenhuma conexão/migração ocorre por import ou build | Build sem banco; teste que confirma conexão somente no bootstrap explícito |
| N-05 | Tipos estritos, build e suíte passam em cópia limpa pelo lock | Logs com versões, comandos, status e hashes do lock |
| N-06 | Guia distingue documented/tested e limita compatibilidade à combinação observada | Revisão do conteúdo, proveniência e relatório |

## Solução proposta

NestJS 12 com adapter HTTP Express; DTOs de classe via `class-validator`/`class-transformer` e `ValidationPipe` global com `transform`, `whitelist` e `forbidNonWhitelisted`. PostgreSQL 18.6 via TypeORM 1.1 e `pg`; `synchronize: false`; uma migração versionada, datasource explícito e variáveis locais fictícias. `DATABASE_URL` precisa apontar para `127.0.0.1:35413/friday`, credenciais de teste e sem query string ou fragmento (o parser `pg` pode dar precedência a parâmetros da query em relação aos campos-base). Repositório não compartilha DTOs com a fixture web. Testes de integração usam o servidor Postgres do Docker Compose em porta loopback livre, sem volume persistente; `docker compose down --volumes` limitado ao projeto só após confirmar que o projeto/container pertence a esta tarefa.

O Docker daemon está atualmente pausado neste computador. Despausá-lo é pré-condição e não está autorizado por este pacote. Se continuar indisponível após HIL 2, registrar os checks de banco como bloqueados, sem substituir PostgreSQL por SQLite ou mock e sem declarar o perfil testado.

## Combinação proposta para avaliação

Versões diretas observadas no registry em 10/11/2026; metadados não provam resolução integrada. Node `24.14.0` e pnpm `12.4.1` já estão disponíveis localmente.

| Pacote | Versão exata | Uso |
| --- | --- | --- |
| `@nestjs/common` / `@nestjs/core` / `@nestjs/platform-express` | `12.4.2` / `12.4.2` / `12.4.2` | Framework e HTTP |
| `@nestjs/typeorm` | `12.0.3` | Integração Nest/TypeORM |
| `typeorm` | `1.1.2` | ORM e migrations |
| `pg` | `8.23.1` | Driver PostgreSQL |
| `class-validator` / `class-transformer` | `0.15.1` / `0.5.1` | DTOs |
| `reflect-metadata` / `rxjs` | `0.2.2` / `7.8.2` | Dependências Nest explícitas |
| `typescript` | `6.0.3` | Typecheck estrito |
| `@types/node` / `@types/express` / `@types/pg` | `26.6.6` / `5.0.6` / `8.23.1` | Tipos de desenvolvimento |
| `tsx` | `4.23.15` | Runner para testes Node integrados em TypeScript |

O registry confirmou peers de `@nestjs/typeorm` para Nest 10/11/12 e TypeORM 0.3/1; platform-express exige core/common 12; TypeORM aceita Node 24.11+. A suíte usa `node:test` e `fetch` nativos via `tsx`; não adiciona runner HTTP nem o pacote `@nestjs/testing`, que não é necessário ao desenho final. Revisar scripts de instalação, peers transitivos, licenças e lock antes de instalar. PostgreSQL 18.6 é versão minor suportada observada na fonte oficial; imagem proposta `postgres:18.6-alpine`, a ser conferida e imutavelmente identificada no início da execução.

Fontes atuais: [Nest validation](https://docs.nestjs.com/techniques/validation), [Nest database](https://docs.nestjs.com/techniques/database), [Nest migration guide](https://docs.nestjs.com/migration-guide), [TypeORM PostgreSQL](https://typeorm.io/docs/drivers/postgres/), [TypeORM migrations](https://typeorm.io/docs/migrations/), [política de versões PostgreSQL](https://www.postgresql.org/support/versioning/). A documentação atual do Nest 12 ainda sustenta `ValidationPipe` com DTOs baseados em classes; a fixture exercitará a configuração concreta.

## Arquivos esperados após autorização

- Perfil: `skills/core/profiles/nestjs-api.md` e `postgres-typeorm.md`; atualização do catálogo.
- Carga condicional: contrato de adoção, design-solution, execute-task, review; cópias Codex/Claude, proveniência e parity checks pertinentes.
- Fixture: `docs/validation/fixtures/nest-postgres-profile/` com `package.json`, lock, TS strict, configuração Nest, módulos/controller/service/DTO/entity, datasource, migration, `compose.yaml`, testes, README e `.gitignore`.
- Evidência: relatório FRIDAY-013, manifesto de dependências/metadados, logs sanitizados e resultados relevantes de banco.

## Comandos e efeitos propostos

Diretório de trabalho somente dentro da fixture. Cache pnpm temporário fora do checkout. Instalação local cria `node_modules` e lock; nenhum pacote na raiz. `docker compose up -d db` cria um container e volume anônimo da fixture, baixa a imagem selecionada e abre somente porta local livre. Aplicação escuta em loopback. Migration run/revert acessam somente o banco efêmero da fixture. Ao final, conferir identidade dos recursos antes de `docker compose down --volumes`. Sem configuração do cliente, credenciais reais, cloud, banco existente ou volume persistente.

Comandos propostos (cwd sempre a fixture): `pnpm install --ignore-scripts --ignore-workspace --store-dir <task-cache>`; revisão de diff/lock e lifecycle scripts; `pnpm install --frozen-lockfile --ignore-scripts --ignore-workspace --store-dir <task-cache>`; `pnpm run typecheck`; `pnpm run build`; após HIL e serviço aprovado, `docker compose -p friday013 --file compose.yaml up -d --wait db`; `pnpm run migration:run`; `pnpm test`; `pnpm run migration:revert`; conferir containers/volumes pelo projeto `friday013`; por fim `docker compose -p friday013 --file compose.yaml down --volumes --remove-orphans`. Scripts da fixture chamam `tsc --noEmit`, `tsc -p tsconfig.build.json`, `node ./node_modules/typeorm/cli.js migration:run -d dist/database/data-source.js`, `node ./node_modules/typeorm/cli.js migration:revert -d dist/database/data-source.js` e `tsx --test tests/*.test.ts`. Fazer preflight da porta 35413 e falhar sem bind se ocupada; Postgres publica apenas `127.0.0.1:35413`. Teardown só após ownership check e confirmação do nome/projeto/labels do recurso criado por esta tarefa. Store pnpm fica fora do checkout; `node_modules`, `dist`, cobertura e logs brutos não são evidência versionável.

## Revisão e limites

Proposta de revisão independente: até 2 contextos Codex/4 turnos novos, seriais via Orca, com artefatos, critérios e hashes; contadores separados dos lotes 008/012. Revisão inclui operação de migrations, fronteiras DTO/persistência, ausência de efeitos no import/build, reprodutibilidade e claims de perfil. Sem review concluído, não marcar tested.

Fora do escopo: autenticação/autorização, multi-tenancy, paginação, filas, Redis, MongoDB, AWS, deploy, teste de carga, alterar fixture web, instalar/reativar Docker Desktop, runtime/helper de checkpoint, instalador, cliente Claude, settings, commit/push/release. Se HIL 2 não autorizar o daemon pausado, aceite somente execução de checks que não dependem de banco e registre o perfil como parcial/não testado.
