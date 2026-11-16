# Revisão independente R-017-menu-02

**Parecer:** `approved_with_notes` para a extensão interativa no recorte local macOS/Node observado. Os achados P1 e P2 de [R-017-menu-01](review-independent-01.md) foram corrigidos nas reproduções abaixo; a ressalva P3 foi delimitada com precisão. Não encontrei bloqueador para encaminhar este recorte ao aceite próprio do menu. O aceite anterior do CLI por flags não foi reavaliado integralmente.

## Achados priorizados

- **P1 — resolvido.** `wizard.ts` entrega a `run` o plano exibido e os bytes originais do estado. `cli.ts:61-66` prepara novamente e compara o plano completo serializado e os bytes antes de chamar `apply`; o motor também revalida sob lock. O plano contém comando, escopo, raiz, agentes, versões, geração, mudanças, diagnósticos e digest do catálogo (`engine.ts:12,197-198`). Em raiz temporária, uma prévia `unchanged` seguida de remoção por flags antes de `s` terminou com exit 3 e não recriou a skill. Em outra reprodução, acrescentei um espaço aos bytes de `state.json` após a prévia, sem mudar o plano lógico; `s` também terminou com exit 3 e preservou a skill. A comparação impede essas diferenças relevantes no intervalo testado.
- **P2 — resolvido no prompt testado.** O handler de `SIGINT` aborta a pergunta pendente (`wizard.ts:13-20`). Ctrl-C no primeiro prompt terminou com exit 130, mensagem explícita de cancelamento e sem aviso de top-level await pendente. A fixture PTY agora verifica esse caso.
- **P3 — ressalva documental adequada.** `terminal-update.txt` mostra duas ações `unchanged`; o relatório e o README da evidência dizem expressamente que isso prova navegação e encaminhamento, sem troca de bytes. O README também esclarece que as sessões sequenciais reutilizam as mesmas raízes temporárias. Um `update` com substituição efetiva por wizard continua sem prova nesta evidência; não é bloqueador para os fluxos observados.

## Checks próprios

- Li pedido de follow-up, revisão R-017-menu-01, plano ativo, relatório, transcrições, `cli.ts`, `wizard.ts`, fixture PTY e trechos relevantes do motor. As transcrições de mudança de prévia, interrupção e `update` são coerentes com o código e a fixture atuais.
- `pnpm run typecheck`: passou. `pnpm run test`: 24/24 passaram. `python3 test/wizard-pty.py` sem `--record`: dez cenários passaram. Não executei build nem regravei transcrições; os checks de execução usaram o `dist/cli.js` presente.
- Reproduções próprias em projeto e `HOME` temporários, fora da fixture: mudança de `unchanged` para criação potencial bloqueada com exit 3; alteração só dos bytes de estado bloqueada com exit 3; Ctrl-C no primeiro prompt com exit 130 e mensagem de cancelamento; `list --json` por flags com envelope JSON válido e exit 0. Nenhuma instalação em cliente real.

## Limites

A comparação de `JSON.stringify(plan)` é sensível à ordem das propriedades, mas os dois planos vêm do mesmo construtor de `prepare`; não observei divergência espúria. O teste por flags cobriu `list --json`, e a fixture cobriu o fluxo comum por flags; não repeti toda a matriz de comandos e opções. Não testei sinais durante `apply`, atualização com bytes diferentes via wizard, falhas de energia/disco, console Windows, Linux, Node 26, descoberta em clientes reais ou instalação no `HOME` real. Esta revisão não altera o escopo do HIL-017-ACCEPT-001 anterior; o menu ainda requer seu próprio aceite. Sem commit, push ou publicação.
