# FRIDAY-015 — Perfil Expo e React Native

> **Status:** DONE — HIL 3 aceito no recorte Android observado
>
> **Etapa:** Roadmap step 3 — minimum technical profiles

## Objetivo

Implementar e validar perfil condicional Expo/React Native por meio de uma fixture mobile offline executada no Android arm64 local, com lock, navegação, persistência, interação nativa e limites registrados.

## Fontes de verdade

[AGENTS](../../../AGENTS.md), [README](../../../README.md), [SOURCES](../../research/SOURCES.md), [EXECUTION-STATE](../EXECUTION-STATE.md), [HANDOFF](../HANDOFF.md), [TASK-TEMPLATE](../TASK-TEMPLATE.md), [perfis técnicos](../../research/TECHNICAL-PROFILES.md), [proposta HIL 2 FRIDAY-015](../../specs/FRIDAY-015-expo-mobile-profile.md), [plano FRIDAY-014](FRIDAY-014-mongodb-mongoose-profile.md).

## Dependências e autorização

A FRIDAY-014 mantém HIL 3 pendente; esta tarefa não a aceita ou arquiva. HIL-015-EXEC-001: em 10/11/2026, o mantenedor respondeu “sim” à confirmação explícita do pacote Expo, incluindo dependências isoladas, build local, testes no AVD existente e revisão Orca, sem iOS nem publicação. A resposta está registrada na proposta antes dos efeitos locais. Não usar plugin Expo agente/MCP.
HIL-015-NET-002 autorizou depois tráfego de build restrito a `services.gradle.org`, `plugins.gradle.org`, Google Maven e Maven Central. A decisão está registrada na proposta antes da retomada do build.

## Estado identificado

A inspeção local somente leitura encontrou Node 24.14.0/pnpm 12.4.1, Java 17.0.19, Android SDK platform 37.1, emulator 36.6.11, imagem Google Play arm64 e AVD `Pixel_10_Pro_XL`. Não havia device ligado. Xcode completo ausente; iOS não pode ser validado neste host no estado observado. Docs Expo SDK 58 e registry foram consultados em 10/11/2026; nenhum pacote foi instalado.

## Escopo e não escopo

Aprovado: perfil core/catalog, roteamento em cinco contratos e dez adapters/proveniência, fixture offline de tarefas com Expo Router/SQLite, lock isolado, testes, build e interação Android no AVD existente, evidência, revisão independente, relatório e estado/handoff.

Exclui iOS, device físico, serviços Expo/EAS cloud, plugin/MCP/instalação global, app ou biblioteca na raiz, backend, dados pessoais, Kotlin/Compose, alterações de cliente/settings, runtime/helper, instalador, commit/push/release.

## Decisões permitidas autonomamente

Detalhes reversíveis de telas, dados sintéticos e casos de teste dentro da proposta. Troca de SDK/AVD, instalar imagem alternativa, boot iOS, novo serviço remoto ou dependência fora da composição aprovada exige nova decisão HIL.

## Plano de implementação

| Unidade | Dependência | Resultado |
| --- | --- | --- |
| 015-01 | proposta preparada | Revisar pins/peers e preflight após autorização |
| 015-02 | HIL 2 aprovado | Fixture, lock e perfis core/adapters/proveniência |
| 015-03 | 015-02 | Testes, build/export e execução Android local autorizada |
| 015-04 | 015-03 | Reunir logs/capturas, parar somente emulador iniciado pela tarefa e revisar ownership |
| 015-05 | 015-04 | Revisão Orca serial e correções dentro do escopo |
| 015-06 | 015-05 | Relatório, evidências e gate HIL 3 |

## Arquivos e módulos esperados

`skills/core/profiles/expo-mobile.md`, catálogo e referências relevantes; cinco contratos e dez adapters; proveniência; `docs/validation/fixtures/expo-mobile-profile/`, relatório, evidências e este plano.

## Estratégia de validação

HIL 2 proposto: lock frozen com scripts desabilitados, `expo install --check`, TS strict, testes Jest/RNTL, export, development build/run no AVD Android arm64 já instalado, interação de rotas/form/teclado/persistência após restart, capturas e limpeza do AVD. Sem Xcode, iOS é explicitamente não testado. Comandos, pins e limitações constam na proposta.

## Riscos conhecidos

SDK 58 é uma transição recente, com API RN 0.88 strict e Expo Go de loja em fase de atualização. A documentação indica development build para projeto novo nessa versão. A configuração/build/runtime Android foram provados no AVD registrado, com as limitações do relatório; iOS segue não testado. O diretório ativo de Xcode contém apenas Command Line Tools. Nenhum SDK pin declarado é evidência de funcionamento até teste real.

## Critérios de aceite

- [x] HIL 2 autoriza pacote e efeitos antes da implementação.
- [x] Perfil documental/autocontido, proveniência e paridade dos adapters.
- [x] Fixture instalada frozen, strict typecheck, testes e Android runtime confirmados no AVD registrado.
- [x] Evidências e revisão independente Orca concluídas no recorte registrado.
- [x] HIL 3 aceito no recorte observado.
- [x] Plano concluído arquivado e EXECUTION-STATE/HANDOFF atualizados.

## Resultado da execução

HIL 2 registrado antes dos efeitos locais. Fixture/lock/perfil criados. Instalação frozen, peers/Expo check, strict TypeScript, 3 testes Jest/RNTL e export Android passaram. A tentativa `expo run:android --no-bundler` iniciou prebuild e baixou Gradle 9.4.1 de `services.gradle.org`; foi interrompida ao constatar conflito com o limite de tráfego exclusivamente npm da proposta. AVD próprio iniciado e parado; sem APK ou prova de interação/persistência nativa. [Relatório](../../validation/FRIDAY-015-expo-mobile-profile.md). HIL-015-NET-002 autorizou os repositórios Gradle/Google Maven/Maven Central. A segunda tentativa instalou automaticamente Build-Tools 37.0.0 e Platform 37.0 no SDK global; foi interrompida e comunicada. Após o mantenedor perguntar se era preciso desinstalar Build-Tools, a orientação foi mantê-lo para a prova. A terceira tentativa concluiu build/instalação do APK e interação Android; persistência foi observada após `am force-stop` e novo launch. Metro, AVD e daemon próprios foram encerrados. Capturas/hashes, falhas intermediárias e limites no relatório. R-015-01 rejeitou quatro achados; código/documentos corrigidos, 4 testes e export novamente aprovados. Follow-up R-015-02 `approved_with_notes`, sem bloqueador; 1/2 contextos e 2/4 turnos. A interação Android não foi repetida após correções JavaScript, limitação preservada na [proposta HIL 3](../../validation/FRIDAY-015-acceptance.md). HIL-015-ACCEPT-001 aceito pelo mantenedor com “pode prosseguir” em resposta à pergunta de aceite do recorte e limites. Plano arquivado; FRIDAY-014 HIL 3 separado e pendente. Sem commit/push/publicação.
