import { randomUUID } from 'node:crypto';
import { constants } from 'node:fs';
import { copyFile, lstat, mkdir, readFile, readdir, realpath, rename, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { agents, expandSelection, fileHash, payloadDigest, safeRelative, safeSegment, sha256, skillName, stateSchema, validateCatalog } from './model.js';
import type { Action, Agent, Catalog, ManagedSkill, Scope, State } from './model.js';

export class CliError extends Error { constructor(message: string, public readonly exitCode: number) { super(message); } }
export type Change = { agent: Agent; skillId: string; action: Action; destination: string; reason: string; oldDigest?: string; newDigest?: string };
export type Plan = { command: string; scope: Scope; root: string; agents: Agent[]; catalogVersion: number; kitVersion: string; generation: number; changes: Change[]; diagnostics: string[]; catalogDigest: string };
export type Options = { command: 'list' | 'install' | 'update' | 'remove' | 'doctor'; scope: Scope; cwd: string; home?: string; agents: Agent[]; skills: string[]; bundles: string[]; dryRun: boolean; yes: boolean; recover: boolean; testFault?: (phase: string) => void };

const distRoot = path.dirname(fileURLToPath(import.meta.url));
const catalogPath = path.join(distRoot, 'catalog.json');
const payloadRoot = path.join(distRoot, 'payload');
const stateName = path.join('.friday', 'installer');
const maxFileBytes = 2 * 1024 * 1024;
const copyMarker = '.friday-installer-copy';

async function exists(file: string): Promise<boolean> { try { await lstat(file); return true; } catch (error) { if ((error as NodeJS.ErrnoException).code === 'ENOENT') return false; throw error; } }
async function ensureRegular(file: string): Promise<void> { const info = await lstat(file); if (!info.isFile() || info.isSymbolicLink()) throw new CliError(`regular file required: ${file}`, 3); }
async function checkPath(root: string, target: string, allowMissing = true): Promise<void> {
  const relative = path.relative(root, target);
  if (relative.startsWith('..') || path.isAbsolute(relative)) throw new CliError(`path escapes root: ${target}`, 3);
  let current = root;
  for (const part of relative.split(path.sep).filter(Boolean)) {
    current = path.join(current, part);
    try {
      const stat = await lstat(current);
      if (stat.isSymbolicLink()) throw new CliError(`symlink path: ${current}`, 3);
      if (current !== target && !stat.isDirectory()) throw new CliError(`non-directory parent: ${current}`, 3);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT' && allowMissing) return;
      throw error;
    }
  }
}
async function scanFiles(directory: string, prefix = ''): Promise<Map<string, string>> {
  const result = new Map<string, string>();
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    safeSegment(entry.name);
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    const target = path.join(directory, entry.name);
    const info = await lstat(target);
    if (info.isSymbolicLink() || (!info.isDirectory() && !info.isFile())) throw new CliError(`unsupported destination entry: ${target}`, 3);
    if (info.isDirectory()) for (const [name, hash] of await scanFiles(target, relative)) result.set(name, hash);
    else {
      if (info.size > maxFileBytes) throw new CliError(`oversize destination entry: ${target}`, 3);
      result.set(safeRelative(relative), await fileHash(target));
    }
  }
  return result;
}
async function scanDirectories(directory: string, prefix = ''): Promise<Set<string>> {
  const result = new Set<string>();
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    safeSegment(entry.name);
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    const target = path.join(directory, entry.name);
    const info = await lstat(target);
    if (info.isSymbolicLink() || (!info.isDirectory() && !info.isFile())) throw new CliError(`unsupported destination entry: ${target}`, 3);
    if (info.isDirectory()) {
      result.add(relative);
      for (const child of await scanDirectories(target, relative)) result.add(child);
    }
  }
  return result;
}
function expectedDirectories(files: { path: string }[]): Set<string> {
  const result = new Set<string>();
  for (const file of files) {
    const parts = file.path.split('/');
    for (let i = 1; i < parts.length; i++) result.add(parts.slice(0, i).join('/'));
  }
  return result;
}
async function hasUnexpectedDirectories(target: string, files: { path: string }[]): Promise<boolean> {
  const expected = expectedDirectories(files);
  return [...await scanDirectories(target)].some(name => !expected.has(name));
}
async function loadCatalog(): Promise<{ catalog: Catalog; digest: string }> {
  await ensureRegular(catalogPath);
  const bytes = await readFile(catalogPath);
  const catalog = validateCatalog(JSON.parse(bytes.toString('utf8')));
  if (catalog.agentAdapters.join() !== agents.join()) throw new CliError('unsupported adapters', 2);
  return { catalog, digest: sha256(bytes) };
}
async function verifyPayload(catalog: Catalog, agent: Agent, id: string): Promise<void> {
  const payloadInfo = await lstat(payloadRoot);
  if (!payloadInfo.isDirectory() || payloadInfo.isSymbolicLink()) throw new CliError('invalid payload root', 2);
  const skill = catalog.skills[id]!;
  for (const entry of skill.files[agent]) {
    const target = path.join(payloadRoot, agent, id, ...entry.path.split('/'));
    await checkPath(payloadRoot, target, false);
    await ensureRegular(target);
    const info = await lstat(target);
    if (info.size !== entry.size || await fileHash(target) !== entry.sha256) throw new CliError(`payload hash mismatch: ${agent}/${id}/${entry.path}`, 2);
  }
}
function destination(root: string, agent: Agent, id: string): string {
  safeSegment(id);
  const parent = agent === 'codex' ? '.agents' : agent === 'claude-code' ? '.claude' : '.gemini';
  return path.join(root, parent, 'skills', skillName(agent, id));
}
async function loadState(root: string, scope: Scope): Promise<{ state: State; bytes: Buffer | null }> {
  const file = path.join(root, stateName, 'state.json');
  await checkPath(root, file);
  if (!await exists(file)) return { state: { schemaVersion: 1, generation: 0, kitVersion: '', catalogDigest: '0'.repeat(64), scope, installationId: randomUUID(), managedSkills: [] }, bytes: null };
  await ensureRegular(file);
  const bytes = await readFile(file);
  let state: State;
  try { state = stateSchema.parse(JSON.parse(bytes.toString('utf8'))); } catch { throw new CliError('invalid installer state; doctor/recovery required', 5); }
  if (state.scope !== scope) throw new CliError('state scope mismatch', 5);
  const ids = new Set<string>();
  for (const item of state.managedSkills) {
    safeSegment(item.skillId);
    const key = `${item.agent}/${item.skillId}`;
    if (ids.has(key)) throw new CliError('duplicate managed entry', 5);
    ids.add(key);
    for (const fileItem of item.installedFiles) safeRelative(fileItem.path);
  }
  return { state, bytes };
}
async function managedStatus(target: string, item: ManagedSkill): Promise<string | null> {
  if (!await exists(target)) return 'managed destination missing';
  const info = await lstat(target);
  if (!info.isDirectory() || info.isSymbolicLink()) return 'managed destination is not a directory';
  const actual = await scanFiles(target);
  if (await hasUnexpectedDirectories(target, item.installedFiles)) return 'managed directory contains extra directories';
  if (actual.size !== item.installedFiles.length) return 'managed directory contains missing or extra files';
  for (const entry of item.installedFiles) if (actual.get(entry.path) !== entry.sha256) return `managed file modified or missing: ${entry.path}`;
  return null;
}
function selectedAgents(options: Options): Agent[] {
  if (!options.agents.length) throw new CliError('--agent is required', 2);
  return [...new Set(options.agents)];
}
export async function prepare(options: Options): Promise<{ plan: Plan; catalog: Catalog; state: State; oldState: Buffer | null }> {
  const root = await realpath(options.scope === 'project' ? options.cwd : options.home ?? os.homedir());
  const { catalog, digest } = await loadCatalog();
  const { state, bytes } = await loadState(root, options.scope);
  const chosenAgents = selectedAgents(options);
  const stateDir = path.join(root, stateName);
  const journal = path.join(stateDir, 'journal.json');
  const lock = path.join(stateDir, 'lock.json');
  const diagnostics: string[] = [];
  if (await exists(journal)) diagnostics.push('unfinished journal: recovery required');
  if (await exists(lock)) diagnostics.push('installer lock present');
  const changes: Change[] = [];
  if (options.command === 'doctor' || options.command === 'list') {
    const visibleIds = [...new Set([...Object.keys(catalog.skills), ...state.managedSkills.filter(x => chosenAgents.includes(x.agent)).map(x => x.skillId)])].sort();
    for (const agent of chosenAgents) for (const id of visibleIds) {
      const target = destination(root, agent, id);
      await checkPath(root, target);
      const owned = state.managedSkills.find(x => x.agent === agent && x.skillId === id);
      const issue = owned ? await managedStatus(target, owned) : null;
      const action: Action = issue ? 'conflict' : owned ? 'unchanged' : await exists(target) ? 'conflict' : 'unchanged';
      changes.push({ agent, skillId: id, action, destination: target, reason: issue ?? (owned ? id in catalog.skills ? 'managed' : 'managed, absent from local catalog' : action === 'conflict' ? 'manual' : 'available') });
    }
  } else {
    if (options.command === 'remove' && options.bundles.length) throw new CliError('remove requires exact --skill IDs', 2);
    let selected = options.command === 'remove' ? [...new Set(options.skills.map(id => { if (!(id in catalog.skills) && !state.managedSkills.some(x => x.skillId === id)) throw new CliError(`unknown skill: ${id}`, 2); return id; }))] : expandSelection(catalog, options.skills, options.bundles);
    if (options.command === 'update' && selected.length === 0) selected = [...new Set(state.managedSkills.filter(x => chosenAgents.includes(x.agent)).map(x => x.skillId))];
    if (selected.length === 0) throw new CliError('select --skill or --bundle', 2);
    for (const agent of chosenAgents) for (const id of selected) {
      const target = destination(root, agent, id);
      await checkPath(root, target);
      const owned = state.managedSkills.find(x => x.agent === agent && x.skillId === id);
      const present = await exists(target);
      let action: Action = 'unchanged'; let reason = '';
      const skill = catalog.skills[id];
      const newDigest = options.command === 'remove' || !skill ? undefined : payloadDigest(skill.files[agent]);
      const issue = owned ? await managedStatus(target, owned) : null;
      if (issue) { action = 'conflict'; reason = issue; }
      else if (present && !owned) { action = 'conflict'; reason = 'manual destination'; }
      else if (options.command === 'remove') {
        if (owned) { action = 'remove'; reason = 'owned and intact'; }
        else { action = 'unchanged'; reason = 'not installed'; }
      } else if (options.command === 'update' && !skill) { action = 'conflict'; reason = 'managed skill absent from local catalog'; }
      else if (options.command === 'update' && !owned) { action = 'unchanged'; reason = 'not managed'; }
      else if (!present) { action = 'create'; reason = 'free destination'; }
      else if (owned!.payloadDigest === newDigest) { action = 'unchanged'; reason = 'same managed content'; }
      else if (options.command === 'update') { action = 'replace'; reason = 'new local catalog payload'; }
      else { action = 'conflict'; reason = 'use update for changed managed content'; }
      if (options.command !== 'remove' && action !== 'conflict' && skill) await verifyPayload(catalog, agent, id);
      changes.push({ agent, skillId: id, action, destination: target, reason,
        ...(owned ? { oldDigest: owned.payloadDigest } : {}), ...(newDigest ? { newDigest } : {}) });
    }
    if (options.command === 'remove') {
      const removals = new Set(changes.filter(c => c.action === 'remove').map(c => `${c.agent}/${c.skillId}`));
      for (const item of state.managedSkills) if (chosenAgents.includes(item.agent) && !removals.has(`${item.agent}/${item.skillId}`)) {
        for (const dep of catalog.skills[item.skillId]?.requires ?? []) if (removals.has(`${item.agent}/${dep}`)) diagnostics.push(`installed ${item.skillId} requires ${dep}`);
      }
    }
  }
  return { plan: { command: options.command, scope: options.scope, root, agents: chosenAgents, catalogVersion: catalog.catalogVersion,
    kitVersion: catalog.kitVersion, generation: state.generation, changes, diagnostics, catalogDigest: digest }, catalog, state, oldState: bytes };
}

type TxOp = { action: 'create' | 'replace' | 'remove'; agent: Agent; skillId: string; expected: { path: string; sha256: string }[] };
type Journal = { schemaVersion: 1; token: string; root: string; scope: Scope; status: 'prepared' | 'committed'; oldState: string | null; newStateHash: string; ops: TxOp[] };
async function writeJson(file: string, value: unknown): Promise<void> { await writeFile(file, `${JSON.stringify(value, null, 2)}\n`, { flag: 'wx', mode: 0o600 }); }
async function replaceJson(file: string, value: unknown): Promise<void> { const tmp = `${file}.${randomUUID()}.tmp`; await writeJson(tmp, value); await rename(tmp, file); }
async function copyPayload(catalog: Catalog, agent: Agent, id: string, target: string): Promise<void> {
  await mkdir(target, { recursive: true });
  for (const entry of catalog.skills[id]!.files[agent]) {
    const dest = path.join(target, ...entry.path.split('/'));
    await mkdir(path.dirname(dest), { recursive: true });
    await copyFile(path.join(payloadRoot, agent, id, ...entry.path.split('/')), dest, constants.COPYFILE_EXCL);
    if (await fileHash(dest) !== entry.sha256) throw new CliError(`staged hash mismatch: ${id}/${entry.path}`, 1);
  }
}
async function sameExpected(target: string, files: { path: string; sha256: string }[]): Promise<boolean> {
  if (!await exists(target)) return false;
  const info = await lstat(target);
  if (!info.isDirectory() || info.isSymbolicLink()) return false;
  const actual = await scanFiles(target);
  if (await hasUnexpectedDirectories(target, files)) return false;
  return actual.size === files.length && files.every(f => actual.get(f.path) === f.sha256);
}
async function expectedSubset(target: string, files: { path: string; sha256: string }[], token?: string): Promise<boolean> {
  if (!await exists(target)) return false;
  const info = await lstat(target);
  if (!info.isDirectory() || info.isSymbolicLink()) return false;
  const actual = await scanFiles(target);
  if (await hasUnexpectedDirectories(target, files)) return false;
  if (token !== undefined) {
    if (actual.get(copyMarker) !== sha256(`${token}\n`)) return false;
    actual.delete(copyMarker);
  }
  const expected = new Map(files.map(f => [f.path, f.sha256]));
  return [...actual].every(([name, hash]) => expected.get(name) === hash);
}
async function stagedDestination(target: string, files: { path: string; sha256: string }[], token: string, knownCreated: boolean): Promise<boolean> {
  if (await expectedSubset(target, files, token)) return true;
  return knownCreated ? await expectedSubset(target, files) : await sameExpected(target, files);
}
async function copyStaged(stage: string, dest: string, files: { path: string; sha256: string }[], testFault?: (phase: string) => void): Promise<void> {
  for (const file of files) {
    const source = path.join(stage, ...file.path.split('/'));
    const target = path.join(dest, ...file.path.split('/'));
    await mkdir(path.dirname(target), { recursive: true });
    await copyFile(source, target, constants.COPYFILE_EXCL);
    if (await fileHash(target) !== file.sha256) throw new CliError(`installed hash mismatch: ${target}`, 3);
    testFault?.('copy-file');
  }
}
async function verifyBackups(journal: Journal, txn: string, required: boolean): Promise<void> {
  const previous = journal.oldState === null ? null : stateSchema.parse(JSON.parse(Buffer.from(journal.oldState, 'base64').toString('utf8')));
  for (const op of journal.ops.filter(op => op.action !== 'create')) {
    const backup = path.join(txn, 'backup', op.agent, op.skillId);
    if (!await exists(backup)) {
      if (required) throw new CliError(`managed backup missing: ${backup}`, 5);
      continue;
    }
    const owned = previous?.managedSkills.find(x => x.agent === op.agent && x.skillId === op.skillId);
    if (!owned || !await sameExpected(backup, owned.installedFiles)) throw new CliError(`managed backup changed: ${backup}`, 5);
  }
}
async function rollback(root: string, journal: Journal, txn: string, knownCreated = new Set<string>()): Promise<void> {
  const previous = journal.oldState === null ? null : stateSchema.parse(JSON.parse(Buffer.from(journal.oldState, 'base64').toString('utf8')));
  const stateFile = path.join(root, stateName, 'state.json');
  if (await exists(stateFile)) {
    await ensureRegular(stateFile);
    const currentHash = await fileHash(stateFile);
    const oldHash = journal.oldState === null ? null : sha256(Buffer.from(journal.oldState, 'base64'));
    if (currentHash !== oldHash && currentHash !== journal.newStateHash) throw new CliError('state changed during rollback; manual review required', 5);
  }
  for (const op of [...journal.ops].reverse()) {
    const key = `${op.agent}/${op.skillId}`;
    const dest = destination(root, op.agent, op.skillId);
    const backup = path.join(txn, 'backup', op.agent, op.skillId);
    const owned = previous?.managedSkills.find(x => x.agent === op.agent && x.skillId === op.skillId);
    await checkPath(root, dest);
    if (await exists(backup)) {
      if (!owned || !await sameExpected(backup, owned.installedFiles)) throw new CliError(`managed backup changed: ${backup}`, 5);
      if (await exists(dest) && (op.action !== 'replace' || !await stagedDestination(dest, op.expected, journal.token, knownCreated.has(key)))) {
        throw new CliError(`recovery requires manual review: ${dest}`, 5);
      }
    } else if (op.action === 'create' && await exists(dest)) {
      if (!await stagedDestination(dest, op.expected, journal.token, knownCreated.has(key))) throw new CliError(`recovery requires manual review: ${dest}`, 5);
    } else if (op.action !== 'create' && (!owned || !await sameExpected(dest, owned.installedFiles))) {
      throw new CliError(`recovery requires manual review: ${dest}`, 5);
    }
  }
  for (const op of [...journal.ops].reverse()) {
    const dest = destination(root, op.agent, op.skillId);
    const backup = path.join(txn, 'backup', op.agent, op.skillId);
    if (await exists(backup)) {
      if (await exists(dest)) await rm(dest, { recursive: true });
      await mkdir(path.dirname(dest), { recursive: true });
      await rename(backup, dest);
    } else if (op.action === 'create' && await exists(dest)) await rm(dest, { recursive: true });
  }
  for (const op of journal.ops) {
    const dest = destination(root, op.agent, op.skillId);
    const owned = previous?.managedSkills.find(x => x.agent === op.agent && x.skillId === op.skillId);
    if (op.action === 'create' ? await exists(dest) : !owned || !await sameExpected(dest, owned.installedFiles)) {
      throw new CliError(`rollback result requires manual review: ${dest}`, 5);
    }
  }
  if (journal.oldState === null) {
    if (await exists(stateFile)) await rm(stateFile);
  } else {
    const old = Buffer.from(journal.oldState, 'base64');
    const temp = `${stateFile}.${journal.token}.restore`;
    await writeFile(temp, old, { flag: 'wx', mode: 0o600 });
    await rename(temp, stateFile);
  }
}
async function cleanup(root: string, token: string): Promise<void> {
  const base = path.join(root, stateName);
  await rm(path.join(base, `txn-${token}`), { recursive: true, force: true });
  await rm(path.join(base, 'journal.json'), { force: true });
}
export async function recover(root: string, scope: Scope): Promise<string> {
  const base = path.join(root, stateName);
  const journalFile = path.join(base, 'journal.json');
  const lockFile = path.join(base, 'lock.json');
  const readDeadLock = async (expectedToken?: string): Promise<string> => {
    if (!await exists(lockFile)) throw new CliError('recovery lock missing; manual review required', 5);
    await ensureRegular(lockFile);
    let lock: { token: string; pid: number; host: string };
    try { lock = JSON.parse(await readFile(lockFile, 'utf8')) as { token: string; pid: number; host: string }; }
    catch { throw new CliError('invalid lock; manual review required', 5); }
    if (!/^[a-f0-9-]{36}$/u.test(lock.token) || (expectedToken && lock.token !== expectedToken) || lock.host !== os.hostname()) throw new CliError('lock/journal mismatch; manual review required', 5);
    if (!Number.isInteger(lock.pid) || lock.pid <= 0) throw new CliError('invalid lock PID', 5);
    try { process.kill(lock.pid, 0); throw new CliError('owner process still active', 5); }
    catch (error) { if ((error as NodeJS.ErrnoException).code !== 'ESRCH') throw error; }
    return lock.token;
  };
  if (!await exists(journalFile)) {
    const token = await readDeadLock();
    const txn = path.join(base, `txn-${token}`);
    const backup = path.join(txn, 'backup');
    if (await exists(backup) && (await readdir(backup)).length) throw new CliError('backup exists without journal; manual review required', 5);
    await rm(txn, { recursive: true, force: true });
    await rm(lockFile);
    return 'orphaned pre-journal lock and staging cleared';
  }
  await ensureRegular(journalFile);
  let journal: Journal;
  try { journal = JSON.parse(await readFile(journalFile, 'utf8')) as Journal; }
  catch { throw new CliError('invalid journal; manual review required', 5); }
  if (journal.schemaVersion !== 1 || journal.root !== root || journal.scope !== scope || !/^[a-f0-9-]{36}$/u.test(journal.token) || !/^[a-f0-9]{64}$/u.test(journal.newStateHash) || !Array.isArray(journal.ops)) throw new CliError('invalid journal; manual review required', 5);
  for (const op of journal.ops) {
    if (!agents.includes(op.agent) || !['create', 'replace', 'remove'].includes(op.action) || !/^friday-[a-z-]+$/u.test(op.skillId)) throw new CliError('invalid journal operation', 5);
    safeSegment(op.skillId);
    if (!Array.isArray(op.expected) || op.expected.some(f => !f || typeof f.path !== 'string' || typeof f.sha256 !== 'string' || !/^[a-f0-9]{64}$/u.test(f.sha256))) throw new CliError('invalid journal hashes', 5);
    for (const item of op.expected) safeRelative(item.path);
  }
  if (await exists(lockFile)) await readDeadLock(journal.token);
  const txn = path.join(base, `txn-${journal.token}`);
  if (journal.status === 'prepared') await rollback(root, journal, txn);
  else if (journal.status !== 'committed') throw new CliError('unknown journal status', 5);
  else {
    const stateFile = path.join(base, 'state.json');
    if (!await exists(stateFile) || await fileHash(stateFile) !== journal.newStateHash) throw new CliError('committed state changed; manual review required', 5);
    for (const op of journal.ops) {
      const dest = destination(root, op.agent, op.skillId);
      if (op.action === 'remove' ? await exists(dest) : !await sameExpected(dest, op.expected)) throw new CliError(`committed destination changed: ${dest}`, 5);
    }
    await verifyBackups(journal, txn, false);
  }
  await cleanup(root, journal.token);
  await rm(lockFile, { force: true });
  return journal.status === 'committed' ? 'committed cleanup completed' : 'incomplete transaction rolled back';
}

export async function apply(options: Options, initial: Awaited<ReturnType<typeof prepare>>): Promise<Plan> {
  const { plan, catalog, state, oldState } = initial;
  if (plan.changes.some(c => c.action === 'conflict') || plan.diagnostics.length) throw new CliError('conflict or recovery required; inspect preview', plan.diagnostics.length ? 5 : 3);
  const operations = plan.changes.filter(c => c.action !== 'unchanged');
  if (!operations.length) return plan;
  const root = plan.root;
  const base = path.join(root, stateName);
  await checkPath(root, base);
  await mkdir(base, { recursive: true });
  const token = randomUUID();
  const lockFile = path.join(base, 'lock.json');
  try { await writeJson(lockFile, { token, pid: process.pid, host: os.hostname() }); }
  catch (error) { if ((error as NodeJS.ErrnoException).code === 'EEXIST') throw new CliError('installer lock present', 5); throw error; }
  let journalCreated = false;
  let mutationStarted = false;
  const knownCreated = new Set<string>();
  const txn = path.join(base, `txn-${token}`);
  const journalFile = path.join(base, 'journal.json');
  try {
    const fresh = await prepare(options);
    if (JSON.stringify(fresh.plan.changes) !== JSON.stringify(plan.changes) || fresh.state.generation !== state.generation || fresh.plan.catalogDigest !== plan.catalogDigest || !oldState?.equals(fresh.oldState ?? Buffer.alloc(0)) && !(oldState === null && fresh.oldState === null)) {
      throw new CliError('preview changed before apply', 3);
    }
    await mkdir(path.join(txn, 'stage'), { recursive: true });
    await mkdir(path.join(txn, 'backup'), { recursive: true });
    const ops: TxOp[] = operations.map(c => ({ action: c.action as TxOp['action'], agent: c.agent, skillId: c.skillId,
      expected: c.action === 'remove' ? [] : catalog.skills[c.skillId]!.files[c.agent].map(f => ({ path: f.path, sha256: f.sha256 })) }));
    if (ops.some(op => op.expected.some(file => file.path.toLocaleLowerCase('en-US') === copyMarker))) throw new CliError(`reserved payload path: ${copyMarker}`, 2);
    for (const op of ops) if (op.action !== 'remove') await copyPayload(catalog, op.agent, op.skillId, path.join(txn, 'stage', op.agent, op.skillId));
    options.testFault?.('staged');
    const now = new Date().toISOString();
    const next: State = { ...state, schemaVersion: state.schemaVersion === 2 || ops.some(op => op.agent === 'gemini-cli') ? 2 : 1,
      generation: state.generation + 1, kitVersion: catalog.kitVersion, catalogDigest: plan.catalogDigest,
      managedSkills: state.managedSkills.filter(x => !ops.some(op => op.agent === x.agent && op.skillId === x.skillId)) };
    for (const op of ops) if (op.action !== 'remove') {
      const previous = state.managedSkills.find(x => x.agent === op.agent && x.skillId === op.skillId);
      next.managedSkills.push({ skillId: op.skillId, agent: op.agent, payloadDigest: payloadDigest(op.expected), installedFiles: op.expected,
        installedAt: previous?.installedAt ?? now, updatedAt: now });
    }
    const nextBytes = `${JSON.stringify(next, null, 2)}\n`;
    const journal: Journal = { schemaVersion: 1, token, root, scope: options.scope, status: 'prepared', oldState: oldState?.toString('base64') ?? null, newStateHash: sha256(nextBytes), ops };
    await writeJson(journalFile, journal); journalCreated = true;
    options.testFault?.('journal');
    for (const op of ops) {
      const dest = destination(root, op.agent, op.skillId);
      await checkPath(root, dest);
      const owned = state.managedSkills.find(x => x.agent === op.agent && x.skillId === op.skillId);
      if (op.action === 'create' ? await exists(dest) : !owned || await managedStatus(dest, owned) !== null) {
        throw new CliError(`destination changed after preview: ${dest}`, 3);
      }
      options.testFault?.('before-mutation');
      await checkPath(root, dest);
      if (op.action === 'create' ? await exists(dest) : !owned || await managedStatus(dest, owned) !== null) {
        throw new CliError(`destination changed immediately before move: ${dest}`, 3);
      }
      await mkdir(path.dirname(dest), { recursive: true });
      if (op.action !== 'create') {
        const backup = path.join(txn, 'backup', op.agent, op.skillId);
        await mkdir(path.dirname(backup), { recursive: true });
        options.testFault?.('move-boundary');
        await rename(dest, backup);
        mutationStarted = true;
        if (!await sameExpected(backup, owned!.installedFiles)) throw new CliError(`managed destination changed during move: ${dest}`, 3);
        options.testFault?.('backup');
        if (!await sameExpected(backup, owned!.installedFiles)) throw new CliError(`managed backup changed: ${backup}`, 3);
      }
      if (op.action !== 'remove') {
        if (op.action === 'create') options.testFault?.('move-boundary');
        await mkdir(dest);
        mutationStarted = true;
        knownCreated.add(`${op.agent}/${op.skillId}`);
        await writeFile(path.join(dest, copyMarker), `${token}\n`, { flag: 'wx', mode: 0o600 });
        await copyStaged(path.join(txn, 'stage', op.agent, op.skillId), dest, op.expected, options.testFault);
        await rm(path.join(dest, copyMarker));
        options.testFault?.('destination');
        if (!await sameExpected(dest, op.expected)) throw new CliError(`installed hash mismatch: ${dest}`, 1);
      }
    }
    options.testFault?.('before-state');
    await verifyBackups(journal, txn, true);
    for (const op of ops) {
      const dest = destination(root, op.agent, op.skillId);
      if (op.action === 'remove' ? await exists(dest) : !await sameExpected(dest, op.expected)) throw new CliError(`destination changed before commit: ${dest}`, 3);
    }
    await replaceJson(path.join(base, 'state.json'), next);
    options.testFault?.('after-state');
    journal.status = 'committed';
    await replaceJson(journalFile, journal);
    options.testFault?.('committed');
    await verifyBackups(journal, txn, true);
    await cleanup(root, token);
    return plan;
  } catch (error) {
    if (journalCreated) {
      try {
        const journal = JSON.parse(await readFile(journalFile, 'utf8')) as Journal;
        if (journal.status === 'prepared') {
          if (mutationStarted) await rollback(root, journal, txn, knownCreated);
          await cleanup(root, token);
        }
      } catch { throw new CliError(`recovery required after failure: ${String(error)}`, 5); }
    } else await rm(txn, { recursive: true, force: true });
    throw error;
  } finally {
    if (!await exists(journalFile)) await rm(lockFile, { force: true });
  }
}
