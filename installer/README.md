# Instalador do FRIDAY

[English](../docs/en/installer.md)

O CLI local da FRIDAY-017 foi aceito pelo mantenedor **somente no recorte macOS arm64 e diretórios temporários**. A [matriz local FRIDAY-018](../docs/validation/FRIDAY-018-installer-platform-matrix.md) acrescentou evidência em macOS e Linux Docker, com Linux amd64 emulado; sua [revisão independente 02](../docs/validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-02.md) foi `approved_with_notes`, e o [HIL 3](../docs/validation/FRIDAY-018-acceptance.md) aceitou apenas o recorte local observado. Ainda não há pacote publicado, release, CI ou instalação validada em clientes reais. Windows e Linux x64 nativo continuam `not run`. O [aceite HIL 3 da FRIDAY-017](../docs/validation/FRIDAY-017-acceptance.md) e o [relatório](../docs/validation/FRIDAY-017-installer-cli.md) registram o escopo anterior. A última correção de cópia parcial recebeu [revisão independente `approved_with_notes`](../docs/validation/evidence/FRIDAY-017-installer-cli/review-independent-03.md); o plano foi arquivado.

Para testar o código-fonte em Linux ou Windows e enviar resultados, siga o [roteiro comunitário](../docs/validation/FRIDAY-019-community-testing.md). A evidência Linux atual é de containers, sem aceite de suporte da matriz; execute em diretório temporário e registre ambiente, versão, falhas e sucesso.

## O que existe

`installer/` é um pacote privado Node.js/TypeScript estrito. `catalog.yaml` declara os 19 IDs e bundles do [catálogo de conteúdo](../skills/core/catalog.md); o build confere dependências e copia os três adapters completos para `dist/payload/`, com hashes e notices no `dist/catalog.json`. O CLI não baixa conteúdo em runtime. `list`, `install`, `update`, `remove` e `doctor` usam o catálogo local compilado. `--dry-run`, `list` e `doctor` não escrevem no escopo alvo.

Ao executar o CLI compilado **sem argumentos em um terminal**, abre-se um menu numerado: ação → projeto ou home → Codex, Claude Code e/ou Gemini CLI → bundle ou busca de skills individuais (para instalação), ou skills gerenciadas (para atualizar/remover) → prévia → confirmação. Digitar `q` sai do menu; a confirmação padrão é não. A lista de skills mostra descrição, requisitos, usos condicionais e situação por cliente no destino escolhido. `list` e `doctor` exibem o resultado após a seleção, sem confirmação de escrita. Fora de um terminal interativo, a chamada sem argumentos retorna erro com orientação para usar os subcomandos e flags. Os comandos por flags e `--json` continuam disponíveis para automação. O [relatório do menu](../docs/validation/FRIDAY-017-interactive-menu.md) e as [transcrições reais de pseudo-terminal](../docs/validation/evidence/FRIDAY-017-installer-menu/README.md) documentam a extensão. Seu follow-up independente emitiu `approved_with_notes` para a lógica antes dos ajustes visuais; os ajustes de apresentação foram revistos pelo autor. O [HIL 3 do menu](../docs/validation/FRIDAY-017-menu-acceptance.md) aceitou a versão atual somente no recorte local testado. O HIL 3 citado acima cobre a versão anterior.

Na migração FRIDAY-020 aceita no [recorte documentado](../docs/validation/FRIDAY-020-acceptance.md), a primeira tela do menu passou a escolher `English` ou `Português (Brasil)`, com sugestão de `FRIDAY_LANG`, `LC_ALL`, `LC_MESSAGES`, `LANG` e fallback inglês. Os cinco subcomandos aceitam `--lang en|pt-BR`; o menu aceita `--lang` sem subcomando. A flag prevalece sobre o ambiente; não há preferência persistida. A saída humana usa o idioma escolhido, enquanto `--json` mantém campos e valores estruturais estáveis e prosa canônica em inglês. A validação local FRIDAY-020 e seus limites estão no [plano concluído](../docs/plans/completed/FRIDAY-020-language-migration.md); as transcrições e aceites FRIDAY-017 acima permanecem históricos.

O destino de projeto é `.agents/skills/`, `.claude/skills/` ou `.gemini/skills/`; o de usuário usa os caminhos equivalentes no home. O estado gerenciado fica em `.friday/installer/` do escopo escolhido. Para Gemini, `--agent gemini-cli --skill friday-flow` grava `.gemini/skills/friday-gemini-flow/`. Estados v1 só com Codex/Claude continuam v1 nessas operações; a primeira alteração Gemini grava v2. Um instalador antigo recusa estado v2. O catálogo compilado é v2. A saída JSON usa `schemaVersion: 2` quando o plano seleciona Gemini e mantém 1 para os demais clientes. Mutação exige agente, escopo e confirmação (`--yes` em automação); `install` e `remove` também exigem seleção, enquanto `update` sem IDs seleciona os itens gerenciados do escopo. `remove` aceita somente IDs exatos. Arquivo manual, modificado, extra, estado inválido, link no destino e lock/journal pendente bloqueiam escrita. `--recover --yes` em um comando mutante reconcilia uma transação interrompida depois de verificar lock, estado e arquivos; não é um `--force`.

O Gemini também lê `.agents/skills/`: com Codex e Gemini juntos, as duas famílias aparecem. Use o nome `friday-gemini-*` explicitamente; seleção automática, ativação e consentimento ainda não têm piloto autenticado. A descoberta em projeto pode exigir confiança no workspace. O suporte Gemini permanece experimental até validação comportamental e aceite.

## Verificações locais de desenvolvimento

Para desenvolver **neste repositório**, Node 24.14.0 e pnpm 12.4.1 foram usados no check local. O lock está em `installer/pnpm-lock.yaml`. Com o cache já preenchido, os comandos verificados foram:

```text
pnpm install --offline --frozen-lockfile --ignore-scripts
pnpm run typecheck
pnpm run build
pnpm run test
python3 test/wizard-pty.py --record ../docs/validation/evidence/FRIDAY-017-installer-menu
```

Sem cache, a instalação de desenvolvimento pode consultar o registry npm configurado; não deve executar lifecycle scripts. Na validação histórica FRIDAY-017, Node 26 ainda era candidato sem execução; a [rodada 02 da FRIDAY-018](../docs/validation/evidence/FRIDAY-018-installer-platform-matrix/round-02/README.md) executou Node 26.13.1 em macOS arm64 e Linux Docker. O build produz `dist/` ignorado pelo Git. Os testes criam e removem apenas diretórios temporários; não instalam skills no Codex ou Claude reais. O smoke do pacote compilado copiou apenas `dist/` e as três dependências runtime para um temporário, sem TypeScript ou pnpm no destino.

O diagnóstico lê o ambiente local: versão Node, presença dos binários `codex`, `claude` e `gemini` no PATH, perfil Android quando selecionado e disponibilidade de Docker sem consultar daemon. Encontrar um binário não comprova versão, autenticação ou descoberta da skill no cliente. O CLI não instala ferramentas da máquina, bibliotecas de aplicações, extensões, hooks ou serviços; não altera `AGENTS.md`, `CLAUDE.md`, configurações de clientes, PATH nem `.gitignore`.

O [desenho aprovado](../docs/research/INSTALLER-SPECIFICATION.md) descreve a meta multiplataforma e o contrato de propriedade/recuperação. A [proposta HIL 2](../docs/specs/FRIDAY-017-installer-cli.md) limitou a execução local, agora aceita no [HIL 3](../docs/validation/FRIDAY-017-acceptance.md). Usar o CLI em um projeto ou home real requer autorização e validação apropriadas ao ambiente alvo; o aceite local não cobre esse uso.
