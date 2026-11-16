# Revisão independente R-017-menu-01

**Parecer:** `rejected` para o aceite da extensão interativa no recorte atual. O CLI por flags e os cenários comuns do PTY passaram, mas a confirmação do wizard pode executar uma mudança diferente da prévia exibida. Os achados abaixo se referem somente à extensão do menu; o aceite anterior do CLI não foi reavaliado.

## Achados, em ordem de prioridade

### P1 — A confirmação não fixa o plano apresentado

Em `installer/src/wizard.ts:83-97`, o menu mostra um `prepare(base)`, pede “Aplicar exatamente esta prévia?” e depois chama `execute` com opções. `run` em `installer/src/cli.ts:46-94` faz um novo `prepare` e passa esse novo resultado a `apply`; a comparação interna de `apply` protege esse **segundo** plano, sem compará-lo com o plano que a pessoa confirmou.

Reprodução independente em projeto e `HOME` temporários: instalei `friday-triage` para Codex por flags; iniciei o wizard de `install` para a mesma skill. A prévia mostrou `unchanged ... same managed content`. Antes de responder `s`, removi a skill por flags no mesmo projeto temporário. Após `s`, o wizard terminou com exit 0 e recriou `SKILL.md`. Assim, uma prévia sem escrita autorizou uma criação. A intervenção simultânea foi intencional para testar a janela de confirmação; nenhuma instalação real ocorreu.

**Correção sugerida:** vincular a confirmação ao plano exibido e rejeitar alterações de geração, estado, catálogo ou mudanças antes de aplicar, ou repetir a prévia e pedir nova confirmação se qualquer desses dados mudar. Testar explicitamente a troca entre prévia e resposta.

### P2 — Ctrl-C no prompt deixa a operação sem desfecho controlado

Em `installer/src/wizard.ts:14-18`, o handler de `SIGINT` fecha o `readline` enquanto `prompt.question()` está pendente. Num PTY temporário, Ctrl-C no primeiro prompt produziu exit 13 e o aviso do Node `Detected unsettled top-level await ... await wizard(run)`, sem a mensagem de cancelamento. Não houve escrita no projeto temporário. No mesmo ponto, EOF (`Ctrl-D`) e `q` encerraram com exit 130 e mensagem de cancelamento. O sinal precisa rejeitar ou resolver a pergunta pendente e encerrar de modo explícito; a fixture atual não cobre sinais.

### P3 — A evidência de `update` cobre um no-op, não uma atualização

`terminal-update.txt:25-31` mostra duas ações `unchanged` por conteúdo idêntico, seguidas de `update: applied`; `installer/test/wizard-pty.py:140-148` verifica apenas exit 0 e essa frase. Isso prova a navegação e o encaminhamento do comando, mas não prova substituição de bytes ou estado via wizard. O relatório deve delimitar esse cenário ou incluir um update efetivo em raiz temporária. A frase do README da evidência de que cada sessão usou projeto e `HOME` próprios também é imprecisa: o script reutiliza as mesmas raízes temporárias entre as sessões sequenciais, o que é necessário para list/update/remove observarem a instalação anterior.

## Checks próprios

- Leitura de `AGENTS.md`, README, fontes/estado, plano ativo, relatório, código de CLI/wizard/engine, fixture PTY e transcrições sanitizadas.
- `pnpm run typecheck` em `installer/`: passou.
- `pnpm run test` em `installer/`: 24/24 passaram. Esses testes são majoritariamente do motor anterior.
- `python3 test/wizard-pty.py` sem `--record`: oito cenários passaram, inclusive cancelamento por `n`, sem TTY e `list --json` por flags; não escreveu evidência no repositório.
- Reprodução adicional em PTY e raízes temporárias: prévia `unchanged` → remoção por flags → confirmação `s` → skill recriada, exit 0. EOF e `q`: exit 130 e sem escrita. Ctrl-C: exit 13, aviso de top-level await pendente e sem escrita.
- As transcrições existentes correspondem aos prompts e respostas do script no recorte inspecionado. `terminal-update.txt` registra o no-op descrito acima.

## Limites

Revisão em macOS/Node local, usando `installer/dist/cli.js` já compilado; não executei build, pois esta revisão só podia escrever o presente relatório. Não executei console Windows, Linux, Node 26, clientes reais, instalação no `HOME` real, falhas de disco/energia ou a matriz completa de sinais durante a aplicação. A reprodução da mudança de plano usou uma operação concorrente controlada em diretório temporário. Não alterei código, documentos de produto, dependências nem transcrições; sem commit, push ou publicação.
