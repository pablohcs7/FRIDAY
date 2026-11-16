# web-forms

## Seleção

Use quando houver formulário DOM no escopo. Reuse componentes/contratos do consumidor; preferência RHF + Zod + `@hookform/resolvers`, sem `@mantine/form` por padrão. Isso não define componentes nativos ou substitui autorização/validação do servidor.

## Contrato dos valores

- Defina entrada do controle, transformação e saída. Vazio, null, zero, número negativo/fracionário, trim e enum precisam de regras do produto; não usar coerção que transforme vazio em zero inadvertidamente.
- `Controller`/`useController` conectam controles externos quando necessário: encaminhar `ref`, `name`, `value`, `onChange` e `onBlur` coerentemente. Evitar dupla inscrição e alternância uncontrolled/controlled. Defaults/reset devem ser explícitos, sem `undefined` para controles que o rejeitam.
- Use `useForm<Input, Context, Output>` quando houver transformação pelo resolver. Valide `unknown` novamente na fronteira HTTP; cliente não estabelece confiança no servidor.
- Durante submit, previna duplicação, preserve dados em falha e ofereça recuperação. Distinga erro de campo, erro de rede/servidor e sucesso real; não anunciar persistência que não existe.

## Verificação e alcance

Testar submit válido/inválido, foco no erro, blur/touched, defaults/reset, loading/disabled, preservação/retry e payload efetivo. Verificar teclado e aparência no perfil web. Interceptação de rede prova reação da UI, não integração com backend externo.

A fixture FRIDAY-012 exercitou RHF 7.91.0, Zod 4.6.7 e resolvers 7.0.3 com controles Mantine 9.7.5 no macOS arm64/Chromium headless 158.0.8127.18. A suíte de 16 testes de schema/API/browser passou, incluindo os casos acima; revisão independente e aceite humano continuam etapas separadas. Fora da combinação/casos observados, manter estado documentado.

Fontes: [RHF Controller](https://react-hook-form.com/docs/usecontroller/controller), [resolvers/Zod e tipos](https://github.com/react-hook-form/resolvers), [Zod](https://zod.dev/). Autoria própria FRIDAY, MIT.
