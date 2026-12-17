/* Exit confirmation + sync on close/background. Uses @capacitor/app inside the APK; degrades gracefully in a browser. */
(function () {
  'use strict';
  var ov, open = false, exiting = false;
  function $(s, r) { return (r || document).querySelector(s); }
  function plugin() { try { return window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App; } catch (e) { return null; } }
  function flush() {
    var A = window.QBAccount;
    if (!A || !A.signedIn || !A.signedIn()) return Promise.resolve();
    return Promise.race([A.flush(), new Promise(function (r) { setTimeout(r, 4000); })]).catch(function () {});
  }
  function build() {
    ov = document.createElement('div'); ov.className = 'qa-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true');
    ov.innerHTML = '<div class="qa-box"><h2>Exit Exam Quiz Bank?</h2><p id="qx-p" style="margin:0;color:var(--mut);font-size:14px;line-height:1.5">Your progress is saved on this device.</p>' +
      '<div class="qa-btns"><button class="btn ghost" id="qx-no">Stay</button><button class="btn primary" id="qx-yes">Exit</button></div></div>';
    document.body.appendChild(ov);
    $('#qx-no', ov).onclick = hide;
    $('#qx-yes', ov).onclick = doExit;
    ov.addEventListener('click', function (e) { if (e.target === ov) hide(); });
  }
  function show() {
    if (!ov) build();
    var signed = window.QBAccount && window.QBAccount.signedIn && window.QBAccount.signedIn();
    $('#qx-p', ov).textContent = signed ? 'Your progress will be synced to your account before the app closes.' : 'Your progress is saved on this device.';
    ov.classList.add('open'); open = true; setTimeout(function () { var b = $('#qx-no', ov); if (b) b.focus(); }, 50);
  }
  function hide() { if (ov) ov.classList.remove('open'); open = false; }
  function doExit() {
    if (exiting) return; exiting = true;
    var yes = $('#qx-yes', ov), no = $('#qx-no', ov); yes.disabled = no.disabled = true; yes.textContent = 'Saving\u2026';
    flush().then(function () {
      var P = plugin();
      if (P && P.exitApp) P.exitApp();
      else { hide(); exiting = false; yes.disabled = no.disabled = false; yes.textContent = 'Exit'; if (window.QB && QB.toast) QB.toast('Progress saved. You can close the app now.'); }
    });
  }
  function onBack(ev) {
    if (open) { hide(); return; }
    if (document.querySelector('.modal.open, .qa-ov.open')) { return; }
    if (ev && ev.canGoBack) { window.history.back(); return; }
    show();
  }
  function init() {
    var P = plugin();
    if (P && P.addListener) {
      P.addListener('backButton', onBack);
      P.addListener('appStateChange', function (s) { if (s && s.isActive === false) flush(); });
      P.addListener('pause', function () { flush(); });
    }
    document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); });
    window.addEventListener('pagehide', function () { flush(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.QBExit = { show: show };
})();
