# friday-bootstrap

## Acionamento

Implementar a fundação mínima de um produto novo após aprovação do produto e plano técnico; projeto existente usa adopt e preparação da máquina tem escopo separado.

- Exemplo positivo: “Crie a fundação mínima deste produto conforme o bootstrap autorizado.”
- Fora deste contrato: “Regenere meu projeto existente para trocar toda a stack.”

## Entradas e propriedade

Produto/recorte aprovado, solução/plano de bootstrap autorizado no HIL 2, destino inequívoco e pré-requisitos disponíveis.

Fundação mínima, documentação real de setup/qualidade, evidência e próximas entregas; não é implementação do produto inteiro.

## Procedimento

1. Confira destino, instruções e arquivos/manuais presentes. Se houver aplicação existente, preserve-a e encaminhe adoção; não scaffold sobre conteúdo desconhecido.
2. Exija produto e solução/plano concretos com autorização pertinente; pode usar contratos equivalentes do consumidor. Ausência de fonte ou HIL bloqueia somente a execução dependente.
3. Reutilize ferramentas disponíveis; selecione perfil por necessidade e fonte oficial/versão. Scaffolder ausente exige proposta com efeito, sem instalar máquina por inferência. Não adote catálogo completo de plugins.
4. Implemente somente fundação necessária ao resultado: arquitetura mínima, comandos e documentação que realmente existem. Reuse componentes/tokens e orientação técnica condicional; na ausência de design final, registre UI provisória e estados completos.
5. Execute checks pertinentes e registre versões, arquivos, falhas e limitações. Serviço, biblioteca ou host não executado não recebe status integrado.
6. Entregue mapa de próximos recortes e pacote para revisão/aceite, sem commit, publicação ou configuração externa por efeito do bootstrap.

## Capacidades e ausência de recurso

Recursos locais deste contrato e suas entradas verificadas. Artefato existente válido pode satisfazer entrada sem recriar a skill autora.

- redigir produto ausente: `friday-specify-product`.
- redigir solução ausente: `friday-design-solution`.
- planejar unidades ausentes: `friday-plan-tasks`.
- revisar fundação: `friday-review`.

Se uma fonte, capacidade, autorização ou ambiente necessário faltar, registre exatamente o que falta, o trabalho dependente e a próxima ação possível. Não instale ferramentas/configure clientes por inferência e não fabrique evidência. Preserve trabalho independente já autorizado.

## Referências em contexto

- Ao escolher nível, preservar autorização ou preparar decisão humana: [hil.md](../references/hil.md).
- Ao definir destinos/donos, gravar estado ou retomar trabalho: [state-and-recovery.md](../references/state-and-recovery.md).
- Ao selecionar perfil, validar, emitir parecer ou usar contextos/lentes independentes: [quality-and-independence.md](../references/quality-and-independence.md).

- Somente quando o escopo selecionar TypeScript/web/formulários/backend/dados: [catálogo de perfis](../profiles/catalog.md); carregue apenas os perfis pertinentes. Reuse a stack do consumidor e não trate as fixtures como default universal.
- Quando o contrato selecionar API NestJS com documentos MongoDB/Mongoose: carregue também [mongodb-mongoose](../profiles/mongodb-mongoose.md) junto de `nestjs-api`; não presuma persistência ou topologia de fixture em projetos consumidores.

- Quando o escopo selecionar Expo/React Native, carregue [expo-mobile](../profiles/expo-mobile.md); verifique SDK, módulos nativos e plataforma alvo sem inferir UI web ou Kotlin.
- Quando o escopo selecionar Android nativo Kotlin/Jetpack Compose, carregue [android-native](../profiles/android-native.md); confira Gradle/AGP/Kotlin/SDK e não infira Expo ou UI web.

## Saídas de apoio

Adapte somente os templates necessários, respeitando os arquivos manuais e a convenção existente; não crie placeholders no consumidor.

- [task.md](../templates/task.md).

## Aceite e handoff

Fundação delimitada e autorizada, setup reproduzível pelas evidências disponíveis e nenhuma capacidade fictícia anunciada.

Informe artefatos, fontes, verificações realmente executadas, limitações e próxima ação ao papel responsável. As referências de origem são atribuição, não dependência de execução.
