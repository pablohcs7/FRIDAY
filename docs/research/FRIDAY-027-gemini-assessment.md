# Avaliação inicial — Gemini CLI

Em 02/12/2026, uma análise paralela somente leitura comparou o instalador atual com a documentação oficial. Gemini CLI documenta [skills e precedência](https://geminicli.com/docs/cli/skills/): `.agents/skills` tem precedência sobre `.gemini/skills` no mesmo escopo. Como o adapter Codex já usa `.agents/skills` e IDs iguais, instalar outro adapter em `.gemini/skills` pode carregar o conteúdo Codex. Coexistência exige desenho e testes próprios.

A ferramenta [ask_user](https://geminicli.com/docs/tools/ask-user/) documenta perguntas de escolha, texto e sim/não e espera até resposta ou fechamento. A disponibilidade e resposta livre em cada ambiente precisam de verificação; modo [headless](https://geminicli.com/docs/cli/headless/) requer fallback. Descoberta, ativação, consentimento, prioridades e gates devem ser observados em cliente real.

O instalador fixa dois agentes no schema, parser, wizard, doctor, destinos, payload e estado. A ampliação demanda compatibilidade de estado e JSON, prevenção de colisões, rollback, documentação pareada e testes de instalação/atualização/remoção com diretórios temporários.

Alternativas a avaliar: IDs Gemini distintos em `.gemini/skills`; conteúdo comum em `.agents/skills` com implicações para Codex; ou IDs iguais com diagnóstico e bloqueio de colisão. A primeira é candidata inicial, sujeita a validar roteamento, dependências e colisões manuais. Nenhuma foi aprovada ou implementada. A análise não instala skills nem demonstra comportamento real de Gemini, Claude, Windows ou Linux.
