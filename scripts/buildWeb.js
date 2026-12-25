import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildEvents } from './buildEvents.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

async function copyRecursive(src, dest) {
  const stat = await fs.stat(src);
  if (stat.isDirectory()) {
    await fs.mkdir(dest, { recursive: true });
    const entries = await fs.readdir(src, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.name.startsWith('.')) continue;
      await copyRecursive(path.join(src, entry.name), path.join(dest, entry.name));
    }
  } else {
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.copyFile(src, dest);
  }
}

export async function buildWeb() {
  const { total } = await buildEvents();

  await fs.rm(DIST_DIR, { recursive: true, force: true });
  await fs.mkdir(DIST_DIR, { recursive: true });

  await copyRecursive(path.join(ROOT_DIR, 'index.html'), path.join(DIST_DIR, 'index.html'));
  await copyRecursive(path.join(ROOT_DIR, 'styles'), path.join(DIST_DIR, 'styles'));
  await copyRecursive(path.join(ROOT_DIR, 'src'), path.join(DIST_DIR, 'src'));
  await copyRecursive(path.join(ROOT_DIR, 'data', 'events.json'), path.join(DIST_DIR, 'data', 'events.json'));

  return { distDir: DIST_DIR, totalEvents: total };
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  buildWeb()
    .then(({ distDir, totalEvents }) => {
      console.log(`Built Android web bundle (${totalEvents} events) into ${distDir}`);
    })
    .catch((err) => {
      console.error(err);
      process.exit(1);
    });
}
