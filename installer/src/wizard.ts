import { createInterface } from 'node:readline/promises';
import os from 'node:os';
import path from 'node:path';
import { prepare } from './engine.js';
import { expandSelection } from './model.js';
import { humanReason, tr, wizardText } from './locale.js';
import { ptDescriptions } from './pt-descriptions.js';
import type { Language } from './locale.js';
import type { Options, Plan } from './engine.js';
import type { Agent, Scope } from './model.js';

type Action = Options['command'];
type Execute = (action: Action, raw: Record<string, unknown>, expectedPlan?: Plan, expectedState?: Buffer | null) => Promise<void>;
type Choice = { label: string; value: string; description?: string; details?: string[] };
class Cancelled extends Error {}

let activeLanguage: Language = 'en';
const translateVisible = (value: string): string => {
  const paths = [...new Set([process.cwd(), os.homedir()])].sort((a, b) => b.length - a.length);
  const placeholders = paths.map((item, index) => [`\u0000PATH${index}\u0000`, item] as const);
  let protectedValue = value;
  for (const [placeholder, item] of placeholders) protectedValue = protectedValue.replaceAll(item, placeholder);
  let translated = wizardText(protectedValue, activeLanguage);
  for (const [placeholder, item] of placeholders) translated = translated.replaceAll(placeholder, item);
  return translated;
};
const write = (value: string): void => { process.stdout.write(translateVisible(value)); };
const color = process.stdout.isTTY && !('NO_COLOR' in process.env);
const tone = (code: string, value: string): string => color ? `\u001b[${code}m${value}\u001b[0m` : value;
const heading = (number: string, title: string): void => {
  write(`\n${tone('36;1', `${number}  ${title.toUpperCase()}`)}\n${tone('2', '────────────────────────────────────────')}\n`);
};
const note = (label: string, value: string): void => { write(`${tone('32', '✓')} ${label.padEnd(10)} ${value}\n`); };
const agentName = (agent: Agent): string => agent === 'codex' ? 'Codex' : agent === 'claude-code' ? 'Claude Code' : 'Gemini CLI';
const actionName: Record<Action, string> = { install: 'Instalar', update: 'Atualizar', remove: 'Remover', list: 'Listar', doctor: 'Diagnosticar' };
const changeName = { create: 'Adicionar', replace: 'Atualizar', remove: 'Remover', unchanged: 'Sem mudança', conflict: 'Conflito' } as const;
const changeSymbol = { create: '+', replace: '↻', remove: '−', unchanged: '=', conflict: '!' } as const;
const changeColor = { create: '32', replace: '36', remove: '33', unchanged: '2', conflict: '31' } as const;
const exitHint = (): string => tone('31;1', '(q para sair)');
const writeWrapped = (value: string, muted = false): void => {
  value = translateVisible(value);
  const width = Math.max(20, Math.min(process.stdout.columns || 80, 100) - 5);
  let line = '';
  for (const word of value.split(/\s+/u)) {
    if (line && line.length + word.length + 1 > width) {
      write(`     ${muted ? tone('2', line) : line}\n`);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) write(`     ${muted ? tone('2', line) : line}\n`);
};
const showChoices = (choices: Choice[]): void => {
  choices.forEach((choice, index) => {
    write(`  ${index + 1}. ${tone('1', choice.label)}\n`);
    if (choice.description) writeWrapped(choice.description);
    for (const detail of choice.details ?? []) writeWrapped(detail, true);
  });
};

export async function wizard(execute: Execute, suggestedLanguage: Language): Promise<void> {
  if (!process.stdin.isTTY || !process.stdout.isTTY) throw new Error('O menu exige um terminal; use um subcomando com --agent, --scope e --skill/--bundle.');
  const prompt = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  const interrupted = new AbortController();
  prompt.on('SIGINT', () => interrupted.abort());
  const ask = async (message: string): Promise<string> => {
    let answer: string;
    try { answer = (await prompt.question(wizardText(message, activeLanguage), { signal: interrupted.signal })).trim(); }
    catch { throw new Cancelled(); }
    if (answer.toLowerCase() === 'q' || answer.toLowerCase() === 'sair') throw new Cancelled();
    return answer;
  };
  const selectOne = async (title: string, choices: Choice[]): Promise<string> => {
    write(`\n${tone('1', title)}\n`);
    showChoices(choices);
    for (;;) {
      const answer = await ask(`Número da opção ${exitHint()}: `);
      const index = Number(answer);
      if (/^[1-9][0-9]*$/u.test(answer) && index <= choices.length) return choices[index - 1]!.value;
      write('Escolha um número da lista.\n');
    }
  };
  const selectMany = async (title: string, choices: Choice[]): Promise<string[]> => {
    write(`\n${tone('1', title)}\n`);
    showChoices(choices);
    for (;;) {
      const answer = await ask(`Números separados por vírgula ${exitHint()}: `);
      const parts = answer.split(',').map(x => x.trim());
      if (parts.length && parts.every(x => /^[1-9][0-9]*$/u.test(x) && Number(x) <= choices.length)) {
        return [...new Set(parts.map(x => choices[Number(x) - 1]!.value))];
      }
      write('Selecione um ou mais números da lista.\n');
    }
  };
  try {
    process.stdout.write(`\nLanguage / Idioma\n  1. English\n  2. Português (Brasil)\n`);
    const selected = await ask(`Language / Idioma [${suggestedLanguage === 'en' ? '1' : '2'}]: `);
    if (selected && selected !== '1' && selected !== '2') throw new Error('Choose 1 or 2 / Escolha 1 ou 2');
    activeLanguage = selected === '1' ? 'en' : selected === '2' ? 'pt-BR' : suggestedLanguage;
    write(`${tone('36;1', 'FRIDAY')}  /  INSTALADOR DE SKILLS\n${tone('2', 'Escolha, confira a prévia e confirme antes de alterar arquivos.')}\n`);
    heading('01', 'Ação');
    const action = await selectOne('O que você quer fazer?', [
      { label: 'Instalar skills', value: 'install' }, { label: 'Atualizar skills gerenciadas', value: 'update' },
      { label: 'Remover skills gerenciadas', value: 'remove' }, { label: 'Listar skills', value: 'list' },
      { label: 'Diagnosticar pré-requisitos', value: 'doctor' },
    ]) as Action;
    note('Ação', actionName[action]);
    heading('02', 'Destino');
    const scope = await selectOne('Onde aplicar?', [
      { label: `Neste projeto (${path.resolve(process.cwd())})`, value: 'project' },
      { label: 'No diretório pessoal do usuário', value: 'user' },
    ]) as Scope;
    note('Destino', scope === 'project' ? 'Projeto atual' : 'Diretório pessoal');
    heading('03', 'Clientes');
    const agents = await selectMany('Para quais clientes?', [
      { label: 'Codex', value: 'codex' }, { label: 'Claude Code', value: 'claude-code' }, { label: 'Gemini CLI', value: 'gemini-cli' },
    ]) as Agent[];
    note('Clientes', agents.map(agentName).join(' + '));
    const cwd = process.cwd();
    const base: Options = { command: action, scope, cwd, agents, skills: [], bundles: [], dryRun: false, yes: false, recover: false };
    const inventory = await prepare({ ...base, command: 'list' });
    const skillChoice = (id: string): Choice => {
      const skill = inventory.catalog.skills[id];
      const conditional = skill?.requiresWhen.length ?? 0;
      const details = [
        skill?.requires.length ? `Requer: ${skill.requires.join(', ')}` : null,
        conditional ? conditional <= 3 ? `Pode usar no fluxo: ${skill!.requiresWhen.join(', ')}`
          : tr(activeLanguage, `May use ${conditional} other skills depending on workflow`, `Pode usar ${conditional} outras skills conforme o fluxo`) : null,
      ].filter((line): line is string => line !== null);
      return { value: id, label: id, description: activeLanguage === 'pt-BR' ? ptDescriptions[id] ?? 'Skill gerenciada fora do catálogo atual.' : skill?.description ?? 'Managed skill outside the current catalog.', details };
    };
    if (action === 'install') {
      heading('04', 'Seleção');
      const mode = await selectOne('Como escolher?', [
        { label: 'Bundles', value: 'bundles' }, { label: 'Buscar skills individuais', value: 'skills' },
      ]);
      if (mode === 'bundles') {
        base.bundles = await selectMany('Escolha os bundles', Object.keys(inventory.catalog.bundles).map(value => {
          const count = expandSelection(inventory.catalog, [], [value]).length;
          return { value, label: `${value} (${count} ${count === 1 ? 'skill incluída' : 'skills incluídas'})` };
        }));
        note('Bundles', base.bundles.join(', '));
      } else {
        const query = (await ask('Buscar por nome ou descrição (Enter mostra todas): ')).toLocaleLowerCase('pt-BR');
        const choices = Object.values(inventory.catalog.skills).filter(skill =>
          `${skill.id} ${activeLanguage === 'pt-BR' ? ptDescriptions[skill.id] ?? '' : skill.description}`.toLocaleLowerCase('pt-BR').includes(query)).map(skill => skillChoice(skill.id));
        if (!choices.length) { write('Nenhuma skill corresponde à busca.\n'); return; }
        base.skills = await selectMany('Escolha as skills', choices);
        note('Skills', base.skills.join(', '));
      }
    } else if (action === 'update' || action === 'remove') {
      heading('04', 'Seleção');
      const managed = [...new Set(inventory.state.managedSkills.filter(item => agents.includes(item.agent)).map(item => item.skillId))].sort();
      if (!managed.length) { write('Nenhuma skill gerenciada neste escopo para os clientes escolhidos.\n'); return; }
      base.skills = await selectMany(action === 'update' ? 'Skills para atualizar' : 'Skills para remover', managed.map(skillChoice));
      note('Skills', base.skills.join(', '));
    }
    if (action === 'list') {
      heading('04', 'Catálogo de skills');
      const visibleIds = [...new Set([
        ...Object.keys(inventory.catalog.skills),
        ...inventory.state.managedSkills.filter(item => agents.includes(item.agent)).map(item => item.skillId),
      ])].sort();
      write(`${visibleIds.length} skills · ${scope === 'project' ? 'projeto' : 'usuário'} · ${agents.map(agentName).join(' + ')}\n`);
      showChoices(visibleIds.map(skillChoice));
      for (const diagnostic of inventory.plan.diagnostics) write(`  ${tone('33', 'Atenção:')} ${humanReason(diagnostic, activeLanguage)}\n`);
      if (inventory.plan.diagnostics.length) process.exitCode = 5;
      return;
    }
    if (action === 'doctor') {
      heading('04', 'Diagnóstico');
      prompt.close();
      await execute(action, { scope, cwd: scope === 'project' ? cwd : undefined, agent: agents, lang: activeLanguage });
      return;
    }
    const prepared = await prepare(base);
    const { plan } = prepared;
    heading('05', 'Revisão');
    write(`${actionName[action]} · ${scope === 'project' ? 'projeto' : 'usuário'} · ${agents.map(agentName).join(' + ')}\n${tone('2', `Destino: ${plan.root}`)}\n`);
    write(`${tone('1', `${plan.changes.length} ${plan.changes.length === 1 ? 'item' : 'itens'} na prévia`)}\n`);
    for (const change of plan.changes) {
      const label = changeName[change.action];
      write(`  ${tone(changeColor[change.action], changeSymbol[change.action])} ${label.padEnd(11)} ${agentName(change.agent)} / ${change.skillId}\n`);
      write(`    ${tone('2', `${change.destination} · ${humanReason(change.reason, activeLanguage)}`)}\n`);
    }
    for (const diagnostic of plan.diagnostics) write(`  ${tone('33', 'Atenção:')} ${humanReason(diagnostic, activeLanguage)}\n`);
    if (plan.diagnostics.length || plan.changes.some(change => change.action === 'conflict')) {
      write('Há conflitos ou recuperação pendente. Nada foi alterado.\n');
      return;
    }
    if (!['s', 'y'].includes((await ask('Aplicar exatamente esta prévia? [s/N] ')).toLocaleLowerCase('pt-BR'))) {
      write('Cancelado. Nenhum arquivo foi alterado.\n');
      return;
    }
    prompt.close();
    await execute(action, { scope, cwd: scope === 'project' ? cwd : undefined, agent: agents, skill: base.skills, bundle: base.bundles, yes: true, lang: activeLanguage }, plan, prepared.oldState);
  } catch (error) {
    if (error instanceof Cancelled) { write('\nCancelado. Nenhum arquivo foi alterado.\n'); process.exitCode = 130; return; }
    throw error;
  } finally { prompt.close(); }
}
