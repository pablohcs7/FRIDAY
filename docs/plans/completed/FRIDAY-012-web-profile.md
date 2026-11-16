# FRIDAY-012 — Primeiro perfil técnico web

> **Status:** DONE — aprovado pelo mantenedor no HIL 3 de 10/11/2026; escopo observado e limitações registrados
>
> **Etapa:** Perfis mínimos do roadmap

## Objetivo

Preparar e depois validar o primeiro recorte técnico executável do FRIDAY: TypeScript estrito, React/Next.js, Mantine + styled-components e formulários RHF/Zod. Produzir referências condicionais e fixture mínima reproduzível, com evidência de SSR/hidratação, portals e conversão/validação real dos formulários. Não marcar perfis como tested antes dos checks e evidências correspondentes.

## Fontes de verdade

[AGENTS](../../../AGENTS.md), [README](../../../README.md), [SOURCES](../../research/SOURCES.md), [estado](../EXECUTION-STATE.md), [template](../TASK-TEMPLATE.md), [roadmap aprovado](../../research/KIT-SPECIFICATION.md#validação-prevista-e-sequência-após-hil), [perfis](../../research/TECHNICAL-PROFILES.md), [qualidade](../../../skills/core/references/quality-and-independence.md) e plano FRIDAY-008 após o fechamento atual.

## Dependências e autorização

O mantenedor aceitou a FRIDAY-008 e adiou Claude por falta de acesso em 08/11/2026, pedindo seguir o roadmap. HIL-003 e preferências técnicas continuam válidos. Este pedido autoriza a continuidade/preparação local; não se repete o aceite anterior. A execução deste novo perfil requer apresentar o pacote concreto previsto em TECHNICAL-PROFILES/KIT-SPECIFICATION: escopo, versões, dependências, comandos, efeitos e verificações. Ainda não foi apresentada essa escolha concreta nesta tarefa; não registrar HIL 2 por inferência.

## Estado identificado

Conteúdo de skills/adapters existe; perfis práticos, aplicação, package.json e lock do FRIDAY não existem. Ambiente disponível consultado: Node v24.14.0, pnpm 12.4.1, npm 11.9.0; disponibilidade não comprova compatibilidade. Nenhuma ferramenta instalada. Preservar o trabalho local da FRIDAY-008 e as publicações editoriais.

## Escopo e não escopo

Nesta preparação: definir fixture, critérios, arquivos, arquitetura mínima, metadados oficiais de versões/peers e comandos/efeitos. Depois da decisão concreta: criar recursos condicionais e fixture web isolada, executar checks reais e reunir revisão/visual pertinentes. Nest/dados, Expo e Android são tarefas posteriores distintas. Sem instalador, runtime/helper de checkpoint, cliente Claude, settings, cloud, deploy, commit/push ou release.

## Decisões permitidas autonomamente

Redação, nomes e dados fictícios, inspeções somente leitura, links, inventário e detalhes locais de documentação. Arquitetura/perfis já aprovados não são reabertos. Dependências, comandos e efeitos de execução serão apresentados em conjunto antes da instalação no projeto.

## ADRs e impactos

Proposta: fixture de validação separada do núcleo instrucional, sem transformar o kit em uma aplicação. Pacote private, sem dados de usuário, dados fictícios, servidor somente em loopback e sem persistência externa. Nenhuma execução iniciada nesta preparação.

## Plano de implementação

| Unidade | Dependência | Entrega |
| --- | --- | --- |
| 012-01 | Continuidade atual | Produto, solução e tasks concretas; versões/peers/fontes; pacote HIL 2 revisável. |
| 012-02 | HIL 2 concreto | Recursos de perfil e reconciliação de core/adapters/proveniência. |
| 012-03 | 012-02 | Fixture e lock local com dependências exatas autorizadas, sem setup global. |
| 012-04 | 012-03 | Tipos/build/testes de formulário, SSR/hidratação/portals e evidência visual atual. |
| 012-05 | Evidências/revisão | Relatório e encaminhamento para aceite humano; independentemente do cliente adiado. |

## Arquivos e módulos esperados

Este plano, pacote de proposta em docs/specs/FRIDAY-012-web-profile.md, metadados em docs/validation/FRIDAY-012-package-candidates.json e registros de estado/handoff. O [pacote concreto](../../specs/FRIDAY-012-web-profile.md) discrimina os recursos, fixture, unidades P-01 a P-04, 14 dependências diretas e comandos/efeitos antes do HIL 2.

## Estratégia de validação

Preparação documental: links, JSON, whitespace, diff e preservação por hash dos arquivos fora do escopo. Metadados oficiais são candidatos, não resolução nem prova de integração. Execução posterior: testes observáveis e tipos/build reais; UI exige browser/console/screenshot e conferência humana quando pertinente. Ausência de ambiente/check não recebe pass.

## Riscos conhecidos

Integração CSS-in-JS/SSR é sensível à combinação de versões. Downloads, scripts de instalação e navegador podem ter pré-requisitos. Revisão independente exige contexto autorizado; não usar orçamento da FRIDAY-008 nem simular independência por persona. Design será provisório.

## Critérios de aceite

- [x] Pacote concreto de escopo/solução/tasks/dependências/comandos preparado e revisado.
- [x] Execução autorizada para esse pacote.
- [x] Recursos autocontidos e paridade/proveniência conferidos.
- [x] Fixture, lock e checks práticos com evidência real, incluindo UI.
- [x] Revisão técnica independente pertinente registrada; limitações dos perfis não executados preservadas.
- [x] Conferência visual humana e HIL 3 registrados em [aceite](../../validation/FRIDAY-012-acceptance.md).
- [x] Plano arquivado após conclusão efetiva.

## Resultado da execução

012-01 preparada: [produto, solução e execução](../../specs/FRIDAY-012-web-profile.md), W-01 a W-08, quatro unidades com dependências, arquivos explícitos, 14 versões propostas/peers/licenças, comandos e efeitos locais. Metadata oficial consultada somente leitura; Node/pnpm/npm e help observados. Nenhum pacote instalado, código executável escrito, aplicação/browser iniciado ou contexto de modelo adicional aberto.

Proposta de revisão: até dois contextos Codex/quatro turnos novos, seriais pelo Orca, após autorização deste pacote; nenhum orçamento FRIDAY-008 reaproveitado. Preparação revisada pelo autor, sem revisão independente. Execução aguarda HIL 2 concreto, com fonte da exigência e efeitos apresentados ao mantenedor.

Checks da preparação: 164 links/âncoras locais conferidos nos onze arquivos afetados/destinos novos desta transição, JSON parseado, whitespace/finais de linha e diffs revisados. Cinco documentos existentes alterados, plano FRIDAY-008 movido e cinco outros destinos novos. Os 505 arquivos protegidos da baseline preservaram hashes; nenhum conteúdo de skills/evidência histórica foi alterado nesta preparação. Build/typecheck/testes de aplicação não se aplicam aos documentos agora entregues e não foram declarados como execução do perfil.

## HIL-012-EXEC-001 — execução autorizada

O mantenedor respondeu literalmente “pode executar se necessario use o navegador pelo orca” à proposta concreta apresentada. Autoriza o pacote FRIDAY-012, dependências locais/Chromium isolado se necessário, servidor loopback e revisão serial no Orca até dois contextos Codex/quatro turnos novos. Esta sessão implementa e testa; não repetir HIL para escopo inalterado. Sem commit/push, settings, instalação global, outros perfis ou runtime/instalador. Contadores novos começam em zero e serão registrados antes de cada despacho.

### Ajuste de compatibilidade observado

A instalação/reinstalação pelo lock passou. tsc com TypeScript 5.9.3 encontrou ReadonlySetLike/PromiseWithResolvers e URLPatternInput/URLPatternOptions ausentes. Lib esnext corrige as APIs ES padrão; atualização experimental dos tipos Node 24.19.2 não corrigiu os nomes DOM e foi revertida para o pin aprovado 24.10.0. Inspeção somente leitura dos tarballs oficiais confirmou esses nomes no lib.dom.d.ts do TypeScript 6.0.3 e sua ausência em 5.9.3. A fixture usa agora 6.0.3 como ajuste local de compatibilidade, mantendo strict e checagem de declarações de dependências, sem shim/cast ou skipLibCheck. Não muda o produto/perfis/efeitos aprovados; exige repetir tipos/build/testes da combinação efetiva, sem declarar o pin proposto original como testado. Metadata e falhas ficam preservadas no runtime/evidência de execução.

### Reprodutibilidade e visual observados

Cópia limpa com instalação frozen passou, mas typecheck antes do build falhou em imports gerados do next-env.d.ts. A receita oficial e o help local confirmam next typegen. O script typecheck agora gera tipos antes do tsc, e next-env.d.ts fica ignorado como artefato gerado. Strict/skipLibCheck false preservados. A inspeção Orca identificou nome acessível ausente no botão de fechar, corrigido e coberto; a tabela mobile recebeu região rolável nativa focável, indicação de rolagem e teste por teclado/wheel para acessar a última coluna. Evidência atual será obtida da cópia limpa final. Um clique sintético Orca mobile não concluiu submit nessa amostra; Enter confirmou, enquanto cliques Playwright passaram. Essa limitação da observação é mantida sem inferir causa ou sucesso do clique.

### Checks locais concluídos / revisão preparada

A cópia limpa final manteve as 22 fontes/lock da fixture e passou frozen install, next typegen + tsc, build e 16/16 testes, zero skipped/flaky/retries. Dados/schema/API/browser e estados foram conferidos, com screenshots inspecionadas nos dois viewports. Orca também foi usado para modal/campos/submit por Enter, com a limitação do clique anterior documentada. Servidores/aba/terminais próprios encerrados e 3012 livre em observação real.

Estática: 38 contratos normalizados, 314 recursos, 742 links internos, 38 frontmatters por Ruby/Psych e quarenta cópias de perfil. quick_validate indisponível por PyYAML ausente, sem instalação. O AGENTS recebeu correção factual de dois parágrafos obsoletos (conteúdo de skills e fixture agora existem), sem alterar gates/permissões. Catálogo, README e pesquisa receberam estado factual, preservando fontes/avisos. [Relatório e evidências](../../validation/FRIDAY-012-web-profile.md). Revisão independente/visual humano/aceite continuam pendentes; modelo de revisão ainda não iniciado neste checkpoint.

### R-01 — parecer independente

R-01 recebeu o pacote operacional congelado, sem conversa ou relatório autoral como enquadramento, e concluiu com `approved_with_notes`. Não há achado bloqueante nem correção técnica obrigatória. Hashes, paridade/proveniência e W-01–W-08 foram conferidos; frozen install, typecheck, build, 16 testes e dois probes adicionais passaram. A nota R01-N01 é opcional e restrita a duas screenshots feitas durante animações; probes estáveis foram produzidos para modal e sucesso em ambos os viewports, sem mudança no alvo. Parecer e evidência estão no [dossiê independente](../../validation/evidence/FRIDAY-012-web-profile/review-R-01.md) e [JSON](../../validation/evidence/FRIDAY-012-web-profile/review-R-01-evidence.json). Contadores separados: 1/2 contextos e 1/4 turnos; worker succeeded/exited/released.

A etapa técnica, a conferência visual humana e o HIL 3 foram concluídos. O mantenedor respondeu “aprovado” em 10/11/2026 após receber relatório e capturas; o aceite restrito e os limites estão no [registro FRIDAY-012](../../validation/FRIDAY-012-acceptance.md). Plano movido para `completed/`. Claude segue adiado; sem commit/push/publicação, installer, runtime ou validação de outros perfis.
