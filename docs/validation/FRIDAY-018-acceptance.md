# FRIDAY-018 — aceite final HIL 3

> 01/12/2026 · **HIL-018-ACCEPT-001 aceito pelo mantenedor no recorte local documentado.** A revisão independente 02 foi favorável com notas e precedeu esta decisão; ela não a substituiu.

## Objeto proposto

Aceitar o **recorte local da opção A de HIL-018-EXEC-001** para a matriz do instalador: pacote CLI compilado em raízes temporárias no macOS arm64 e em containers Linux arm64/amd64, com Node 24.22.3 e 26.13.1; Linux amd64 executado por emulação. A correção de uma linha no engine deduplica IDs do `update` implícito para dois agentes e restaura o contrato já descrito. O aceite proposto encerraria o plano FRIDAY-018 **nesse recorte**, sem declarar suporte geral a Windows/macOS/Linux ou autorizar distribuição.

## Evidência apresentada

- [Relatório da matriz](FRIDAY-018-installer-platform-matrix.md) e [rodada 02](evidence/FRIDAY-018-installer-platform-matrix/round-02/README.md): seis smokes com 21 checks em cada Node macOS e 22 em cada variante Linux Docker; quatro sessões TTY EN/PT-BR por variante Linux, e 13 cenários PTY macOS por Node com e sem `NO_COLOR`.
- A rodada 02 registra comandos, códigos, stdout/stderr saneados, `uname`, filesystem, manifests filhos conferidos por `docker image inspect --platform`, SHA-256 dos arquivos Node, inventário do pacote/payload/notices e hashes de preservação de arquivos manuais/gerenciados. Typecheck, build e 27/27 testes Node passaram. O teste de regressão do `update` cobre dois agentes e payload alterado.
- [Revisão independente 02](evidence/FRIDAY-018-installer-platform-matrix/review-independent-02.md): `approved_with_notes`; confirmou a resolução de P1/P2 no recorte HIL 2, reproduziu 21/21 no macOS/Node 24.14.0 e 22/22 mais quatro sessões TTY no Linux arm64/Node 24.22.3, conferiu hashes/manifests e julgou a correção do engine proporcional. A [revisão 01](evidence/FRIDAY-018-installer-platform-matrix/review-independent-01.md) permanece `rejected` para a rodada inicial.
- As duas notas editoriais da revisão 02 foram tratadas depois do parecer nos guias pareados do instalador e no parágrafo final do relatório. Essas mudanças de redação receberam checagem local de links/whitespace pelo autor; não são parte do alvo tecnicamente revisto.

## Limites e pendências fora do recorte

Os tarballs Node e o pacote temporário foram removidos; a origem externa não é reconstituível apenas pelos JSONs, embora seus hashes e as fontes oficiais estejam registrados. O log de disco é posterior ao preflight. O bind mount no Docker reportou filesystem `UNKNOWN (0x6a656a63)`; não prova filesystem Linux nativo. O Linux amd64 foi emulado no Docker Desktop sobre macOS arm64. Windows x64, Linux x64 nativo, junctions/locking/console Windows, falha de energia/disco cheio, instalação e descoberta em clientes reais, comportamento efetivo do Claude Code, `npx`, CI, pacote/release e distribuição permanecem **sem validação**. R-018-01 documenta que recuperação entre hostnames diferentes é recusada com segurança e exige revisão manual; permitir isso seria outra decisão de segurança.

Este aceite não autoriza instalar skills em clientes reais, commit, push, publicação, release ou alteração de configuração externa. O código-fonte comunitário publicado na FRIDAY-019 é marco separado e não inclui automaticamente as mudanças locais desta matriz.

## Decisão HIL-018-ACCEPT-001

**Proposta:** aceitar FRIDAY-018 somente no recorte local observado acima, com as notas e limites registrados, e então arquivar seu plano. Alternativas: pedir uma correção específica antes do aceite ou manter FRIDAY-018 ativa até obter Windows/Linux x64 nativo. O parecer `approved_with_notes` recomenda a primeira opção para o recorte executado, sem transformar a matriz em alegação de suporte multiplataforma.

Após receber a pergunta explícita pelo [recorte e limites acima](#objeto-proposto), o mantenedor respondeu **“nao ha mais nada bloqueante? caso nao pode prosseguir”**. O parecer 02 não contém achado bloqueante no recorte local: P1/P2 estão resolvidos; R-018-01 é recusa segura documentada; R-018-02 foi corrigido e revisto; as notas de origem e ambiente permanecem como limites, e as duas notas editoriais foram tratadas depois do parecer. A condição indicada pelo mantenedor está satisfeita. Registro a resposta como **aceite HIL-018-ACCEPT-001 apenas para a opção A local observada**, com esses limites. A revisão favorável não foi tratada como aceite por si só. O plano FRIDAY-018 pode ser arquivado; Windows, Linux x64 nativo, clientes reais, `npx`, CI, release, commit, push e publicação continuam fora da autorização desta decisão.
