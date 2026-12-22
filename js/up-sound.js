/* ECOCRAYON – âm thanh ấm áp, trong trẻo (marimba, kalimba, chuông pha lê) và nhạc nền vui tươi.
   Nạp SAU app.js; ghi đè các hàm âm thanh cũ, vẫn dùng chung nút loa để bật/tắt. */
(function () {
  'use strict';
  var S = EC.sfx, M = EC.music;
  if (!S || !M) return;

  var touched = false;
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    document.addEventListener(ev, function () { touched = true; }, { capture: true, passive: true });
  });

  function out(ctx) {
    if (!S._out) {
      var lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 3800;
      lp.Q.value = 0.7;
      var comp = ctx.createDynamicsCompressor ? ctx.createDynamicsCompressor() : null;
      var g = ctx.createGain();
      g.gain.value = 0.85;
      if (comp) { lp.connect(comp); comp.connect(g); } else { lp.connect(g); }
      g.connect(ctx.destination);
      S._out = lp;
    }
    return S._out;
  }

  /* Marimba / Kalimba ấm áp: sóng sin + hòa âm bậc 2 & 3 tắt nhanh */
  function marimba(ctx, dest, f, t, dur, vol) {
    var o1 = ctx.createOscillator(), g1 = ctx.createGain();
    o1.type = 'sine'; o1.frequency.setValueAtTime(f, t);
    g1.gain.setValueAtTime(0.0001, t);
    g1.gain.linearRampToValueAtTime(vol, t + 0.009);
    g1.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o1.connect(g1); g1.connect(dest);
    o1.start(t); o1.stop(t + dur + 0.04);

    var o2 = ctx.createOscillator(), g2 = ctx.createGain();
    o2.type = 'triangle'; o2.frequency.setValueAtTime(f * 2, t);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.linearRampToValueAtTime(vol * 0.22, t + 0.007);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(dur * 0.45, 0.2));
    o2.connect(g2); g2.connect(dest);
    o2.start(t); o2.stop(t + dur + 0.04);
  }

  /* Chuông pha lê / glockenspiel lung linh */
  function bell(ctx, dest, f, t, dur, vol) {
    var o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(f, t);
    o2.type = 'sine'; o2.frequency.setValueAtTime(f * 2.756, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g2.gain.setValueAtTime(0.0001, t); g2.gain.linearRampToValueAtTime(vol * 0.18, t + 0.008); g2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.35);
    o.connect(g); o2.connect(g2); g.connect(dest); g2.connect(dest);
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }

  /* Tiếng trượt cao độ êm dịu */
  function glide(ctx, dest, f0, f1, t, dur, vol, type) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f0, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(60, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
  }

  S.play = function (kind) {
    if (!touched || !this.on || !this.audio()) return;
    try {
      var ctx = this.ctx, t = ctx.currentTime, d = out(ctx);
      if (kind === 'good') {
        /* Hợp âm C major 9 vui tươi bằng marimba + chuông */
        [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
          marimba(ctx, d, f, t + i * 0.065, 0.38, 0.11);
        });
        bell(ctx, d, 1567.98, t + 0.22, 0.45, 0.055);
      } else if (kind === 'bad') {
        /* Âm nhẹ nhàng dễ thương thay vì tiếng rè khó chịu */
        marimba(ctx, d, 392, t, 0.2, 0.085);
        marimba(ctx, d, 311.13, t + 0.12, 0.26, 0.075);
      } else if (kind === 'win' || kind === 'cheer') {
        /* Giai điệu ăn mừng trong trẻo */
        [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach(function (f, i) {
          marimba(ctx, d, f, t + i * 0.085, 0.55, 0.11);
          bell(ctx, d, f * 2, t + i * 0.085 + 0.02, 0.45, 0.035);
        });
        bell(ctx, d, 2093, t + 0.56, 0.85, 0.055);
      } else if (kind === 'flip') {
        marimba(ctx, d, 880, t, 0.14, 0.08);
      } else if (kind === 'boing') {
        glide(ctx, d, 260, 620, t, 0.16, 0.095, 'sine');
        glide(ctx, d, 620, 440, t + 0.14, 0.18, 0.07, 'sine');
      } else if (kind === 'sparkle' || kind === 'chime') {
        [1046.5, 1318.5, 1567.98, 2093].forEach(function (f, i) {
          bell(ctx, d, f, t + i * 0.055, 0.42, 0.055);
        });
      } else if (kind === 'door') {
        /* Tiếng chuông cửa trường học thân thiện (ding-dong) */
        bell(ctx, d, 659.25, t, 0.45, 0.11);
        bell(ctx, d, 523.25, t + 0.18, 0.55, 0.11);
      } else if (kind === 'step') {
        marimba(ctx, d, 320, t, 0.08, 0.06);
      } else if (kind === 'splash') {
        [440, 587.3, 880].forEach(function (f, i) { glide(ctx, d, f, f * 1.35, t + i * 0.045, 0.12, 0.06, 'sine'); });
      } else {
        /* pop mềm mại */
        marimba(ctx, d, 659.25, t, 0.11, 0.085);
      }
    } catch (e) { /* bỏ qua */ }
  };

  /* Giọng bi bô nhẹ nhàng: không dùng sóng vuông chói tai và tự tránh phát đè khi đang có giọng đọc */
  var VOICES = { besap: 580, mam: 660, eco: 390, robo: 340, earth: 490, hero: 540 };
  S.babble = function (text, who) {
    if (!touched || !this.on || !this.audio()) return;
    try {
      if (window.speechSynthesis && window.speechSynthesis.speaking) return;
      if (EC.voice && EC.voice.audio && !EC.voice.audio.paused) return;
      var ctx = this.ctx, d = out(ctx), t = ctx.currentTime + 0.02, base = VOICES[who] || 520;
      var syl = Math.max(2, Math.min(6, Math.round(String(text || '').replace(/\s+/g, ' ').length / 9)));
      for (var i = 0; i < syl; i++) {
        var mult = [1, 1.12, 1.25, 1.06, 1.18, 1.32][i % 6];
        marimba(ctx, d, base * mult, t + i * 0.075, 0.1, 0.045);
      }
    } catch (e) { /* bỏ qua */ }
  };

  /* ---------- Nhạc nền ---------- */
  var LEVEL = 0.36, au = null, cur = '';
  function track() { return /^#(choi\/|bai-hoc\/|to-mau|truong-hoc|tieng-anh)/.test(location.hash) ? 'audio/nhac-choi.mp3' : 'audio/nhac-chinh.mp3'; }
  function level() { return M.ducked ? LEVEL * 0.2 : LEVEL; }
  function load() {
    var src = track();
    if (!au) { au = new Audio(); au.loop = true; au.preload = 'auto'; }
    if (cur !== src) { cur = src; au.src = src; }
    au.volume = level();
    var p = au.play(); if (p && p.catch) p.catch(function () { M.playing = false; });
  }
  M.start = function () { if (M.playing || !S.on || !touched) return; M.playing = true; load(); };
  M.stop = function () { M.playing = false; if (au) au.pause(); };
  M.duck = function (on) { M.ducked = on; if (au) au.volume = level(); };
  window.addEventListener('hashchange', function () { if (M.playing) load(); });
  document.addEventListener('visibilitychange', function () { if (!au) return; if (document.hidden) au.pause(); else if (M.playing && S.on) load(); });

  var oldSet = EC.setBubble;
  EC.setBubble = function (row, text, mood) {
    oldSet(row, text, mood);
    if (row) S.babble(text, row.getAttribute('data-char') || 'besap');
  };
})();
