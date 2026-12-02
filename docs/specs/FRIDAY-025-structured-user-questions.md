# FRIDAY-025 — proposta de contrato para perguntas estruturadas

> **Estado:** HIL 0/1/2 aprovados para o escopo apresentado; implementação em andamento
>
> **Data:** 01/12/2026

[HIL 0/1/2](../validation/FRIDAY-025-decisions.md) aprovaram o pacote original. As seções de produto abaixo exercem o papel de PRD para esta mudança instrucional; estratégia de adapter, verificação e tarefas exercem o papel de TechSpec/plano de execução. Nenhum app ou API executável é introduzido.

## Fatos observados

- [HIL core](../../skills/core/references/hil.md) já exige pacote concreto antes da pergunta, preserva autorização válida e rejeita silêncio como consentimento. Sua frase “Use an available native question tool or clear text” não determina quando usar caixa de seleção nem o formato das opções.
- As 19 entradas Codex e 19 Claude Code dizem “Use an available native tool for questions and progress, or text with IDs and artifacts”. A referência HIL é copiada nas 38 árvores. O contrato de triagem recomenda nível e alternativas; os gates de fluxo/HIL dependem de resposta humana.
- Nesta sessão Codex, há ferramenta nativa de pergunta com opções e resposta livre. A disponibilidade é da superfície atual e pode mudar por modo. Não houve execução de Claude Code nesta tarefa; documentação oficial da [Anthropic sobre permissões em modo plan](https://code.claude.com/docs/en/agent-sdk/permissions) menciona `AskUserQuestion`, mas isso não comprova disponibilidade ou formato em uma sessão específica.
- A validação FRIDAY-008 aceitou somente seu recorte documental Codex e adiou Claude. A presença de adapters e a instalação local no Inventory não provam que uma pergunta estruturada foi apresentada por qualquer um dos clientes.

## Contrato de produto proposto

1. **Antes da pergunta:** apresentar objetivo, escopo, efeitos e limites das alternativas, com recomendação justificada. Quando o espaço do formulário for curto, deixar esse contexto no texto imediatamente anterior e usar a ferramenta para a pergunta objetiva.
2. **Decisão com opções claras:** usar a ferramenta nativa de pergunta estruturada **se ela estiver disponível e adequada naquele cliente/modo**. Mostrar primeiro a opção recomendada e marcá-la como recomendada; incluir alternativas relevantes com consequências breves. Preservar resposta livre ou “outra opção” quando o host permitir.
3. **Pergunta aberta:** se o cliente expuser uma ferramenta nativa adequada com campo livre, chamá-la para receber a resposta, sem inventar alternativas. Agrupar perguntas apenas quando isso facilitar uma decisão consciente.
4. **Fallback:** usar texto claro somente quando a ferramenta nativa não estiver disponível ou não servir à pergunta; para escolhas, identificar opções e recomendação. Registrar a limitação quando ela afetar evidência ou continuidade. Não simular caixa de seleção nem alegar que foi exibida.
5. **Autoridade:** opção pré-selecionada, falta de resposta, timeout, fechamento do formulário, teste aprovado ou parecer favorável não são decisão. Continuar trabalho independente, mas manter trabalho dependente em `waiting_hil` até resposta explícita. Uma resposta livre pode propor outro escopo e exigir revisão do pacote.
6. **Autorização anterior:** se já existe decisão válida para conteúdo e escopo idênticos, não repetir gate só para usar o novo formato.

Aplicar esse contrato a HIL 0/1/2/3, hipótese/brief, resolução de achados, exceções, qualificações e outras decisões das skills. Mensagens de progresso e tarefas que não requerem resposta não acionam a ferramenta.

**Correção HIL-025-CHANGE-001:** a preferência por ferramenta nativa agora também cobre perguntas abertas que requerem resposta, quando houver campo livre adequado. A pergunta continua aberta; não transformar o campo livre em escolha artificial. A decisão e a observação do piloto estão em [FRIDAY-025-decisions](../validation/FRIDAY-025-decisions.md).

## Estratégia de adapter proposta

| Local | Mudança após HIL 2 | Limite |
| --- | --- | --- |
| `skills/core/references/hil.md` | Regra canônica detalhada e relação com gates/consentimento. | Sem nome de ferramenta de cliente. |
| 38 cópias `references/hil.md` | Reconciliar conteúdo com links locais válidos. | Preservar IDs, notices e semântica. |
| 19 `SKILL.md` Codex | Instrução curta de preferência por seleção estruturada quando disponível, com fallback; remeter à referência HIL para decisões. | Não prometer ferramenta em todo modo. |
| 19 `SKILL.md` Claude Code | Mesmo contrato em linguagem portável, respeitando ferramenta realmente exposta na sessão. | Sem alegar validação Claude Code. |
| Docs de uso/validação | Exemplo de pergunta com recomendação e resposta livre; matriz de evidência por cliente. | Exemplo não é teste de host. |

## Verificação e evidência propostas

- Estática: 38 entradas contêm a regra curta; 38 referências HIL mantêm paridade semântica e links locais; catálogos/IDs/notices permanecem íntegros; nenhuma configuração de cliente é criada.
- Cenários documentais: HIL com três opções e recomendação primeiro; resposta livre divergente; pergunta aberta; host sem ferramenta; opção pré-selecionada sem envio; autorização anterior válida. Confirmar `waiting_hil` onde faltar decisão.
- Execução de cliente: se autorizada e acessível, observar a ferramenta de Codex em uma sessão real, com versão/superfície e registro saneado. Claude Code permanece `not run` até sessão própria. Teste local de conteúdo não valida UI nem descoberta em ambos.
- Revisão independente de semântica e paridade antes do pacote HIL 3; aceite humano final separado.

## Rastreabilidade da execução

| Unidade | Critérios do produto | Saída e dependência | Estado |
| --- | --- | --- | --- |
| T1 — contrato | Contexto, escolha, abertura, fallback e autoridade | Referência HIL canônica; depende de HIL 2. | Implementada; revisão pendente. |
| T2 — adapters | Regra legível em toda skill; recursos locais equivalentes | 38 entradas e 38 cópias HIL; depende de T1. | Implementada; revisão pendente. |
| T3 — documentação e checks | Exemplo público e evidência sem exagero | README EN/PT-BR, checks de paridade, build/testes, relatório; depende de T2. | Implementada; revisão pendente. |
| T4 — revisão e aceite | Semântica e claims examinados em contexto independente | Parecer novo, correções se houver e HIL 3; depende de T3. | Pendente. |

## Decisões preparadas

**HIL 0 — nível.** Recomendo `complete`: a mudança afeta o contrato público de decisão, 38 entradas, 38 referências e comportamento dependente de host. `lean` reduziria o pacote e a análise de cliente, com maior risco de inconsistência; `concept-design` acrescentaria lentes de conceito sem sinais suficientes neste inventário. A direção de produto do pedido já é explícita, mas o contrato acima precisa de confirmação antes de ser tratado como HIL 1.

**HIL 1 — produto.** Confirmar as seis regras acima, sem alterar gate ou transformar default em consentimento. Alternativa material: limitar a preferência somente aos gates HIL, deixando demais decisões das skills com o comportamento atual. Recomendo aplicar a toda decisão com opções claras.

**HIL 2 — execução.** Recomendo referência HIL canônica + instrução curta em todas as entradas + cópias locais e verificação proporcional. Alternativa: mudar só a referência HIL; menos arquivos, mas outras skills podem não carregá-la ao perguntar. Não há implementação antes da decisão.

Nenhum desses gates autoriza commit, push, publicação, instalação em cliente real ou configuração externa.
