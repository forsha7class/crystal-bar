/* Static checks for the page's data wiring, no browser and no dependencies:
     node tools/check.mjs
   - every data-add on the landing page names a real menu item or bundle, and the landing menu's rows carry one;
   - the two languages hold the same keys, and every data-i18n key used in index.html exists.
   Exit 1 on the first mismatch. */
import { readFileSync } from 'node:fs';

const root = new URL('../', import.meta.url).pathname;
const html = readFileSync(root + 'index.html', 'utf8');
const menu = readFileSync(root + 'js/menu-data.js', 'utf8');
const i18n = readFileSync(root + 'js/i18n.js', 'utf8');

const fail = (msg) => { console.error('FAIL:', msg); process.exit(1); };

// --- data-add names a real item
const ids = new Set([...menu.matchAll(/\bid:\s*"([^"]+)"/g)].map((m) => m[1]));
const adds = [...html.matchAll(/data-add="([^"]+)"/g)].map((m) => m[1]);
const rows = (html.match(/class="dish__add"/g) || []).length;
const badAdds = adds.filter((v) => !ids.has(v));
if (badAdds.length) fail(`data-add not in MENU/BUNDLES: ${badAdds.join(', ')}`);
if (rows !== 8) fail(`expected 8 menu cards with an add button, found ${rows}`);

// --- the two languages hold the same keys
const keys = (block) => new Set([...block.matchAll(/"([^"]+)":\s*"/g)].map((m) => m[1]));
const [, idPart, enPart] = i18n.split(/\n\s*id:\s*\{|\n\s*en:\s*\{/);
const idKeys = keys(idPart || '');
const enKeys = keys(enPart || '');
if (!idKeys.size) fail('could not read the id dictionary');
const onlyId = [...idKeys].filter((k) => !enKeys.has(k));
const onlyEn = [...enKeys].filter((k) => !idKeys.has(k));
if (onlyId.length || onlyEn.length) fail(`language key mismatch: id-only [${onlyId}] en-only [${onlyEn}]`);

// --- every key the page asks for exists in the dictionary
const used = new Set([...html.matchAll(/data-i18n(?:-ph|-aria)?="([^"]+)"/g)].map((m) => m[1]));
const missing = [...used].filter((k) => !idKeys.has(k));
if (missing.length) fail(`data-i18n keys with no dictionary entry: ${missing.join(', ')}`);

console.log(`ok: ${rows} menu cards, ${adds.length} data-add, ${ids.size} item ids; ${idKeys.size} keys × 2 languages, ${used.size} used and all present`);
