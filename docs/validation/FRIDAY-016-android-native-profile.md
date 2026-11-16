# FRIDAY-016 — Validação do perfil Android nativo

> **Status:** execução técnica local e revisão independente concluídas; HIL-016-ACCEPT-001 aceito no recorte observado.
>
> **Data:** 11/11/2026 · **Autorização:** HIL-016-EXEC-001

## Recorte exercitado

A [proposta aprovada](../specs/FRIDAY-016-android-native-profile.md) produziu o perfil condicional `android-native`, roteamento nos cinco contratos core, dez cópias autocontidas nos adapters Codex/Claude e uma [fixture fictícia](fixtures/android-native-profile/README.md) de estimativa de peças. A fixture é apenas validação, não aplicativo, runtime, scaffold ou instalador da FRIDAY. Nenhum projeto consumidor ou cliente Claude foi executado. O perfil Expo mantém seu aceite próprio.

Combinação local observada: macOS arm64, Zulu JDK 17.0.19, Gradle Wrapper 9.4.1, AGP 9.2.1, built-in Kotlin/KGP 2.2.10, Compose Compiler plugin 2.2.10, Compose BOM 2026.09.00, Activity Compose 1.13.0, Espresso 3.7.0, `compileSdk` 37.0, Build Tools 36.0.0 e AVD `Pixel_10_Pro_XL` Android 17/API 37.1 arm64, emulator 36.6.11. O [lock Gradle](fixtures/android-native-profile/app/gradle.lockfile) fixa 307 linhas de dependências por configuração; o wrapper fixa a distribuição e seu SHA-256. Gradle embute Kotlin 2.3.0 para scripts, distinto do KGP 2.2.10 do aplicativo. O [build environment](evidence/FRIDAY-016-android-native-profile/build-environment.txt) confirma o par AGP/KGP/Compose plugin; o grafo resolvido fica no lock.

## Checks executados

| Check | Resultado e evidência |
| --- | --- |
| Wrapper | `./gradlew --offline --no-daemon --version` retornou Gradle 9.4.1/JDK 17.0.19; JAR SHA-256 conferiu com a [referência oficial](https://gradle.org/release-checksums/). A distribuição em cache não foi baixada. |
| Build e lógica | `:app:testDebugUnitTest :app:assembleDebug` passou: 2 testes unitários, 0 falhas; APK debug SHA-256 registrado no [dossiê](evidence/FRIDAY-016-android-native-profile/README.md). |
| Compose no AVD | `:app:connectedDebugAndroidTest` final passou 3/3, sem skip/falha, cobrindo vazio, aumento/limpeza, entrada inválida, limite 999, rótulo acessível do campo e restauração de entrada curta após `scenario.recreate()`. API de teste v2 usada na versão final. |
| Cópia limpa | Revisão final copiada sem `build/` nem `.gradle/` para `/tmp`; `./gradlew --offline` repetiu unitários, assemble e 3 instrumentados: 72 tasks executadas, sucesso. O mesmo cache Gradle da máquina foi reutilizado; isso não prova instalação sem cache ou outra plataforma. |
| Paridade e links | Comparação byte a byte das dez cópias de perfil/catálogo com o core, dez rotas nos adapters e cinco rotas core passou. Links relativos alterados verificados sem pendências. |
| Interação visual | AVD exibiu estado inicial, total `R$ 15,00` para 12 peças com teclado numérico, erro para `1200`, paisagem e Back para o launcher. Após o ajuste compacto, “Limpar” ficou totalmente visível em paisagem. O autor tocou “Aumentar” e “Limpar” em paisagem e observou total `R$ 1,25` seguido de estado vazio no UI dump; essa transcrição não foi preservada como arquivo, logo é observação manual, não prova reproduzível no dossiê. O retorno após `force-stop` mostrou estado vazio, coerente com a ausência de persistência; não foi tratado como prova de armazenamento. [Capturas](evidence/FRIDAY-016-android-native-profile/README.md). |
| Teardown | Orientação restaurada (`accelerometer_rotation=1`, `user_rotation=0`), APK da fixture desinstalado (`Success`), AVD iniciado pela tarefa encerrado, `adb devices -l` vazio. Plataformas e Build Tools do SDK conferidos após build, sem componente novo. |

Não se aplicam TypeScript, pnpm, CI ou testes de instalador a esta fixture. Lint Android ainda não foi executado; o escopo aprovado exigia unitários, assemble e instrumentação. Revisão de licenças transitivas e reprodutibilidade em máquina sem cache permanecem não verificadas.

## Falhas intermediárias preservadas

1. `./gradlew help --offline` falhou antes da resolução porque o marcador do plugin AGP não estava no cache; o mesmo `help` online passou com repositórios declarados, sem instalar SDK. O primeiro `nohup emulator` encerrou antes do boot; lançamento interativo em sessão própria funcionou.
2. O primeiro `connectedDebugAndroidTest` falhou antes dos cenários: Compose resolveu Espresso 3.5.0 transitivamente e ele tentou acessar `InputManager.getInstance()` indisponível no Android 17. `dependencyInsight` confirmou 3.5.0. Fixar `androidx.test.espresso:espresso-core:3.7.0`, versão estável [AndroidX Test](https://developer.android.com/jetpack/androidx/releases/test), removeu essa falha.
3. O rerun chegou às asserções e revelou que `assertTextContains` exigia `substring = true` e que o total de 999 precisava de agrupamento local. O teste e a formatação monetária foram corrigidos. Uma advertência de API de teste obsoleta motivou a migração para `junit4.v2.createAndroidComposeRule`; 3/3 passaram depois.
4. A inspeção das primeiras capturas encontrou ícones claros da barra de status sobre fundo claro e título próximo da barra em paisagem com teclado. Tema, insets e espaçamento foram ajustados. O primeiro parecer independente ainda identificou “Limpar” parcialmente cortado em paisagem, ausência de asserção semântica explícita e aviso incompleto do Gradle Wrapper. O layout foi compactado nessa orientação; o campo ganhou descrição semântica testada; licença/NOTICE e origem/hash do wrapper foram registrados. Build, 2 unitários, 3 instrumentados e cópia limpa offline passaram na revisão final. Os logs das falhas permanecem no dossiê, sem reinterpretá-los como passes.

## Efeitos e limites

O Gradle baixou artefatos que faltavam no cache para a fixture. Os únicos repositórios configurados foram Google Maven, Maven Central e Gradle Plugin Portal; a distribuição veio do cache local. Não houve monitoramento de rede em nível de pacote, então os hosts/redirects efetivamente contatados e o volume de tráfego não estão auditados. Não houve serviço pago, conta, cloud, dependência da raiz, configuração de cliente, instalador, commit, push ou publicação. Caches Gradle locais permaneceram. Os logs textuais entregues foram sanitizados para caminhos pessoais; screenshots contêm apenas a fixture e a UI do AVD.

O resultado não valida device físico, outros Androids, produção, acessibilidade com leitor de tela, persistência, migrações, rede, backend, Kotlin Multiplatform, Expo, cliente Claude ou instalação em projeto consumidor. A aparência é provisória. [HIL-016-ACCEPT-001](FRIDAY-016-acceptance.md) aceitou somente esta combinação e os cenários observados; `tested` não se generaliza além deles.

## Revisão independente

O primeiro parecer [R-016-01](evidence/FRIDAY-016-android-native-profile/review-R-016-01.md) apontou corte do botão em paisagem, aviso do Gradle Wrapper incompleto, ausência de asserção semântica e estado documental pendente. O follow-up somente leitura confirmou as três correções técnicas, hashes, paridade e logs, sem repetir build/AVD. Pediu reconciliar os registros e qualificar a interação manual em paisagem, tratadas neste relatório e no plano. O parecer final não encontrou bloqueador técnico para submeter HIL 3 neste recorte local; o aceite posterior foi decisão própria do mantenedor.
