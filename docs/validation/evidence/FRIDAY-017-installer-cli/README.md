# Evidências FRIDAY-017

Arquivos textuais de 12/11/2026, gerados no macOS arm64 com Node 24.14.0/pnpm 12.4.1. [Relatório](../../FRIDAY-017-installer-cli.md) separa os resultados do autor, as falhas intermediárias e os limites. Nenhum teste escreveu em cliente ou home real.

| Arquivo | Conteúdo |
| --- | --- |
| `install-offline.txt` | Reinstalação frozen/offline com scripts desabilitados e cache local. |
| `typecheck.txt` | TypeScript estrito. |
| `build.txt` | Compilação e geração do catálogo/payload. |
| `test.txt` | 15 testes Node, todos passaram. |
| `audit.json` | Consulta `pnpm audit --prod`; zero advisories na data. |
| `hashes.txt` | SHA-256 dos artefatos e transcrições acima; `dist/` é gerado e não versionado. |
| `review-request.md` | Escopo da revisão independente. |
| `review-independent-01.md` | R-017-01: três achados, duas reproduções P1 e parecer `rejected`. |
| `typecheck-after-fixes.txt`, `build-after-fixes.txt`, `test-after-fixes.txt` | Rerun do autor após as correções: typecheck/build e 20/20 testes. |
| `hashes-after-fixes.txt` | SHA-256 do lock, catálogo, compilado atual e rerun; não substitui o manifesto histórico. |
| `review-followup-request.md` | Escopo da nova revisão independente dos achados R-017-01. |
| `review-independent-02.md` | Follow-up independente: reproduções das correções e parecer `approved_with_notes`. |
| `typecheck-partial-copy.txt`, `build-partial-copy.txt`, `test-partial-copy.txt` | Checks do autor após o marcador de cópia parcial: typecheck, build e 24/24 testes. |
| `hashes-partial-copy.txt` | Hashes do compilado e das saídas atuais; preserva os manifestos históricos. |
| `review-partial-copy-request.md` | Escopo da revisão independente da mudança posterior a R-017-02. |
| `review-independent-03.md` | Revisão independente da cópia parcial, `approved_with_notes` sem bloqueio no recorte local. |

Comandos foram executados de `installer/`: `pnpm install --offline --frozen-lockfile --ignore-scripts`, `pnpm run typecheck`, `pnpm run build`, `pnpm run test` e `pnpm audit --prod --json`. Os testes criaram/removeram raízes temporárias. A primeira instalação online do lock usou o registry npm configurado; volume e redirects efetivos não foram medidos em nível de pacote.

O [manifesto inicial](hashes.txt) permanece como checkpoint histórico de R-017-01. O [manifesto após os primeiros ajustes](hashes-after-fixes.txt) preserva o estado revisado por R-017-02. `dist/` é gerado e ignorado; esses hashes históricos já não descrevem o compilado atual. O lock e o catálogo autoral não mudaram.

**Atualização após R-017-02:** o compilado foi reconstruído para o rollback de cópia parcial. [Hashes-partial-copy.txt](hashes-partial-copy.txt) descreve o compilado atual e 24 testes; os dois manifestos anteriores continuam como checkpoints históricos. [R-017-03](review-independent-03.md) revisou esta mudança e emitiu `approved_with_notes` no recorte local.
