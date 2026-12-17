const fs = require('fs'), cp = require('child_process');
let fails = 0; const ok = (c, m) => { if (!c) { console.error('FAIL:', m); fails++; } };
for (const f of ['account/account.js', 'account/sync-merge.js', 'account/config.js', 'account/exit.js']) {
  try { cp.execFileSync('node', ['--check', f], { stdio: 'pipe' }); console.log('syntax ok', f); } catch (e) { ok(false, 'syntax ' + f + String(e.stderr).slice(0, 300)); }
}
const M = require('../account/sync-merge.js');
const J = JSON.stringify;
let r = M.merge({ sqx_bookmarks: J(['1:1', '1:2']) }, { sqx_bookmarks: J(['1:2', '2:5']) }, false);
ok(J(JSON.parse(r.sqx_bookmarks).sort()) === J(['1:1', '1:2', '2:5']), 'bookmark union');
r = M.merge({ sqx_perQ: J({ a: 'c', b: 'w' }) }, { sqx_perQ: J({ b: 'c', d: 'w' }) }, false);
ok(J(JSON.parse(r.sqx_perQ)) === J({ b: 'w', d: 'w', a: 'c' }) || (JSON.parse(r.sqx_perQ).a === 'c' && JSON.parse(r.sqx_perQ).d === 'w' && JSON.parse(r.sqx_perQ).b === 'w'), 'perQ local wins');
r = M.merge({ sqx_perQ: J({ b: 'w' }) }, { sqx_perQ: J({ b: 'c' }) }, true); ok(JSON.parse(r.sqx_perQ).b === 'c', 'perQ remote wins');
r = M.merge({ sqx_daily: J({ streak: 3, best: 5, last: '2026-12-17', hist: { '2026-12-17': [10, 20] } }) }, { sqx_daily: J({ streak: 1, best: 9, last: '2026-12-10', hist: { '2026-12-10': [5, 20] } }) }, false);
const d = JSON.parse(r.sqx_daily); ok(d.best === 9 && d.streak === 3 && d.last === '2026-12-17' && d.hist['2026-12-10'] && d.hist['2026-12-17'], 'daily merge');
r = M.merge({ qbtk_prog: J({ x: { o: 1, b: 0 } }) }, { qbtk_prog: J({ x: { o: 4, b: 1 }, y: { o: 1, b: 0 } }) }, false);
ok(JSON.parse(r.qbtk_prog).x.o === 4 && JSON.parse(r.qbtk_prog).y, 'toolkit prog keeps larger');
r = M.merge({ k: '1' }, { k: '2' }, false); ok(r.k === '1', 'scalar local'); r = M.merge({ k: '1' }, { k: '2' }, true); ok(r.k === '2', 'scalar remote');
r = M.merge({ a: '1' }, { b: '2' }, false); ok(r.a === '1' && r.b === '2', 'disjoint keys');
const a = { x: '1' }; ok(M.same(a, M.merge(a, a, false)), 'idempotent');
const sql = fs.readFileSync('supabase/schema.sql', 'utf8');
ok(/enable row level security/.test(sql) && /auth\.uid\(\) = user_id/.test(sql) && /delete_my_account/.test(sql), 'schema rules');
const cfg = fs.readFileSync('account/config.js', 'utf8'); ok(!/service_role|sb_secret/.test(cfg), 'secret key in config!');
const html = fs.readFileSync('index.html', 'utf8'); ok(html.includes('account/account.js') && fs.readFileSync('sw.js', 'utf8').includes('account/account.js'), 'wiring');
ok(html.includes('account/exit.js') && fs.readFileSync('sw.js', 'utf8').includes('account/exit.js'), 'exit wiring');
ok(/flush:/.test(fs.readFileSync('account/account.js', 'utf8')), 'flush exported');
const acc = fs.readFileSync('account/account.js', 'utf8');
ok(/type=recovery/.test(acc) && /method: 'PUT'/.test(acc) && /Set new password/.test(acc), 'password recovery flow present');
console.log('account checks done, failures:', fails); process.exit(fails ? 1 : 0);
