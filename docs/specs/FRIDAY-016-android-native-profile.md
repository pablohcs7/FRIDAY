# FRIDAY-016 — Proposta HIL 2: Android nativo

> **Gate:** HIL 2 aprovado pelo mantenedor em 11/11/2026 no recorte abaixo.
>
> **Data:** 11/11/2026 · **Recorte:** Kotlin, Jetpack Compose e Android local

## Objetivo e fronteira

Implementar o perfil condicional `android-native` e validá-lo em uma fixture fictícia pequena de Kotlin/Jetpack Compose. O resultado pretendido é um recorte observado, com versões, build, testes instrumentados e interação no AVD identificados. A fixture sob `docs/validation/fixtures/` serve apenas para validar instruções do kit. Não é aplicativo, runtime ou instalador da FRIDAY. O aceite Expo/React Native [FRIDAY-015](../validation/FRIDAY-015-acceptance.md) e o Nest/MongoDB [FRIDAY-014](../validation/FRIDAY-014-acceptance.md) permanecem limitados aos próprios recortes; nenhum deles valida Android nativo. Claude continua adiado.

## Fatos observados e decisões anteriores

| Classe | Registro |
| --- | --- |
| Decisão aprovada | [SOURCES](../research/SOURCES.md), [KIT-SPECIFICATION](../research/KIT-SPECIFICATION.md) e [TECHNICAL-PROFILES](../research/TECHNICAL-PROFILES.md) distinguem Android Kotlin de Expo e exigem perfil condicional, core independente, adapters autocontidos e evidência real para `tested`. Kotlin Multiplatform não foi selecionado. |
| Git observado | Em 11/11/2026, `main...origin/main` possui numerosas alterações locais anteriores, inclusive arquivos 014/015 ainda não rastreados. Nenhuma será descartada ou sobrescrita. |
| Host observado | macOS arm64; `java -version` = Zulu OpenJDK 17.0.19. `gradle` e `kotlinc` não estão no PATH. `ANDROID_HOME` aponta a `~/Library/Android/sdk`. |
| SDK observado | Platform `android-37.0` (API 37.0, extension 22), Build Tools `36.0.0` e `37.0.0`, platform-tools `37.0.0`, emulator `36.6.11`. AVD `Pixel_10_Pro_XL`: imagem `android-37.1/google_apis_playstore_ps16k/arm64-v8a`; `adb devices -l` vazio. |
| Cache observado | Diretórios locais do wrapper Gradle 9.4.1 e AGP 9.2.1 existem. Não se verificou se todo o grafo de dependências está em cache nem se o wrapper da fixture futura poderá reutilizá-los. |
| Não verificado | Build, testes, UI, acessibilidade, estabilidade do AVD, compatibilidade Kotlin/Compose efetiva, licenças/avisos transitivos e volume de download. Nenhuma prova Android nativa foi executada. |

## Composição técnica proposta

Usar **um módulo `:app`**, Kotlin DSL e Gradle Wrapper com `distributionSha256Sum` verificado antes de executar; repositórios limitados a Gradle Plugin Portal, Google Maven e Maven Central, sem Maven Local ou repositório externo. Fixar versões, sem `+`, `latest` ou atualização dinâmica. A seleção prioriza o Gradle 9.4.1 já presente e a compatibilidade publicada de [AGP 9.2](https://developer.android.com/build/releases/agp-9-2-0-release-notes). Presença local não equivale a combinação testada.

| Elemento | Pin/limite proposto | Base e condição |
| --- | --- | --- |
| Android Gradle Plugin | `9.2.1` | [Release notes AGP 9.2](https://developer.android.com/build/releases/agp-9-2-0-release-notes): API máxima 37.0, Gradle mínimo/padrão 9.4.1, Build Tools 36.0.0, JDK 17. |
| Gradle Wrapper | `9.4.1` | Versão exigida por AGP 9.2; distribuição em cache, checksum oficial a registrar antes do uso. |
| Kotlin/Compose compiler | built-in Kotlin do AGP 9.2 + `org.jetbrains.kotlin.plugin.compose` `2.2.10` como candidato coordenado | [AGP 9 built-in Kotlin](https://developer.android.com/build/migrate-to-built-in-kotlin) dispensa `org.jetbrains.kotlin.android`; [Compose compiler](https://developer.android.com/develop/ui/compose/setup-compose-dependencies-and-compiler) requer plugin da mesma versão Kotlin. A release note AGP 9.2 lista KGP 2.2.10 como default, mas também menciona atualização posterior; **versão efetiva e resolução do plugin precisam de preflight**. Se resolver outra versão, parar e reapresentar o par antes de compilar. |
| Android SDK | `compileSdk = 37`, `targetSdk = 37`, `minSdk = 26`, Build Tools `36.0.0` | `compileSdk` 37.0/Build Tools instalados; min/target são escolha proposta para a fixture, não promessa de compatibilidade fora do AVD 37.1. Sem NDK. |
| Compose BOM estável | `2026.09.00` | [BOM oficial](https://developer.android.com/develop/ui/compose/bom) alinha bibliotecas Compose, mas não o compilador Kotlin; [setup](https://developer.android.com/develop/ui/compose/setup-compose-dependencies-and-compiler) informa exigência de API 37/AGP 9 para Compose 1.12. Resolver e conferir metadata antes do build. |
| AndroidX | `androidx.activity:activity-compose:1.13.0`; `androidx.compose.material3:material3`, `ui-tooling-preview`, `ui-test-junit4` via BOM | [Activity](https://developer.android.com/jetpack/androidx/releases/activity), [setup Compose](https://developer.android.com/develop/ui/compose/setup-compose-dependencies-and-compiler). `ui-tooling` só debug; `ui-test-manifest` só se o teste exigir `createComposeRule`, não por padrão. |
| Testes | JUnit `4.13.2` para lógica pura; `androidx.test:runner:1.7.0` e `androidx.test.ext:junit:1.3.0` para instrumentação; `ui-test-junit4` via BOM | [AndroidX Test releases](https://developer.android.com/jetpack/androidx/releases/test), [Compose testing](https://developer.android.com/develop/ui/compose/testing). Runner/peers efetivos serão registrados após resolução. |

Não incluir Room, DataStore, Navigation, Hilt, WorkManager, coroutines/Flow ou rede sem cenário que os exija. A ausência é escolha de escopo desta fixture, sem mudar as orientações condicionais do perfil para projetos consumidores. Revisar metadados de dependências e avisos na resolução futura; esta proposta ainda não atesta licenças transitivas.

## Fixture mínima e cenários

Criar uma única Activity com uma tela Material 3 de **estimativa fictícia de peças**: campo de quantidade inteira, ajuste por botões, preço unitário sintético fixo, total derivado e ação de limpar. Estado inicial, entrada inválida, limites, foco/teclado, botão desabilitado, resultado e restauração de texto pequeno após recriação da Activity devem ser visíveis. Usar estado elevado e `rememberSaveable` apenas para a entrada curta, sem guardar listas ou dados de domínio em `Bundle`; [guia de estado](https://developer.android.com/develop/ui/compose/state-saving) recomenda preservar só estado pequeno de UI. A aparência é provisória e terá contraste, semântica/labels, alvos tocáveis e orientação verificáveis.

Testes propostos: unitário da regra de quantidade/total e entradas inválidas; instrumentados Compose com `createAndroidComposeRule` para estado inicial, digitação/erro, ajuste/limites, limpeza, semântica e restauração após `scenario.recreate()`; inspeção manual no AVD para teclado, rotação, botão Back e captura de estados inicial/erro/resultado. [Compose testing](https://developer.android.com/develop/ui/compose/testing) sustenta o runner instrumentado. Sem armazenamento persistente: `force-stop`/novo launch não devem ser relatados como persistência. Uma Activity única não justifica Navigation; Back é comportamento do sistema, não fluxo de rotas.

## Efeitos locais, rede e custos para decisão

Se aprovado, editar apenas o perfil core/catalog e cinco contratos pertinentes, as dez cópias em adapters com proveniência, a fixture isolada, validação/evidências, plano, `SOURCES`, `TECHNICAL-PROFILES`, `EXECUTION-STATE` e `HANDOFF`. Gerar lock/registro de versões resolvidas, wrapper e checksum. Não editar o pacote Expo, dependências da raiz, settings de clientes, instalador ou serviços externos.

O Gradle pode baixar a distribuição, plugins e bibliotecas por HTTPS. Permitir somente `services.gradle.org` para o wrapper, `plugins.gradle.org`, `dl.google.com`/Google Maven e `repo.maven.apache.org`/Maven Central para artefatos necessários. Redirects/CDNs e host efetivo devem ser identificados antes de ampliá-los; sem `mavenLocal()`, repositórios adicionais, JitPack, snapshots ou sincronização automática de Android Studio. Registrar origem, versão, hash quando disponível, quantidade aproximada e falhas. Cache pode reduzir transferência, mas não a elimina por pressuposição. Não há serviço pago, conta, cloud ou publicação previstos; haverá consumo local de rede, disco, CPU/RAM/energia e alterações de cache Gradle/SDK/AVD. Valores exatos são desconhecidos antes da resolução.

**Bloqueio de instalações automáticas:** escrever `android.builder.sdkDownload=false` no `gradle.properties` **da fixture** antes de qualquer sync/build. [Android Developers](https://developer.android.com/studio/intro/update) documenta que Gradle pode instalar pacotes SDK automaticamente se licenças já foram aceitas e que essa propriedade desativa o comportamento. Conferir explicitamente Platform 37.0/Build Tools 36.0.0 e parar se faltar componente, licença, NDK ou JDK; não rodar `sdkmanager --install`, `sdkmanager --licenses`, Android Studio sync ou instalação global por inferência. Wrapper/Gradle também podem fazer downloads de rede: iniciar apenas após o gate.

O AVD existente pode ser iniciado temporariamente **apenas após HIL 2**, desde que `adb devices` continue vazio e ownership esteja claro. Não criar/baixar outra imagem, apagar dados do AVD, interferir em emulador alheio ou deixar daemon próprio rodando. Conferir o estado antes e após, parar somente processos iniciados pela tarefa e preservar evidência sanitizada. Se o AVD falhar, registrar bloqueio da prova prática e submeter mudança de ambiente em novo HIL.

## Verificação e evidências futuras

Após o gate, executar no diretório da fixture, com `ANDROID_HOME` local e sem efeito na raiz: `./gradlew --version` (após checksum), `./gradlew :app:testDebugUnitTest`, `./gradlew :app:assembleDebug`, `./gradlew :app:connectedDebugAndroidTest`; instalar/abrir o APK debug no AVD com `adb` somente após conferir package id e ownership. Documentar comandos/exit codes, versões reais AGP/Gradle/Kotlin/BOM/SDK/AVD, grafo e repositórios efetivos, screenshots com hashes e limites. Uma cópia limpa com wrapper verificado deve repetir os checks aplicáveis; `connectedDebugAndroidTest` só pode ser marcado aprovado com AVD real. Revisão independente read-only sobre o pacote e HIL 3 devem decidir o recorte concreto; até lá `android-native` permanece `documented`, não `tested`.

## Decisão solicitada

**HIL-016-EXEC-001:** aprovar a implementação local exatamente neste recorte, inclusive downloads restritos do Gradle/artefatos, caches, build, testes instrumentados e uso temporário do AVD existente, sob `android.builder.sdkDownload=false` e paradas diante de componentes/hosts não previstos. Se o par Kotlin/Compose efetivo divergir do candidato, a execução para antes da compilação e retorna com proposta revisada.

- [x] Aprovado para executar este pacote.
- [ ] Aprovado com alterações registradas.
- [ ] Adiado ou recusado.

**HIL-016-EXEC-001 — 11/11/2026:** após receber a proposta concreta e a pergunta explícita sobre downloads restritos, build, testes e uso temporário do AVD, o mantenedor respondeu literalmente “sim pode executar”. A decisão autoriza este pacote, com as paradas e limites descritos; não antecipa HIL 3, commit, push ou publicação.

HIL 3 será uma decisão separada, depois das evidências.
