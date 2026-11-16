# FRIDAY-013 — Revisão independente R-013-01

Data: 10/11/2026. Contexto independente Orca/Codex, sem participação na autoria e sem workers auxiliares. Parecer técnico sobre o pacote observado: **rejected**. Há defeitos reproduzíveis no recorte parcial, além da integração PostgreSQL explicitamente pendente. Este parecer não autoriza correções, Docker, banco ou HIL 3.

**Estado operacional do despacho:** incompleto pela regra expressa de que um comando com exit não zero impede conclusão. A consulta preliminar `printenv ORCA_CLI_COMMAND ORCA_DEV_REPO_ROOT` retornou exit 1, sem saída, porque as variáveis não estavam definidas. A seleção documentada de `orca` funcionou e os checks técnicos posteriores retornaram exit 0; a ocorrência preliminar permanece registrada e o despacho deve retornar `outcome failed`, sem esconder os resultados disponíveis abaixo.

## Escopo e fontes

Revisados o pacote aprovado `docs/specs/FRIDAY-013-nest-postgres-profile.md`, o plano ativo homônimo, o relatório `docs/validation/FRIDAY-013-nest-postgres-profile.md`, todos os arquivos fonte/configuração/testes da fixture e os sete artefatos anteriores desta pasta, inclusive os três logs presentes somente no checkout local. Também foram lidos os perfis core, os cinco contratos pertinentes, suas saídas Codex/Claude e proveniência individual, SOURCES, TECHNICAL-PROFILES, CONTENT-PROVENANCE, README, skills/README, EXECUTION-STATE e HANDOFF.

Os deltas de FRIDAY-008/012, instruções locais e demais mudanças anteriores não foram tratados como implementação desta tarefa. O plano FRIDAY-013 existente foi usado como plano persistente; não foi criado outro plano nem editado o estado global. A única escrita autorizada nesta revisão é este arquivo.

O recorte permitido é revisão documental/estática e checks offline usando dependências já presentes. Não foram instalados pacotes, repetidas instalações frozen, emitido um novo build, iniciados processos HTTP, executados comandos Docker, feitas conexões a banco ou executadas migrations. O build existente foi inspecionado; os logs autorais foram avaliados como evidência autoral, sem convertê-los em execução independente.

## Matriz independente de cobertura

| Critério | Implementação e evidência examinadas | Resultado independente e consequência |
| --- | --- | --- |
| N-01 — transformação/validação e campos extras por HTTP | DTO, controller, APP_PIPE, cinco testes offline e integração fonte | **Não atendido.** Offline passa, mas o runner da integração perde metadados necessários ao Nest (F-01); coerção aceita booleanos/vazios (F-02). Nenhuma requisição HTTP foi executada. |
| N-02 — persistir/reler PostgreSQL | ItemsService, entidade, teste `postgres.integration.test.ts` | **Pendente autorizado.** Teste pulado sem DATABASE_URL. Não há prova de transporte, SQL, gravação/releitura ou ausência de gravação inválida. F-01 também precisa ser resolvido antes da futura execução. |
| N-03 — migration run/revert e isolamento | DataSource, migration, Compose, scripts e diagnóstico autoral | **Pendente autorizado.** SQL cria `items`, constraints e sequência SERIAL; rollback remove a tabela. Não há execução/inspeção de schema, ownership ou rollback real. O banco descartável é o limite de isolamento; não há schema PostgreSQL exclusivo nomeado no código. |
| N-04 — import/build sem conexão/migration | AppModule, DataSource, main, build existente, diagnóstico de DataSource não inicializado | **Parcial.** Configuração tem `synchronize: false` e `migrationsRun: false`; import da suíte sem DATABASE_URL terminou sem inicializar app. Log autoral registra DataSource `initialized: false`. Não existe teste que espione/proíba conexão em todos os imports. `main.ts` é entrada executável com bootstrap imediato; não foi importado nesta revisão. |
| N-05 — strict/build/suíte/cópia limpa por lock | TS configs, package/lock, inventário, dois logs autorais | **Parcial.** Typecheck independente exit 0; suíte independente 5 pass/0 fail/1 skip. Strict e library checking preservados. Logs autorais sustentam instalação limpa/build, mas não suíte PostgreSQL completa; logs ainda são ignorados pelo Git (F-04). `start` aponta para saída inexistente (F-03). |
| N-06 — documented/tested e limites | Perfis, relatório, documentação global, adapters e proveniência | **Atendido no limite declarado**, com ressalva da preservação da evidência F-04. PostgreSQL não é declarado tested; HTTP real permanece pendente. Paridade/proveniência verificadas. Não há alegação nova de Claude, outros sistemas, installer, runtime ou produção. |

A indisponibilidade de PostgreSQL por limite HIL não é uma regressão nem motivo isolado deste `rejected`. Ela impede concluir N-02/N-03 e o restante de N-01/N-05, marcar `postgres-typeorm` como tested ou fechar a entrega original. Aceitar somente o parcial e adiar banco exige decisão explícita do mantenedor; corrigir os defeitos presentes também continua necessário para um parecer favorável sobre este recorte.

## Achados

As identidades são compostas por este caminho de revisão e pelo ID abaixo. P1 = maior/bloqueia a verificação principal; P2 = defeito obrigatório no pacote parcial; P3 = desvio documental menor. Os destinos propostos são encaminhamentos, sem alteração aplicada pelo revisor.

### F-01 — P1 — A integração executada via tsx perde metadados Nest

Paths: `docs/validation/fixtures/nest-postgres-profile/package.json:16`, `tests/postgres.integration.test.ts:5`, `src/items/items.controller.ts:9` e `:12`.

O script `test` usa `tsx --test tests/*.test.ts`; a integração importa AppModule de `src`. No carregamento real desse runner, `Reflect.getMetadata('design:paramtypes', ItemsController)` e a mesma consulta no método `create` retornaram ambos `undefined` (registrados como `null` na saída JSON). No controller existente em `dist`, emitido pelo tsc, retornaram respectivamente `[ItemsService]` e `[CreateItemDto]`.

Assim, o caminho de integração não entrega ao Nest o tipo do serviço do construtor nem o tipo do DTO do body. A ausência de metadata afeta a injeção do controller e a seleção do metatype pelo ValidationPipe. Um segundo probe offline passou ao pipe o metatype obtido dessa reflexão: `{name:' x ', status:'retired', unexpected:true}` foi devolvido intacto, sem rejeição. Os testes offline passam porque fornecem `metatype: CreateItemDto` manualmente, ocultando a diferença.

Impacto: só liberar PostgreSQL não torna a integração apta a provar N-01/N-02; o caminho fonte sob teste difere do build funcional quanto à reflexão. Não foi alegado um resultado HTTP observado: a perda de metadata é observada; a falha de DI/validação HTTP é a consequência técnica prevista. Destino: autor/coordenador deve alinhar o teste ao código emitido com metadata ou escolher mecanismo equivalente comprovado, preservando strict, e obter nova revisão antes da prova integrada.

### F-02 — P2 — Quantidade booleana ou vazia vira inteiro válido

Path: `docs/validation/fixtures/nest-postgres-profile/src/items/create-item.dto.ts:13`–`:18`.

O `@Type(() => Number)` aplica coerção ampla antes de `IsInt/Min/Max`. No ValidationPipe concreto, com nome/status válidos, os probes retornaram:

| Entrada quantity | Resultado aceito |
| --- | --- |
| `""` | `0` |
| `" "` | `0` |
| `true` | `1` |
| `false` | `0` |
| `null` | `null` |

`-1` e `1000` foram corretamente rejeitados com 400. O contrato autoriza quantidade inteira opcional e a suíte já admite string numérica, mas não define booleanos/vazios como quantidades. Estes payloads são aceitos em vez de rejeitados como entrada inválida, criando valores silenciosos. A aceitação de `null` também deve ser explicitada: IsOptional o ignora e o service persiste null, embora o tipo público seja `quantity?: number`.

Destino: autor deve restringir a transformação às formas aprovadas e cobrir vazio/booleanos/null no contrato e nos testes; eventual ampliação material do contrato vai ao gate pertinente. Nenhum comportamento PostgreSQL foi usado como prova deste achado.

### F-03 — P2 — Comando start aponta para arquivo que o build não produz

Paths: `docs/validation/fixtures/nest-postgres-profile/package.json:13`, `tsconfig.build.json:4` e `tsconfig.json` (`rootDir: '.'`).

`start` executa `node dist/main.js`. O fonte é `src/main.ts`; com o rootDir configurado, o arquivo emitido é `dist/src/main.js`, presente no checkout. `dist/main.js` não existe. A discrepância foi confirmada por configuração e inspeção de arquivos, sem iniciar aplicação ou provocar uma conexão.

Impacto: o comando publicado pela própria fixture não inicia o build disponível. Destino: autor deve alinhar script e layout e verificar o entrypoint no escopo autorizado; preservar o caminho correto da migration em `dist/database`.

### F-04 — P2 — Logs essenciais da evidência não entram no inventário Git normal

Paths: `.gitignore:20`; nesta pasta, `README.md:3`–`:7`, `clean-copy-checks.log`, `no-db-checks.log` e `non-db-diagnostics.log`.

`git check-ignore` listou os três logs. `git status --short --untracked-files=all` desta pasta exibiu apenas README, compose-config, dependencies e input-sha256; `git ls-files` não listou nenhum dos logs. Eles existem e foram lidos nesta sessão, mas uma inclusão normal dos novos arquivos não preserva a evidência referenciada. O manifesto atual contém somente hashes de package/lock/Compose; não preserva os resultados dos logs.

Impacto: o resultado autoral de instalação limpa/build e os diagnósticos podem desaparecer da entrega versionada, contrariando o uso do repositório como fonte durável. Não se pede commit/push nesta tarefa. Destino: autor deve tornar os resultados sanitizados parte explícita do pacote versionável, sem incluir logs brutos privados, e revisar comandos/status/ambiente/hash do conjunto final. Os logs atuais não registram separadamente cada exit status nem o comando completo da instalação; essa limitação deve acompanhar eventual preservação.

### F-05 — P3 — README da fixture fora do idioma narrativo definido

Path: `docs/validation/fixtures/nest-postgres-profile/README.md`.

Todo o texto narrativo está em inglês; AGENTS determina português brasileiro para narrativa, com exceções para AGENTS e EXECUTION-STATE. Identificadores e comandos podem permanecer em inglês. Destino: autor, na revisão documental, sem necessidade de dependências ou testes de aplicação adicionais.

## Checks realmente realizados

Ambiente observado: Node `v24.14.0`, pnpm `12.4.1`, Darwin arm64. Ferramentas existentes: Python 3, Ruby/Psych, Git, Node e executáveis locais da fixture. Nenhum fetch de registry ou auditoria remota foi realizado.

| Check | Resultado observado |
| --- | --- |
| `env -u DATABASE_URL ./node_modules/.bin/tsc --noEmit`, cwd fixture | Exit 0; sem emissão de arquivos. |
| `env -u DATABASE_URL TSX_DISABLE_CACHE=1 node --import tsx --test tests/dto.test.ts tests/postgres.integration.test.ts`, cwd fixture | Exit 0; 6 testes, 5 pass, 0 fail, 1 skip explícito por DATABASE_URL ausente. Nenhum app foi criado pelo teste pulado. |
| Probes Node/tsx offline via stdin | Exit 0; coerções F-02; metadata fonte/build F-01; pipe sem metatype devolve payload inválido inalterado. Sem arquivo de probe criado. |
| Paridade de perfis | 60 cópias verificadas: seis recursos × cinco skills × dois clientes, byte a byte contra core; zero divergências. Inclui os três recursos FRIDAY-013 e os três perfis anteriores preservados. |
| Contratos e proveniência | Dez contratos conferidos após normalizar somente remapeamentos de links; 60 registros de recursos presentes nos mapas individuais. Zero divergências. |
| Notices | 30 cópias das dez árvores pertinentes, byte a byte contra core; zero divergências. Não foi refeito o estudo das revisões upstream. |
| Inventário direto | 15 entradas (10 dependencies/5 devDependencies) coincidem entre package.json, dependencies.json e pacotes locais instalados. Sem @nestjs/testing no manifesto final. |
| Lock | Ruby/Psych parseou os dois documentos YAML: bloco do gerenciador pnpm e lock v9. Importer corresponde às 15 versões diretas; 180 entradas packages/180 snapshots. As 155 instalações do log não contradizem o lock, que inclui opcionais de plataformas. |
| Dependências existentes | Lidos engines, peers, licenças e lifecycle dos 15 pacotes diretos. Peers centrais Nest/TypeORM/pg e Node observado são coerentes; não há lifecycle preinstall/install/postinstall nesses 15. Há MIT e Apache-2.0. Não constitui auditoria transitiva de licenças, vulnerabilidades ou supply chain. |
| Hashes de preflight | Os três hashes de input-sha256 conferem com package.json, pnpm-lock.yaml e compose.yaml atuais. |
| Links/higiene | 98 documentos de escopo: 481 destinos relativos existentes, zero destinos ausentes; nenhuma ocorrência `/Users/`, `/home/` ou `file://`. Anchors e fontes externas não foram validados por este check. |
| Whitespace rastreado | `git diff --check`: exit 0. Não cobre sozinho arquivos novos. |
| Durabilidade de evidência | `git check-ignore`, `git status` e `git ls-files`: confirmam F-04; nenhum arquivo foi adicionado ao index. |

Hashes de dois inputs dos probes, SHA-256:

```text
4ea4d35bbad3868d2b3de53243fc4ab234e7236fc0dbd8081b703b82874071cd  src/items/create-item.dto.ts
ad30c7e0bfbf78f2fccb1c5a7cc57f8a3ed332ae612a37086e6ece6853b6ecb9  tests/postgres.integration.test.ts
```

## Riscos e limites restantes

Compose declara bind loopback, tmpfs, sem restart e sem volume persistente explícito. A imagem está apenas por tag; versão efetiva/digest, comportamento da imagem e ausência real de volumes devem ser observados na futura execução autorizada. Não foram confirmados por execução nesta revisão.

O DataSource recusa ausência de DATABASE_URL, mas aceita qualquer URL fornecida; AppModule não valida essa variável antes de inicializar. Portanto ownership/target continuam sendo pré-condições manuais essenciais antes de migrations ou integração. Não foi fornecida URL nem tentada conexão. A migration usa identificador não qualificado `items`; sua segurança depende do banco descartável correto e do search_path observado. Não há prova de rollback sobre objetos alheios ou de constraints executadas.

O teste de integração existente cobre um POST válido, releitura, campo extra, ID malformado e 404. Não verifica contagem de linhas antes/depois de entradas inválidas, não exercita name/status/quantity inválidos pelo HTTP, nem testa rollback; sua futura execução isolada não satisfaz automaticamente todo o pacote aprovado. A criação do app/listen antecede o try/finally, deixando fechamento de falha de inicialização sem cobertura. Nenhuma dessas lacunas foi escondida por mocks ou SQLite.

As declarações de frozen install/build limpo são consistentes com os logs disponíveis, mas não foram repetidas por este revisor porque instalação e alteração dos artefatos estavam fora do despacho. Não foi auditada a história privada das ações autorais ou o cache temporário; não se prova uma negativa global de conexões passadas. A revisão confirma apenas o que os arquivos e operações permitidos demonstram.

Recomenda-se ao coordenador tratar os achados obrigatórios em artefato separado, preservar este parecer, e solicitar nova revisão do alvo corrigido dentro do orçamento autorizado. PostgreSQL e HIL 3 continuam pendentes; o presente despacho não deve ser registrado como revisão operacional concluída devido ao exit 1 preliminar documentado.

Preservação conferida por SHA-256: os 699 arquivos do inventário anterior aos checks executáveis mantiveram os bytes, incluindo os logs locais desta pasta. A única adição foi este relatório. Sua revisão final de whitespace confirmou newline final e nenhuma linha com espaços excedentes.
