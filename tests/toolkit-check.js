// Maths Toolkit checks (run in CI): syntax, technique correctness, data integrity.
const fs = require('fs'), cp = require('child_process');
let fails = 0; const fail = (m) => { if (fails < 25) console.error('FAIL:', m); fails++; };
const ok = (c, m) => { if (!c) fail(m); };
for (const f of ['toolkit/toolkit.js', 'toolkit/tk-math.js', 'toolkit/tk-data.js', 'ui/fx.js']) {
  try { cp.execFileSync('node', ['--check', f], { stdio: 'pipe' }); console.log('syntax ok', f); }
  catch (e) { fail('syntax error in ' + f + ': ' + String(e.stderr).slice(0, 400)); }
}
const M = require('../toolkit/tk-math.js');
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
for (let i = 0; i < 20000; i++) {
  const a = R(1, 1500), b = R(1, 1500);
  for (const base of [10, 50, 100, 200, 1000]) ok(M.near(a, b, base) === a * b, 'near ' + a + ' ' + b + ' ' + base);
  ok(M.urdhva(a, b) === a * b, 'urdhva ' + a + ' ' + b);
  let n = R(0, 5000) * 10 + 5; ok(M.sq5(n) === n * n, 'sq5 ' + n);
  n = R(1, 99); ok(M.ekan(n) === n * 99, 'ekan ' + n);
  n = R(10, 99); ok(M.sq2(n) === n * n, 'sq2 ' + n);
  n = R(1, 1000000); for (const k of [5, 9, 11, 15, 25, 50, 75, 99, 125]) ok(M.mulk(k, n) === n * k, 'mulk ' + k + ' ' + n);
  const x = R(1, 9), u = R(1, 9); ok(M.tens10(10 * x + u, 10 * x + 10 - u) === (10 * x + u) * (10 * x + 10 - u), 'tens10');
  const m = R(30, 900), d = R(0, 29); ok(M.dsq(m - d, m + d) === (m - d) * (m + d), 'dsq');
}
for (let n = 1; n <= 100; n++) { ok(M.sqrtPS(n * n) === n, 'sqrtPS ' + n); ok(M.cbrtPS(n * n * n) === n, 'cbrtPS ' + n); }
const win = {}; new Function('window', fs.readFileSync('toolkit/tk-data.js', 'utf8'))(win);
const D = win.TK_DATA; ok(D && D.fm && D.fm.length > 50, 'formula data missing');
for (let n = 1; n <= 100; n++) ok(D.num.sq[n - 1] === n * n, 'square ' + n);
for (let n = 1; n <= 30; n++) { ok(D.num.cu[n - 1] === n * n * n, 'cube ' + n); for (let m = 1; m <= 20; m++) ok(D.num.tables[n - 1][m - 1] === n * m, 'table ' + n + 'x' + m); }
let f = 1; for (let n = 0; n <= 15; n++) { f = n ? f * n : 1; ok(D.num.fact[n] === f, 'factorial ' + n); }
const isP = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
ok(JSON.stringify(D.num.primes) === JSON.stringify(Array.from({ length: 201 }, (_, i) => i).filter(isP)), 'primes');
for (const b of Object.keys(D.num.pow)) D.num.pow[b].forEach((v, e) => ok(v === Math.pow(Number(b), e + 1), 'power ' + b + '^' + (e + 1)));
for (const l of D.ls.concat(D.pc)) if (l.g) for (let i = 0; i < 300; i++) {
  const g = M.gen(l.g); ok(g && typeof g.q === 'string' && Number.isFinite(g.a), 'gen ' + l.g);
  if (!g) continue; let mm;
  if ((mm = g.q.match(/^(\d+) \u00D7 (\d+)$/))) ok(g.a === Number(mm[1]) * Number(mm[2]), 'gen product ' + g.q);
  else if ((mm = g.q.match(/^(\d+)\u00B2$/))) ok(g.a === mm[1] * mm[1], 'gen square ' + g.q);
  else if ((mm = g.q.match(/^\u221A(\d+)$/))) ok(g.a * g.a === Number(mm[1]), 'gen root ' + g.q);
  else fail('unrecognised generated question ' + g.q);
}
const html = fs.readFileSync('index.html', 'utf8');
for (const id of ['tk-body', 'tk-title', 'tk-back', 'card-tk', 'scr-toolkit']) ok(html.indexOf('id="' + id + '"') > 0, 'missing #' + id);
const sw = fs.readFileSync('sw.js', 'utf8');
for (const f2 of ['toolkit/toolkit.css', 'toolkit/tk-math.js', 'toolkit/tk-data.js', 'toolkit/toolkit.js']) { ok(sw.indexOf(f2) > 0, 'sw.js does not cache ' + f2); ok(fs.existsSync(f2), 'missing ' + f2); }
for (const f3 of ['ui/fx.js', 'ui/fx.css']) { ok(sw.indexOf(f3) > 0, 'sw.js does not cache ' + f3); ok(fs.existsSync(f3), 'missing ' + f3); }
ok(html.includes('ui/fx.js') && html.includes('ui/fx.css'), 'fx not linked');
console.log('toolkit checks done, failures:', fails);
process.exit(fails ? 1 : 0);
