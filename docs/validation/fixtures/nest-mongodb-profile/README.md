# Fixture NestJS + MongoDB/Mongoose

Fixture local de validação FRIDAY-014. Não é template de produção: só demonstra a combinação e os casos descritos no relatório FRIDAY-014, sem autenticação HTTP, cloud, transações multi-documento, replica set ou evolução de schema.

## Rodar localmente

Requer Node 24.14.0, pnpm 12.4.1 e Docker já ativo. O Compose usa MongoDB Community `8.0.34-noble`, por digest, em `127.0.0.1:35414`, banco descartável `friday014` e volume nomeado do projeto. Preflight de porta, configuração e ownership antes de subir; não inicie um daemon pausado. O banco não contém dados reais.

```sh
pnpm install --frozen-lockfile --ignore-scripts --store-dir /tmp/friday014-pnpm-store
pnpm run typecheck
pnpm run build
docker compose -p friday014-mongodb --file compose.yaml config --quiet
docker compose -p friday014-mongodb --file compose.yaml up -d --wait db
MONGODB_URI='mongodb://friday014_app:friday014_app@127.0.0.1:35414/friday014?authSource=friday014' pnpm test
docker compose -p friday014-mongodb --file compose.yaml down --volumes --remove-orphans
```

As credenciais são valores públicos de teste somente para esta fixture. O app usa `readWrite` somente em `friday014`; a conta root é usada apenas para healthcheck/inspeção. A app rejeita URI diferente do host, porta, database, credenciais e único parâmetro previstos. Os testes criam explicitamente o índice `products_sku_unique`, verificam duplicata, persistência HTTP, dados inválidos e IDs.

`mongoose@9.12.1` tem exceção declarada em `pnpm-workspace.yaml` para a política `minimumReleaseAge` da sessão, pois a versão fixa aprovada estava dentro da janela temporal. O install mantém scripts desabilitados. Para evitar aprovar o script de build transitivo de `esbuild`, testes TypeScript são compilados com `tsc` e executados pelo `node:test` embutido.

MongoDB Community Server tem licença SSPL, separada da licença MIT da FRIDAY. Consulte [licenciamento MongoDB](https://www.mongodb.com/legal/licensing/community-edition), [proposta FRIDAY-014](../../../specs/FRIDAY-014-mongodb-mongoose-profile.md), [relatório](../../FRIDAY-014-nest-mongodb-profile.md) e [evidências](../../evidence/FRIDAY-014-mongodb-profile/README.md). A fixture não recomenda uso de SSPL em qualquer produto e não faz avaliação jurídica.
