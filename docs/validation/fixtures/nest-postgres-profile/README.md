# Fixture FRIDAY-013: NestJS + PostgreSQL

Fixture descartável para validar os perfis de API NestJS e PostgreSQL/TypeORM. Não é template de produção nem runtime mantido do FRIDAY.

## Pré-requisitos e limites

- Node 24.14.0 e pnpm 12.4.1 são a combinação registrada localmente.
- Docker Desktop precisa estar em execução. Esta tarefa não inicia nem altera o Docker Desktop.
- O PostgreSQL roda somente em container descartável, vinculado a `127.0.0.1:35413`, com dados em memória e sem volume persistente.
- Antes de iniciar, confirme que a porta `35413` está livre. Não encerre nem remova recursos sem confirmar a etiqueta de projeto Compose `friday013`.
- As credenciais neste arquivo são públicas e servem somente para testes; nunca as reutilize.

## Reproduzir

Neste diretório, execute `pnpm install --frozen-lockfile --ignore-scripts --ignore-workspace --store-dir /tmp/friday013-pnpm-store`, depois `pnpm run typecheck`, `pnpm run build` e `pnpm test`. Depois que o mantenedor autorizar o uso do daemon Docker local, suba o banco com `docker compose -p friday013 --file compose.yaml up -d --wait db`, configure a variável local `DATABASE_URL` e rode migrations/testes. A integração HTTP/PostgreSQL é pulada sem `DATABASE_URL`; o teste pulado não valida o perfil PostgreSQL.

Use `export DATABASE_URL=postgres://friday:friday@127.0.0.1:35413/friday` para `pnpm run migration:run`, `pnpm test`, `pnpm run migration:revert` e, se necessário, `pnpm start`. A fixture rejeita query strings e fragmentos: o parser da connection string pode permitir que parâmetros da query substituam host, porta, credenciais e opções de schema. Depois, confirme que o container pertence ao projeto Compose `friday013` e remova somente esse projeto com `docker compose -p friday013 --file compose.yaml down --volumes --remove-orphans`.

`migration:run` e `migration:revert` exigem `dist/database/data-source.js`; rode `pnpm build` antes. Não há conexão ao importar módulos ou compilar TypeScript. A URL do banco é validada contra o loopback, a porta e a base desta fixture. A conexão só ocorre ao inicializar explicitamente o app ou chamar o comando de migration.
