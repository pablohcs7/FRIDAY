# typescript-base

## Seleção

Use quando o escopo introduzir ou alterar TypeScript executável. Reuse runtime, módulos, gerenciador, lock e comandos existentes. Projeto novo prefere pnpm; não instale ferramentas globais por efeito do perfil. Documentação sem código não exige dependências/testes de aplicação.

## Execução e conferência

- Ative `strict`; modele erros/fronteiras e entrada externa. Não desative checks para acomodar integração nem use cast para afirmar que dado externo foi validado.
- Fixe a combinação real de runtime/compilador/bibliotecas no projeto e lock; engines/peers compatíveis são pré-condição, não teste funcional. Não obrigue a versão da fixture em outro consumidor.
- Separe entrada e saída de schemas que transformam dados; `z.input` e `z.output` podem divergir. Evite `any` em fronteiras de formulário/HTTP.
- Execute tipos e testes do comportamento afetado, além de build quando pertinente. Não marcar `tested` se o ambiente/check essencial faltar.
- Preserve manuais, arquivos não rastreados, settings e locks anteriores; apresente efeitos de dependências/comandos no HIL da tarefa.

## Combinação e limites

A fixture FRIDAY-012 exercitou Node 24.14.0, pnpm 12.4.1 e TypeScript 6.0.3 no macOS arm64, com lib esnext, strict e checagem de declarações habilitados. Tipos/build e 16 testes passaram; revisão independente e aceite final ainda são etapas separadas. O pin 5.9.3 originalmente proposto falhou por tipos DOM exigidos pelo Next e não recebe status testado. Não estabelece suporte a todo TypeScript, ambiente móvel ou plataforma. Comandos só existem quando implementados e conferidos no consumidor.

Fonte: [TypeScript strict](https://www.typescriptlang.org/tsconfig/strict.html), [pnpm install](https://pnpm.io/cli/install). Autoria própria FRIDAY, MIT; orientações e metadata não substituem evidência.
