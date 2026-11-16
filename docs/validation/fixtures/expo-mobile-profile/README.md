# Fixture FRIDAY-015

Pequena aplicação fictícia para validar o perfil Expo/React Native. O conteúdo é sintético e fica no SQLite local do AVD; não há conta nem serviço remoto. A aparência é provisória.

O pacote está isolado nesta pasta. `package.json` e `pnpm-lock.yaml` registram a combinação efetiva. Os scripts disponíveis são `pnpm run typecheck` e `pnpm test`; a validação autorizada também usa `pnpm exec expo install --check`, `pnpm exec expo export --platform android` e `pnpm exec expo run:android --no-bundler`. O relatório em `../../FRIDAY-015-expo-mobile-profile.md` distingue checks concluídos de provas pendentes. Esta fixture não é aplicativo da FRIDAY, instalador nem template de produção.
