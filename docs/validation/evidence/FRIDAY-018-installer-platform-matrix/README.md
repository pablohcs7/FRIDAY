# FRIDAY-018 — evidência da matriz local

> A [rodada 02](round-02/README.md) complementa os cenários e registros após a [revisão independente 01](review-independent-01.md). Os arquivos abaixo preservam a execução inicial de 25/11/2026 e não foram substituídos.

> 25/11/2026. Os dez arquivos JSON neste diretório foram emitidos pelos scripts `installer/test/platform-matrix-smoke.py` (seis ambientes, 18 checks cada) e `installer/test/platform-matrix-tty.py` (quatro variantes Docker). `exit: 0`/`status` nos checks reproduzem a resposta do CLI; os conflitos e erros esperados têm códigos 3/2. Os testes de menu completos no macOS foram executados por `installer/test/wizard-pty.py` em Node 24.22.3 e 26.13.1, com e sem `NO_COLOR=1`; cada execução concluiu 13/13 cenários.

## Integridade e isolamento

| Artefato temporário | SHA-256 conferido |
| --- | --- |
| `node-v24.22.3-darwin-arm64.tar.gz` | `ff6e17d4874b76d272212b908cc020d6e815fba5a6c7eaaa06add725840307fd` |
| `node-v26.13.1-darwin-arm64.tar.gz` | `aec2514ea1ceb2ba52455e9ec65986f6749a06dd759e5db2a72e6889668c9735` |
| Pacote temporário `dist/catalog.json` | `0276a2fd7f344dd88142561f8730b7af752d952bcaf13cbbffdd12cc52f04555` |

Imagens: índice oficial Node 24 `sha256:873f586f3794f52281bd039bf02c048a0be08fde619338f9941bad1eb6b34530`; Node 26 `sha256:0042e17d232a87a2cd485be1da7900fca4d10a4ad11b29e9285da1d2e54798c9`. Ambos foram executados com `--platform linux/arm64` e `linux/amd64`; as identidades reais de runtime estão em cada JSON. O pacote continha `dist/`, `package.json` e dependências runtime, sem instalação npm no destino. Containers usaram `--network none --read-only --tmpfs /tmp`, `--user`, pacote bind readonly e volume temporário para destino. A variante amd64 foi emulada no Docker Desktop do host arm64.

Os primeiros ensaios de recuperação com crash em um container e `--recover` em outro falharam de forma segura com `lock/journal mismatch; manual review required`; o teste definitivo usa o mesmo container para as duas etapas e passou. O [relatório](../../FRIDAY-018-installer-platform-matrix.md) registra R-018-01 e os limites. Nenhum arquivo de home ou cliente real foi usado como destino.
