# expo-mobile

## Seleção e limites

Use quando o produto selecionar Expo/React Native. Inspecione `package.json`, lock, SDK, plataformas e arquitetura do consumidor. Preserve navegação, componentes e convenções existentes. Android nativo Kotlin/Compose e UI web são perfis separados; Mantine, styled-components e React Hook Form DOM não são componentes nativos.

## Implementação

- Fixe versões coordenadas com o Expo SDK e confira `expo install --check`; não atualize React Native ou módulos nativos isoladamente.
- Para navegação, use o router existente. Expo Router é opção quando selecionado; valide rotas, retorno, deep links relevantes e estados vazios/erro.
- SQLite serve dados locais offline; migrações e atualização de schema exigem plano próprio. Use parâmetros para valores SQL, valide entrada e trate falha de leitura/escrita.
- Preserve componentes acessíveis, rótulos, alvos de toque, foco, teclado e rolagem. Sem direção visual final, registre a aparência como provisória e limite-a ao recorte.
- Expo Go, development build, EAS e lojas têm capacidades e efeitos distintos. Confirme módulos nativos necessários antes de escolher. Não instale serviços, credenciais ou CLI global por efeito deste perfil.

## Verificação e evidência

TypeScript strict, testes Jest/RNTL pertinentes, export e build local não substituem interação no dispositivo alvo. Verifique navegação, validação, teclado, CRUD, estados e persistência após reiniciar o app. Registre SDK, versões, OS, arquitetura, AVD/device, comandos, screenshots, falhas e teardown. Não extrapole Android para iOS ou web preview para nativo.

FRIDAY-015 validou no recorte local Expo 58.0.23, React Native 0.88.1, Expo Router 58.0.30 e expo-sqlite 58.0.15 em macOS arm64/AVD Android 17 arm64. Frozen install, strict TypeScript, quatro testes e export passaram após correções. O build e a interação Android foram observados antes dessas correções JavaScript; o follow-up independente as aprovou com notas sem repetir o AVD. O mantenedor aceitou esse alcance em HIL-015-ACCEPT-001. Consulte relatório e aceite para limites; iOS, Claude e produção não foram validados.

Fontes: [Expo SDK 58](https://docs.expo.dev/versions/v58.0.0/), [Expo Router](https://docs.expo.dev/versions/v58.0.0/sdk/router/), [SQLite](https://docs.expo.dev/versions/v58.0.0/sdk/sqlite/), [testes](https://docs.expo.dev/develop/unit-testing/), [development builds](https://docs.expo.dev/develop/development-builds/introduction/). Autoria própria FRIDAY conforme HIL-003/FRIDAY-015, MIT; sem código upstream incorporado.
