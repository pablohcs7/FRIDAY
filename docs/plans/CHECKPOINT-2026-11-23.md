# Handoff — FRIDAY

> **Checkpoint:** 23/11/2026
>
> **Situação:** FRIDAY-020 continua ativa. HIL-020-LANG-001 foi aprovado; os seis achados do parecer independente 01 receberam correções locais. Typecheck, build, 26 testes e 13 cenários PTY com e sem `NO_COLOR` passaram no macOS. A nova revisão independente do alvo atual e o HIL 3 permanecem pendentes. FRIDAY-018 conserva sua matriz de plataformas separada.

## 1. Retomada

Abra a próxima sessão na raiz do repositório **FRIDAY**. Ele é independente do repositório vizinho MakerBuddy.

Leia nesta ordem:

1. [AGENTS](../../AGENTS.md).
2. [EXECUTION-STATE](EXECUTION-STATE.md).
3. Este handoff.
4. [README](../../README.md).
5. [SOURCES](../research/SOURCES.md), fonte das definições e referências.
6. [Finalidade das skills](../../skills/README.md) e [finalidade do instalador](../../installer/README.md).
7. [TASK-TEMPLATE](TASK-TEMPLATE.md).
8. [Plano concluído FRIDAY-003](completed/FRIDAY-003-kit-specification.md).
9. [Especificação aprovada](../research/KIT-SPECIFICATION.md), com decisões HIL-003-01 a 07.
10. [Plano concluído FRIDAY-004](completed/FRIDAY-004-contracts-and-adapters.md), com escopo, arquivos, dependências e critérios da primeira implementação.
11. [Proveniência](../research/CONTENT-PROVENANCE.md) e [validação FRIDAY-004](../validation/FRIDAY-004-content-checks.md).
12. [Plano concluído FRIDAY-005](completed/FRIDAY-005-github-publication.md), autorização de publicação e licença.
13. [Aceite FRIDAY-008](../validation/FRIDAY-008-acceptance.md), [plano concluído](completed/FRIDAY-008-client-validation.md) e [adiamentos](DEFERRED.md).
14. [Aceite FRIDAY-012](../validation/FRIDAY-012-acceptance.md), [plano concluído](completed/FRIDAY-012-web-profile.md) e [proposta concreta](../specs/FRIDAY-012-web-profile.md).
15. [Plano concluído FRIDAY-013](completed/FRIDAY-013-nest-postgres-profile.md), [aceite](../validation/FRIDAY-013-acceptance.md) e [proposta concreta](../specs/FRIDAY-013-nest-postgres-profile.md).
16. [Aceite FRIDAY-014](../validation/FRIDAY-014-acceptance.md), [plano concluído](completed/FRIDAY-014-mongodb-mongoose-profile.md), [relatório](../validation/FRIDAY-014-nest-mongodb-profile.md) e [parecer independente](../validation/evidence/FRIDAY-014-mongodb-profile/review-R-014-01.md).
17. [Aceite FRIDAY-015](../validation/FRIDAY-015-acceptance.md), [plano concluído](completed/FRIDAY-015-expo-mobile-profile.md), [relatório](../validation/FRIDAY-015-expo-mobile-profile.md) e [proposta HIL 2](../specs/FRIDAY-015-expo-mobile-profile.md). Android 17 arm64 local aceito no recorte; iOS não testado.
18. [Plano concluído FRIDAY-016](completed/FRIDAY-016-android-native-profile.md), [proposta HIL 2 aprovada](../specs/FRIDAY-016-android-native-profile.md), [relatório](../validation/FRIDAY-016-android-native-profile.md), [revisão](../validation/evidence/FRIDAY-016-android-native-profile/review-R-016-01.md) e [aceite HIL 3](../validation/FRIDAY-016-acceptance.md).
19. [Plano concluído FRIDAY-017](completed/FRIDAY-017-installer-cli.md), [aceite HIL 3](../validation/FRIDAY-017-acceptance.md), [relatório](../validation/FRIDAY-017-installer-cli.md), [revisão final R-017-03](../validation/evidence/FRIDAY-017-installer-cli/review-independent-03.md) e [especificação aprovada do instalador](../research/INSTALLER-SPECIFICATION.md).
20. [Plano ativo FRIDAY-020](completed/FRIDAY-020-language-migration.md), [contrato aprovado](../specs/FRIDAY-020-language-contract.md), [relatório local](../validation/FRIDAY-020-language-migration.md), [parecer independente 01](../validation/evidence/FRIDAY-020-language-migration/review-independent-01.md) e [prompt de nova revisão](prompts/FRIDAY-020-independent-rereview-agnostic.md).
21. [Checkpoint detalhado anterior](CHECKPOINT-2026-11-10.md) e [prompt histórico FRIDAY-015](prompts/FRIDAY-015-continuation-prompt.md).
22. Consultar estudo, dependências e perfis pelos links da especificação, conforme o item em revisão.

Confira Git e arquivos atuais antes de agir. A conversa anterior e caches de ferramentas não são necessários para retomar. Em caso de divergência, reconcilie a evidência atual e as decisões registradas; não sobrescreva mudanças desconhecidas.

## 2. O que existe

- Repositório Git na branch `main`, origin SSH para `pablohcs7/FRIDAY`, público e com MIT. Primeiro commit `14c98e54e0e7cfd19188c9e56588d278adfa9ed2` enviado e conferido; registros de fechamento em commit documental posterior.
- README aprovado, com homenagem à F.R.I.D.A.Y., sigla e curiosidade sobre Robinson Crusoé.
- AGENTS, gitignore, finalidade de `skills/` e `installer/`, fontes, decisões, template e acompanhamento de tarefas.
- Estudo e especificação FRIDAY-003 em `docs/research/`: comparação das 16 skills SDD, matriz, inventário, contratos aprovados de 19 skills, perfis e instalador; manifests de pesquisa com 135 arquivos recuperados, 12 upstreams opcionais e metadados de 51 pacotes npm. Essas contagens medem a pesquisa, não integrações testadas.
- Conteúdo FRIDAY-004: 19 contratos, três referências, 14 templates, catálogo/bundles, 38 entradas autocontidas, proveniência por arquivo e avisos MIT completos. Verificação estática não comprova execução das instruções.
- Fundação concluída em [FRIDAY-001](completed/FRIDAY-001-repository-foundation.md) e handoff registrado em [FRIDAY-002](completed/FRIDAY-002-session-handoff.md).

As revisões editoriais posteriores estão em [FRIDAY-009](completed/FRIDAY-009-readme-scenarios.md) e [FRIDAY-010](completed/FRIDAY-010-readme-workflow-language.md), com README visual, exemplos e nota HIL. Preservar essas alterações locais paralelas; não são saídas da validação FRIDAY-008.

Os arquivos foram versionados e enviados ao GitHub. Inspecione o estado atual antes de trabalhar; mudanças locais posteriores não são resíduos a apagar ou motivo para reiniciar a fundação.

Existem 38 arquivos `SKILL.md` nas árvores de autoria locais. Não há `package.json`, dependências instaladas do FRIDAY, gerador mantido, schema/helper executável de checkpoint, CLI, CI ou release. O piloto Codex executou amostras documentais em cópias por projeto descartáveis; a matriz distingue cobertura, falhas e casos pendentes. Claude ainda não foi avaliado. Os nomes de comandos no documento do instalador descrevem interfaces previstas.

## 3. Decisões que permanecem válidas

- Kit de **skills separadas**, com núcleo independente, para Codex e Claude Code.
- Cobrir descoberta, planejamento e criação de produtos, SDD, execução, revisão, correções, aceite e retomada; incluir adoção de projetos existentes.
- Extrair do vibe-coding-toolkit a dinâmica de produto/bootstrap e da Colibri o fluxo SDD padronizado, com seu conceito de HIL.
- Preservar documentação concluída e evidências no repositório consumidor. **Jira não é requisito.**
- Respeitar arquitetura e UI existentes. Na falta da definição visual definitiva, usar componentes necessários ao escopo com uma aparência provisória bonita e consistente, sem exigir construir tudo a partir de primitives sem estilos.
- Para web sem base de componentes: **Mantine + styled-components**. Formulários: **React Hook Form + Zod + `@hookform/resolvers`**, sem adicionar `@mantine/form` por padrão. Tailwind e shadcn/ui não são preferências padrão.
- Base de tecnologias: TypeScript, React, Next.js, Expo/React Native, NestJS, PostgreSQL/TypeORM, MongoDB/Mongoose, Kotlin para Android nativo, AWS, Docker, Git, pnpm, RabbitMQ e Redis. Aplicar perfis conforme a necessidade, sem instalar tudo em todo produto.
- Instalador próprio em Node.js/TypeScript para Windows, macOS e Linux: gerenciar skills e diagnosticar pré-requisitos. Não preparar automaticamente a máquina nem instalar as bibliotecas de aplicações.
- README informal, direto e com energia de oficina. Documentação narrativa em português; AGENTS e EXECUTION-STATE em inglês; código, identificadores e filenames em inglês.

As bibliotecas auxiliares e integrações listadas em SOURCES são propostas a verificar, salvo as escolhas já confirmadas. Não reabrir decisões encerradas sem evidência ou necessidade material.

## 4. Fontes congeladas do estudo preliminar

| Base                                                                                                                        | Revisão                                    |
| --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [vibe-coding-toolkit](https://github.com/soumatheusgomes/vibe-coding-toolkit/tree/21b71b68679c11184f49c23168852014bf6dde8b) | `21b71b68679c11184f49c23168852014bf6dde8b` |
| [agents-instructions](https://github.com/ColibriAgile/agents-instructions/tree/9c8ca3b1baca119aa2c2f6ded46454530d3e587a)    | `9c8ca3b1baca119aa2c2f6ded46454530d3e587a` |

A pesquisa preliminar foi aprofundada na FRIDAY-003. Na FRIDAY-004, 71 arquivos congelados foram recuperados com Git blob SHAs conferidos; houve adaptação de conteúdo com origem por arquivo e cópia integral dos avisos MIT. Não há código executável upstream copiado. Consulte novamente somente fontes necessárias à alteração. As licenças MIT das duas revisões foram conferidas; dependências externas têm suas próprias distribuições e licenças a auditar. O conteúdo próprio está sob MIT, escolhido explicitamente pelo mantenedor na FRIDAY-005; avisos upstream preservados.

Pode consultar revisões mais recentes para documentação e compatibilidade. Registre diferenças em relação à base congelada; não troque silenciosamente o alvo da comparação.

## 5. Histórico da fundação e da validação FRIDAY-008

O mantenedor respondeu **“aprovado”** à pergunta de aceite das decisões **HIL-003-01 a 07** em 07/11/2026. O [plano FRIDAY-003](completed/FRIDAY-003-kit-specification.md) foi concluído e arquivado. O [registro de aceite](../research/KIT-SPECIFICATION.md) preserva o escopo e a origem da aprovação. Não repetir esse HIL para conteúdo e escopo inalterados.

O desenho aprovado cobre 19 skills com adapters separados, estado durável e runtime local separado, níveis/HIL sem modo auto na v1, perfis condicionais, instalador de cópia nativa sem `skills`/symlink/`--force`, integrações opcionais e sequência de implementação. Bibliotecas auxiliares continuam candidatas até seleção por necessidade; versões observadas não são pins aprovados e compatibilidade ainda não foi executada.

Os detalhes e evidências estão no [estudo e matriz](../research/UPSTREAM-STUDY.md), [inventário](../research/DEPENDENCIES.md), [perfis](../research/TECHNICAL-PROFILES.md), [instalador](../research/INSTALLER-SPECIFICATION.md), [manifesto de fontes](../research/source-manifest.json) e [snapshot npm](../research/dependency-snapshot.json). Não dependem do cache temporário usado na pesquisa.

O pedido de retomada preparou o [plano FRIDAY-004](completed/FRIDAY-004-contracts-and-adapters.md). Em seguida, o mantenedor respondeu literalmente “sim” à pergunta “Autoriza executar a FRIDAY-004 nesse escopo local?”. A autorização foi registrada e aplicada sem ampliar o escopo.

As unidades 004-01 a 004-05 produziram o conteúdo e o pacote de aceite. Após a apresentação, o mantenedor pediu “crie um repositorio publico e faça commit no meu github”. Esse pedido aceita o conteúdo para o marco de versionamento/publicação e autoriza repositório, commit, remote e push na [FRIDAY-005](completed/FRIDAY-005-github-publication.md). A FRIDAY-004 foi arquivada como DONE; não repetir seu aceite nem a autorização da publicação.

O mantenedor escolheu “MIT, preservando os avisos das duas bases”. LICENSE e aviso próprio nas saídas foram adicionados; atribuições upstream preservadas. O repositório https://github.com/pablohcs7/FRIDAY foi publicado; autenticação SSH confirmada como pablohcs7. Primeiro commit `14c98e54e0e7cfd19188c9e56588d278adfa9ed2` enviado: SHA e 452 caminhos/blobs remotos conferidos contra o Git local. A API pública confirmou visibilidade pública e MIT. O pedido posterior de continuidade levou à preparação da FRIDAY-008, descrita abaixo. Não repetir criação ou autorização de publicação.

No checkpoint anterior ao aceite, o plano FRIDAY-008 permanecia IN_PROGRESS, com o lote Codex encerrado. O mantenedor autorizou o piloto documental com “certo pode prosseguir entai”. Descoberta nativa enumerou 19 skills; amostras/ramo documental tiveram HIL 0/1/2/3 reais, execução serial, revisão rejeitada, correção autorizada, nova revisão aprovada e aceite restrito à fixture. Exclusão de pedido simples, fonte/capacidade ausentes, manuais, ausência de HEAD e invalidação após mudar fonte foram exercitados. Consulte o [relatório e evidências](../validation/FRIDAY-008-client-validation.md).

CV-11 mantém fail parcial: a pausa inicial não preservou cópia válida independente. A retomada pelas fontes e a posterior recuperação com backup passaram; nenhuma delas sana a omissão anterior. O contrato já exige preservação e não foi alterado para mascarar o resultado. A corrupção foi controlada pelo operador, sem evidência de um bug de corrupção espontânea ou runtime implementado.

Contagem final conservadora: 12 contextos/aberturas e 19 turnos, seriais. Não iniciar nova avaliação neste lote; não há pergunta/worker de fixture pendente. Registros sanitizados duráveis permitem retomar sem o cache privado. Logs/handles/paths pessoais permanecem fora do Git; o marcador temporário friday008-runtime-location só auxilia auditoria local se ainda existir.

Naquele checkpoint, os próximos itens eram obter ambiente Claude autorizado e concluir aceite global; PILOT-F-01 já havia sido tratado no recorte do lote CP separado. A seção 9 registra a decisão posterior do mantenedor. Não instalar cliente/ferramentas, mudar settings, implementar instalador ou inferir publicação. O plano não foi arquivado e não houve commit/push deste marco; publicação será tratada no fechamento. Nenhum sucesso no Codex substitui o outro cliente.

## 6. Validação disponível e limitações

As verificações atuais de conteúdo constam da [validação FRIDAY-004](../validation/FRIDAY-004-content-checks.md): metadata YAML, inventário, paridade, recursos autocontidos, dependências e higiene documental. O parser Ruby/Psych disponível substituiu o quick_validate.py, que falhou por falta de PyYAML; nenhuma dependência foi instalada. Prettier não foi localizado e não foi executado. Esse marco estático não teve testes comportamentais dos clientes ou dos três sistemas; a evidência Codex posterior está no relatório FRIDAY-008. Os registros a seguir preservam a evidência histórica da fundação.

A fundação passou por Prettier, revisão de nove arquivos, verificação de 13 links relativos, whitespace, nova linha final e ausência de caminhos pessoais no conteúdo público. O MakerBuddy foi preservado. O registro completo está na FRIDAY-001.

O FRIDAY ainda não possui ferramentas locais de qualidade. A sessão anterior reutilizou um executável Prettier já disponível no ambiente, sem instalar dependências; sua disponibilidade não é um requisito reproduzível do projeto. Reutilize uma ferramenta disponível ou registre a limitação em outro ambiente. Para arquivos novos não rastreados, `git diff --check` sozinho não verifica seu conteúdo: a fundação usou `git diff --no-index --check /dev/null <arquivo>` para cada arquivo.

Lint de aplicação, typecheck, testes funcionais e build não se aplicaram à fundação documental. Nenhuma integração com Mantine, serviços, agentes ou plataformas foi executada para demonstrar compatibilidade.

A atribuição da sigla ao quadrinho de Avengers Campus tem evidência secundária documentada; não foi feita inspeção direta dos quadros. O ano 1719 corresponde ao livro, não às expressões posteriores. Preservar essas distinções no README.

## 7. Limites da retomada

O desenho, o conteúdo apresentado e sua publicação atual estão autorizados no alcance registrado. A FRIDAY-005 inclui criar repositório público, commit, remote e push, sem release ou promessa de suporte prático. O piloto FRIDAY-008 autoriza somente cópias temporárias por projeto e contextos independentes delimitados; instalação de ferramentas, skills em escopo de usuário, configurações de agentes, serviços pagos e AWS continuam fora do escopo. Não modificar o MakerBuddy.

## 8. Reteste separado de checkpoint — lote CP

O prompt de 08/11/2026 autorizou diagnóstico, ajustes locais e novo lote de até 3 contextos Codex/6 turnos, seriais pelo Orca. Foram usados **3 contextos/3 turnos**: CP-W salvou, CP-R recuperou em contexto novo e CP-V revisou independentemente. Ambos os lotes estão encerrados; não reabrir dispatch antigo ou iniciar contexto adicional por inferência. [Relatório CP](../validation/FRIDAY-008-checkpoint-retest.md), [evidências](../validation/evidence/FRIDAY-008-checkpoint-retest/README.md) e plano agora concluído permitem consultar o histórico sem cache privado.

Diagnóstico: obrigação existente omitida, sem runtime/helper a corrigir ou causalidade exclusiva da redação demonstrada. Foi detalhada somente a referência compartilhada de persistência e reconciliadas 38 cópias/38 proveniências locais; contratos, SKILL.md e notices intactos. CP-W criou cópia independente válida da geração 12, conferiu antes de substituir, validou temporário e releu resultado/cópia na geração 14. Após confirmação exited/released, operador truncou só o índice. CP-R preservou os 67 bytes inválidos e o backup e reconciliou HIL-3-001 posterior para geração 15 completed/completed, sem inventar resposta; contadores 1/0, base null e manuais intactos. CP-V approved no recorte, sem novos achados.

PILOT-F-01 tratado na unidade 008-06 no recorte observado. **CV-11 histórico permanece fail parcial**, com registros/manifesto intactos e contagem 19 turnos/12 contextos. A cópia nova não prova preservação anterior à primeira corrupção; nenhum resultado garante durabilidade geral ou execução Claude. A revisão independente recebeu pacote operacional sem handoffs autorais como enquadramento; excluiu o arquivo global de proveniência inteiro e recibos integrais do runtime, limites explicitados no parecer. Consolidação documental e arquivo global revisados pelo coordenador.

No fechamento do lote CP, antes da decisão posterior, FRIDAY-008 permanecia ativa/IN_PROGRESS com Claude e aceite pendentes. A seção 9 substitui esse estado de continuidade. Sem instalação de ferramentas/cliente, settings, runtime/helper, aplicação, instalador, commit, push ou publicação. README, assets e planos editoriais FRIDAY-009/010 preservados.

Fechamento CP: três Tasks/processos succeeded/exited/released, sem pergunta pendente. Manifesto/checks no relatório separado. FRIDAY-011 publicou conteúdo editorial por sessão paralela e arquivou seu próprio plano; registros preservados. Esta tarefa não fez commit/push.

## 9. Aceite FRIDAY-008 e checkpoint de preparação da FRIDAY-012 — 08/11/2026

O mantenedor pediu literalmente “vamos pular a validaçao no claude por hora pois estou sem acesso a ele e marcar o aceite como aprovado e seguir o roadmap de desenvolvimento”. [HIL-008-ACCEPT-001](../validation/FRIDAY-008-acceptance.md) aceita o recorte Codex apresentado, conclui 008-08 e arquiva FRIDAY-008. [DEFER-008-CLAUDE-001](DEFERRED.md) mantém Claude adiado/não executado por falta de acesso; não bloqueia a continuidade e não recebe pass inventado. Não repetir esse aceite ou exigir Claude para avançar. CV-11 histórico e todos os registros dos lotes mantêm seus bytes/resultados.

Naquele checkpoint, a próxima tarefa preparada era o [primeiro perfil web FRIDAY-012](completed/FRIDAY-012-web-profile.md), passo 3 do roadmap. [Produto/solução/tasks](../specs/FRIDAY-012-web-profile.md) especificavam fixture mínima de inventário fictício para SSR/hidratação/portal e formulários, 14 dependências diretas propostas, comandos/efeitos locais e revisão independente. Metadata oficial e ferramentas existentes tinham sido consultadas somente leitura; ainda não havia código, pacote/browser instalado, aplicação iniciada ou novo contexto de modelo.

Naquele checkpoint, HIL 2 e execução ainda estavam pendentes. A decisão posterior está registrada nas seções 10 e 11; o pacote agora está executado e aceito no escopo documentado. Nest/dados, Expo e Android permanecem tarefas posteriores próprias. Sem installer/runtime, cliente/settings, infraestrutura externa, commit/push ou release.

## 10. FRIDAY-012 — checkpoint anterior ao aceite humano (08/11/2026)

HIL-012-EXEC-001: “pode executar se necessario use o navegador pelo orca”. Não repetir aprovação para o pacote inalterado. Conteúdo/perfis/cópias e fixture local implementados, 14 diretos/lock, TypeScript efetivo 6.0.3 após falha comprovada do pin 5.9.3 e typegen antes de tsc em cópia limpa. Strict e checagem de libs preservados. Cópia limpa passou instalação frozen, tipos, build e 16 testes. R-01 independente emitiu `approved_with_notes`, sem achados bloqueantes; hashes, paridade/proveniência, frozen install, typecheck, build, 16 testes e dois probes visuais estabilizados passaram. A nota opcional trata de screenshots durante transições; quatro capturas estabilizadas acompanham o [dossiê](../validation/evidence/FRIDAY-012-web-profile/review-R-01.md). Consumo separado: 1/2 contextos e 1/4 turnos. [Relatório](../validation/FRIDAY-012-web-profile.md).

Naquele checkpoint, a conferência visual humana e HIL 3 ainda estavam pendentes. O registro posterior abaixo conclui essa etapa, sem alterar evidências técnicas.

## 11. Aceite FRIDAY-012 — 10/11/2026

O mantenedor respondeu “aprovado” após receber o relatório e as capturas visuais. [HIL 3](../validation/FRIDAY-012-acceptance.md) aceita o primeiro perfil web somente na combinação/casos/ambiente registrados. A nota opcional R01-N01 permanece visível; os probes estáveis foram conferidos pelo revisor. O plano foi movido para `completed/`.

Claude permanece adiado. Nenhum outro perfil, sistema operacional, cliente, aplicação de produção, instalador, runtime/helper, release ou publicação foi validado/autorizado por este aceite. CV-11 histórico continua `fail_partial`. Não houve commit/push nesta etapa.

Próxima ação: preparar a tarefa seguinte do roadmap com fontes, escopo concreto e gates aplicáveis. Não inferir validação dos outros perfis nem reutilizar o aceite FRIDAY-012 para mudança material.

## 12. FRIDAY-013 — NestJS + PostgreSQL — 10/11/2026

O mantenedor aprovou HIL 2 com “aprovado” para o pacote [FRIDAY-013](../specs/FRIDAY-013-nest-postgres-profile.md). Implementados catálogo/perfis autocontidos, roteamento nos cinco contratos, dez cópias de cada recurso e proveniência individual, mais fixture isolada. Combinação direta: Nest 12.4.2, TypeORM 1.1.2, `pg` 8.23.1, TypeScript 6.0.3 em Node 24.14/pnpm 12.4.1, macOS arm64. Uma tentativa TypeScript CommonJS falhou frente ao ESM do Nest 12; NodeNext/package type module corrigiu sem relaxar strict. O parecer independente R-013-01 rejeitou o alvo por metadata ESM perdida no teste `tsx`, coerção excessiva de quantidade, path do `start`, logs ignorados e idioma do README. O parecer original e seu outcome operacional `failed` foram preservados.

Docker CLI 29.2.0 observado. O HIL 2 original excluía iniciar/reativar Docker, mas a mensagem posterior do mantenedor informou que o daemon estava em execução e autorizou prosseguir na fixture. O container descartável PostgreSQL 18.6 foi iniciado e depois removido. Após as correções, cópia limpa passou instalação frozen, typecheck, build e oito testes offline. `DATABASE_URL` agora é allowlisted ao loopback/porta/base desta fixture, o entrypoint foi conferido e logs `.txt`/hashes ficam visíveis ao Git; os `.log` antigos são apenas artefatos ignorados. PostgreSQL real, migrations run/revert e HTTP integrado passaram; não foi usado mock/SQLite. A imagem permaneceu no cache, sem container/rede/porta. Revisão Orca encerrada no recorte fonte: 2/2 contextos e 3/4 turnos (R-013-01, R-013-02 e follow-up R-013-03 serial no segundo contexto). R-013-03 aprovou F-06; o despacho `failed` conservadoramente por TypeError auxiliar do wrapper, apesar de checks shell exit 0. Sem HIL 3 ou status `tested` do banco até evidência real. Sem commit/push/release e sem alteração das mudanças locais anteriores.

## 13. FRIDAY-013 — correções após R-013-01

Parecer original [R-013-01](../validation/evidence/FRIDAY-013-nest-postgres-profile/review-R-013-01.md) preservado como `rejected`; o worker informou outcome operacional `failed` por um comando preliminar `printenv` exit 1. Não editar o parecer. F-01 a F-05 receberam correções no alvo: integração importa JS compilado e metadata Nest é testada offline; conversão numérica rejeita vazio/booleano/null; URL do banco é restrita; start corresponde ao output `dist/src/main.js`; narrativa do README da fixture está em português. Logs sanitizados têm cópias `.txt` e manifestos atualizados, fora do padrão ignorado `*.log`.

Cópia limpa v3: instalação frozen de 155 pacotes, `typecheck`, build, oito testes (incluindo reflection metadata e allowlist) passaram; um teste de PostgreSQL pulou por falta de `DATABASE_URL`. Teste de entrypoint/JS check também passou. O original do report R-013-01 também confirmou paridade/proveniência/notices; os arquivos corrigidos aguardam R-013-02. O segundo dispatch é serial, leitura apenas, dentro do saldo 1 contexto/3 turnos do orçamento da FRIDAY-013. Banco e migrations continuam pendentes porque o HIL excluiu reativar Docker; pedir autorização separada depois da revisão, caso o mantenedor queira completar essa prova.

## 14. FRIDAY-013 — follow-up F-06 — 10/11/2026

Este registro descreve o estado daquele checkpoint, antes da mensagem posterior autorizando o uso do daemon que já estava rodando.

R-013-02 confirmou os achados F-01 a F-05 tratados e identificou F-06: `pg-connection-string` pode dar precedência a parâmetros de query sobre host/porta/user/password da URL, inclusive opção de `search_path`. Foi um probe local do parser, sem conexão de rede ou efeito remoto. Os pareceres R-013-01/02 permanecem imutáveis como `rejected`; os dois despachos tiveram `outcome failed` por comandos auxiliares do revisor com exit 1, embora os checks principais tenham passado.

O alvo agora rejeita toda query string e fragmento, mesmo vazios. Casos unitários cobrem override de host/porta/usuário/senha, `options=-csearch_path`, `?` vazio e fragmento. Cópia limpa v5 passou instalação frozen, typecheck, build, oito testes offline e entrypoint. R-013-03 revisou estaticamente a correção e aprovou o alvo fonte e evidência v5; não reexecutou os testes. O relatório registra falha auxiliar TypeError do wrapper, sem esconder o `outcome failed`. Contadores desta revisão: 2/2 contextos, 3/4 turnos, separados do lote FRIDAY-008. Docker segue pausado e fora do escopo; nenhuma conexão, migration ou container foi iniciado.


## 15. FRIDAY-013 — integração PostgreSQL real — 10/11/2026

Após o HIL 2 original excluir o start/unpause, o mantenedor informou que Docker estava rodando e autorizou prosseguir. O recorte foi limitado à fixture descartável: sem container prévio do projeto, porta 35413 livre; Compose resolveu bind exclusivo `127.0.0.1:35413`, tmpfs e sem volume. O container `friday013-db-1` foi identificado por labels do Compose, rodou PostgreSQL 18.6 em arm64, e imagem/digest/versão estão registrados em `postgres-environment.txt`.

Reinstalação frozen, typecheck e build passaram. A suíte offline foi 8/8 com o teste DB pulado; depois da migration real, `pnpm test` foi 9/9, sem skip. HTTP criou e releu item persistido, validou payloads inválidos e verificou que eles não adicionaram linhas. `migration:revert` passou; SQL confirmou `items_absent|0`. Após conferir ownership do projeto, somente `friday013-db-1` e `friday013_default` foram removidos. Não há listener em 35413 nem recurso de banco persistente; a imagem permanece em cache local. Logs completos ficam na pasta de evidências, com resultados resumidos no relatório de validação.

Revisão Orca encerrada no limite autorizado: 2/2 contextos e 4/4 turnos. R-013-04 `approved_with_notes` revisou artefatos/logs após teardown, sem repetição viva; a nota editorial P3 foi corrigida. O mantenedor aprovou HIL 3 no escopo registrado; plano arquivado. Esse aceite não generaliza o perfil para produção ou outras combinações. Sem commit/push/release; mudanças locais anteriores e FRIDAY-009/010 continuam preservadas.


## 16. Aceite FRIDAY-013 — 10/11/2026

Após receber o relatório de execução integrado e o parecer independente R-013-04 (`approved_with_notes`), o mantenedor respondeu “aprovado”. O registro [FRIDAY-013-acceptance](../validation/FRIDAY-013-acceptance.md) limita a aprovação à combinação local observada e preserva limites de plataforma, produção e perfis não exercitados. A nota editorial P3 foi corrigida; nenhuma ressalva técnica obrigatória ficou aberta. FRIDAY-013 foi movida para `completed/` e o `EXECUTION-STATE` atualizado. Sem commit/push/release. Próxima tarefa do roadmap precisa de plano e gates próprios.

## 17. FRIDAY-014 — proposta aprovada de MongoDB/Mongoose — 10/11/2026

O mantenedor escolheu MongoDB/Mongoose como o próximo perfil e aprovou o [pacote HIL 2](../specs/FRIDAY-014-mongodb-mongoose-profile.md). Ele autorizou fixture NestJS fictícia, pins e imagem por digest, porta loopback `35414`, banco/volume descartáveis, usuário com privilégios limitados, testes e revisão Orca independente serial de até 2 contextos/4 turnos. Não autorizou iniciar/reanimar daemon, alterações de cliente/settings, infraestrutura remota, dados reais, commit, push ou release.

O daemon estava ativo antes da sessão e permaneceu ativo; nenhum serviço foi iniciado/reativado por nós. No preflight, a porta estava livre, não havia projeto Compose FRIDAY-014 anterior e outro projeto ativo foi preservado. A exceção pnpm `minimumReleaseAge` específica do pin Mongoose aprovado foi documentada; scripts de lifecycle ficaram desabilitados e a suíte usa compilação TypeScript mais `node:test`. O primeiro rerun retornou 409 por dado residual; essa falha foi preservada e o teste passou a limpar somente a collection do banco fixture allowlisted.

## 18. FRIDAY-014 — execução técnica local — 10/11/2026

A instalação frozen, strict typecheck, build e suíte offline passaram. MongoDB Community 8.0.34 iniciou no digest multi-platform aprovado; a plataforma efetiva foi linux/arm64, host macOS arm64. A suíte final passou 7/7: HTTP create/read persistido, validação e rejeição de campos extras sem insert, índice `products_sku_unique` real e duplicate key 409, ID inválido 400 e ausente 404. A URI limitou host/porta/database/credenciais/parâmetro; o usuário app só recebeu `readWrite` em `friday014`. Inspeção pós-teste confirmou servidor/FCV, usuário e índice; documento sintético foi removido pela suíte.

O parecer Orca R-014-01 terminou inicialmente `approved_with_notes`, 1 contexto/1 turno. Após conferir labels do container, volumes e rede, Compose `friday014-mongodb` foi desmontado; o volume anônimo da imagem `/data/configdb` também teve ID verificado como ausente após `down --volumes`. Nenhum container, volume, rede ou listener 35414 permanece; o daemon continua ativo e a imagem no cache. Logs, hashes e falha inicial ficam no [dossiê](../validation/evidence/FRIDAY-014-mongodb-profile/README.md). As notas P3 N-01 a N-04 foram tratadas. Após a correção N-01, repetimos instalação frozen, typecheck/build, suíte offline (6/6) e integração (7/7), e removemos novamente os recursos próprios, inclusive o volume anônimo. O follow-up read-only no mesmo contexto confirmou as quatro correções, sem regressão ou bloqueador; consumo total 1/2 contextos e 2/4 turnos autorizados. HIL 3 permanece pendente. Sem execução em cliente Claude, commit/push/release.

## 19. FRIDAY-014 — revisão independente concluída — 10/11/2026

O follow-up Orca do R-014-01 foi `approved` e confirmou N-01 a N-04 resolvidas, sem regressão ou bloqueador. Foi somente leitura: conferiu os registros de reteste (6/6 offline e 7/7 integrados), sanitização e hashes, teardown do volume anônimo `/data/configdb` e paridade dos dez catálogos, sem repetir comandos nem iniciar serviços. Consumo final da revisão: 1 contexto/2 turnos de 2/4 autorizados. O parecer original `approved_with_notes` e as quatro notas permanecem no histórico do [relatório de revisão](../validation/evidence/FRIDAY-014-mongodb-profile/review-R-014-01.md). HIL 3 segue pendente; não arquivar FRIDAY-014 antes do aceite. Sem commit, push, publicação ou validação de cliente Claude.

## 20. FRIDAY-015 — proposta Expo/React Native — 10/11/2026

Após “entendido vamos prosseguir”, foi preparada a próxima proposta do roadmap, sem presumir que essa frase aceite HIL 3 de FRIDAY-014 nem que autorize installs/build/boot do próximo pacote. Docs oficiais e registry foram consultados para SDK 58, Expo Router, SQLite, testes e toolchain. Node 24.14, Android SDK 37.1, emulator 36.6.11, imagem arm64 e AVD `Pixel_10_Pro_XL` existem; nenhum ADB device estava rodando. O Xcode completo falta, então a proposta cobre validação prática Android somente e deixa iOS sem prova. Nenhuma dependência/CLI global foi instalada, AVD bootado ou aplicação executada. O [pacote HIL 2](../specs/FRIDAY-015-expo-mobile-profile.md) e o [plano](completed/FRIDAY-015-expo-mobile-profile.md) aguardam decisão antes de efeitos.

## 21. Retomada FRIDAY-015 — 10/11/2026

HIL-015-EXEC-001 aprovado com “sim” para a proposta Expo. A fixture e perfis condicionais foram criados; frozen install, peers/Expo check, TypeScript strict, 3 testes Jest/RNTL e export Android passaram. O build nativo iniciou prebuild e baixou Gradle 9.4.1 de services.gradle.org; interrompido pela restrição explícita de tráfego apenas npm. AVD Pixel_10_Pro_XL iniciado pela tarefa e parado. Sem APK ou prova nativa; revisão Orca e HIL 3 pendentes. Para continuar, decidir a extensão de rede restrita aos repositórios de build Gradle/Google Maven/Maven Central, ou adiar a prova Android. [Relatório](../validation/FRIDAY-015-expo-mobile-profile.md). FRIDAY-014 HIL 3 segue separado. Sem commit/push.

## 22. FRIDAY-015 — efeito automático do Gradle — 10/11/2026

HIL-015-NET-002 autorizou os repositórios de build indicados. Na retomada, o plugin Gradle instalou `build-tools/37.0.0` e `platforms/android-37.0` no SDK global antes da interrupção. Os diretórios permanecem para decisão explícita; AVD/daemon próprios foram parados. Decidir manter/usar os dois componentes e continuar a prova Android, ou removê-los e adiar. [Relatório](../validation/FRIDAY-015-expo-mobile-profile.md).

## 23. FRIDAY-015 — prova Android concluída — 10/11/2026

A terceira tentativa compilou/instalou APK no AVD Pixel_10_Pro_XL; após mover teste RNTL para fora das rotas, export/TypeScript/Jest passaram. UI e SQLite foram observados no Android: criação, estado, filtros, releitura após encerramento e novo launch, remoção confirmada. [Relatório](../validation/FRIDAY-015-expo-mobile-profile.md) e [capturas](../validation/evidence/FRIDAY-015-expo-mobile-profile/README.md). Metro, AVD e daemon próprios parados. Próxima ação: revisão Orca serial no orçamento FRIDAY-015, depois pacote HIL 3. FRIDAY-014 HIL 3 continua pendente; sem commit/push.

## 24. FRIDAY-015 — revisão independente e HIL 3 — 10/11/2026

R-015-01 rejeitou quatro achados; correções de SQLite retry, filtro assíncrono, erro de detalhe e documentação passaram frozen install, peers/Expo check, typecheck strict, 4 testes e export Android. R-015-02 `approved_with_notes`, sem bloqueador, confirmou as correções em revisão read-only; consumo total 1/2 contextos e 2/4 turnos. A interação AVD anterior não foi repetida após a correção JavaScript; registro sanitizado do autor e capturas têm limites explicitados. [Proposta HIL 3](../validation/FRIDAY-015-acceptance.md) pronta para decisão do mantenedor. FRIDAY-014 HIL 3 permanece separado. Sem commit/push/publicação.

## 25. Aceite FRIDAY-015 — 10/11/2026

Após a pergunta explícita sobre aceitar o recorte Android ou pedir evidência adicional, o mantenedor respondeu “pode prosseguir”. [HIL-015-ACCEPT-001](../validation/FRIDAY-015-acceptance.md) aceita somente a combinação local e os limites apresentados. Plano movido para [completed](completed/FRIDAY-015-expo-mobile-profile.md). Perfis/adapters, catálogo, README e estado foram reconciliados. FRIDAY-014 HIL 3 continua pendente em decisão separada. Sem commit/push/publicação.

## 26. Aceite FRIDAY-014 — 10/11/2026

Depois de ser informado de que o HIL 3 da FRIDAY-014 permanecia separado, o mantenedor respondeu “aprovado”. [HIL-014-ACCEPT-001](../validation/FRIDAY-014-acceptance.md) aceita a combinação local NestJS/Mongoose/MongoDB 8.0.34 com limites e falha histórica preservados. [Plano](completed/FRIDAY-014-mongodb-mongoose-profile.md) arquivado. FRIDAY-015 já estava aceita em decisão própria. Sem commit/push/publicação; próximo perfil requer plano e gates específicos.

## 27. Proposta FRIDAY-016 — 11/11/2026

[Plano então ativo](completed/FRIDAY-016-android-native-profile.md) e [pacote HIL 2](../specs/FRIDAY-016-android-native-profile.md) preparados para Kotlin/Jetpack Compose separado de Expo. Inspeção somente leitura encontrou JDK 17.0.19, SDK Platform 37.0, Build Tools 36.0.0/37.0.0, Gradle 9.4.1 em cache e AVD Android 37.1 arm64 desligado. Fontes oficiais embasam versões candidatas e testes; par Kotlin/Compose, grafo resolvido, build e comportamento continuam não verificados. A proposta limita hosts de rede e inclui `android.builder.sdkDownload=false` para impedir instalação implícita de SDK. Próxima ação: decisão HIL-016-EXEC-001 sobre pacote concreto antes de criar fixture, baixar, instalar, iniciar AVD ou compilar. Sem commit/push/publicação; alterações locais anteriores preservadas.

## 28. Execução FRIDAY-016 e pacote HIL 3 — 11/11/2026

O mantenedor respondeu “sim pode executar” ao HIL-016-EXEC-001 antes dos efeitos. Perfil, cinco contratos, dez cópias/autoria e fixture Kotlin/Compose isolada foram implementados. Gradle 9.4.1/AGP 9.2.1/KGP/Compose plugin 2.2.10, BOM 2026.09.00 e SDK 37 formaram a combinação local. O primeiro teste instrumentado falhou com Espresso 3.5.0 no Android 17; pin 3.7.0 resolveu. Falhas de asserção/formatação e problemas visuais foram corrigidos, com logs originais preservados. Build, 2 unitários e 3 instrumentados passaram na revisão final e em cópia limpa offline usando o cache da máquina. [Relatório](../validation/FRIDAY-016-android-native-profile.md) e [evidências](../validation/evidence/FRIDAY-016-android-native-profile/README.md).

R-016-01, revisão independente somente leitura, primeiro apontou dois P2 e dois P3; o follow-up confirmou as correções técnicas e não encontrou bloqueador para apresentar [HIL 3](../validation/FRIDAY-016-acceptance.md). O revisor não repetiu build/AVD. A sequência Aumentar/Limpar em paisagem é observação manual do autor sem dump salvo. AVD parado, APK próprio desinstalado, orientação restaurada, SDK sem novos componentes; caches Gradle permanecem. Próxima ação: decisão HIL 3 do mantenedor somente para o recorte observado; até lá o plano fica ativo e `android-native` documentado. Claude continua adiado, Expo/FRIDAY-015 separado. Sem commit, push ou publicação.

## 29. Aceite FRIDAY-016 — 11/11/2026

Após a pergunta explícita sobre aceitar o recorte e os limites do pacote HIL 3 ou pedir correções/evidência adicional, o mantenedor respondeu “pode prosseguir”. [HIL-016-ACCEPT-001](../validation/FRIDAY-016-acceptance.md) aceita somente a combinação Kotlin/Jetpack Compose local exercitada no AVD Android 17 arm64 e os cenários registrados. O [plano](completed/FRIDAY-016-android-native-profile.md) foi arquivado; perfil core, catálogo, adapters, README e estado refletem o alcance limitado. Revisão final foi somente leitura; a interação Aumentar/Limpar em paisagem é observação manual sem dump salvo. Expo/FRIDAY-015 mantém aceite independente; Claude, device físico, outros Androids, produção, licenças transitivas completas e instalação sem cache seguem sem prova. Nenhum build, boot de AVD, instalação de SDK, commit, push ou publicação ocorreu nesta reconciliação.

## 30. Proposta FRIDAY-017 — 11/11/2026

O próximo passo da sequência aprovada é o CLI do instalador. [Plano](completed/FRIDAY-017-installer-cli.md) e [pacote HIL 2](../specs/FRIDAY-017-installer-cli.md) propõem pacote Node/TypeScript isolado, cinco comandos, catálogo local, guardas de propriedade e recuperação, com teste mutante somente em raízes temporárias no macOS. Inspeção somente leitura encontrou Node 24.14.0, pnpm 12.4.1, npm 11.9.0 e 19 pastas de skills por adapter; `installer/` continua apenas com README. Documentação oficial e metadata npm embasam pins candidatos; nenhum tarball, CLI, build ou instalação em cliente foi executado. Próxima ação: decisão HIL-017-EXEC-001 sobre o pacote concreto, seus limites de rede e escrita. Windows/Linux, Node 26 e descoberta no Claude seguem sem prova. Alterações locais anteriores preservadas; sem commit, push ou publicação.

## 31. Execução FRIDAY-017 e revisão pendente — 12/11/2026

O mantenedor respondeu “vamos prosseguir” à pergunta explícita sobre a opção A do HIL 2; [HIL-017-EXEC-001](../specs/FRIDAY-017-installer-cli.md) autorizou o recorte local antes da instalação isolada e do código. `installer/` agora contém pacote privado Node/TypeScript estrito, lock, catálogo 19 skills/cinco bundles, cinco comandos e guardas de propriedade/lock/journal/recuperação. Instalação frozen offline, typecheck, build, 15 testes Node e audit runtime passaram no macOS arm64. Testes de escrita e crashes usaram somente diretórios temporários; nenhuma skill foi instalada em clientes reais. [Relatório](../validation/FRIDAY-017-installer-cli.md) e [evidências](../validation/evidence/FRIDAY-017-installer-cli/README.md) preservam efeitos, falhas intermediárias e limites. A revisão do autor não substitui a independente; [pedido preparado](../validation/evidence/FRIDAY-017-installer-cli/review-request.md), sem parecer ainda. Próxima ação: revisão em contexto independente e correções/qualificações antes de pacote HIL 3. Windows/Linux/Node 26, Claude real, distribuição e release seguem sem prova. Plano permanece ativo; sem commit, push ou publicação.

## 32. FRIDAY-017 — parecer independente R-017-01 — 12/11/2026

O [parecer](../validation/evidence/FRIDAY-017-installer-cli/review-independent-01.md) foi `rejected` para HIL 3: duas reproduções P1 mostraram perda de edição posterior à revalidação e recuperação falsa com backup alterado; a lacuna P2 cobre nomes COM/LPT com dígitos sobrescritos no Windows. Os 15 testes, typecheck, build e nove hashes iniciais passaram, mas não cobriam essas falhas. Parecer e evidência inicial permanecem históricos. Não houve instalação real, commit, push ou publicação.

## 33. FRIDAY-017 — correções do autor e próximo passo — 12/11/2026

O autor adicionou revalidação de destinos e backups durante aplicação/rollback/cleanup, criação exclusiva e rejeição de COM/LPT¹²³. Typecheck, build e 20/20 testes passaram; [novos logs e hashes](../validation/evidence/FRIDAY-017-installer-cli/README.md) estão separados dos anteriores. O [pedido de follow-up](../validation/evidence/FRIDAY-017-installer-cli/review-followup-request.md) está pronto para um revisor que não escreveu as correções. Próxima ação: obter esse parecer, tratar novos achados se houver, e só então apresentar HIL 3 com limites explícitos. Plano FRIDAY-017 permanece [ativo naquele checkpoint](completed/FRIDAY-017-installer-cli.md), sem aceite do instalador ou instalação em clientes reais. Windows/Linux/Node 26, Claude e distribuição seguem sem prova; sem commit, push ou publicação.

## 34. FRIDAY-017 — follow-up, cópia parcial e aceite local — 12/11/2026

R-017-02 emitiu `approved_with_notes` para as primeiras correções no macOS. O mantenedor pediu resolver a nota de crash entre arquivos. O autor acrescentou marcador de transação e validação de arquivos/diretórios parciais; typecheck, build, 24/24 testes e nove hashes atuais passaram em temporários. [Relatório](../validation/FRIDAY-017-installer-cli.md) e [pedido de revisão](../validation/evidence/FRIDAY-017-installer-cli/review-partial-copy-request.md) registram o limite: bytes parciais ou crash antes do marcador exigem revisão manual. Após ser informado de que HIL 3 cobriria apenas o CLI local testado e de que essa última correção ainda carecia de revisão independente, o mantenedor respondeu “aceito pode prosseguir”. [HIL-017-ACCEPT-001](../validation/FRIDAY-017-acceptance.md) registra o aceite restrito. O plano permanecia [ativo naquele checkpoint](completed/FRIDAY-017-installer-cli.md) para obter/reconciliar o parecer da última mudança. Sem instalação em cliente real, commit, push, release ou publicação.

## 35. FRIDAY-017 — revisão final e fechamento — 12/11/2026

A [R-017-03](../validation/evidence/FRIDAY-017-installer-cli/review-independent-03.md) independente emitiu `approved_with_notes` sem bloqueio para a última correção no macOS/Node 24. Repetiu typecheck, build, 24 testes, nove hashes e reproduções próprias de crash, marcador/bytes alterados e symlink; conferiu `replace` pela suíte, sem reprodução própria. O [plano](completed/FRIDAY-017-installer-cli.md) foi arquivado após reconciliar o parecer com [HIL-017-ACCEPT-001](../validation/FRIDAY-017-acceptance.md). O aceite permanece restrito ao CLI local em temporários; bytes incompletos, crash antes do marcador, Windows/Linux/Node 26, clientes reais e distribuição continuam sem prova. Sem instalação real, commit, push ou publicação.

## 36. FRIDAY-017 — menu interativo e capturas de terminal — 12/11/2026

O mantenedor pediu um menu inicial semelhante ao `agents-instructions`, nesta etapa, e prints do passo a passo se possível. O [plano então ativo](completed/FRIDAY-017-interactive-menu.md) delimita a extensão. O CLI sem argumentos em TTY agora guia ação, escopo, clientes, seleção, prévia e confirmação, usando `readline` nativo. [R-017-menu-01](../validation/evidence/FRIDAY-017-installer-menu/review-independent-01.md) rejeitou a primeira versão por divergência prévia/aplicação e Ctrl-C, com ressalva sobre `update` sem troca de bytes. O autor corrigiu os dois defeitos e qualificou a ressalva; [R-017-menu-02](../validation/evidence/FRIDAY-017-installer-menu/review-independent-02.md) aprovou as correções com notas e sem bloqueador. Typecheck, build, 24 testes Node e dez cenários PTY/flags passaram em raízes temporárias no macOS arm64/Node 24. As [transcrições sanitizadas](../validation/evidence/FRIDAY-017-installer-menu/README.md) e o [relatório](../validation/FRIDAY-017-interactive-menu.md) mostram o percurso real. Novo HIL 3 pendente; o aceite anterior não cobre automaticamente o menu. Sem instalação em clientes reais, commit, push ou publicação.

Em 16/11/2026, depois de experimentar o fluxo, o mantenedor pediu melhoria visual. O menu passou a mostrar etapas numeradas, escolhas confirmadas, prévia agrupada e cores opcionais em TTY, respeitando `NO_COLOR`. Ordem e números das opções, motor, confirmação e flags/JSON foram preservados. Typecheck, build, 24 testes e dez cenários PTY/flags passaram novamente; [transcrições](../validation/evidence/FRIDAY-017-installer-menu/README.md) atualizadas. O parecer independente R-017-menu-02 antecede esse ajuste de apresentação; o autor o revisou. Aceite próprio do menu ainda pendente, sem instalação real, commit ou publicação.

No mesmo dia, o mantenedor pediu uma instrução mais clara que `q cancela` em vermelho. O prompt agora diz `q para sair`, com destaque vermelho em TTY e texto simples sob `NO_COLOR`. Typecheck, build, 24 testes e os cenários PTY/flags com e sem cor passaram; [transcrições](../validation/evidence/FRIDAY-017-installer-menu/README.md) atualizadas. O motor e os limites anteriores permanecem; aceite do menu pendente.

Outro pedido do mantenedor ampliou as informações úteis da listagem: busca de instalação, escolhas gerenciadas de update/remove e ação `Listar skills` agora mostram descrição quebrada pela largura do terminal, requisitos diretos, usos condicionais resumidos e situação por cliente no destino escolhido. Catálogo e inventário existentes sustentam os dados. Typecheck, build, 24 testes e onze cenários PTY/flags passaram; [capturas](../validation/evidence/FRIDAY-017-installer-menu/README.md) atualizadas. Revisão desta apresentação pelo autor; HIL 3 do menu segue pendente. Sem instalação real, commit ou publicação.

## 37. FRIDAY-017 — aceite do menu — 16/11/2026

Após experimentar o fluxo e pedir os ajustes visuais e de listagem, o mantenedor respondeu “agora parece estar bom pode aprovar e prosseguir”. [HIL-017-MENU-ACCEPT-001](../validation/FRIDAY-017-menu-acceptance.md) aceita a versão atual do menu somente no recorte local macOS/Node 24 e raízes temporárias. A revisão R-017-menu-02 cobre as correções de lógica anteriores aos refinamentos visuais, que receberam revisão do autor e testes PTY com e sem cor. O [plano](completed/FRIDAY-017-interactive-menu.md) foi arquivado. O passo 4 ainda precisa da matriz Windows/Linux; o passo 5 de release/publicação requer tarefa e autorização próprias. Sem instalação em clientes reais, commit, push ou publicação.

## 38. FRIDAY-018 — preparação da matriz de plataformas — 16/11/2026

O [plano ativo](completed/FRIDAY-018-installer-platform-matrix.md) delimita o restante do passo 4. Inventário somente leitura: host Darwin arm64/Node 24.14.0, Docker Linux aarch64 responsivo, sem imagem Node/Ubuntu/Debian/Alpine em cache e sem Node 26, Windows ou Linux x64 identificado localmente. A matriz aprovada no desenho exige execução própria pelo menos em Windows x64, macOS arm64 e Linux x64 antes de alegar cobertura das três plataformas. Próxima ação: preparar proposta HIL 2 de ambientes, downloads e limites; nenhuma imagem foi baixada nem container iniciado. Sem cliente real, commit, push ou publicação.

## 39. FRIDAY-019 — publicação experimental de código-fonte — 16/11/2026

O mantenedor pediu “vamos subir da forma que esta e conforme um usuário linux e windows testarem vemos os feedbacks”. O [plano então ativo](completed/FRIDAY-019-community-source-publication.md) prepara o código-fonte atual para o `origin/main` público, com [roteiro comunitário](../validation/FRIDAY-019-community-testing.md) em projetos temporários e sem alegar suporte verificado. A autorização atual cobre commit/push dessa árvore preparada; não inclui instalação em clientes reais, pacote npm, tag, release ou CI. A árvore contém ciclos locais anteriores ainda não publicados; seleção e auditoria do index precedem o push. A matriz FRIDAY-018 continua pendente mesmo após feedback comunitário.

Fechamento: o [plano](completed/FRIDAY-019-community-source-publication.md) foi arquivado após commit `7055b6ead22a3da1df4328ff1a05d439235198d5` e push sem força. `git ls-remote` e clone limpo confirmaram SHA e árvore; frozen install offline, typecheck, build, 24 testes e onze cenários PTY passaram no clone macOS. O [relatório](../validation/FRIDAY-019-source-publication.md) registra auditoria de 573 arquivos, links, segredo por padrão, whitespace histórico e falha intermediária da asserção `NO_COLOR` corrigida antes da publicação. O roteiro Linux/Windows é experimental; nenhuma validação nessas plataformas, instalação real, npm publish, tag, release ou CI. Este fechamento documental entra em commit próprio.

## 40. FRIDAY-020 — correções e nova revisão pendente — 23/11/2026

O [plano ativo](completed/FRIDAY-020-language-migration.md), o [contrato aprovado](../specs/FRIDAY-020-language-contract.md) e o [relatório local](../validation/FRIDAY-020-language-migration.md) descrevem a migração. O [parecer independente 01](../validation/evidence/FRIDAY-020-language-migration/review-independent-01.md) permanece `rejected` como registro histórico. Os seis achados foram tratados no worktree: paths internos dos adapters, tradução integral dos sete documentos de pesquisa, proveniência dos 38 recursos de idioma, erros humanos em PT-BR, `command: "menu"` no JSON de ajuda e resumo corrente do estado de execução. Uma conferência posterior restaurou três citações históricas literais e alinhou a orientação visual dos READMEs. Typecheck, build, 26 testes, 13 cenários PTY em cada modo de cor, links, âncoras, paridade local e inspeção visual dos quatro SVGs passaram no host macOS. Essas conferências incluem trabalho do autor; não substituem nova revisão independente. Usar o [prompt de nova revisão](prompts/FRIDAY-020-independent-rereview-agnostic.md) em contexto sem autoria e gravar `review-independent-02.md`. Somente depois de parecer favorável sem obrigação essencial aberta, apresentar HIL 3 ao mantenedor. O plano permanece ativo; sem instalação real, commit, push ou publicação da migração.
