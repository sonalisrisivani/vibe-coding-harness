import { existsSync, readFileSync, writeFileSync, copyFileSync, mkdirSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { pathToFileURL } from 'node:url';

export function initialize(root, name) {
  if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name ?? '') || name.length > 64) {
    throw new Error('Use a lowercase slug, e.g. npm run project:init -- garden-journal (max 64 characters).');
  }
  const configFile = join(root, 'harness.json');
  const config = JSON.parse(readFileSync(configFile, 'utf8'));
  if (config.initialized && config.projectName !== name) throw new Error('Already initialized for a different project; review metadata manually. No files changed.');
  const pkgFile = join(root, 'package.json');
  const pkg = JSON.parse(readFileSync(pkgFile, 'utf8'));
  const lockFile = join(root, 'package-lock.json');
  const lock = existsSync(lockFile) ? JSON.parse(readFileSync(lockFile, 'utf8')) : null;
  pkg.name = name;
  writeFileSync(pkgFile, JSON.stringify(pkg, null, 2) + '\n');
  if (lock) {
    lock.name = name;
    if (lock.packages?.['']) lock.packages[''].name = name;
    writeFileSync(lockFile, JSON.stringify(lock, null, 2) + '\n');
  }
  writeFileSync(configFile, JSON.stringify({ ...config, projectName: name, initialized: true }, null, 2) + '\n');
  mkdirSync(join(root, '.agent'), { recursive: true });
  if (!existsSync(join(root, '.agent/notebook.txt'))) copyFileSync(join(root, '.agent/notebook.example.txt'), join(root, '.agent/notebook.txt'));
  return `Initialized ${name}. Product docs and existing notebook preserved. Continue with AGENTS.md; update STATE after agreeing on scope.`;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { console.log(initialize(process.cwd(), process.argv[2])); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
