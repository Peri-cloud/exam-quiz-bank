/* Maths Toolkit UI - vanilla JS. Progress is stored under the separate "qbtk_" namespace. */
(function () {
  'use strict';
  var D = window.TK_DATA, X = window.TKM, Q = window.QB || {};
  if (!D || !X) { console.error('Maths Toolkit data missing'); return; }
  var NS = 'qbtk_';
  function ldb(k, d) { try { var v = localStorage.getItem(NS + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function sdb(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {} }
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function toast(m) { if (Q.toast) Q.toast(m); }
  function fx(n) { try { if (window.QBFX) window.QBFX.play(n); } catch (e) {} }
  function fmtN(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  var prog = ldb('prog', {}), nb = ldb('nb', []), sess = ldb('sess', []);
  var cfg = ldb('cfg', { mode: 'recall', n: 10, lvl: 3, cat: 'all', type: true, hide: false, smode: 'timed', scat: 'mix' });
  var body, titleEl, stack = [], S = null, tN = 12, tBase = '2', fq = '', fch = 'all', fsel = null, GQ = {}, tmr = null;
  var DIFF = ['Basic', 'Easy', 'Medium', 'Hard', 'Advanced'];
  var KL = { table: 'Table', square: 'Square', cube: 'Cube', sqrt: 'Square root', cbrt: 'Cube root', pow: 'Power', fact: 'Factorial', prime: 'Prime', frac: 'Fraction', formula: 'Formula', shortcut: 'Shortcut' };
  var CATS = [['all', 'All'], ['table', 'Tables'], ['square', 'Squares'], ['cube', 'Cubes'], ['root', 'Roots'], ['pow', 'Powers'], ['fact', 'Factorials'], ['prime', 'Primes'], ['frac', 'Fractions'], ['formula', 'Formulas'], ['shortcut', 'Shortcuts']];
  var KIND_OF = { all: null, table: ['table'], square: ['square'], cube: ['cube'], root: ['sqrt', 'cbrt'], pow: ['pow'], fact: ['fact'], prime: ['prime'], frac: ['frac'], formula: ['formula'], shortcut: ['shortcut'], mix: ['table', 'square', 'cube', 'sqrt', 'cbrt', 'pow', 'fact'] };
  var SCATS = [['mix', 'Mixed'], ['table', 'Tables'], ['square', 'Squares'], ['cube', 'Cubes'], ['root', 'Roots'], ['pow', 'Powers'], ['fact', 'Factorials']];
  var MODES = [['recall', 'Recall'], ['flash', 'Flashcards'], ['learn', 'Learn'], ['random', 'Random revision']];
  var LIM = [20, 15, 12, 8, 6];

  /* ---------------- cards ---------------- */
  var CARDS = null, BYID = {};
  function dLvl(v, cuts) { for (var i = 0; i < cuts.length; i++) if (v <= cuts[i]) return i + 1; return 5; }
  function buildCards() {
    if (CARDS) return CARDS;
    var c = [], N = D.num, i, j;
    function add(o) { c.push(o); BYID[o.id] = o; }
    for (i = 2; i <= 30; i++) for (j = 2; j <= 20; j++) add({ id: 't:' + i + 'x' + j, k: 'table', q: i + ' \u00D7 ' + j, a: String(i * j), n: 1, v: i * j, d: dLvl(Math.max(i, j), [10, 15, 20, 25]) });
    for (i = 2; i <= 100; i++) {
      add({ id: 's:' + i, k: 'square', q: i + '\u00B2', a: String(i * i), n: 1, v: i * i, d: dLvl(i, [12, 20, 35, 60]) });
      add({ id: 'r:' + i, k: 'sqrt', q: '\u221A' + (i * i), a: String(i), n: 1, v: i, d: dLvl(i, [12, 20, 35, 60]) });
    }
    for (i = 2; i <= 30; i++) {
      add({ id: 'c:' + i, k: 'cube', q: i + '\u00B3', a: String(i * i * i), n: 1, v: i * i * i, d: dLvl(i, [5, 8, 12, 20]) });
      add({ id: 'cr:' + i, k: 'cbrt', q: '\u221B' + (i * i * i), a: String(i), n: 1, v: i, d: dLvl(i, [5, 8, 12, 20]) });
    }
    Object.keys(N.pow).forEach(function (b) {
      N.pow[b].forEach(function (v, e) {
        if (e < 1) return;
        add({ id: 'p:' + b + '^' + (e + 1), k: 'pow', q: b + '^' + (e + 1), a: String(v), n: 1, v: v, d: dLvl(v, [999, 9999, 99999, 999999]) });
      });
    });
    for (i = 3; i <= 15; i++) add({ id: 'fa:' + i, k: 'fact', q: i + '!', a: String(N.fact[i]), n: 1, v: N.fact[i], d: dLvl(i, [5, 7, 9, 11]) });
    for (i = 2; i < 200; i++) {
      var pr = N.primes.indexOf(i) >= 0;
      add({ id: 'pr:' + i, k: 'prime', q: 'Is ' + i + ' prime?', a: pr ? 'Yes, prime' : 'No, composite', n: 0, d: dLvl(i, [30, 60, 100, 150]) });
    }
    D.fr.forEach(function (f) {
      var dd = f.d, lv = dd <= 5 ? 1 : (dd === 6 || dd === 8 || dd === 10) ? 2 : (dd === 9 || dd === 12 || dd === 16) ? 3 : (dd === 7 || dd === 11) ? 4 : 5;
      add({ id: 'fr:' + f.n + '/' + f.d, k: 'frac', q: f.n + '/' + f.d + ' = ? %', a: f.p, n: 0, d: lv, h: f.m });
      if (f.imp) add({ id: 'fq:' + f.n + '/' + f.d, k: 'frac', q: f.p + ' = ? (fraction)', a: f.n + '/' + f.d, n: 0, d: lv, h: f.m });
    });
    var cnt = {};
    D.fm.forEach(function (f, idx) {
      cnt[f.ch] = (cnt[f.ch] || 0);
      add({ id: 'f:' + idx, k: 'formula', q: f.n + '  (' + chName(f.ch) + ')', a: f.e, n: 0, d: Math.min(5, 1 + cnt[f.ch]), h: f.k });
      cnt[f.ch]++;
    });
    D.ls.concat(D.pc).forEach(function (l) {
      add({ id: 'sc:' + l.id, k: 'shortcut', q: l.title + ' \u2014 state the method', a: l.shortcut, n: 0, d: l.sec === 'vedic' ? 4 : l.sec === 'pct' ? 1 : 2, h: l.cond });
    });
    CARDS = c; return c;
  }
  function chName(id) { for (var i = 0; i < D.ch.length; i++) if (D.ch[i].id === id) return D.ch[i].n; return id; }
  function chKw(id) { for (var i = 0; i < D.ch.length; i++) if (D.ch[i].id === id) return D.ch[i].kw; return ''; }

  /* ---------------- progress ---------------- */
  function rec(c, ok, ms) {
    var p = prog[c.id] || (prog[c.id] = { o: 0, b: 0, ms: 0, n: 0 });
    if (ok) p.o++; else p.b++;
    p.ms += ms; p.n++; p.l = Date.now();
    fx(ok ? 'ok' : 'bad');
    if (!ok && nb.indexOf(c.id) < 0) { nb.push(c.id); sdb('nb', nb); }
    sdb('prog', prog);
  }
  function weight(c) {
    var p = prog[c.id]; if (!p) return 2;
    var b = p.b || 0, o = p.o || 0;
    if (b > o) return 5; if (b > 0) return 3; if (o >= 3) return 0.5; return 1.5;
  }
  function pick(o) {
    var all = buildCards(), pool;
    if (o.ids) pool = o.ids.map(function (id) { return BYID[id]; }).filter(Boolean);
    else {
      var lo = Math.max(1, o.lvl - 1);
      pool = all.filter(function (c) { return (!o.kinds || o.kinds.indexOf(c.k) >= 0) && c.d >= lo && c.d <= o.lvl && (!o.numOnly || c.n); });
      if (!pool.length) pool = all.filter(function (c) { return (!o.kinds || o.kinds.indexOf(c.k) >= 0) && (!o.numOnly || c.n); });
    }
    var out = [], n = Math.min(o.n, pool.length), w = pool.map(weight), i, j;
    for (i = 0; i < n; i++) {
      var tot = 0; for (j = 0; j < w.length; j++) tot += w[j];
      var r = Math.random() * tot;
      for (j = 0; j < w.length; j++) { r -= w[j]; if (r <= 0) break; }
      if (j >= w.length) j = w.length - 1;
      out.push(pool[j]); pool.splice(j, 1); w.splice(j, 1);
    }
    return out;
  }

  /* ---------------- navigation ---------------- */
  function setTitle(t) { if (titleEl) titleEl.textContent = t; }
  function stopT() { if (tmr) { clearInterval(tmr); tmr = null; } }
  function nav(v, a) { stopT(); stack.push({ v: v, a: a }); render(); }
  function render() {
    var t = stack[stack.length - 1]; if (!t) { stack = [{ v: 'hub' }]; t = stack[0]; }
    (VIEWS[t.v] || VIEWS.hub)(t.a);
    window.scrollTo(0, 0);
    body.classList.toggle('tk-hide', !!cfg.hide);
  }
  function back() {
    stopT();
    if (S && !S.done && stack.length && stack[stack.length - 1].v === 'run' && S.i > 0) { saveSession(); }
    if (stack.length > 1) { stack.pop(); S = (stack[stack.length - 1].v === 'run') ? S : null; render(); return true; }
    return false;
  }
  function chips(items, cur, act) {
    return '<div class="catrow">' + items.map(function (it) {
      return '<button class="chip' + (String(it[0]) === String(cur) ? ' on' : '') + '" data-a="' + act + '|' + esc(it[0]) + '">' + esc(it[1]) + '</button>';
    }).join('') + '</div>';
  }
  function hideBtn() { return '<button class="chip' + (cfg.hide ? ' on' : '') + '" data-a="hide">' + (cfg.hide ? 'Answers hidden \u2014 tap to reveal' : 'Hide answers') + '</button>'; }
  function sec(h, p) { return p ? '<div class="tk-sec"><h3>' + esc(h) + '</h3><p>' + esc(p) + '</p></div>' : ''; }
  function row(k, v) { return v ? '<div><span class="tk-k">' + esc(k) + '</span><div>' + esc(v) + '</div></div>' : ''; }

  /* ---------------- views ---------------- */
  var VIEWS = {};
  var SVGH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
  var ICO = {
    numbers: SVGH + '<path d="M5 5l6 6M11 5l-6 6"/><path d="M14 8h6M14 17h6M17 14v6"/><path d="M5 17h6"/></svg>',
    fractions: SVGH + '<circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="M19 5L5 19"/></svg>',
    short: SVGH + '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    vedic: SVGH + '<path d="M6 5h12L10 12l8 7H6"/></svg>',
    formulas: SVGH + '<path d="M16 4h-6a3 3 0 0 0-3 3v10"/><path d="M5 12h8"/><path d="M14 17l5 3M19 17l-5 3"/></svg>',
    revise: SVGH + '<path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></svg>',
    speed: SVGH + '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/></svg>',
    notebook: SVGH + '<path d="M12 3l2.7 5.5 6 .9-4.4 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.3 9.4l6-.9z"/></svg>'
  };
  VIEWS.hub = function () {
    setTitle('Maths Toolkit');
    var att = 0, ok = 0, k; for (k in prog) { att += (prog[k].o || 0) + (prog[k].b || 0); ok += prog[k].o || 0; }
    var allc = buildCards(), mst = 0; allc.forEach(function (c) { var q = prog[c.id]; if (q && (q.o || 0) >= 3 && (q.o || 0) > (q.b || 0)) mst++; });
    var mastery = Math.round(mst / allc.length * 100);
    var tiles = [['numbers', '\u00D7', 'Number Memory', 'Tables, squares, cubes, roots, powers, primes'],
      ['fractions', '%', 'Percentage & Fraction Library', 'Conversions, recurring decimals, percent topics'],
      ['short', '\u26A1', 'Calculation Shortcuts', 'Multiplication, division, add, subtract, estimate'],
      ['vedic', '\u2211', 'Vedic Mathematics', 'Nikhilam, Urdhva, Ekadhikena and more'],
      ['formulas', '\u0192', 'Formula Book', D.fm.length + ' formulas in ' + D.ch.length + ' chapters'],
      ['revise', '\u21BB', 'Memorisation & Revision', 'Recall, flashcards, learn, random'],
      ['speed', '\u23F1', 'Speed Practice', 'Timed calculation drills'],
      ['notebook', '\u2605', 'Review Notebook', nb.length + ' saved items']];
    body.innerHTML = '<div class="tk-hero"><h2>Maths Toolkit</h2><p>Formulas, mental maths, Vedic methods and number memory. Works offline.</p>' +
      '<div class="tk-ring" style="--p:' + mastery + '"><b>' + mastery + '%</b><span>mastered</span></div><div class="tk-hs"><div><b>' + att + '</b>answers</div><div><b>' + (att ? Math.round(ok / att * 100) + '%' : '\u2013') + '</b>accuracy</div><div><b>' + nb.length + '</b>in notebook</div></div></div>' +
      '<button class="btn primary big" data-a="quick">\u26A1 Quick drill \u00B7 10 mixed</button><div class="tk-tiles">' + tiles.map(function (t) { return '<button class="tk-tile" data-a="go|' + t[0] + '"><span class="em">' + (ICO[t[0]] || t[1]) + '</span><b>' + esc(t[2]) + '</b><small>' + esc(t[3]) + '</small></button>'; }).join('') + '</div>' +
      '<button class="tk-row" data-a="go|stats"><span>Progress & backup<small>Accuracy, speed, weak topics, export and restore</small></span><span>\u203A</span></button>';
  };
  var NUMREF = [['tables', 'Multiplication tables 1\u201330', 'table'], ['squares', 'Squares 1\u2013100', 'square'], ['cubes', 'Cubes 1\u201330', 'cube'], ['sqrt', 'Square roots of perfect squares', 'root'],
    ['cbrt', 'Cube roots of perfect cubes', 'root'], ['powers', 'Powers of 2, 3, 5, 10 and more', 'pow'], ['fact', 'Factorials 0\u201315', 'fact'], ['primes', 'Prime numbers up to 200', 'prime'],
    ['divis', 'Divisibility rules 2\u201313', ''], ['last', 'Last-digit patterns', ''], ['ident', 'Common numerical identities', '']];
  VIEWS.numbers = function () {
    setTitle('Number Memory');
    body.innerHTML = '<div class="tk-list">' + NUMREF.map(function (r) { return '<button class="tk-row" data-a="go|numref|' + r[0] + '"><span>' + esc(r[1]) + '</span><span>\u203A</span></button>'; }).join('') + '</div>';
  };
  function grid(items) { return '<div class="tk-grid">' + items.map(function (it) { return '<div class="tk-cell"><b>' + esc(it[0]) + '</b><span class="tk-ans">' + esc(it[1]) + '</span></div>'; }).join('') + '</div>'; }
  VIEWS.numref = function (key) {
    var N = D.num, h = '', i, ref = null;
    NUMREF.forEach(function (r) { if (r[0] === key) ref = r; });
    setTitle(ref ? ref[1] : 'Numbers');
    h += '<div class="tk-bar">' + hideBtn();
    if (ref && ref[2]) h += '<button class="chip" data-a="drill|' + ref[2] + '">Practise this</button>';
    h += '</div>';
    if (key === 'tables') {
      var nn = []; for (i = 1; i <= 30; i++) nn.push([i, i]);
      h += chips(nn, tN, 'tn');
      h += grid(N.tables[tN - 1].map(function (v, m) { return [tN + ' \u00D7 ' + (m + 1), v]; }));
    } else if (key === 'squares') h += grid(N.sq.map(function (v, m) { return [(m + 1) + '\u00B2', v]; }));
    else if (key === 'cubes') h += grid(N.cu.map(function (v, m) { return [(m + 1) + '\u00B3', fmtN(v)]; }));
    else if (key === 'sqrt') h += grid(N.sq.map(function (v, m) { return ['\u221A' + v, m + 1]; }));
    else if (key === 'cbrt') h += grid(N.cu.map(function (v, m) { return ['\u221B' + fmtN(v), m + 1]; }));
    else if (key === 'powers') {
      h += chips(Object.keys(N.pow).map(function (b) { return [b, b]; }), tBase, 'pb');
      h += grid(N.pow[tBase].map(function (v, e) { return [tBase + '^' + (e + 1), fmtN(v)]; }));
      h += '<p class="tk-muted">Also remember: 2^10 = 1024, 3^5 = 243, 5^4 = 625, 10^n has n zeros.</p>';
    } else if (key === 'fact') h += grid(N.fact.map(function (v, m) { return [m + '!', fmtN(v)]; }));
    else if (key === 'primes') h += '<div class="tk-sec"><h3>' + N.primes.length + ' primes below 200</h3><p>' + N.primes.join(', ') + '</p></div><p class="tk-muted">Test a number up to 200 by dividing by 2, 3, 5, 7, 11, 13.</p>';
    else if (key === 'divis') h += '<div class="tk-list">' + N.div.map(function (r) { return '<div class="tk-sec"><h3>Divisible by ' + r.d + '</h3><p>' + esc(r.r) + '</p><p class="tk-muted">' + esc(r.eg) + '</p></div>'; }).join('') + '</div>';
    else if (key === 'last') h += '<table class="tk-table"><tr><th>Digit</th><th>Cycle of last digits (n = 1, 2, 3\u2026)</th><th>Length</th></tr>' + N.last.map(function (r) { return '<tr><td>' + r.d + '</td><td>' + r.c.join(', ') + '</td><td>' + r.c.length + '</td></tr>'; }).join('') + '</table>';
    else if (key === 'ident') h += '<div class="tk-list">' + N.ident.map(function (r) { return '<div class="tk-sec"><h3>' + esc(r.n) + '</h3><p><b>' + esc(r.e) + '</b></p>' + (r.eg ? '<p class="tk-muted">' + esc(r.eg) + '</p>' : '') + '</div>'; }).join('') + '</div>';
    body.innerHTML = h;
  };
  VIEWS.fractions = function () {
    setTitle('Percentage & Fraction Library');
    body.innerHTML = '<div class="tk-list"><button class="tk-row" data-a="go|frlist|imp"><span>Important fractions<small>1/2 to 1/16 with percent, decimal and shortcut</small></span><span>\u203A</span></button>' +
      '<button class="tk-row" data-a="go|frlist|all"><span>All fractions (denominators up to 20 and 25)<small>' + D.fr.length + ' values</small></span><span>\u203A</span></button>' +
      '<button class="tk-row" data-a="go|lessons|pc"><span>Percentage topics<small>Increase/decrease, successive change, comparison, profit and loss</small></span><span>\u203A</span></button>' +
      '<button class="tk-row" data-a="drill|frac"><span>Practise fraction \u2194 percent<small>Recall quiz</small></span><span>\u203A</span></button></div>';
  };
  VIEWS.frlist = function (which) {
    setTitle(which === 'imp' ? 'Important fractions' : 'All fractions');
    var list = D.fr.filter(function (f) { return which === 'all' || f.imp; });
    body.innerHTML = '<div class="tk-bar">' + hideBtn() + '</div><div class="tk-list">' + list.map(function (f) {
      return '<details class="tk-d"><summary><span><b>' + f.n + '/' + f.d + '</b></span><span><span class="tk-ans">' + esc(f.p) + '</span> &nbsp; <span class="tk-ans tk-muted">' + esc(f.dec) + '</span></span></summary><div class="tk-fb">' +
        row('Method', f.m) + row('Memory shortcut', f.t) + row('Worked example', f.x) + row('Recurring pattern', f.per ? 'Repeating block length ' + f.per + ' (shown in brackets)' : 'Terminating decimal') + '</div></details>';
    }).join('') + '</div>';
  };
  function lessonList(sec, title, groups) {
    setTitle(title);
    var all = sec === 'pc' ? D.pc : D.ls.filter(function (l) { return l.sec === sec; });
    var g = {}, order = []; all.forEach(function (l) { if (!g[l.grp]) { g[l.grp] = []; order.push(l.grp); } g[l.grp].push(l); });
    body.innerHTML = order.map(function (k) {
      return '<div class="tk-lbl">' + esc(k) + '</div><div class="tk-list">' + g[k].map(function (l) {
        return '<button class="tk-row" data-a="go|lesson|' + l.id + '"><span>' + esc(l.title) + '<small>' + esc(l.cond) + '</small></span><span>\u203A</span></button>';
      }).join('') + '</div>';
    }).join('') + '<div class="tk-bar"><button class="chip" data-a="drill|shortcut">Practise shortcut recall</button></div>';
  }
  VIEWS.short = function () { lessonList('short', 'Calculation Shortcuts'); };
  VIEWS.vedic = function () {
    lessonList('vedic', 'Vedic Mathematics');
    body.innerHTML += '<div class="tk-trap">Vedic methods are arithmetic techniques, not magic. Each lesson states when it applies. No method works for every problem.</div>';
  };
  VIEWS.lessons = function (sec) { lessonList(sec, sec === 'pc' ? 'Percentage topics' : 'Lessons'); };
  function findLesson(id) { var a = D.ls.concat(D.pc); for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; }
  VIEWS.lesson = function (id) {
    var l = findLesson(id); if (!l) { VIEWS.hub(); return; }
    setTitle(l.title);
    var h = '<div class="tk-sec"><h3>Ordinary method</h3><p>' + esc(l.ordinary) + '</p></div>' + sec('Shortcut', l.shortcut) + sec('When it applies', l.cond);
    h += '<div class="tk-sec"><h3>Worked examples</h3>' + l.ex.map(function (e) {
      return '<details class="tk-d" open><summary>' + esc(e.q) + '<span class="tk-ans on">= ' + esc(e.a) + '</span></summary><div class="tk-fb"><ol class="tk-steps">' + e.st.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div></details>';
    }).join('') + '</div>';
    h += '<div class="tk-trap">\u26A0 Limitations: ' + esc(l.lim) + '</div>';
    h += '<div class="tk-sec"><h3>Practice</h3>' + l.p.map(function (p) { return '<details class="tk-d"><summary>' + esc(p.q) + '</summary><div class="tk-fb"><b>' + esc(p.a) + '</b></div></details>'; }).join('');
    if (l.g && X.gen(l.g)) h += '<button class="btn primary" data-a="lgen|' + l.id + '">Try a random question</button><div id="tk-gq"></div>';
    h += '</div><div class="tk-bar"><button class="chip" data-a="nbs|sc:' + l.id + '">' + (nb.indexOf('sc:' + l.id) >= 0 ? '\u2605 In notebook' : '\u2606 Save to notebook') + '</button></div>';
    body.innerHTML = h;
  };
  function fmList() {
    var q = fq.trim().toLowerCase(), out = [];
    D.fm.forEach(function (f, i) {
      if (fch !== 'all' && f.ch !== fch) return;
      if (q && (f.n + ' ' + f.e + ' ' + chName(f.ch)).toLowerCase().indexOf(q) < 0) return;
      out.push('<details class="tk-fm"><summary><span>' + esc(f.n) + '</span><span class="tag">' + esc(chName(f.ch)) + '</span></summary><div class="tk-fb"><div class="tk-expr">' + esc(f.e) + '</div>' +
        row('Variables', f.v) + row('Applies when', f.c) + row('Standard method', f.s) + row('Shortcut', f.k) +
        '<div class="tk-ex"><span class="tk-k">Worked example</span><p>' + esc(f.x) + '</p><p><b class="tk-ans">' + esc(f.a) + '</b></p></div>' + row('Rearrangements', f.r) +
        (f.t ? '<div class="tk-trap">\u26A0 ' + esc(f.t) + '</div>' : '') +
        '<div class="tk-btns"><button class="chip" data-a="nbs|f:' + i + '">' + (nb.indexOf('f:' + i) >= 0 ? '\u2605 In notebook' : '\u2606 Notebook') + '</button><button class="chip" data-a="pyq|' + esc(chKw(f.ch)) + '">Practise PYQs</button></div></div></details>');
    });
    return out.length ? out.join('') : '<p class="tk-muted">No formula matches. Try a different word or chapter.</p>';
  }
  VIEWS.formulas = function () {
    setTitle('Formula Book');
    var items = [['all', 'All']].concat(D.ch.map(function (c) { return [c.id, c.n]; }));
    body.innerHTML = '<div class="search-wrap"><input id="tk-fs" type="search" placeholder="Search formula name or chapter\u2026" autocomplete="off" value="' + esc(fq) + '"></div>' + chips(items, fch, 'fch') +
      '<div class="tk-bar">' + hideBtn() + (fch !== 'all' ? '<button class="chip" data-a="pyq|' + esc(chKw(fch)) + '">Practise ' + esc(chName(fch)) + ' PYQs</button>' : '') + '</div><div class="tk-list" id="tk-flist">' + fmList() + '</div>';
  };
  function modeForm(kind) {
    var speed = kind === 'speed';
    var h = '';
    if (!speed) h += '<div class="tk-lbl">Mode</div>' + chips(MODES, cfg.mode, 'cm');
    h += '<div class="tk-lbl">Questions</div>' + chips([[5, '5'], [10, '10'], [20, '20'], [50, '50']], cfg.n, 'cn');
    h += '<div class="tk-lbl">Difficulty</div>' + chips(DIFF.map(function (d, i) { return [i + 1, d]; }), cfg.lvl, 'cl');
    h += '<div class="tk-lbl">Topic</div>' + chips(speed ? SCATS : CATS, speed ? cfg.scat : cfg.cat, speed ? 'cs' : 'cc');
    if (!speed) h += '<div class="tk-bar"><button class="chip' + (cfg.type ? ' on' : '') + '" data-a="ctype">Type numeric answers: ' + (cfg.type ? 'on' : 'off') + '</button></div>';
    h += '<button class="btn primary big" data-a="' + (speed ? 'startspeed' : 'start') + '">Start</button>';
    return h;
  }
  VIEWS.revise = function () {
    setTitle('Memorisation & Revision');
    body.innerHTML = modeForm('revise') + '<p class="tk-muted">Recall: hide the answer, try, reveal, mark remembered. Flashcards flip. Learn shows the answer first. Random revision favours items you forget.</p>' +
      '<div class="tk-bar"><button class="chip" data-a="go|numbers">Reference: Number Memory</button><button class="chip" data-a="go|formulas">Reference: Formula Book</button></div>';
  };
  VIEWS.speed = function () {
    setTitle('Speed Practice');
    body.innerHTML = modeForm('speed') + '<p class="tk-muted">Timed drills with numeric answers. Time per question: Basic 20 s, Easy 15 s, Medium 12 s, Hard 8 s, Advanced 6 s.</p>';
  };
  VIEWS.notebook = function () {
    setTitle('Review Notebook');
    buildCards();
    var items = nb.map(function (id) { return BYID[id]; }).filter(Boolean);
    var h = '<p class="tk-muted">Anything you forget is saved here automatically. Star items yourself too.</p>';
    if (items.length) h += '<div class="tk-bar"><button class="btn primary" data-a="nbdrill">Practise notebook (' + items.length + ')</button><button class="chip" data-a="nbclear">Clear all</button></div>' + hideBtn();
    else h += '<p class="tk-muted">Your notebook is empty.</p>';
    h += '<div class="tk-list">' + items.map(function (c) {
      return '<details class="tk-d"><summary><span>' + esc(c.q) + '</span><span class="tag">' + esc(KL[c.k]) + '</span></summary><div class="tk-fb"><b class="tk-ans">' + esc(c.a) + '</b>' + (c.h ? '<span class="tk-muted">' + esc(c.h) + '</span>' : '') +
        '<div class="tk-btns"><button class="chip" data-a="nbs|' + esc(c.id) + '">Remove</button></div></div></details>';
    }).join('') + '</div>';
    body.innerHTML = h;
  };
  VIEWS.stats = function () {
    setTitle('Progress & backup'); buildCards();
    var tot = 0, ok = 0, msR = 0, nR = 0, msC = 0, nC = 0, byK = {}, weak = [], missed = [], id, c, p;
    for (id in prog) {
      c = BYID[id]; if (!c) continue; p = prog[id];
      var a = (p.o || 0) + (p.b || 0); tot += a; ok += p.o || 0;
      if (c.n) { msC += p.ms || 0; nC += p.n || 0; } else { msR += p.ms || 0; nR += p.n || 0; }
      var k = byK[c.k] || (byK[c.k] = { a: 0, o: 0 }); k.a += a; k.o += p.o || 0;
      if ((p.b || 0) > 0) weak.push([c, (p.b || 0) - (p.o || 0), p]);
      if (c.k === 'shortcut' && (p.b || 0) > 0) missed.push(c);
    }
    weak.sort(function (x, y) { return y[1] - x[1]; });
    function avg(ms, n) { return n ? (ms / n / 1000).toFixed(1) + ' s' : '\u2013'; }
    var h = '<div class="tk-hero"><h2>' + tot + ' answers</h2><p>Formula and memory progress is kept separately from PYQ progress.</p><div class="tk-hs"><div><b>' + (tot ? Math.round(ok / tot * 100) + '%' : '\u2013') + '</b>accuracy</div><div><b>' + avg(msR, nR) + '</b>recall speed</div><div><b>' + avg(msC, nC) + '</b>calculation speed</div></div></div>';
    h += '<div class="tk-sec"><h3>Accuracy by topic</h3>' + (Object.keys(byK).length ? '<table class="tk-table">' + Object.keys(byK).map(function (k2) { return '<tr><td>' + esc(KL[k2] || k2) + '</td><td>' + byK[k2].a + ' answers</td><td>' + Math.round(byK[k2].o / byK[k2].a * 100) + '%</td></tr>'; }).join('') + '</table>' : '<p class="tk-muted">No data yet.</p>') + '</div>';
    h += '<div class="tk-sec"><h3>Frequently forgotten</h3>' + (weak.length ? weak.slice(0, 8).map(function (w) { return '<p>' + esc(w[0].q) + ' <span class="tk-muted">missed ' + (w[2].b || 0) + '\u00D7</span></p>'; }).join('') : '<p class="tk-muted">Nothing yet.</p>') + '</div>';
    h += '<div class="tk-sec"><h3>Missed shortcuts</h3>' + (missed.length ? missed.slice(0, 8).map(function (m) { return '<p>' + esc(m.q.replace(' \u2014 state the method', '')) + '</p>'; }).join('') : '<p class="tk-muted">None.</p>') + '</div>';
    h += '<div class="tk-sec"><h3>Recent sessions</h3>' + (sess.length ? sess.slice(-8).reverse().map(function (s) { return '<p>' + new Date(s.t).toLocaleDateString() + ' \u00B7 ' + esc(s.m) + ' \u00B7 ' + s.ok + '/' + s.n + ' \u00B7 ' + (s.avg ? (s.avg / 1000).toFixed(1) + ' s avg' : '') + '</p>'; }).join('') : '<p class="tk-muted">No sessions yet.</p>') + '</div>';
    h += '<div class="tk-sec"><h3>Backup</h3><p class="tk-muted">Saves all Maths Toolkit progress (not PYQ progress) to a file.</p><div class="tk-btns"><button class="chip" data-a="export">Export</button><button class="chip" data-a="import">Import</button><button class="chip" data-a="reset">Reset toolkit progress</button></div><input type="file" id="tk-file" accept=".json,application/json" class="hidden"></div>';
    body.innerHTML = h;
  };

  /* ---------------- sessions ---------------- */
  function startSession(o) {
    buildCards();
    var list = pick(o);
    if (!list.length) { toast('No items for this selection'); return; }
    S = { mode: o.mode, list: list, i: 0, ok: 0, bad: 0, ms: 0, nAns: 0, wrong: [], t0: Date.now(), o: o, done: false, ans: false, cs: 0, dl: 0 };
    nav('run');
  }
  function limFor() { return LIM[(S.o.lvl || 3) - 1] || 12; }
  VIEWS.run = function () {
    if (!S) { VIEWS.hub(); return; }
    if (S.done) { renderSummary(); return; }
    stopT();
    var c = S.list[S.i], long = c.q.length > 22, h;
    S.ans = false; S.cs = Date.now();
    setTitle((S.o.mode === 'timed' ? 'Speed' : (MODES.filter(function (m) { return m[0] === S.mode; })[0] || ['', 'Session'])[1]) + ' ' + (S.i + 1) + '/' + S.list.length);
    h = '<div class="tk-prog"><i style="width:' + (S.i / S.list.length * 100) + '%"></i></div><div class="tk-top"><span class="tag">' + esc(KL[c.k]) + '</span><span class="tag src">' + DIFF[c.d - 1] + '</span><span class="tk-clock" id="tk-clock"></span>' +
      '<button class="chip" data-a="nbc">' + (nb.indexOf(c.id) >= 0 ? '\u2605 Saved' : '\u2606 Save') + '</button></div>';
    h += '<div class="tk-q' + (long ? ' long' : '') + '">' + esc(c.q) + '</div><div id="tk-act">';
    if (S.mode === 'learn') h += '<div class="tk-a' + (c.a.length > 24 ? ' long' : '') + '">' + esc(c.a) + '</div>' + (c.h ? '<p class="tk-muted">' + esc(c.h) + '</p>' : '') + '<button class="btn primary big" data-a="learnnext">Next</button>';
    else if (S.mode === 'flash') h += '<button class="tk-flip" data-a="flip">Tap to flip</button>';
    else if (c.n && (cfg.type || S.mode === 'timed')) h += '<input class="tk-in" id="tk-in" inputmode="decimal" autocomplete="off" placeholder="Type the answer" data-id="x"><div class="tk-btns" style="margin-top:10px"><button class="btn primary" data-a="chk">Check</button><button class="btn ghost" data-a="giveup">Show answer</button></div>';
    else h += '<button class="btn primary big" data-a="reveal">Show answer</button>';
    h += '</div>';
    body.innerHTML = h;
    var inp = $('#tk-in'); if (inp) inp.focus();
    if (S.mode === 'timed') {
      S.dl = Date.now() + limFor() * 1000; paintClock();
      tmr = setInterval(function () { if (!S || S.ans) { stopT(); return; } if (Date.now() >= S.dl) { stopT(); answer(false, null, true); } else paintClock(); }, 200);
    }
  };
  function paintClock() { var el = $('#tk-clock'); if (el && S) el.textContent = Math.max(0, Math.ceil((S.dl - Date.now()) / 1000)) + ' s'; }
  function answer(ok, user, timeout) {
    if (!S || S.ans) return;
    if (!$('#tk-act')) { stopT(); return; }
    S.ans = true; stopT();
    var c = S.list[S.i], ms = Date.now() - S.cs;
    rec(c, ok, ms); S.nAns++; S.ms += ms;
    if (ok) S.ok++; else { S.bad++; S.wrong.push(c.id); }
    S.streak = ok ? (S.streak || 0) + 1 : 0;
    var last = S.i >= S.list.length - 1;
    var act = $('#tk-act');
    act.innerHTML = '<div class="tk-a' + (ok ? '' : ' bad') + (c.a.length > 24 ? ' long' : '') + '">' + (ok ? '\u2713 Correct' + (S.streak >= 3 ? ' \u00B7 \uD83D\uDD25 ' + S.streak + ' in a row' : '') + ' \u2014 ' : (timeout ? 'Time up \u2014 ' : '\u2717 Answer: ')) + esc(c.a) + '</div>' +
      (user != null && !ok ? '<p class="tk-muted">Your answer: ' + esc(user) + '</p>' : '') + (c.h ? '<p class="tk-muted">' + esc(c.h) + '</p>' : '') +
      '<button class="btn primary big" id="tk-next" data-a="next">' + (last ? 'Finish' : 'Next') + '</button>';
    var nx = $('#tk-next'); if (nx) nx.focus();
  }
  function nextCard() {
    if (!S) return;
    S.i++;
    if (S.i >= S.list.length) { finish(); return; }
    render();
  }
  function saveSession() {
    if (!S || S.saved || !S.nAns) return;
    S.saved = true;
    sess.push({ t: Date.now(), m: S.o.mode, n: S.nAns, ok: S.ok, avg: S.nAns ? Math.round(S.ms / S.nAns) : 0 });
    sess = sess.slice(-60); sdb('sess', sess);
  }
  function finish() { S.done = true; saveSession(); fx('done'); render(); }
  function renderSummary() {
    setTitle('Session complete'); stopT();
    var n = S.nAns, h = '<div class="tk-score"><span class="tk-cu" data-to="' + S.ok + '">' + S.ok + '</span>/' + (S.mode === 'learn' ? S.list.length : n) + '</div>';
    if (S.mode === 'learn') h = '<div class="tk-score">' + S.list.length + ' reviewed</div>';
    h += '<p class="tk-muted" style="text-align:center">' + (n ? 'Accuracy ' + Math.round(S.ok / n * 100) + '% \u00B7 average ' + (S.ms / n / 1000).toFixed(1) + ' s per answer' : 'Learning session') + '</p>';
    if (S.wrong.length) h += '<div class="tk-sec"><h3>To revise</h3>' + S.wrong.map(function (id) { var c = BYID[id]; return c ? '<p>' + esc(c.q) + ' = <b>' + esc(c.a) + '</b></p>' : ''; }).join('') + '</div>';
    h += '<div class="tk-btns">' + (S.wrong.length ? '<button class="btn primary" data-a="redo">Practise mistakes</button>' : '') + '<button class="btn ghost" data-a="again">New session</button></div>';
    body.innerHTML = h;
    if (window.QBFX) { var cu = $('.tk-cu'); if (cu) window.QBFX.countUp(cu, cu.getAttribute('data-to')); if (n && S.ok / n >= 0.8) window.QBFX.confetti(); }
  }

  /* ---------------- actions ---------------- */
  function parseNum(s) { s = String(s).replace(/[,\s]/g, ''); if (s === '' || isNaN(Number(s))) return null; return Number(s); }
  function exportBackup() {
    var o = {}, i, k;
    try { for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (k.indexOf(NS) === 0) o[k] = localStorage.getItem(k); } } catch (e) {}
    var txt = JSON.stringify({ app: 'qb-toolkit', v: 1, at: new Date().toISOString(), data: o });
    var name = 'qb-toolkit-backup-' + new Date().toISOString().slice(0, 10) + '.json';
    try {
      var f = new File([txt], name, { type: 'application/json' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f], title: name }).catch(function () {}); return; }
    } catch (e) {}
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'application/json' })); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    toast('Backup saved');
  }
  function reloadState() { prog = ldb('prog', {}); nb = ldb('nb', []); sess = ldb('sess', []); cfg = ldb('cfg', cfg); }
  function importBackup(file) {
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var j = JSON.parse(fr.result);
        if (!j || j.app !== 'qb-toolkit' || !j.data) throw new Error('bad');
        for (var k in j.data) if (k.indexOf(NS) === 0) localStorage.setItem(k, j.data[k]);
        reloadState(); toast('Toolkit progress restored'); render();
      } catch (e) { toast('Not a valid toolkit backup'); }
    };
    fr.readAsText(file);
  }
  function drill(kind) {
    var kinds = KIND_OF[kind] || [kind];
    startSession({ mode: 'recall', kinds: kinds, lvl: 5, n: 10 });
  }
  function A(name, arg, el) {
    var parts = (arg || '').split('|');
    switch (name) {
      case 'go': nav(parts[0], parts[1]); break;
      case 'hide': cfg.hide = !cfg.hide; sdb('cfg', cfg); render(); break;
      case 'tn': tN = Number(parts[0]); render(); break;
      case 'pb': tBase = parts[0]; render(); break;
      case 'drill': drill(parts[0]); break;
      case 'pyq': if (Q.openTests) Q.openTests(parts[0]); break;
      case 'fch': fch = parts[0]; render(); break;
      case 'cm': cfg.mode = parts[0]; sdb('cfg', cfg); render(); break;
      case 'cn': cfg.n = Number(parts[0]); sdb('cfg', cfg); render(); break;
      case 'cl': cfg.lvl = Number(parts[0]); sdb('cfg', cfg); render(); break;
      case 'cc': cfg.cat = parts[0]; sdb('cfg', cfg); render(); break;
      case 'cs': cfg.scat = parts[0]; sdb('cfg', cfg); render(); break;
      case 'ctype': cfg.type = !cfg.type; sdb('cfg', cfg); render(); break;
      case 'quick': startSession({ mode: 'recall', kinds: KIND_OF.mix, lvl: cfg.lvl, n: 10 }); break;
      case 'start': startSession({ mode: cfg.mode, kinds: KIND_OF[cfg.cat], lvl: cfg.lvl, n: cfg.n }); break;
      case 'startspeed': startSession({ mode: 'timed', kinds: KIND_OF[cfg.scat], lvl: cfg.lvl, n: cfg.n, numOnly: true }); break;
      case 'learnnext': if (S) { var lc = S.list[S.i]; var lp = prog[lc.id] || (prog[lc.id] = { o: 0, b: 0, ms: 0, n: 0 }); lp.s = (lp.s || 0) + 1; sdb('prog', prog); S.nAns += 0; nextCard(); } break;
      case 'flip': if (S && !S.ans) { S.rms = Date.now() - S.cs; var fc = S.list[S.i]; $('#tk-act').innerHTML = '<div class="tk-a' + (fc.a.length > 24 ? ' long' : '') + '">' + esc(fc.a) + '</div>' + (fc.h ? '<p class="tk-muted">' + esc(fc.h) + '</p>' : '') + '<div class="tk-btns" style="margin-top:10px"><button class="btn ghost" data-a="rem|0">\u2717 Forgot</button><button class="btn primary" data-a="rem|1">\u2713 Remembered</button></div>'; } break;
      case 'reveal': if (S && !S.ans) { S.rms = Date.now() - S.cs; var rc = S.list[S.i]; $('#tk-act').innerHTML = '<div class="tk-a' + (rc.a.length > 24 ? ' long' : '') + '">' + esc(rc.a) + '</div>' + (rc.h ? '<p class="tk-muted">' + esc(rc.h) + '</p>' : '') + '<div class="tk-btns" style="margin-top:10px"><button class="btn ghost" data-a="rem|0">\u2717 Forgot</button><button class="btn primary" data-a="rem|1">\u2713 Remembered</button></div>'; } break;
      case 'rem': if (S && !S.ans) { var okk = parts[0] === '1'; var cc = S.list[S.i]; rec(cc, okk, S.rms || (Date.now() - S.cs)); S.ans = true; S.nAns++; S.ms += (S.rms || 0); S.rms = 0; if (okk) S.ok++; else { S.bad++; S.wrong.push(cc.id); } S.streak = okk ? (S.streak || 0) + 1 : 0; if (okk && S.streak >= 3 && S.streak % 3 === 0) fx('streak'); nextCard(); } break;
      case 'chk': if (S && !S.ans) { var inp = $('#tk-in'), v = parseNum(inp ? inp.value : ''); if (v === null) { toast('Type a number'); break; } var cur = S.list[S.i]; answer(v === cur.v, inp.value, false); } break;
      case 'giveup': answer(false, null, false); break;
      case 'next': nextCard(); break;
      case 'nbc': if (S) { nbToggle(S.list[S.i].id); el.textContent = nb.indexOf(S.list[S.i].id) >= 0 ? '\u2605 Saved' : '\u2606 Save'; } break;
      case 'nbs': nbToggle(parts[0]); render(); break;
      case 'nbdrill': startSession({ mode: 'recall', ids: nb.slice(), n: 50, lvl: 5 }); break;
      case 'nbclear': if (confirm('Clear the whole notebook?')) { nb = []; sdb('nb', nb); render(); } break;
      case 'redo': var ids = S.wrong.slice(); S = null; stack.pop(); startSession({ mode: 'recall', ids: ids, n: 50, lvl: 5 }); break;
      case 'again': S = null; stack.pop(); render(); break;
      case 'export': exportBackup(); break;
      case 'import': var f = $('#tk-file'); if (f) f.click(); break;
      case 'reset': if (confirm('Erase all Maths Toolkit progress? PYQ progress is not affected.')) { ['prog', 'nb', 'sess'].forEach(function (k) { try { localStorage.removeItem(NS + k); } catch (e) {} }); reloadState(); prog = {}; nb = []; sess = []; toast('Toolkit progress reset'); render(); } break;
      case 'lgen': var L = findLesson(parts[0]); var q = L && X.gen(L.g); if (q) { GQ[L.id] = q; GQ[L.id].t0 = Date.now(); $('#tk-gq').innerHTML = '<div class="tk-q">' + esc(q.q) + '</div><input class="tk-in" id="tk-gin" data-id="' + L.id + '" inputmode="decimal" autocomplete="off" placeholder="Answer"><div class="tk-btns" style="margin-top:8px"><button class="btn primary" data-a="lchk|' + L.id + '">Check</button><button class="btn ghost" data-a="lgen|' + L.id + '">New question</button></div><div id="tk-gfb"></div>'; $('#tk-gin').focus(); } break;
      case 'lchk': var g = GQ[parts[0]], gi = $('#tk-gin'); if (g && gi) { var gv = parseNum(gi.value); if (gv === null) { toast('Type a number'); break; } var gok = gv === g.a; buildCards(); var lcard = BYID['sc:' + parts[0]]; if (lcard) rec(lcard, gok, Date.now() - g.t0); $('#tk-gfb').innerHTML = '<div class="tk-a' + (gok ? '' : ' bad') + '">' + (gok ? '\u2713 Correct' : '\u2717 Answer: ' + g.a) + '</div>'; } break;
    }
  }
  function nbToggle(id) {
    var i = nb.indexOf(id);
    if (i >= 0) nb.splice(i, 1); else nb.push(id);
    sdb('nb', nb);
    toast(i >= 0 ? 'Removed from notebook' : 'Saved to notebook');
  }

  /* ---------------- init ---------------- */
  function init() {
    body = $('#tk-body'); titleEl = $('#tk-title');
    body.addEventListener('click', function (e) {
      var t = e.target.closest('[data-a]');
      if (!t) { var an = e.target.closest('.tk-ans'); if (an && cfg.hide) { an.classList.toggle('on'); } return; }
      var a = t.getAttribute('data-a'), i = a.indexOf('|');
      if (!/^(chk|rem|reveal|flip|giveup)/.test(a)) fx('tap');
      A(i < 0 ? a : a.slice(0, i), i < 0 ? '' : a.slice(i + 1), t);
    });
    body.addEventListener('input', function (e) { if (e.target.id === 'tk-fs') { fq = e.target.value; $('#tk-flist').innerHTML = fmList(); } });
    body.addEventListener('change', function (e) { if (e.target.id === 'tk-file' && e.target.files && e.target.files[0]) importBackup(e.target.files[0]); });
    body.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      if (e.target.id === 'tk-in') A('chk', '', null);
      else if (e.target.id === 'tk-gin') A('lchk', e.target.getAttribute('data-id'), null);
    });
    $('#tk-back').addEventListener('click', function () { if (!back() && Q.home) Q.home(); });
  }
  window.TK = {
    open: function (deep) { if (!body) init(); if (!stack.length) stack = [{ v: 'hub' }]; if (deep) { stack = [{ v: 'hub' }, { v: deep }]; } render(); },
    back: function () { return back(); },
    version: D.v
  };
})();
