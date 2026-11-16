# FRIDAY-014 — Evidências MongoDB/Mongoose

- `frozen-install.txt`: instalação frozen da fixture com lifecycle scripts desabilitados e store em `/tmp/friday014-pnpm-store`.
- `dependencies.json`: inventário direto com campos `path` absolutos omitidos.
- `input-sha256.txt`, `source-sha256.json`: hashes dos manifestos e fonte executável da fixture.
- `typecheck.txt`, `build.txt`: typecheck strict e build sem banco.
- `offline-tests-pre-review.txt`: suíte sem URI antes das correções P3; inclui validação DTO/URI e confirmação de import sem conexão; integração pulada.
- `integration-tests-precleanup-failure.txt`: primeiro rerun revelou dado residual no volume, recebeu 409 e motivou isolamento idempotente.
- `integration-tests-pre-review.txt`: repetição final contra MongoDB real antes dos apontamentos P3; todos os sete casos passaram.
- `review-followup-install.txt`, `review-followup-typecheck.txt`, `review-followup-build.txt`, `review-followup-offline-tests.txt`, `review-followup-integration-tests.txt`: verificação após corrigir as notas N-01 a N-04; lock frozen, typecheck/build e 6/6 offline, 7/7 integrados passaram.
- `compose-config.txt`, `compose-owner.txt`, `docker-image.txt`, `docker-daemon.txt`: configuração, imagem/plataforma, labels, bind e versão do daemon; caminhos de host foram substituídos por rótulos locais redigidos.
- `mongodb-inspection.txt`: versão, feature compatibility version, escopo do usuário da aplicação, collection, contagem após limpeza e índices do servidor.
- `review-followup-mongodb-inspection.txt`: inspeção do rerun após as correções P3.
- `compose-logs.txt`: log do container durante a prova, incluindo cliente Mongoose/driver e arquitetura observados.
- `review-followup-compose-logs.txt`, `review-followup-owner.txt`: logs e bind/mounts do segundo serviço, com caminhos de host redigidos.
- `port-listener.txt`, `review-followup-preflight.txt`: conferências de daemon, publicação/porta e ausência de recursos próprios antes do rerun.
- `teardown.txt`, `review-followup-teardown.txt`: ownership conferido antes das duas remoções; container, rede, volume nomeado e volume anônimo de `/data/configdb` removidos; nenhuma porta/listener remanescente. Daemon permaneceu ativo.
- `review-R-014-01.md`: parecer inicial `approved_with_notes` e follow-up `approved`; quatro notas P3 N-01 a N-04 confirmadas como resolvidas. Consumo total 1 contexto/2 turnos. HIL 3 ainda pendente.

O Docker daemon já estava ativo. Um projeto Compose distinto (`seller-buddy-api`) também aparecia na listagem e permaneceu intocado. Nenhuma ferramenta cliente global ou configuração externa foi alterada. O servidor Community usa SSPL; consulte o relatório.
