# nestjs-api

## Seleção e fronteiras

Use quando o produto tiver uma API NestJS. Antes de escolher versões, inspecione Nest, adapter HTTP, Node, TypeScript, modules, DTOs, autenticação, autorização, contrato de erros, configuração e testes existentes. Não substitua a arquitetura, framework ou adapter do consumidor por causa da fixture FRIDAY. Dados e persistência são perfis separados.

## Execução

- Mantenha controller HTTP fino; regra de negócio em providers/services; organize módulos pelos limites do domínio existente.
- Para DTO de classe, `ValidationPipe` é a opção documentada com `class-validator` e `class-transformer`. Configure `transform`, `whitelist` e `forbidNonWhitelisted` conforme o contrato; tipos TypeScript isolados não validam payload em runtime. Importe classes DTO como valor, sem `import type` se a reflexão for necessária.
- Valide variáveis de ambiente na fronteira de inicialização e não registre segredos. Não conecte a banco nem rode migrations como efeito de import/build.
- Preserve formato de erro, status e autorização já estabelecidos. Não compartilhe DTOs de UI/backend sem decisão de contrato.

## Verificação e alcance

Teste HTTP os casos válidos, inválidos, desconhecidos e não autorizados pertinentes; confira status/corpo sem stack ou dado sensível. Inclua falha/fechamento de dependência quando o serviço a possuir. Teste unitário isolado não comprova transporte HTTP ou persistência real.

FRIDAY-013 testou typecheck/build, DTO/ValidationPipe e transporte HTTP integrado em fixture NestJS 12.4.2, TypeScript 6.0.3, Express e Node 24.14.0 no macOS arm64; a persistência foi exercitada contra PostgreSQL 18.6 na fixture local. Consulte o relatório e aceite para o escopo observado. Não prova todas as versões/adapters, autenticação, produção ou outros sistemas operacionais.

FRIDAY-014 também exercitou NestJS 12.4.2 com `@nestjs/mongoose` 12.0.1, Mongoose 9.12.1, TypeScript 6.0.3 e Node 24.14.0 em HTTP/persistência contra MongoDB 8.0.34 local no servidor Linux arm64. O alcance é limitado à fixture e aos casos documentados em FRIDAY-014; não implica produção ou universalidade.

Fontes: [Nest validation](https://docs.nestjs.com/techniques/validation), [Nest controllers](https://docs.nestjs.com/controllers), [Nest providers](https://docs.nestjs.com/providers), [Nest migration guide](https://docs.nestjs.com/migration-guide). Autoria própria FRIDAY, MIT.
