import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { inspect } from '../guard.mjs';
import { initialize } from '../init.mjs';
import { startSprint } from '../sprint.mjs';

function fixture(t) {
  const root = mkdtempSync(join(tmpdir(), 'vibe-harness-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const put = (p, value) => { mkdirSync(join(root, p, '..'), { recursive: true }); writeFileSync(join(root, p), value); };
  for (const p of ['AGENTS.md', 'docs/STATE.md', 'docs/BRIEF.md', 'docs/PLAN.md', 'docs/PROJECT_LOG.md']) put(p, 'keep me');
  put('harness.json', '{"initialized":false}');
  put('package.json', '{"name":"template","dependencies":{"next":"16.4.6"}}');
  put('package-lock.json', '{"name":"template","packages":{"":{"name":"template"}}}');
  put('next.config.ts', "export default { output: 'export' }");
  put('.agent/notebook.example.txt', 'next step');
  return { root, put };
}
test('guard permits frontend and reports common architecture escapes', t => {
  const { root, put } = fixture(t);
  assert.deepEqual(inspect(root), []);
  put('src/app/api/private/route.ts', 'export function GET() {}');
  put('src/features/private.ts', '"use server"; const key = process.env.SUPABASE_SECRET_KEY;');
  put('.agent/notebook.txt', 'x\n'.repeat(121));
  const errors = inspect(root).join('\n');
  assert.match(errors, /Server entry point/);
  assert.match(errors, /Server Action/);
  assert.match(errors, /Privileged key/);
  assert.match(errors, /Compact/);
});
test('guard rejects unpinned/server dependencies and loss of static export', t => {
  const { root, put } = fixture(t);
  put('package.json', '{"dependencies":{"express":"^5.0.0"}}');
  put('next.config.ts', 'export default {}');
  const errors = inspect(root).join('\n');
  assert.match(errors, /Server dependency/);
  assert.match(errors, /Pin an exact/);
  assert.match(errors, /static export/);
});
test('init is repeatable, updates lock metadata and preserves owner notes', t => {
  const { root, put } = fixture(t);
  initialize(root, 'garden-journal');
  put('.agent/notebook.txt', 'keep my notes');
  initialize(root, 'garden-journal');
  assert.equal(JSON.parse(readFileSync(join(root, 'package-lock.json'))).packages[''].name, 'garden-journal');
  assert.equal(readFileSync(join(root, '.agent/notebook.txt'), 'utf8'), 'keep my notes');
  assert.equal(readFileSync(join(root, 'docs/BRIEF.md'), 'utf8'), 'keep me');
  assert.throws(() => initialize(root, 'different-project'), /Already initialized/);
  assert.throws(() => initialize(root, '../bad'), /lowercase slug/);
});
test('sprint helper rejects dirty or non-main trees and creates a branch safely', t => {
  const { root, put } = fixture(t);
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  git('init', '-b', 'main');
  git('config', 'user.name', 'Harness Test'); git('config', 'user.email', 'test@example.invalid');
  git('add', '.'); git('-c', 'commit.gpgsign=false', 'commit', '-m', 'fixture');
  put('untracked.txt', 'preserve');
  assert.throws(() => startSprint(root, '01', 'first-slice'), /not clean/);
  git('add', '.'); git('-c', 'commit.gpgsign=false', 'commit', '-m', 'save fixture');
  startSprint(root, '01', 'first-slice');
  assert.equal(git('branch', '--show-current'), 'sprint/01-first-slice');
  assert.throws(() => startSprint(root, '02', 'next-slice'), /Start on main/);
  assert.throws(() => startSprint(root, '02', 'bad;command'), /Usage/);
});
