# Evidências FRIDAY-016 — Android nativo

> Host macOS arm64; AVD Android 17 arm64. Logs sanitizados para caminhos pessoais. Resultados intermediários falhos preservados.

## Logs

| Arquivo | Conteúdo |
| --- | --- |
| [build-unit.txt](build-unit.txt) | Primeiro build debug e 2 unitários aprovados. |
| [instrumented.txt](instrumented.txt) | Falha inicial do Espresso 3.5.0 no Android 17. |
| [espresso-resolution.txt](espresso-resolution.txt) | `dependencyInsight` que mostrou Espresso 3.5.0 transitivo. |
| [instrumented-rerun.txt](instrumented-rerun.txt) | Falhas posteriores de expectativa de texto e agrupamento monetário. |
| [verification-final-v4.txt](verification-final-v4.txt) | Build, 2 unitários e 3 instrumentados aprovados antes do follow-up independente. |
| [followup-build.txt](followup-build.txt) e [followup-instrumented.txt](followup-instrumented.txt) | Build e 3 instrumentados aprovados após as correções de paisagem/semântica. |
| [clean-copy-offline-final.txt](clean-copy-offline-final.txt) | Cópia limpa da revisão final, sem outputs, checks repetidos offline com o cache da máquina. |
| [build-environment.txt](build-environment.txt) | AGP 9.2.1, KGP e Compose plugin 2.2.10 efetivos. |
| [emulator-boot-local.txt](emulator-boot-local.txt) | Tentativa de boot em background que encerrou; tentativa em sessão própria funcionou. |
| [review-R-016-01.md](review-R-016-01.md) | Parecer independente inicial e follow-up read-only, com achados e qualificações. |

O resultado final do JUnit XML local foi 2 testes unitários e 3 instrumentados, zero falhas/erros/skips. Os XML estão em `app/build/` e não são artefatos versionados. A cópia limpa foi feita em `/tmp`, sem guardar dados de terceiros. O lock versionável é [app/gradle.lockfile](../../fixtures/android-native-profile/app/gradle.lockfile).

## Capturas finais

| Estado | Arquivo | SHA-256 |
| --- | --- | --- |
| Vazio, retrato | [final-initial.png](final-initial.png) | `5f1585811f8ca431808cb2612b2e89f48a299d33bc498459abc19adbfa2bb714` |
| Total 12 peças e teclado | [final-result-keyboard.png](final-result-keyboard.png) | `89bdad65cd04346b5798d5392597fa42d0be2660a3665f7baf2a20d8ce5a5f5e` |
| Entrada 1200 inválida | [final-error.png](final-error.png) | `d17047419425458c80ac138b6f79884f700ca3a7a03b8d36a64644a7d537f5e3` |
| Paisagem, ação “Limpar” totalmente visível | [final-landscape.png](final-landscape.png) | `2b03b19bd4015ebaf8d4ccc48ea988dc32384f97761f84f2c4d4cc36244fe2a0` |

Wrapper JAR SHA-256 `55243ef57851f12b070ad14f7f5bb8302daceeebc5bce5ece5fa6edb23e1145c`, igual à [referência Gradle 9.4.1](https://gradle.org/release-checksums/). Distribuição binária fixada em `2ab2958f2a1e51120c326cad6f385153bb11ee93b3c216c5fccebfdfbb7ec6cb`. [Licença](../../fixtures/android-native-profile/gradle/wrapper/GRADLE-LICENSE.txt) e [NOTICE](../../fixtures/android-native-profile/gradle/wrapper/GRADLE-NOTICE.txt) do Gradle estão preservados. Lock SHA-256 `fca272b3cc68478a11b3afe5731b958142a34486319de4d87a8fec27df7378c9`; APK debug local da revisão final SHA-256 `2e79f108b167113b737cc631a8cfce5b8aaccda96c08cc61aec7a1317ce52925`. O APK permanece apenas no build ignorado da fixture.
