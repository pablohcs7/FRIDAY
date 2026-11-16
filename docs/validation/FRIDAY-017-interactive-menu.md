# FRIDAY-017 — menu interativo do instalador

**Estado:** HIL-017-MENU-ACCEPT-001 aceitou a versão atual no recorte local observado em 16/11/2026. A primeira revisão independente rejeitou a extensão; as correções de lógica receberam follow-up `approved_with_notes`, sem bloqueio. Os refinamentos posteriores de apresentação foram revistos pelo autor e exercitados em PTY. O HIL-017-ACCEPT-001 anterior cobre o CLI antes do menu.

Em 16/11/2026, após o mantenedor experimentar o fluxo e pedir melhoria visual, a apresentação TTY passou a mostrar etapas numeradas, escolhas confirmadas, resumo da operação e mudanças legíveis na prévia. Cores são usadas apenas em TTY quando `NO_COLOR` não está definido. A ordem, os números das opções, as regras de confirmação e o motor não mudaram. As transcrições foram atualizadas nessa data; typecheck, build, 24 testes Node e dez cenários PTY/flags passaram novamente. A mesma fixture passou com `NO_COLOR=1`, conferindo ausência das cores do menu. O parecer R-017-menu-02 precede este ajuste visual; a revisão final desse ajuste é do autor.

Ainda em 16/11/2026, o mantenedor pediu trocar `q cancela` e destacar a saída em vermelho. Os prompts passaram a mostrar `q para sair` em vermelho no TTY; em `NO_COLOR=1`, a mesma frase aparece sem cor. Typecheck, build e 24 testes Node passaram; os dez cenários PTY/flags passaram tanto com cor quanto com `NO_COLOR=1`. As transcrições foram atualizadas. Nenhuma regra de seleção ou aplicação mudou.

Em seguida, o mantenedor pediu melhorar a listagem das skills. A busca de instalação, as opções gerenciadas de atualização/remoção e a ação `Listar skills` passaram a mostrar descrição com quebra de linha, dependências diretas, integrações condicionais resumidas e situação por cliente no escopo escolhido. Esses campos vêm do catálogo e do inventário já carregados; a seleção e o motor não mudaram. Typecheck, build, 24 testes Node e onze cenários PTY/flags passaram, inclusive busca de `friday-run-tasks` com requisitos e listagem com item já instalado; a fixture também passou sob `NO_COLOR=1`. As [capturas](evidence/FRIDAY-017-installer-menu/README.md) foram atualizadas. O parecer independente R-017-menu-02 precede esta mudança de apresentação; esta revisão é do autor.

## Entrega observada

O CLI compilado agora abre um menu ao ser chamado sem argumentos em TTY. A sequência permite escolher `install`, `update`, `remove`, `list` ou `doctor`; projeto ou usuário; Codex e/ou Claude Code; bundles ou busca de skills individuais na instalação; e itens gerenciados na atualização/remoção. Operações mutantes exibem o plano do motor existente e pedem confirmação explícita. A tecla `q` cancela. Sem TTY, a chamada sem argumentos falha com instrução para usar flags. O menu usa `node:readline/promises`, sem dependência nova.

A interface é uma camada sobre `prepare` e `apply`. A confirmação agora compara o plano e os bytes do estado com a prévia antes de aplicar; o motor ainda revalida sob lock antes de escrever. As transcrições de [terminal](evidence/FRIDAY-017-installer-menu/README.md) mostram os passos e as respostas digitadas. A seleção `design` criou `friday-review-design` nos dois destinos temporários; a remoção posterior retirou os dois. O cancelamento de `friday-triage` preservou a ausência do destino.

## Checks

Em 12/11/2026, no macOS arm64 com Node 24.14.0 e pnpm 12.4.1:

| Check | Resultado |
| --- | --- |
| `pnpm run typecheck` | passou |
| `pnpm run build` | passou; catálogo de 19 skills e cinco bundles |
| `pnpm run test` | 24/24 passaram |
| `python3 test/wizard-pty.py --record ../docs/validation/evidence/FRIDAY-017-installer-menu` | dez cenários passaram após as correções |
| Revisão dos logs sanitizados | caminhos temporários, prompts e resultados conferidos |

Os cenários TTY cobrem instalar, cancelar, listar, atualizar sem troca de bytes, diagnosticar e remover; as checagens adicionais cobrem Ctrl-C, mudança após prévia, falta de TTY e JSON por flags. O teste usa apenas diretórios temporários e apaga as raízes ao terminar. Nenhuma skill foi instalada no Codex/Claude reais.

## Limites e parecer do autor

O [parecer R-017-menu-01](evidence/FRIDAY-017-installer-menu/review-independent-01.md) rejeitou a primeira versão por divergência entre prévia e ação (P1), Ctrl-C sem desfecho controlado (P2) e alcance limitado do cenário `update` (P3). O autor corrigiu P1/P2 e qualificou P3. O [follow-up R-017-menu-02](evidence/FRIDAY-017-installer-menu/review-independent-02.md) emitiu `approved_with_notes`: reproduziu bloqueio por mudança de plano, alteração apenas dos bytes de estado, Ctrl-C e JSON por flags em temporários. O teste PTY é específico de macOS/Linux; não valida console Windows. Não foram testados update com substituição efetiva via wizard, Linux, Node 26, acessibilidade em diferentes terminais ou descoberta de skills em clientes reais. Sem commit, push ou publicação.
