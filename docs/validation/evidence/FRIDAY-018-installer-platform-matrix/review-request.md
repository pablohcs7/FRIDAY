# FRIDAY-018 — pedido de revisão independente

Revise a execução da matriz do instalador sem presumir que o relatório do autor está correto. Use o repositório como fonte durável. Leia `AGENTS.md`, `README.md`, `docs/research/SOURCES.md`, `docs/plans/EXECUTION-STATE.md`, o plano ativo FRIDAY-018, HIL-018-EXEC-001, o relatório `docs/validation/FRIDAY-018-installer-platform-matrix.md`, os dez JSONs de evidência e os scripts `installer/test/platform-matrix-smoke.py` e `installer/test/platform-matrix-tty.py`.

Confira especialmente:

1. Se os dados dos JSONs sustentam cada linha da matriz e os 18 checks por ambiente; se identidade de OS, arquitetura, Node e digests está coerente. Diferencie Linux amd64 emulado de host nativo.
2. Se os scripts realmente usam pacote compilado e raízes temporárias, preservam arquivos manuais e settings, verificam paridade EN/PT-BR e não acessam clientes reais. Identifique lacunas entre critérios HIL 2 e cenários executados.
3. R-018-01: reconcilie o lock com hostname em `installer/src/engine.ts`, a falha entre containers e a recuperação no mesmo container. Diga se é limitação documentada, defeito ou exige HIL material, com evidência.
4. Confirme que a evidência não valida Windows, Linux x64 nativo, descoberta Claude Code, distribuição `npx` ou release. Verifique que nenhum aceite final está sendo inferido da validação do autor.
5. Revise links, estado/handoff e alegações históricas. Separe findings bloqueantes, notas e limites do que foi executado.

Entregue um parecer datado com veredito `approved`, `approved_with_notes` ou `rejected`, lista de achados por severidade e reprodução, comandos realmente executados, testes não executados e limites. Grave o parecer em `docs/validation/evidence/FRIDAY-018-installer-platform-matrix/review-independent-01.md`. Não instale em clientes reais, não faça commit/push, não publique e não declare HIL 3 aceito. Imagens e arquivos temporários da rodada do autor foram removidos; qualquer repetição que exija download precisa permanecer no recorte HIL aprovado e registrar novos efeitos.
