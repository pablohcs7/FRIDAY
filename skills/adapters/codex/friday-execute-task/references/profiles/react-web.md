# react-web

## Seleção e fronteiras

Use para UI React; Next.js somente quando o produto justificar suas capacidades. Preserve router, componentes, tokens, ícones e arquitetura existentes. Sem base de UI, prefira Mantine + styled-components. Não adicionar Tailwind/shadcn ou bibliotecas opcionais por padrão. Expo e Android nativo são perfis distintos.

## Estilos e renderização

- Mantine: imports CSS e providers conforme versão; tema/Styles API para internos, incluindo elementos em portal. styled-components para layouts/componentes próprios, consumindo os mesmos tokens/variáveis CSS.
- Seletores ancestrais de styled-components não alcançam internos deslocados por portal. Não desabilitar portal para mascarar o problema; conferir foco, stacking e retorno ao gatilho.
- Em Next App Router, decidir fronteiras server/client e receita SSR/streaming da versão. A fixture usa compiler de styled-components e registry com `useServerInsertedHTML`; não transpor cegamente uma receita histórica ou presumir ThemeProvider client em RSC.
- Sem design final, registrar aparência provisória coerente, só componentes necessários e estados completos. Isso não dispensa a conferência humana pertinente.

## Verificação e alcance

Conferir HTML/estilos antes do JavaScript, hidratação/console, navegação, teclado/foco, viewports e overlays. Inspecionar screenshots do estado atual; build não é prova visual. Serviços e dados simulados devem ser identificados.

FRIDAY-012 valida combinação Next 16.4.5, React/DOM 19.3.1, Mantine core/hooks 9.7.5 e styled-components 6.6.0, no macOS arm64/Chromium headless 158.0.8127.18. Tipos/build e 16 testes de schema/API/browser passaram, com HTML sem JavaScript, hidratação, navegação e portal/foco verificados. A inspeção visual do agente não substitui conferência/aceite humano; revisão independente/aceite final ainda são etapas separadas. Não generalizar para versões, routers, browsers ou plataformas não executados.

Fontes: [Next CSS-in-JS](https://nextjs.org/docs/app/guides/css-in-js), [Mantine/Next](https://mantine.dev/guides/next/), [portals/estilos](https://mantine.dev/styles/css-modules/), [Styles API](https://mantine.dev/styles/styles-api/), [styled-components SSR/RSC](https://styled-components.com/docs/advanced). Autoria própria FRIDAY, MIT.
