# FRIDAY-020 — aceite final HIL 3

> **HIL-020-ACCEPT-001 aceito pelo mantenedor em 24/11/2026**, no recorte documental e macOS temporário observado. O parecer independente favorável precedeu esta decisão e não a substitui.

## Objeto do aceite

Aceitar a migração de idiomas no escopo das seis linhas de [HIL-020-LANG-001](../specs/FRIDAY-020-language-contract.md): núcleo instrucional canônico em inglês, orientação de interação e artefatos EN/PT-BR, escolha e fallback do CLI, README inglês com par PT-BR na raiz, documentação corrente pareada e JSON estruturalmente estável com prosa inglesa. Os 19 IDs de skills, cinco bundles, gates HIL, atribuições, notices e histórico foram preservados.

## Evidência apresentada

- [Revisão independente 05](evidence/FRIDAY-020-language-migration/review-independent-05.md): `approved_with_notes`, sem achados bloqueantes, altos ou médios abertos. Verificou R01–R12 no alvo corrente, inclusive reprodução própria da frase dinâmica do menu em ambos idiomas.
- [Relatório local](FRIDAY-020-language-migration.md): typecheck, build, 26/26 testes Node e 13/13 cenários PTY em execução normal e `NO_COLOR=1` após a última correção, em macOS arm64/Node 24.14.0 e raízes temporárias. O revisor repetiu esses checks e conferiu links, recursos, proveniência, JSON, pares documentais e SVGs.
- [Plano concluído](../plans/completed/FRIDAY-020-language-migration.md) e [índice de idiomas](../en/README.md): rastreiam lotes, pares correntes e registros históricos. Os pareceres 01–04 permanecem rejeitados para os alvos anteriores, sem reescrever suas conclusões.

## Limites do aceite

A nota N05-01 do parecer 05 distingue orientação documental de comportamento efetivo em projeto consumidor. A migração não executou instalação ou descoberta em clientes reais, nem validou Claude Code, Windows/Linux, Node 26, CI, pacote ou release publicados. A inspeção visual dos SVGs foi local. FRIDAY-018 conserva a matriz de plataformas como trabalho separado. Este aceite não autoriza commit, push, publicação, release ou instalação em clientes reais.

## Decisão HIL-020-ACCEPT-001

O pacote apresentado recomendou aceitar FRIDAY-020 no recorte documental e macOS temporário observado, com os limites acima, e encerrar o plano após registrar a decisão. Também ofereceu solicitar correção específica ou manter o aceite pendente. Uma ampliação material do contrato aprovado exige HIL próprio, não a repetição de HIL-020-LANG-001.

Em 24/11/2026, após receber o [pacote concreto](#objeto-do-aceite), o mantenedor respondeu **“aceito”** à pergunta “Você aceita HIL-020-ACCEPT-001 no recorte documentado?”. Registro essa resposta como aceite final da FRIDAY-020 apenas no recorte e com os limites acima. O aviso anterior de que a revisão havia passado não foi usado como aceite. O plano foi arquivado depois desta decisão; os registros de revisão e validação permanecem preservados.
