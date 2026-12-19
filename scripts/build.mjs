import { cp, mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(root, '..');
const source = path.join(project, 'site');
const output = path.join(project, 'dist');

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(file));
    else files.push(file);
  }
  return files;
}

const files = await walk(source);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
if (htmlFiles.length < 7) throw new Error('Expected all seven exported HTML routes');
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true, force: true });
console.log(`Built ${htmlFiles.length} HTML routes into ${path.relative(project, output)}`);
