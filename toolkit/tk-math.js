/* Maths Toolkit - pure arithmetic techniques (no DOM). Used by the app and by CI tests. */
(function (root, factory) {
  var m = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = m; else root.TKM = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var M = {};
  function digits(n) { return String(n).split('').map(Number).reverse(); }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  M.digits = digits;
  M.times11 = function (n) {
    var d = digits(n), out = [], carry = 0;
    for (var i = 0; i <= d.length; i++) {
      var s = (i < d.length ? d[i] : 0) + (i > 0 ? d[i - 1] : 0) + carry;
      out.push(s % 10); carry = Math.floor(s / 10);
    }
    if (carry) out.push(carry);
    while (out.length > 1 && out[out.length - 1] === 0) out.pop();
    return Number(out.reverse().join(''));
  };
  M.mulk = function (k, n) {
    switch (k) {
      case 5: return n * 10 / 2;
      case 9: return n * 10 - n;
      case 11: return M.times11(n);
      case 15: return n * 10 + n * 10 / 2;
      case 25: return n * 100 / 4;
      case 50: return n * 100 / 2;
      case 75: return n * 3 / 4 * 100;
      case 99: return n * 100 - n;
      case 125: return n * 1000 / 8;
    }
    return n * k;
  };
  M.near = function (a, b, base) { var d1 = a - base, d2 = b - base; return (a + d2) * base + d1 * d2; };
  M.sq5 = function (n) { var k = (n - 5) / 10; return k * (k + 1) * 100 + 25; };
  M.dsq = function (a, b) { var m = (a + b) / 2, d = Math.abs(b - a) / 2; return m * m - d * d; };
  M.tens10 = function (a, b) { var x = Math.floor(a / 10); return x * (x + 1) * 100 + (a % 10) * (b % 10); };
  M.urdhva = function (a, b) {
    var A = digits(a), B = digits(b), c = [], i, j, r = 0;
    for (i = 0; i < A.length + B.length - 1; i++) c.push(0);
    for (i = 0; i < A.length; i++) for (j = 0; j < B.length; j++) c[i + j] += A[i] * B[j];
    for (i = 0; i < c.length; i++) r += c[i] * Math.pow(10, i);
    return r;
  };
  M.ekan = function (n) { return (n - 1) * 100 + (100 - n); };
  M.sq2 = function (n) { var a = Math.floor(n / 10), b = n % 10; return a * a * 100 + 2 * a * b * 10 + b * b; };
  M.sqrtPS = function (n) {
    var q = Math.floor(n / 100), t = Math.floor(Math.sqrt(q)), u = n % 10;
    var cand = { 0: [0], 1: [1, 9], 4: [2, 8], 5: [5], 6: [4, 6], 9: [3, 7] }[u];
    if (!cand) return null;
    var c = cand.length === 1 ? cand[0] : (n < Math.pow(t * 10 + 5, 2) ? cand[0] : cand[1]);
    return t * 10 + c;
  };
  M.cbrtPS = function (n) {
    var inv = { 0: 0, 1: 1, 8: 2, 7: 3, 4: 4, 5: 5, 6: 6, 3: 7, 2: 8, 9: 9 };
    var q = Math.floor(n / 1000), t = 0;
    while (Math.pow(t + 1, 3) <= q) t++;
    return t * 10 + inv[n % 10];
  };
  M.gen = function (key) {
    var p = String(key || '').split(':'), t = p[0], a, b, n, m, d, x, u;
    if (t === 'near') {
      var base = Number(p[1]) || 100, span = base === 10 ? 4 : Math.round(base * 0.12);
      do { a = base + ri(-span, span); b = base + ri(-span, span); } while ((a === base && b === base) || a < 1 || b < 1);
      return { q: a + ' \u00D7 ' + b, a: a * b };
    }
    if (t === 'mulk') { var k = Number(p[1]); n = ri(12, 99); return { q: n + ' \u00D7 ' + k, a: n * k }; }
    if (t === 'sq5') { n = 10 * ri(1, 19) + 5; return { q: n + '\u00B2', a: n * n }; }
    if (t === 'dsq') { m = ri(20, 100); d = ri(1, 9); return { q: (m - d) + ' \u00D7 ' + (m + d), a: (m - d) * (m + d) }; }
    if (t === 'tens10') { x = ri(1, 9); u = ri(1, 9); a = 10 * x + u; b = 10 * x + 10 - u; return { q: a + ' \u00D7 ' + b, a: a * b }; }
    if (t === 'urd2') { a = ri(11, 99); b = ri(11, 99); return { q: a + ' \u00D7 ' + b, a: a * b }; }
    if (t === 'urd3') { a = ri(101, 299); b = ri(101, 299); return { q: a + ' \u00D7 ' + b, a: a * b }; }
    if (t === 'ekan') { n = ri(11, 99); return { q: n + ' \u00D7 99', a: n * 99 }; }
    if (t === 'sq2') { n = ri(11, 99); return { q: n + '\u00B2', a: n * n }; }
    if (t === 'sqrt') { n = ri(11, 99); return { q: '\u221A' + (n * n), a: n }; }
    return null;
  };
  return M;
});
