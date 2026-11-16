# Fixture Android nativa — FRIDAY-016

Esta fixture fictícia valida o perfil Kotlin/Jetpack Compose da FRIDAY. Não é aplicativo, template ou instalador da FRIDAY. Preço e quantidade são dados sintéticos; não há rede, conta ou persistência após fechar o app. A aparência é provisória.

Consulte a proposta HIL 2 e o relatório de validação antes de executar. O projeto usa o SDK local, Gradle Wrapper fixado e `android.builder.sdkDownload=false` para impedir instalação automática de componentes Android. Não aceite novos downloads de SDK, repositórios ou hosts sem reconciliar o escopo aprovado.

Os comandos aplicáveis são `./gradlew :app:testDebugUnitTest`, `./gradlew :app:assembleDebug` e, com o AVD autorizado ativo, `./gradlew :app:connectedDebugAndroidTest`. Registrar versão efetiva, resultados e limites no relatório. A pasta não participa do build da raiz.

## Wrapper e avisos

`gradlew`, `gradlew.bat`, `gradle/wrapper/gradle-wrapper.jar` e `gradle-wrapper.properties` foram gerados pelo Gradle 9.4.1 oficial, a partir da distribuição em cache. Os scripts preservam o cabeçalho Apache-2.0. O JAR tem SHA-256 `55243ef57851f12b070ad14f7f5bb8302daceeebc5bce5ece5fa6edb23e1145c`, igual ao [checksum oficial](https://gradle.org/release-checksums/); a distribuição binária declarada tem SHA-256 `2ab2958f2a1e51120c326cad6f385153bb11ee93b3c216c5fccebfdfbb7ec6cb`. [Licença](gradle/wrapper/GRADLE-LICENSE.txt) e [NOTICE](gradle/wrapper/GRADLE-NOTICE.txt) vieram da mesma distribuição Gradle 9.4.1. Esses avisos não substituem uma auditoria de todas as dependências transitivas resolvidas para o aplicativo.
