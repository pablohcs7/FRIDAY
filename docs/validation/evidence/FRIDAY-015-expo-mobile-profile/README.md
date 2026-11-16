# Evidências FRIDAY-015

Execução local em 10/11/2026. Fixture e lock: `../../fixtures/expo-mobile-profile/`. Instalação frozen, peers/Expo check, TypeScript strict, 4 testes Jest/RNTL após correções, export Android, build debug Android e interação no AVD `Pixel_10_Pro_XL` passaram no recorte descrito no [relatório](../../FRIDAY-015-expo-mobile-profile.md). HIL-015-EXEC-001 e HIL-015-NET-002 constam da proposta. Nenhum log bruto com caminhos pessoais foi incorporado.

| Captura | Estado | SHA-256 |
| --- | --- | --- |
| [android-restart.png](android-restart.png) | Tarefa concluída relida após `am force-stop` e novo launch | `e9444968fb648e3792b7b5a7dd8209e0eaf9abe9ab98cce571735828e0743388` |
| [android-filter.png](android-filter.png) | Filtro Concluídas com tarefa | `a788c085b3429f50cab697c89b9f7d046b6083b8de90ad84c0a36826bd026fd6` |
| [android-empty.png](android-empty.png) | Lista vazia após confirmação de remoção | `1ef19cc67df886c9efe899cd932d751d8d343816acfdf73dc9eda4a7274dab96` |

Falhas intermediárias: primeiro launch Metro tentou incluir teste em `app/`, corrigido movendo-o para `src/`; primeiras duas tentativas de build interrompidas por limites de rede e instalação automática no SDK global. A terceira tentativa terminou `BUILD SUCCESSFUL in 2m 53s` e instalou APK debug de 73 MB. AVD/Metro/daemon Gradle próprios foram encerrados; `adb devices` vazio. O [parecer original R-015-01](review-R-015-01.md) foi `rejected`; o [follow-up R-015-02](review-R-015-02.md) aprovou as correções com notas, sem bloqueador. [Registro sanitizado da interação](android-interaction.txt). [HIL-015-ACCEPT-001](../../FRIDAY-015-acceptance.md) aceitou o recorte Android observado.
