# Como consultar e manter o inventário

Este guia se refere aos itens fictícios da oficina. O [Inventário](inventory.md), em `docs/inventory.md`, é a fonte única dos dados. O [Catálogo](catalogue.md), em `docs/catalogue.md`, apresenta os itens para consulta.

## Consultar disponibilidade

1. Localize o item no catálogo pelo ID ou pelo nome.
2. Leia o campo **Status**. “Disponível” identifica um item disponível; “em manutenção” identifica um item em manutenção, que não deve ser tratado como disponível.
3. Confira a quantidade separadamente. Quantidade positiva não determina disponibilidade: a serra circular (`TOOL-02`) tem quantidade 1 e está **em manutenção**.
4. Se catálogo e inventário divergirem, confira o status explícito no inventário e corrija a representação no catálogo. Se faltar informação ou houver um status não esclarecido na fonte, esclareça o dado antes de alterá-lo; não deduza disponibilidade pela quantidade.

## Atualizar quantidade ou status

1. Abra `docs/inventory.md` e localize a linha pelo **ID** estável do item.
2. Altere a **Quantidade** quando esse dado precisar de atualização, preservando ID, nome e os demais campos que não precisem mudar.
3. Atualize o **Status** explicitamente quando houver uma mudança nessa informação. Uma alteração de quantidade não muda o status automaticamente e não transforma um item em manutenção em disponível.
4. Confira os quatro campos da linha: ID, Item, Quantidade e Status. Conserve o mesmo ID nas atualizações posteriores.
5. Atualize manualmente o catálogo e confira a correspondência com o inventário, conforme a seção abaixo.

## Acrescentar um item com ID estável

1. Consulte os IDs já existentes no inventário e escolha um **ID único, ainda não usado**. Não renumere nem altere os IDs dos outros itens.
2. Acrescente uma linha à tabela de `docs/inventory.md`, preenchendo **ID**, **Item**, **Quantidade** e **Status**. Informe o nome e o status explicitamente; não escolha o status apenas pela quantidade.
3. Confira se o ID aparece uma única vez e se os quatro campos estão preenchidos com os dados do novo item.
4. Mantenha esse mesmo ID ao atualizar o item no futuro.
5. Inclua o novo registro no catálogo e faça a conferência de consistência abaixo.

## Manter o catálogo consistente

Após uma alteração no inventário, atualize `docs/catalogue.md` manualmente. Não há sincronização automática.

- Compare os documentos pelo ID e reflita no catálogo os nomes, quantidades e status da fonte, incluindo os novos itens.
- Preserve os IDs e a ordem dos registros do inventário; confira se todos os itens aparecem uma única vez no catálogo, sem registros extras.
- Confira novamente a disponibilidade pelo status explícito. Um item em manutenção deve continuar identificado como em manutenção, mesmo com quantidade positiva.

As instruções descrevem a manutenção futura. Os dados atuais continuam sendo os três registros fictícios informados no inventário.
