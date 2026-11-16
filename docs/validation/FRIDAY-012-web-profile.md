# Validação do primeiro perfil web — FRIDAY-012

> Implementação e checks locais concluídos · Revisão independente aprovada com notas · Aceite humano aprovado em 10/11/2026

## Recorte e autorização

O mantenedor respondeu “pode executar se necessario use o navegador pelo orca” após receber o pacote concreto. HIL-012-EXEC-001 autorizou recursos condicionais, fixture/dependências locais, Chromium isolado se necessário, servidor loopback e até dois contextos Codex/quatro turnos novos para revisão serial no Orca. Sem commit/push/release, settings globais, outros perfis, instalador ou runtime de checkpoint. [Plano concluído](../plans/completed/FRIDAY-012-web-profile.md), [pacote apresentado](../specs/FRIDAY-012-web-profile.md) e [autorização](evidence/FRIDAY-012-web-profile/authorization.json).

Quatro recursos em `skills/core/profiles/` e quarenta cópias autocontidas foram acrescentados às cinco capacidades bootstrap/adopt/design-solution/execute-task/review nos dois adapters. Seus contratos receberam só roteamento condicional; as 19 skills por cliente e sua metadata permanecem. Os demais perfis continuam documentados, sem prática demonstrada. Claude permanece adiado; paridade de adapter não é execução do cliente.

## Combinação efetivamente exercitada

Fixture [web-profile](fixtures/web-profile/README.md), private e sem persistência durável, no macOS arm64 com Node 24.14.0/pnpm 12.4.1. TypeScript 6.0.3, Next 16.4.5, React/DOM 19.3.1, Mantine core/hooks 9.7.5, styled-components 6.6.0, RHF 7.91.0, Zod 4.6.7, resolvers 7.0.3 e Playwright 1.65.0. Chromium headless 158.0.8127.18 e FFmpeg foram baixados somente para cache descartável da tarefa. [Versões, licenças diretas e limites](evidence/FRIDAY-012-web-profile/execution.json).

São 14 diretos fixados e lock com 59 pacotes instalados nessa plataforma. Scripts de instalação ficaram desabilitados; não houve ferramenta global, cliente ou settings alterados. Avisos de licenças existentes foram preservados. A adaptação resumida do registry SSR da documentação oficial Next acompanha seu aviso MIT integral. Não houve cópia de scaffold das bases congeladas ou pacote de release; metadata direta não é auditoria transitiva.

## Ajustes sustentados por evidência

1. **Compilador/lib.** A proposta com TypeScript 5.9.3 e lib ES2022 falhou em tipos ES padrão e DOM exigidos pelas dependências. Lib esnext resolveu Set/Promise; atualizar tipos Node 24.19.2 não resolveu os nomes DOM e foi revertido. A inspeção dos tarballs oficiais confirmou os nomes no TypeScript 6.0.3. Esse pin passou, mantendo `strict: true`, `skipLibCheck: false` e `allowJs: false`. Não se declara o pin 5.9.3 testado com sucesso.
2. **Testes iniciais.** Primeira suíte: 14 passes/2 falhas. Uma entrada que deveria ser JSON malformado foi serializada como string válida pelo Playwright; o teste passou a enviar Buffer literal. O seletor genérico de alert encontrou também o anunciador de rotas Next; foi limitado ao diálogo. Não foram afrouxados os critérios do produto.
3. **Acessibilidade/visual.** Inspeção Orca encontrou o botão “X” sem nome acessível; foi adicionado “Fechar formulário” e cobertura correspondente. A tabela mobile tem região nativa focável, indicação de rolagem e teste de teclado/wheel para acessar a última coluna. Aparência provisória, sem redesign de outro produto.
4. **Cópia limpa.** Reinstalação frozen passou, mas tsc antes do build não encontrava tipos gerados importados pelo next-env. O comando agora executa `next typegen && tsc --noEmit`; next-env.d.ts fica ignorado e gerado pelo Next. Nova cópia sem .next/next-env/node_modules passou instalação frozen, tipos, build de produção e os 16 testes, sem retry.

Falhas e resultados posteriores permanecem no [resumo de testes](evidence/FRIDAY-012-web-profile/test-results.json) e nos logs sanitizados; os originais/traces ficam privados. A instalação limpa reutilizou o cache de pacotes já baixados; não prova instalação offline ou em outra máquina.

## Evidência por obrigação

| Critério | Verificação real | Resultado local |
| --- | --- | --- |
| W-01 | HTTP inicial, estilos styled-components, browser sem JavaScript e computed styles | Passou |
| W-02 | Montagem e navegação no build de produção, console/pageerror | Passou |
| W-03 | Portal fora da raiz, tokens/Styles API, foco/Tab/Escape/retorno e nome de fechar | Passou |
| W-04 | Schema/HTTP/browser, nomes, null/vazio/zero/faixa/inteiro, enum e payload canônico | Passou |
| W-05 | Entrada/saída tipadas, ref/onBlur/onChange, foco no erro e reset/defaults | Passou |
| W-06 | Empty, submit pendente/disabled, erro de rede com dados preservados e retry no endpoint real | Passou |
| W-07 | 390×844 e 1440×900, screenshots inspecionadas; rolagem horizontal nativa da tabela com teclado/wheel | Revisão técnica e conferência humana aprovadas no escopo observado |
| W-08 | 38 contratos normalizados, 314 recursos canônicos, 742 links internos, 38 frontmatters Ruby/Psych e quarenta cópias de perfil | Revisão independente aprovada com notas |

Resultados finais: **16/16 testes passaram**, zero skipped/flaky/unexpected, um worker e zero retries. [Instalação limpa](evidence/FRIDAY-012-web-profile/cold-final-install.txt), [tipos](evidence/FRIDAY-012-web-profile/cold-final-typecheck.txt), [build](evidence/FRIDAY-012-web-profile/cold-final-build.txt), [testes](evidence/FRIDAY-012-web-profile/cold-final-test.txt), [checks estáticos](evidence/FRIDAY-012-web-profile/static-checks.json) e [inventário das fontes](evidence/FRIDAY-012-web-profile/source-inventory.json). O quick_validate da skill-creator não executou por PyYAML ausente; o fallback Ruby/Psych e a paridade foram executados, sem instalar dependência Python.

## Navegador e visual

O Orca abriu a UI em servidor próprio da tarefa, inspecionou desktop/modal mobile, campos, zero/manutenção e submit por Enter. Console final sem entradas. Um clique sintético mobile anterior não concluiu o submit no período observado; Enter concluiu, enquanto os cliques da suíte Playwright passaram. Causa não estabelecida; esse clique não é contabilizado como sucesso. [Registro Orca](evidence/FRIDAY-012-web-profile/orca-inspection.json).

Orca capturou a aparência vazia/modal que permaneceu igual. As screenshots Playwright da cópia limpa final cobrem também o refinamento da tabela. Foram inspecionadas pelo agente: hierarquia/espaçamento, legibilidade, campos, alerta, overlay e acesso à coluna por rolagem; não equivalem a aceite visual humano.

- [Desktop vazio](evidence/FRIDAY-012-web-profile/screenshots/desktop-empty.png) e [sucesso](evidence/FRIDAY-012-web-profile/screenshots/desktop-success.png).
- [Mobile modal](evidence/FRIDAY-012-web-profile/screenshots/mobile-modal.png), [erro com dados preservados](evidence/FRIDAY-012-web-profile/screenshots/mobile-error.png) e [sucesso após rolagem](evidence/FRIDAY-012-web-profile/screenshots/mobile-success-scrolled.png).

Os dois terminais de preview e a aba próprios foram fechados. O teardown da suíte envia SIGTERM ao servidor; o pnpm filho informa 143, com suíte exit 0. Observação real posterior do Orca não encontrou listener em 3012. [Processos](evidence/FRIDAY-012-web-profile/process-observations.json). Nenhum término foi inferido por silêncio.

## Revisão independente e continuidade

R-01 revisou o pacote congelado de forma independente e emitiu **`approved_with_notes`**. Não encontrou achado técnico maior/bloqueante; conferiu os hashes, 742 links, 38 contratos normalizados, 314 recursos, 40 cópias de perfis, proveniência, instalação frozen, typecheck, build, os 16 testes e dois probes adicionais. A revisão consumiu **1 contexto e 1 turno** de um teto novo de 2 contextos/4 turnos, seriais via Orca. O worker terminou succeeded/exited/released. Parecer e JSON independentes estão em [review-R-01.md](evidence/FRIDAY-012-web-profile/review-R-01.md) e [review-R-01-evidence.json](evidence/FRIDAY-012-web-profile/review-R-01-evidence.json); [contadores](evidence/FRIDAY-012-web-profile/review-ledger.json).

A nota opcional R01-N01 observou que duas capturas da suíte registraram o modal durante animações. Para evidência visual utilizável, o revisor executou probes próprios após estabilizar abertura/fechamento e conferiu ambos os viewports. As quatro imagens estão em `evidence/FRIDAY-012-web-profile/screenshots/review-R-01-*`; nenhuma fonte foi alterada e o parecer dispensou re-revisão. A observação reduz a confiabilidade das duas capturas antigas como referência isolada, sem apontar falha de layout persistente.

- [Modal desktop estável](evidence/FRIDAY-012-web-profile/screenshots/review-R-01-desktop-modal-settled.png) · [sucesso desktop](evidence/FRIDAY-012-web-profile/screenshots/review-R-01-desktop-success-settled.png).
- [Modal mobile estável](evidence/FRIDAY-012-web-profile/screenshots/review-R-01-mobile-modal-settled.png) · [sucesso mobile](evidence/FRIDAY-012-web-profile/screenshots/review-R-01-mobile-success-settled.png).

O mantenedor conferiu o pacote visual e respondeu “aprovado” em 10/11/2026. O HIL 3 está registrado em [FRIDAY-012-acceptance.md](FRIDAY-012-acceptance.md); o plano foi arquivado em `docs/plans/completed/`. A decisão aceita somente as combinações, casos e limites documentados aqui. Claude continua adiado; outros perfis/plataformas e as demais partes da FRIDAY permanecem fora deste aceite. Sem commit/push ou publicação nesta execução.
