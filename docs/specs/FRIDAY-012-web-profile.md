# FRIDAY-012 — Proposta do primeiro perfil web

> 08/11/2026 · Proposta concreta de execução · Sem código ou instalação iniciados

## Resultado e decisão

Primeiro recorte do passo 3 do roadmap: TypeScript estrito, React/Next.js, Mantine + styled-components e React Hook Form + Zod/resolvers. Entregar perfis condicionais e uma fixture reproduzível para provar SSR/hidratação, portals e formulários. Backend/dados, Expo e Android continuam em tarefas distintas. Nível recomendado: lean, com produto, solução e execução apresentados neste pacote.

O aceite da FRIDAY-008 está registrado e não será repetido. A decisão deste pacote cobriu as novas dependências, execução local e revisão da [FRIDAY-012](../plans/completed/FRIDAY-012-web-profile.md). Nenhum perfil passa a tested por aprovação do plano.

## Produto mínimo

Fixture de inventário fictício: `/` contém lista e cadastro em modal; `/guide` permite conferir navegação e estilos. Campos: nome obrigatório, trim e 2–80 caracteres; quantidade opcional, vazio convertido para null, inteiro entre 0 e 999; disponibilidade explícita available/maintenance, sem dedução pela quantidade. O endpoint local `POST /api/items` valida e devolve o item; não grava em banco/arquivo. A página mantém dados somente na sessão e informa esse limite.

`visual design: provisional`: aparência coerente limitada à fixture, sem redesign do README ou biblioteca genérica de componentes.

| ID | Critério observável | Evidência prevista |
| --- | --- | --- |
| W-01 | HTML inicial inclui título/lista/estilos; navegação mantém aparência | HTTP real, build de produção e computed styles |
| W-02 | Sem erros relevantes de hidratação, estilos ou console | Console/pageerror durante montagem e navegação |
| W-03 | Modal com portal habilitado, tokens corretos, teclado e retorno de foco | DOM, Tab/Escape, computed styles e screenshot |
| W-04 | Nome vazio, quantidade vazia/null/zero/negativa/fracionária e status têm resultado definido | Schema, endpoint HTTP e formulário real |
| W-05 | Ref/onBlur/onChange e tipos de entrada/saída corretos | Controller, tsc estrito, foco do erro, reset/defaults e payload |
| W-06 | Empty/loading/disabled/error/success preservam dados e permitem retry | Browser; erro de rede por interceptação identificado como teste de UI |
| W-07 | Layout legível em 390×844 e 1440×900, foco visível e overlay sem corte | Screenshots atuais, inspeção do agente e conferência humana |
| W-08 | Conteúdo distingue documented/tested e preserva a UI existente | Perfis, paridade, relatório e revisão independente |

## Solução

App Router com casca server e componentes client para providers, composição e interação. Registry de styled-components com extração/inserção SSR e compiler habilitado; tokens compartilhados por variáveis CSS. MantineProvider, ColorSchemeScript e imports CSS conforme a versão. Tema/Styles API cuidam dos internos e portal; styled-components cuida do layout e componentes próprios. Não desabilitar portal para contornar estilo nem depender de seletores ancestrais no overlay.

Schema Zod com entrada e saída explícitas (`z.input`/`z.output`); RHF com `Controller` quando necessário e `zodResolver`. Validar novamente no endpoint, retornando 400 para JSON/campos inválidos, sem stack ou segredos. Playwright Test cobre asserções puras do schema, HTTP e browser; não adicionar um segundo runner.

Não incluir @mantine/form, Tailwind, shadcn/ui, TanStack, ícones, autenticação, banco ou cloud nesse recorte. Não copiar scaffold upstream. A fixture não será aplicação comercial nem template universal.

## Dependências diretas propostas

| Pacote | Versão exata | Uso |
| --- | --- | --- |
| next | 16.4.5 | Runtime |
| react / react-dom | 19.3.1 / 19.3.1 | Runtime |
| @mantine/core / @mantine/hooks | 9.7.5 / 9.7.5 | Runtime |
| styled-components | 6.6.0 | Runtime |
| react-hook-form | 7.91.0 | Runtime |
| zod | 4.6.7 | Runtime |
| @hookform/resolvers | 7.0.3 | Runtime |
| typescript | 5.9.3 | Desenvolvimento |
| @types/react / @types/react-dom | 19.3.0 / 19.3.0 | Desenvolvimento |
| @types/node | 24.10.0 | Desenvolvimento |
| @playwright/test | 1.65.0 | Verificação |

São 14 pacotes diretos. Node 24.14.0 e pnpm 12.4.1 já estão disponíveis; nenhuma instalação foi feita. O [snapshot de candidatos](../validation/FRIDAY-012-package-candidates.json) registra fontes, engines, peers opcionais, licenças e hashes da metadata. Os ranges diretos declarados aceitam React/RHF/Zod propostos, e Mantine core/hooks e React/React DOM estão alinhados. Isso não prova integração nem resolução transitiva.

TypeScript 5.9.3 evita introduzir uma migração para a major 7 observada; não há necessidade dessa mudança na primeira fixture. Vitest foi observado, mas não selecionado. Peers opcionais de outros validadores e React Native não serão instalados por inferência. Scripts de lifecycle foram consultados somente nos diretos; transitivos ainda serão resolvidos.

## Arquivos e unidades

| Unidade | Arquivos previstos após aprovação |
| --- | --- |
| P-01 — perfis | `skills/core/profiles/catalog.md`, `typescript-base.md`, `react-web.md` e `web-forms.md` |
| P-01 — carga condicional | Contratos bootstrap, adopt, design-solution, execute-task e review; suas dez cópias locais e dez proveniências; quatro recursos em `references/profiles/` de cada uma dessas dez árvores |
| P-01 — rastreabilidade | CONTENT-PROVENANCE e estado factual de TECHNICAL-PROFILES; notices existentes preservados |
| P-02 — fixture | `docs/validation/fixtures/web-profile/`: README, package.json private, pnpm-lock.yaml, tsconfig.json strict, next-env.d.ts, next.config.ts, .gitignore e playwright.config.ts |
| P-02 — UI/validação | `app/layout.tsx`, `app/page.tsx`, `app/guide/page.tsx`, `app/api/items/route.ts`, `app/globals.css`; `components/providers.tsx`, `styled-registry.tsx`, `inventory-demo.tsx`, `item-form.tsx`; `lib/item-schema.ts`, `tokens.ts` |
| P-03 — checks | `tests/schema.spec.ts`, `api.spec.ts`, `web.spec.ts`; relatório FRIDAY-012, logs sanitizados e screenshots selecionadas |
| P-04 — revisão | Parecer novo do revisor; correções pelo autor fora do relatório, com nova revisão se o alvo mudar |

O catálogo de perfis não é uma skill nova. Somente cinco capacidades relacionadas recebem os recursos; as outras catorze mantêm suas árvores. Nome/description, responsabilidades e gates permanecem. Paridade normaliza somente links, incluindo os destinos profiles; recursos exigem igualdade de bytes. Sem package.json, workspace ou dependências de aplicação na raiz do kit, nem gerador mantido.

## Comandos propostos e efeitos

São comandos a criar/executar após aprovação, não comandos já existentes do FRIDAY. Cwd: `docs/validation/fixtures/web-profile/`; cache da tarefa fora do checkout. Não usar configurações ou instalação globais.

| Comando | Efeito |
| --- | --- |
| `pnpm install --ignore-scripts --ignore-workspace --store-dir <cache-da-tarefa>` | Baixa diretos/transitivos, cria lock/node_modules na fixture e store da tarefa; scripts de instalação desabilitados |
| `pnpm install --frozen-lockfile --ignore-scripts --ignore-workspace --store-dir <cache-da-tarefa>` | Confere instalação pelo lock; falha gera diagnóstico sem habilitar scripts por inferência |
| `pnpm run typecheck` → `tsc --noEmit` | Tipos estritos, fronteiras e entrada/saída |
| `pnpm run build` → `next build` | Build de produção, sem fonts/assets externos; NEXT_TELEMETRY_DISABLED=1 somente na sessão da tarefa |
| `pnpm exec playwright install chromium --only-shell` | Se não houver binário compatível, baixa Chromium para PLAYWRIGHT_BROWSERS_PATH no cache da tarefa |
| `pnpm run test` → `playwright test --workers=1` | Schema/API/browser; servidor de produção pertencente à tarefa em 127.0.0.1:3012, encerrado ao terminar |

Antes de iniciar, conferir a porta; não encerrar processo desconhecido. Chromium, se necessário, faz parte desta proposta local, sem navegador global ou install-deps. Ausência de biblioteca do sistema bloqueia o check afetado e exige relato. Ignorar `.next`, node_modules, resultados e caches no .gitignore da fixture. Só fontes/lock/evidência selecionada ficam versionáveis. Sem settings de clientes, infraestrutura externa, deploy, instalador, runtime de checkpoint, commit ou push.

## Ordem e revisão

P-01 conteúdo/paridade → P-02 fixture/lock → P-03 tipos/build/testes/visual → P-04 revisão independente → pacote de aceite humano. Nenhum perfil será marcado tested com check essencial pendente.

Revisão proposta: **até dois contextos Codex/quatro turnos novos, seriais pelo Orca**, um parecer e uma re-revisão somente se houver correção que a justifique. Orçamento sujeito à aprovação deste pacote; os lotes FRIDAY-008 continuam encerrados. Revisor recebe fontes/artefatos/hashes e pergunta, sem conversa ou defesa autoral, e não escreve o alvo.

Sem autorização de contexto independente, preparar handoff e manter a revisão pendente. Duas rodadas sem progresso ou mudança material voltam ao HIL com proposta; não ampliar escopo, plataformas ou orçamento silenciosamente. Conferência visual humana e aceite final da FRIDAY-012 ocorrerão com resultado concreto.

## Fontes oficiais consultadas em 08/11/2026

- [Next.js: instalação manual e requisitos](https://nextjs.org/docs/app/getting-started/installation), [CSS-in-JS e registry](https://nextjs.org/docs/app/guides/css-in-js).
- [Mantine: Next.js](https://mantine.dev/guides/next/), [Styles API](https://mantine.dev/styles/styles-api/) e [limites com portals](https://mantine.dev/styles/css-modules/).
- [styled-components: SSR/RSC](https://styled-components.com/docs/advanced). ThemeProvider em RSC não será presumido equivalente ao client.
- [RHF Controller](https://react-hook-form.com/docs/usecontroller/controller) e [resolvers/Zod](https://github.com/react-hook-form/resolvers).
- [pnpm install](https://pnpm.io/cli/install) e help local 12.4.1; [Playwright](https://playwright.dev/docs/intro).

Consultas atuais são separadas das revisões upstream congeladas. Sem execução/cópia de scripts ou scaffold upstream. Estado inicial dos perfis: documented/proposed, sem tested.
