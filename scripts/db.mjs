import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

const [, , action, dbName] = process.argv;

if (!action || !dbName) {
  console.error('Usage: npm run db:<up|down|reset> <db-name>');
  process.exit(1);
}

const composeArgs = {
  up: ['up', '-d'],
  down: ['down'],
  reset: ['down', '-v'],
}[action];

if (!composeArgs) {
  console.error(`Unknown action: ${action}. Use up, down, or reset.`);
  process.exit(1);
}

const envFile = resolve('src', dbName, '.env');
if (!existsSync(envFile)) {
  console.error(`Env file not found: ${envFile}`);
  process.exit(1);
}

const proc = spawn(
  'docker',
  ['compose', '--env-file', envFile, ...composeArgs],
  { stdio: 'inherit', shell: process.platform === 'win32' },
);
proc.on('exit', code => process.exit(code ?? 0));
