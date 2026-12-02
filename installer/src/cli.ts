#!/usr/bin/env node
import { Command, CommanderError, Option } from 'commander';
import { realpath } from 'node:fs/promises';
import os from 'node:os';
import { createInterface } from 'node:readline/promises';
import { CliError, apply, prepare, recover } from './engine.js';
import { diagnose } from './doctor.js';
import { wizard } from './wizard.js';
import { humanReason, humanToken, resolveLanguage, tr } from './locale.js';
import type { Language } from './locale.js';
import type { Options, Plan } from './engine.js';
import { agents as supportedAgents } from './model.js';
import type { Agent, Scope } from './model.js';

const append = (value: string, previous: string[]): string[] => [...previous, value];
const commands = ['list', 'install', 'update', 'remove', 'doctor'] as const;
const currentCommand = (): string => commands.find(name => name === process.argv[2]) ?? 'menu';
const program = new Command();
program.name('friday').description('FRIDAY local skill installer').version('0.1.0');
program.addHelpText('after', '\nMenu: friday [--lang en|pt-BR]\n');
program.exitOverride();
const localizeHelp = (value: string): string => language === 'pt-BR' ? value
  .replace(/^Usage:/gmu, 'Uso:').replace(/^Options:/gmu, 'Opções:').replace(/^Commands:/gmu, 'Comandos:')
  .replace('FRIDAY local skill installer', 'Instalador local de skills FRIDAY')
  .replaceAll('display help for command', 'mostrar ajuda do comando')
  .replaceAll('display help for subcommand', 'mostrar ajuda do subcomando')
  .replaceAll('output the version number', 'mostrar a versão')
  .replaceAll('(default:', '(padrão:') : value;
program.configureOutput({ writeErr: () => undefined, writeOut: value => { if (!wantsJson) process.stdout.write(localizeHelp(value)); } });
let emitted = false;
const wantsJson = process.argv.includes('--json');
let language: Language = resolveLanguage(undefined);
function output(command: string, status: string, plan: unknown, diagnostics: unknown[], recovery: unknown = null): void {
  emitted = true;
  const planAgents = (plan as { agents?: string[] } | null)?.agents ?? [];
  const envelope = { schemaVersion: planAgents.includes('gemini-cli') ? 2 : 1, command, scope: (plan as { scope?: string } | null)?.scope ?? null,
    agents: planAgents, catalogVersion: (plan as { catalogVersion?: number } | null)?.catalogVersion ?? null,
    status, plan, changes: (plan as { changes?: unknown[] } | null)?.changes ?? [], diagnostics, recovery };
  if (wantsJson) process.stdout.write(`${JSON.stringify(envelope)}\n`);
  else {
    const statuses: Record<string, string> = { ok: 'ok', preview: 'prévia', applied: 'aplicado', conflict: 'conflito', recovered: 'recuperado', cancelled: 'cancelado', error: 'erro', incompatible: 'incompatível', recovery_required: 'recuperação necessária' };
    process.stdout.write(`${command}: ${language === 'pt-BR' ? statuses[status] ?? status : status}\n`);
    if (plan && typeof plan === 'object' && 'changes' in plan) for (const change of (plan as { changes: { action: string; destination: string; reason: string }[] }).changes) {
      process.stdout.write(`  ${humanToken(change.action, language)} ${change.destination} — ${humanReason(change.reason, language)}\n`);
    }
    for (const diagnostic of diagnostics) {
      if (diagnostic && typeof diagnostic === 'object' && 'id' in diagnostic && 'status' in diagnostic && 'reason' in diagnostic) {
        const check = diagnostic as { id: string; status: string; reason: string };
        process.stdout.write(`  ${check.id}: ${humanToken(check.status, language)} — ${humanReason(check.reason, language)}\n`);
      } else process.stdout.write(`  ${humanReason(String(diagnostic), language)}\n`);
    }
    if (recovery) process.stdout.write(`  ${humanReason(String(recovery), language)}\n`);
  }
}
async function confirmPlan(): Promise<boolean> {
  if (!process.stdin.isTTY || !process.stdout.isTTY) throw new CliError('non-interactive mutation requires --yes', 2);
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  try { return ['y', 's'].includes((await prompt.question(tr(language, 'Apply this exact plan? [y/N] ', 'Aplicar exatamente este plano? [s/N] '))).trim().toLowerCase()); }
  finally { prompt.close(); }
}
async function run(command: Options['command'], raw: Record<string, unknown>, expectedPlan?: Plan, expectedState?: Buffer | null): Promise<void> {
  try { language = resolveLanguage(raw.lang); } catch { throw new CliError('invalid --lang; expected en or pt-BR', 2); }
  const scope = raw.scope;
  if (scope !== 'project' && scope !== 'user') throw new CliError('--scope project|user is required', 2);
  if (scope === 'user' && raw.cwd) throw new CliError('--cwd applies only to project scope', 2);
  const agents = (raw.agent as string[] | undefined) ?? [];
  if (agents.some(a => !supportedAgents.includes(a as Agent))) throw new CliError('invalid --agent', 2);
  const options: Options = { command, scope: scope as Scope, cwd: String(raw.cwd ?? process.cwd()), agents: agents as Agent[],
    skills: (raw.skill as string[] | undefined) ?? [], bundles: (raw.bundle as string[] | undefined) ?? [],
    dryRun: Boolean(raw.dryRun), yes: Boolean(raw.yes), recover: Boolean(raw.recover) };
  if (options.recover) {
    if (!options.yes || command === 'list' || command === 'doctor' || options.dryRun) throw new CliError('--recover requires a mutating command and --yes', 2);
    const root = await realpath(scope === 'project' ? options.cwd : os.homedir());
    const result = await recover(root, options.scope);
    output(command, 'recovered', null, [], result);
    return;
  }
  const prepared = await prepare(options);
  const { plan } = prepared;
  if (expectedPlan && (JSON.stringify(plan) !== JSON.stringify(expectedPlan) ||
      !(expectedState === null && prepared.oldState === null) && !expectedState?.equals(prepared.oldState ?? Buffer.alloc(0)))) {
    throw new CliError('preview changed; run the menu again before confirming', 3);
  }
  if (command === 'doctor') {
    let checks;
    try { checks = await diagnose(prepared.catalog, options.agents, (raw.profile as string[] | undefined) ?? []); }
    catch (error) { throw new CliError(error instanceof Error ? error.message : String(error), 2); }
    const incompatible = checks.some(x => x.required && (x.status === 'missing' || x.status === 'incompatible'));
    output(command, plan.diagnostics.length ? 'recovery_required' : incompatible ? 'incompatible' : 'ok', plan, [...plan.diagnostics, ...checks]);
    if (plan.diagnostics.length) process.exitCode = 5;
    else if (incompatible) process.exitCode = 4;
    return;
  }
  if (command === 'list') {
    output(command, plan.diagnostics.length ? 'recovery_required' : 'ok', plan, plan.diagnostics);
    if (plan.diagnostics.length) process.exitCode = 5;
    return;
  }
  if (plan.changes.some(c => c.action === 'conflict') || plan.diagnostics.length) {
    output(command, plan.diagnostics.length ? 'recovery_required' : 'conflict', plan, plan.diagnostics);
    process.exitCode = plan.diagnostics.length ? 5 : 3;
    return;
  }
  if (options.dryRun) { output(command, 'preview', plan, []); return; }
  if (!options.yes) {
    if (wantsJson || !process.stdin.isTTY || !process.stdout.isTTY) throw new CliError('mutation requires --yes in non-interactive or JSON mode', 2);
    output(command, 'preview', plan, []);
    if (!await confirmPlan()) throw new CliError('cancelled', 130);
  }
  await apply(options, prepared);
  output(command, 'applied', plan, []);
}
for (const name of commands) {
  const command = program.command(name);
  command.addOption(new Option('--agent <agent>').argParser(append).default([]));
  command.addOption(new Option('--scope <scope>'));
  command.addOption(new Option('--cwd <path>'));
  command.addOption(new Option('--skill <id>').argParser(append).default([]));
  command.addOption(new Option('--bundle <id>').argParser(append).default([]));
  if (name === 'doctor') command.addOption(new Option('--profile <id>').argParser(append).default([]));
  command.option('--dry-run').option('--json').option('--yes').option('--recover');
  command.option('--lang <language>');
  command.action(async () => run(name, command.opts()));
}
try {
  const index = process.argv.lastIndexOf('--lang');
  if (index !== -1) {
    if (!process.argv[index + 1] || process.argv[index + 1]!.startsWith('-')) throw new CliError('invalid --lang; expected en or pt-BR', 2);
    try { language = resolveLanguage(process.argv[index + 1]); } catch { throw new CliError('invalid --lang; expected en or pt-BR', 2); }
  }
  if (process.argv.length <= 2 || (process.argv.length === 4 && process.argv[2] === '--lang')) {
    if (process.argv.length === 4) {
      try { language = resolveLanguage(process.argv[3]); } catch { throw new CliError('invalid --lang; expected en or pt-BR', 2); }
    }
    if (!process.stdin.isTTY || !process.stdout.isTTY) throw new CliError('menu requires a terminal; use list, install, update, remove, or doctor with flags.', 2);
    await wizard(run, language);
  } else await program.parseAsync(process.argv);
}
catch (error) {
  if (error instanceof CommanderError && error.code === 'commander.helpDisplayed') {
    if (wantsJson) output(currentCommand(), 'error', null, ['--help is not available with --json']);
    process.exitCode = wantsJson ? 2 : 0;
  } else {
  const command = currentCommand();
  const exitCode = error instanceof CliError ? error.exitCode : error instanceof CommanderError ? 2 : 1;
  if (!emitted) output(command, exitCode === 130 ? 'cancelled' : 'error', null, [error instanceof Error ? error.message : String(error)]);
  process.exitCode = exitCode;
  }
}
