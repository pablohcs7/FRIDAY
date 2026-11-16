# FRIDAY-017 — revisão independente R-017-01

> **Parecer:** `rejected` para encaminhamento ao HIL 3 no estado atual.
>
> **Data:** 12/11/2026 · **Contexto:** revisão independente do autor do CLI.

## Recorte e método

Li o pedido de revisão, a proposta HIL 2, o relatório, o dossiê, `package.json`, lock, catálogo, fontes e testes do instalador. Conferi as afirmações principais contra o código e repeti typecheck, build, 15 testes e hashes do dossiê. Reproduções adicionais usaram exclusivamente raízes criadas por `mkdtemp` em `os.tmpdir()` e removidas em `finally`. Não instalei skills em home ou cliente real, não editei configurações de clientes, não iniciei serviço, não fiz commit nem publiquei.

Ambiente observado: macOS arm64, Node v24.14.0, pnpm 12.4.1. Comandos de `installer/`: `pnpm run typecheck`, `pnpm run build`, `pnpm run test`. Da raiz: `shasum -a 256 -c docs/validation/evidence/FRIDAY-017-installer-cli/hashes.txt`. Todos passaram: catálogo 19 skills/cinco bundles/1.481.197 bytes, 15/15 testes e nove hashes `OK`. Os scripts de reprodução foram executados com `node --input-type=module` e importaram `installer/dist/engine.js` ou `model.js`; não foram adicionados à suíte. `pnpm install`, audit e smoke de distribuição não foram repetidos; suas transcrições foram lidas, e os hashes locais conferiram.

## Achados

### R-017-01 — P1: edição posterior à revalidação é apagada por `remove`

`installer/src/engine.ts:302-305` revalida a prévia uma vez sob lock; `installer/src/engine.ts:322-335` grava o journal e renomeia o destino sem revalidar o conteúdo imediatamente antes da troca. Em raiz temporária, instalei `friday-triage` para Codex, preparei `remove` e usei `testFault('journal')` para substituir `SKILL.md` por `manual edit after revalidation\n`. `apply()` retornou sucesso e o arquivo editado desapareceu (`removedModifiedFile:true`). Isso contraria a proteção de arquivo modificado e a exigência de falha segura quando o destino muda entre prévia e escrita. O lock só coordena instâncias do instalador, não editores/processos externos. A mesma janela permite trocar uma pasta vazia criada manualmente após a revalidação: `install` retornou sucesso e a substituiu. Corrigir com conferência de tipo, propriedade e hashes imediatamente antes de cada operação e sem substituir destino criado após o plano; adicionar teste de corrida em temporário.

### R-017-02 — P1: recuperação aceita backup alterado e deixa estado incoerente

`installer/src/engine.ts:196-202` restaura o backup por `rename` sem comparar seus hashes com `oldState`; `installer/src/engine.ts:211-225` valida apenas os bytes do arquivo de estado. Em raiz temporária, instalei `friday-triage`, encerrei um processo filho com código 77 em `testFault('backup')` durante `remove`, alterei `txn-*/backup/codex/friday-triage/SKILL.md` para `edited backup\n` e chamei `recover()`. Resultado: `incomplete transaction rolled back` e `restoredModified:true`. O estado preservou o hash antigo, portanto a recuperação declarou sucesso com arquivo gerenciado divergente. Conferir o backup contra o estado anterior antes de restaurar e validar o conjunto restaurado antes de limpar journal/lock; divergência deve exigir revisão manual. Adicionar teste de backup adulterado após crash.

### R-017-03 — P2 para portabilidade futura: nomes reservados Windows incompletos

`installer/src/model.ts:33-42` rejeita `COM1`/`LPT1`, mas aceita `COM¹`, `COM²`, `COM³`, `LPT¹`, `LPT²` e `LPT³` (seis resultados `accepted` em `safeSegment()` no macOS). Esses nomes também são reservados no Windows. A lacuna afeta a alegação de rejeição de nomes Windows no gerador e no contrato, embora o catálogo atual não contenha esses nomes e Windows continue sem execução. Completar a regra e testar os nomes antes da matriz Windows.

## Parecer e limites

O código suporta a existência dos cinco comandos, a geração local do catálogo, a cópia de payload com hashes, os guardas básicos de manual/modificado/extra e os cenários de rollback presentes nos 15 testes. O relatório identifica corretamente que Windows/Linux, Node 26, Claude real, energia/disco cheio e distribuição estão sem prova. As afirmações de proteção contra mudança entre prévia e escrita e de reconciliação segura do backup precisam ser qualificadas ou corrigidas: as duas reproduções P1 falharam nesses contratos.

**Parecer `rejected`** para HIL 3 no recorte atual. Reexecutar revisão independente dos achados após correção, com testes que cubram ambas as janelas. Este parecer não é decisão de aceite do mantenedor nem validação de Windows/Linux ou de instalação real.
