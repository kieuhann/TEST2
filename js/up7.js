/* ECOCRAYON – bản nâng cấp 7:
   1. Giọng đọc tiếng Việt & tiếng Anh tự nhiên hơn (ưu tiên giọng Neural/Natural/Online, nghỉ câu tự nhiên)
   2. Sắp xếp lại trang Trò chơi (#tro-choi) theo thẻ chủ đề cực gọn, dễ chọn, không rối mắt
   3. Đồng bộ Phiếu bé ngoan & điều hướng thân thiện cho trẻ nhỏ. */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, V = EC.voice, M = EC.music, P = EC.progress, store = EC.store;

  /* =====================================================================
     1. GIỌNG ĐỌC TỰ NHIÊN (TIẾNG VIỆT + TIẾNG ANH CHO TRÒ RAU CỦ)
     ===================================================================== */
  function rankEn(v) {
    var n = (v.name || '') + ' ' + (v.voiceURI || ''), r = 0;
    if (/natural|neural|online/i.test(n)) r += 6;
    if (/Jenny|Aria|Ana|Ava|Emma|Sonia|Samantha|Google US English/i.test(n)) r += 4;
    if (/en[-_]US/i.test(v.lang)) r += 2;
    if (!v.localService) r += 1;
    return r;
  }
  function rankVi(v) {
    var n = (v.name || '') + ' ' + (v.voiceURI || ''), r = 0;
    if (/natural|neural|online/i.test(n)) r += 8;
    if (/HoaiMy/i.test(n)) r += 6;
    if (/NamMinh|Linh/i.test(n)) r += 4;
    if (/google/i.test(n)) r += 3;
    if (!v.localService) r += 1;
    return r;
  }
  function pickBestVoices() {
    if (!('speechSynthesis' in window)) return;
    var all = window.speechSynthesis.getVoices() || [];
    var vis = all.filter(function (x) { return /^vi([-_]|$)/i.test(x.lang); }).sort(function (a, b) { return rankVi(b) - rankVi(a); });
    var ens = all.filter(function (x) { return /^en([-_]|$)/i.test(x.lang); }).sort(function (a, b) { return rankEn(b) - rankEn(a); });
    var saved = store.get('voice-name', '');
    if (!saved && vis[0]) { V.v = vis[0]; V.ok = true; }
    V.vEn = ens[0] || null;
  }
  if ('speechSynthesis' in window) {
    pickBestVoices();
    window.speechSynthesis.addEventListener && window.speechSynthesis.addEventListener('voiceschanged', pickBestVoices);
    setTimeout(pickBestVoices, 600);
    setTimeout(pickBestVoices, 1800);
  }

  /* Đọc tiếng Anh chuẩn, chậm rõ, vui tươi cho bé học từ vựng rau củ quả */
  V.sayEn = function (text, btn) {
    if (!text) return;
    var opt = store.get('audio-opt', { voice: true });
    if (opt && opt.voice === false) return;
    if (!('speechSynthesis' in window)) return;
    pickBestVoices();
    try {
      window.speechSynthesis.cancel();
      if (V.audio) { V.audio.pause(); V.audio = null; }
      var tok = ++V.tok;
      var u = new SpeechSynthesisUtterance(String(text).trim());
      if (V.vEn) { u.voice = V.vEn; u.lang = V.vEn.lang; } else { u.lang = 'en-US'; }
      u.rate = (opt && opt.slow) ? 0.72 : 0.85;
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

  /* Nghe thử giọng tiếng Anh ngay trong bảng Âm thanh */
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-sound]')) return;
    setTimeout(function () {
      var vp = $('.voicepick');
      if (!vp || $('#vp-try-en', vp)) return;
      var b = document.createElement('button');
      b.type = 'button'; b.id = 'vp-try-en'; b.className = 'btn btn-sm btn-ghost';
      b.textContent = '🍎 Nghe thử tiếng Anh';
      b.addEventListener('click', function () { V.sayEn('Hello! Orange carrot, red tomato!'); });
      vp.appendChild(b);
    }, 90);
  });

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
