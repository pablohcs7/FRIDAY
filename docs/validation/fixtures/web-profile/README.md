# Fixture web — FRIDAY-012

Instrumento local para conferir a combinação TypeScript/Next/React/Mantine/styled-components/RHF/Zod. Não é scaffold universal, aplicação de produção ou instalador do FRIDAY. Somente dados fictícios; `POST /api/items` valida e devolve o item sem persistir. Recarregar/navegar para outra página descarta a lista. `visual design: provisional`.

## Combinação efetiva

Node 24.14.0, pnpm 12.4.1, TypeScript **6.0.3**, Next 16.4.5, React/DOM 19.3.1, Mantine core/hooks 9.7.5, styled-components 6.6.0, RHF 7.91.0, Zod 4.6.7, resolvers 7.0.3 e Playwright 1.65.0. Os 14 diretos estão fixados em package.json e a resolução efetiva no pnpm-lock.yaml.

TypeScript 5.9.3, inicialmente proposto, não fornece os nomes DOM exigidos pelas declarações do Next selecionado. 6.0.3 e lib esnext corrigem a incompatibilidade; `strict: true`, `skipLibCheck: false` e `allowJs: false` permanecem explícitos. Tipos Node mantidos em 24.10.0. O comando typecheck gera primeiro os tipos de rotas com next typegen, permitindo rodar antes do build em cópia limpa; next-env.d.ts é gerado pelo Next e ignorado. Não se afirma que a combinação proposta com 5.9.3 passou.

## Executar localmente

Comandos do projeto desta fixture, conferidos no macOS; não são comandos de instalação do kit. Requer Node/pnpm já disponíveis. Na pasta desta fixture, escolha um cache descartável, mantenha a mesma variável nos comandos e confira que 127.0.0.1:3012 está livre:

```sh
export FRIDAY_WEB_CACHE="$(mktemp -d)"
pnpm install --frozen-lockfile --ignore-scripts --ignore-workspace --store-dir "$FRIDAY_WEB_CACHE/store"
PLAYWRIGHT_BROWSERS_PATH="$FRIDAY_WEB_CACHE/browsers" pnpm exec playwright install chromium --only-shell
pnpm run typecheck
NEXT_TELEMETRY_DISABLED=1 pnpm run build
PLAYWRIGHT_BROWSERS_PATH="$FRIDAY_WEB_CACHE/browsers" NEXT_TELEMETRY_DISABLED=1 pnpm run test
```

O teste inicia e encerra seu próprio servidor de produção em loopback; não reutiliza ou encerra servidor alheio. Chromium headless/FFmpeg ficam no cache da tarefa, sem install-deps ou configuração de cliente. Não habilitar scripts de instalação por inferência em caso de falha. `.next`, next-env.d.ts, node_modules, test-results e caches gerados não integram as fontes versionáveis.

Para inspecionar a UI depois do build, `NEXT_TELEMETRY_DISABLED=1 pnpm run start` abre o mesmo servidor local; encerrá-lo quando terminar. Não executar ao mesmo tempo que a suíte, que exige a porta livre.

## O que conferir

- HTML/estilos antes de JavaScript, hidratação/console e navegação `/` ↔ `/guide`.
- Modal em portal, tokens compartilhados, teclado, foco no erro e retorno ao gatilho.
- Defaults/reset, vazio para null, zero, inteiro/faixa, disponibilidade explícita e validação HTTP independente.
- Empty/loading/disabled/success e erro/retry com dados preservados. A falha de rede do teste é interceptada; o retry usa o endpoint real.
- Screenshots nos viewports 390×844 e 1440×900; build não substitui inspeção visual.

Relatório e limites ficam no registro de validação FRIDAY-012 depois das verificações; não presumir aceite humano ou suporte fora da combinação/plataforma executadas.

## Origem e licenças

Código de fixture próprio FRIDAY sob MIT da raiz, usando as APIs das bibliotecas selecionadas. O registry adapta de forma resumida a [receita oficial Next.js de CSS-in-JS](https://nextjs.org/docs/app/guides/css-in-js), consultada em 08/11/2026 (guia de 16.4.5, atualizado em 06/11/2026); o [aviso MIT do Next](notices/nextjs-MIT.txt), copiado integralmente do pacote 16.4.5, acompanha essa adaptação. Não houve cópia de scaffold das bases congeladas.

Bibliotecas não são vendorizadas: suas distribuições/avisos ficam nos pacotes instalados, fora do Git. Metadata de licenças diretas está no snapshot de candidatos; isso não é auditoria transitiva ou autorização de release. Tailwind, @mantine/form, serviços externos e componentes nativos não fazem parte desta fixture.
