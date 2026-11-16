# FRIDAY-015 — Perfil Expo e React Native

> **Gate:** HIL 2 aprovado pelo mantenedor em 10/11/2026; execução condicionada ao preflight e aos limites deste pacote.
>
> **Proponente:** coordenação FRIDAY · **Data:** 10/11/2026

## Objetivo

Validar na prática o perfil condicional Expo/React Native em uma fixture mobile local pequena, incluindo navegação, persistência offline e interação nativa no Android. Registrar versões, configuração, evidências e limites. Isso amplia os perfis práticos da FRIDAY sem transformar a fixture em produto ou template universal.

## Estado e fatos observados

- FRIDAY-012 web e FRIDAY-013 Nest/PostgreSQL receberam HIL 3 em seus recortes. FRIDAY-014 Nest/MongoDB está implementada, com verificação técnica repetida e revisão independente aprovada no follow-up; seu HIL 3 continua pendente. Este pacote não marca FRIDAY-014 como aceita.
- Expo e Android Kotlin são perfis distintos no desenho aprovado. Esta tarefa cobre somente Expo/React Native; não cobre Kotlin/Compose.
- O ambiente observado em 10/11/2026 é macOS arm64, Node `24.14.0`, pnpm `12.4.1`, Java `17.0.19`, Android SDK 37.1 e Android Emulator `36.6.11`. Há um AVD `Pixel_10_Pro_XL` e imagem Google Play arm64 instalada; não havia ADB device rodando.
- `xcode-select -p` aponta para Command Line Tools e `xcodebuild -version` falha porque o Xcode completo não está instalado. Portanto não há build nem teste iOS local nesta proposta.
- A documentação atual do Expo indica SDK 58 com React Native 0.88/React 19.3 e requer development build para projetos novos SDK 58 enquanto Expo Go atravessa a transição de versão. A tabela SDK informa Node mínimo 22.13.x; a engine do pacote Expo aceita a linha Node 24 a partir de 24.3. Node local atende a ambos; a compatibilidade total do toolchain só será provada após autorização e instalação da fixture.

## Composição proposta

Usar o conjunto padrão do template Expo SDK 58, reduzido às dependências usadas por uma única fixture Android, com lockfile frozen. Pins npm consultados para esta proposta:

| Pacote | Pin proposto |
| --- | --- |
| Expo | `58.0.23` |
| React Native | `0.88.1` |
| React | `19.3.0` |
| Expo Router | `~58.0.30` |
| `expo-sqlite` | `~58.0.15` |
| `jest-expo` | `58.0.14` |
| `@testing-library/react-native` | `14.1.0` |
| `test-renderer` | `1.3.0` |
| TypeScript / `@types/react` | `~6.0.3` / `~19.3.0` |

Versões exatas, peers, engines, scripts, integridades e lista direta/transitiva serão rechecadas contra docs versionadas/registry na implementação autorizada e gravadas no relatório/lock. `expo install --check` confirma compatibilidade das bibliotecas SDK; pins coordenados pelo SDK não serão atualizados independentemente. Não adotar plugin Expo oficial para agentes nem instalar CLI global.

## Fixture e cenários

Diretório: `docs/validation/fixtures/expo-mobile-profile/`.

Entregar uma lista fictícia de tarefas de oficina com rotas Expo Router: criar tarefa, exibir lista, alterar estado, filtrar e remover. `expo-sqlite` persiste os itens localmente e a tela deve reler o estado após reiniciar o processo/app. Interface usa apenas componentes React Native/Expo pertinentes, com rótulos acessíveis, foco/teclado, rolagem e estados vazios/erro/sucesso. Sem conta, rede, credenciais, telemetria, publicação ou dados pessoais.

Validar `expo install --check`, TypeScript strict, export Android, testes Jest/RNTL para validação/CRUD/rotas/estados e prova observável no AVD existente: build/development client, lançamento, navegação, teclado, criação/edição e persistência após restart. Capturas e versão do emulador entram nas evidências; não usar preview web como prova Android. Se o AVD não iniciar com a configuração atual, interromper apenas a prova nativa, preservar os artefatos/testes que passaram e relatar o bloqueio sem baixar outra imagem ou criar um device alternativo sem nova autorização.

O escopo nativo prático limita-se à combinação Android arm64 instalada. Não afirmar funcionamento iOS, dispositivos físicos, publicação, builds EAS/Expo cloud, OTA, notification/auth/security modules ou produção. A documentação do perfil poderá descrever decisões para Android e iOS, mas deve marcar a evidência iOS como pendente.

## Comandos e efeitos para autorização HIL 2

Com diretório de trabalho sempre dentro da fixture:

```sh
pnpm install --ignore-scripts --ignore-workspace --store-dir /tmp/friday015-pnpm-store
pnpm install --frozen-lockfile --ignore-scripts --ignore-workspace --store-dir /tmp/friday015-pnpm-store
pnpm exec expo install --check
pnpm run typecheck
pnpm test
pnpm exec expo export --platform android
pnpm exec expo run:android
adb shell am force-stop <package-id>
adb shell monkey -p <package-id> 1
```

HIL 2 autorizará editar apenas fixture, perfil core `expo-mobile`, catálogo, referências/cópias correspondentes dos cinco contratos, dez adapters e proveniência, relatórios/evidências, plano, `EXECUTION-STATE`, `SOURCES` e `HANDOFF`. Também autorizará download dos pacotes npm fixados, build local no Android/Gradle toolchain já instalado, boot temporário do AVD já existente, testes e teardown/parada do emulador iniciado pela própria tarefa. Pacotes/cache da fixture ficam em `/tmp/friday015-pnpm-store`; node_modules/build/evidências permanecem em seu escopo documentado. Tráfego somente aos registries npm consultados.

Antes da execução, validar ownership/nome do AVD, runtime de Java/SDK/build-tools e que não há outro Expo Metro server ou aplicação Friday015 ativa. Não interromper emulador/serviço alheio. Interromper se o AVD existente for incompatível, Xcode se tornar necessário ou a instalação pedir mudanças globais.

## Fora de escopo

iOS build/simulator e instalação de Xcode; device físico; EAS/Expo account, cloud, stores, assinatura ou publicação; instalar ferramentas globais, alterar settings de cliente, instalar plugin MCP/skills externos; APIs externas, autenticação, dados reais, bibliotecas de estilo não necessárias, dependências na raiz, perfil Kotlin/Android, runtime/helper, instalador, commit, push e release.

## Revisão e aceite

Se executada, a entrega terá revisão Orca serial independente de até 2 contextos Codex/4 turnos, com contadores separados de FRIDAY-008/012/013/014. HIL 3 decidirá a combinação, os cenários e a evidência Android concretos; não estende cobertura a iOS ou clientes.

## Decisão HIL 2

- [x] Aprovado para executar exatamente este pacote.
- [ ] Aprovado com alterações — registrar abaixo.
- [ ] Adiado/recusado.

O “vamos prosseguir” do mantenedor autoriza preparar a próxima proposta do roadmap; não substitui esta decisão sobre instalação/build/emulador.

Notas do mantenedor:

**HIL-015-EXEC-001 — 10/11/2026:** o mantenedor respondeu literalmente “sim” à pergunta: “Autoriza executar esse pacote, incluindo dependências isoladas, build local, testes no AVD Android existente e revisão Orca, sem iOS nem publicação?”. A aprovação refere-se à proposta apresentada acima, sem alterações. Foi registrada antes de instalação, build ou boot. Não aceita HIL 3 da FRIDAY-014 nem antecipa o aceite final desta tarefa.

**HIL-015-NET-002 — 10/11/2026:** após o wrapper Gradle baixar sua distribuição de `services.gradle.org`, o mantenedor respondeu “autorizado” à proposta de ampliar somente o tráfego necessário ao build local para `services.gradle.org`, `plugins.gradle.org`, Google Maven e Maven Central. A decisão permite retomar build e prova Android no escopo já aprovado; não amplia plataformas, serviços Expo, publicação ou instalação global.

**Continuidade do toolchain — 10/11/2026:** após a instalação automática de Build-Tools 37.0.0 e Platform 37.0 pelo Gradle, o mantenedor perguntou “precisamos desinstalar o build-tools?”. A orientação registrada é manter os dois componentes já instalados para a prova local, sem nova instalação global por inferência. O comando será interrompido se solicitar outros componentes de máquina. Esta resposta não é HIL 3.
