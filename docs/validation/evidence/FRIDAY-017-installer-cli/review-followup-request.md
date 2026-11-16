# FRIDAY-017 — follow-up independente de R-017-01

> **Estado:** follow-up R-017-02 concluído com `approved_with_notes`; R-017-01 permanece `rejected` no histórico. [Parecer](review-independent-02.md).

Revisar em contexto que não escreveu as correções, comparando [R-017-01](review-independent-01.md) com `installer/src/engine.ts`, `installer/src/model.ts`, os novos testes em `installer/test/installer.test.mjs`, o [relatório](../../FRIDAY-017-installer-cli.md) e [hashes atuais](hashes-after-fixes.txt). Não modificar o parecer original.

Reproduzir em raízes temporárias: (1) editar `SKILL.md` após a revalidação e confirmar que `remove` não declara sucesso nem perde os bytes; (2) criar pasta manual vazia no último instante e confirmar que `install` não a substitui; (3) alterar backup após crash em `testFault('backup')` e confirmar que `recover()` recusa sucesso e preserva backup/journal/lock; (4) testar `COM¹/²/³` e `LPT¹/²/³`, com extensões. Conferir também que mudanças tardias durante `replace` e rollback não apagam conteúdo externo e que o código não declara uma garantia maior que a evidência.

O autor repetiu typecheck, build e 20 testes; [saídas](README.md). Se o follow-up for somente leitura, declarar que não repetiu comandos. Registrar achados com severidade, arquivo/linha e resultado `approved`, `approved_with_notes`, `rejected` ou `blocked`. Windows/Linux/Node 26, cliente Claude real, disco cheio, energia e distribuição seguem fora desta prova. Não instalar skills em clientes reais, alterar configurações, fazer commit ou publicar.
