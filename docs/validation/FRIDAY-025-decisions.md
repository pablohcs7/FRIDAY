# FRIDAY-025 — decisões de processo, produto e execução

> 01/12/2026 · Decisão do mantenedor: “pode implementar”, em resposta ao [pacote FRIDAY-025](../specs/FRIDAY-025-structured-user-questions.md) e ao [plano ativo](../plans/active/FRIDAY-025-structured-user-questions.md). A pergunta estruturada HIL 0 anterior não recebeu resposta pela ferramenta; este texto posterior e explícito autoriza a proposta apresentada.

## Escopo aprovado

| ID | Gate | Conteúdo aprovado |
| --- | --- | --- |
| HIL-025-LEVEL-001 | HIL 0 | Nível `complete` recomendado para a mudança do contrato público e dos dois adapters. |
| HIL-025-PRODUCT-001 | HIL 1 | As seis regras de produto do pacote: contexto antes da escolha, opção recomendada primeiro, alternativas e resposta livre quando disponíveis, pergunta aberta apropriada, fallback textual, nenhuma aprovação presumida e preservação de autorização válida. Aplicação a decisões com opções claras nas skills e gates HIL. |
| HIL-025-EXEC-001 | HIL 2 | Referência HIL canônica, cópias locais, instrução curta nas 38 entradas, documentação e validação proporcional; sem mudar gates, IDs, cliente, JSON ou instalador. Revisão independente e HIL 3 permanecem separados. |
| HIL-025-CHANGE-001 | Exceção de produto/execução | Após testar o piloto, o mantenedor esclareceu: “quando houverem perguntas a ser respondidas precisa ser chamado a funçao em que abre uma caixinha de perguntas para o usuário, isso nao esta acontecendo”. Para toda pergunta que requer resposta do usuário, chamar a ferramenta nativa de pergunta se estiver disponível e adequada, inclusive em perguntas abertas com campo livre. O fallback textual permanece somente quando a ferramenta não está exposta ou é inadequada. Esta frase não autoriza instalação no Inventory. |

O mantenedor pediu a regra em 01/12/2026 e, após ler a proposta e a pergunta HIL 0, respondeu “pode implementar”. A resposta aprova o caminho recomendado dentro do escopo apresentado, sem autorizar instalação em cliente real, commit, push, publicação, configuração externa ou serviços pagos. Não usar uma opção pré-selecionada da pergunta anterior como fundamento desta decisão.

## Fontes apresentadas

- `docs/specs/FRIDAY-025-structured-user-questions.md` SHA-256 `cca39e9a9efa2e356230f12d88270b05f99d07c278bdf9d17c4e56f8ed736b81` antes da decisão.
- `docs/plans/active/FRIDAY-025-structured-user-questions.md` SHA-256 `d7fbf2ba2a5c021e2c1a2ceba0d597dd850dbc4aff07d1b6c0dfaa35622abbe3` antes da decisão.

Os detalhes editoriais dentro desse contrato podem ser resolvidos na execução. Uma mudança material de escopo, gate, autorização ou dependência de ferramenta específica exige novo HIL para a parte afetada.

A decisão HIL-025-CHANGE-001 altera a preferência anterior para perguntas abertas: quando houver campo livre nativo adequado, ele também deve ser chamado. A condição de disponibilidade real, os gates e a proibição de consentimento presumido permanecem. A observação de que o Inventory ainda contém payload anterior é um fato técnico separado, não uma aprovação de instalação.

O reteste posterior no Codex/Orca mostrou `request_user_input_async` retornando `accepted:true` antes de uma resposta, seguido de mensagem final; o mantenedor informou que a caixa sumiu nesse momento. O refinamento de execução considera a ferramenta inadequada quando a sessão não consegue manter o formulário respondível até a submissão. Aguardar com mecanismo do host, quando disponível, ou usar o fallback textual já aprovado não muda gates, autorização nem a condição original de adequação da ferramenta. Esta observação não é decisão humana sobre o produto Inventory.
