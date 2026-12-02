# FRIDAY-027 — proposta de suporte ao Gemini CLI

> **Estado:** LOCAL SCOPE ACCEPTED · 02/12/2026 · HIL-027-ACCEPT-001
>
> **Idioma deste artefato:** PT-BR, conforme a conversa e o contrato FRIDAY-020. IDs, caminhos e chaves permanecem em inglês.

## Evidência e limite

- **Documentação oficial:** Gemini CLI descobre skills em `.gemini/skills/` e `.agents/skills/` nos níveis usuário e workspace. No mesmo nível, uma skill de mesmo nome em `.agents/skills/` prevalece. Workspace prevalece sobre usuário. Descoberta injeta metadados; ativação pede consentimento para carregar corpo e recursos. Fontes: [skills](https://geminicli.com/docs/cli/skills/), [trusted folders](https://geminicli.com/docs/cli/trusted-folders/).
- **Teste observado, 02/12/2026:** `@google/gemini-cli@0.72.0`, Node 24.14.0, macOS arm64; `npm exec` com cache, `HOME`, configuração e projeto temporários, sem autenticação. Com `GEMINI_CLI_TRUST_WORKSPACE=true` apenas no processo, `gemini skills list` escolheu `.agents/skills/friday-flow/SKILL.md` para o nome duplicado, emitiu `Skill conflict detected` para `.gemini/skills/friday-flow`, e listou `.gemini/skills/gemini-friday-flow` separadamente. A primeira execução sem confiança listou zero skills (`Skipping project agents due to untrusted folder`); portanto confiança é pré-condição operacional, não detalhe do instalador. Os temporários foram removidos. Não houve instalação em home/projeto cliente, nem interação com modelo, ativação, consentimento ou `ask_user`.
- **Adapter real, mesmo ambiente:** uma cópia temporária dos 19 diretórios atuais de `skills/adapters/codex/` foi listada pelo Gemini CLI: 19/19 descobertos, todos com origem `.agents/skills/`. Isso confirma que Gemini vê o conteúdo Codex atual; não confirma que o modelo o ativará ou obedecerá ao contrato.
- **Contrato de perguntas documentado:** [`ask_user`](https://geminicli.com/docs/tools/ask-user/) aceita escolha, texto e sim/não e aguarda resposta ou fechamento no modo interativo. [`headless`](https://geminicli.com/docs/cli/headless/) tem execução sem UI interativa; o adapter deve usar pergunta em texto ou registrar pendência nesse contexto. O comportamento real desses gates ainda precisa de piloto.
- **Código atual:** 19 IDs iguais por adapter; Codex usa `.agents/skills/`, Claude Code `.claude/skills/`. `installer/src/model.ts` fixa dois agentes e `catalogVersion: 1`/`schemaVersion: 1`; `generate-catalog.ts` exige `name === id` e arquivos de ambos; `engine.ts` escolhe o destino por ramo binário e usa `(agent, skillId)` como identidade de propriedade/transação; `cli.ts`, `wizard.ts`, `doctor.ts`, os testes e documentos também fixam os dois clientes.

## HIL 0 — nível de processo

**Recomendação: `complete`.** Um terceiro cliente muda identidade de skill, descoberta simultânea, contrato JSON e estado persistido do instalador. Preparar decisão de produto e TechSpec antes de implementar; revisão independente e HIL 3 após validação. `lean` poupa documentos mas comprime a revisão de migração e coexistência. `focused` não cobre o risco de contrato público. A aprovação prévia de FRIDAY-017/018/020 permanece válida para os dois clientes e escopos já aceitos; ela não aprova Gemini.

## HIL 1 — produto e coexistência

| Opção | Resultado | Custo e risco |
| --- | --- | --- |
| **A. IDs Gemini distintos em `.gemini/skills/` (recomendada para implementação experimental)** | Ex.: `friday-gemini-flow` para o contrato `friday-flow`; mantém intactas as skills Codex e permite instalação conjunta. O usuário pode pedir explicitamente a skill Gemini. | Gemini também descobre as skills Codex em `.agents/skills/`; a seleção automática pode ativar o adapter Codex. É necessário mapear IDs e dependências, diferenciar descrições, documentar seleção explícita e testar a escolha real. Não prometer isolamento completo. |
| B. Uma única skill compartilhada em `.agents/skills/` para Codex e Gemini | Um nome e uma cópia por contrato; descoberta simples no Gemini. | Muda o conteúdo e a propriedade do adapter Codex já instalado, mistura instruções e ferramentas de clientes e exige atualizar usuários Codex existentes. Revisão comportamental de ambos é condição. |
| C. IDs iguais em `.gemini/skills/` com diagnóstico/bloqueio | Preserva nomes canônicos e recursos sem reescrita ampla. | Instalação conjunta no mesmo nível não funciona: Gemini escolherá Codex. Bloqueio exige remover/desabilitar Codex ou usar escopos distintos, alterando a experiência; não satisfaz coexistência simultânea. |

**Escopo recomendado:** suportar Gemini como terceiro adapter experimental com os 19 contratos, sem alterar o adapter Codex; usar nomes distintos para todas as skills Gemini, mantendo `friday-*` como ID lógico de catálogo e mapeando para `friday-gemini-*` no frontmatter/destino. A forma exata do nome é parte da decisão. Não aplicar renome automático a arquivos manuais. No README, separar descoberta em cliente, ativação/consentimento e comportamento de workflow. Só declarar suporte operacional após piloto com cliente real.

**Questão aberta material:** a coexistência de nomes distintos permite que Gemini veja o adapter Codex. O mantenedor deve escolher entre aceitar essa limitação experimental com seleção explícita e diagnóstico, exigir isolamento completo antes de oferecer instalação conjunta (então A fica pendente), ou preferir B/C. O teste de `skills list` prova descoberta, não roteamento pelo modelo.

## HIL 2 — execução proposta, dependente de HIL 0/1

1. Criar adapter Gemini autocontido, com contratos do core e notices/proveniência preservados. Ajustar referências cruzadas para o nome Gemini quando a invocação for explícita. Instruir `activate_skill`, consentimento e uso condicional de `ask_user` sem pressupor ferramenta em headless; conservar autorização HIL anterior para escopo inalterado.
2. Estender catálogo e payload com mapeamento explícito entre ID lógico e nome/diretório por cliente. Verificar unicidade portável dos nomes e impedir que caminhos de adapters diferentes se sobreponham. `destination()` passa a mapear Gemini a `.gemini/skills/`. Não modificar `AGENTS.md`, `GEMINI.md`, `CLAUDE.md`, configurações ou skills manuais.
3. Tratar persistência como migração: leitor novo aceita estado v1 de Codex/Claude e v2 com Gemini. Como meta de compatibilidade, manter escrita v1 quando só Codex/Claude forem gerenciados e migrar para v2 na primeira transação que inclua Gemini; preservar bytes v1 no journal para rollback. Se os invariantes de recuperação impedirem escrita v1 segura no novo binário, apresentar esse achado antes de mudar a regra. O binário antigo deve recusar com segurança o estado v2; documentar que não é possível usá-lo para gerir esse escopo sem restauração explícita. Atualizar validação de journal/recovery, `catalogVersion`, tipos, `--agent`, menu, doctor, mensagens EN/PT-BR e formato JSON. Preservar nomes de campos e comandos; propor `schemaVersion` 2 para envelope JSON que inclua Gemini e 1 para respostas antigas, verificando a viabilidade em testes de contrato.
4. Testar em raiz temporária: instalação Codex+Gemini, listagem/doctor, atualização independente e conjunta, remoção de um sem afetar o outro, arquivo manual, colisão de nome/caminho, falha injetada, rollback/recovery e leitura/migração v1. Conferir que estados antigos e documentos de cliente sobrevivem byte a byte quando não envolvidos. Typecheck, build e testes Node/PTY; documentação de uso/manutenção EN/PT-BR e índices de idioma.
5. Piloto Gemini CLI em projeto e `HOME` descartáveis, versão fixada e confiança explícita só nessa sessão: `skills list` com Codex/Gemini, ativação explícita, leitura de recurso, consentimento, triagem e um gate `ask_user` com resposta real. Testar headless separadamente como fallback. Guardar transcrição redigida, versão, comandos e limites. Sem instalação em Inventory ou outro cliente real. Se autenticação/conta ou serviço externo exigir decisão, parar o piloto e registrar a condição; não inferir sucesso.
6. Revisão independente do pacote e correções, depois HIL 3 de aceite somente no recorte observado. Windows, Linux nativo, Claude Code e publicação continuam fora deste aceite sem suas próprias provas.

## Decisões solicitadas ao mantenedor

- **HIL-027-LEVEL-001:** processo `complete` recomendado; alternativas `lean` ou `focused`.
- **HIL-027-PRODUCT-001:** A experimental com IDs `friday-gemini-*` e limitação de visibilidade Codex explicitada; ou B compartilhada; ou C com bloqueio de coexistência. Se isolamento completo for requisito, não aprovar A sem novo desenho.
- **HIL-027-EXEC-001:** após produto aprovado, autorizar implementação e testes apenas em temporários com a migração acima. A execução do cliente Gemini pode envolver autenticação/requisições ao serviço; registrar separadamente a autorização e método antes desse piloto. Nenhuma dessas decisões implica instalação em cliente real, commit, push ou publicação.

**Resposta do mantenedor, 02/12/2026:** “pode executar a alteração e respectivas validaçoes” após a apresentação do processo `complete`, da opção de nomes distintos e dos riscos para clientes anteriores. Esta resposta aprova HIL-027-LEVEL-001 (`complete`), HIL-027-PRODUCT-001 (opção A, `friday-gemini-*`) e HIL-027-EXEC-001 para implementação e validações locais em temporários. A autorização não inclui instalação em projeto cliente real, commit, push ou publicação. Piloto autenticado pode exigir credenciais e método ainda não disponíveis; não usar credenciais pessoais ou alterar configurações reais por inferência.

## Critérios de aceite futuros

Os 19 contratos e recursos estão completos no adapter escolhido; Codex existente segue íntegro; instalador não toca arquivos manuais e migra estado com rollback; JSON e menu documentam o terceiro agente; o cliente Gemini real mostra origem das skills e executa um fluxo com HIL observado; revisão independente não encontra bloqueio; HIL 3 delimita a evidência. Falha ou ausência de qualquer piloto permanece como limite, não como suporte validado.

**Aceite posterior:** [HIL-027-ACCEPT-001](../validation/FRIDAY-027-acceptance.md) aprovou o recorte local e autorizou commit, preservando o teste de usuário e a revisão independente como acompanhamento.
