# R-015-01 — revisão independente

**Veredito original:** `rejected`. Dispatch Orca `ctx_1cd03d30162f`, run `run_9ad4db2064c4`, outcome operacional `succeeded`; 1 contexto/1 turno do limite FRIDAY-015 de 2 contextos/4 turnos. Revisão somente leitura: sem pnpm/Jest/AVD/Metro/Gradle ou edição. O revisor inspecionou instruções, proposta/plano/relatório/evidências, fixture, core, cinco contratos, dez adapters e PNGs; relatou `git status`, `git diff --check`, hashes, paridade e inspeção visual com exit 0.

Achados originais preservados:

- **P2:** `src/tasks.ts` mantinha Promise SQLite rejeitada no cache; falha transitória impedia “Tentar novamente” até reiniciar processo.
- **P2 documental:** `EXECUTION-STATE.md` e `skills/README.md` ainda afirmavam HIL 2 pendente/ausência de prova Android; trecho do estado estava em português apesar da regra de inglês.
- **P3:** respostas assíncronas fora de ordem no filtro podiam exibir tarefas da seleção anterior.
- **P3:** erro de leitura do detalhe mostrava simultaneamente “Tarefa não encontrada” e alerta de falha.

O revisor conferiu os três hashes PNG, mas observou que capturas estáticas não comprovam sozinhas force-stop/relaunch, teclado, criação ou diálogo. A prova nativa depende do relato do autor; um registro de interação sanitizado foi acrescentado. O parecer também confirmou parâmetros SQL, paridade de perfis/catálogos e roteamento em dez contratos, proveniência e limites iOS/Claude.

Tratamento após parecer: Promise rejeitada invalidada e teste de retry; filtro com identificador de solicitação/cleanup; erro de detalhe corrigido; estado atual/skills README alinhados e seções atuais do EXECUTION-STATE em inglês. Frozen install, peers/Expo check, strict TypeScript, 4 testes e export Android passaram. Follow-up read-only solicitado separadamente; não editar este veredito histórico.
