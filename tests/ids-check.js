// Stable-ID checks (CI): unique permanent IDs, frozen legacy order, lossless conversion of saved progress, safe when tests are added.
const fs = require('fs'), cp = require('child_process');
let fails = 0; const ok = (c, m) => { if (!c) { if (fails < 20) console.error('FAIL:', m); fails++; } };
try { cp.execFileSync('node', ['--check', 'ui/ids.js'], { stdio: 'pipe' }); } catch (e) { ok(false, 'syntax ui/ids.js'); }
const H = fs.readFileSync('index.html', 'utf8'); const a = H.indexOf('window.BANK=') + 12, b = H.indexOf(';</script>', a);
const mt = fs.readFileSync('data/manifest.js', 'utf8'); const B = JSON.parse(mt.slice(mt.indexOf('=') + 1).trim().replace(/;$/, '')); const M = B.m;
ok(M.every(m => typeof m[6] === 'string' && /^t[0-9a-f]{8}$/.test(m[6])), 'every test needs a permanent id (run tools/stable_ids.py)');
ok(new Set(M.map(m => m[6])).size === M.length, 'duplicate test ids');
ok(Array.isArray(B.lo) && B.lo.length >= 840, 'frozen legacy order missing');
const present = new Set(M.map(m => m[6])); ok(B.lo.every(s => present.has(s)), 'a legacy test id disappeared: never delete a test');
const ids = require('../ui/ids.js'); const I = ids.create(B);
for (let t = 0; t < M.length; t++) { const k = t + ':17'; ok(I.keyIn(I.keyOut(k)) === k, 'round trip ' + k); }
for (let i = 0; i < B.lo.length; i++) { const t = I.tidOf(String(i)); ok(M[t] && M[t][6] === B.lo[i], 'legacy index ' + i); }
const perQ = { '0:1': 'c', '5:9': 'w', '839:3': 'c' };
ok(I.hasLegacy('perQ', perQ), 'legacy detect');
const stored = I.out('perQ', I['in']('perQ', perQ));
ok(!I.hasLegacy('perQ', stored) && Object.keys(stored).length === 3, 'migrate perQ');
ok(JSON.stringify(I['in']('perQ', stored)) === JSON.stringify(perQ), 'perQ lossless');
const bm = ['3:2', '10:5']; ok(JSON.stringify(I['in']('bookmarks', I.out('bookmarks', bm))) === JSON.stringify(bm), 'bookmarks lossless');
const lp = { tid: 7, ids: ['7:1', '7:2', '7:3'], idx: 2 }; ok(JSON.stringify(I['in']('lastPractice', I.out('lastPractice', lp))) === JSON.stringify(lp), 'lastPractice lossless');
const pb = { 4: 'PART-2' }; ok(JSON.stringify(I['in']('partBy', I.out('partBy', pb))) === JSON.stringify(pb), 'partBy lossless');
ok(I.normStore('perQ', JSON.stringify({ '0:1': 'c' })) === JSON.stringify({ [B.lo[0] + ':1']: 'c' }), 'normStore');
const B2 = JSON.parse(JSON.stringify(B)); B2.m.unshift(['NEW TEST', '2027', 0, 10, [], 'SSC', 'tnew00001']);
const I2 = ids.create(B2); const back = I2['in']('perQ', I.out('perQ', I['in']('perQ', perQ)));
const nm = (BB, key) => BB.m[parseInt(key, 10)][0] + '|' + key.split(':')[1];
ok(Object.keys(perQ).every((k, i) => nm(B, k) === nm(B2, Object.keys(back)[i])), 'adding a test must not move saved progress');
const oldBack = I2['in']('perQ', perQ); ok(Object.keys(perQ).every((k, i) => nm(B, k) === nm(B2, Object.keys(oldBack)[i])), 'old numeric saves must survive added tests');
const I3 = ids.create(B); I3['in']('perQ', { 'tdeadbeef:1': 'c' }); const kept = I3.out('perQ', { '0:1': 'c' });
ok('tdeadbeef:1' in kept, 'progress of an unknown (removed) test must be preserved');
ok(H.includes('ui/ids.js') && fs.readFileSync('sw.js', 'utf8').includes('ui/ids.js'), 'ids.js not wired/cached');
console.log('id checks done, failures:', fails); process.exit(fails ? 1 : 0);
