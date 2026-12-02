# Teste comunitário do instalador — Linux e Windows

O código-fonte do instalador está disponível para receber feedback. **Linux e Windows ainda não têm compatibilidade validada pelo projeto.** O recorte aceito até agora é macOS arm64, Node 24.14.0 e diretórios temporários. Este roteiro exercita um projeto descartável; ele não instala skills nos clientes reais nem publica um pacote npm.

## Preparação

Tenha Git, Node.js e pnpm disponíveis. A combinação observada no macOS foi Node 24.14.0 e pnpm 12.4.1; o funcionamento dessa combinação em Linux/Windows é justamente o que queremos verificar. Node 26 é candidato declarado no pacote, ainda sem execução registrada.

```text
git clone https://github.com/pablohcs7/FRIDAY.git
cd FRIDAY/installer
pnpm install --frozen-lockfile --ignore-scripts
pnpm run typecheck
pnpm run build
pnpm run test
```

Se algum comando falhar, registre a mensagem e a etapa; não force uma instalação em diretório pessoal para contornar o erro. O build gera `dist/` localmente e o pacote permanece privado, sem binário publicado.

## Abrir o menu em projeto temporário

**Linux (shell POSIX):** após o build, ainda em `FRIDAY/installer`:

```sh
installer_dir="$(pwd)"
test_project="$(mktemp -d)"
cd "$test_project"
node "$installer_dir/dist/cli.js"
```

**Windows (exemplo em PowerShell):** após o build, ainda em `FRIDAY\installer`:

```powershell
$installerDir = (Get-Location).Path
$testProject = Join-Path $env:TEMP ("friday-test-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $testProject | Out-Null
Set-Location $testProject
node (Join-Path $installerDir 'dist/cli.js')
```

No menu, escolha **Neste projeto**. Teste `Listar skills` e `Diagnosticar pré-requisitos`; se quiser testar escrita, instale uma skill no projeto temporário, confira a prévia e depois remova pelo próprio menu. Os destinos de projeto são `.agents/skills/`, `.claude/skills/` e `.friday/installer/` dentro desse temporário. A opção **diretório pessoal** altera o home real e não faz parte deste roteiro. Revise o conteúdo temporário antes de apagá-lo.

## Enviar feedback

Abra uma [Issue no repositório](https://github.com/pablohcs7/FRIDAY/issues/new) com o título `Teste do instalador — <sistema e arquitetura>`. Inclua:

- Sistema e versão, arquitetura, shell, tipo de filesystem, `node --version` e `pnpm --version`.
- Resultado de `node -p "process.platform + ' ' + process.arch"`.
- Etapa/comando e escolhas do menu; resultado esperado e observado; código de saída e mensagem de erro.
- Se o teste criou, atualizou ou removeu arquivos no projeto temporário; se conteúdo manual foi preservado.
- Passos mínimos para repetir. Remova tokens, nomes de usuário, caminhos pessoais e dados privados antes de anexar logs.

Um relato de sucesso é útil, mas não transforma por si só a plataforma em suporte verificado. A [matriz FRIDAY-018](../plans/completed/FRIDAY-018-installer-platform-matrix.md) foi concluída apenas no recorte local macOS/Linux Docker aceito; Windows, Linux x64 nativo e clientes reais exigem evidência e decisão próprias.
