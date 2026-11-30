import { brotliDecompressSync } from 'node:zlib';
import { readFileSync } from 'node:fs';
const src = brotliDecompressSync(readFileSync(new URL('./solver.br', import.meta.url))).toString('utf8');
(await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'))).run();
