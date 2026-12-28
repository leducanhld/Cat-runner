import { mkdir, readFile, writeFile } from 'node:fs/promises';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
await mkdir(new URL('../www/', import.meta.url), { recursive: true });
await writeFile(new URL('../www/index.html', import.meta.url), html);
console.log('Built Cat Runner web bundle into www/');
