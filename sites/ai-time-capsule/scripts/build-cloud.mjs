import { readFile, rm, cp, writeFile } from 'node:fs/promises';
import { validateClaim } from '../lib/archive.mjs';
import { headersFile } from '../worker/headers.mjs';
const seed = JSON.parse(await readFile(new URL('../data/claims.json', import.meta.url), 'utf8'));
for (const claim of seed.claims) validateClaim(claim);
const output = new URL('../dist-cloud/', import.meta.url);
await rm(output, { recursive: true, force: true });
await cp(new URL('../public/', import.meta.url), output, { recursive: true });
// Cloudflare serves these files without running the Worker: _headers gives them the Worker's
// security headers, and 404.html answers unknown paths so they do not run the Worker either.
await writeFile(new URL('_headers', output), headersFile());
await writeFile(new URL('404.html', output), '<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>页面未找到 · AI Time Capsule</title><h1>页面未找到</h1><a href="/">返回 AI Time Capsule</a></html>\n');
console.log(`Cloudflare assets ready · ${seed.claims.length} public seed records · personal archives stay in the browser`);
