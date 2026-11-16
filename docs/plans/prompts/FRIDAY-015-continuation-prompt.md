> **Registro histórico:** este checkpoint/prompt descreve o estado anterior ao HIL-015-ACCEPT-001; consulte [aceite atual](../../validation/FRIDAY-015-acceptance.md) e [EXECUTION-STATE](../EXECUTION-STATE.md).

# Prompt de retomada FRIDAY-015

Continue o FRIDAY no diretório `/Users/pablocastelo/Projects/Nidavellir/FRIDAY` usando o [checkpoint](../CHECKPOINT-2026-11-10.md) como resumo. O repositório é a fonte durável; confira `AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, `docs/plans/HANDOFF.md`, planos ativos e estado Git atual antes de agir.

## Situação

- FRIDAY-014 implementou NestJS + MongoDB/Mongoose. Instalação frozen, typecheck/build, 6 testes offline e 7 integrados passaram; o registro histórico 409 foi preservado. O recurso local foi desmontado. A revisão Orca original `approved_with_notes` recebeu follow-up `approved`, com quatro notas P3 corrigidas. Orçamento Orca dessa revisão: 1 contexto/2 turnos de 2/4.
- O aceite HIL 3 da FRIDAY-014 continua pendente. Não arquive nem declare globalmente aceita por conta própria.
- O mantenedor disse “entendido vamos prosseguir”. Isso autorizou preparar a próxima proposta do roadmap, não autorizou automaticamente efeitos de instalação/build/emulador.
- FRIDAY-015 está em [proposta HIL 2](../../specs/FRIDAY-015-expo-mobile-profile.md) e [plano ativo](../completed/FRIDAY-015-expo-mobile-profile.md). Alvo proposto: Expo SDK 58, React Native, Expo Router e SQLite offline; validação local apenas Android arm64 usando AVD `Pixel_10_Pro_XL` existente.
- Ambiente observado: Node 24.14.0, pnpm 12.4.1, Java 17.0.19, Android SDK 37.1, emulator 36.6.11, system image Google Play arm64. ADB não tinha device ativo. Xcode completo não está instalado; iOS está excluído da prova prática atual.
- Nenhum pacote Expo foi instalado e nenhum AVD foi iniciado na preparação.

## Primeira ação

Leia a proposta HIL 2 FRIDAY-015 e veja se existe resposta explícita do mantenedor aprovando-a **sem alterações** ou com mudanças específicas. A mensagem “vamos prosseguir” anterior não substitui esse gate de implementação. Se o aceite não estiver registrado, não baixe pacotes, não faça build nem inicie o AVD; esclareça ao mantenedor qual decisão falta e preserve o trabalho.

Se FRIDAY-015 receber HIL 2 explícito, registre a resposta antes de efeitos locais e execute somente o pacote aprovado: fixture dentro de `docs/validation/fixtures/expo-mobile-profile/`, dependências isoladas e pinadas, verificações Jest/RNTL/TypeScript/Expo e interação no Android AVD existente. Não instalar CLI global/plugins/skills, não usar EAS/Expo cloud, não testar iOS, não criar ou baixar outro AVD sem proposta aprovada, não editar configurações de clientes, não alterar dependências da raiz e não fazer commit/push/publicação.

Siga o plano para documentar proveniência e paridade do core/Codex/Claude, capturar logs/capturas sanitizados, limpar apenas o emulador iniciado pela tarefa, executar a revisão Orca serial nos limites autorizados, registrar consumo em lote próprio e atualizar relatório, evidências, plano, `EXECUTION-STATE` e `HANDOFF`. Não afirmar validação iOS/cliente Claude ou cobertura além dos casos realmente executados.

Mantenha FRIDAY-014 HIL 3 separado: somente marque aceite ou arquive depois de uma resposta explícita do mantenedor a esse gate e registre o recorte observado/limitações em documento próprio. Nenhuma outra mudança material fora das duas propostas deve ser executada sem apresentar escopo concreto.

Preserve todas as mudanças locais atuais, especialmente README, assets e registros editoriais FRIDAY-009/010. Nenhuma limpeza/reset destrutivo, commit, push ou publicação foi autorizada.
