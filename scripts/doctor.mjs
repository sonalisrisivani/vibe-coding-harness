import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const major = Number(process.versions.node.split('.')[0]);
console.log(`Node ${process.versions.node}: ${major >= 24 && major < 27 ? 'supported (24 LTS recommended)' : 'use Node 24 LTS'}`);
if (major < 24 || major >= 27) process.exitCode = 1;
console.log(`Dependencies: ${existsSync('node_modules') ? 'present; npm ci for a clean install' : 'run npm ci'}`);
for (const cmd of ['git', 'gh', 'supabase']) {
  const result = spawnSync(cmd, ['--version'], { encoding: 'utf8', timeout: 5000 });
  console.log(`${cmd}: ${result.status === 0 ? 'available' : 'not available (connected tools may provide an alternative)'}`);
}
console.log('CLI availability does not prove authentication. Verify account and target with the connected tool or CLI before cloud writes.');
console.log(`Local environment file: ${existsSync('.env.local') ? 'present (contents not displayed)' : 'absent; not needed for starter build'}`);
const config = JSON.parse(readFileSync('harness.json', 'utf8'));
console.log(`Project: ${config.initialized ? config.projectName : 'template; run project:init after choosing a name'}`);
console.log('No cloud requests, deployments, or database writes were made.');
