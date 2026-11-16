# FRIDAY-017 — follow-up independente R-017-02

> **Parecer:** `approved_with_notes` para as correções R-017-01 no recorte local observado.
>
> **Data:** 12/11/2026 · **Contexto:** revisão independente das correções do autor.

## Escopo e verificações

Conferi o [pedido de follow-up](review-followup-request.md), os três achados da [R-017-01](review-independent-01.md), `installer/src/engine.ts`, `model.ts`, os novos testes, relatório e hashes atuais. Ambiente observado: macOS arm64, Node v24.14.0, pnpm 12.4.1. Executei de `installer/`: `pnpm run typecheck && pnpm run build && pnpm run test` (passou; catálogo 19 skills/cinco bundles/1.481.197 bytes; **20/20 testes**). Da raiz, `shasum -a 256 -c docs/validation/evidence/FRIDAY-017-installer-cli/hashes-after-fixes.txt` conferiu **9/9 hashes**. Não repeti instalação de dependências nem audit; li as transcrições históricas.

Além da suíte, executei scripts `node --input-type=module` com `mkdtemp` em `os.tmpdir()`, `finally`/`rm` e importação de `dist/engine.js`/`model.js`. Para `replace`, copiei `dist/` e as três dependências runtime para um pacote temporário, alterei apenas seu payload/manifesto e apontei para outra raiz temporária. Um processo filho próprio foi encerrado com código 77 para simular crash após backup. Todas as raízes e a cópia do pacote foram removidas. Não houve instalação em home/cliente real, edição de configuração, serviço, commit ou publicação.

| Cenário independente | Resultado |
| --- | --- |
| Editar `SKILL.md` em `testFault('journal')` antes de `remove` | `apply()` rejeitou; bytes editados permaneceram no destino. |
| Criar destino manual vazio em `testFault('move-boundary')` antes de `install` | `apply()` rejeitou; pasta manual continuou vazia e intacta. |
| Alterar backup após crash em `testFault('backup')` | `recover()` rejeitou; backup alterado, journal e lock permaneceram. |
| Editar destino em `testFault('journal')` antes de `replace` | `apply()` rejeitou; bytes editados permaneceram. |
| Criar `manual.txt` em `testFault('destination')` durante rollback de `install` | Retornou `recovery required`; arquivo externo, journal e lock permaneceram. |
| `COM¹/²/³`, `LPT¹/²/³` com e sem `.txt` | `safeSegment()` rejeitou os 12 casos. |

## Resultado dos achados anteriores

- **R-017-01/P1 — edição tardia:** resolvido no recorte reproduzido. `installer/src/engine.ts:372-393` revalida tipo/hashes antes da troca e verifica o backup após `rename`. `mkdir(dest)` em `:397` não substitui pasta manual criada no limite da operação. A proteção continua limitada contra processo externo malicioso que altere paths durante I/O, como o relatório declara.
- **R-017-02/P1 — backup alterado:** resolvido no recorte reproduzido. `installer/src/engine.ts:209-219` e `:221-270` verificam backups antes do rollback, conferem o resultado e preservam journal/lock quando há divergência. O crash com backup adulterado deixou de declarar recuperação bem-sucedida.
- **R-017-03/P2 — nomes Windows:** resolvido na regra e nos testes locais. `installer/src/model.ts:38-44` rejeita os dígitos sobrescritos; isso não substitui execução no Windows.

## Notas e limites

Sem novo achado bloqueante neste follow-up. O fluxo de cópia de uma skill nova ocorre arquivo a arquivo (`installer/src/engine.ts:200-207`); um crash durante essa cópia pode deixar destino parcial e exigir intervenção manual, porque o processo novo não possui `knownCreated`. Isso é uma limitação de recuperação automática, sem perda externa demonstrada: o código deve preservar journal/lock quando não consegue provar propriedade. Não a interpretar como recuperação automática completa após qualquer crash. Não exercitei exaustivamente disco cheio, queda de energia, junction real, aliases concorrentes ou processos externos maliciosos.

**Parecer `approved_with_notes`** para encaminhar o recorte macOS local corrigido à preparação do HIL 3, preservando as limitações. R-017-01 permanece `rejected` como registro histórico. Este parecer não aceita instalação em cliente real, distribuição, Windows/Linux/Node 26 nem substitui o aceite específico do mantenedor.
