/* ECOCRAYON – bản cập nhật 4: gợi ý khi sai, nhân vật trò chuyện, mảnh ghép sắc màu, phòng triển lãm,
   góc theo dõi cho phụ huynh, chỉnh âm thanh và giọng đọc. Nạp SAU mọi file khác (trước khi trang khởi động). */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, M = EC.music, V = EC.voice, P = EC.progress, store = EC.store;

  /* ---------- Gợi ý khi trả lời sai ---------- */
  EC.hint = function (el) {
    if (!el) return;
    el.classList.add('hint');
    el.addEventListener('click', function () { el.classList.remove('hint'); }, { once: true });
  };

  /* ---------- Chạm vào nhân vật để nghe mẹo ---------- */
  var TIPS = {
    mam: ['Nhìn kỹ màu của từng bạn nhé!', 'Rau củ cho mình thật nhiều màu.', 'Mình tin bé làm được!'],
    eco: ['Đoán trước, rồi thử!', 'Sai cũng học được điều mới.', 'Trộn màu vui lắm đó!'],
    robo: ['Bíp! Nhìn chất liệu trước.', 'Rác sạch mới tái chế được.', 'Bíp bíp! Cố lên!'],
    earth: ['Việc nhỏ cũng giúp mình khỏe.', 'Nghĩ xem điều gì xảy ra sau đó?', 'Cảm ơn bé nhé!'],
    besap: ['Chạm hoặc kéo đều được.', 'Bấm loa để nghe đọc.', 'Mình ở đây cùng bé!']
  };
  document.addEventListener('click', function (e) {
    var row = e.target.closest('[data-char]'); if (!row || e.target.closest('button, a')) return;
    var list = TIPS[row.getAttribute('data-char')] || TIPS.besap, n = (+row.getAttribute('data-tip') || 0) % list.length;
    row.setAttribute('data-tip', n + 1); EC.setBubble(row, list[n], 'wow'); EC.flash(row, 'talk'); V.autoSay(list[n]);
  });

  /* ---------- Mảnh ghép sắc màu: mỗi vùng hoàn thành được một mảnh ---------- */
  var HEX = { 'sac-mau': '#3FA34D', 'phep-thuat': '#8A4FC4', 'tai-che': '#F08A2A', 'hanh-tinh': '#2F7BE0' };
  EC.pieces = function () {
    var zs = EC.zones(), have = 0;
    var cells = zs.map(function (z, i) {
      var got = !!P.data.badges[z.id]; if (got) have++;
      return '<a class="piece p' + (i % 4) + (got ? ' got' : '') + '" href="#vung/' + z.id + '" style="--pc:' + (HEX[z.id] || '#E02B6B') + '" aria-label="' + esc(z.name) + (got ? ': đã có mảnh' : ': chưa có mảnh') + '">' + (got ? A.star() : '<b>?</b>') + '</a>';
    }).join('');
    return '<div class="mosaic' + (have === zs.length ? ' full' : '') + '"><div class="mosaic-grid">' + cells + '</div><p><b>' + have + '/' + zs.length + '</b> mảnh sắc màu</p></div>';
  };
  var oldAll = EC.worldAll;
  EC.worldAll = function () { return EC.pieces() + oldAll(); };

  /* ---------- Phòng triển lãm của bé ---------- */
  EC.route('trien-lam', function (view) {
    var crayons = (P.data.myCrayons || []).slice().reverse();
    view.innerHTML = '<section class="section-tight expo"><div class="wrap stack" style="gap:18px">' +
      '<a class="back" href="#ho-chieu">‹ Hộ chiếu</a>' + EC.head({ title: 'Triển lãm của bé', sc: '--c-bap-cai' }) +
      EC.pieces() +
      '<h2 class="h2">Tranh</h2><div class="frames" id="ex-art"></div>' +
      '<h2 class="h2">Cây sáp</h2><div class="frames">' + (crayons.length ? crayons.map(function (d) {
        return '<figure class="frame">' + EC.crayonDesign(d, 'ex-crayon') + '<figcaption>' + esc(d.name) + '</figcaption></figure>';
      }).join('') : '<a class="frame empty" href="#choi/cong-thuc-mau-sap">' + A.thing('b-crayon') + '<span>Tạo cây sáp</span></a>') + '</div>' +
      '</div></section>';
    EC.gallery.list(EC.auth.pid()).then(function (L) {
      var box = $('#ex-art', view); if (!box) return;
      box.innerHTML = L.length ? L.map(function (a, i) {
        return '<figure class="frame"><button type="button" data-i="' + i + '" aria-label="Xem to"><img src="' + esc(a.img || a.thumb) + '" alt="' + esc(a.title) + '"></button><figcaption>' + esc(a.title) + '</figcaption></figure>';
      }).join('') : '<a class="frame empty" href="#to-mau">' + A.thing('b-crayon') + '<span>Tô tranh đầu tiên</span></a>';
      $$('[data-i]', box).forEach(function (b) { b.addEventListener('click', function () { var a = L[+b.getAttribute('data-i')]; EC.modal('<img class="art-full" src="' + esc(a.img || a.thumb) + '" alt=""><h2 id="modal-title">' + esc(a.title) + '</h2>'); }); });
    });
  }, 'Triển lãm của bé');

  /* ---------- Thời gian học: chỉ đếm khi trang đang hiện và bé vừa thao tác ---------- */
  var lastAct = Date.now();
  ['pointerdown', 'keydown', 'touchstart', 'pointermove'].forEach(function (ev) { document.addEventListener(ev, function () { lastAct = Date.now(); }, { capture: true, passive: true }); });
  function day(t) { var d = new Date(t || Date.now()); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  setInterval(function () {
    if (document.hidden || Date.now() - lastAct > 120000 || /^#(phu-huynh|quan-tri)/.test(location.hash)) return;
    var all = store.get('time', {}), id = EC.auth.pid(), t = all[id] || (all[id] = {});
    t[day()] = (t[day()] || 0) + 10; store.set('time', all);
  }, 10000);
  function mins(sec) { return sec < 60 ? (sec ? '< 1' : '0') : String(Math.round(sec / 60)); }

  EC.parentReport = function (box) {
    var t = store.get('time', {})[EC.auth.pid()] || {}, total = 0, d, week = [];
    for (d in t) total += t[d];
    for (var k = 6; k >= 0; k--) { var when = Date.now() - k * 864e5, x = new Date(when); week.push({ l: x.getDate() + '/' + (x.getMonth() + 1), s: t[day(when)] || 0 }); }
    var top = Math.max.apply(null, week.map(function (w) { return w.s; }).concat([60]));
    var lessons = 0, allL = 0, know = '';
    EC.zones().forEach(function (z) {
      var seen = (z.lessons || []).filter(function (l) { return P.data.lessons[l.id]; });
      lessons += seen.length; allL += (z.lessons || []).length;
      var games = EC.gamesOf(z).concat(z.challenge ? [z.challenge] : []).filter(function (g) { return P.data.games[g.id]; });
      know += '<div class="rp-zone"><h3 class="h3">' + esc(z.name) + '</h3>' +
        (seen.length ? '<ul>' + seen.map(function (l) { return '<li>' + (P.data.quiz[l.id] ? '✓ ' : '○ ') + '<b>' + esc(l.title) + ':</b> ' + esc(l.text) + '</li>'; }).join('') + '</ul>' : '<p class="muted">Chưa đọc bài nào.</p>') +
        (games.length ? '<p class="small">Trò đã chơi: ' + games.map(function (g) { return esc(g.title) + ' (' + P.data.games[g.id].stars + '★)'; }).join(', ') + '</p>' : '') + '</div>';
    });
    box.innerHTML = '<div class="stack" style="gap:16px"><p class="note">Số liệu của <b>' + esc(EC.auth.profile().displayName) + '</b>, chỉ lưu trên máy này. Thời gian được tính từ khi có bản cập nhật này.</p>' +
      '<div class="rp-stats"><div><b>' + mins(t[day()] || 0) + '</b>phút hôm nay</div><div><b>' + mins(total) + '</b>phút tất cả</div><div><b>' + lessons + '/' + allL + '</b>bài đã đọc</div><div><b id="rp-art">…</b>tranh đã tô</div><div><b>' + (P.data.myCrayons || []).length + '</b>cây sáp</div></div>' +
      '<div class="sheet"><h3 class="h3">7 ngày gần đây (phút)</h3><div class="rp-bars">' + week.map(function (w) { return '<div><em>' + mins(w.s) + '</em><i style="height:' + Math.round(w.s / top * 90) + 'px"></i><span>' + w.l + '</span></div>'; }).join('') + '</div></div>' +
      '<div class="rp-thumbs" id="rp-thumbs"></div>' + know +
      '<div class="row"><a class="btn btn-sm" href="#trien-lam">Xem triển lãm</a><button class="btn btn-sm btn-ghost" type="button" data-sound>Âm thanh và giọng đọc</button></div></div>';
    EC.gallery.list(EC.auth.pid()).then(function (L) {
      var n = $('#rp-art', box); if (!n) return; n.textContent = L.length;
      $('#rp-thumbs', box).innerHTML = L.slice(0, 6).map(function (a) { return '<img src="' + esc(a.thumb || a.img) + '" alt="' + esc(a.title) + '">'; }).join('');
    });
  };

  /* ---------- Âm thanh và giọng đọc ---------- */
  var OPT = store.get('audio-opt', { music: true, voice: true, slow: false });
  var oldStart = M.start;
  M.start = function () { if (OPT.music) oldStart.apply(this, arguments); };
  var oldSay = V.say;
  V.say = function () { if (OPT.voice) return oldSay.apply(this, arguments); };
  EC.voiceRate = function () { return OPT.slow ? 0.7 : 0.92; };
  function soundPanel() {
    function row(k, label) { return '<button class="btn btn-ghost optbtn" type="button" data-o="' + k + '" aria-pressed="' + !!OPT[k] + '"><span>' + label + '</span><i></i></button>'; }
    EC.modal('<h2 id="modal-title">Âm thanh</h2><div class="stack" style="gap:12px">' + row('music', 'Nhạc nền') + row('voice', 'Giọng đọc') + row('slow', 'Đọc chậm') + '</div><p class="small muted">Nút loa trên cùng tắt hoặc bật tất cả.</p>');
    $$('.optbtn').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-o'); OPT[k] = !OPT[k]; store.set('audio-opt', OPT); b.setAttribute('aria-pressed', String(OPT[k]));
        if (k === 'music') { M.playing = false; if (OPT.music && S.on) M.start(); else M.stop(); }
        if (k === 'voice' && !OPT.voice) { try { window.speechSynthesis.cancel(); } catch (e) { /* bỏ qua */ } if (V.audio) V.audio.pause(); M.duck(false); }
      });
    });
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-sound]')) { e.preventDefault(); soundPanel(); } });

  /* đánh dấu trang đang xem để CSS gọn bớt (VD ẩn hộ chiếu nổi khi đang chơi, không che điểm) */
  function mark() { document.body.setAttribute('data-page', location.hash.slice(1).split('/')[0] || 'trang-chu'); }
  window.addEventListener('hashchange', mark); mark();
})();
