# FRIDAY-017 — aceite HIL 3 do CLI local

> **Status:** HIL-017-ACCEPT-001 aceito pelo mantenedor em 12/11/2026, somente no recorte local observado; revisão posterior R-017-03 `approved_with_notes`.

## Entrega e alcance

O [relatório](FRIDAY-017-installer-cli.md) descreve o pacote privado Node.js/TypeScript em `installer/`, catálogo local de 19 skills/cinco bundles e os comandos `list`, `install`, `update`, `remove` e `doctor`. O recorte exercitado foi macOS arm64, Node 24.14.0 e raízes temporárias. Typecheck, build e 24/24 testes passaram após a última correção; [saídas e hashes atuais](evidence/FRIDAY-017-installer-cli/README.md) estão preservados. Nenhuma skill foi instalada em clientes ou home reais.

R-017-01 rejeitou a primeira versão por perdas de preservação/recuperação e uma lacuna em nomes Windows. [R-017-02](evidence/FRIDAY-017-installer-cli/review-independent-02.md) verificou as correções e emitiu `approved_with_notes` no recorte local. Depois desse parecer, o mantenedor pediu tratar o crash durante cópia entre arquivos; o autor implementou marcador de transação e quatro testes novos. Essa **mudança posterior não recebeu parecer independente**; o [pedido de revisão](evidence/FRIDAY-017-installer-cli/review-partial-copy-request.md) permanece aberto. O aceite abaixo não é apresentado como revisão independente nem elimina essa pendência técnica.

O rollback automático de uma pasta parcial exige marcador com token correto e arquivos/diretórios presentes compatíveis com o manifesto. Bytes parciais de um arquivo, conteúdo externo ou crash antes do marcador exigem revisão manual, com journal/lock preservados. Windows/Linux, Node 26, cliente Claude real, outros filesystems, queda de energia, disco cheio, concorrência por aliases, distribuição e descoberta em clientes reais não foram validados.

## Decisão HIL-017-ACCEPT-001

Após receber a explicação de que o HIL 3 decide o aceite **somente do CLI local no recorte testado**, não autoriza instalação real/release/publicação e de que ainda faltava revisão independente da correção de cópia parcial, o mantenedor respondeu **“aceito pode prosseguir”** em 12/11/2026. Registro essa resposta como aceite do resultado local e dos limites expostos, inclusive a pendência de revisão independente da última correção.

Este aceite não autoriza instalar skills nos clientes reais do mantenedor, fazer commit/push, publicar, distribuir, abrir CI, declarar suporte Windows/Linux/Node 26 ou afirmar que Claude descobriu as skills. O plano FRIDAY-017 permanece ativo para a revisão pendente e seu fechamento documental; o aceite HIL 3 já está registrado e não será solicitado novamente para o mesmo escopo. Uma revisão que encontre bloqueio exigirá correção e reconciliação do estado antes de declarar a tarefa concluída.

## Fechamento técnico posterior ao aceite

A [revisão independente R-017-03](evidence/FRIDAY-017-installer-cli/review-independent-03.md) foi concluída depois do aceite, com parecer `approved_with_notes` e sem achado bloqueante para a correção de cópia parcial no macOS/Node 24. O revisor repetiu typecheck, build, 24 testes, nove hashes e reproduções próprias de crash, marcador/bytes alterados e symlink em temporários. Não repetiu `replace` fora da suíte. As notas sobre crash antes do marcador, bytes incompletos e plataformas não testadas permanecem. O parágrafo anterior documenta o estado no momento do aceite; o [plano](../plans/completed/FRIDAY-017-installer-cli.md) foi arquivado após este parecer, sem ampliar HIL-017-ACCEPT-001.
