# FRIDAY-013 — Evidências da fixture Nest/PostgreSQL

- `no-db-checks.txt`, `clean-copy-checks.txt`: logs iniciais e cópia limpa, anteriores às correções do parecer R-013-01. Permanecem como evidência histórica local.
- `post-fix-clean-copy-checks.txt`: instalação congelada e checks corrigidos em cópia limpa v5, com comandos e exit status.
- `dependencies.json`: inventário `pnpm list --depth 0 --json`, sanitizado para remover paths absolutos locais.
- `compose-config.json`: resolução da configuração Compose; não inicia container.
- `non-db-diagnostics.txt`: status Docker pausado, porta livre, import do datasource sem conexão, help TypeORM e Compose config antes das correções.
- `post-fix-diagnostics.txt`: datasource validado para loopback/porta/base, sem inicializar conexão.
- `input-sha256.txt`: hashes atuais de `package.json`, lock e Compose.
- `source-sha256.json`: hashes relativos atuais do conteúdo da fixture.
- `postgres-environment.txt`: daemon, preflight, identidade/digest/versão do serviço, resultado do SQL pós-rollback e limpeza.
- `postgres-migration-run.txt`, `postgres-http-integration.txt`, `postgres-migration-revert.txt`: saídas completas dos comandos PostgreSQL reais, incluindo exit status.

No preflight desta execução, o daemon respondeu. A porta local 35413 estava livre. Após a autorização posterior do mantenedor, foi baixada a imagem `postgres:18.6-alpine` e usado um container identificado pelo projeto Compose `friday013`, sem volume persistente. Migration run e teste HTTP/persistência passaram; rollback removeu `items` e zerou o registro da migration. O container e rede foram removidos após conferência de ownership. A imagem permanece em cache.

Pareceres R-013-01 e R-013-02 foram `rejected`; permanecem imutáveis. Ambos os despachos retornaram outcome `failed` por comandos auxiliares do revisor com exit 1, apesar de entregarem os relatórios e de os checks principais passarem. R-013-02 encontrou F-06: a query de `DATABASE_URL` podia modificar host/porta/credenciais/opções no parser `pg`. O alvo corrigido agora rejeita qualquer query/fragmento; o teste offline cobre overrides de conexão, `options`, query vazia e fragmento. R-013-03, follow-up no mesmo contexto R-013-02, aprovou a correção F-06 no fonte e a evidência v5 por revisão estática. O relatório não afirma reexecução; os comandos shell terminaram exit 0, mas um TypeError auxiliar do wrapper fez o dispatch permanecer `failed`. Resultado separado do veredito técnico; nenhum terceiro contexto foi aberto. Contadores até o início da review integrada: 2 contextos/3 turnos de 2 contextos/4 turnos autorizados. R-013-04 concluiu a revisão read-only das evidências integradas como `approved_with_notes`, sem achado técnico obrigatório novo. A nota P3 de redação foi corrigida no relatório. Orçamento Orca encerrado: 2 contextos/4 turnos.


Revisão integrada: veja `postgres-environment.txt` e os três logs PostgreSQL. O relatório principal identifica os limites da combinação local e mantém HIL 3 pendente. R-013-04 está preservado como revisão dos artefatos após teardown, não como repetição de execução.
