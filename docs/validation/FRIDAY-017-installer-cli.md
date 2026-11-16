# FRIDAY-017 — validação local do CLI do instalador

> **Status:** HIL-017-ACCEPT-001 aceitou o recorte local; R-017-03 `approved_with_notes` concluiu a revisão da última correção.
>
> **Data:** 12/11/2026 · **Autorização:** HIL-017-EXEC-001, opção A da [proposta](../specs/FRIDAY-017-installer-cli.md).

## Recorte implementado

`installer/` agora contém pacote privado Node.js/TypeScript estrito, `pnpm-lock.yaml`, [catálogo YAML](../../installer/catalog.yaml), gerador e CLI compilado em `dist/` ignorado pelo Git. O gerador compara os 19 IDs, dependências e bundles com o [catálogo de conteúdo](../../skills/core/catalog.md), rejeita arquivos não regulares, hardlinks, links, nomes/paths não portáveis, colisões e tamanho excessivo; copia as pastas inteiras dos adapters Codex/Claude com notices e gera SHA-256 por arquivo. O payload final tem 478 arquivos de skills; `dist/` tem 484 arquivos ao todo e cerca de 2,7 MB. O catálogo/payload podem ser reconstruídos a partir dos arquivos versionáveis; `dist/` não é release.

Os cinco comandos foram implementados: `list`, `install`, `update`, `remove`, `doctor`. A seleção usa agente/escopo explícitos; `install` expande somente dependências obrigatórias, exibindo as condicionais no catálogo. `remove` usa IDs exatos. `update` sem IDs seleciona gerenciados do escopo/agentes pedidos. JSON tem um objeto por stdout em sucesso/erro nos casos testados. O CLI não consulta rede em runtime. A cópia nativa usa estado por escopo, prévia, hashes, lock, journal, stage, backup, rollback e recuperação explícita. `doctor` lê versão Node e presença de binários no PATH; para perfis selecionados, relata sinais locais sem executar cliente, daemon, cloud ou `npx`. Descoberta de skills no cliente permanece `unverified`.

## Ambiente, dependências e efeitos

Host observado: macOS arm64, Node 24.14.0, pnpm 12.4.1, npm 11.9.0. Instalação isolada em `installer/` usou o registry configurado `https://registry.npmjs.org/` e `--ignore-scripts`. O primeiro `pnpm install` reutilizou três artefatos do store e baixou quatro; o lock final resolveu três dependências runtime diretas (`commander@15.1.0`, `yaml@2.9.1`, `zod@4.6.7`), duas dev diretas (`typescript@6.0.3`, `@types/node@24.19.2`) e `undici-types@7.24.6` transitiva dev. A primeira geração de lock incluiu uma seção extra de `packageManager`; o campo foi removido e o lock foi recriado antes do código, ficando com um único documento YAML. O rerun `--offline --frozen-lockfile --ignore-scripts` passou. Diretórios locais `node_modules` e store pnpm permanecem; `dist/` é gerado e ignorado.

Metadados instalados declaram licenças MIT para Commander/Zod/tipos Node/undici-types, ISC para yaml e Apache-2.0 para TypeScript; `LICENSE` está nos cinco pacotes diretos inspecionados. Nenhum dos cinco declarou script `preinstall`, `install` ou `postinstall` no pacote instalado; a instalação também desabilitou scripts. `pnpm audit --prod --json` retornou zero advisories para três dependências runtime na consulta. Isso não é auditoria completa de tarballs, cadeia de distribuição ou advisories futuros. Não houve serviço pago, configuração de cliente, escrita em home real, dependência da raiz, Docker/VM, commit, push ou publicação. Os testes escreveram apenas em raízes temporárias e as removeram.

## Checks e evidências

| Check | Resultado |
| --- | --- |
| Lock | `pnpm install --offline --frozen-lockfile --ignore-scripts`: passou com cache local; [saída](evidence/FRIDAY-017-installer-cli/install-offline.txt). |
| Código | `pnpm run typecheck` e `pnpm run build`: passaram; catálogo 19/5 com 1.481.197 bytes de payload fonte; [saídas](evidence/FRIDAY-017-installer-cli/README.md). |
| Testes | Lote anterior: 15/15, sem cobrir os achados R-017-01; [transcrição histórica](evidence/FRIDAY-017-installer-cli/test.txt). Após as correções: 20/20, 0 falhas/skip; [nova transcrição](evidence/FRIDAY-017-installer-cli/test-after-fixes.txt). |
| Segurança de escrita | Dry-run e leitura sem arquivo novo; manual/modificado/extra, estado inválido e symlink bloquearam escrita; remoção respeitou dependente; instalação repetida preservou geração/bytes; dois agentes e escopo usuário injetado passaram. |
| Transação | Falha injetada após backup e estado fez rollback; crash após destino, após commit e antes do journal exigiu recuperação explícita. Journal/lock ativo bloqueou nova escrita. Cenários foram em temporários locais. |
| Pacote compilado | Cópia temporária de `dist/` com apenas Commander/yaml/Zod runtime executou install/update/doctor, sem TypeScript/pnpm dev no destino; payload alterado na cópia foi aplicado por `update` depois de novo hash de catálogo. |
| Advisory | `pnpm audit --prod --json`: zero advisories na consulta; [JSON](evidence/FRIDAY-017-installer-cli/audit.json). |

Os [hashes iniciais](evidence/FRIDAY-017-installer-cli/hashes.txt) preservam o checkpoint revisado por R-017-01; `dist/` é ignorado e foi reconstruído após as correções, logo os hashes antigos do compilado não descrevem o estado atual. Os [hashes após correções](evidence/FRIDAY-017-installer-cli/hashes-after-fixes.txt) cobrem lock, catálogo, compilado atual e novas saídas. O teste de pacote alterou **somente** uma cópia temporária do payload/manifesto; não alterou `skills/` nem o catálogo autoral. Nenhuma skill foi instalada nas pastas reais Codex/Claude.

## Falhas intermediárias e correções

1. A primeira geração do lock com `packageManager` no manifesto produziu seção adicional do próprio pnpm; removemos esse campo e confirmamos lock único com os pins escolhidos.
2. O primeiro build tratou contagem de links de diretório como hardlink de arquivo e parou no `assets/`; a checagem passou a aplicar `nlink` apenas a arquivos regulares.
3. O primeiro teste de escopo usuário/recuperação comparou `/var` com `/private/var` no macOS; os testes agora usam `realpath`. Não houve falha de cópia nesses casos.
4. O primeiro teste de cleanup tentou recuperar journal enquanto o mesmo processo ainda vivia; a recusa era a guarda esperada. O teste foi refeito com crash de processo filho e passou.

## Limites e revisão

Esta evidência cobre macOS arm64/Node 24.14.0, diretórios temporários e o catálogo atual. Windows x64, Linux x64, Node 26, outros filesystems, caminhos longos/junctions reais, queda de energia, disco cheio/permissões negadas em todas as fases, pacote publicado e descoberta em clientes reais não foram testados. O teste de concorrência é limitado à presença de lock/owner; não há matriz de dois processos sobre aliases de path. O CLI não promete atomicidade física de um lote em múltiplos diretórios nem proteção absoluta contra processo malicioso alterando paths durante I/O. O diagnóstico identifica presença, mas não autenticação nem funcionamento do cliente. Cliente Claude segue adiado. A licença/transitivas e o pacote final exigem nova revisão antes de distribuição.

O autor revisou código, resultados e escopo; **não houve revisão independente**. O [pedido de revisão](evidence/FRIDAY-017-installer-cli/review-request.md) delimita o alvo para outro contexto. HIL 3 não foi solicitado: permanece pendente de revisão e correções/qualificações correspondentes. O instalador local existe como código e artefato gerado, mas não está aceito como instalador distribuível ou suporte multiplataforma.

**Atualização em 12/11/2026:** a [revisão independente R-017-01](evidence/FRIDAY-017-installer-cli/review-independent-01.md) emitiu `rejected`. Reproduziu perda de edição após revalidação e recuperação declarada bem-sucedida com backup alterado; encontrou também uma lacuna em nomes reservados Windows. O parágrafo anterior documenta o estado na emissão inicial do relatório. HIL 3 continua pendente de correções e nova revisão.

### Correções do autor após R-017-01 — 12/11/2026

- **P1 remoção/instalação:** `apply()` confere tipo, propriedade e hashes de cada destino novamente após o journal e imediatamente antes da operação. Após mover um gerenciado para backup, confere o backup contra `oldState` antes de prosseguir e antes de limpar a transação. Novos destinos são criados com `mkdir` exclusivo e recebem arquivos com `COPYFILE_EXCL`; uma pasta manual que apareça entre checagem e criação produz `EEXIST`, sem substituição. Nos testes, a edição feita após a prévia ficou no destino e bloqueou `remove`; no caso ainda mais tardio, ficou preservada no backup com journal/lock e exigência de recuperação manual, sem sucesso falso.
- **P1 recuperação:** `rollback()` valida todos os backups contra os hashes anteriores **antes** de restaurar qualquer um e confere o conjunto resultante antes de restaurar estado/limpar journal. Backup alterado após crash causa falha `recovery required`, preservando bytes, backup, journal e lock. A recuperação de transação já marcada como `committed` também verifica backups existentes antes da limpeza.
- **P2 Windows:** `safeSegment()` rejeita `COM¹/²/³` e `LPT¹/²/³`, inclusive com extensão; teste cobre os seis nomes e variantes. Isso valida a regra no macOS, não a matriz Windows.

Typecheck, build e 20/20 testes locais passaram após essas mudanças. [Evidência atual](evidence/FRIDAY-017-installer-cli/README.md) e [pedido de follow-up](evidence/FRIDAY-017-installer-cli/review-followup-request.md). O parecer original continua `rejected`; nenhuma aprovação independente das correções foi recebida. O CLI ainda não está pronto para HIL 3, instalação real ou distribuição.

### Follow-up independente R-017-02 — 12/11/2026

O [parecer R-017-02](evidence/FRIDAY-017-installer-cli/review-independent-02.md) foi `approved_with_notes` para as correções no recorte local. Repetiu typecheck, build, 20 testes, nove hashes atuais e reproduções próprias de edição tardia, pasta manual, backup alterado, `replace`, rollback com arquivo externo e nomes Windows. A nota registra que um crash durante a cópia arquivo a arquivo pode exigir intervenção manual; não há alegação de recuperação automática completa. O parágrafo anterior preserva o estado antes do follow-up. HIL 3 específico do mantenedor, instalação em clientes reais, distribuição e matriz Windows/Linux permanecem pendentes.

### Correção posterior: cópia parcial após crash — 12/11/2026

Por pedido do mantenedor, o autor acrescentou um marcador de transação na pasta de destino antes de copiar o primeiro arquivo. O rollback após crash aceita uma pasta parcial apenas se o marcador corresponder ao token do journal, cada arquivo presente tiver o hash esperado e não houver arquivo ou diretório externo. Em `create`, remove a pasta parcial comprovada; em `replace`, remove a cópia parcial e restaura o backup previamente verificado. Marcador divergente, arquivo com bytes parciais, conteúdo externo ou crash entre `mkdir` e gravação do marcador continuam a exigir revisão manual, preservando journal/lock. O marcador é removido antes da verificação final e do commit. O payload com nome reservado para o marcador é recusado.

No macOS arm64/Node 24.14.0, `pnpm run typecheck`, `pnpm run build` e `pnpm run test` passaram com **24/24 testes**. Os quatro testes novos exercitam crash entre arquivos em `create` e `replace`, arquivo externo e diretório externo vazio na cópia parcial. [Saídas e hashes atuais](evidence/FRIDAY-017-installer-cli/README.md) foram preservados separadamente; os manifestos anteriores continuam históricos. **Esta mudança ainda não recebeu revisão independente**: [pedido específico](evidence/FRIDAY-017-installer-cli/review-partial-copy-request.md). R-017-02 não a aprova por antecipação. HIL 3 continua pendente; sem instalação real, commit ou publicação.

### Aceite HIL 3 — 12/11/2026

O mantenedor respondeu “aceito pode prosseguir” após a explicação do recorte local e da revisão ainda pendente. [HIL-017-ACCEPT-001](FRIDAY-017-acceptance.md) registra o aceite limitado ao CLI local observado e a pendência da revisão da última correção. Isso não estende a evidência para instalação real, outras plataformas ou distribuição. O parágrafo anterior documenta o estado antes dessa decisão; sem commit, push ou publicação.

### Revisão independente R-017-03 e fechamento — 12/11/2026

A [R-017-03](evidence/FRIDAY-017-installer-cli/review-independent-03.md) retornou `approved_with_notes` para a correção de cópia parcial no recorte local. Repetiu typecheck, build, 24 testes e nove hashes, além de reproduzir crash e recusa segura diante de marcador alterado, bytes divergentes e symlink. Não houve novo bloqueio; `replace` foi conferido na suíte, sem reprodução própria do revisor. Os limites de crash antes do marcador, bytes incompletos, plataformas, energia e disco cheio permanecem. O plano FRIDAY-017 foi arquivado após conciliar esse parecer; HIL-017-ACCEPT-001 não foi ampliado. Sem instalação real, commit, push ou publicação.
