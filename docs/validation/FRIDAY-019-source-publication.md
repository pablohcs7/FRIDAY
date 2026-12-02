# FRIDAY-019 — publicação do código-fonte para testes comunitários

**Estado:** código-fonte publicado e conferido em `origin/main` em 16/11/2026.

## Escopo preparado

O `origin/main` público estava em `d5b67efcea8463e627b0a0cc6f01a2a824320157`, igual ao `main` local, na inspeção pré-publicação. O index preparado contém 572 alterações: 470 arquivos novos e 102 modificados. Inclui as skills/perfis, fixtures e evidências históricas, o instalador privado `@friday-kit/installer`, planos/aceites e o [roteiro de teste comunitário](FRIDAY-019-community-testing.md). Não inclui `installer/dist`, `node_modules`, caches ou build outputs ignorados. Nenhum arquivo novo individual excede 1 MB; o conjunto novo soma cerca de 5,8 MB.

O pacote continua `private: true`. A publicação pretendida é de **fonte em `main`**, sem npm publish, tag, GitHub Release ou CI. A matriz Windows/Linux e Node 26 permanece `not run`; o [plano FRIDAY-018](../plans/completed/FRIDAY-018-installer-platform-matrix.md) não é encerrado por feedback comunitário.

## Checks antes do push

Em macOS arm64/Node 24.14.0/pnpm 12.4.1:

- `pnpm install --offline --frozen-lockfile --ignore-scripts`: passou, lock sem alteração.
- `pnpm run typecheck`, `pnpm run build`, `pnpm run test`: passaram; catálogo de 19 skills/cinco bundles e 24/24 testes.
- `env -u NO_COLOR python3 test/wizard-pty.py` e `NO_COLOR=1 python3 test/wizard-pty.py`: onze cenários passaram em cada execução, com raízes temporárias.
- 511 arquivos Markdown e 1.873 links locais inspecionados no working tree: nenhum destino ausente.
- Busca por cabeçalhos de chave privada e formatos comuns de tokens GitHub/OpenAI/AWS/Slack: nenhuma correspondência. Nenhum symlink novo ou arquivo novo acima de 1 MB.
- `git diff --cached --check` restrito a Markdown, código, YAML/JSON/XML e scripts shell: passou. O check sem filtro acusa whitespace já presente em logs brutos de evidência e no `gradlew.bat` CRLF gerado; esses arquivos históricos não foram reformatados para preservar seus bytes.
- Repo GitHub `pablohcs7/FRIDAY`: público, `main`, push permitido e Issues habilitadas. `git ls-remote` coincidiu com o HEAD local antes da publicação.

## Limites

Os checks executados nesta tarefa não repetem fixtures Android, Expo, MongoDB ou PostgreSQL; seus relatórios históricos permanecem com escopo próprio. Os logs históricos incluem alguns caminhos locais do host e foram preservados como evidência, sem tokens encontrados pela varredura acima. A busca por padrões de segredo não substitui uma auditoria de segurança completa. Nenhuma skill foi instalada em clientes reais nesta tarefa.

Na primeira extração do index em temporário, typecheck/build/24 testes passaram, mas a fixture PTY falhou por exigir ausência de **toda** sequência ANSI sob `NO_COLOR`. O `readline` do Node pode emitir controles de cursor independentes das cores do menu. A asserção foi corrigida para verificar apenas os códigos de cor introduzidos pelo menu; os dois modos de cor passaram depois em execução direta. A extração do index foi repetida: a árvore `456f8c23a719465336dcdf3b8d4148e8a8c7932f` passou frozen install offline, typecheck, build, 24 testes e onze cenários PTY em cada modo (`NO_COLOR` ausente e `NO_COLOR=1`). A falha inicial permanece registrada.

## Publicação e verificação remota

O commit `7055b6ead22a3da1df4328ff1a05d439235198d5` (`feat: publish FRIDAY kit and experimental installer source`) reuniu 573 arquivos alterados e foi enviado a `origin/main` sem força. `git ls-remote` confirmou o mesmo SHA. Um clone raso limpo do remoto retornou o mesmo HEAD e a mesma árvore Git `5b2380a42799bc452f44f3bcf72d34ae3ed97150` da publicação local.

No clone, `pnpm install --offline --frozen-lockfile --ignore-scripts`, typecheck, build, 24 testes Node e os onze cenários PTY em modo colorido passaram. O clone e seu projeto temporário foram removidos ao fim da verificação. Nenhum pacote npm, tag, GitHub Release ou CI foi criado; nenhuma skill foi instalada em cliente real. A publicação permite feedback, mas não valida Windows/Linux nem Node 26.
