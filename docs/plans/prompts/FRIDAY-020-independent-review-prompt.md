# Prompt de revisão independente — FRIDAY-020

Use o texto abaixo em uma sessão **independente**, com acesso ao mesmo repositório e worktree. Esta preparação não executa a revisão nem registra aceite.

```text
Faça uma revisão independente e completa da implementação da migração de
idiomas FRIDAY-020 no worktree atual. Você não participou da autoria desta
mudança. Atue como revisor: investigue, execute somente verificações locais
seguras e produza um parecer; não corrija os arquivos revisados nesta rodada.

Comece lendo AGENTS.md, README.md, README.pt-BR.md,
docs/research/SOURCES.md, docs/plans/EXECUTION-STATE.md,
docs/plans/completed/FRIDAY-020-language-migration.md,
docs/specs/FRIDAY-020-language-contract.md,
docs/research/LANGUAGE-POLICY.md,
docs/validation/FRIDAY-020-language-migration.md e
docs/en/README.md. Consulte as fontes citadas quando necessário.
Use o repositório como fonte durável; não presuma acesso à conversa de autoria.

HIL-020-LANG-001 foi aprovado sem ressalvas em 17/11/2026. Não repita esse
gate para escopo inalterado. Verifique as seis linhas aprovadas:
1. inglês como fonte canônica de contratos, perfis, referências, templates e
   frontmatter, com orientação EN/PT-BR para interação;
2. escolha inicial de idioma no menu TTY e fallback aprovado, sem persistência;
3. --lang en|pt-BR nos cinco comandos e no menu, com precedência correta,
   erro de uso para valor inválido e sem mutação;
4. idioma dos artefatos definido por instrução explícita, documentação
   predominante do projeto, conversa e fallback inglês, com decisão registrada;
5. README inglês principal, README.pt-BR.md recíproco e documentação corrente
   pareada, distinguindo registros históricos de material corrente;
6. JSON de schemaVersion 1 com estrutura, IDs, enum/status/ações e códigos de
   saída estáveis, prosa canônica em inglês e saída humana localizada.

Antes de avaliar resultados, inventarie o worktree real com git status --short,
git diff --stat e leitura dos arquivos novos não rastreados. Não use apenas
git diff HEAD: parte da migração ainda está untracked. Compare o inventário
registrado no contrato com os arquivos atuais e sinalize discrepâncias.
Use o conteúdo pré-migração do Git como referência quando precisar comparar
semântica, sem tratar traduções semelhantes como prova automática de paridade.

Revise por superfície:
- Catálogo, 19 contratos, nove perfis, três referências, templates, exemplo
  JSON, 38 SKILL.md e recursos locais dos adapters Codex/Claude Code. Confira
  gatilhos, exclusões, dependências, links, completude de cada adapter,
  precedência de idioma, IDs, gates HIL, critérios de aceite e casos de
  retomada/exceção. Verifique paridade entre núcleo e cópias, e equivalência
  semântica com o conteúdo anterior, não só igualdade byte a byte.
- Proveniência: revisões congeladas, atribuição por arquivo, notices/licenças,
  citações e registros históricos. Não reescreva evidência passada como se
  validações antigas tivessem ocorrido em inglês.
- CLI: locale.ts, cli.ts, wizard.ts, doctor.ts, pt-descriptions.ts, parser do
  catálogo e testes. Procure textos próprios que escapam à localização,
  traduções que alteram paths/dados, buscas em PT-BR, ajuda/erros, TTY e
  sem TTY, cancelamento, NO_COLOR, largura estreita, flags e variáveis de
  ambiente, --json em sucesso e falha, e segurança da prévia/mutação.
  Confira se valores livres em JSON mudaram somente como o contrato permite.
- Documentação e assets: navegação e equivalência dos dois READMEs,
  skills/README.md e docs/en/skills.md, installer/README.md e
  docs/en/installer.md, SVGs, links e âncoras. Os sete arquivos em
  docs/en/research/ são resumos, NÃO traduções integrais: determine o que
  falta para o critério de documentação corrente e se o índice/relatório
  descrevem o estado sem exagero. Preserve a distinção FRIDAY/Avengers
  Campus e a data de 1719 da obra de Defoe.

Repita apenas os checks pertinentes e seguros no ambiente disponível:
pnpm run typecheck, pnpm run build e pnpm run test dentro de installer/;
python3 test/wizard-pty.py e NO_COLOR=1 python3 test/wizard-pty.py somente
onde PTY local estiver disponível; git diff --check; verificações de links,
paridade e JSON que você julgar necessárias. Use diretórios temporários;
não instale skills em locais reais. Registre comandos, ambiente, saídas,
falhas e casos not run. Não interprete teste de cópia local como descoberta
real de Codex/Claude Code, nem resultado macOS como validação Windows/Linux.

Entregue um relatório em português em
docs/validation/evidence/FRIDAY-020-language-migration/review-independent-01.md.
Esse é o único arquivo que você pode criar/editar. Ordene achados por
severidade (bloqueante, alta, média, baixa), com caminho:linha, condição,
evidência, impacto e correção recomendada. Separe bugs, divergências
semânticas, lacunas de documentação e limites de validação. Inclua uma
matriz das seis linhas HIL com status verificável (atendida, parcial,
falha, não verificada), checks executados e não executados, e um parecer
final: approved, approved_with_notes, rejected ou blocked, com motivo.
Não dê approved/approved_with_notes se houver obrigação essencial aberta.
Se encontrar mudança material fora da decisão, descreva proposta de novo
HIL com evidência; não presuma autorização. Não marque HIL 3 como aceito,
não mova o plano para completed/, não faça commit/push/publicação e não
instale em clientes reais. Após escrever o relatório, responda com um
resumo dos achados e o caminho do arquivo para retomarmos a correção.
```
