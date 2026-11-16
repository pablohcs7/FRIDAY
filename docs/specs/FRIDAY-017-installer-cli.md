# FRIDAY-017 — proposta HIL 2 do CLI local

> **Status:** HIL-017-EXEC-001 aprovado em 12/11/2026 para a opção A e seus limites.
>
> **Data:** 11/11/2026 · **Roadmap:** etapa 4, após os perfis mínimos.

## Decisão solicitada

Autorizar a implementação **local e isolada** do CLI do instalador sob `installer/` e os checks em diretórios temporários descritos abaixo. O resultado esperado é um pacote compilado e revisado para os cinco comandos previstos no [desenho aprovado](../research/INSTALLER-SPECIFICATION.md), com HIL 3 separado depois da evidência. Esta decisão não autoriza instalar skills nos clientes reais do mantenedor, distribuir pacote, abrir CI ou declarar suporte Windows/Linux sem execução nessas plataformas.

HIL-003-05 aprovou catálogo local, cópia nativa e proteção de arquivos; HIL-003-07 exige tarefa concreta antes de implementar. Os aceites dos perfis FRIDAY-012 a 016 não cobrem instalador. A [FRIDAY-016](../validation/FRIDAY-016-acceptance.md) aceitou apenas Kotlin/Compose em AVD local. Claude permanece adiado.

## Fatos observados e autoridade

| Tema | Observado em 11/11/2026 | Limite |
| --- | --- | --- |
| Repositório | `installer/` tem só [README](../../installer/README.md); não há package/workspace na raiz; os adapters Codex/Claude têm 19 pastas de skills cada, com catálogo documental e notices. Git `main...origin/main` contém alterações locais prévias. | Conteúdo em pasta não comprova instalação ou descoberta no cliente. |
| Host | macOS arm64, Node 24.14.0, pnpm 12.4.1, npm 11.9.0. `powershell`/`pwsh` ausentes no PATH consultado. | Windows, Linux e Node 26 não foram executados. |
| Node | [Releases oficiais](https://nodejs.org/en/about/previous-releases) e [release feed](https://nodejs.org/en/blog/release) mostram as linhas 24 e 26 LTS na consulta. | O piso de suporte e os patches exigem testes da distribuição final; host atual é 24.14.0. |
| Bibliotecas | Metadata consultada com `npm view`, sem instalar: [Commander 15.1.0](https://www.npmjs.com/package/commander/v/15.1.0) MIT, Node ≥22.12; [yaml 2.9.1](https://www.npmjs.com/package/yaml/v/2.9.1) ISC; [Zod 4.6.7](https://www.npmjs.com/package/zod/v/4.6.7) MIT; [TypeScript 6.0.3](https://www.npmjs.com/package/typescript/v/6.0.3) Apache-2.0; [@types/node 24.19.2](https://www.npmjs.com/package/@types/node/v/24.19.2) MIT. | Metadata não equivale a tarball/lock, auditoria transitiva nem execução. |
| APIs | [Commander 15](https://github.com/tj/commander.js/releases) é ESM; [Node fs](https://nodejs.org/api/fs.html) distingue `lstat` de `stat` para links. O [Node test runner](https://nodejs.org/api/test.html) permite testes locais. | Atomicidade de lote e comportamento Windows não são inferidos da documentação. |

## Solução proposta

**Pacote e versões.** Criar package privado ESM em `installer/`, TypeScript estrito/NodeNext, Node `>=24.14.0 <25 || >=26 <27` como faixa **candidata** do CLI. Dependências runtime diretas exatas: `commander@15.1.0`, `yaml@2.9.1`, `zod@4.6.7`. Dev diretas: `typescript@6.0.3`, `@types/node@24.19.2`; pnpm 12.4.1 observado para gerar lock. Dependências transitivas, scripts de pacote, licenças/notices e advisories serão conferidos após resolução e antes de empacotar. `@clack/prompts` não entra nesta primeira entrega: wizard é opcional no desenho aprovado, e o CLI exigirá flags explícitas em TTY e automação. Sem bundler externo ou runtime TypeScript no destino; usar Node e APIs nativas para arquivo, hash e processo. Patches podem exigir ajuste após resolução, que será submetido a HIL se mudar dependência material.

**Catálogo.** Gerar o catálogo de distribuição a partir dos 19 IDs, bundles e adapters atuais. YAML é autoria local; build valida schema, grafo, nomes, paths, licenças/notices e SHA-256 por arquivo e produz manifesto versionado com payload. A cópia entregue a cada agente é a pasta inteira da skill, com recursos e notices; nenhum clone upstream. Rejeitar path absoluto/`..`/drive/UNC, links e tipos não regulares, nomes inválidos Windows, alias por case/Unicode, arquivos fora da raiz, contagem/tamanho fora de limites fixados antes do build. `update` usa só o catálogo empacotado; sem `--catalog`, URL, download, script pós-instalação ou `latest`. Hash atesta integridade local, não autenticidade da origem.

**Interface.** Implementar `list`, `install`, `update`, `remove`, `doctor` com `--agent`, `--scope`, `--cwd`, `--skill`, `--bundle`, `--dry-run`, `--json` e `--yes` conforme a [especificação](../research/INSTALLER-SPECIFICATION.md#interfaces-propostas). Sem argumentos essenciais, mostrar erro acionável, sem escolher escopo global nem abrir prompt. `list`/`doctor`/`--dry-run` são somente leitura. JSON: um objeto por stdout inclusive em erro, sem ANSI/prompt; códigos 0/1/2/3/4/5/130 conforme contrato aprovado. Prévia de mutação mostra seleção/closure, agentes, escopo, destinos, hashes, mudanças e conflitos; `--yes` apenas aceita essa prévia se revalidada sob lock. Uma mudança entre prévia e escrita falha sem aplicação parcial.

**Destinos e propriedade.** Projeto: `<root>/.agents/skills/` ou `<root>/.claude/skills/`; usuário: home correspondente. `--cwd` resolve o diretório exato, sem subir até Git. A API de teste injeta `home` para exercitar escopo de usuário em temporários; os testes não mudam o home real. Estado versionado em `.friday/installer/state.json` do escopo, criado só na mutação. Arquivo manual, gerenciado modificado, extra, ausente, estado inválido, link/junction em pai/destino e colisão bloqueiam ou recebem plano de reconciliação estrito conforme a especificação. Não adotar manual nem apagar pasta compartilhada; sem `--force`. Não editar `AGENTS.md`, `CLAUDE.md`, TOML/settings, hooks, credenciais ou `.gitignore`.

**Transação e recuperação.** Lock exclusivo por escopo; validar geração, paths, tipos e hashes sob lock. Preparar journal/stage/backups antes de trocar destino; registrar intenção antes de cada mutação; confirmar hashes e estado com geração incrementada, marcar commit e limpar. Falha pré-commit tenta rollback inverso somente se o conteúdo ainda corresponder ao que foi gravado; divergência preserva backup e retorna `recovery_required`. Crash/journal/lock incerto bloqueia nova mutação até diagnóstico e reconciliação explícita. Não remover lock por idade/PID isoladamente nem prometer atomicidade física multi-diretório ou recuperação infalível após queda de energia. Esses pontos têm testes de falha dedicados e são condição para HIL 3.

**Doctor.** Probes locais curtos com argumentos separados, timeout e saída limitada. Distinguir `found`, `missing`, `incompatible`, `unverified` e `not_applicable`; binário não prova autenticação/serviço. Não chamar `npx`, daemon, cloud, rede ou instalação. Descoberta nos clientes continua `unverified` até sessão real; cópia de arquivos por si só não valida cliente Claude.

## Efeitos, rede e custos propostos

Antes de HIL-017-EXEC-001: somente consulta de documentação/metadata npm; nenhum pacote/tarball baixado para o projeto, build ou CLI executado. Após aprovação: `pnpm` pode baixar tarballs **apenas do registry npm configurado** para dependências exatas/transitivas do pacote `installer/` e gravar lock, `node_modules` local, store/cache do usuário e build temporário/`dist` ignorado. Conferir `registry`, overrides e scripts antes de instalar. Usar `--ignore-scripts` e lock congelado nos reruns; se um pacote requerer script de instalação, outro host, binário nativo ou exceção de política de idade, interromper e propor decisão específica. Não instalar Node/pnpm globalmente, editar `.npmrc` de usuário ou usar `npx`.

Testes mutantes escrevem e removem somente diretórios temporários próprios; não usam o projeto FRIDAY como destino. CLI de produção, quando vier a ser usado, escreveria apenas nas pastas de skills e `.friday/installer/` do escopo exibido, sob confirmação e guardas. A tarefa não inclui instalação real em cliente. Sem conta, cloud, serviço pago, Docker/VM ou custo de API previsto; há custo local de CPU/disco e tráfego npm de volume ainda não medido. A distribuição futura terá auditoria própria de artefato/licenças e autorização separada.

## Verificação e evidências exigidas

1. Manifesto/lock e notas de licenças, scripts, hosts efetivos conhecidos e pacote compilado; fonte oficial e alterações frente ao desenho aprovado.
2. Typecheck estrito, build e `node:test` unitário para schema, grafo, paths, planejamento, estado e saída JSON; comandos e resultados preservados.
3. Integração em diretórios temporários no macOS arm64: cinco comandos, dois agentes e escopos, bundles, idempotência, manual/modificado/extra/ausente, Unicode/case, symlink, sem Git, conflito e `--dry-run` byte a byte sem escrita.
4. Fault injection em lock, journal, stage, rename, estado, rollback e cleanup; duas instâncias; interrupção cooperativa e retomada. Preservar falhas e limites; não declarar recuperação completa sem resultados correspondentes.
5. Smoke do artefato compilado sem TypeScript/pnpm dev no destino temporário; inspecionar lista de arquivos e notices. Revisão independente de código/evidências com achados corrigidos ou qualificados antes de HIL 3.
6. Matriz Windows x64 e Linux x64 fica `not run` nesta tarefa sem ambientes próprios. A fase de release exige esses testes reais, além de descoberta de cliente onde disponível. macOS não será usado como prova multiplataforma.

## Alternativas e decisão recomendada

| Opção | Consequência |
| --- | --- |
| **A — Aprovar HIL-017-EXEC-001 no recorte acima (recomendada)** | Permite implementar/testar o CLI local sem instalar skills reais; HIL 3 avaliará apenas o que foi exercitado, e matriz/release permanecem posteriores. |
| B — Reduzir à camada de catálogo e prévia | Menor escrita e risco inicial, mas adia os cinco comandos e a prova de transação/recuperação do roadmap. Exige redefinir critérios e plano antes da implementação. |
| C — Adiar | Preserva o repositório atual; o instalador permanece somente especificado. |

**Pergunta HIL 2:** você aprova a opção A, incluindo pins, tráfego npm limitado, implementação isolada e testes apenas em raízes temporárias no macOS, ou prefere B/C ou ajustes? Uma aprovação aqui não é HIL 3, commit, push, publicação nem instalação em seus clientes.

## Decisão HIL-017-EXEC-001 — 12/11/2026

Após receber a pergunta explícita acima, o mantenedor respondeu “vamos prosseguir”. Registramos isso como aprovação da **opção A**: implementação isolada, dependências/pins candidatos, tráfego npm limitado ao registry configurado e testes mutantes somente em raízes temporárias no macOS. Os limites da proposta permanecem. HIL 3, instalações reais em clientes, matriz Windows/Linux, commit, push, release e publicação requerem decisões/evidências próprias.
