# FRIDAY-017 — revisão independente R-017-03

> **Parecer:** `approved_with_notes` para a correção de cópia parcial no recorte local observado.
>
> **Data:** 12/11/2026 · **Contexto:** revisão posterior a R-017-02 e ao HIL-017-ACCEPT-001; este revisor não implementou a mudança.

## Escopo e ambiente

Li o pedido de revisão, R-017-02, o aceite, `installer/src/engine.ts`, os quatro testes novos em `installer/test/installer.test.mjs`, o relatório e as evidências atuais. Ambiente: macOS arm64, Node v24.14.0, pnpm 12.4.1. De `installer/`, executei `pnpm run typecheck`, `pnpm run build` e `pnpm run test`: saídas zero, com **24/24 testes**. Da raiz, `shasum -a 256 -c docs/validation/evidence/FRIDAY-017-installer-cli/hashes-partial-copy.txt` conferiu **9/9 hashes** antes do rebuild. O build recriou somente `dist/`, que é ignorado pelo Git.

Executei também `node --input-type=module` de `installer/`, importando `dist/engine.js` e criando cada alvo com `mkdtemp` sob `os.tmpdir()`. Um processo filho encerrou com código 77 em `testFault('copy-file')`; a seguir, chamei `recover()` no caminho canônico. Cada raiz foi removida em `finally`. Um primeiro ensaio do caso de bytes parciais terminou com `EISDIR` por escolher um diretório no script de revisão; corrigi a seleção para um arquivo regular e repeti o ensaio, que passou. Essa falha do script não foi uma falha do instalador.

| Reprodução própria | Resultado observado |
| --- | --- |
| Crash após primeiro arquivo, marcador e arquivos intactos | `recover()` retornou `incomplete transaction rolled back`; destino removido e journal/lock limpos. |
| Mesmo crash, token do marcador alterado | Recuperação recusada com `manual review`; journal/lock preservados. |
| Mesmo crash, bytes de um arquivo copiado alterados | Recuperação recusada com `manual review`; journal/lock preservados. |
| Mesmo crash, symlink externo acrescentado ao destino | `unsupported destination entry`; journal/lock preservados. O link não foi seguido. |

Os testes existentes exercitam ainda `replace` com backup verificado e restauração dos bytes/estado anteriores, arquivo externo e diretório externo vazio. Não repeti o caso `replace` com uma reprodução própria: conferi as asserções do teste em `installer/test/installer.test.mjs:354-380` e seu resultado na suíte. Nenhuma skill foi instalada em cliente ou home real; não alterei configurações, serviços, dependências, arquivos fonte, commits ou publicação.

## Achados e limites

- **Sem achado bloqueante no recorte examinado.** `installer/src/engine.ts:438-443` cria o destino de modo exclusivo, marca a transação antes do primeiro arquivo, verifica cada cópia e retira o marcador antes da conferência final. `:222-237` exige token correto e que os arquivos presentes pertençam ao manifesto e tenham os hashes esperados; `:56-81` detecta também diretórios extras vazios. `:270-310` valida antes de remover a pasta parcial ou restaurar o backup; `:366-368` limpa journal/lock somente após recuperação bem-sucedida.
- **Nota de limite, sem severidade bloqueante:** a janela entre `mkdir(dest)` e a gravação do marcador em `installer/src/engine.ts:438-441` continua sem prova de propriedade após crash. Um arquivo com bytes incompletos também não passa na validação em `:222-237`. Nesses casos a recuperação exige revisão manual e conserva journal/lock, como declara `docs/validation/FRIDAY-017-installer-cli.md` na seção “Correção posterior: cópia parcial após crash”.
- **Nota de cobertura, sem severidade bloqueante:** `installer/test/installer.test.mjs:311-380` simula término do processo após o primeiro arquivo completo; não injeta interrupção no meio de `copyFile`. A reprodução própria com bytes alterados confirma a recusa dessa condição, sem provar comportamento sob queda de energia ou disco cheio. Windows/Linux, Node 26, outros filesystems, concorrência adversarial e uso em clientes reais permanecem sem validação prática.

**Veredito `approved_with_notes`:** a correção atende ao pedido de recuperação conservadora para cópias parciais comprovadas no macOS/Node 24 e preserva conteúdo divergente para revisão manual. R-017-01 e R-017-02 permanecem pareceres históricos; este parecer não amplia o aceite HIL-017-ACCEPT-001 nem autoriza instalação real, commit, push ou distribuição.
