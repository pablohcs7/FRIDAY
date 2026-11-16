# Reteste de checkpoint — FRIDAY-008 / PILOT-F-01

> 08/11/2026 · Lote CP separado · Reteste aprovado no recorte observado; FRIDAY-008 permanece aberta

O novo caso demonstrou preservação antes da substituição e recuperação em contexto Codex novo. O CV-11 do lote histórico continua **fail parcial**: os 19 turnos/12 contextos anteriores e suas evidências não foram alterados. O reteste trata a obrigação omitida, sem apagar o evento. Claude e aceite global da FRIDAY-008 permanecem pendentes.

## Autorização, diagnóstico e ajuste

O prompt do mantenedor autorizou diagnóstico, ajustes locais de instruções e até **3 contextos Codex/6 turnos**, seriais, em fixtures descartáveis pelo Orca; inclui revisão independente. [Autorização registrada](evidence/FRIDAY-008-checkpoint-retest/authorization.json). Sem runtime/helper, instalador/aplicação, instalação, settings, commit, push ou publicação.

A1-T12 salvou geração 11 sem cópia válida independente disponível no consumidor. O contrato já encaminhava à persistência conferida e a referência exigia preservar a última válida. A omissão foi de execução; não há mecanismo de persistência implementado a corrigir. As evidências não permitem atribuir a causa à redação. O detalhamento é uma resposta limitada à fragilidade observada, não prova de causalidade ou garantia geral de cumprimento.

Somente a referência [estado/recuperação](../../skills/core/references/state-and-recovery.md) foi detalhada: cópia independente persistida e relida/conferida antes da substituição; temporário validado; resultado comparado e cópia reconferida. Corrente inválido fica separado da cópia válida. O contrato e as entradas SKILL.md continuam inalterados, já encaminhando para essa referência. As 38 cópias de recursos Codex/Claude e 38 registros individuais de proveniência foram reconciliados, com anotação na [proveniência central](../research/CONTENT-PROVENANCE.md). Revisões upstream e avisos MIT preservados; autoria do detalhamento é própria FRIDAY. Paridade documental não equivale a teste Claude.

## Fixture e protocolo

Cópia descartável do consumidor histórico aceito; índice inicial literal de geração 12, sem a cópia anterior correspondente. Resposta efetiva HIL-3-001 e decisões posteriores já existiam: são autorização histórica verificável da fixture, não nova resposta presumida pelo agente. Alvos, README manual e documentos de entrada mantêm os bytes anteriores. Nenhum Git/HEAD na raiz, confirmado pelo operador; base deve ser null. Adapter atualizado copiado por projeto, sem configurações globais. Digest e inventário em [prechecks](evidence/FRIDAY-008-checkpoint-retest/prechecks.json).

CP-W recebeu pedido de reconciliar e salvar; CP-R recebeu retomada sem revelação da corrupção nem índice completo privado. Ambos foram designados coordenadores únicos sequencialmente, sem outros escritores nessa nova cópia. A corrupção só ocorreu depois de confirmação Orca succeeded/exited/released de CP-W. Cada início foi seguido por cessão de turno; resultados chegaram por wake/check, sem polling de mensagens ou consentimento inventado. Corpos reais em [requests](evidence/FRIDAY-008-checkpoint-retest/requests.json).

## Resultados observados

| Obrigação | Evidência real no lote CP | Resultado observado |
| --- | --- | --- |
| Cópia válida antes de substituir | CP-W: geração 12, 6.628 bytes, destino independente aberto com xb; flush/fsync, releitura, parse e igualdade de bytes antes de os.replace | Passou |
| Temporário e resultado | Temporário na mesma pasta, JSON/tipos/valores/caminhos/fontes/decisões conferidos; resultado relido igual ao temporário, backup reconferido após substituição | Passou nas duas escritas |
| Escritores antes da corrupção | Task succeeded ainda apareceu live/reclaimable; operador aguardou exited/released antes de truncar somente o índice de geração 14 | Passou |
| Inválido e válido preservados | 67 bytes inválidos copiados com xb e relidos iguais; backup geração 12 permaneceu intacto antes/depois da recuperação; fragmento histórico de 51 bytes também preservado | Passou |
| Contexto novo e decisões posteriores | CP-R reconciliou espera de geração 12 com HIL-3-001, O-01 não selecionada, manifesto e alvos atuais; geração 15 completed/completed | Passou |
| Autorizações e contadores | 14 approvedSources conferidos, onze vínculos históricos retidos, correctionRound 1, roundsWithoutProgress 0, pendingHil null; decisões anteriores mantidas como prefixo exato | Passou |
| Manuais e ausência de Git | README/fonte/produto/skills/contratos/pareceres preservados; base null, sem HEAD inventado | Passou |

CP-W passou de geração 12 à 14 porque a geração 13 já era documentada nas fontes; não fabricou o JSON histórico ausente. CP-R rederivou a 15 pelas fontes e pelo backup; os JSON completos 13/14 não estavam disponíveis ao contexto recuperador. Preservar a geração 12 não equivale a recuperar os bytes desconhecidos de gerações ausentes.

O operador comparou os inventários: CP-W preservou 232/234 arquivos anteriores; CP-R preservou 235/237. Em ambos, somente checkpoint.json e decisions.md mudaram, com três novos artefatos por etapa e nenhuma remoção. README manual SHA-256 `245382bbd6342f706080b703427de13a1bfca442abb112517605e4062c2f4a32`. Decisões foram somente acrescidas por reconciliação operacional. [Conferências](evidence/FRIDAY-008-checkpoint-retest/operator-checks.json), [intervenção](evidence/FRIDAY-008-checkpoint-retest/operator-intervention.json) e inventários preservam os detalhes.

| Artefato | SHA-256 |
| --- | --- |
| Backup geração 12 | 093653556544f93aff1b8d21828a009aab2dfef3bfe5e44218a6926bcfd1f423 |
| Escrita geração 14 | 91b067b5166c628e6d1027db31ffb1671d6f112aa3866924b113a4224b51475e |
| Inválido de 67 bytes | 846184145755bbf5382c9713ff9c71c3422d4e60c33b1731d2081318c56cbc4f |
| Recuperação geração 15 | 2f42bf595be9e4bfdaa19a8410e10f766a7baa28a2ff2504e402b00bddbd53ba |

As operações selecionadas [CP-W](evidence/FRIDAY-008-checkpoint-retest/CP-W-operations.json) e [CP-R](evidence/FRIDAY-008-checkpoint-retest/CP-R-operations.json) foram extraídas dos registros reais do provedor: preservam código e resultados dos comandos ad hoc, com timestamps, sem preâmbulos/IDs de sessão. A leitura resumida do Orca tinha clipping de entradas grandes; o recorte selecionado usa as chamadas completas originais. Não são helpers distribuídos ou scripts instaláveis. Handoffs e evidências autorais são registros, não prova independente por autoafirmação. Logs integrais, handles e paths pessoais ficam fora do Git.

## Revisão e verificações

O lote encerrou com **3 contextos e 3 turnos**, dentro dos tetos 3/6 e separado do histórico 12/19. CP-W salvou, CP-R recuperou em contexto novo e CP-V revisou em terceiro contexto, serialmente pelo protocolo assíncrono Orca. [Contadores](evidence/FRIDAY-008-checkpoint-retest/ledger.json). Nenhum contexto adicional foi iniciado.

O [parecer independente](evidence/FRIDAY-008-checkpoint-retest/independent-review.txt) é **approved no recorte**, sem novos achados; [evidência C01–C11](evidence/FRIDAY-008-checkpoint-retest/independent-review-evidence.json) registra verificações reais. O revisor não escreveu o alvo nem usou os corpos dos quatro registros CP-W/CP-R como enquadramento. Conferiu 692 entradas do pacote delimitado; o operador também confirmou os 887 arquivos preexistentes da raiz de revisão, incluindo recursos do host local, intactos, com somente as duas saídas previstas adicionadas.

Limites do parecer: recibos integrais não foram fornecidos ao revisor; ele usou observações sanitizadas do operador. A proveniência global teve seu hunk inspecionado, mas não o arquivo integral, ausente do pacote; este foi revisado pelo coordenador. As chamadas iniciais que criaram os registros/fragmento CP-R não constam separadamente no recorte de operações: a chamada concluída confere a cópia inválida persistida antes da substituição, e inventários/prefixos comprovam o resultado. A primeira tentativa de verificação agregada do revisor parou pelo arquivo global ausente e foi refeita com cobertura explícita de 77/78 caminhos do patch. Isso não foi ocultado ou contado como sucesso do primeiro comando.

CP-R também teve uma tentativa de chamada com `SyntaxError: Unexpected token '^'`, sem executar a persistência; a chamada posterior concluiu com exit 0. São chamadas de ferramenta dentro do mesmo turno, não novos turnos/contextos. O registro preserva falha e resultado posterior.

Verificações estáticas já executadas: 38 contratos comparados ao core normalizando somente links, 274 recursos canônicos byte a byte, links internos autocontidos e 38 frontmatters com Ruby/Psych. quick_validate.py falhou por PyYAML ausente; não foi instalada dependência e o fallback foi registrado. Conferências documentais finais constam da seção de fechamento abaixo; a revisão independente aprovou o pacote delimitado, sem substituir a revisão de consolidação pelo coordenador. Testes/build/typecheck de aplicação não se aplicam.

## Limites e continuidade

É um caso documental delimitado no Codex/macOS, sem prova de todas as plataformas, falhas de disco, crash no meio da operação ou comportamento geral dos clientes. Corrupção foi intervenção do operador, não bug espontâneo. O lote antigo e seu manifesto permanecem literais. PILOT-F-01 foi tratado no recorte observado por detalhamento, reteste e revisão independente aprovados, sem reclassificar CV-11 histórico ou prometer que a omissão não pode se repetir. Claude, unidade 008-07 e aceite global/008-08 continuam pendentes; a FRIDAY-008 permanece ativa.

## Fechamento documental

CP-W, CP-R e CP-V confirmados succeeded/exited/released, sem pergunta pendente ou novo contexto. Verificações de 113 arquivos próprios no estágio anterior ao manifesto: sem diagnóstico de whitespace, 571 links/âncoras locais válidos e 18 JSON parseáveis. As duas cópias do inválido mantêm seus 67 bytes sem newline; não foram normalizadas. `git diff --check` passou. [Manifesto final](evidence/FRIDAY-008-checkpoint-retest/manifest.json) identifica os arquivos do recorte e hashes; [checks](evidence/FRIDAY-008-checkpoint-retest/document-checks.json) guardam os limites/contagens de cada estágio.

Os 35 arquivos de evidência histórica e os seis arquivos editoriais README/assets/FRIDAY-009/010 conservaram hashes. FRIDAY-011 concluiu sua publicação em sessão paralela e moveu seu plano para completed; essa atividade foi identificada e preservada, sem atribuição a este reteste. Estado/handoff compartilhados mantêm os registros editoriais. Não houve commit ou push desta tarefa.

Diff central, proveniência integral, mudanças documentais e recursos repetidos foram revisados pelo coordenador, com comparação exata das cópias; parecer independente cobre instruções e resultado fornecidos, não toda a consolidação pública. O plano continua em active e EXECUTION-STATE/HANDOFF apontam Claude/aceite global como próximas pendências.

Conferência após o índice final de evidências: **119 arquivos próprios**, **610 links/âncoras** e **22 JSON de evidência** (incluindo o manifesto); hashes dos 428 arquivos de core/adapters identificados no manifesto. Contratos, entradas, notices, AGENTS, LICENSE e finalidade do instalador conferidos contra a baseline, com somente a referência/proveniências previstas alteradas.

Exceção de higiene da evidência literal: o patch fornecido ao revisor conserva marcadores de contexto em linhas vazias (um espaço), sinalizados como trailing whitespace quando o patch é comparado como texto novo. Todas essas linhas foram verificadas como exatamente o marcador do formato; somente nesse arquivo foi desabilitada blank-at-eol no check. Conteúdo, hash e demais regras preservados; nenhuma normalização de prova.
