import { access, stat } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import type { Agent, Catalog } from './model.js';

export type Check = { id: string; status: 'found' | 'missing' | 'incompatible' | 'unverified' | 'not_applicable'; required: boolean; observed?: string; reason: string };

async function onPath(binary: string): Promise<string | null> {
  const extensions = process.platform === 'win32' ? (process.env.PATHEXT ?? '.EXE;.CMD;.BAT').split(';') : [''];
  for (const directory of (process.env.PATH ?? '').split(path.delimiter).filter(Boolean)) {
    for (const ext of extensions) {
      const candidate = path.join(directory, process.platform === 'win32' ? `${binary}${ext}` : binary);
      try { await access(candidate); const info = await stat(candidate); if (info.isFile()) return candidate; }
      catch { /* continue searching */ }
    }
  }
  return null;
}

export async function diagnose(catalog: Catalog, agents: Agent[], profiles: string[]): Promise<Check[]> {
  for (const profile of profiles) if (!catalog.profiles.includes(profile)) throw new Error(`unknown profile: ${profile}`);
  const checks: Check[] = [];
  const version = /^v?(\d+)\.(\d+)\./u.exec(process.version);
  const major = Number(version?.[1]); const minor = Number(version?.[2]);
  const nodeCompatible = (major === 24 && minor >= 14) || major === 26;
  checks.push({ id: 'node', status: nodeCompatible ? 'found' : 'incompatible', required: true, observed: process.version,
    reason: nodeCompatible ? 'runtime atual' : 'faixa candidata: Node 24.14+ ou 26' });
  for (const agent of agents) {
    const binary = agent === 'codex' ? 'codex' : 'claude';
    const found = await onPath(binary);
    checks.push({ id: `${agent}-binary`, status: found ? 'found' : 'missing', required: false,
      ...(found ? { observed: found } : {}), reason: found ? 'binário encontrado; versão, descoberta e autenticação não verificadas' : 'binário não encontrado no PATH' });
    checks.push({ id: `${agent}-discovery`, status: 'unverified', required: false, reason: 'exige sessão real do cliente' });
  }
  for (const binary of ['git', 'pnpm']) {
    const found = await onPath(binary);
    checks.push({ id: binary, status: found ? 'found' : 'missing', required: false,
      ...(found ? { observed: found } : {}), reason: found ? 'binário encontrado; função não executada' : 'opcional para as skills pertinentes' });
  }
  if (profiles.includes('android-native')) {
    const java = await onPath('java');
    checks.push({ id: 'java', status: java ? 'found' : 'missing', required: false,
      ...(java ? { observed: java } : {}), reason: 'versão e funcionamento não verificados' });
    const sdk = process.env.ANDROID_HOME ?? process.env.ANDROID_SDK_ROOT;
    checks.push({ id: 'android-sdk', status: sdk ? 'unverified' : 'missing', required: false,
      ...(sdk ? { observed: sdk } : {}), reason: sdk ? 'path declarado; componentes não verificados' : 'variável de SDK não encontrada' });
  }
  if (profiles.some(x => x === 'nestjs-api' || x === 'postgres-typeorm' || x === 'mongodb-mongoose')) {
    const docker = await onPath('docker');
    checks.push({ id: 'docker', status: docker ? 'found' : 'missing', required: false,
      ...(docker ? { observed: docker } : {}), reason: 'daemon e credenciais não consultados' });
  }
  checks.push({ id: 'platform-matrix', status: 'unverified', required: false, observed: `${os.platform()} ${os.arch()}`,
    reason: 'este host não comprova Windows/macOS/Linux como matriz' });
  return checks;
}
