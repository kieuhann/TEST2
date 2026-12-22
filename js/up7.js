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
     2. TRANG TRÒ CHƠI (#tro-choi) — GỌN GÀNG, CHIA MỤC DỄ CHỌN
     ===================================================================== */
  EC.route('tro-choi', function (view) {
    var prog = P.data;
    var zs = EC.zones();
    var TABS = [
      { id: 'all', label: '✨ Tất cả' },
      { id: 'en', label: '🍎 Tiếng Anh' },
      { id: 'sac-mau', label: '🌈 Sắc màu' },
      { id: 'phep-thuat', label: '🧪 Phép thuật' },
      { id: 'tai-che', label: '♻️ Tái chế' },
      { id: 'hanh-tinh', label: '🌍 Hành tinh' },
      { id: 'extra', label: '🎨 Sáng tạo' }
    ];
    var cur = store.get('game-tab', 'all');
    if (!TABS.some(function (t) { return t.id === cur; })) cur = 'all';

    function card(href, cls, art, title, extra) {
      return '<a class="gamecard gcard7 ' + cls + '" href="' + href + '"><div class="gc-art">' + art + '</div><div class="gc-body"><h3>' + title + '</h3>' + (extra || '') + '</div></a>';
    }

    function renderGrid(tab) {
      var html = '';
      if (tab === 'all' || tab === 'en') {
        var enBest = prog.games['tieng-anh-rau-cu'];
        html += '<div class="gsec7"><h2 class="h3">🍎 Học Tiếng Anh Rau Củ Quả</h2><div class="gamecards">' +
          card('#tieng-anh', 'c-ca-rot', A.ingredient('ca-rot', '', 'Carrot'), 'Tiếng Anh Rau Củ (3 chế độ)', EC.starsHTML(enBest ? enBest.stars : 0)) +
          card('#tieng-anh/flashcard', 'c-la-dua', A.thing('broccoli', '', 'Broccoli'), 'Thẻ Từ Vựng Rau Củ', '<span class="chip">🔊 Nghe phát âm</span>') +
        '</div></div>';
      }
      zs.forEach(function (z) {
        if (tab !== 'all' && tab !== z.id) return;
        var list = EC.gamesOf(z).concat(z.challenge ? [z.challenge] : []);
        html += '<div class="gsec7"><div class="gsec7-head"><h2 class="h3 zone-title c-' + z.color + '"><span class="dot"></span>' + esc(z.name) + '</h2><a class="btn btn-sm btn-ghost" href="#vung/' + z.id + '">Vào vùng ›</a></div><div class="gamecards">' +
          list.map(function (g) {
            var r = prog.games[g.id];
            return card('#choi/' + g.id, 'c-' + z.color, EC.pic(g.icon || (g === z.challenge ? z.badge.icon : 'b-quiz')), (g === z.challenge ? '⭐ ' : '') + esc(g.title), EC.starsHTML(r ? r.stars : 0));
          }).join('') +
        '</div></div>';
      });
      if (tab === 'all' || tab === 'extra') {
        html += '<div class="gsec7"><h2 class="h3">🎨 Sáng tạo &amp; Trò chơi thêm</h2><div class="gamecards">' +
          card('#to-mau', 'c-den', A.thing('b-crayon'), 'Xưởng tô màu', '<span class="chip">🎨 Vẽ tự do</span>') +
          card('#trien-lam', 'c-bap-cai', A.thing('b-star'), 'Triển lãm của bé', '<span class="chip">🖼️ Tranh &amp; Bút</span>') +
          card('#ghep-cap', 'c-nghe', A.thing('b-cards'), 'Ghép cặp màu', '') +
          card('#phan-loai', 'c-la-dua', A.bin(EC.BINS[0]), 'Phân loại rác nhanh', '') +
          card('#pha-mau', 'c-ca-rot', A.thing('b-bowl'), 'Bếp pha màu', '') +
        '</div></div>';
      }
      return html;
    }

    view.innerHTML = '<section class="section-tight"><div class="wrap stack" style="gap:18px">' +
      EC.head({ title: '🎮 Chọn Trò Chơi', sc: '--c-dau-biec', side: '<div class="row"><a class="btn btn-sm" href="#truong-hoc">🏫 Trường học</a><a class="btn btn-sm btn-ghost" href="#phim">🎬 Rạp phim</a></div>' }) +
      '<div class="gtabs7" role="tablist" aria-label="Nhóm trò chơi">' + TABS.map(function (t) {
        return '<button type="button" role="tab" class="gtab7" data-t="' + t.id + '" aria-selected="' + (t.id === cur) + '">' + t.label + '</button>';
      }).join('') + '</div>' +
      '<div id="games7-body" class="stack" style="gap:24px"></div>' +
    '</div></section>';

    var body = $('#games7-body', view);
    function show(t) {
      cur = t; store.set('game-tab', t);
      $$('.gtab7', view).forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-t') === t)); });
      body.innerHTML = renderGrid(t);
    }
    $$('.gtab7', view).forEach(function (b) {
      b.addEventListener('click', function () { S.play('pop'); show(b.getAttribute('data-t')); });
    });
    show(cur);
  }, 'Trò chơi');

  /* =====================================================================
     3. CẢI TIẾN CÁC TỪ "HỘ CHIẾU" CÒN SÓT TRÊN GIAO DIỆN
     ===================================================================== */
  var oldRenderChrome = EC.renderChrome;
  if (oldRenderChrome) {
    EC.renderChrome = function () {
      oldRenderChrome();
      var tbp = $('.tabbar a[data-nav="hochieu"] .tb-lbl');
      if (tbp) tbp.textContent = 'Bé ngoan';
    };
  }
})();
