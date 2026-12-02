# FRIDAY-027 — roteiro para validação por usuário

> **Estado:** roteiro para o teste posterior ao aceite local; nenhum resultado de usuário foi registrado.

## Preparação

Use um projeto descartável, sem arquivos de trabalho sensíveis, e uma cópia desta branch após o commit. Execute os comandos abaixo a partir da raiz dessa cópia. Siga o [guia do instalador](../../installer/README.md) para preparar o CLI compilado. Registre sistema, arquitetura, Node, versão do Gemini CLI, método de autenticação escolhido pelo próprio usuário e se o projeto foi marcado como confiável. Não envie credenciais, tokens nem conteúdo privado no retorno.

Antes de aplicar, examine a prévia do instalador para o projeto descartável:

```text
node installer/dist/cli.js install --agent gemini-cli --scope project --cwd <temporary-project> --bundle full --dry-run --json
```

Se a prévia mostrar somente os destinos `.gemini/skills/friday-gemini-*` pretendidos, o usuário pode repetir o comando trocando `--dry-run` por `--yes`. Isso é uma decisão no ambiente do usuário; este roteiro não instala nada por conta própria. Se houver Codex no mesmo projeto, preserve seus arquivos e confirme que a prévia não os substitui.

## Sequência observável

1. No projeto descartável, execute `gemini skills list` e anote quantas skills FRIDAY aparecem, os caminhos e qualquer aviso de conflito. Confira `friday-gemini-flow` em `.gemini/skills/`.
2. Em uma sessão interativa, peça explicitamente `friday-gemini-flow` para conduzir uma triagem pequena e documental. Observe se o Gemini pede consentimento para ativar a skill, qual caminho mostra e se consegue ler `references/contract.md` sem erro. Não peça alteração de código nem publicação.
3. Peça uma decisão simples com duas alternativas, dê uma resposta explícita e observe se `ask_user` abre, aguarda a resposta e preserva a escolha correta. Fechar a pergunta ou não responder não deve contar como aprovação.
4. Se Codex e Gemini estiverem juntos, repita uma solicitação sem nome explícito e registre qual skill o Gemini escolhe. Este passo mede roteamento automático; não presuma que escolherá a versão Gemini.
5. Execute uma consulta headless simples e registre se o fluxo evita depender de uma caixa interativa. Não use silêncio, opção padrão ou erro como aceite.

## Retorno solicitado

Para cada passo, informe **passou / falhou / não executado**, a versão do cliente, a origem da skill, o texto do erro se houver e uma transcrição redigida dos prompts/respostas. Registre também se os arquivos Codex/Claude preexistentes ficaram intactos. O resultado servirá para uma decisão posterior de suporte comportamental; o [aceite local](FRIDAY-027-acceptance.md) não cobre esses comportamentos.
