# Catálogo de itens

Este catálogo apresenta os itens fictícios da oficina. O [Inventário](inventory.md) é a fonte única dos dados.

| ID | Item | Quantidade | Status |
| --- | --- | --- | --- |
| TOOL-01 | Furadeira | 2 | disponível |
| TOOL-02 | Serra circular | 1 | em manutenção |
| TOOL-03 | Lixadeira | 3 | disponível |

## Como consultar a disponibilidade

- **Disponível:** item com status “disponível” no inventário.
- **Em manutenção:** item com status “em manutenção”; não deve ser tratado como disponível.

A disponibilidade segue o status informado, sem ser deduzida da quantidade. A serra circular (`TOOL-02`) tem quantidade 1 e está **em manutenção**. Uma quantidade positiva não altera esse status.
