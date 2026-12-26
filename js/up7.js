/* ECOCRAYON – bản nâng cấp 7:
   1. Giọng đọc tiếng Anh tự nhiên cho khu ENGLISH WORLD (đã tắt giọng đọc tiếng Việt)
   2. Chuyển mục Trò chơi (#tro-choi) thành ENGLISH WORLD – Thế giới tiếng Anh
   3. Đồng bộ nhãn Sổ Bé Ngoan trên thanh điều hướng. */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, V = EC.voice, M = EC.music, P = EC.progress, store = EC.store;

  /* =====================================================================
     1. GIỌNG ĐỌC TIẾNG ANH CHUẨN CHO THẾ GIỚI TIẾNG ANH (KHÔNG ĐỌC TIẾNG VIỆT)
     ===================================================================== */
  function rankEn(v) {
    var n = (v.name || '') + ' ' + (v.voiceURI || ''), r = 0;
    if (/natural|neural|online/i.test(n)) r += 6;
    if (/Jenny|Aria|Ana|Ava|Emma|Sonia|Samantha|Google US English/i.test(n)) r += 4;
    if (/en[-_]US/i.test(v.lang)) r += 2;
    if (!v.localService) r += 1;
    return r;
  }
  function pickBestVoices() {
    if (!('speechSynthesis' in window)) return;
    var all = window.speechSynthesis.getVoices() || [];
    var ens = all.filter(function (x) { return /^en([-_]|$)/i.test(x.lang); }).sort(function (a, b) { return rankEn(b) - rankEn(a); });
    V.vEn = ens[0] || null;
  }
  if ('speechSynthesis' in window) {
    pickBestVoices();
    window.speechSynthesis.addEventListener && window.speechSynthesis.addEventListener('voiceschanged', pickBestVoices);
    setTimeout(pickBestVoices, 600);
    setTimeout(pickBestVoices, 1800);
  }

  /* Đọc tiếng Anh chuẩn, chậm rõ, vui tươi cho bé học từ vựng ở ENGLISH WORLD */
  V.sayEn = function (text, btn) {
    if (!text) return;
    if (S && S.on === false) return;
    if (!('speechSynthesis' in window)) return;
    pickBestVoices();
    try {
      window.speechSynthesis.cancel();
      if (V.audio) { V.audio.pause(); V.audio = null; }
      var tok = ++V.tok;
      var u = new SpeechSynthesisUtterance(String(text).trim());
      if (V.vEn) { u.voice = V.vEn; u.lang = V.vEn.lang; } else { u.lang = 'en-US'; }
      u.rate = 0.85;
      u.pitch = 1.08;
      u.volume = 1;
      $$('.say.speaking').forEach(function (b) { b.classList.remove('speaking'); });
      if (btn) btn.classList.add('speaking');
      M.duck(true);
      var done = function () {
        if (btn) btn.classList.remove('speaking');
        if (tok === V.tok) M.duck(false);
      };
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
    } catch (e) { M.duck(false); }
  };

  /* =====================================================================
     2. CHUYỂN MỤC TRÒ CHƠI (#tro-choi) THÀNH ENGLISH WORLD – THẾ GIỚI TIẾNG ANH
     (Các trò chơi của 4 vùng đã được tích hợp trực tiếp vào từng vùng khám phá)
     ===================================================================== */
  EC.route('tro-choi', function (view) {
    if (EC.englishWorld) EC.englishWorld(view, '');
    else location.replace('#tieng-anh');
  }, 'ENGLISH WORLD – Thế giới tiếng Anh');

  /* =====================================================================
     3. ĐỒNG BỘ NHÃN SỔ BÉ NGOAN TRÊN THANH ĐIỀU HƯỚNG
     ===================================================================== */
  var oldRenderChrome = EC.renderChrome;
  if (oldRenderChrome) {
    EC.renderChrome = function () {
      oldRenderChrome();
      var tbp = $('.tabbar a[data-nav="sobe"] .tb-lbl');
      if (tbp) tbp.textContent = 'Bé ngoan';
    };
  }
})();
