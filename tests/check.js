// Static checks run on every push (no browser needed).
const fs = require('fs'), cp = require('child_process'), os = require('os'), path = require('path');
const h = fs.readFileSync('index.html', 'utf8');
let fails = 0;
const fail = (m) => { console.error('FAIL:', m); fails++; };
const a = h.indexOf('window.BANK='), b = h.indexOf(';</script>', a);
if (a < 0 || b < 0) { fail('question bank not found'); process.exit(1); }
const bank = JSON.parse(h.slice(a + 12, b));
const total = bank.m.reduce((s, m) => s + m[3], 0);
console.log('tests:', bank.m.length, 'questions:', total);
if (!bank.m.length || total < 1000) fail('question bank looks empty');
if (Object.keys(bank.c).length !== bank.m.length) fail('manifest/chunk count mismatch');
const rest = h.slice(0, a) + h.slice(b);
const re = /<script>([\s\S]*?)<\/script>/g; let m, n = 0;
while ((m = re.exec(rest))) {
  const code = m[1].trim(); if (!code) continue;
  const f = path.join(os.tmpdir(), 'qb_' + (n++) + '.js'); fs.writeFileSync(f, code);
  try { cp.execFileSync('node', ['--check', f], { stdio: 'pipe' }); console.log('script', n, 'syntax ok'); }
  catch (e) { fail('syntax error in script ' + n + ': ' + e.stderr.toString().split('\n').slice(0, 4).join(' | ')); }
}
const ids = new Set([...rest.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]));
for (const x of new Set([...rest.matchAll(/\$\('#([\w-]+)'\)/g)].map(x => x[1]))) if (!ids.has(x)) fail('missing element #' + x);
for (const f of ['manifest.webmanifest', 'sw.js', 'icon-192.png', 'icon-512.png', 'LICENSE', 'PRIVACY.md']) if (!fs.existsSync(f)) fail('missing file ' + f);
process.exit(fails ? 1 : 0);
