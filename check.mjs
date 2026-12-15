// check.mjs — hold this page to the house standard (vendor/house/standard.mjs, byte for byte from house-standard).
import { readFileSync } from 'node:fs';
import { check } from './vendor/house/standard.mjs';
const r = check(readFileSync(new URL('./index.html', import.meta.url), 'utf8'));
for (const x of r.rules) console.log(`${x.pass ? '✓' : '✗'} ${x.id} ${x.name}: ${x.why}`);
// the page must also carry no outside request and no tracker
const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const outside = [...html.matchAll(/(?:src|href)="(https?:[^"]+)"/g)].map((m) => m[1]).filter((u) => !/^https:\/\/(www\.ai-nativesolutions\.com|sjgant80-hub\.github\.io|github\.com\/sjgant80-hub)(\/|$)/.test(u));
const loads = [...html.matchAll(/<(?:script|link|img|iframe)\b[^>]*(?:src|href)="(https?:[^"]+)"/g)].map((m) => m[1]);
console.log(loads.length ? '✗ loads from outside: ' + loads.join(' ') : '✓ loads nothing from outside the page');
console.log(outside.length ? '✗ links to unexpected places: ' + outside.join(' ') : '✓ links only to the estate and AI Native Solutions');
process.exit(r.pass && !loads.length && !outside.length ? 0 : 1);
