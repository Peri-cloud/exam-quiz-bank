/* Stable test/question keys. Saved progress uses permanent test IDs (e.g. "t3fa91c2b:17"); the running app still uses "tid:no" internally.
   Old saves ("12:17") are read through BANK.lo, the frozen original order, so they keep pointing at the same questions forever. */
(function (root, factory) {
  var m = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = m; else root.QBIds = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var NAMES = { perQ: 'o', bookmarks: 'a', review: 'a', lastPractice: 'l', partBy: 't' };
  function create(B) {
    var M = B.m || [], LO = B.lo || [], idx = {}, orph = {};
    M.forEach(function (m, tid) { if (m[6]) idx[m[6]] = tid; });
    function split(k) { k = String(k); var p = k.indexOf(':'); return p < 0 ? [k, ''] : [k.slice(0, p), k.slice(p)]; }
    function isNum(h) { return /^\d+$/.test(h); }
    function tidOf(h) {
      if (isNum(h)) { if (LO.length) { var s = LO[+h]; return s === undefined ? undefined : idx[s]; } return M[+h] ? +h : undefined; }
      return idx[h];
    }
    function sidOf(h) { if (isNum(h)) return LO.length ? LO[+h] : (M[+h] && M[+h][6]); return h; }
    function keyIn(k) { var p = split(k), t = tidOf(p[0]); return t === undefined ? null : t + p[1]; }
    function keyOut(k) { var p = split(k), s = M[+p[0]] && M[+p[0]][6]; return s ? s + p[1] : null; }
    function inV(name, val) {
      var kind = NAMES[name]; if (!kind || val == null) return val;
      var o, i, k, nk, t;
      if (kind === 'o') { o = {}; orph[name] = {}; for (k in val) { nk = keyIn(k); if (nk === null) orph[name][k] = val[k]; else o[nk] = val[k]; } return o; }
      if (kind === 'a') { o = []; orph[name] = []; val.forEach(function (x) { nk = keyIn(x); if (nk === null) orph[name].push(x); else o.push(nk); }); return o; }
      if (kind === 't') { o = {}; orph[name] = {}; for (k in val) { t = tidOf(k); if (t === undefined) orph[name][k] = val[k]; else o[t] = val[k]; } return o; }
      if (val.tid == null) return val;
      t = tidOf(String(val.tid)); if (t === undefined) return null;
      var ids = (val.ids || []).map(keyIn).filter(function (x) { return x !== null; });
      if (!ids.length) return null;
      return { tid: t, ids: ids, idx: Math.max(0, Math.min(val.idx || 0, ids.length - 1)) };
    }
    function outV(name, val) {
      var kind = NAMES[name]; if (!kind || val == null) return val;
      var o, k, nk, s, ex = orph[name];
      if (kind === 'o') { o = {}; for (k in val) { nk = keyOut(k); if (nk !== null) o[nk] = val[k]; } if (ex) for (k in ex) if (!(k in o)) o[k] = ex[k]; return o; }
      if (kind === 'a') { o = []; val.forEach(function (x) { nk = keyOut(x); if (nk !== null) o.push(nk); }); if (ex) ex.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
      if (kind === 't') { o = {}; for (k in val) { s = M[+k] && M[+k][6]; if (s) o[s] = val[k]; } if (ex) for (k in ex) if (!(k in o)) o[k] = ex[k]; return o; }
      if (val.tid == null) return val;
      s = M[+val.tid] && M[+val.tid][6]; if (!s) return null;
      return { tid: s, ids: (val.ids || []).map(keyOut).filter(function (x) { return x !== null; }), idx: val.idx || 0 };
    }
    function hasLegacy(name, val) {
      var kind = NAMES[name]; if (!kind || val == null) return false;
      if (kind === 'o') return Object.keys(val).some(function (k) { return isNum(split(k)[0]); });
      if (kind === 'a') return val.some(function (k) { return isNum(split(k)[0]); });
      if (kind === 't') return Object.keys(val).some(isNum);
      return val.tid != null && isNum(String(val.tid));
    }
    /* store-format -> store-format: converts any old numeric keys to permanent IDs (used before merging with cloud data) */
    function normStore(name, str) {
      var kind = NAMES[name]; if (!kind || kind === 'l' || typeof str !== 'string') return str;
      var v; try { v = JSON.parse(str); } catch (e) { return str; }
      function fix(k) { var p = split(k), s = isNum(p[0]) ? sidOf(p[0]) : p[0]; return s ? s + p[1] : k; }
      var o, k;
      if (kind === 'o') { o = {}; for (k in v) o[fix(k)] = v[k]; }
      else if (kind === 'a') { o = []; v.forEach(function (x) { var f = fix(x); if (o.indexOf(f) < 0) o.push(f); }); }
      else { o = {}; for (k in v) o[isNum(k) ? (sidOf(k) || k) : k] = v[k]; }
      return JSON.stringify(o);
    }
    return { 'in': inV, out: outV, hasLegacy: hasLegacy, normStore: normStore, keyIn: keyIn, keyOut: keyOut, tidOf: tidOf, names: Object.keys(NAMES) };
  }
  var inst = null;
  function I() { return inst || (inst = create((typeof window !== 'undefined' && window.BANK) || { m: [] })); }
  return {
    create: create,
    'in': function (n, v) { return I()['in'](n, v); }, out: function (n, v) { return I().out(n, v); },
    hasLegacy: function (n, v) { return I().hasLegacy(n, v); }, normStore: function (n, s) { return I().normStore(n, s); }, names: Object.keys(NAMES)
  };
});
