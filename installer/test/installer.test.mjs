import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { cp, mkdtemp, mkdir, readFile, readdir, realpath, rm, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CliError, apply, prepare, recover } from '../dist/engine.js';
import { expandSelection, safeRelative, skillName, validateCatalog } from '../dist/model.js';
import { resolveLanguage } from '../dist/locale.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const cli = path.resolve(here, '../dist/cli.js');
const catalog = JSON.parse(await readFile(path.resolve(here, '../dist/catalog.json'), 'utf8'));
const hash = data => createHash('sha256').update(data).digest('hex');
const opts = (root, command, extra = {}) => ({ command, scope: 'project', cwd: root, agents: ['codex'], skills: ['friday-triage'], bundles: [], dryRun: false, yes: true, recover: false, ...extra });
const temp = async run => { const root = await mkdtemp(path.join(os.tmpdir(), 'friday017-test-')); try { await run(root); } finally { await rm(root, { recursive: true, force: true }); } };
const invoke = args => {
  const result = spawnSync(process.execPath, [cli, ...args, '--json'], { encoding: 'utf8' });
  assert.equal(result.stdout.trim().split('\n').length, 1, result.stdout);
  return { code: result.status, data: JSON.parse(result.stdout) };
};

test('language precedence, invalid flags, and JSON prose stay canonical', async () => temp(async root => {
  assert.equal(resolveLanguage('pt-BR', { FRIDAY_LANG: 'en', LC_ALL: 'en_US.UTF-8' }), 'pt-BR');
  assert.equal(resolveLanguage(undefined, { FRIDAY_LANG: 'pt-BR', LC_ALL: 'en_US.UTF-8' }), 'pt-BR');
  assert.equal(resolveLanguage(undefined, { LC_ALL: 'pt_BR.UTF-8' }), 'pt-BR');
  assert.equal(resolveLanguage(undefined, { LC_MESSAGES: 'pt_BR.UTF-8' }), 'pt-BR');
  assert.equal(resolveLanguage(undefined, { LANG: 'fr_FR.UTF-8' }), 'en');
  assert.equal(resolveLanguage(undefined, {}), 'en');
  const common = ['doctor', '--agent', 'codex', '--scope', 'project', '--cwd', root, '--json'];
  const en = spawnSync(process.execPath, [cli, ...common, '--lang', 'en'], { encoding: 'utf8' });
  const pt = spawnSync(process.execPath, [cli, ...common, '--lang', 'pt-BR'], { encoding: 'utf8' });
  assert.equal(en.status, pt.status);
  const a = JSON.parse(en.stdout); const b = JSON.parse(pt.stdout);
  assert.deepEqual(a, b);
  assert.equal(a.schemaVersion, 1);
  assert.ok(a.diagnostics.some(item => item.id === 'node' && item.reason === 'current runtime'));
  for (const command of ['list', 'install', 'update', 'remove']) {
    const args = [command, '--agent', 'codex', '--scope', 'project', '--cwd', root, '--json'];
    if (command === 'install' || command === 'remove') args.push('--skill', 'friday-triage');
    if (command !== 'list') args.push('--dry-run');
    const left = spawnSync(process.execPath, [cli, ...args, '--lang', 'en'], { encoding: 'utf8' });
    const right = spawnSync(process.execPath, [cli, ...args, '--lang', 'pt-BR'], { encoding: 'utf8' });
    assert.equal(left.status, right.status, command);
    assert.deepEqual(JSON.parse(left.stdout), JSON.parse(right.stdout), command);
  }
  const invalid = spawnSync(process.execPath, [cli, 'install', '--agent', 'codex', '--scope', 'project', '--cwd', root,
    '--skill', 'friday-triage', '--yes', '--json', '--lang', 'es'], { encoding: 'utf8' });
  assert.equal(invalid.status, 2);
  assert.equal(JSON.parse(invalid.stdout).status, 'error');
  const menuFlag = spawnSync(process.execPath, [cli, '--lang', 'pt-BR', '--json'], { encoding: 'utf8' });
  assert.equal(menuFlag.status, 2);
  assert.equal(JSON.parse(menuFlag.stdout).status, 'error');
  const menuNoTty = spawnSync(process.execPath, [cli, '--lang', 'pt-BR'], { encoding: 'utf8' });
  assert.equal(menuNoTty.status, 2);
  assert.match(menuNoTty.stdout, /exige um terminal/u);
  const helpPt = spawnSync(process.execPath, [cli, 'install', '--lang', 'pt-BR', '--help'], { encoding: 'utf8' });
  assert.equal(helpPt.status, 0);
  assert.match(helpPt.stdout, /^Uso:/u);
  assert.doesNotMatch(helpPt.stdout, /install: error/u);
  const helpJson = spawnSync(process.execPath, [cli, 'install', '--json', '--help'], { encoding: 'utf8' });
  assert.equal(helpJson.status, 2);
  assert.equal(JSON.parse(helpJson.stdout).status, 'error');
  for (const args of [
    ['install', '--lang', 'pt-BR', '--bogus'],
    ['install', '--lang', 'pt-BR', '--scope'],
  ]) {
    const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
    assert.equal(result.status, 2);
    assert.match(result.stdout, /install: erro\n  erro:/u);
  }
  const extraArgs = ['install', '--agent', 'codex', '--scope', 'project', '--cwd', root, '--lang', 'pt-BR', 'extra'];
  const extraHuman = spawnSync(process.execPath, [cli, ...extraArgs], { encoding: 'utf8' });
  assert.equal(extraHuman.status, 2);
  assert.match(extraHuman.stdout, /install: erro\n  erro: argumentos demais para 'install' \(esperados: 0; recebidos: 1\): extra\./u);
  assert.doesNotMatch(extraHuman.stdout, /error: too many arguments/u);
  const extraJsonPt = spawnSync(process.execPath, [cli, ...extraArgs, '--json'], { encoding: 'utf8' });
  const extraJsonEn = spawnSync(process.execPath, [cli, ...extraArgs.slice(0, -2), 'en', 'extra', '--json'], { encoding: 'utf8' });
  assert.equal(extraJsonPt.status, 2);
  assert.equal(extraJsonEn.status, 2);
  assert.deepEqual(JSON.parse(extraJsonPt.stdout), JSON.parse(extraJsonEn.stdout));
  for (const args of [
    ['--lang', 'pt-BR', '--json', '--help'],
    ['--json', '--help'],
    ['--lang', 'pt-BR', '--json', '--bogus'],
  ]) {
    const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
    assert.equal(result.status, 2);
    assert.equal(JSON.parse(result.stdout).command, 'menu');
  }
  assert.deepEqual(await readdir(root), []);
}));

test('adapter contracts remap core links and packaged Markdown resources resolve locally', async () => {
  const source = path.resolve(here, '..');
  for (const agent of ['codex', 'claude-code', 'gemini-cli']) {
    const adapter = path.resolve(source, '../skills/adapters', agent);
    for (const id of Object.keys(catalog.skills)) {
      const core = await readFile(path.resolve(source, '../skills/core/contracts', `${id}.md`), 'utf8');
      const contract = await readFile(path.join(adapter, id, 'references/contract.md'), 'utf8');
      assert.equal(contract, core.replaceAll('../templates/', '../assets/').replaceAll('../profiles/', 'profiles/'), `${agent}/${id}`);
      const provenance = await readFile(path.join(adapter, id, 'references/provenance.md'), 'utf8');
      assert.match(provenance, /\| \[references\/language\.md\]\(\.\.\/references\/language\.md\) \| Original FRIDAY-020 work \|/u, `${agent}/${id}`);
      if (agent === 'gemini-cli') {
        const entry = await readFile(path.join(adapter, id, 'SKILL.md'), 'utf8');
        assert.match(entry, new RegExp(`^name: ${skillName(agent, id)}$`, 'mu'));
        assert.match(entry, /`ask_user`/u);
      }
      const root = path.join(source, 'dist/payload', agent, id);
      const visit = async directory => {
        for (const entry of await readdir(directory, { withFileTypes: true })) {
          const file = path.join(directory, entry.name);
          if (entry.isDirectory()) await visit(file);
          else if (entry.name.endsWith('.md')) {
            const content = await readFile(file, 'utf8');
            for (const [, target] of content.matchAll(/\]\(([^)]+)\)/gu)) {
              if (/^(?:https?:|mailto:|#)/u.test(target)) continue;
              await readFile(path.resolve(path.dirname(file), target.split('#', 1)[0]));
            }
          }
        }
      };
      await visit(root);
    }
  }
});
async function clonePackage(root) {
  const source = path.resolve(here, '..');
  const packageRoot = path.join(root, 'package');
  await mkdir(path.join(packageRoot, 'node_modules'), { recursive: true });
  await cp(path.join(source, 'dist'), path.join(packageRoot, 'dist'), { recursive: true });
  for (const name of ['commander', 'yaml', 'zod']) await cp(path.join(source, 'node_modules', name), path.join(packageRoot, 'node_modules', name), { recursive: true, dereference: true });
  await writeFile(path.join(packageRoot, 'package.json'), '{"type":"module"}\n');
  return packageRoot;
}

test('catalog and portable paths are validated', () => {
  const valid = validateCatalog(catalog);
  assert.equal(Object.keys(valid.skills).length, 19);
  assert.equal(expandSelection(valid, ['friday-run-tasks'], [] ).join(','), 'friday-execute-task,friday-run-tasks');
  assert.equal(expandSelection(valid, [], ['full']).length, 19);
  for (const bad of ['../x', '/absolute', 'C:/drive', 'CON.txt', 'name.', 'COM¹', 'COM²', 'COM³', 'LPT¹', 'LPT²', 'LPT³', 'COM¹.txt', 'LPT².txt']) assert.throws(() => safeRelative(bad));
  const cycle = structuredClone(catalog);
  cycle.skills['friday-triage'].requires = ['friday-flow'];
  assert.throws(() => validateCatalog(cycle), /cycle/);
  const missingNotice = structuredClone(catalog);
  missingNotice.skills['friday-triage'].notices = ['missing.txt'];
  assert.throws(() => validateCatalog(missingNotice), /notice/);
});

test('JSON errors and previews do not write to target', async () => temp(async root => {
  const before = await readdir(root);
  const args = ['--agent', 'codex', '--scope', 'project', '--cwd', root, '--skill', 'friday-triage'];
  const preview = invoke(['install', ...args, '--dry-run']);
  assert.equal(preview.code, 0); assert.equal(preview.data.status, 'preview');
  assert.deepEqual(await readdir(root), before);
  const noSelection = invoke(['install', '--agent', 'codex', '--scope', 'project', '--cwd', root]);
  assert.equal(noSelection.code, 2); assert.equal(noSelection.data.status, 'error');
  assert.deepEqual(await readdir(root), before);
  const noAgent = invoke(['install', '--scope', 'project', '--cwd', root, '--skill', 'friday-triage']);
  assert.equal(noAgent.code, 2);
  const noConsent = invoke(['install', ...args]);
  assert.equal(noConsent.code, 2); assert.equal(noConsent.data.status, 'error');
  assert.deepEqual(await readdir(root), before);
}));

test('install, idempotence, list, update and exact remove preserve other agent', async () => temp(async root => {
  const common = ['--scope', 'project', '--cwd', root, '--skill', 'friday-triage', '--yes'];
  let result = invoke(['install', '--agent', 'codex', '--agent', 'claude-code', ...common]);
  assert.equal(result.code, 0); assert.equal(result.data.changes.length, 2);
  const statePath = path.join(root, '.friday/installer/state.json');
  const first = await readFile(statePath);
  result = invoke(['install', '--agent', 'codex', '--agent', 'claude-code', ...common]);
  assert.equal(result.code, 0); assert.ok(result.data.changes.every(x => x.action === 'unchanged'));
  assert.deepEqual(await readFile(statePath), first);
  result = invoke(['update', '--agent', 'codex', '--scope', 'project', '--cwd', root, '--yes']);
  assert.equal(result.code, 0); assert.equal(result.data.changes[0].action, 'unchanged');
  result = invoke(['list', '--agent', 'codex', '--scope', 'project', '--cwd', root]);
  assert.equal(result.code, 0); assert.equal(result.data.changes.filter(x => x.reason === 'managed').length, 1);
  result = invoke(['remove', '--agent', 'codex', ...common]);
  assert.equal(result.code, 0); assert.equal(result.data.changes[0].action, 'remove');
  assert.equal((await readFile(path.join(root, '.claude/skills/friday-triage/SKILL.md'), 'utf8')).includes('friday-triage'), true);
  const after = JSON.parse(await readFile(statePath, 'utf8'));
  assert.equal(after.managedSkills.length, 1);
}));

test('manual, modified and extra files are conflicts with bytes preserved', async () => temp(async root => {
  const target = path.join(root, '.agents/skills/friday-triage');
  await mkdir(target, { recursive: true });
  await writeFile(path.join(target, 'manual.txt'), 'keep me');
  const args = ['--agent', 'codex', '--scope', 'project', '--cwd', root, '--skill', 'friday-triage', '--yes'];
  let result = invoke(['install', ...args]);
  assert.equal(result.code, 3); assert.equal(await readFile(path.join(target, 'manual.txt'), 'utf8'), 'keep me');
  await rm(target, { recursive: true });
  result = invoke(['install', ...args]); assert.equal(result.code, 0);
  const skillFile = path.join(target, 'SKILL.md');
  await writeFile(skillFile, 'edited');
  result = invoke(['remove', ...args]); assert.equal(result.code, 3); assert.equal(await readFile(skillFile, 'utf8'), 'edited');
  const payload = await readFile(path.resolve(here, '../dist/payload/codex/friday-triage/SKILL.md'));
  await writeFile(skillFile, payload);
  await writeFile(path.join(target, 'extra.txt'), 'extra');
  result = invoke(['update', ...args]); assert.equal(result.code, 3); assert.equal(await readFile(path.join(target, 'extra.txt'), 'utf8'), 'extra');
}));

test('user scope uses injected temporary home and never the real home', async () => temp(async root => {
  const user = opts(root, 'install', { scope: 'user', home: root, agents: ['claude-code'] });
  const initial = await prepare(user);
  assert.equal(initial.plan.root, await realpath(root));
  await apply(user, initial);
  assert.ok((await readdir(path.join(root, '.claude/skills'))).includes('friday-triage'));
}));

test('symlink parent is rejected before write', async () => temp(async root => {
  const outside = await mkdtemp(path.join(os.tmpdir(), 'friday017-outside-'));
  try {
    await symlink(outside, path.join(root, '.agents'));
    const result = invoke(['install', '--agent', 'codex', '--scope', 'project', '--cwd', root, '--skill', 'friday-triage', '--yes']);
    assert.equal(result.code, 3); assert.deepEqual(await readdir(outside), []);
  } finally { await rm(outside, { recursive: true, force: true }); }
}));

test('fault after backup rolls back old bytes and state', async () => temp(async root => {
  const install = opts(root, 'install'); await apply(install, await prepare(install));
  const statePath = path.join(root, '.friday/installer/state.json');
  const stateBefore = await readFile(statePath);
  const skillPath = path.join(root, '.agents/skills/friday-triage/SKILL.md');
  const skillBefore = await readFile(skillPath);
  const remove = opts(root, 'remove', { testFault: phase => { if (phase === 'backup') throw new Error('injected'); } });
  const removePlan = await prepare(remove);
  await assert.rejects(() => apply(remove, removePlan), /injected/);
  assert.equal(hash(await readFile(statePath)), hash(stateBefore));
  assert.equal(hash(await readFile(skillPath)), hash(skillBefore));
  assert.equal((await readdir(path.join(root, '.friday/installer'))).includes('journal.json'), false);
}));

test('fault after state rolls back; crash leaves journal for explicit recovery', async () => temp(async root => {
  const install = opts(root, 'install', { testFault: phase => { if (phase === 'after-state') throw new Error('injected'); } });
  const installPlan = await prepare(install);
  await assert.rejects(() => apply(install, installPlan), /injected/);
  assert.equal((await readdir(root)).includes('.friday'), true);
  assert.equal((await readdir(path.join(root, '.friday/installer'))).includes('state.json'), false);
  const script = `import {prepare,apply} from ${JSON.stringify(path.resolve(here, '../dist/engine.js'))};
const o={command:'install',scope:'project',cwd:${JSON.stringify(root)},agents:['codex'],skills:['friday-triage'],bundles:[],dryRun:false,yes:true,recover:false,testFault:p=>{if(p==='destination')process.exit(77)}};
await apply(o,await prepare(o));`;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(child.status, 77);
  assert.equal((await readdir(path.join(root, '.friday/installer'))).includes('journal.json'), true);
  const message = await recover(await realpath(root), 'project');
  assert.match(message, /rolled back/);
  assert.equal((await readdir(path.join(root, '.friday/installer'))).includes('journal.json'), false);
  const final = invoke(['install', '--agent', 'codex', '--scope', 'project', '--cwd', root, '--skill', 'friday-triage', '--yes']);
  assert.equal(final.code, 0);
}));

test('package has no generated source maps or missing notices', async () => {
  for (const agent of ['codex', 'claude-code', 'gemini-cli']) for (const skill of Object.values(catalog.skills)) {
    assert.ok(skill.files[agent].some(x => x.path === 'SKILL.md'));
    for (const notice of skill.notices) assert.ok(skill.files[agent].some(x => x.path === notice));
    assert.ok(skill.files[agent].every(x => !x.path.endsWith('.map')));
  }
});

test('remove enforces exact IDs and installed dependencies', async () => temp(async root => {
  const base = ['--agent', 'codex', '--scope', 'project', '--cwd', root, '--yes'];
  const installed = invoke(['install', ...base, '--skill', 'friday-run-tasks']);
  assert.equal(installed.code, 0);
  assert.deepEqual(installed.data.changes.map(x => x.skillId).sort(), ['friday-execute-task', 'friday-run-tasks']);
  const blocked = invoke(['remove', ...base, '--skill', 'friday-execute-task']);
  assert.equal(blocked.code, 5);
  const exact = invoke(['remove', ...base, '--skill', 'friday-run-tasks']);
  assert.equal(exact.code, 0); assert.equal(exact.data.changes.length, 1);
  assert.ok((await readdir(path.join(root, '.agents/skills'))).includes('friday-execute-task'));
}));

test('compiled package runs without dev dependencies and updates changed local payload', async () => temp(async root => {
  const packageRoot = await clonePackage(root);
  const targetRoot = path.join(root, 'target'); await mkdir(targetRoot);
  const packageCli = path.join(packageRoot, 'dist/cli.js');
  const run = args => {
    const result = spawnSync(process.execPath, [packageCli, ...args, '--json'], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stdout + result.stderr);
    return JSON.parse(result.stdout);
  };
  const base = ['--agent', 'codex', '--scope', 'project', '--cwd', targetRoot, '--skill', 'friday-triage'];
  assert.equal(run(['install', ...base, '--yes']).status, 'applied');
  const payloadFile = path.join(packageRoot, 'dist/payload/codex/friday-triage/SKILL.md');
  const revised = Buffer.concat([await readFile(payloadFile), Buffer.from('\n<!-- local update test -->\n')]);
  await writeFile(payloadFile, revised);
  const catalogFile = path.join(packageRoot, 'dist/catalog.json');
  const localCatalog = JSON.parse(await readFile(catalogFile, 'utf8'));
  const entry = localCatalog.skills['friday-triage'].files.codex.find(x => x.path === 'SKILL.md');
  entry.sha256 = hash(revised); entry.size = revised.length;
  await writeFile(catalogFile, `${JSON.stringify(localCatalog, null, 2)}\n`);
  const update = run(['update', ...base, '--yes']);
  assert.equal(update.changes[0].action, 'replace');
  assert.equal(hash(await readFile(path.join(targetRoot, '.agents/skills/friday-triage/SKILL.md'))), hash(revised));
  assert.equal(run(['doctor', '--agent', 'codex', '--scope', 'project', '--cwd', targetRoot]).status, 'ok');
}));

test('update without IDs deduplicates a managed skill across both agents', async () => temp(async root => {
  const packageRoot = await clonePackage(root);
  const target = path.join(root, 'target'); await mkdir(target);
  const packageCli = path.join(packageRoot, 'dist/cli.js');
  const run = (command, extra = []) => {
    const result = spawnSync(process.execPath, [packageCli, command, '--agent', 'codex', '--agent', 'claude-code',
      '--scope', 'project', '--cwd', target, ...extra, '--yes', '--json'], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stdout + result.stderr);
    return JSON.parse(result.stdout);
  };
  assert.equal(run('install', ['--skill', 'friday-triage']).changes.length, 2);
  const catalogFile = path.join(packageRoot, 'dist/catalog.json');
  const localCatalog = JSON.parse(await readFile(catalogFile, 'utf8'));
  for (const agent of ['codex', 'claude-code']) {
    const payloadFile = path.join(packageRoot, 'dist/payload', agent, 'friday-triage/SKILL.md');
    const revised = Buffer.concat([await readFile(payloadFile), Buffer.from('\n<!-- dual-agent update -->\n')]);
    await writeFile(payloadFile, revised);
    const entry = localCatalog.skills['friday-triage'].files[agent].find(x => x.path === 'SKILL.md');
    entry.sha256 = hash(revised); entry.size = revised.length;
  }
  await writeFile(catalogFile, `${JSON.stringify(localCatalog, null, 2)}\n`);
  const updated = run('update');
  assert.equal(updated.changes.length, 2);
  assert.ok(updated.changes.every(x => x.action === 'replace'));
  assert.equal(run('update').changes.length, 2);
}));

test('doctor reports selected profile without running a client or writing state', async () => temp(async root => {
  const args = ['--agent', 'claude-code', '--scope', 'project', '--cwd', root];
  const checked = invoke(['doctor', ...args, '--profile', 'android-native']);
  assert.equal(checked.code, 0);
  assert.ok(checked.data.diagnostics.some(x => x.id === 'claude-code-discovery' && x.status === 'unverified'));
  assert.ok(checked.data.diagnostics.some(x => x.id === 'android-sdk'));
  assert.deepEqual(await readdir(root), []);
  const invalid = invoke(['doctor', ...args, '--profile', 'unknown']);
  assert.equal(invalid.code, 2);
  assert.deepEqual(await readdir(root), []);
}));

test('Gemini names, discovery destination, and state migration preserve prior clients', async () => temp(async root => {
  assert.equal(skillName('gemini-cli', 'friday-triage'), 'friday-gemini-triage');
  const args = (agent, command, extra = []) => [command, '--agent', agent, '--scope', 'project', '--cwd', root,
    '--skill', 'friday-triage', ...extra];
  const codex = invoke(args('codex', 'install', ['--yes']));
  assert.equal(codex.code, 0);
  assert.equal(codex.data.schemaVersion, 1);
  const codexFile = path.join(root, '.agents/skills/friday-triage/SKILL.md');
  const original = await readFile(codexFile);
  const stateFile = path.join(root, '.friday/installer/state.json');
  assert.equal(JSON.parse(await readFile(stateFile, 'utf8')).schemaVersion, 1);
  const preview = invoke(args('gemini-cli', 'install', ['--dry-run']));
  assert.equal(preview.code, 0);
  assert.equal(preview.data.schemaVersion, 2);
  assert.equal(JSON.parse(await readFile(stateFile, 'utf8')).schemaVersion, 1);
  const gemini = invoke(args('gemini-cli', 'install', ['--yes']));
  assert.equal(gemini.code, 0);
  assert.equal(gemini.data.schemaVersion, 2);
  const geminiFile = path.join(root, '.gemini/skills/friday-gemini-triage/SKILL.md');
  assert.match(await readFile(geminiFile, 'utf8'), /name: friday-gemini-triage/u);
  assert.deepEqual(await readFile(codexFile), original);
  const state = JSON.parse(await readFile(stateFile, 'utf8'));
  assert.equal(state.schemaVersion, 2);
  assert.deepEqual(state.managedSkills.map(item => item.agent).sort(), ['codex', 'gemini-cli']);
  const claude = invoke(args('claude-code', 'install', ['--yes']));
  assert.equal(claude.code, 0);
  assert.equal(JSON.parse(await readFile(stateFile, 'utf8')).schemaVersion, 2);
  const removed = invoke(args('gemini-cli', 'remove', ['--yes']));
  assert.equal(removed.code, 0);
  assert.deepEqual(await readFile(codexFile), original);
  assert.equal((await readdir(path.join(root, '.claude/skills'))).includes('friday-triage'), true);
  assert.equal((await readdir(path.join(root, '.gemini/skills'))).includes('friday-gemini-triage'), false);
}));

test('Gemini manual destination blocks install without changing prior state', async () => temp(async root => {
  const manual = path.join(root, '.gemini/skills/friday-gemini-triage');
  await mkdir(manual, { recursive: true });
  await writeFile(path.join(manual, 'SKILL.md'), 'manual\n');
  const result = invoke(['install', '--agent', 'gemini-cli', '--scope', 'project', '--cwd', root,
    '--skill', 'friday-triage', '--yes']);
  assert.equal(result.code, 3);
  assert.equal(result.data.changes[0].action, 'conflict');
  assert.equal(await readFile(path.join(manual, 'SKILL.md'), 'utf8'), 'manual\n');
  assert.equal((await readdir(root)).includes('.friday'), false);
}));

test('Gemini transaction failure restores v1 state and leaves Codex intact', async () => temp(async root => {
  const codex = opts(root, 'install');
  await apply(codex, await prepare(codex));
  const stateFile = path.join(root, '.friday/installer/state.json');
  const before = await readFile(stateFile);
  const codexFile = path.join(root, '.agents/skills/friday-triage/SKILL.md');
  const original = await readFile(codexFile);
  const gemini = opts(root, 'install', { agents: ['gemini-cli'], testFault: phase => {
    if (phase === 'destination') throw new Error('Gemini fault probe');
  } });
  const initial = await prepare(gemini);
  await assert.rejects(() => apply(gemini, initial), /Gemini fault probe/u);
  assert.deepEqual(await readFile(stateFile), before);
  assert.deepEqual(await readFile(codexFile), original);
  assert.equal((await readdir(path.join(root, '.gemini/skills'))).includes('friday-gemini-triage'), false);
  assert.equal((await readdir(path.join(root, '.friday/installer'))).includes('journal.json'), false);
}));

test('Gemini doctor keeps discovery unverified', async () => temp(async root => {
  const result = invoke(['doctor', '--agent', 'gemini-cli', '--scope', 'project', '--cwd', root]);
  assert.equal(result.code, 0);
  assert.ok(result.data.diagnostics.some(item => item.id === 'gemini-cli-discovery' && item.status === 'unverified'));
  assert.deepEqual(await readdir(root), []);
}));

test('Gemini update replaces only its owned payload', async () => temp(async root => {
  const packageRoot = await clonePackage(root);
  const target = path.join(root, 'target'); await mkdir(target);
  const packageCli = path.join(packageRoot, 'dist/cli.js');
  const run = (command, agent) => {
    const result = spawnSync(process.execPath, [packageCli, command, '--agent', agent,
      '--scope', 'project', '--cwd', target, '--skill', 'friday-triage', '--yes', '--json'], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stdout + result.stderr);
    return JSON.parse(result.stdout);
  };
  run('install', 'codex'); run('install', 'gemini-cli');
  const codexFile = path.join(target, '.agents/skills/friday-triage/SKILL.md');
  const codexBefore = await readFile(codexFile);
  const geminiFile = path.join(target, '.gemini/skills/friday-gemini-triage/SKILL.md');
  const payloadFile = path.join(packageRoot, 'dist/payload/gemini-cli/friday-triage/SKILL.md');
  const revised = Buffer.concat([await readFile(payloadFile), Buffer.from('\n<!-- Gemini update probe -->\n')]);
  await writeFile(payloadFile, revised);
  const catalogFile = path.join(packageRoot, 'dist/catalog.json');
  const localCatalog = JSON.parse(await readFile(catalogFile, 'utf8'));
  const entry = localCatalog.skills['friday-triage'].files['gemini-cli'].find(item => item.path === 'SKILL.md');
  entry.sha256 = hash(revised); entry.size = revised.length;
  await writeFile(catalogFile, `${JSON.stringify(localCatalog, null, 2)}\n`);
  const updated = run('update', 'gemini-cli');
  assert.equal(updated.changes[0].action, 'replace');
  assert.deepEqual(await readFile(geminiFile), revised);
  assert.deepEqual(await readFile(codexFile), codexBefore);
}));

test('invalid state and existing lock block writes while preserving bytes', async () => temp(async root => {
  const stateDir = path.join(root, '.friday/installer'); await mkdir(stateDir, { recursive: true });
  const stateFile = path.join(stateDir, 'state.json'); await writeFile(stateFile, '{invalid');
  const args = ['--agent', 'codex', '--scope', 'project', '--cwd', root, '--skill', 'friday-triage', '--yes'];
  let result = invoke(['install', ...args]); assert.equal(result.code, 5);
  assert.equal(await readFile(stateFile, 'utf8'), '{invalid');
  await rm(stateFile);
  const lockFile = path.join(stateDir, 'lock.json'); await writeFile(lockFile, '{"manual":true}');
  result = invoke(['install', ...args]); assert.equal(result.code, 5);
  assert.equal(await readFile(lockFile, 'utf8'), '{"manual":true}');
  assert.equal((await readdir(root)).includes('.agents'), false);
}));

test('committed cleanup interruption keeps installation and recovers safely', async () => temp(async root => {
  const script = `import {prepare,apply} from ${JSON.stringify(path.resolve(here, '../dist/engine.js'))};
const o={command:'install',scope:'project',cwd:${JSON.stringify(root)},agents:['codex'],skills:['friday-triage'],bundles:[],dryRun:false,yes:true,recover:false,testFault:p=>{if(p==='committed')process.exit(77)}};
await apply(o,await prepare(o));`;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(child.status, 77);
  const canonical = await realpath(root);
  assert.ok((await readdir(path.join(root, '.friday/installer'))).includes('journal.json'));
  assert.match(await recover(canonical, 'project'), /committed cleanup/);
  assert.ok((await readdir(path.join(root, '.agents/skills'))).includes('friday-triage'));
}));

test('orphaned pre-journal lock requires explicit recovery', async () => temp(async root => {
  const script = `import {prepare,apply} from ${JSON.stringify(path.resolve(here, '../dist/engine.js'))};
const o={command:'install',scope:'project',cwd:${JSON.stringify(root)},agents:['codex'],skills:['friday-triage'],bundles:[],dryRun:false,yes:true,recover:false,testFault:p=>{if(p==='staged')process.exit(77)}};
await apply(o,await prepare(o));`;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(child.status, 77);
  const base = path.join(root, '.friday/installer');
  assert.ok((await readdir(base)).includes('lock.json'));
  assert.equal((await readdir(base)).includes('journal.json'), false);
  assert.equal(invoke(['install', '--agent', 'codex', '--scope', 'project', '--cwd', root, '--skill', 'friday-triage', '--yes']).code, 5);
  assert.match(await recover(await realpath(root), 'project'), /pre-journal/);
  assert.equal((await readdir(base)).includes('lock.json'), false);
  assert.equal(invoke(['install', '--agent', 'codex', '--scope', 'project', '--cwd', root, '--skill', 'friday-triage', '--yes']).code, 0);
}));

test('remove rejects a managed edit made after preview revalidation', async () => temp(async root => {
  const install = opts(root, 'install'); await apply(install, await prepare(install));
  const target = path.join(root, '.agents/skills/friday-triage/SKILL.md');
  const edited = 'manual edit after revalidation\n';
  const remove = opts(root, 'remove', { testFault: phase => { if (phase === 'journal') writeFileSync(target, edited); } });
  const plan = await prepare(remove);
  await assert.rejects(() => apply(remove, plan), /destination changed/);
  assert.equal(await readFile(target, 'utf8'), edited);
  assert.equal((await readdir(path.join(root, '.friday/installer'))).includes('journal.json'), false);
}));

test('install does not replace a newly created empty manual destination', async () => temp(async root => {
  const dest = path.join(root, '.agents/skills/friday-triage');
  const install = opts(root, 'install', { testFault: phase => { if (phase === 'journal') mkdirSync(dest, { recursive: true }); } });
  const plan = await prepare(install);
  await assert.rejects(() => apply(install, plan), /destination changed/);
  assert.deepEqual(await readdir(dest), []);
  assert.equal((await readdir(path.join(root, '.friday/installer'))).includes('state.json'), false);
}));

test('recovery refuses altered backup and preserves journal and edited bytes', async () => temp(async root => {
  const install = opts(root, 'install'); await apply(install, await prepare(install));
  const script = `import {prepare,apply} from ${JSON.stringify(path.resolve(here, '../dist/engine.js'))};
const o={command:'remove',scope:'project',cwd:${JSON.stringify(root)},agents:['codex'],skills:['friday-triage'],bundles:[],dryRun:false,yes:true,recover:false,testFault:p=>{if(p==='backup')process.exit(77)}};
await apply(o,await prepare(o));`;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(child.status, 77);
  const base = path.join(root, '.friday/installer');
  const txn = (await readdir(base)).find(x => x.startsWith('txn-'));
  assert.ok(txn);
  const backup = path.join(base, txn, 'backup/codex/friday-triage/SKILL.md');
  const edited = 'edited backup\n'; await writeFile(backup, edited);
  const canonical = await realpath(root);
  await assert.rejects(() => recover(canonical, 'project'), /backup changed/);
  assert.equal(await readFile(backup, 'utf8'), edited);
  assert.ok((await readdir(base)).includes('journal.json'));
  assert.ok((await readdir(base)).includes('lock.json'));
}));

test('last-moment edit is retained in backup and cannot be reported as successful remove', async () => temp(async root => {
  const install = opts(root, 'install'); await apply(install, await prepare(install));
  const target = path.join(root, '.agents/skills/friday-triage/SKILL.md');
  const edited = 'last moment edit\n';
  const remove = opts(root, 'remove', { testFault: phase => { if (phase === 'move-boundary') writeFileSync(target, edited); } });
  const plan = await prepare(remove);
  await assert.rejects(() => apply(remove, plan), /recovery required/);
  const base = path.join(root, '.friday/installer');
  const txn = (await readdir(base)).find(x => x.startsWith('txn-'));
  assert.ok(txn);
  assert.equal(await readFile(path.join(base, txn, 'backup/codex/friday-triage/SKILL.md'), 'utf8'), edited);
  assert.ok((await readdir(base)).includes('journal.json'));
}));

test('atomic directory creation preserves a manual folder made at the move boundary', async () => temp(async root => {
  const dest = path.join(root, '.agents/skills/friday-triage');
  const install = opts(root, 'install', { testFault: phase => { if (phase === 'move-boundary') mkdirSync(dest, { recursive: true }); } });
  const plan = await prepare(install);
  await assert.rejects(() => apply(install, plan), /EEXIST/);
  assert.deepEqual(await readdir(dest), []);
  assert.equal((await readdir(path.join(root, '.friday/installer'))).includes('journal.json'), false);
}));

test('crash during a new skill copy rolls back only marked partial content', async () => temp(async root => {
  const script = `import {prepare,apply} from ${JSON.stringify(path.resolve(here, '../dist/engine.js'))};
const o={command:'install',scope:'project',cwd:${JSON.stringify(root)},agents:['codex'],skills:['friday-triage'],bundles:[],dryRun:false,yes:true,recover:false,testFault:p=>{if(p==='copy-file')process.exit(77)}};
await apply(o,await prepare(o));`;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(child.status, 77, child.stderr);
  const dest = path.join(root, '.agents/skills/friday-triage');
  assert.ok((await readdir(dest)).includes('.friday-installer-copy'));
  assert.match(await recover(await realpath(root), 'project'), /rolled back/);
  assert.equal((await readdir(path.join(root, '.agents/skills'))).includes('friday-triage'), false);
  assert.equal((await readdir(path.join(root, '.friday/installer'))).includes('journal.json'), false);
}));

test('external file in a marked partial copy blocks recovery without deleting it', async () => temp(async root => {
  const script = `import {prepare,apply} from ${JSON.stringify(path.resolve(here, '../dist/engine.js'))};
const o={command:'install',scope:'project',cwd:${JSON.stringify(root)},agents:['codex'],skills:['friday-triage'],bundles:[],dryRun:false,yes:true,recover:false,testFault:p=>{if(p==='copy-file')process.exit(77)}};
await apply(o,await prepare(o));`;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(child.status, 77, child.stderr);
  const dest = path.join(root, '.agents/skills/friday-triage');
  await writeFile(path.join(dest, 'manual.txt'), 'external\n');
  const canonical = await realpath(root);
  await assert.rejects(() => recover(canonical, 'project'), /manual review/);
  assert.equal(await readFile(path.join(dest, 'manual.txt'), 'utf8'), 'external\n');
  const entries = await readdir(path.join(root, '.friday/installer'));
  assert.ok(entries.includes('journal.json') && entries.includes('lock.json'));
}));

test('external empty directory in a marked partial copy blocks recovery', async () => temp(async root => {
  const script = `import {prepare,apply} from ${JSON.stringify(path.resolve(here, '../dist/engine.js'))};
const o={command:'install',scope:'project',cwd:${JSON.stringify(root)},agents:['codex'],skills:['friday-triage'],bundles:[],dryRun:false,yes:true,recover:false,testFault:p=>{if(p==='copy-file')process.exit(77)}};
await apply(o,await prepare(o));`;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(child.status, 77, child.stderr);
  const dest = path.join(root, '.agents/skills/friday-triage');
  await mkdir(path.join(dest, 'external-empty'));
  const canonical = await realpath(root);
  await assert.rejects(() => recover(canonical, 'project'), /manual review/);
  assert.deepEqual(await readdir(path.join(dest, 'external-empty')), []);
  const entries = await readdir(path.join(root, '.friday/installer'));
  assert.ok(entries.includes('journal.json') && entries.includes('lock.json'));
}));

test('crash during replacement copy restores the verified old skill', async () => temp(async root => {
  const packageRoot = await clonePackage(root);
  const enginePath = path.join(packageRoot, 'dist/engine.js');
  const engine = await import(pathToFileURL(enginePath).href);
  const target = path.join(root, 'target'); await mkdir(target);
  const install = opts(target, 'install'); await engine.apply(install, await engine.prepare(install));
  const stateFile = path.join(target, '.friday/installer/state.json');
  const originalState = await readFile(stateFile);
  const installed = path.join(target, '.agents/skills/friday-triage/SKILL.md');
  const originalSkill = await readFile(installed);
  const payloadFile = path.join(packageRoot, 'dist/payload/codex/friday-triage/SKILL.md');
  const revised = Buffer.concat([await readFile(payloadFile), Buffer.from('\n<!-- review replacement -->\n')]);
  await writeFile(payloadFile, revised);
  const catalogFile = path.join(packageRoot, 'dist/catalog.json');
  const localCatalog = JSON.parse(await readFile(catalogFile, 'utf8'));
  const entry = localCatalog.skills['friday-triage'].files.codex.find(x => x.path === 'SKILL.md');
  entry.sha256 = hash(revised); entry.size = revised.length;
  await writeFile(catalogFile, `${JSON.stringify(localCatalog, null, 2)}\n`);
  const script = `import {prepare,apply} from ${JSON.stringify(pathToFileURL(enginePath).href)};
const o={command:'update',scope:'project',cwd:${JSON.stringify(target)},agents:['codex'],skills:['friday-triage'],bundles:[],dryRun:false,yes:true,recover:false,testFault:p=>{if(p==='copy-file')process.exit(77)}};
await apply(o,await prepare(o));`;
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
  assert.equal(child.status, 77, child.stderr);
  assert.match(await engine.recover(await realpath(target), 'project'), /rolled back/);
  assert.deepEqual(await readFile(installed), originalSkill);
  assert.deepEqual(await readFile(stateFile), originalState);
}));
