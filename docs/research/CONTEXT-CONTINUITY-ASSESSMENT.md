# Avaliação de continuidade de contexto

Data: 03/12/2026. Pesquisa documental e leitura de metadata npm, sem instalação, configuração ou execução do ContextBrake. Referências consultadas: `agents-instructions` na revisão congelada `9c8ca3b1baca119aa2c2f6ded46454530d3e587a` e HEAD adicional `64181a10473ebd4895992d68c2501110110a8a6a`; ContextBrake `1.3.3`, npm `gitHead` `b4db11c8e23ddafcbd21d6102b15712b051bd547`. A revisão adicional não substitui as fontes congeladas da FRIDAY.

## Comportamento da origem

O [protocolo de continuidade](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-tasks/references/continuidade-sessao.md) verifica fronteiras entre unidades. Considera RED a partir de aproximadamente 65% e CRITICAL a 75%; prefere telemetria do host ou ContextBrake, mas admite estimativas aproximadas quando faltam dados. No modo monitorado grava snapshot, apresenta contexto e pede escolha sobre a sessão; HIL e escolha de sessão continuam decisões distintas. O [snapshot](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-snapshot/SKILL.md) registra estado parcial, valida o arquivo e prepara retomada. No [modo autônomo](https://github.com/ColibriAgile/agents-instructions/blob/9c8ca3b1baca119aa2c2f6ded46454530d3e587a/SKILLS/sdd-orquestrar-fluxo/references/modo-autonomo.md) a origem usa um sinal de reset e pode automatizar decisões; essa autonomia HIL não foi aprovada para FRIDAY.

O [ContextBrake 1.3.3](https://github.com/dougcunha/context-brake/tree/b4db11c8e23ddafcbd21d6102b15712b051bd547) é componente externo MIT; metadata npm declara Node >=20 e quatro dependências diretas. A documentação declara zonas configuráveis, hooks e estado local; não bloqueia chamadas de ferramentas. Ela descreve reinício automático opt-in para Claude Code interativo e retomada semiautomática no Codex CLI por `/new`. Gemini CLI e Codex no Orca não constam como integrações comprovadas nessa documentação; Antigravity é listado separadamente. A documentação do projeto é alegação upstream, não prova de funcionamento nesta FRIDAY.

As leituras de uso de Claude e Codex mencionadas upstream dependem de formatos de transcrição/rollout não documentados, com estimativa como fallback. Os percentuais e a precisão não devem ser generalizados a outros clientes ou apresentados como medição sem evidência. `init` altera configurações dos clientes, arquivos próprios e `.gitignore`; integração não cabe automaticamente no instalador de skills existente.

## Situação FRIDAY

`friday-checkpoint` e `state-and-recovery` já descrevem registro e recuperação, verificação de escrita, autorizações e coordenador único; não fornecem monitor de tokens, helper executável ou abertura automática de sessão. A instrução vigente proíbe apresentar estimativa como telemetria. O estudo anterior não encontrou distribuição pública estabelecida; a consulta atual encontrou repositório e pacote npm, sem validar sua cadeia, instalação ou comportamento.

## Alternativas para decisão

| Opção | Escopo e consequência |
| --- | --- |
| A — Continuidade independente, com integração opcional (recomendada) | Definir no core reação a sinais reais do host, checkpoint em fronteiras e retomada segura; preparar integração experimental separada com ContextBrake para clientes efetivamente testados. Sem requisito de plugin, estimativas obrigatórias ou modo HIL autônomo. |
| B — Adotar ContextBrake como dependência | Reutiliza ferramenta externa, mas muda instalador, dependências e configurações de clientes; requer auditoria de licenças, cadeia, compatibilidade, privacidade e reversão antes de incorporação. |
| C — Somente instruções e retomada manual | Menor alteração e sem dependência; oferece checkpoint e recomenda retomada quando o host sinaliza necessidade, mas não garante telemetria ou automação. |

Em qualquer opção: sinais medidos, estimados e indisponíveis devem ser distintos; 65%/75% são defaults da origem, não limiares FRIDAY validados. HIL pendente não autoriza reinício que responda ou ignore o usuário; preservar autorizações, processos, escritores, status, histórico, privacidade e rollback. Compactação do host e nova sessão são eventos diferentes. Troca não prova independência de revisão sem verificar isolamento.

## Validação proposta

Inventariar contratos oficiais e versões de cada host; construir cenários em projetos temporários para fronteira normal, aviso medido, fallback sem telemetria, estado parcial, HIL pendente, escrita falha, processos ativos, compactação e retomada repetida. Para uma integração externa, fixar versão e integridade, revisar pacote e permissões, testar init/remoção preservando arquivos manuais e reinícios limitados. Sessões reais Codex/Orca, Claude e Gemini só poderão ser declaradas validadas com evidência específica e autorização de configuração ou instalação aplicável. O próximo HIL deve escolher escopo e cliente piloto antes de implementação material.
