import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export function startSprint(root, number, slug) {
  if (!/^\d{2}$/.test(number ?? '') || !/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(slug ?? '') || slug.length > 60) {
    throw new Error('Usage: npm run sprint:start -- 01 short-outcome');
  }
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  if (git('status', '--porcelain')) throw new Error('Working tree is not clean. Preserve/commit existing work first.');
  if (git('branch', '--show-current') !== 'main') throw new Error('Start on main after reviewing/fetching the intended remote.');
  // No automatic pull/reset: this helper cannot decide whether remote changes are safe.
  const branch = `sprint/${number}-${slug}`;
  git('switch', '-c', branch);
  return `Started ${branch}. Create/update the sprint record and STATE before implementation.`;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { console.log(startSprint(process.cwd(), process.argv[2], process.argv[3])); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
