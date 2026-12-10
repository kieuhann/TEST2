/* ECOCRAYON – âm thanh dễ thương: tiếng chuông nhỏ, tiếng "boing" nhẹ, giọng bi bô của nhân vật
   và nhạc nền hộp nhạc vui tai. Nạp SAU app.js; ghi đè các hàm âm thanh cũ, vẫn dùng nút loa cũ để bật/tắt. */
(function () {
  'use strict';
  var S = EC.sfx, M = EC.music;
  if (!S || !M) return;

  /* Chỉ phát âm thanh sau khi bé đã chạm vào màn hình (trình duyệt yêu cầu) */
  var touched = false;
  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, function () { touched = true; }, { capture: true, passive: true }); });

  var hz = function (m) { return 440 * Math.pow(2, (m - 69) / 12); };

  /* Chuông nhỏ: sóng sin + một nốt cao hơn rất nhẹ, tắt nhanh (nghe như hộp nhạc) */
  function bell(ctx, dest, f, t, dur, vol) {
    var o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain();
    o.type = 'sine'; o.frequency.value = f; o2.type = 'sine'; o2.frequency.value = f * 2.005;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g2.gain.setValueAtTime(0.0001, t); g2.gain.exponentialRampToValueAtTime(vol * 0.28, t + 0.01); g2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.5);
    o.connect(g); o2.connect(g2); g.connect(dest); g2.connect(dest);
    o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
  }
  /* Tiếng trượt cao độ (boing, bi bô) */
  function glide(ctx, dest, f0, f1, t, dur, vol, type) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
  }
  function out(ctx) {
    if (!S._out) {
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200;
      var g = ctx.createGain(); g.gain.value = 0.9; lp.connect(g); g.connect(ctx.destination); S._out = lp;
    }
    return S._out;
  }

  S.play = function (kind) {
    if (!touched || !this.on || !this.audio()) return;
    try {
      var ctx = this.ctx, t = ctx.currentTime, d = out(ctx);
      if (kind === 'good') { [784, 988, 1319].forEach(function (f, i) { bell(ctx, d, f, t + i * 0.09, 0.45, 0.12); }); }
      else if (kind === 'bad') { glide(ctx, d, 420, 250, t, 0.28, 0.09, 'sine'); glide(ctx, d, 330, 210, t + 0.14, 0.3, 0.07, 'sine'); }
      else if (kind === 'win') { [523, 659, 784, 1046, 1319, 1568].forEach(function (f, i) { bell(ctx, d, f, t + i * 0.1, 0.7, 0.13); }); bell(ctx, d, 2093, t + 0.62, 0.9, 0.06); }
      else if (kind === 'flip') { bell(ctx, d, 1175, t, 0.18, 0.09); }
      else if (kind === 'boing') { glide(ctx, d, 200, 620, t, 0.18, 0.12, 'sine'); glide(ctx, d, 620, 300, t + 0.16, 0.22, 0.09, 'sine'); }
      else if (kind === 'sparkle') { [1568, 2093, 1760, 2349].forEach(function (f, i) { bell(ctx, d, f, t + i * 0.055, 0.35, 0.06); }); }
      else { glide(ctx, d, 520, 880, t, 0.09, 0.1, 'sine'); }   /* pop */
    } catch (e) { /* không có âm thanh cũng không sao */ }
  };

  /* Giọng bi bô của nhân vật: mỗi âm tiết là một tiếng "bip" trượt cao độ. Nhân vật khác nhau có giọng khác nhau. */
  var VOICES = { besap: [560, 'sine'], mam: [680, 'sine'], eco: [330, 'triangle'], robo: [240, 'square'], earth: [450, 'sine'], hero: [520, 'sine'] };
  S.babble = function (text, who) {
    if (!touched || !this.on || !this.audio()) return;
    try {
      var ctx = this.ctx, d = out(ctx), t = ctx.currentTime + 0.02, v = VOICES[who] || VOICES.besap;
      var syl = Math.max(3, Math.min(16, Math.round(String(text || '').replace(/\s+/g, ' ').length / 4)));
      for (var i = 0; i < syl; i++) {
        var up = (i % 3 === 2) ? 1.25 : (i % 2 ? 1.08 : 0.94), f = v[0] * up * (1 + (Math.random() - 0.5) * 0.12);
        glide(ctx, d, f, f * 1.18, t + i * 0.085, 0.07, v[1] === 'square' ? 0.03 : 0.09, v[1]);
      }
    } catch (e) { /* bỏ qua */ }
  };

  /* ---------- Nhạc nền: hai bản thu sẵn trong audio/ (ukulele, mộc cầm, chuông) ----------
     nhac-chinh.mp3 cho trang chung, nhac-choi.mp3 (êm hơn) khi đang chơi trò chơi hoặc tô màu.
     Muốn đổi nhạc: chép file mp3 khác đè lên, giữ nguyên tên. */
  var LEVEL = 0.45, au = null, cur = '';
  function track() { return /^#(choi\/|bai-hoc\/|to-mau)/.test(location.hash) ? 'audio/nhac-choi.mp3' : 'audio/nhac-chinh.mp3'; }
  function level() { return M.ducked ? LEVEL * 0.25 : LEVEL; }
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

  /* Nhân vật nói thì có tiếng bi bô nhẹ (nếu loa đang bật) */
  var oldSet = EC.setBubble;
  EC.setBubble = function (row, text, mood) {
    oldSet(row, text, mood);
    if (row) S.babble(text, row.getAttribute('data-char') || 'besap');
  };
})();
