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

  /* ---------- Lược bỏ mảnh ghép sắc màu theo yêu cầu (giữ giao diện gọn, dễ hiểu) ---------- */
  EC.pieces = function () { return ''; };

  /* ---------- Phòng triển lãm của bé (tranh tô & cây sáp bé tạo) ---------- */
  EC.route('trien-lam', function (view) {
    var crayons = (P.data.myCrayons || []).slice().reverse();
    view.innerHTML = '<section class="section-tight expo"><div class="wrap stack" style="gap:20px">' +
      '<div class="row" style="justify-content:space-between;align-items:center"><a class="back" href="#so-be-ngoan">‹ Sổ Bé Ngoan</a><div class="row"><a class="btn btn-sm" href="#to-mau">🎨 Xưởng tô màu</a><a class="btn btn-sm btn-ghost" href="#vung/sac-mau">🌈 Vương quốc sắc màu</a></div></div>' +
      EC.head({ title: '🖼️ Triển lãm của bé', lead: 'Không gian trưng bày những bức tranh và cây bút sáp sáng tạo bé đã hoàn thành.', sc: '--c-bap-cai' }) +
      '<div class="sheet stack" style="gap:14px"><div class="row" style="justify-content:space-between;align-items:center"><h2 class="h3">🎨 Tranh bé đã tô</h2><a class="btn btn-sm" href="#to-mau">+ Tô thêm tranh</a></div><div class="frames" id="ex-art"></div></div>' +
      '<div class="sheet stack" style="gap:14px"><div class="row" style="justify-content:space-between;align-items:center"><h2 class="h3">🖍️ Cây sáp bé sáng tạo</h2><a class="btn btn-sm c-la-dua" href="#choi/cong-thuc-mau-sap">+ Tạo cây sáp</a></div><div class="frames">' + (crayons.length ? crayons.map(function (d) {
        return '<figure class="frame">' + EC.crayonDesign(d, 'ex-crayon') + '<figcaption>' + esc(d.name) + '</figcaption></figure>';
      }).join('') : '<a class="frame empty" href="#choi/cong-thuc-mau-sap">' + A.thing('b-crayon') + '<span>Tạo cây sáp đầu tiên</span></a>') + '</div></div>' +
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

  /* ---------- Âm thanh (nhạc nền & hiệu ứng; đã bỏ giọng đọc tiếng Việt) ---------- */
  var OPT = store.get('audio-opt', { music: true, voice: false, slow: false });
  var oldStart = M.start;
  M.start = function () { if (OPT.music) oldStart.apply(this, arguments); };
  V.say = function () {};
  V.autoSay = function () {};
  function soundPanel() {
    function row(k, label, val) { return '<button class="btn btn-ghost optbtn" type="button" data-o="' + k + '" aria-pressed="' + !!val + '"><span>' + label + '</span><i></i></button>'; }
    EC.modal('<h2 id="modal-title">Âm thanh</h2><div class="stack" style="gap:12px">' + row('music', 'Nhạc nền', OPT.music) + row('sfx', 'Hiệu ứng âm thanh', S.on) + '</div><p class="small muted">Nút loa trên cùng tắt hoặc bật nhanh toàn bộ âm thanh.</p>');
    $$('.optbtn').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-o');
        if (k === 'music') {
          OPT.music = !OPT.music; store.set('audio-opt', OPT); b.setAttribute('aria-pressed', String(OPT.music));
          M.playing = false; if (OPT.music && S.on) M.start(); else M.stop();
        } else if (k === 'sfx') {
          S.on = !S.on; store.set('sound', S.on); b.setAttribute('aria-pressed', String(S.on));
          var sb = $('#btn-sound'); if (sb) sb.setAttribute('aria-pressed', String(S.on));
          if (S.on && OPT.music) M.start(); else if (!S.on) M.stop();
        }
      });
    });
  }
  document.addEventListener('click', function (e) { if (e.target.closest('[data-sound]')) { e.preventDefault(); soundPanel(); } });

  /* đánh dấu trang đang xem để CSS gọn bớt (VD ẩn hộ chiếu nổi khi đang chơi, không che điểm) */
  function mark() { document.body.setAttribute('data-page', location.hash.slice(1).split('/')[0] || 'trang-chu'); }
  window.addEventListener('hashchange', mark); mark();
})();
