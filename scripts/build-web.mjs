import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const root = new URL('../', import.meta.url);
const output = new URL('../www/', import.meta.url);
await mkdir(output, { recursive: true });

execFileSync('npx', [
  'tailwindcss',
  '-i', './src/tailwind.css',
  '-o', './www/tailwind.css',
  '--minify'
], { cwd: root, stdio: 'inherit' });

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
await writeFile(new URL('../www/index.html', import.meta.url), html);
console.log('Built Cat Runner with local CSS into www/');
