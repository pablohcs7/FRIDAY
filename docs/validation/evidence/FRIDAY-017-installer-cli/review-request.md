# FRIDAY-017 — pedido de revisão independente

> **Estado:** revisão independente R-017-01 emitida; parecer `rejected`, correções pendentes. [Achados e parecer](review-independent-01.md).

Revisar em contexto que não escreveu o CLI. Escopo: `installer/package.json`, `pnpm-lock.yaml`, `catalog.yaml`, `src/`, `test/`, `README.md`, [proposta HIL 2](../../../specs/FRIDAY-017-installer-cli.md), [relatório](../../FRIDAY-017-installer-cli.md) e este dossiê. Não instalar skills em clientes reais, editar configs, publicar ou iniciar serviço. Se repetir testes, usar diretórios temporários próprios e registrar ambiente, comandos e efeitos.

Prioridades: escapes por path/symlink/junction e nomes Windows; catálogo/manifesto e hashes; preservação de manual/modificado/extra; seleção de bundles e remoção exata; revalidação sob lock; journal antes da mutação, rollback e recuperação após crash; estado/JSON/exit codes; smoke de pacote compilado; limites do `doctor` e da matriz Windows/Linux. Verificar se o código suporta as afirmações do relatório. Registrar achados com severidade, arquivo/linha, reproduções e julgamento `approved`, `approved_with_notes`, `rejected` ou `blocked`. Parecer sem repetição de checks deve declarar leitura apenas. A revisão do próprio autor não substitui esta etapa.

Limites já declarados: macOS arm64/Node 24.14.0, temp roots, sem Windows/Linux/Node 26/Claude real, sem teste completo de disco cheio/junctions/energia/concorrência aliased, sem distribuição ou auditoria de licença de pacote final. Não reinterpretar os testes locais como matriz multiplataforma ou HIL 3.
