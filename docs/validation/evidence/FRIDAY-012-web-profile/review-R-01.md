# Revisão independente FRIDAY-012 — R-01

**Parecer técnico: `approved_with_notes`.** Nenhum achado técnico maior ou bloqueante no pacote congelado. Há uma melhoria opcional de sincronização das screenshots (R01-N01), cujo risco de avaliação visual foi resolvido nesta revisão por inspeção de estados estáveis.

Este parecer permite encaminhar o pacote à conferência visual humana e ao HIL 3 previstos em `requirements.md`; não registra essa conferência nem concede aceite final à FRIDAY-012. A coluna humana de W-07 continua pendente dessa etapa posterior. Não se declara a entrega global encerrada.

## Alvo, fontes e independência

Revisão em 08/11/2026, primeiro contexto e primeiro turno do orçamento autorizado de dois contextos/quatro turnos seriais. Contexto independente: não escrevi o alvo, não recebi conversa nem relatório autoral, não usei subagentes, não procurei o FRIDAY original ou outros caches de sessões. Usei a skill local `.agents/skills/friday-review` e o protocolo Orca somente para a coordenação desta entrega.

Base Git: `null`. Não há diff histórico verificável neste pacote, e nenhum commit é inferido. O inventário identifica **494 arquivos efetivos**, inclusive **22 arquivos da fixture**. Todos conferem em SHA-256 e tamanho. Os seis arquivos adicionais de contexto/alvo também foram examinados e hasheados: `target/AGENTS.md`, `target/LICENSE`, `target/skills/README.md` e os três documentos selecionados de pesquisa. Total: **500 arquivos do alvo**, além de 42 entradas locais/evidências/instruções da skill. Os hashes antes/depois são idênticos e estão em [review-R-01-evidence.json](review-R-01-evidence.json).

Entradas decisórias:

- `requirements.md`: SHA-256 `ca8eee961420e689bb39ffd2bba335636fd3001c2d4c139a98bafdc1c5f3efa2`.
- `authorization.json`: SHA-256 `289d437200bcc4f5b69b59b17529b66f0c38903c0917c545c3b8edefb33f2d95`, decisão HIL-012-EXEC-001, execução local e teto de revisão autorizados.
- `evidence/source-inventory.json`: SHA-256 `920129edbc2c97736f12376d692f42913f28ddba627ed19ca4bd3063b6a4afb7`.

Ambiente observado: macOS 26.5.2/Darwin arm64, Node 24.14.0, pnpm 12.4.1, Chromium headless 158.0.8127.18. Utilizei exclusivamente o store e o browser cache já fornecidos pelo coordenador. A instalação reaproveitou 59 pacotes e baixou zero; isso não comprova instalação com rede/cache novos nem uma garantia de execução offline.

## Cobertura dos critérios

Caminhos de implementação nesta tabela são relativos a `target/docs/validation/fixtures/web-profile/`. Os IDs C01–C14 remetem ao registro de checks no JSON.

| Obrigação | Implementação e evidência confrontadas | Resultado |
| --- | --- | --- |
| W-01 — SSR, estilos e navegação | `app/layout.tsx`, registry, providers e inventário; teste HTTP do HTML, browser sem JavaScript, CSS computado, navegação ida/volta e build de produção | Atendida tecnicamente. Título/lista e `data-styled` chegam no HTML; fundo e largura conferem sem JS. |
| W-02 — hidratação e console | `web.spec.ts:19`; coleta de console error/pageerror durante montagem, navegação e abertura do modal; registro Orca sanitizado | Atendida nos fluxos observados; nenhuma falha de hidratação/estilos detectada. Não é garantia para todo estado/browser. |
| W-03 — portal, tokens, teclado/foco | Modal sem desativar portal; estilos via tema/Styles API; `web.spec.ts:35` e dois probes C09 | Atendida. Dialog fora do shell, borda/fundo corretos, foco no erro, Escape e retorno ao gatilho. Em cada viewport, 15 Tabs e 15 Shift+Tabs mantiveram foco dentro do dialog; submit devolveu foco ao gatilho. |
| W-04 — schema e HTTP | `lib/item-schema.ts`, `app/api/items/route.ts`, testes schema/API/browser | Atendida. Trim, nome 2–80, vazio→null, null/zero, faixa 0–999, inteiro, não finitos, enum e extras têm comportamento explícito. HTTP real retorna 400 para JSON/campos inválidos e 200 com saída validada. |
| W-05 — tipos e controles | `components/item-form.tsx`; `Controller`, `useForm<ItemFormInput, undefined, Item>`, resolver, defaults/reset; typegen+tsc e payload interceptado | Atendida. Ref/name/value/onChange/onBlur são encaminhados; entrada permite vazio, saída entrega number/null. Erro de blur e foco, reset e payload foram exercitados. |
| W-06 — estados/recuperação | Inventário, ItemForm, testes pending e falha/retry mobile | Atendida. Empty, loading/disabled, sucesso, prevenção de duplicação/fechamento durante envio, preservação de campos e retry funcionaram. A falha/demora por interceptação prova reação da UI; o retry voltou ao endpoint real local. |
| W-07 — layout, foco e rolagem | PNGs fornecidos e atuais, CSS de foco, native ScrollContainer, keyboard/wheel e probes estáveis a 390×844 e 1440×900 | Verificação técnica atendida, com nota opcional R01-N01. Overlay estável cabe no viewport; estados empty/error/success são legíveis; tabela mobile possui indicação e rolagem horizontal acessível, sem alargar a página. **Conferência humana posterior ainda pendente.** |
| W-08 — alcance e preservação | Perfis, cinco contratos e dez árvores relacionadas, README/AGENTS/pesquisa; C01/C02/C13 | Atendida no pacote. Preservação da stack/UI do consumidor é orientação explícita; fixture isolada não impõe migração. Alegações práticas limitam versões/casos/plataforma; não atribuem teste de runtime ao adapter Claude. Preservação histórica fora do pacote não pôde ser aferida. |

## Paridade, conteúdo reutilizável e proveniência

Recalculei os checks, sem tomar os números de `static-checks.json` como prova suficiente:

- **742 links internos** de todos os Markdown dos adapters resolvem, permanecendo na própria árvore de cada skill; nenhum link quebrado ou escape para clone/pasta irmã.
- **38 contratos** coincidem com o core depois de normalizar exclusivamente destinos relativos de referências, perfis e templates/assets.
- **314 recursos** coincidem byte a byte com os canônicos, incluindo **40 cópias dos quatro perfis** em exatamente dez árvores: Codex e Claude Code das capacidades bootstrap, adopt, design-solution, execute-task e review.
- Todos esses recursos aparecem na proveniência local correspondente. Os **38 frontmatters** foram efetivamente parseados com Ruby/Psych, com somente name/description válidos e nome correspondente ao diretório.
- Somente as cinco capacidades relacionadas roteiam para o catálogo; os perfis permanecem recursos condicionais, sem skill nova, runtime ou mecanismo de instalação.

Os perfis contêm orientação reutilizável sobre seleção pela base existente, fronteiras server/client, registry SSR, tokens compartilhados, limites de seletores ancestrais/portals, valores e transformações de formulário, validação de `unknown` no servidor e critérios de teste. Não reduzem a orientação a uma lista de pacotes nem universalizam os pins da fixture.

`AGENTS.md` e `skills/README.md` distinguem kit instrucional, fixture executável e instalador futuro. `SOURCES`, `TECHNICAL-PROFILES` e `CONTENT-PROVENANCE` separam pesquisa histórica, preferências condicionais e evidência prática posterior. O catálogo mantém qualificação conservadora; os perfis individuais descrevem a combinação realmente exercitada e deixam revisão/aceite como etapas separadas.

As revisões upstream congeladas C/V e os avisos MIT com atribuições estão preservados nas árvores. A licença própria do core coincide integralmente com `target/LICENSE`. A adaptação do registry Next está identificada e o aviso fornecido coincide byte a byte com `next@16.4.5/license.md` instalado. Não fiz nova busca upstream nem auditoria jurídica/transitiva. Links de documentos históricos fora deste pacote delimitado não foram tratados como arquivos desaparecidos do projeto original.

## Compatibilidade, setup e resultados

Os 14 pins diretos instalados coincidem com o manifest/lock. As declarações locais de engines/peers permitem a combinação: Node 24, React/DOM 19.3.1, Mantine core/hooks 9.7.5, RHF 7.91.0, Zod 4.6.7, resolvers 7.0.3 e styled-components 6.6.0. Peers opcionais de outros validadores/React Native não justificam instalação adicional.

O ajuste TypeScript 5.9.3 → 6.0.3 está fundamentado nos erros de declarações DOM e explicitado na documentação. `@types/node` permanece 24.10.0, `strict: true`, `skipLibCheck: false` e `allowJs: false`. O typecheck final faz `next typegen && tsc --noEmit`, corrigindo a dependência dos tipos de rotas em cópia limpa. Não há relaxamento da checagem para produzir um resultado favorável.

Checks executados nesta revisão, na fixture inicialmente sem node_modules/.next/next-env/tsbuildinfo/test-results:

| Check | Resultado efetivo |
| --- | --- |
| Porta 3012, antes/depois | Bind local bem-sucedido, socket imediatamente fechado; nenhum servidor alheio reutilizado/encerrado. |
| Frozen install com ignore-scripts/ignore-workspace e store autorizado | Exit 0; lock sem alteração; 59 pacotes reutilizados. |
| `NEXT_TELEMETRY_DISABLED=1 pnpm run typecheck` | Exit 0; typegen seguido de tsc estrito. |
| `NEXT_TELEMETRY_DISABLED=1 pnpm run build` | Exit 0; build de produção com /, /guide e /api/items. |
| `pnpm run test`, browser autorizado e telemetria desativada | Exit 0; **16 passed**, nenhum skip, retry ou flaky. |
| Dois probes gerados somente em test-results ignorado | Exit 0; **2 passed**, estados estáveis e ciclo de foco em ambos os tamanhos. |
| Inspeção visual | 14 visualizações: seis PNGs da suíte atual, quatro fornecidos e quatro probes estáveis. |
| Hashes finais e notices | 500 fontes/contextos e 42 entradas inalterados; notices conferidos. |

Playwright iniciou e encerrou os próprios servidores. O filho pnpm emitiu exit 143 no SIGTERM de teardown, enquanto as suítes encerraram com exit 0; isso não foi convertido em falha de teste nem omitido do registro.

Uma leitura auxiliar de metadata/resultados terminou com exit 1 por procurar o JSON do probe em `test-results/reviewer-results.json`. O reporter o havia criado relativo ao diretório da configuração gerada, em `test-results/test-results/reviewer-results.json`. A leitura corrigida confirmou 2/2 e a porta livre; a tentativa fracassada continua registrada em C10. Não foi falha do produto ou dos probes.

As falhas anteriores fornecidas foram preservadas como evidência histórica: declarações com compiler 5.9.3; tentativa de tipos Node 24.19.2 sem resolver a incompatibilidade; tsc antes de typegen em cópia limpa; primeira suíte com 14 sucessos/2 falhas. Os últimos dois erros da suíte correspondem ao envio de JSON malformado como string serializável e ao locator de alert ambíguo; as fontes finais usam Buffer e escopo do dialog. A reexecução atual confirma a correção. Não alego ter reexecutado essas versões antigas.

## Achado opcional

### R01-N01 — Capturas durante transições do modal

**Identidade:** `review-R-01.md#R01-N01`. **Severidade:** baixa. **Classe:** melhoria opcional, sem obrigação técnica pendente.

**Arquivo/linhas:** `target/docs/validation/fixtures/web-profile/tests/web.spec.ts:76` e `:124`.

**Causa/evidência:** a captura de abertura mobile ocorre antes de o modal ficar opaco e a captura desktop de sucesso antes de terminar o fechamento. `evidence/screenshots/mobile-modal.png` mostra conteúdo quase transparente sobre a página; `desktop-success.png` conserva o modal vazio em fechamento. A suíte atual reproduziu ambas com 16/16 passando.

**Impacto:** esses dois PNGs, isoladamente, não representam bem o estado estável que seus nomes sugerem. Não observei defeito persistente de estilos ou interação. A screenshot Orca do modal aberto, a imagem mobile de erro e os probes desta revisão mostram overlays estáveis corretos; os probes confirmam sucesso após remoção completa do dialog.

**Encaminhamento ao mantenedor da fixture:** opcionalmente aguardar a transição de entrada/saída ou adotar política explícita de animações antes das capturas. Pode ser melhoria futura; a revisão não alterou testes/fontes para isso. Código e hashes dos probes temporários constam no JSON, sem copiar gerados para artefatos públicos.

## Limites e encaminhamento

Não testei Claude, Windows/Linux, outros browsers/perfis, instalador, descoberta de skills, runtime de checkpoint, publicação ou persistência. A ausência de banco é parte do produto aprovado. A falha de rede é simulada e não prova backend externo. A UI observada é provisória e local.

O registro Orca descreve um clique mobile sintético que não concluiu e um Enter que concluiu. Não atribuo causa nem declaro essa observação resolvida para toque real; os envios por mouse do Playwright passaram, e a limitação foi mantida. Não abri nova sessão browser Orca nesta revisão.

A integridade do pacote e a paridade interna foram verificadas; sem árvore anterior independente não comprovo a afirmação histórica de que arquivos fora do pacote permaneceram intocados. URLs externas e evidências antigas citadas não foram usadas como substituto dos checks atuais.

Entregar este parecer e o JSON ao coordenador. O próximo passo previsto é a conferência visual humana do resultado concreto e HIL 3; sem essa resposta, a entrega permanece aguardando aceite. Não há correção obrigatória ou re-revisão técnica exigida por R01-N01. Qualquer alteração material futura do alvo exige revisão correspondente nova, preservando este parecer.
