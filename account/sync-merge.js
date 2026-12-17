/* Pure merge logic for progress sync (no DOM). Tested in CI. */
(function (root, factory) {
  var m = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = m; else root.QBMerge = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  function J(s) { try { return JSON.parse(s); } catch (e) { return undefined; } }
  function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function union(a, b) { var out = (a || []).slice(); (b || []).forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); }); return out; }
  function cnt(p) { return p ? (p.o || 0) + (p.b || 0) : 0; }
  var ARR = { sqx_bookmarks: 1, sqx_review: 1, qbtk_nb: 1, sqx_recentQ: 1 };
  /* local, remote: {key: jsonString}. preferRemote decides conflicts on plain values. */
  function merge(local, remote, preferRemote) {
    var out = {}, keys = {}, k;
    Object.keys(local || {}).forEach(function (x) { keys[x] = 1; });
    Object.keys(remote || {}).forEach(function (x) { keys[x] = 1; });
    for (k in keys) {
      var L = local && local[k], Rr = remote && remote[k];
      if (L === undefined) { out[k] = Rr; continue; }
      if (Rr === undefined || L === Rr) { out[k] = L; continue; }
      var l = J(L), r = J(Rr), v;
      if (l === undefined || r === undefined) { out[k] = preferRemote ? Rr : L; continue; }
      if (ARR[k] && Array.isArray(l) && Array.isArray(r)) v = union(l, r);
      else if (k === 'sqx_perQ' && isObj(l) && isObj(r)) {
        v = {}; Object.keys(r).forEach(function (q) { v[q] = r[q]; }); Object.keys(l).forEach(function (q) { if (!(q in v) || !preferRemote) v[q] = l[q]; });
      } else if (k === 'sqx_daily' && isObj(l) && isObj(r)) {
        v = { streak: Math.max(l.streak || 0, r.streak || 0), best: Math.max(l.best || 0, r.best || 0), last: (l.last || '') > (r.last || '') ? l.last : r.last, hist: {} };
        var h; for (h in (r.hist || {})) v.hist[h] = r.hist[h];
        for (h in (l.hist || {})) { var a = v.hist[h]; if (!a || (l.hist[h][0] > a[0])) v.hist[h] = l.hist[h]; }
      } else if (k === 'qbtk_prog' && isObj(l) && isObj(r)) {
        v = {}; Object.keys(r).forEach(function (q) { v[q] = r[q]; });
        Object.keys(l).forEach(function (q) { if (!v[q] || cnt(l[q]) >= cnt(v[q])) v[q] = l[q]; });
      } else if (k === 'qbtk_sess' && Array.isArray(l) && Array.isArray(r)) {
        var seen = {}; v = l.concat(r).filter(function (s) { var id = s && s.t; if (seen[id]) return false; seen[id] = 1; return true; })
          .sort(function (x, y) { return (x.t || 0) - (y.t || 0); }).slice(-60);
      } else v = preferRemote ? r : l;
      out[k] = JSON.stringify(v);
    }
    return out;
  }
  function same(a, b) {
    var ka = Object.keys(a), kb = Object.keys(b); if (ka.length !== kb.length) return false;
    return ka.every(function (k) { return a[k] === b[k]; });
  }
  return { merge: merge, same: same };
});
