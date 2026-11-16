# Perfis técnicos condicionais

Perfis apoiam a capacidade selecionada; não são skills, instalador ou escolha automática de stack. Inspecione manifests/lock, arquitetura, UI e comandos do consumidor antes de selecionar. Preserve sua base existente; a combinação da fixture não autoriza migração ou versões universais.

| ID | Carregar quando | Estado e alcance |
| --- | --- | --- |
| [typescript-base](typescript-base.md) | Houver TypeScript executável no escopo | Documentado; combinação prática em validação FRIDAY-012 |
| [react-web](react-web.md) | A solução selecionada usar UI React/Next.js | Documentado; SSR/hidratação/portals em validação FRIDAY-012 |
| [web-forms](web-forms.md) | Houver formulário web no recorte | Documentado; RHF/Zod/Mantine em validação FRIDAY-012 |
| [nestjs-api](nestjs-api.md) | A solução selecionada tiver API NestJS | Testado em FRIDAY-013 no recorte local documentado; não generaliza para autenticação, produção ou outras combinações |
| [postgres-typeorm](postgres-typeorm.md) | O requisito relacional selecionar PostgreSQL + TypeORM | Testado em FRIDAY-013 com PostgreSQL 18.6, migration run/revert e HTTP/persistência no recorte local; consulte limites do aceite |
| [expo-mobile](expo-mobile.md) | O produto selecionar Expo/React Native | Aceito em HIL 3 no recorte FRIDAY-015 Android 17 arm64 local; iOS não testado |
| [android-native](android-native.md) | O produto selecionar Android nativo Kotlin/Jetpack Compose | Aceito em HIL 3 no recorte FRIDAY-016 Kotlin/Compose em AVD Android 17 arm64 local; sem generalizar outras combinações |
| [mongodb-mongoose](mongodb-mongoose.md) | O contrato selecionar documentos MongoDB em aplicação Mongoose | Aceito em HIL 3 no recorte local FRIDAY-014; não generaliza a outras versões, topologias ou produção |

Carregue somente os perfis aplicáveis. `tested` exige combinação, plataforma, comandos, evidências e limites reais; presença do recurso ou build isolado não basta. A fixture é instrumento de validação local, não scaffold padrão. Os perfis NestJS têm evidência local para PostgreSQL/TypeORM (FRIDAY-013) e MongoDB/Mongoose (FRIDAY-014), limitada às combinações registradas; não implica produção nem execução dos clientes. Expo foi aceito no recorte Android FRIDAY-015; Kotlin/Android nativo foi aceito separadamente no recorte local FRIDAY-016. Nenhum desses aceites prova execução dos clientes ou reuso de biblioteca DOM em mobile.

Autoria própria FRIDAY conforme HIL-003/FRIDAY-012/FRIDAY-013/FRIDAY-014/FRIDAY-015/FRIDAY-016, MIT, sem código upstream incorporado. Referências oficiais estão nos perfis; consultar uma fonte não comprova integração.
