# Aceite FRIDAY-012 — primeiro perfil técnico web

> **Data:** 10/11/2026 (America/Sao_Paulo)
>
> **Decisão:** aprovado no escopo e nas evidências apresentados

## Resposta do mantenedor

Após receber o relatório e as capturas visuais atuais do perfil web, o mantenedor respondeu: **“aprovado”**. Esta resposta registra o HIL 3 da FRIDAY-012.

## Alcance aceito

O aceite fecha a implementação do catálogo e dos recursos condicionais de perfil web, a fixture local de inventário fictício, os checks documentados e a revisão independente R-01 (`approved_with_notes`). Abrange somente a combinação, os casos, o ambiente e as limitações descritos no [relatório](FRIDAY-012-web-profile.md), no [parecer R-01](evidence/FRIDAY-012-web-profile/review-R-01.md) e em suas evidências.

A nota opcional R01-N01 sobre capturas durante animações permanece registrada; os probes estabilizados foram inspecionados e preservados. Não havia achado bloqueante ou correção obrigatória.

## Limites preservados

- A fixture não é aplicação de produção, não persiste dados e não comprova integração geral em projetos consumidores.
- O aceite não generaliza versões, navegadores, sistemas operacionais ou perfis não exercitados.
- Claude continua adiado e não validado em runtime; paridade documental não equivale a execução do cliente.
- Outros perfis, instalador, runtime/helper de checkpoint, CI, release, commit e publicação não fazem parte desta decisão.
- CV-11 histórico da FRIDAY-008 permanece `fail_partial`; a aprovação FRIDAY-012 não altera esse resultado.

FRIDAY-012 foi concluída e seu [plano arquivado](../plans/completed/FRIDAY-012-web-profile.md). A continuidade do roadmap deve ser registrada em tarefa própria, com seu escopo e gates aplicáveis.
