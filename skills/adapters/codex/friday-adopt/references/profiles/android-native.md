# android-native

## Seleção e limites

Use quando o produto selecionar **Android nativo em Kotlin**. Inspecione Gradle, AGP, Kotlin, SDK, UI, arquitetura e convenções do consumidor antes de sugerir mudanças. Expo/React Native é outro perfil; componentes web não são reutilizados por inferência. Esta referência não instala toolchain nem converte um projeto existente.

## Solução condicional

- Alinhe JDK, Gradle, AGP, Kotlin/Compose Compiler e `compileSdk` por documentação das versões reais. O Compose BOM alinha bibliotecas Compose, não o compilador; use versões fixas e registre o grafo resolvido. Em AGP 9, avalie built-in Kotlin antes de aplicar `org.jetbrains.kotlin.android`.
- Reuse Activity, navegação, tema, design system e injeção de dependências existentes. Em projeto novo sem UI, Compose com Material 3 é uma opção; implemente só os componentes do recorte. Registre aparência provisória se faltar direção visual.
- Eleve estado para o dono adequado. `rememberSaveable` preserva apenas estado curto de UI; dados persistentes exigem armazenamento próprio. Room, DataStore, WorkManager, Hilt, coroutines/Flow e Retrofit/OkHttp entram somente com necessidade explícita e testes correspondentes.
- Trate teclado, foco, semântica, contraste, tamanhos de toque, configuração/recriação, Back, permissões e estados de erro conforme o fluxo real. Não use a fixture FRIDAY como scaffold universal.
- Gradle pode baixar artefatos e componentes SDK. Antes de build, apresente repositórios, downloads e efeitos; para impedir instalação implícita de SDK, use `android.builder.sdkDownload=false` no projeto quando esse for o limite aprovado.

## Verificação e evidência

Registre versões efetivas, SDK/AVD/device, comandos e falhas. Teste lógica pura no host e UI Compose em instrumentação quando o cenário exigir interação nativa. Verifique recriação, teclado, acessibilidade e screenshots no alvo real; build isolado não prova comportamento. Distinga teste em AVD de device físico, produção e outros Androids. Migrações, rede e background work só podem ser declarados testados com cenário próprio.

FRIDAY-016 recebeu HIL 3 somente para a combinação local macOS arm64/JDK 17, Gradle 9.4.1, AGP 9.2.1, Kotlin/Compose plugin 2.2.10, Compose BOM 2026.09.00, SDK 37 e AVD Android 17 arm64. Build debug, dois testes unitários, três instrumentados Compose e inspeção visual passaram; uma cópia limpa repetiu os checks offline com o cache local. A interação “Aumentar”/“Limpar” em paisagem é observação manual sem dump preservado. Isso não prova device físico, outras versões, produção, execução no cliente Claude ou instalação sem cache. FRIDAY-015 aceitou somente Expo/React Native em decisão separada.

Fontes: [AGP 9.2](https://developer.android.com/build/releases/agp-9-2-0-release-notes), [built-in Kotlin](https://developer.android.com/build/migrate-to-built-in-kotlin), [Compose BOM](https://developer.android.com/develop/ui/compose/bom), [Compose Compiler](https://developer.android.com/develop/ui/compose/setup-compose-dependencies-and-compiler), [estado](https://developer.android.com/develop/ui/compose/state-saving), [testes Compose](https://developer.android.com/develop/ui/compose/testing), [SDK auto-download](https://developer.android.com/studio/intro/update). Autoria própria FRIDAY conforme HIL-003/FRIDAY-016, MIT; sem código upstream incorporado.
