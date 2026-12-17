// Structure + data checks (run in CI and before every APK build).
const fs = require('fs'), cp = require('child_process'), os = require('os'), path = require('path'), zlib = require('zlib');
let fails = 0; const fail = (m) => { if (fails < 25) console.error('FAIL:', m); fails++; };
const h = fs.readFileSync('index.html', 'utf8');
const mt = fs.readFileSync('data/manifest.js', 'utf8');
const bank = JSON.parse(mt.slice(mt.indexOf('=') + 1).trim().replace(/;$/, ''));
const M = bank.m; let total = 0, rowsChecked = 0, emptyOpts = 0;
console.log('tests:', M.length);
if (!M.length) fail('manifest is empty');
if (new Set(M.map(m => m[6])).size !== M.length) fail('duplicate test ids in manifest');
const packs = {};
for (const m of M) {
  const name = m[5] + '-' + m[1];
  if (!packs[name]) {
    const f = 'data/' + name + '.js';
    if (!fs.existsSync(f)) { fail('missing pack file ' + f); packs[name] = {}; continue; }
    const t = fs.readFileSync(f, 'utf8'); packs[name] = JSON.parse(t.slice(t.indexOf('"]=') + 3).trim().replace(/;$/, ''));
  }
  const ch = packs[name][m[6]];
  if (!ch) { fail('test has no data: ' + m[0] + ' ' + name); continue; }
  const rows = JSON.parse(zlib.gunzipSync(Buffer.from(ch, 'base64')).toString('utf8'));
  if (rows.length !== m[3]) fail('count mismatch in ' + m[0] + ': manifest ' + m[3] + ', data ' + rows.length);
  total += rows.length;
  for (const r of rows) { rowsChecked++; if (r.slice(4, 8).some(x => !x)) emptyOpts++; if (r.length < 10 || !r[3] || !(r[8] === null || (r[8] >= 0 && r[8] <= 3))) { fail('bad row in ' + m[0] + ' #' + r[0]); break; } }
}
console.log('questions:', total, 'rows checked:', rowsChecked, '| rows with empty option text (figure questions, known):', emptyOpts);
if (emptyOpts > 200) fail('more empty-option rows than expected: ' + emptyOpts);
if (total < 1000) fail('question bank looks too small');
if (h.indexOf('window.BANK=') >= 0) fail('index.html must not embed the question bank any more');
const re = /<script>([\s\S]*?)<\/script>/g; let m2, n = 0;
while ((m2 = re.exec(h))) {
  const code = m2[1].trim(); if (!code) continue;
  const f = path.join(os.tmpdir(), 'qb_' + (n++) + '.js'); fs.writeFileSync(f, code);
  try { cp.execFileSync('node', ['--check', f], { stdio: 'pipe' }); console.log('script', n, 'syntax ok'); }
  catch (e) { fail('syntax error in script ' + n + ': ' + e.stderr.toString().split('\n').slice(0, 4).join(' | ')); }
}
const ids = new Set([...h.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]));
for (const x of new Set([...h.matchAll(/\$\('#([\w-]+)'\)/g)].map(x => x[1]))) if (!ids.has(x)) fail('missing element #' + x);
const sw = fs.readFileSync('sw.js', 'utf8');
for (const f of ['manifest.webmanifest', 'sw.js', 'icon-192.png', 'icon-512.png', 'LICENSE', 'PRIVACY.md', 'data/manifest.js']) if (!fs.existsSync(f)) fail('missing file ' + f);
for (const name of Object.keys(packs)) if (sw.indexOf("'data/" + name + ".js'") < 0) fail('sw.js does not cache pack ' + name);
process.exit(fails ? 1 : 0);
