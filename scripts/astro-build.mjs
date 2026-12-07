import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const siteDir = path.resolve(scriptDir, '..');
const genScript = path.join(scriptDir, 'generate-llms-txt.mjs');
const astroBin = path.join(siteDir, 'node_modules', 'astro', 'astro.js');

const genRes = spawnSync(process.execPath, [genScript], {
  cwd: siteDir,
  stdio: 'inherit',
  env: { ...process.env },
});
if (genRes.status !== 0) {
  process.exit(genRes.status ?? 1);
}

const astroRes = spawnSync(process.execPath, [astroBin, 'build'], {
  cwd: siteDir,
  stdio: 'inherit',
  env: {
    ...process.env,
    ASTRO_TELEMETRY_DISABLED: '1',
  },
});
if (astroRes.status !== 0) {
  process.exit(astroRes.status ?? 1);
}
