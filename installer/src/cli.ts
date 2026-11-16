#!/usr/bin/env node
import { Command, CommanderError, Option } from 'commander';
import { realpath } from 'node:fs/promises';
import os from 'node:os';
import { createInterface } from 'node:readline/promises';
import { CliError, apply, prepare, recover } from './engine.js';
import { diagnose } from './doctor.js';
import { wizard } from './wizard.js';
import type { Options, Plan } from './engine.js';
import type { Agent, Scope } from './model.js';

const append = (value: string, previous: string[]): string[] => [...previous, value];
const program = new Command();
program.name('friday').description('FRIDAY local skill installer').version('0.1.0');
program.exitOverride();
program.configureOutput({ writeErr: () => undefined, writeOut: value => process.stdout.write(value) });
let emitted = false;
const wantsJson = process.argv.includes('--json');
function output(command: string, status: string, plan: unknown, diagnostics: unknown[], recovery: unknown = null): void {
  emitted = true;
  const envelope = { schemaVersion: 1, command, scope: (plan as { scope?: string } | null)?.scope ?? null,
    agents: (plan as { agents?: string[] } | null)?.agents ?? [], catalogVersion: (plan as { catalogVersion?: number } | null)?.catalogVersion ?? null,
    status, plan, changes: (plan as { changes?: unknown[] } | null)?.changes ?? [], diagnostics, recovery };
  if (wantsJson) process.stdout.write(`${JSON.stringify(envelope)}\n`);
  else {
    process.stdout.write(`${command}: ${status}\n`);
    if (plan && typeof plan === 'object' && 'changes' in plan) for (const change of (plan as { changes: { action: string; destination: string; reason: string }[] }).changes) {
      process.stdout.write(`  ${change.action} ${change.destination} — ${change.reason}\n`);
    }
    for (const diagnostic of diagnostics) {
      if (diagnostic && typeof diagnostic === 'object' && 'id' in diagnostic && 'status' in diagnostic && 'reason' in diagnostic) {
        const check = diagnostic as { id: string; status: string; reason: string };
        process.stdout.write(`  ${check.id}: ${check.status} — ${check.reason}\n`);
      } else process.stdout.write(`  ${String(diagnostic)}\n`);
    }
    if (recovery) process.stdout.write(`  ${String(recovery)}\n`);
  }
}
async function confirmPlan(): Promise<boolean> {
  if (!process.stdin.isTTY || !process.stdout.isTTY) throw new CliError('non-interactive mutation requires --yes', 2);
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  try { return (await prompt.question('Apply this exact plan? [y/N] ')).trim().toLowerCase() === 'y'; }
  finally { prompt.close(); }
}
async function run(command: Options['command'], raw: Record<string, unknown>, expectedPlan?: Plan, expectedState?: Buffer | null): Promise<void> {
  const scope = raw.scope;
  if (scope !== 'project' && scope !== 'user') throw new CliError('--scope project|user is required', 2);
  if (scope === 'user' && raw.cwd) throw new CliError('--cwd applies only to project scope', 2);
  const agents = (raw.agent as string[] | undefined) ?? [];
  if (agents.some(a => a !== 'codex' && a !== 'claude-code')) throw new CliError('invalid --agent', 2);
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
    throw new CliError('a prévia mudou; execute o menu novamente antes de confirmar', 3);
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
for (const name of ['list', 'install', 'update', 'remove', 'doctor'] as const) {
  const command = program.command(name);
  command.addOption(new Option('--agent <agent>').argParser(append).default([]));
  command.addOption(new Option('--scope <scope>'));
  command.addOption(new Option('--cwd <path>'));
  command.addOption(new Option('--skill <id>').argParser(append).default([]));
  command.addOption(new Option('--bundle <id>').argParser(append).default([]));
  if (name === 'doctor') command.addOption(new Option('--profile <id>').argParser(append).default([]));
  command.option('--dry-run').option('--json').option('--yes').option('--recover');
  command.action(async () => run(name, command.opts()));
}
try {
  if (process.argv.length <= 2) {
    if (!process.stdin.isTTY || !process.stdout.isTTY) throw new CliError('O menu exige um terminal; use list, install, update, remove ou doctor com flags.', 2);
    await wizard(run);
  } else await program.parseAsync(process.argv);
}
catch (error) {
  const command = process.argv[2] ?? 'menu';
  const exitCode = error instanceof CliError ? error.exitCode : error instanceof CommanderError ? 2 : 1;
  if (!emitted) output(command, exitCode === 130 ? 'cancelled' : 'error', null, [error instanceof Error ? error.message : String(error)]);
  process.exitCode = exitCode;
}
