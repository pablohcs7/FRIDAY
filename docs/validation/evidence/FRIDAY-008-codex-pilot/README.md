# Evidências do piloto Codex — FRIDAY-008

Recorte sanitizado das execuções de 07–08/11/2026. Consulte o [relatório e a matriz](../../FRIDAY-008-client-validation.md) antes de interpretar estes arquivos. O lote tem 19 turnos e 12 contextos/aberturas contabilizados conservadoramente; não demonstra suporte de Claude ou execução dos 19 contratos.

- [Mensagens enviadas](requests.json): corpos reais dos despachos e respostas do operador da fixture, sem preâmbulos/recibos de runtime.
- [Descoberta nativa](native-discovery.json): campos FRIDAY das respostas de skills/list, com paths normalizados; 19 IDs no adapter completo e 18 sem o executor.
- [Manifesto](manifest.json): alvo do conteúdo, hashes, inventário deste recorte e resultados por caso.
- [Catálogo](consumer-documents/catalogue.md), [guia](consumer-documents/usage.md) e [fonte](consumer-documents/inventory.md): saída aceita e fonte original fictícia. Não são exemplo de instalação.

Os registros em records foram copiados em texto simples para preservar os bytes emitidos; seus caminhos, referências e estados são históricos relativos ao consumidor, não links ou estado atual deste repositório. Incluem parecer rejeitado R-01, nova revisão R-02, correção, recuperação, aceite e impedimentos. Os dois JSON corrompidos foram preservados como .txt; os .json são versões válidas observadas, sem schema/helper executável.

Logs brutos, sessões, handles, PIDs, paths pessoais e recibos Orca ficam fora do Git. Este recorte permite inspecionar entradas, resultados e versões, mas não reproduz o histórico completo do host nem prova ausência de todo efeito externo. A revisão da documentação pública é do coordenador; a independência dos revisores se refere aos documentos da fixture.

CV-11 mantém falha parcial: não havia cópia válida antes da primeira corrupção. A recuperação posterior com backup passou e preservou essa limitação. As corrupções foram introduzidas pelo operador; não constituem evidência de um bug de corrupção automática do FRIDAY.

Preservação literal: cinco registros (acceptance.txt e os quatro review-R-01/review-R-02, incluindo evidências) possuem linhas vazias finais emitidas no consumidor. Elas foram mantidas para conservar seus hashes. A higiene desses cinco arquivos foi conferida com `git -c core.whitespace=-blank-at-eof diff --no-index --check /dev/null <arquivo>`; somente o aviso de linha vazia final foi excluído. Os demais checks de whitespace usam a regra padrão. As duas evidências truncadas não recebem newline final porque seus 51 bytes originais são a prova do caso.
