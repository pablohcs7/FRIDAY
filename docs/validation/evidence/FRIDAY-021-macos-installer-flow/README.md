# FRIDAY-021 — evidência do fluxo macOS

- `typecheck.txt`, `build.txt`, `test.txt`: saídas reais dos três comandos `pnpm run` em `installer/`; códigos 0 registrados na execução. O teste Node concluiu 27/27.
- `compiled-flow.json`: 21 checks e 29 invocações do pacote compilado com `argv`, código, stdout/stderr saneados, hashes do pacote/payload/notices e de preservação. Emitido por `python3 installer/test/platform-matrix-smoke.py --package <PACKAGE> --node-bin <NODE_BIN>` no macOS arm64/Node 24.14.0.
- `wizard-normal.txt` e `wizard-no-color.txt`: `python3 installer/test/wizard-pty.py` em modo normal e `NO_COLOR=1`, com 13 linhas `PASS` em cada execução.

O pacote e as raízes consumidoras eram temporários e foram removidos após a conferência. Os caminhos pessoais do JSON foram substituídos por marcadores. [Relatório](../../FRIDAY-021-macos-installer-flow.md).
