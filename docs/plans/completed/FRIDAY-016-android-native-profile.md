# FRIDAY-016 — Perfil Android nativo com Kotlin e Jetpack Compose

> **Status:** DONE — HIL-016-ACCEPT-001 no recorte local; plano arquivado
>
> **Etapa:** Roadmap step 3 — minimum technical profiles

## Objetivo

Implementar e validar o perfil condicional `android-native`, separado de `expo-mobile`, com instruções autocontidas e fixture Android nativa mínima. Entregar build, testes Compose, interação no AVD local, evidência, revisão e pacote HIL 3 limitado ao observado.

## Fontes de verdade

[AGENTS](../../../AGENTS.md), [README](../../../README.md), [SOURCES](../../research/SOURCES.md), [KIT-SPECIFICATION](../../research/KIT-SPECIFICATION.md), [TECHNICAL-PROFILES](../../research/TECHNICAL-PROFILES.md), [EXECUTION-STATE](../EXECUTION-STATE.md), [HANDOFF](../HANDOFF.md), [TASK-TEMPLATE](../TASK-TEMPLATE.md), [proposta HIL 2](../../specs/FRIDAY-016-android-native-profile.md), [aceites FRIDAY-014](../../validation/FRIDAY-014-acceptance.md) e [FRIDAY-015](../../validation/FRIDAY-015-acceptance.md).

## Dependências e autorização

O desenho HIL-003-04 aprova perfis condicionais separados; HIL-014-ACCEPT-001 e HIL-015-ACCEPT-001 aceitam apenas seus recortes locais. Nenhum deles autorizou o Android nativo. **HIL-016-EXEC-001:** em 11/11/2026, o mantenedor respondeu “sim pode executar” à pergunta explícita sobre a [proposta](../../specs/FRIDAY-016-android-native-profile.md). Execução local, downloads restritos, build, testes e uso temporário do AVD foram aprovados nos limites desse pacote. **HIL-016-ACCEPT-001:** o mantenedor respondeu “pode prosseguir” à pergunta explícita sobre o [pacote HIL 3](../../validation/FRIDAY-016-acceptance.md), aceitando apenas o recorte observado. Commit, push e publicação não foram autorizados. Claude permanece adiado.

## Estado identificado

No preflight de 11/11/2026, Git `main...origin/main` continha muitas alterações anteriores modificadas e não rastreadas, inclusive os aceites 014/015; elas foram preservadas. O catálogo ainda não tinha `android-native`. Host macOS arm64/JDK 17.0.19, SDK Platform 37.0, Build Tools 36.0.0/37.0.0, emulator 36.6.11 e AVD `Pixel_10_Pro_XL` Android 37.1 arm64 estavam disponíveis, sem device ativo. Gradle 9.4.1 e AGP 9.2.1 estavam parcialmente em cache; a resolução efetiva e os testes estão no relatório.

## Escopo e não escopo

Nesta execução: perfil core/catalog, roteamento dos cinco contratos, cópias autocontidas e proveniência nos adapters, fixture local isolada, checks, evidência, revisão e pacote HIL 3 próprios. A fixture é artefato de validação, não aplicativo/runtime/instalador da FRIDAY.

Ficam fora: Expo/React Native, Kotlin Multiplatform, backend, rede de aplicativo, Room/DataStore/WorkManager/Hilt/Retrofit por padrão, dados reais, dependências da raiz, configurações de clientes, instalador, serviços externos, commit, push e publicação.

## Decisões permitidas autonomamente

Detalhes editoriais da proposta e da fixture futura que não alterem o contrato aprovado. Troca material de AGP/Gradle/Kotlin/BOM, instalação de SDK, novo AVD, dependência ou serviço, persistência e expansão de cenários requerem reconciliação e HIL concreto antes do efeito.

## ADRs e impactos

- **Proposta:** projeto Android Gradle isolado sob `docs/validation/fixtures/android-native-profile/`, sem tocar a raiz; Compose/Material 3 e estado local pequeno. Sem migration, API pública, rede, conta ou dados persistentes.
- **Separação:** o perfil `expo-mobile` e seu HIL 3 não são reaproveitados como evidência Kotlin/Compose.
- **Toolchain:** travar wrapper e versões; `android.builder.sdkDownload=false` no `gradle.properties` da fixture para impedir download implícito de SDK. Dependências Gradle ainda exigirão rede e cache local, sujeitos ao gate.

## Plano de implementação

| Unidade | Dependência | Resultado e evidência esperada |
| --- | --- | --- |
| 016-01 | proposta e HIL 2 | Reconferir SDK, AVD, pins, repositórios e limites sem alterar outros recursos |
| 016-02 | 016-01 | Perfil core/catalog, cinco contratos, dez cópias e proveniência alinhados |
| 016-03 | 016-02 | Fixture Kotlin/Compose isolada, wrapper com checksum, versões fixas e código de cenário mínimo |
| 016-04 | 016-03 | Build/testes unitários/instrumentados no AVD existente; registros de falhas e screenshots |
| 016-05 | 016-04 | Revisão independente, correções no escopo, relatório e pacote HIL 3 |
| 016-06 | HIL 3 | Arquivar plano somente após aceite; atualizar estado/handoff e limites |

## Arquivos e módulos esperados

Este plano e a [proposta](../../specs/FRIDAY-016-android-native-profile.md); `skills/core/profiles/android-native.md`, catálogo, cinco contratos, dez adapters/proveniência; [fixture](../../validation/fixtures/android-native-profile/README.md), [relatório](../../validation/FRIDAY-016-android-native-profile.md), evidências e atualizações de `SOURCES`, `TECHNICAL-PROFILES`, `EXECUTION-STATE` e `HANDOFF`.

## Estratégia de validação

Com `android.builder.sdkDownload=false`, executar `:app:testDebugUnitTest`, `:app:assembleDebug` e `:app:connectedDebugAndroidTest`; repetir em cópia limpa offline e conferir interface, teclado, erro, paisagem, Back, teardown, hashes, paridade/links e limites. Os checks finais passaram no [relatório](../../validation/FRIDAY-016-android-native-profile.md). A revisão e o HIL 3 aceitaram somente a combinação observada.

## Riscos conhecidos

O primeiro teste instrumentado revelou Espresso 3.5.0 incompatível com o AVD Android 17; pin 3.7.0 passou. Asserções de texto e aparência foram corrigidas; a [revisão independente](../../validation/evidence/FRIDAY-016-android-native-profile/review-R-016-01.md) encontrou corte do botão em paisagem, semântica não assertada e aviso do wrapper incompleto, e confirmou as correções no follow-up read-only. Cache parcial disparou downloads de artefatos Gradle, sem instalação nova de SDK; volume e redirects não foram auditados. O AVD e APK próprios foram encerrados/removidos. Compatibilidade fora desta combinação e licenças transitivas completas seguem sem prova.

## Critérios de aceite

- [x] Plano e proposta HIL 2 concretos, com fontes, fatos, decisões e lacunas separados.
- [x] Inventário Android realizado sem instalação, boot ou build.
- [x] HIL 2 explícito antes de fixture/download/build/AVD.
- [x] Perfil e fixture implementados e validados no recorte aprovado.
- [x] Evidência e revisão independente concluídas no recorte local.
- [x] HIL 3 específico do mantenedor.
- [x] Estado atualizado e plano movido a `completed/` após execução aceita.

## Resultado da execução

HIL-016-EXEC-001 foi aprovado antes dos efeitos. Perfil/fixture/lock/wrapper criados. Gradle 9.4.1/AGP 9.2.1/KGP 2.2.10/Compose BOM 2026.09.00 compilaram; 2 unitários, 3 instrumentados, build e cópia limpa final offline passaram. Primeiro instrumentado falhou com Espresso 3.5.0; segundo com expectativas de texto; ambos preservados e corrigidos. UI final conferida no AVD em retrato/paisagem; “Aumentar”/“Limpar” em paisagem são observação manual sem dump versionado. AVD desligado, app desinstalado, SDK sem novos componentes. Parecer independente inicial pediu correções; follow-up confirmou todas, sem bloqueador técnico. [HIL-016-ACCEPT-001](../../validation/FRIDAY-016-acceptance.md) aceitou somente essa combinação local. Sem commit, push, CI, release ou publicação.
