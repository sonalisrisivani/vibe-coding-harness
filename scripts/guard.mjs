import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ignored = new Set(['.git', 'node_modules', '.next', 'out', 'coverage', 'test-results', 'playwright-report']);
function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    if (ignored.has(e.name) || e.isSymbolicLink()) return [];
    const p = join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}
export function inspect(root) {
  const errors = [];
  for (const p of ['AGENTS.md', 'harness.json', 'docs/STATE.md', 'docs/BRIEF.md', 'docs/PLAN.md', 'docs/PROJECT_LOG.md']) {
    if (!existsSync(join(root, p))) errors.push(`Missing required file: ${p}`);
  }
  const configPath = join(root, 'next.config.ts');
  if (!existsSync(configPath) || !/output\s*:\s*['"]export['"]/.test(readFileSync(configPath, 'utf8'))) {
    errors.push('next.config.ts must retain static export (review architecture before changing).');
  }
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  const forbidden = new Set(['express', 'fastify', '@nestjs/core', 'koa', 'hono', '@supabase/ssr']);
  for (const [name, version] of Object.entries({ ...pkg.dependencies, ...pkg.devDependencies })) {
    if (forbidden.has(name)) errors.push(`Server dependency outside default architecture: ${name}`);
    if (!/^\d+\.\d+\.\d+(?:-[\w.-]+)?$/.test(version)) errors.push(`Pin an exact package version: ${name}`);
  }
  for (const path of walk(root)) {
    const p = relative(root, path).replaceAll('\\', '/');
    if (/^(backend|server|api)\//.test(p) || /^supabase\/functions\//.test(p)) {
      errors.push(`Backend directory outside default architecture: ${p}`);
    }
    if (/^(src\/)?(middleware|proxy)\.[cm]?[jt]s$/.test(p) || /^(src\/)?app\/.*\broute\.[jt]sx?$/.test(p) || /^(src\/)?pages\/api\//.test(p)) {
      errors.push(`Server entry point outside default architecture: ${p}`);
    }
    if (/^(src|app|pages)\/.*\.[cm]?[jt]sx?$/.test(p)) {
      const source = readFileSync(path, 'utf8');
      if (/['"]use server['"]/.test(source)) errors.push(`Server Action directive: ${p}`);
      if (/\b(service_role|SUPABASE_SERVICE_ROLE_KEY|SUPABASE_SECRET_KEY)\b|sb_secret_/.test(source)) errors.push(`Privileged key reference in frontend: ${p}`);
      for (const match of source.matchAll(/process\.env\.([A-Z][A-Z0-9_]*)/g)) {
        if (!['NODE_ENV', 'NEXT_PUBLIC_SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY'].includes(match[1])) {
          errors.push(`Review and explicitly allow new frontend environment variable ${match[1]} in ${p}`);
        }
      }
    }
  }
  const notebook = join(root, '.agent/notebook.txt');
  if (existsSync(notebook)) {
    const value = readFileSync(notebook, 'utf8');
    const lines = value.trimEnd().split('\n').length;
    if (lines > 120 || Buffer.byteLength(value) > 8192) errors.push('Compact .agent/notebook.txt to at most 120 lines / 8 KB.');
  }
  return errors;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const errors = inspect(process.cwd());
    if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
    else console.log('Harness guard passed. This heuristic is not a security audit; review diffs and test real access rules.');
  } catch (error) { console.error(`Guard failed: ${error.message}`); process.exitCode = 1; }
}
