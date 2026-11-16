# Follow-up R-017-menu-02

Revise em leitura independente as correções dos achados de [R-017-menu-01](review-independent-01.md). Verifique `installer/src/cli.ts`, `installer/src/wizard.ts`, `installer/test/wizard-pty.py`, o [relatório](../../FRIDAY-017-interactive-menu.md) e as transcrições desta pasta.

Confirme por reprodução própria em raízes temporárias que uma mudança entre prévia e `s` não é aplicada e que Ctrl-C termina de modo controlado. Confirme se a comparação do plano e dos bytes de estado cobre diferenças relevantes e não quebra comandos por flags/JSON. Avalie se a ressalva `update` está descrita com precisão. Registre achados priorizados, checks, limites e parecer em `review-independent-02.md` nesta pasta. Não edite código, produtos ou evidência existente; não instale em clientes reais, não faça commit/push/publicação.
