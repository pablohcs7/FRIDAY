export type Language = 'en' | 'pt-BR';

export function detectLanguage(value: string | undefined): Language | undefined {
  if (!value) return undefined;
  const locale = value.split(/[.@]/u, 1)[0]!.replaceAll('_', '-').toLowerCase();
  if (locale === 'en' || locale.startsWith('en-')) return 'en';
  if (locale === 'pt' || locale === 'pt-br' || locale.startsWith('pt-br-')) return 'pt-BR';
  return undefined;
}

export function resolveLanguage(flag: unknown, env: NodeJS.ProcessEnv = process.env): Language {
  if (flag !== undefined) {
    if (flag !== 'en' && flag !== 'pt-BR') throw new Error('invalid --lang; expected en or pt-BR');
    return flag;
  }
  for (const key of ['FRIDAY_LANG', 'LC_ALL', 'LC_MESSAGES', 'LANG'] as const) {
    if (env[key]) return detectLanguage(env[key]) ?? 'en';
  }
  return 'en';
}

export const tr = (language: Language, en: string, pt: string): string => language === 'pt-BR' ? pt : en;

export function humanToken(value: string, language: Language): string {
  if (language === 'en') return value;
  const pt: Record<string, string> = { create: 'adicionar', replace: 'atualizar', remove: 'remover', unchanged: 'sem mudança', conflict: 'conflito',
    found: 'encontrado', missing: 'ausente', incompatible: 'incompatível', unverified: 'não verificado', not_applicable: 'não aplicável' };
  return pt[value] ?? value;
}

const ptReason: Record<string, string> = {
  'current runtime': 'runtime atual',
  'candidate range: Node 24.14+ or 26': 'faixa candidata: Node 24.14+ ou 26',
  'binary found; version, discovery, and authentication unverified': 'binário encontrado; versão, descoberta e autenticação não verificadas',
  'binary not found on PATH': 'binário não encontrado no PATH',
  'requires a real client session': 'exige sessão real do cliente',
  'binary found; function not run': 'binário encontrado; função não executada',
  'optional for applicable skills': 'opcional para as skills pertinentes',
  'version and function unverified': 'versão e funcionamento não verificados',
  'path declared; components unverified': 'path declarado; componentes não verificados',
  'SDK environment variable not found': 'variável de SDK não encontrada',
  'daemon and credentials not queried': 'daemon e credenciais não consultados',
  'this host does not prove the Windows/macOS/Linux matrix': 'este host não comprova Windows/macOS/Linux como matriz',
  'unfinished journal: recovery required': 'journal inacabado: recuperação necessária',
  'installer lock present': 'lock do instalador presente',
  'manual destination': 'destino manual',
  'owned and intact': 'gerenciado e íntegro',
  'not installed': 'não instalado',
  'managed skill absent from local catalog': 'skill gerenciada ausente do catálogo local',
  'not managed': 'não gerenciado',
  'free destination': 'destino livre',
  'same managed content': 'mesmo conteúdo gerenciado',
  'new local catalog payload': 'novo conteúdo do catálogo local',
  'use update for changed managed content': 'use update para conteúdo gerenciado alterado',
  'managed': 'gerenciado',
  'managed, absent from local catalog': 'gerenciado, ausente do catálogo local',
  'manual': 'manual',
  'available': 'disponível',
  'managed directory contains extra directories': 'diretório gerenciado contém diretórios extras',
  'managed directory contains missing or extra files': 'diretório gerenciado contém arquivos ausentes ou extras',
  'managed destination missing': 'destino gerenciado ausente',
  'managed destination is not a directory': 'destino gerenciado não é um diretório',
  'unsupported adapters': 'adapters não suportados',
  'invalid payload root': 'raiz do payload inválida',
  'invalid installer state; doctor/recovery required': 'estado do instalador inválido; diagnóstico ou recuperação necessários',
  'state scope mismatch': 'escopo do estado divergente',
  'duplicate managed entry': 'entrada gerenciada duplicada',
  'remove requires exact --skill IDs': 'remove exige IDs exatos em --skill',
  'state changed during rollback; manual review required': 'estado alterado durante rollback; revisão manual necessária',
  'recovery lock missing; manual review required': 'lock da recuperação ausente; revisão manual necessária',
  'invalid lock; manual review required': 'lock inválido; revisão manual necessária',
  'lock/journal mismatch; manual review required': 'lock e journal divergentes; revisão manual necessária',
  'invalid lock PID': 'PID do lock inválido',
  'owner process still active': 'processo proprietário ainda ativo',
  'backup exists without journal; manual review required': 'backup sem journal; revisão manual necessária',
  'invalid journal; manual review required': 'journal inválido; revisão manual necessária',
  'invalid journal operation': 'operação do journal inválida',
  'invalid journal hashes': 'hashes do journal inválidos',
  'unknown journal status': 'status do journal desconhecido',
  'committed state changed; manual review required': 'estado já confirmado alterado; revisão manual necessária',
  'preview changed before apply': 'prévia alterada antes da aplicação',
  'orphaned pre-journal lock and staging cleared': 'lock órfão anterior ao journal e área temporária removidos',
  'committed cleanup completed': 'limpeza da transação confirmada concluída',
  'incomplete transaction rolled back': 'transação incompleta revertida',
  'non-interactive mutation requires --yes': 'mutação não interativa exige --yes',
  '--scope project|user is required': '--scope project|user é obrigatório',
  '--cwd applies only to project scope': '--cwd vale apenas para escopo de projeto',
  'invalid --agent': '--agent inválido',
  '--recover requires a mutating command and --yes': '--recover exige comando de mutação e --yes',
  'preview changed; run the menu again before confirming': 'a prévia mudou; execute o menu novamente antes de confirmar',
  'mutation requires --yes in non-interactive or JSON mode': 'mutação em modo não interativo ou JSON exige --yes',
  'cancelled': 'cancelado',
  'menu requires a terminal; use list, install, update, remove, or doctor with flags.': 'O menu exige um terminal; use list, install, update, remove ou doctor com flags.',
  'invalid --lang; expected en or pt-BR': '--lang inválido; use en ou pt-BR',
  'conflict or recovery required; inspect preview': 'conflito ou recuperação necessária; confira a prévia',
  'select --skill or --bundle': 'selecione --skill ou --bundle',
  '--agent is required': '--agent é obrigatório',
};

export function humanReason(value: string, language: Language): string {
  if (language === 'en') return value;
  if (ptReason[value]) return ptReason[value];
  const extraArguments = /^error: too many arguments for '([^']+)'\. Expected (\d+) arguments? but got (\d+): (.+)\.$/u.exec(value);
  if (extraArguments) {
    return `erro: argumentos demais para '${extraArguments[1]}' (esperados: ${extraArguments[2]}; recebidos: ${extraArguments[3]}): ${extraArguments[4]}.`;
  }
  for (const [pattern, translated] of [
    [/^error: unknown option (.+)$/u, 'erro: opção desconhecida '],
    [/^error: unknown command (.+)$/u, 'erro: comando desconhecido '],
    [/^error: option (.+) argument missing$/u, 'erro: falta o argumento da opção '],
    [/^error: missing required option (.+)$/u, 'erro: falta a opção obrigatória '],
    [/^error: too many arguments(?:\. Expected (.+))?$/u, 'erro: argumentos demais'],
  ] as [RegExp, string][]) {
    const match = pattern.exec(value);
    if (match) return translated + (match[1] ?? '');
  }
  const dependency = /^installed (.+) requires (.+)$/u.exec(value);
  if (dependency) return `instalado ${dependency[1]} exige ${dependency[2]}`;
  for (const [prefix, translated] of [
    ['managed file modified or missing: ', 'arquivo gerenciado alterado ou ausente: '],
    ['unknown skill: ', 'skill desconhecida: '],
    ['unknown profile: ', 'perfil desconhecido: '],
    ['managed backup changed: ', 'backup gerenciado alterado: '],
    ['destination changed after preview: ', 'destino alterado após a prévia: '],
    ['regular file required: ', 'arquivo regular necessário: '],
    ['path escapes root: ', 'caminho sai da raiz: '],
    ['symlink path: ', 'caminho com link simbólico: '],
    ['non-directory parent: ', 'pai não é diretório: '],
    ['unsupported destination entry: ', 'entrada de destino não suportada: '],
    ['oversize destination entry: ', 'entrada de destino grande demais: '],
    ['payload hash mismatch: ', 'hash do payload divergente: '],
    ['staged hash mismatch: ', 'hash preparado divergente: '],
    ['installed hash mismatch: ', 'hash instalado divergente: '],
    ['managed backup missing: ', 'backup gerenciado ausente: '],
    ['recovery requires manual review: ', 'recuperação exige revisão manual: '],
    ['rollback result requires manual review: ', 'resultado do rollback exige revisão manual: '],
    ['committed destination changed: ', 'destino confirmado alterado: '],
    ['reserved payload path: ', 'caminho reservado do payload: '],
    ['destination changed immediately before move: ', 'destino alterado imediatamente antes do movimento: '],
    ['managed destination changed during move: ', 'destino gerenciado alterado durante o movimento: '],
    ['destination changed before commit: ', 'destino alterado antes da confirmação: '],
    ['recovery required after failure: ', 'recuperação necessária após falha: '],
    ['unsafe path segment: ', 'segmento de caminho inseguro: '],
    ['non-portable path segment: ', 'segmento de caminho não portátil: '],
    ['unsafe relative path: ', 'caminho relativo inseguro: '],
    ['case/Unicode collision: ', 'colisão de caixa/Unicode: '],
    ['invalid skill ID: ', 'ID de skill inválido: '],
    ['unknown dependency ', 'dependência desconhecida '],
    ['missing SKILL.md: ', 'SKILL.md ausente: '],
    ['too many files: ', 'arquivos demais: '],
    ['duplicate path: ', 'caminho duplicado: '],
    ['missing notice: ', 'aviso ausente: '],
    ['dependency cycle at ', 'ciclo de dependência em '],
    ['bundle cycle at ', 'ciclo de bundle em '],
    ['unknown bundle member: ', 'membro de bundle desconhecido: '],
    ['unknown bundle: ', 'bundle desconhecido: '],
    ['installed ', 'instalado '],
  ] as [string, string][]) if (value.startsWith(prefix)) return translated + value.slice(prefix.length);
  return value;
}

const wizardEnglish: Record<string, string> = {
  'CATÁLOGO DE SKILLS': 'SKILL CATALOG',
  'DIAGNÓSTICO': 'DIAGNOSIS',
  'SELEÇÃO': 'SELECTION',
  'REVISÃO': 'REVIEW',
  'CLIENTES': 'CLIENTS',
  'DESTINO': 'DESTINATION',
  'AÇÃO': 'ACTION',
  'O menu exige um terminal; use um subcomando com --agent, --scope e --skill/--bundle.': 'The menu requires a terminal; use a subcommand with --agent, --scope, and --skill/--bundle.',
  'Escolha, confira a prévia e confirme antes de alterar arquivos.': 'Choose, review the preview, and confirm before changing files.',
  'INSTALADOR DE SKILLS': 'SKILL INSTALLER',
  'Número da opção': 'Option number',
  'Números separados por vírgula': 'Comma-separated numbers',
  'Escolha um número da lista.': 'Choose a number from the list.',
  'Selecione um ou mais números da lista.': 'Select one or more numbers from the list.',
  '(q para sair)': '(q to quit)',
  'O que você quer fazer?': 'What would you like to do?',
  'Instalar skills': 'Install skills',
  'Atualizar skills gerenciadas': 'Update managed skills',
  'Remover skills gerenciadas': 'Remove managed skills',
  'Listar skills': 'List skills',
  'Diagnosticar pré-requisitos': 'Diagnose prerequisites',
  'Onde aplicar?': 'Where should this apply?',
  'Neste projeto': 'In this project',
  'No diretório pessoal do usuário': 'In the user home directory',
  'Projeto atual': 'Current project',
  'Diretório pessoal': 'Home directory',
  'Para quais clientes?': 'For which clients?',
  'Requer:': 'Requires:',
  'Pode usar no fluxo:': 'May use in workflow:',
  'outras skills conforme o fluxo': 'other skills depending on workflow',
  'Skill gerenciada fora do catálogo atual.': 'Managed skill outside the current catalog.',
  'Como escolher?': 'How should skills be selected?',
  'Buscar skills individuais': 'Search individual skills',
  'Escolha os bundles': 'Choose bundles',
  'skill incluída': 'included skill',
  'skills incluídas': 'included skills',
  'Buscar por nome ou descrição (Enter mostra todas):': 'Search by name or description (Enter shows all):',
  'Nenhuma skill corresponde à busca.': 'No skill matches the search.',
  'Escolha as skills': 'Choose skills',
  'Nenhuma skill gerenciada neste escopo para os clientes escolhidos.': 'No managed skills for the selected clients in this scope.',
  'Skills para atualizar': 'Skills to update',
  'Skills para remover': 'Skills to remove',
  'Catálogo de skills': 'Skill catalog',
  'Diagnóstico': 'Diagnosis',
  'Há conflitos ou recuperação pendente. Nada foi alterado.': 'Conflicts or recovery are pending. No files changed.',
  'Aplicar exatamente esta prévia? [s/N]': 'Apply this exact preview? [y/N]',
  'Cancelado. Nenhum arquivo foi alterado.': 'Cancelled. No files changed.',
  'na prévia': 'in the preview',
  'Atenção:': 'Warning:',
  'Sem mudança': 'Unchanged',
  'Conflito': 'Conflict',
  'Adicionar': 'Add',
  'Atualizar': 'Update',
  'Remover': 'Remove',
  'Instalar': 'Install',
  'Listar': 'List',
  'Diagnosticar': 'Diagnose',
  ' · projeto · ': ' · project · ',
  ' · usuário · ': ' · user · ',
  'skills · projeto · ': 'skills · project · ',
  'skills · usuário · ': 'skills · user · ',
  'Destino': 'Destination',
  'Clientes': 'Clients',
  'Seleção': 'Selection',
  'Revisão': 'Review',
  'Ação': 'Action',
};

export function wizardText(value: string, language: Language): string {
  if (language === 'pt-BR') return value;
  let result = value;
  for (const [pt, en] of Object.entries(wizardEnglish).sort((a, b) => b[0].length - a[0].length)) result = result.replaceAll(pt, en);
  return result;
}
