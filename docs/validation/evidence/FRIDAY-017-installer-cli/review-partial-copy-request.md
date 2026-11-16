# FRIDAY-017 — pedido de revisão do rollback de cópia parcial

> **Estado:** revisão independente R-017-03 concluída com `approved_with_notes`. [Parecer](review-independent-03.md).

Após [R-017-02](review-independent-02.md), o mantenedor pediu resolver a nota de recuperação quando um crash interrompe a cópia arquivo a arquivo. Revisar `installer/src/engine.ts`, os quatro testes acrescentados em `installer/test/installer.test.mjs`, [relatório](../../FRIDAY-017-installer-cli.md) e [hashes atuais](hashes-partial-copy.txt) em contexto que não implementou a correção. Preservar R-017-01 e R-017-02 como pareceres históricos.

Prioridades: marcador gravado antes do primeiro arquivo, validação de token e hashes, rejeição de arquivo/diretório externo, `create` e `replace` após crash, janela entre `mkdir` e marcador, arquivo parcialmente gravado, symlink/escape e limpeza de journal/lock. Verificar se o código e a documentação limitam corretamente a recuperação automática ao que pode ser provado. Reproduções mutantes somente em raízes temporárias próprias; registrar ambiente/comandos/efeitos, severidade e parecer `approved`, `approved_with_notes`, `rejected` ou `blocked`.

Não instalar em clientes reais, alterar configurações, iniciar serviço, fazer commit ou publicar. Windows/Linux/Node 26, queda de energia, disco cheio e distribuição continuam sem prova nesta tarefa. O parecer R-017-02 não cobre esta mudança posterior.
