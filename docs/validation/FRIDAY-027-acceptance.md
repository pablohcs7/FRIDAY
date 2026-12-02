# FRIDAY-027 — aceite do recorte local

> **HIL-027-ACCEPT-001 · aprovado pelo mantenedor em 02/12/2026**

O mantenedor respondeu “vamos aprovar e commitar vou solicitar para um usuário validar” após receber o resumo da implementação e os limites do [relatório local](FRIDAY-027-gemini-support.md). A resposta aprova a entrega **no recorte observado** e autoriza commit nesta branch. Não autoriza push, publicação, release ou instalação pelo agente em projeto/home cliente real.

Posteriormente, o mantenedor autorizou explicitamente push e merge na `main`; o [estado de execução](../plans/EXECUTION-STATE.md) registra o fast-forward remoto. Essa autorização posterior não altera o limite do aceite local nem representa resultado do teste por usuário.

## Escopo aceito

- 19 entradas autocontidas para Gemini CLI com nomes distintos `friday-gemini-*`, sem alteração dos adapters Codex e Claude Code.
- Instalador local com seleção `gemini-cli`, catálogo v2, destinos `.gemini/skills/`, preservação do estado v1 em operações apenas Codex/Claude e migração para v2 na primeira mutação Gemini.
- Checks locais registrados: typecheck, build, 32/32 testes Node, 14 cenários de menu em cada modo de cor, 21 checks de smoke no macOS, auditoria de 258 arquivos Gemini e descoberta de 38 skills no Gemini CLI 0.72.0 em projeto/home temporários.

## Limites mantidos

Não houve execução autenticada do modelo, ativação, consentimento, leitura de recurso em conversa, `ask_user` ou prova de seleção automática. Gemini também descobre as skills Codex em `.agents/skills/`; o uso explícito de `friday-gemini-*` é a orientação provisória. Windows, Linux nativo, instalação em cliente real e distribuição não foram validados.

A revisão de todas as mudanças foi feita pelo autor. A revisão independente prevista no plano não ocorreu antes deste aceite; o mantenedor aprovou o recorte local com essa pendência conhecida. O teste com usuário será uma validação posterior, com resultado próprio. Eventuais achados materiais reabrem apenas a decisão afetada; este aceite não antecipa o resultado desse teste.
