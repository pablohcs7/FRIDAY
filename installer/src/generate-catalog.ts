import { copyFile, lstat, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseDocument } from 'yaml';
import { agents, fileHash, safeRelative, safeSegment, skillName, uniquePortable, validateCatalog } from './model.js';

const installerRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const repoRoot = path.resolve(installerRoot, '..');
const out = path.join(installerRoot, 'dist');
await rm(path.join(out, 'payload'), { recursive: true, force: true });
const input = parseDocument(await readFile(path.join(installerRoot, 'catalog.yaml'), 'utf8'), { uniqueKeys: true });
if (input.errors.length) throw new Error(input.errors.map(e => e.message).join('; '));
const authored = input.toJS() as { catalogVersion: number; kitVersion: string; sourceRevision: string; skills: Record<string, { requires: string[]; requiresWhen: string[] }>; bundles: Record<string, string[]> };

const contentCatalog = await readFile(path.join(repoRoot, 'skills/core/catalog.md'), 'utf8');
const section = contentCatalog.split('## Contracts and dependencies')[1]?.split('## Bundles')[0];
if (!section) throw new Error('content catalog table missing');
const contentIds = [...section.matchAll(/^\| `([^`]+)` \|/gmu)].map(m => m[1]!);
const ids = Object.keys(authored.skills);
if (ids.length !== 19 || contentIds.length !== 19 || ids.sort().join() !== contentIds.sort().join()) throw new Error('catalog IDs differ from content catalog');
for (const row of section.split('\n').filter(line => /^\| `friday-[^`]+` \|/u.test(line))) {
  const cells = row.split('|').map(cell => cell.trim());
  const id = /^`([^`]+)`/u.exec(cells[1] ?? '')?.[1];
  if (!id || !authored.skills[id]) throw new Error(`unknown content row: ${row}`);
  const required = [...(cells[3] ?? '').matchAll(/`(friday-[^`]+)`/gu)].map(m => m[1]!);
  const conditional = [...(cells[4] ?? '').matchAll(/`(friday-[^`]+)`/gu)].map(m => m[1]!);
  if (required.sort().join() !== authored.skills[id]!.requires.slice().sort().join() || conditional.sort().join() !== authored.skills[id]!.requiresWhen.slice().sort().join()) {
    throw new Error(`dependency mismatch with content catalog: ${id}`);
  }
}
const bundleSection = contentCatalog.split('## Bundles')[1]?.split('## Authorship, parity, and limits')[0];
if (!bundleSection) throw new Error('bundle table missing');
for (const row of bundleSection.split('\n').filter(line => /^\| `(workflow|product|maintenance|design)` \|/u.test(line))) {
  const cells = row.split('|').map(cell => cell.trim());
  const name = /^`([^`]+)`/u.exec(cells[1] ?? '')?.[1];
  const members = [...(cells[2] ?? '').matchAll(/`(friday-[^`]+)`/gu)].map(m => m[1]!);
  if (!name || members.sort().join() !== authored.bundles[name]?.slice().sort().join()) throw new Error(`bundle mismatch with content catalog: ${name}`);
}

async function scan(directory: string, relative = ''): Promise<{ path: string; sha256: string; size: number }[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  uniquePortable(entries.map(e => e.name));
  const files: { path: string; sha256: string; size: number }[] = [];
  for (const entry of entries) {
    safeSegment(entry.name);
    const next = relative ? `${relative}/${entry.name}` : entry.name;
    const source = path.join(directory, entry.name);
    const info = await lstat(source);
    if (info.isSymbolicLink() || (info.isFile() && info.nlink > 1) || (!info.isDirectory() && !info.isFile())) throw new Error(`unsupported entry: ${source}`);
    if (info.isDirectory()) files.push(...await scan(source, next));
    else {
      if (info.size > 2 * 1024 * 1024) throw new Error(`oversize file: ${source}`);
      files.push({ path: safeRelative(next), sha256: await fileHash(source), size: info.size });
    }
  }
  return files.sort((a, b) => a.path.localeCompare(b.path));
}

const skills: Record<string, unknown> = {};
let totalBytes = 0;
for (const id of ids) {
  const files: Record<string, { path: string; sha256: string; size: number }[]> = {};
  let description = '';
  for (const agent of agents) {
    const source = path.join(repoRoot, 'skills/adapters', agent, id);
    files[agent] = await scan(source);
    totalBytes += files[agent]!.reduce((n, f) => n + f.size, 0);
    const frontmatter = await readFile(path.join(source, 'SKILL.md'), 'utf8');
    const match = /^---\n([\s\S]*?)\n---/u.exec(frontmatter);
    if (!match) throw new Error(`missing frontmatter: ${id}/${agent}`);
    const meta = parseDocument(match[1]!, { uniqueKeys: true }).toJS() as { name: string; description: string };
    if (meta.name !== skillName(agent, id) || !meta.description) throw new Error(`invalid metadata: ${id}/${agent}`);
    if (agent !== 'gemini-cli') {
      if (description && description !== meta.description) throw new Error(`description mismatch: ${id}`);
      description = meta.description;
    }
    for (const file of files[agent]!) {
      const target = path.join(out, 'payload', agent, id, ...file.path.split('/'));
      await mkdir(path.dirname(target), { recursive: true });
      await copyFile(path.join(source, ...file.path.split('/')), target);
      if (await fileHash(target) !== file.sha256) throw new Error(`copy mismatch: ${target}`);
    }
  }
  skills[id] = { id, description, requires: authored.skills[id]!.requires, requiresWhen: authored.skills[id]!.requiresWhen,
    sourceRevision: authored.sourceRevision, license: 'MIT with embedded notices',
    notices: ['notices/FRIDAY-MIT.txt', 'notices/agents-instructions-MIT.txt', 'notices/vibe-coding-toolkit-MIT.txt'], files };
}
if (totalBytes > 50 * 1024 * 1024) throw new Error('payload too large');
const catalog = validateCatalog({ catalogVersion: authored.catalogVersion, kitVersion: authored.kitVersion, skills,
  bundles: authored.bundles, profiles: ['typescript-base', 'react-web', 'web-forms', 'nestjs-api', 'postgres-typeorm', 'mongodb-mongoose', 'expo-mobile', 'android-native'],
  agentAdapters: [...agents], requirements: ['node'] });
await writeFile(path.join(out, 'catalog.json'), `${JSON.stringify(catalog, null, 2)}\n`);
const written = await lstat(path.join(out, 'catalog.json'));
if (!written.isFile()) throw new Error('catalog output missing');
// Verify no stale payload IDs from an earlier build.
for (const agent of agents) {
  const entries = await readdir(path.join(out, 'payload', agent));
  for (const name of entries) if (!(name in catalog.skills)) await rm(path.join(out, 'payload', agent, name), { recursive: true });
}
console.log(`catalog: ${ids.length} skills, ${Object.keys(catalog.bundles).length} bundles, ${totalBytes} bytes`);
