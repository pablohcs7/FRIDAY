import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';

export const agents = ['codex', 'claude-code', 'gemini-cli'] as const;
export type Agent = (typeof agents)[number];
export function skillName(agent: Agent, id: string): string {
  return agent === 'gemini-cli' ? `friday-gemini-${id.replace(/^friday-/u, '')}` : id;
}
export const scopes = ['project', 'user'] as const;
export type Scope = (typeof scopes)[number];
export type Action = 'create' | 'replace' | 'remove' | 'unchanged' | 'conflict';

const fileSchema = z.strictObject({ path: z.string(), sha256: z.string().regex(/^[a-f0-9]{64}$/), size: z.number().int().nonnegative() });
const skillSchema = z.strictObject({
  id: z.string(), description: z.string(), requires: z.array(z.string()), requiresWhen: z.array(z.string()),
  sourceRevision: z.string(), license: z.string(), notices: z.array(z.string()),
  files: z.strictObject({ codex: z.array(fileSchema), 'claude-code': z.array(fileSchema), 'gemini-cli': z.array(fileSchema) }),
});
export const catalogSchema = z.strictObject({
  catalogVersion: z.literal(2), kitVersion: z.string(), skills: z.record(z.string(), skillSchema),
  bundles: z.record(z.string(), z.array(z.string())), profiles: z.array(z.string()),
  agentAdapters: z.array(z.enum(agents)), requirements: z.array(z.string()),
});
export type Catalog = z.infer<typeof catalogSchema>;

const stateFile = z.strictObject({ path: z.string(), sha256: z.string().regex(/^[a-f0-9]{64}$/) });
const managedSkill = z.strictObject({
  skillId: z.string(), agent: z.enum(agents), payloadDigest: z.string().regex(/^[a-f0-9]{64}$/),
  installedFiles: z.array(stateFile), installedAt: z.string(), updatedAt: z.string(),
});
export const stateSchema = z.strictObject({
  schemaVersion: z.union([z.literal(1), z.literal(2)]), generation: z.number().int().nonnegative(), kitVersion: z.string(),
  catalogDigest: z.string().regex(/^[a-f0-9]{64}$/), scope: z.enum(scopes), installationId: z.string(),
  managedSkills: z.array(managedSkill),
}).refine(state => state.schemaVersion === 2 || state.managedSkills.every(item => item.agent !== 'gemini-cli'), 'Gemini requires state schemaVersion 2');
export type State = z.infer<typeof stateSchema>;
export type ManagedSkill = z.infer<typeof managedSkill>;

const windowsReserved = /^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/iu;
export function safeSegment(value: string): string {
  if (!value || value === '.' || value === '..' || /[<>:"/\\|?*\x00-\x1f]/u.test(value) || /[. ]$/u.test(value) || windowsReserved.test(value)) {
    throw new Error(`unsafe path segment: ${JSON.stringify(value)}`);
  }
  if (Buffer.byteLength(value) > 240 || value.normalize('NFC') !== value) throw new Error(`non-portable path segment: ${JSON.stringify(value)}`);
  return value;
}
export function safeRelative(value: string): string {
  if (!value || path.posix.isAbsolute(value) || /^[a-z]:/iu.test(value) || value.startsWith('\\')) throw new Error(`unsafe relative path: ${value}`);
  for (const part of value.split('/')) safeSegment(part);
  return value;
}
export function uniquePortable(names: string[]): void {
  const found = new Set<string>();
  for (const name of names) {
    const key = safeSegment(name).normalize('NFC').toLocaleLowerCase('en-US');
    if (found.has(key)) throw new Error(`case/Unicode collision: ${name}`);
    found.add(key);
  }
}
export function sha256(data: Buffer | string): string { return createHash('sha256').update(data).digest('hex'); }
export async function fileHash(file: string): Promise<string> { return sha256(await readFile(file)); }
export function payloadDigest(files: { path: string; sha256: string }[]): string {
  return sha256(files.map(f => `${f.path}\0${f.sha256}`).sort().join('\n'));
}

export function validateCatalog(raw: unknown): Catalog {
  const catalog = catalogSchema.parse(raw);
  const ids = Object.keys(catalog.skills);
  uniquePortable(ids);
  uniquePortable(Object.keys(catalog.bundles));
  for (const [id, skill] of Object.entries(catalog.skills)) {
    if (id !== skill.id || !/^friday-[a-z-]+$/u.test(id)) throw new Error(`invalid skill ID: ${id}`);
    for (const dependency of [...skill.requires, ...skill.requiresWhen]) if (!(dependency in catalog.skills)) throw new Error(`unknown dependency ${dependency}`);
    for (const agent of agents) {
      const files = skill.files[agent];
      if (!files.some(f => f.path === 'SKILL.md')) throw new Error(`missing SKILL.md: ${id}/${agent}`);
      if (files.length > 1000) throw new Error(`too many files: ${id}/${agent}`);
      const paths = files.map(f => safeRelative(f.path));
      if (new Set(paths.map(x => x.toLocaleLowerCase('en-US'))).size !== paths.length) throw new Error(`duplicate path: ${id}/${agent}`);
      for (const notice of skill.notices) if (!paths.includes(notice)) throw new Error(`missing notice: ${id}/${agent}/${notice}`);
    }
  }
  const visit = (id: string, active: Set<string>, done: Set<string>): void => {
    if (active.has(id)) throw new Error(`dependency cycle at ${id}`);
    if (done.has(id)) return;
    active.add(id);
    for (const next of [...catalog.skills[id]!.requires, ...catalog.skills[id]!.requiresWhen]) visit(next, active, done);
    active.delete(id); done.add(id);
  };
  const done = new Set<string>();
  for (const id of ids) visit(id, new Set(), done);
  const bundleVisit = (id: string, active: Set<string>, complete: Set<string>): void => {
    if (active.has(id)) throw new Error(`bundle cycle at ${id}`);
    if (complete.has(id)) return;
    active.add(id);
    for (const item of catalog.bundles[id] ?? []) {
      if (item in catalog.bundles) bundleVisit(item, active, complete);
      else if (!(item in catalog.skills)) throw new Error(`unknown bundle member: ${item}`);
    }
    active.delete(id); complete.add(id);
  };
  const complete = new Set<string>();
  for (const id of Object.keys(catalog.bundles)) bundleVisit(id, new Set(), complete);
  return catalog;
}

export function expandSelection(catalog: Catalog, selectedSkills: string[], selectedBundles: string[]): string[] {
  const result = new Set<string>();
  const addSkill = (id: string): void => {
    if (!(id in catalog.skills)) throw new Error(`unknown skill: ${id}`);
    if (result.has(id)) return;
    result.add(id);
    for (const dependency of catalog.skills[id]!.requires) addSkill(dependency);
  };
  const addBundle = (id: string): void => {
    const members = catalog.bundles[id];
    if (!members) throw new Error(`unknown bundle: ${id}`);
    for (const member of members) member in catalog.bundles ? addBundle(member) : addSkill(member);
  };
  for (const id of selectedSkills) addSkill(id);
  for (const id of selectedBundles) addBundle(id);
  return [...result].sort();
}
