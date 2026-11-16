# Evidência de terminal — menu FRIDAY-017

Capturas textuais de sessões reais em pseudo-terminal, geradas por `installer/test/wizard-pty.py` e atualizadas em 16/11/2026 após a melhoria visual, no macOS arm64, Node 24.14.0 e Python 3. As sessões sequenciais reutilizaram projeto e `HOME` temporários para observar o estado instalado; o cenário de mudança da prévia usou outro projeto temporário. Os caminhos foram substituídos por `<TEMP_HOME>` e `<TEMP_PROJECT>` na cópia registrada. As respostas digitadas aparecem após cada pergunta. Não são imagens montadas nem execução em clientes reais.

| Arquivo | Passos observados |
| --- | --- |
| [terminal-install.txt](terminal-install.txt) | Instalar → projeto → Codex e Claude Code → bundle `design` → prévia → confirmar |
| [terminal-cancel.txt](terminal-cancel.txt) | Instalar → skill individual buscada por `triage` → prévia → cancelar |
| [terminal-skill-details.txt](terminal-skill-details.txt) | Buscar `run-tasks` → conferir descrição, dependências, usos condicionais e situação → sair sem escrita |
| [terminal-list.txt](terminal-list.txt) | Listar → projeto → Codex |
| [terminal-update.txt](terminal-update.txt) | Atualizar → projeto → dois clientes → skill gerenciada → confirmar |
| [terminal-interrupt.txt](terminal-interrupt.txt) | Ctrl-C no primeiro prompt → cancelamento explícito, exit 130 |
| [terminal-plan-changed.txt](terminal-plan-changed.txt) | Estado alterado entre prévia e resposta → confirmação rejeitada, exit 3 |
| [terminal-doctor.txt](terminal-doctor.txt) | Diagnosticar → home temporário → Codex |
| [terminal-remove.txt](terminal-remove.txt) | Remover → projeto → dois clientes → skill gerenciada → confirmar |
| [terminal-no-tty.txt](terminal-no-tty.txt) | Chamada sem argumentos fora de TTY → erro acionável |

O cenário de `update` apresenta duas ações `unchanged`: comprova a navegação e o encaminhamento do comando, mas não uma substituição de bytes. A listagem detalhada usa metadados do catálogo e o inventário do destino selecionado; `Requer` lista dependências diretas, enquanto `Pode usar no fluxo` indica integrações condicionais. O script também verificou em disco criação e remoção nos dois destinos temporários, ausência de escrita no home temporário no fluxo de projeto, ausência da skill cancelada, bloqueio da mudança após a prévia e preservação da resposta JSON por flags. O prompt diz `q para sair`; a fixture confere a sequência ANSI vermelha no TTY e ausência do destaque vermelho com `NO_COLOR=1`. O conteúdo bruto do pseudo-terminal foi normalizado apenas para remover `CR`/sequências ANSI e ocultar caminhos temporários; por isso as capturas preservam layout e texto, não as cores. A matriz Windows/Linux, Node 26 e descoberta em clientes reais não foi executada.
