# Evidências — FRIDAY-012

Recorte sanitizado de execução em 08/11/2026. [Relatório](../../FRIDAY-012-web-profile.md), [autorização](authorization.json), [combinação executada](execution.json), [testes](test-results.json), [fontes e hashes](source-inventory.json), [paridade](static-checks.json) e [Orca](orca-inspection.json).

Os logs .txt são saída real de comandos, removendo ANSI, caminhos pessoais, PIDs e espaços/finais de linha de apresentação, substituídos por marcadores. Não são transcrições integrais ou comandos de instalação do kit. Logs brutos, traces, recibos/processos/abas/sessões ficam fora do Git.

Preservados: falhas TypeScript propostas, tentativa insuficiente com tipos Node novos, primeira suíte 14/16, falha de tsc em cópia limpa antes do typegen e sequência final limpa com exit 0/16 testes. O resumo JSON contém títulos, statuses e mensagens dos resultados reais. Tests com rede abortada demonstram reação da UI; o retry e os testes HTTP usam o handler real local, sem backend externo.

Screenshots Playwright vêm da cópia limpa final; nomes identificam viewport/estado. A revisão R-01 emitiu `approved_with_notes`, sem achados bloqueantes. Seu parecer integral e JSON estão preservados em [review-R-01.md](review-R-01.md) e [review-R-01-evidence.json](review-R-01-evidence.json); os hashes constam do manifesto final. A nota R01-N01 aponta duas capturas feitas antes de a transição terminar. Quatro screenshots adicionais, após estabilizar o diálogo em 390×844 e 1440×900, foram geradas e inspecionadas pelo revisor e estão na pasta `screenshots/`. Elas completam a evidência, sem alterar fontes nem reabrir a revisão.

Capturas estabilizadas: [modal desktop](screenshots/review-R-01-desktop-modal-settled.png), [sucesso desktop](screenshots/review-R-01-desktop-success-settled.png), [modal mobile](screenshots/review-R-01-mobile-modal-settled.png) e [sucesso mobile](screenshots/review-R-01-mobile-success-settled.png).

As duas imagens Orca cobrem vazio/modal antes do refinamento da tabela; não são prova de todo gesto ou do estado final de rolagem. Aparência provisória; as inspeções do agente/revisor não substituem aceite visual humano.

Source-inventory contém 472 arquivos core/adapters e 22 fontes da fixture, incluindo lock e aviso Next. Gerados next-env, .next, node_modules e resultados brutos não são fontes versionáveis. A cópia limpa final manteve os bytes dessas 22 fontes. O aviso MIT Next na fixture conserva seus bytes integrais; o check padrão de whitespace passou, sem normalizar o aviso.

Revisão R-01 concluída (1 contexto/1 turno de 2/4 autorizados), worker succeeded/exited/released. Parecer `approved_with_notes`. O HIL 3 foi aprovado em 10/11/2026; consulte o [registro de aceite](../../FRIDAY-012-acceptance.md). A aceitação segue os limites do relatório. Sem Claude, outras plataformas/perfis, instalador, runtime de checkpoint, serviços externos ou release. Orçamentos de avaliação FRIDAY-008 não foram reutilizados.
