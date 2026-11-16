# FRIDAY-016 — aceite HIL 3

> **Status:** HIL-016-ACCEPT-001 aceito pelo mantenedor em 11/11/2026, somente no recorte observado.

## Entrega para avaliação

O [perfil condicional Android nativo](../../skills/core/profiles/android-native.md), as cópias para Codex/Claude e a fixture fictícia Kotlin/Jetpack Compose foram implementados sob HIL-016-EXEC-001. Combinação observada: macOS arm64, JDK 17.0.19, Gradle 9.4.1, AGP 9.2.1, Kotlin/Compose Compiler plugin 2.2.10, Compose BOM 2026.09.00, Activity Compose 1.13.0, Android SDK 37.0/Build Tools 36.0.0 e AVD Android 17/API 37.1 arm64. O lock e o Gradle Wrapper com checksums/avisos ficam na fixture.

Build debug, 2 testes unitários e 3 testes instrumentados Compose passaram. A cópia limpa da revisão final repetiu os checks offline com o cache local. Testes cobrem cálculo/entrada inválida, estado vazio, limite, aumento/limpeza, rótulo semântico do campo e restauração de texto curto após recriação da Activity. Capturas verificadas mostram retrato vazio, total com teclado, erro e paisagem com todos os controles visíveis. O autor observou Aumentar/Limpar em paisagem por UI dump, mas esse dump não foi salvo; essa sequência tem força de observação manual. [Relatório](FRIDAY-016-android-native-profile.md) e [dossiê](evidence/FRIDAY-016-android-native-profile/README.md).

Falhas históricas foram preservadas: Espresso 3.5.0 no Android 17, expectativas de texto do primeiro rerun e problemas visuais encontrados na inspeção. Fixar Espresso 3.7.0, ajustar teste/formatação/insets e compactar paisagem resolveu os problemas nos checks finais. O [parecer independente R-016-01](evidence/FRIDAY-016-android-native-profile/review-R-016-01.md) iniciou com achados P2/P3 e, no follow-up somente leitura, confirmou as correções sem bloqueador técnico; o revisor não repetiu Gradle/AVD. AVD foi parado, app desinstalado, orientação restaurada e SDK permaneceu sem componente novo. Caches Gradle locais permanecem; hosts/volume de rede efetivamente contatados não foram auditados em nível de pacote.

O aceite proposto é **somente** para a combinação e os cenários locais acima. Não cobre device físico, outros Androids, produção, persistência, rede, Kotlin Multiplatform, Expo/React Native, execução no cliente Claude, acessibilidade com leitor de tela, licença completa das dependências transitivas ou distribuição sem cache. A aparência da fixture é provisória; ela não é aplicativo, runtime, template universal nem instalador da FRIDAY. O HIL 3 da FRIDAY-014 e o da FRIDAY-015 continuam independentes e limitados aos seus recortes.

## Decisão HIL 3

- [x] Aceito a FRIDAY-016 no recorte e limites acima.
- [ ] Solicito correções ou evidência adicional — registrar abaixo.
- [ ] Adiado ou recusado.

**HIL-016-ACCEPT-001 — 11/11/2026.** Após a pergunta explícita “Você aceita a FRIDAY-016 no recorte e com os limites do pacote HIL 3, ou quer correções ou evidência adicional?”, o mantenedor respondeu “pode prosseguir”. O aceite alcança somente a combinação e os cenários locais descritos acima; a revisão independente confirmou as correções por leitura dos artefatos, sem repetir Gradle ou AVD. Os limites e as falhas históricas permanecem registrados. O perfil `android-native` pode ser classificado como testado nesse recorte, sem inferir execução do cliente Claude, compatibilidade geral, produção ou aceite Expo/React Native. O plano foi arquivado em [`completed/`](../plans/completed/FRIDAY-016-android-native-profile.md). Este aceite não autoriza commit, push, release ou publicação.
