/* Sound + motion effects (no libraries). Sounds are synthesized; honours the Sound setting and reduced-motion. */
(function () {
  'use strict';
  var ctx = null, master = null, last = {};
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function soundOn() { try { var s = JSON.parse(localStorage.getItem('sqx_settings') || '{}'); return s.snd !== false; } catch (e) { return true; } }
  function ac() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      ctx = new C(); var comp = ctx.createDynamicsCompressor(); master = ctx.createGain(); master.gain.value = 0.55;
      master.connect(comp); comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  /* soft bell: sine fundamental + quiet octave + triangle body, fast attack, smooth decay */
  function bell(f, t, dur, vol, lp) {
    var c = ctx, g = c.createGain(), fl = c.createBiquadFilter(), o1 = c.createOscillator(), o2 = c.createOscillator(), o3 = c.createOscillator(), g2 = c.createGain(), g3 = c.createGain();
    fl.type = 'lowpass'; fl.frequency.value = lp || 5000;
    o1.type = 'sine'; o1.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f * 2; o3.type = 'triangle'; o3.frequency.value = f;
    g2.gain.value = 0.22; g3.gain.value = 0.35;
    o1.connect(g); o2.connect(g2); g2.connect(g); o3.connect(g3); g3.connect(g); g.connect(fl); fl.connect(master);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o1.start(t); o2.start(t); o3.start(t); o1.stop(t + dur + 0.05); o2.stop(t + dur + 0.05); o3.stop(t + dur + 0.05);
  }
  function soft(f, t, dur, vol) { /* low rounded tone for wrong answers */
    var c = ctx, o = c.createOscillator(), g = c.createGain(), fl = c.createBiquadFilter();
    o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.88, t + dur);
    fl.type = 'lowpass'; fl.frequency.value = 650; o.connect(g); g.connect(fl); fl.connect(master);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.start(t); o.stop(t + dur + 0.05);
  }
  var SND = {
    ok: function (t) { bell(784, t, 0.32, 0.16); bell(1046.5, t + 0.075, 0.5, 0.15); },
    bad: function (t) { soft(196, t, 0.28, 0.2); soft(164.8, t + 0.11, 0.34, 0.17); },
    tap: function (t) { bell(1320, t, 0.06, 0.05, 3500); },
    done: function (t) { [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { bell(f, t + i * 0.1, 0.55, 0.14); }); bell(1318.5, t + 0.46, 0.8, 0.1); },
    streak: function (t) { bell(880, t, 0.25, 0.12); bell(1174.7, t + 0.07, 0.25, 0.12); bell(1568, t + 0.14, 0.5, 0.12); }
  };
  function play(name) {
    if (!soundOn() || !SND[name]) return;
    var now = Date.now(); if (last[name] && now - last[name] < 60) return; last[name] = now;
    try { var c = ac(); if (c) SND[name](c.currentTime + 0.005); } catch (e) {}
  }
  function countUp(el, to, ms) {
    if (!el) return; to = Number(to) || 0;
    if (RM || to === 0) { el.textContent = to; return; }
    var t0 = performance.now(); ms = ms || 700;
    (function step(now) {
      var p = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(to * e);
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  function confetti() {
    if (RM) return;
    var cv = document.createElement('canvas'), W = window.innerWidth, H = window.innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:120';
    document.body.appendChild(cv);
    var g = cv.getContext('2d'); g.scale(dpr, dpr);
    var cols = ['#4f46e5', '#7c3aed', '#a78bfa', '#f59e0b', '#16a34a', '#38bdf8'], P = [], i;
    for (i = 0; i < 110; i++) P.push({ x: W / 2 + (Math.random() - 0.5) * 80, y: H * 0.35, vx: (Math.random() - 0.5) * 11, vy: -Math.random() * 11 - 3, s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, c: cols[i % cols.length] });
    var t0 = performance.now();
    (function frame(now) {
      var dt = now - t0; g.clearRect(0, 0, W, H);
      P.forEach(function (p) { p.vy += 0.33; p.x += p.vx; p.y += p.vy; p.vx *= 0.995; p.r += p.vr; g.save(); g.globalAlpha = Math.max(0, 1 - dt / 2200); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore(); });
      if (dt < 2200) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }
  window.QBFX = { play: play, countUp: countUp, confetti: confetti };
})();
