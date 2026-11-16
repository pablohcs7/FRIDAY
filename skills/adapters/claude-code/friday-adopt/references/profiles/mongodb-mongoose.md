# mongodb-mongoose

## Seleção e fronteiras

Use apenas quando o contrato selecionar documentos MongoDB com Mongoose. Inspecione schema existente, índices, idempotência, consultas, concorrência, retenção, evolução de schema, backup/restore, topologia e credenciais. Não substitua PostgreSQL/TypeORM ou outro armazenamento sem decisão explícita. A fixture FRIDAY demonstra somente a combinação e casos enumerados no relatório; não é template de produção.

## Execução

- Defina schema e validação para a forma do documento; mantenha DTOs como validação da fronteira HTTP. Não confunda validação Mongoose com constraints do banco.
- Modele índices necessários no schema e verifique que existem no servidor. Unicidade é garantida pelo índice único, inclusive sob concorrência; trate o erro de duplicate key com resposta pública segura.
- Configure `autoIndex`/`autoCreate` deliberadamente. Em ambiente controlado, aplique índices por procedimento explícito e revisado; não use `syncIndexes()` como atalho se puder remover índices de fora do escopo.
- Valide a URI efetivamente interpretada pelo driver contra o destino permitido, incluindo hostname, porta, database, autenticação, parâmetros e fragmento. Não conecte a destinos arbitrários após validar somente campos-base.
- Abra conexão no bootstrap deliberado; imports, typecheck e build não devem iniciar conexões ou alterar dados. Feche conexões no encerramento e teste o comportamento de falha.
- Use usuário com privilégio mínimo por database/collection. Segredos pertencem ao mecanismo do consumidor; credenciais fixas são aceitáveis somente em fixture descartável, isolada e sem dados reais.
- MongoDB não usa migrations relacionais por padrão. Planeje evolução de schema, backfill e compatibilidade de leitores/escritores explicitamente; não presuma que mudança do schema Mongoose migra documentos existentes.
- Transações multi-documento requerem topologia compatível, como replica set. Não adicione essa infraestrutura sem necessidade demonstrada.

## Verificação e alcance

Use MongoDB real para a integração. Confira criação/leitura, validação, documento inválido sem persistência, índices listados no servidor e duplicata, IDs malformados, destino da conexão, falha/fechamento e teardown no escopo aplicável. Mock, memória e build não demonstram índices, persistência ou semântica do servidor.

FRIDAY-014 exercitou `@nestjs/mongoose` 12.0.1, Mongoose 9.12.1, driver transitivo 7.8, MongoDB 8.0.34, NestJS 12.4.2, Node 24.14.0, TypeScript 6.0.3 e pnpm 12.4.1 na fixture local em host macOS arm64/servidor Docker Linux arm64. HIL-014-ACCEPT-001 aceitou esse recorte após revisão independente aprovada no follow-up. Consulte relatório e aceite para comandos, logs, digest, casos e limitações. O resultado não generaliza a outras versões, sistemas, topologias, produção ou projetos consumidores.

Fontes: [NestJS MongoDB](https://docs.nestjs.com/data/mongodb), [adapter Nest Mongoose](https://github.com/nestjs/mongoose), [Mongoose](https://mongoosejs.com/docs/), [índices](https://mongoosejs.com/docs/guide.html#indexes), [transações](https://mongoosejs.com/docs/transactions.html), [compatibilidade do driver](https://www.mongodb.com/docs/drivers/compatibility/), [MongoDB 8.0](https://www.mongodb.com/docs/v8.0/). MongoDB Community Server é SSPL; consulte [licenciamento](https://www.mongodb.com/legal/licensing/community-edition). Autoria própria FRIDAY sob MIT; sem código upstream incorporado.
