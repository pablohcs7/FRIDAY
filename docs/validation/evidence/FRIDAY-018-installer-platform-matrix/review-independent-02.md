# FRIDAY-018 — revisão independente 02

> 01/12/2026 · Veredito: **`approved_with_notes`** para a rodada 02 **no recorte local da opção A de HIL-018-EXEC-001**. Este parecer não é HIL 3 nem declaração de suporte multiplataforma. A revisão 01 permanece `rejected` para o alvo anterior.

## Escopo e método

Li o pedido 02, a revisão 01, `AGENTS.md`, os pares README raiz e instalador, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, o plano ativo, HIL-018-EXEC-001, o relatório FRIDAY-018, `docs/plans/HANDOFF.md`, os dois scripts da matriz, a alteração em `engine.ts`, a regressão em `installer.test.mjs` e todos os arquivos da pasta `round-02/`. Auditei o worktree atual, inclusive os arquivos não rastreados. Os JSONs e logs são registros da execução do autor; as reproduções abaixo são checks independentes adicionais.

## Achados por severidade

### P1 — Resolvido no recorte aprovado

Os seis smokes têm nomes distintos e a mesma sequência comum: **21 checks por versão macOS** e **22 por variante Linux Docker**, com um check adicional de recusa entre hostnames. Em cada um, o script e os comandos registrados cobrem conflito de arquivo manual (código 3), arquivo gerenciado modificado em `remove` (3), arquivo extra em `update` (3), atualização efetiva do payload de `friday-triage` para **Codex e Claude Code** (`replace` para ambos), atualização repetida (`unchanged` para ambos), escopos projeto/home, symlink recusado (3), recuperação e idioma inválido (2). As asserções do script comparam bytes ou SHA-256 de manual, modificado, extra, `settings.json` e estado antes/depois das recusas; os valores preservados constam dos seis JSONs. A cópia alterada tem inventário próprio, e os dois destinos são comparados com os novos hashes de `SKILL.md`. O conflito manual também registra uma ação `create` na prévia do outro agente, mas a execução inteira foi recusada e o script confere ausência de estado gerenciado.

Os quatro JSONs TTY Docker contêm, cada um, sessões `en`/`pt-BR` de lista (código 0) e cancelamento (130), com transcript, `NO_COLOR=1`, ausência de códigos SGR e asserção de nenhuma criação de `.friday` no projeto. Repeti independentemente as quatro sessões no Docker Linux arm64/Node 24.22.3; os resultados foram 0/130/0/130. Códigos 2, 3, 5, 77 e 130 mencionados nos cenários são resultados esperados, não falhas do lote.

### P2 — Rastreabilidade substancialmente resolvida, com limites de origem

`metadata.json` associa os SHA-256 dos arquivos macOS Node 24.22.3/26.13.1 aos valores de HIL 2, os digests dos índices às quatro variantes Docker e os manifests filhos a cada arquitetura. Reexecutei `docker image inspect --platform` nas quatro variantes retidas: OS/arquitetura, `RepoDigests` e IDs locais coincidiram exatamente com `metadata.json` e com os manifests selecionados nos seis smokes e quatro TTYs. Os smokes registram `process.platform`, `process.arch`, `process.version`, `uname -m` e tipo de filesystem: Darwin arm64/APFS no host e Linux `arm64`/`aarch64` ou `x64`/`x86_64` nos containers. O bind mount Linux reporta `UNKNOWN (0x6a656a63)`; esse valor não identifica filesystem Linux nativo.

Os seis registros incluem `argv`, código, stdout/stderr saneados por comando, referências de imagem, hashes antes/depois e inventário do pacote original e da cópia alterada. Recriei em temporário o pacote mínimo (`dist/`, `package.json` com `type:module`, `commander`, `yaml`, `zod`) e recalculei o inventário: **1.612 arquivos**, **516 de payload**, **114 ocorrências de notices**, SHA-256 de catálogo `0276a2fd…f04555`, manifesto de pacote `23604755…14ac8ee` e manifesto de payload `aa97debc…9950116d4`, em acordo exato com os seis JSONs. Os hashes atuais de `dist/engine.js` (`9f62867b…8cba19`) e `dist/cli.js` (`5c3716f3…3c4bda0`) também concordam. A varredura dos comandos e transcripts não encontrou `/Users/` nem caminhos pessoais de `/private/var/folders/`; os caminhos de consumidores são `<TEMP_ROOT>` ou `/work` no bind temporário. As quatro saídas PTY macOS registram 13 `PASS` cada, e os logs de host registram typecheck, build e 27/27 testes Node.

**Nota de evidência:** os tarballs Node e o pacote temporário originais foram removidos. O arquivo `metadata.json` preserva os valores de checksum e um hash da resposta Docker Hub, mas não os bytes dessas respostas nem os tarballs; não pude recalcular a proveniência externa dos arquivos macOS nem reconstruir a execução histórica só a partir dos logs. A repetição local confirma o comportamento atual e o inventário reconstruído, enquanto os resultados históricos das outras cinco combinações continuam apoiados nos registros do autor. `host-disk.log` é fotografia posterior e não comprova isoladamente o preflight ou o pico de consumo de 1,5 GiB. Essas limitações não invalidam os checks documentados dentro do recorte aprovado.

### P3 — Nota editorial remanescente

Os README raiz e o início dos guias do instalador agora distinguem evidência Linux Docker, revisão pendente e ausência de aceite multiplataforma. Contudo, a seção de desenvolvimento em `installer/README.md` e `docs/en/installer.md` ainda diz que Node 26 é candidato sem execução. Isso era verdadeiro para FRIDAY-017, mas FRIDAY-018 registra execução em Node 26.13.1; qualificar a frase como histórica em uma próxima atualização. O último parágrafo do relatório FRIDAY-018 descreve imagens removidas na execução inicial, enquanto `round-02/README.md` registra os índices retidos para a revisão; explicitar as rodadas evitaria leitura contraditória. Nenhum dos dois pontos altera o resultado técnico desta revisão.

## R-018-01 — recusa segura entre hostnames

O engine grava `host: os.hostname()` no lock e exige igualdade de host e token antes de recuperar. Cada JSON Linux da rodada 02 registra crash com código 77 em `friday018-crash`, tentativa de `--recover --yes` em `friday018-recover` com código 5 e diagnóstico `lock/journal mismatch; manual review required`, além de SHA-256 idênticos de lock e journal antes/depois. Os mesmos registros mostram recuperação com status `recovered` e código 0 quando crash e recuperação ocorrem no mesmo container. Assim, a rodada 02 supre a ausência de transcript da revisão 01. O comportamento observado é uma proteção e uma limitação de portabilidade do journal, sem defeito de engine demonstrado; permitir recuperação entre hosts exigiria decisão de segurança própria.

## R-018-02 — `update` implícito de dois agentes

No código anterior, `state.managedSkills` fornecia o mesmo ID uma vez por agente, e o laço seguinte o aplicava novamente para cada agente. A alteração em `engine.ts:164` deduplica os IDs com `Set` antes desse laço. A regressão instala em dois agentes, altera o payload de ambos, chama `update` sem IDs e exige duas substituições; executei esse teste isolado e passou **1/1**. Os seis smokes da rodada 02 também chamam `update` implícito e registram duas ações `replace`, com hashes finais dos dois destinos iguais aos novos payloads. A correção de uma linha restaura o contrato já descrito para `update` sem seleção e permanece proporcional à autorização de corrigir as lacunas da matriz; não identifica mudança material de produto, contrato público, ambiente ou segurança que exija novo HIL 2.

## Checks independentes executados

- Auditoria por Python dos **6 smokes e 4 TTYs**: cardinalidade, nomes, códigos, hashes de preservação, referência de índices/manifests, isolamento dos comandos Docker e saneamento de caminhos. Passou. O arquivo `evidence-audit.log` do autor também diz `PASS`, mas não foi usado como substituto desta leitura.
- `docker image inspect --platform` para Node 24/26 em `linux/arm64` e `linux/amd64`: quatro IDs filhos e índices iguais aos registrados, sem pull.
- Reconstrução descartável do pacote mínimo e cálculo de `payload_inventory`: correspondência exata com o inventário original dos seis smokes. `shasum -a 256` do catálogo, engine e CLI compilados também coincidiu.
- `platform-matrix-smoke.py` em pacote e raízes temporários: **21/21** no host Darwin arm64/Node **24.14.0** disponível e **22/22** em Docker Linux arm64/Node **24.22.3**; os conflitos/recusas esperados tiveram seus códigos próprios. A execução Docker usou imagem pinada, `--network none`, raiz e pacote somente leitura, UID/GID não privilegiados e bind temporário.
- `platform-matrix-tty.py` no mesmo Docker Linux arm64/Node 24.22.3: quatro sessões EN/PT-BR de lista/cancelamento passaram com `NO_COLOR=1`.
- `node --test --test-name-pattern='update without IDs deduplicates' test/installer.test.mjs`: **1/1**.

## Limites e efeito da revisão

A reprodução independente não repetiu os dois Node macOS pinados, as quatro variantes Docker completas nem os PTY macOS; os logs da rodada 02 sustentam esses resultados como evidência do autor. Windows x64, junctions/locking/console Windows, Linux x64 nativo, filesystem de produção, descoberta e execução pelo Claude Code real, instalação em clientes reais, `npx`, CI, release e publicação continuam **`not run`** ou sem prova. Linux amd64 foi executado sob emulação Docker Desktop em host arm64. P1 e P2 da revisão 01 estão resolvidos para a matriz local aprovada, com as notas acima; P3 foi em grande parte corrigido e mantém a redação histórica indicada. FRIDAY-018 ainda requer decisão HIL 3 separada para aceitar esse recorte e não pode alegar suporte às três plataformas.
