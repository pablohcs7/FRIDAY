# FRIDAY-015 — aceite HIL 3

> **Status:** aceito pelo mantenedor no recorte Android observado.

## Entrega para avaliação

O perfil condicional Expo/React Native e a fixture local foram implementados. Combinação observada: Expo 58.0.23, React Native 0.88.1, React 19.3.0, Expo Router 58.0.30, expo-sqlite 58.0.15, Node 24.14.0/pnpm 12.4.1, macOS arm64 e AVD Android 17 arm64 `Pixel_10_Pro_XL`. Instalação frozen, peers/Expo check, TypeScript strict, quatro testes Jest/RNTL e export Android passaram após as correções. Um APK debug local foi compilado e instalado; no AVD foram observados criação, detalhe, estado, filtro, releitura do SQLite após encerramento/novo launch e remoção confirmada. Capturas, registro de interação e falhas intermediárias constam no [dossiê](evidence/FRIDAY-015-expo-mobile-profile/README.md) e no [relatório](FRIDAY-015-expo-mobile-profile.md).

A revisão independente R-015-01 rejeitou quatro achados. O follow-up R-015-02 aprovou as correções com notas, sem bloqueador. A prova nativa antecede as correções JavaScript; os checks posteriores validaram o bundle e o retry SQLite, mas não repetiram a interação no AVD. O registro de interação é transcrição sanitizada do autor. iOS, device físico, cliente Claude, produção, EAS/cloud, OTA e publicação não foram testados. A aparência da fixture é provisória. FRIDAY-014 HIL 3 é decisão separada.

## Decisão

- [x] Aceito o recorte Android observado e as limitações acima.
- [ ] Solicito correções ou evidência adicional — registrar abaixo.
- [ ] Adiado ou recusado.

**HIL-015-ACCEPT-001 — 10/11/2026:** após receber a pergunta “Você aceita a FRIDAY-015 nesse recorte Android e com essas limitações, ou quer evidência adicional antes do aceite?”, o mantenedor respondeu literalmente “pode prosseguir”. No contexto dessa decisão binária e da entrega apresentada, a resposta autoriza concluir o aceite do recorte Android observado. Não equivale a validação iOS, cliente Claude, produção ou publicação, nem resolve o HIL 3 separado da FRIDAY-014.

Plano FRIDAY-015 arquivado e `EXECUTION-STATE`/`HANDOFF` reconciliados. Este aceite não autoriza commit, push ou publicação.
