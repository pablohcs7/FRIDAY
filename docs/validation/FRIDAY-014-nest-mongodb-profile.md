# FRIDAY-014 — Validação do perfil NestJS e MongoDB/Mongoose

> **Estado:** checks executados; revisão Orca aprovada no follow-up; HIL 3 aceito no recorte observado
>
> **HIL 2:** aprovado pelo mantenedor em 10/11/2026 para o pacote delimitado em [FRIDAY-014 spec](../specs/FRIDAY-014-mongodb-mongoose-profile.md).

## Escopo executado

Foi acrescentado o perfil condicional `mongodb-mongoose`, atualizado o estado do perfil Nest, catálogo, roteamento nos contratos bootstrap/adopt/design-solution/execute-task/review, dez saídas de adapter e proveniência individual. A fixture local é uma API fictícia de produtos com DTO e `ValidationPipe`, schema Mongoose, URI allowlisted e índice único criado/inspecionado explicitamente. Ela não é template de produção. Claude não foi executado como cliente; adapters Claude receberam cópias documentais conforme paridade existente.

Não há autenticação HTTP, cloud/Atlas, dados reais, transações multi-documento, replica set, migration ou migração de schema. Nenhuma dependência foi adicionada à raiz. A aplicação conecta somente no bootstrap explicitamente executado; import/build permanecem sem serviço.

## Combinação observada

| Peça | Versão/ambiente |
| --- | --- |
| Node / pnpm | 24.14.0 / 12.4.1 |
| Nest common/core/platform-express | 12.4.2 |
| `@nestjs/mongoose` / Mongoose | 12.0.1 / 9.12.1 |
| Driver Node MongoDB transitivo | 7.8.0 (client metadata observada no log do servidor) |
| TypeScript / class-validator / class-transformer | 6.0.3 / 0.15.1 / 0.5.1 |
| MongoDB Community Server | 8.0.34, FCV 8.0 |
| Imagem | `mongo:8.0.34-noble@sha256:3c64937121b9437095921c4bb2569911084c05f7b88e4a263d62a8959d2b2399`; plataforma efetiva linux/arm64 |
| Host / daemon | macOS arm64 / Docker Server 29.2.0 Linux aarch64 |
| Bind / volumes | somente `127.0.0.1:35414`; volume nomeado do projeto e volume anônimo declarado pela imagem em `/data/configdb`, ambos removidos no teardown |

O MongoDB Community Server do container é licenciado sob SSPL. Não há afirmação de que essa licença seja aprovada pela OSI; a avaliação organizacional/legal está fora do escopo. A fixture e os perfis FRIDAY são autoria própria sob MIT. [Política de licença MongoDB](https://www.mongodb.com/legal/licensing/community-edition).

## Resultados

| Check | Resultado | Evidência/limite |
| --- | --- | --- |
| Resolução direta e lock | 12 dependências diretas; lock frozen passou sem scripts; pacote e imagem restritos à fixture; repetido após R-014-01 | `frozen-install.txt`, `review-followup-install.txt`, `dependencies.json`, `input-sha256.txt` |
| Typecheck | Passou com `strict`, `skipLibCheck: false` e TypeScript 6.0.3; repetido após R-014-01 | `typecheck.txt`, `review-followup-typecheck.txt` |
| Build | Passou sem serviço MongoDB disponível para o processo de build; repetido após R-014-01 | `build.txt`, `review-followup-build.txt`; suíte confirma também import sem conexão |
| Testes sem `MONGODB_URI` | 6 passaram, 0 falharam, 1 integração pulada; repetido após R-014-01 com 6/6 offline | `offline-tests-pre-review.txt`, `review-followup-offline-tests.txt` |
| Testes com MongoDB real | 7 passaram, 0 falharam, 0 pulados; repetido após R-014-01 com 7/7 | `integration-tests-pre-review.txt`, `review-followup-integration-tests.txt`; incluiu HTTP create/read, validação de payloads/extra, sem inserts inválidos, duplicate key → 409, IDs inválido/inexistente |
| Índice e persistência | `products_sku_unique` foi criado e confirmado como unique por `listIndexes`; leitura HTTP retornou documento persistido | `mongodb-inspection.txt`, `review-followup-mongodb-inspection.txt`; após limpeza do teste a collection ficou vazia e o índice continuou presente |
| Autenticação/privilégios | App autenticou no banco `friday014` como `friday014_app`, papel `readWrite` apenas nesse DB | `mongodb-inspection.txt`; conta root usada apenas por init/healthcheck/inspeção |
| URI | Host/porta/DB/credenciais/parâmetro autenticador allowlisted; outros destinos/query/fragmento rejeitados | testes offline e integrados, antes e depois de R-014-01 |
| Compose | Config validada, imagem digestada subiu saudável, bind conferido e serviço confirmado MongoDB 8.0.34 | `compose-config.txt`, `docker-image.txt`, `compose-owner.txt`, `mongodb-inspection.txt` |
| Cleanup | Passou duas vezes | `teardown.txt` e `review-followup-teardown.txt`: ownership conferido; Compose removeu container, rede, volume nomeado e volume anônimo da imagem; postcheck pelo ID anônimo e labels/porta sem recurso remanescente. O daemon permaneceu ativo |

A primeira integração repetida falhou com `409` no create porque o volume nomeado ainda continha o produto da execução anterior. O [registro inicial](evidence/FRIDAY-014-mongodb-profile/integration-tests-precleanup-failure.txt) preserva essa falha observada. Corrigimos o teste para zerar apenas a collection `products` do database allowlisted antes da asserção e remover os documentos ao final; a repetição passou. Não removemos outro projeto/volume.

O pnpm da sessão impôs uma política `minimumReleaseAge` que recusou temporariamente o pin aprovado `mongoose@9.12.1`. O workspace local da fixture registra a exceção exata desse pacote para que o lock fixo passe a checagem de cadeia de suprimentos. A instalação continuou com `--ignore-scripts`. Como `tsx` dependeria do build script de `esbuild`, ele foi removido; TypeScript compila os testes e o runner nativo `node:test` executa o JavaScript resultante. Nenhum script de lifecycle transitivo foi habilitado. O YAML de workspace registra ainda o bloqueio de build gerado na primeira tentativa; foi reduzido a somente a exceção aprovada de release age antes da instalação frozen final.

## Efeitos e limitações

Foram baixados os pacotes da fixture para `/tmp/friday014-pnpm-store` e a imagem MongoDB pinada. A porta 35414 foi publicada somente em loopback durante a execução. O container `friday014-mongodb-db-1`, rede, volume nomeado e volume anônimo de `/data/configdb` foram criados depois de confirmar que não havia recursos anteriores do projeto. A execução não iniciou/reanimou Docker Desktop; o daemon permaneceu ativo. A suíte de teste remove documentos sintéticos de `products` e fecha a aplicação no hook, mesmo se a limpeza lançar erro; o volume anônimo foi conferido por ID depois de cada teardown e não existe mais. A imagem pode permanecer no cache.

Não foi criada uma cópia limpa do repositório; a instalação frozen validou o lock no diretório da fixture e foi repetida após as correções P3. Isso não substitui uma matriz limpa de plataforma ou outras combinações.

## Revisão independente e aceite

O parecer inicial independente R-014-01 foi `approved_with_notes`, sem achados bloqueantes. Após as correções, o follow-up read-only no mesmo contexto foi `approved`: N-01 a N-04 estão resolvidas, sem regressão ou bloqueador. Consumo total: 1/2 contextos e 2/4 turnos. O revisor confirmou 6/6 offline e 7/7 integrados nos registros, os 23 hashes, inventário sanitizado, documentação de teardown e paridade dos dez catálogos; não repetiu comandos nem abriu serviços. Os registros detalhados estão em [`review-R-014-01.md`](evidence/FRIDAY-014-mongodb-profile/review-R-014-01.md). [HIL-014-ACCEPT-001](FRIDAY-014-acceptance.md) aceitou o recorte observado e seus limites; FRIDAY-014 foi arquivada.

## Evidências

Arquivos sanitizados e hashes em [`evidence/FRIDAY-014-mongodb-profile/`](evidence/FRIDAY-014-mongodb-profile/). O rerun após as notas está em `review-followup-*.txt`; o teardown foi comprovado em `review-followup-teardown.txt`. O primeiro resultado 409 por estado de teste residual foi preservado separadamente; não é ocultado nem confundido com as repetições aprovadas.
