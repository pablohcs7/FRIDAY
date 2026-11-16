# FRIDAY-017 — aceite HIL 3 do menu

> **Estado:** HIL-017-MENU-ACCEPT-001 aceito pelo mantenedor em 16/11/2026, somente no recorte local observado. O HIL-017-ACCEPT-001 anterior aceitou o CLI antes desta extensão.

## Objeto da decisão

Aceitar o menu TTY do CLI local no recorte observado: macOS arm64, Node 24.14.0 e instalação/remoção apenas em projetos temporários. O menu sem argumentos permite escolher ação, escopo, clientes e skills/bundles, visualizar a prévia e confirmar mutações. `list`, `doctor`, cancelamento e comandos por flags permanecem disponíveis.

O [relatório](FRIDAY-017-interactive-menu.md) registra typecheck, build, 24 testes Node e onze cenários PTY/flags na versão atual. Os [prints textuais](evidence/FRIDAY-017-installer-menu/README.md) mostram os passos reais. A primeira revisão [R-017-menu-01](evidence/FRIDAY-017-installer-menu/review-independent-01.md) rejeitou divergência entre prévia e ação e Ctrl-C; o [follow-up R-017-menu-02](evidence/FRIDAY-017-installer-menu/review-independent-02.md) confirmou as correções e emitiu `approved_with_notes`, sem bloqueador no recorte.

Em 16/11/2026, o mantenedor pediu melhoria visual após testar o fluxo e depois detalhes úteis na listagem das skills. A apresentação foi refinada e os checks/transcrições repetidos. R-017-menu-02 é anterior a esses refinamentos de apresentação; a revisão das últimas mudanças foi feita pelo autor.

## Limites propostos

O cenário `update` demonstrou navegação e comando sem troca de bytes; atualização efetiva por wizard permanece sem prova específica. Não houve execução no console Windows, Linux, Node 26, home ou clientes reais, nem validação de descoberta das skills no Codex/Claude. Não há release ou pacote publicado. O aceite deste recorte não autoriza instalação real, commit, push, publicação ou declaração de suporte às plataformas não observadas.

## Decisão HIL-017-MENU-ACCEPT-001

Depois de experimentar o menu, pedir ajustes visuais e de listagem e receber os resultados dos checks, o mantenedor respondeu **“agora parece estar bom pode aprovar e prosseguir”** em 16/11/2026. Registro essa resposta como aceite do menu no recorte local e com os limites acima. O parecer independente R-017-menu-02 cobre as correções de lógica antes dos refinamentos visuais; os refinamentos posteriores foram revistos pelo autor e exercitados pela fixture PTY. Este aceite não amplia o suporte de plataforma nem autoriza instalação em clientes reais ou publicação.

O [plano](../plans/completed/FRIDAY-017-interactive-menu.md) foi arquivado após reconciliar esta decisão. A sequência do roadmap requer validação própria da matriz de plataformas antes de uma tarefa separada de release/publicação.
