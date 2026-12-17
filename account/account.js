/* Optional account + progress sync (Supabase REST, no library). The app works fully without signing in. */
(function () {
  'use strict';
  var CFG = window.QB_CFG, MG = window.QBMerge;
  if (!CFG || !MG) return;
  var SK = 'qbauth', MK = 'qbauth_meta';
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function toast(m) { if (window.QB && QB.toast) QB.toast(m); }
  function lget(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  var sess = lget(SK, null), meta = lget(MK, null) || { dev: Math.random().toString(36).slice(2, 10), lastPush: 0, lastHash: '' };
  lset(MK, meta);
  var busy = false, mode = 'in', ov, box;

  /* ---------- http ---------- */
  function hdr(tok, extra) {
    var h = { apikey: CFG.key, 'Content-Type': 'application/json' };
    if (tok) h.Authorization = 'Bearer ' + tok;
    for (var k in (extra || {})) h[k] = extra[k];
    return h;
  }
  function call(path, opt) {
    return fetch(CFG.url + path, opt).then(function (r) {
      return r.text().then(function (t) {
        var j = null; try { j = t ? JSON.parse(t) : null; } catch (e) {}
        if (!r.ok) { var e = new Error((j && (j.msg || j.message || j.error_description || j.error)) || ('Error ' + r.status)); e.status = r.status; throw e; }
        return j;
      });
    }, function () { var e = new Error('No internet connection'); e.offline = true; throw e; });
  }
  function saveSess(j) {
    sess = { at: j.access_token, rt: j.refresh_token, exp: Math.floor(Date.now() / 1000) + (j.expires_in || 3600), id: j.user && j.user.id, email: j.user && j.user.email };
    lset(SK, sess);
  }
  function token() {
    if (!sess) return Promise.reject(new Error('Not signed in'));
    if (sess.exp - 60 > Date.now() / 1000) return Promise.resolve(sess.at);
    return call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: hdr(), body: JSON.stringify({ refresh_token: sess.rt }) })
      .then(function (j) { saveSess(j); return sess.at; })
      .catch(function (e) { if (!e.offline) { sess = null; try { localStorage.removeItem(SK); } catch (x) {} paint(); } throw e; });
  }

  /* ---------- snapshot ---------- */
  function snapshot() {
    var o = {}, i, k;
    try { for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if ((k.indexOf('sqx_') === 0 || k.indexOf('qbtk_') === 0) && k !== 'sqx_lastError' && k !== 'sqx_lastPractice') o[k] = localStorage.getItem(k); } } catch (e) {}
    return o;
  }
  function normSnap(o) {
    if (!window.QBIds || !o) return o;
    var out = {}, k;
    for (k in o) out[k] = (k.indexOf('sqx_') === 0 && window.QBIds.names.indexOf(k.slice(4)) >= 0) ? window.QBIds.normStore(k.slice(4), o[k]) : o[k];
    return out;
  }
  function hash(o) { var s = JSON.stringify(Object.keys(o).sort().map(function (k) { return [k, o[k]]; })), h = 5381, i; for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return String(h); }

  /* ---------- sync ---------- */
  function sync(manual) {
    if (!sess || busy) return Promise.resolve();
    busy = true; paint();
    return token().then(function (tok) {
      return call('/rest/v1/user_data?select=data,updated_at&user_id=eq.' + sess.id, { headers: hdr(tok) }).then(function (rows) {
        var local = normSnap(snapshot()), remote = rows && rows[0] && rows[0].data, merged = local, changed = false;
        if (remote && remote.keys) remote = { keys: normSnap(remote.keys), t: remote.t, dev: remote.dev };
        if (remote && remote.keys) {
          var pr = remote.dev !== meta.dev && (remote.t || 0) > (meta.lastPush || 0);
          merged = MG.merge(local, remote.keys, pr);
          changed = !MG.same(local, merged);
        }
        var h = hash(merged);
        var needPush = !remote || changed || h !== meta.lastHash || manual;
        function done() {
          if (changed) {
            Object.keys(merged).forEach(function (k) { try { localStorage.setItem(k, merged[k]); } catch (e) {} });
            meta.lastHash = hash(snapshot()); lset(MK, meta);
            toast('Progress restored from your account'); setTimeout(function () { location.reload(); }, 900);
          } else if (manual) toast('Synced');
        }
        if (!needPush) return;
        var now = Date.now();
        return call('/rest/v1/user_data?on_conflict=user_id', { method: 'POST', headers: hdr(tok, { Prefer: 'resolution=merge-duplicates,return=minimal' }),
          body: JSON.stringify({ user_id: sess.id, data: { keys: merged, t: now, dev: meta.dev, v: 1 }, updated_at: new Date(now).toISOString() }) })
          .then(function () { meta.lastPush = now; meta.lastHash = h; lset(MK, meta); done(); });
      });
    }).catch(function (e) { if (manual) toast(e.offline ? 'Offline. Will sync later.' : 'Sync failed: ' + e.message); })
      .then(function () { busy = false; paint(); });
  }

  /* ---------- auth actions ---------- */
  function msg(t, ok) { var m = $('#qa-msg', box); if (m) { m.textContent = t || ''; m.className = 'qa-msg' + (ok ? ' ok' : ''); } }
  /* where reset/confirm links should return: the app's own address (https only; the APK uses the public site) */
  function siteUrl() {
    var L = location, base = L.origin + L.pathname;
    if (/^https?:$/.test(L.protocol) && L.hostname !== 'localhost' && L.hostname !== '127.0.0.1' && L.protocol === 'https:') return base.replace(/index\.html$/, '');
    return 'https://peri-cloud.github.io/exam-quiz-bank/';
  }
  function validEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
  function submit() {
    if (mode === 'new') {
      var n1 = $('#qa-pw', box).value, n2 = $('#qa-pw2', box).value;
      if (n1.length < 6) return msg('Password must be at least 6 characters');
      if (n1 !== n2) return msg('The two passwords do not match');
      if (!recTok) return msg('This link has expired. Request a new reset email.');
      msg('Saving\u2026', true);
      return call('/auth/v1/user', { method: 'PUT', headers: hdr(recTok.access_token), body: JSON.stringify({ password: n1 }) })
        .then(function (u) {
          saveSess({ access_token: recTok.access_token, refresh_token: recTok.refresh_token, expires_in: Number(recTok.expires_in) || 3600, user: u });
          recTok = null; lset('qbauth_skip', 1); close(); paint(); toast('Password updated. You are signed in.'); sync(false);
        }, function (e) { msg(e.message); });
    }
    var email = $('#qa-email', box).value.trim(), pw = ($('#qa-pw', box) || {}).value || '';
    if (!validEmail(email)) return msg('Enter a valid email');
    if (mode === 'reset') {
      msg('Sending\u2026', true);
      return call('/auth/v1/recover?redirect_to=' + encodeURIComponent(siteUrl()), { method: 'POST', headers: hdr(), body: JSON.stringify({ email: email }) })
        .then(function () { msg('If that email has an account, a reset link was sent.', true); }, function (e) { msg(e.message); });
    }
    if (pw.length < 6) return msg('Password must be at least 6 characters');
    msg('Please wait\u2026', true);
    var up = mode === 'up';
    call(up ? '/auth/v1/signup?redirect_to=' + encodeURIComponent(siteUrl()) : '/auth/v1/token?grant_type=password', { method: 'POST', headers: hdr(), body: JSON.stringify({ email: email, password: pw }) })
      .then(function (j) {
        if (!j.access_token) { msg('Account created. Check your email to confirm, then sign in.', true); mode = 'in'; return; }
        saveSess(j); close(); paint(); toast('Signed in'); sync(false);
      }, function (e) { msg(/invalid login/i.test(e.message) ? 'Wrong email or password' : e.message); });
  }
  function signOut() { sess = null; try { localStorage.removeItem(SK); } catch (e) {} meta.lastHash = ''; lset(MK, meta); paint(); toast('Signed out. Progress stays on this device.'); }
  function deleteAcct() {
    if (!confirm('Delete your account and the cloud copy of your progress? Progress on this device is kept. This cannot be undone.')) return;
    token().then(function (tok) { return call('/rest/v1/rpc/delete_my_account', { method: 'POST', headers: hdr(tok), body: '{}' }); })
      .then(function () { signOut(); toast('Account deleted'); }, function (e) { toast('Could not delete: ' + e.message); });
  }

  /* ---------- UI ---------- */
  function open(m) { mode = m || 'in'; renderBox(); ov.classList.add('open'); setTimeout(function () { var e = $('#qa-email', box); if (e) e.focus(); }, 80); }
  function close() { ov.classList.remove('open'); }
  function renderBox() {
    if (mode === 'new') {
      box.innerHTML = '<div class="qa-row"><h2>Set new password</h2></div><p style="margin:0;color:var(--mut);font-size:13px">Choose a new password for your account.</p>' +
        '<label>New password</label><input class="qa-in" id="qa-pw" type="password" autocomplete="new-password">' +
        '<label>Repeat password</label><input class="qa-in" id="qa-pw2" type="password" autocomplete="new-password">' +
        '<div class="qa-msg" id="qa-msg" role="status"></div><button class="btn primary" id="qa-go">Save password</button>';
      $('#qa-go', box).onclick = submit; box.onkeydown = function (e) { if (e.key === 'Enter') submit(); };
      return;
    }
    var t = { in: 'Sign in', up: 'Create account', reset: 'Reset password' }[mode];
    box.innerHTML = '<div class="qa-row"><h2>' + t + '</h2><button class="icon-btn" id="qa-x" aria-label="Close">\u2715</button></div>' +
      '<p class="tk-muted" style="margin:0;color:var(--mut);font-size:13px">An account only syncs your progress between devices. The app works without one.</p>' +
      '<label>Email</label><input class="qa-in" id="qa-email" type="email" autocomplete="email" inputmode="email" autocapitalize="off">' +
      (mode === 'reset' ? '' : '<label>Password</label><input class="qa-in" id="qa-pw" type="password" autocomplete="' + (mode === 'up' ? 'new-password' : 'current-password') + '">') +
      '<div class="qa-msg" id="qa-msg" role="status"></div>' +
      '<button class="btn primary" id="qa-go">' + t + '</button>' +
      '<div class="qa-row">' + (mode === 'in' ? '<button class="qa-link" data-m="up">Create account</button><button class="qa-link" data-m="reset">Forgot password?</button>' :
        '<button class="qa-link" data-m="in">Back to sign in</button>') + '</div>' +
      '<button class="qa-link" id="qa-skip" style="text-align:center">Continue without an account</button>';
    $('#qa-x', box).onclick = close; $('#qa-skip', box).onclick = function () { lset('qbauth_skip', 1); close(); };
    $('#qa-go', box).onclick = submit;
    Array.prototype.forEach.call(box.querySelectorAll('[data-m]'), function (b) { b.onclick = function () { mode = b.getAttribute('data-m'); renderBox(); }; });
    box.onkeydown = function (e) { if (e.key === 'Enter') submit(); };
  }
  function card() {
    var c = $('#qa-card'); if (c) return c;
    var host = $('#scr-settings .content'); if (!host) return null;
    c = document.createElement('div'); c.id = 'qa-card'; c.className = 'qa-card';
    var pc = host.querySelector('.pcard'); if (pc && pc.nextSibling) host.insertBefore(c, pc.nextSibling); else host.insertBefore(c, host.firstChild);
    c.addEventListener('click', function (e) {
      var a = e.target.closest('[data-q]'); if (!a) return; var v = a.getAttribute('data-q');
      if (v === 'in') open('in'); else if (v === 'up') open('up'); else if (v === 'sync') sync(true); else if (v === 'out') signOut(); else if (v === 'del') deleteAcct();
    });
    return c;
  }
  function paint() {
    var c = card(); if (!c) return;
    if (sess) {
      var last = meta.lastPush ? new Date(meta.lastPush).toLocaleString() : 'not yet';
      c.innerHTML = '<h3>Account</h3><p>Signed in as <b>' + esc(sess.email) + '</b><br>Last synced: ' + esc(last) + (busy ? ' \u00B7 syncing\u2026' : '') + '</p>' +
        '<div class="qa-btns"><button class="btn primary" data-q="sync">Sync now</button><button class="btn ghost" data-q="out">Sign out</button></div>' +
        '<div class="qa-btns"><button class="btn ghost" data-q="del" style="color:var(--bad)">Delete account</button></div>';
    } else {
      c.innerHTML = '<h3>Account (optional)</h3><p>Sign in to keep your progress safe and move it between phones. You can use the app without an account.</p>' +
        '<div class="qa-btns"><button class="btn primary" data-q="in">Sign in</button><button class="btn ghost" data-q="up">Create account</button></div>';
    }
  }
  /* password-reset link: Supabase returns to the site with #access_token=...&type=recovery */
  var recTok = null;
  function handleRecovery() {
    var h = location.hash || '';
    if (h.length < 2 || !/(type=recovery|error=)/.test(h)) return false;
    var p = {};
    h.slice(1).split('&').forEach(function (x) { var i = x.indexOf('='); if (i > 0) { try { p[decodeURIComponent(x.slice(0, i))] = decodeURIComponent(x.slice(i + 1).replace(/\+/g, ' ')); } catch (e) {} } });
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    if (p.type === 'recovery' && p.access_token) { recTok = p; open('new'); return true; }
    if (p.error) { setTimeout(function () { toast('That reset link has expired. Request a new one.'); open('reset'); }, 600); return true; }
    return false;
  }
  function init() {
    ov = document.createElement('div'); ov.className = 'qa-ov';
    box = document.createElement('div'); box.className = 'qa-box'; ov.appendChild(box); document.body.appendChild(ov);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    paint();
    new MutationObserver(function () { if (!$('#qa-card')) paint(); }).observe(document.body, { childList: true, subtree: true });
    /* auto-sync: a few seconds after any progress change (answers, bookmarks, streak, Toolkit) */
    var dt = null, orig = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) {
      orig.call(this, k, v);
      if (sess && !busy && this === window.localStorage && /^(sqx_|qbtk_)/.test(k) && k !== 'sqx_lastError' && k !== 'sqx_lastPractice') {
        clearTimeout(dt); dt = setTimeout(function () { sync(false); }, 8000);
      }
    };
    var rec = handleRecovery();
    if (sess) { setTimeout(function () { sync(false); }, 2500); }
    else if (!rec && !lget('qbauth_skip', 0)) { setTimeout(function () { if (!lget('qbauth_skip', 0) && !sess) open('in'); }, 3500); }
    setInterval(function () { if (sess && !document.hidden) sync(false); }, 60000);
    document.addEventListener('visibilitychange', function () { if (document.hidden && sess) sync(false); });
    window.addEventListener('online', function () { if (sess) sync(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.QBAccount = { flush: function () { return sync(false); }, open: open, sync: function () { return sync(true); }, signedIn: function () { return !!sess; } };
})();
