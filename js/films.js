/* ECOCRAYON – phim tình huống: hoạt hình chạy ngay trong trang, bé xem rồi chọn cách xử lý. */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, M = EC.music, V = EC.voice, P = EC.progress;
  var K = '#2B2352';

  /* bạn nhỏ trong phim */
  function kid(mood, shirt, hair) {
    var mouth = mood === 'sad' ? 'M38 56 q12 -9 24 0' : mood === 'wow' ? 'M44 52 q6 12 12 0 q-6 -7 -12 0' : 'M37 50 q13 14 26 0';
    return '<svg viewBox="0 0 100 150" stroke="' + K + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M36 112 v28 M64 112 v28" stroke-width="9"/><path d="M30 142 h12 M58 142 h12" stroke-width="7"/>' +
      '<path d="M28 74 Q50 62 72 74 L78 116 H22 Z" fill="' + (shirt || '#FF8A3D') + '"/>' +
      '<path class="arm-l" d="M28 80 L8 104"stroke-width="8" fill="none"/><path class="arm-r" d="M72 80 L92 104" stroke-width="8" fill="none"/>' +
      '<circle cx="50" cy="40" r="32" fill="#FFD9B5"/><path d="M18 36 Q16 4 50 6 Q84 4 82 36 Q66 14 50 22 Q34 14 18 36 Z" fill="' + (hair || '#4A2E22') + '"/>' +
      '<circle cx="38" cy="38" r="3.5" fill="' + K + '"/><circle cx="62" cy="38" r="3.5" fill="' + K + '"/>' +
      '<circle cx="29" cy="49" r="5" fill="#FF9EAA" stroke="none"/><circle cx="71" cy="49" r="5" fill="#FF9EAA" stroke="none"/>' +
      '<path d="' + mouth + '" fill="' + (mood === 'wow' ? '#7A2B3A' : 'none') + '"/></svg>';
  }
  function tap(on) {
    return '<svg viewBox="0 0 120 150" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"><path d="M0 24 H62 Q88 24 88 52 V62 H66 V52 Q66 46 58 46 H0 Z" fill="#C8CDD3"/><rect x="30" y="6" width="16" height="18" fill="#C8CDD3"/><rect x="20" y="2" width="36" height="9" rx="4" fill="#E02B6B"/>' +
      (on ? '<path class="water" d="M70 62 h14 l3 62 h-20 Z" fill="#6CC6F2" stroke="none"/>' : '') + '<path d="M40 124 h76 l-8 24 h-60 Z" fill="#FFFFFF"/></svg>';
  }
  function art(a) {
    var t = a[0];
    if (t === 'kid') return kid(a[5], '#FF8A3D');
    if (t === 'em') return kid(a[5], '#7B6CF0', '#2E2018');
    if (t === 'ch') return A.character(a[5], a[6] || 'happy');
    if (t === 'tap') return tap(a[5]);
    if (t === 'anim') return EC.anim(a[5]);
    return EC.pic(a[5]);
  }
  function bath(bad) {
    var s = '<svg class="zscene" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice"><rect width="400" height="180" fill="' + (bad ? '#D6D8DC' : '#CDEEFA') + '"/>', x;
    for (x = 0; x <= 400; x += 40) s += '<path d="M' + x + ' 0 V130" stroke="#fff" stroke-width="2"/>';
    for (x = 20; x < 130; x += 36) s += '<path d="M0 ' + x + ' H400" stroke="#fff" stroke-width="2"/>';
    return s + '<rect y="130" width="400" height="50" fill="' + (bad ? '#AEB2B8' : '#F2C98A') + '"/></svg>';
  }

  /* mỗi cảnh: c = chữ lớn trên màn, s = lời kể, a = [loại, trái%, đáy%, rộng%, chuyển động, tham số...] */
  var FILMS = {
    'sac-mau': { title: 'Bông hoa của ai?', bg: 'sac-mau', icon: ['flower'],
      intro: [
        { c: 'Vườn hoa đẹp quá!', s: 'Một buổi sáng, Bi và Mầm Xanh ra vườn. Hoa nở thật đẹp!', a: [['kid', 8, 4, 22, 'walk', 'happy'], ['ch', 70, 4, 20, 'hop', 'mam'], ['pic', 40, 6, 14, 'sway', 'flower'], ['pic', 55, 8, 12, 'sway', 'flower'], ['pic', 44, 56, 10, 'fly', 'bee']] },
        { c: 'Bi muốn hái hết hoa', s: 'Bi thích quá, muốn hái hết hoa mang về.', a: [['kid', 30, 4, 24, 'hop', 'wow'], ['pic', 55, 6, 15, 'shake', 'flower'], ['pic', 70, 8, 13, 'shake', 'flower'], ['pic', 66, 54, 10, 'fly', 'bee']] }],
      ask: 'Bé khuyên Bi làm gì?',
      good: { label: 'Ngắm và vẽ lại', pic: 'b-crayon', scenes: [
        { c: 'Bi vẽ bông hoa', s: 'Bi ngồi ngắm rồi vẽ lại. Hoa vẫn ở trên cây.', a: [['kid', 18, 4, 24, 'sway', 'happy'], ['pic', 40, 12, 13, 'draw', 'b-crayon'], ['pic', 66, 6, 17, 'sway', 'flower'], ['pic', 66, 52, 11, 'fly', 'bee']] },
        { c: 'Ong vui, hoa tươi!', s: 'Bạn ong có mật, khu vườn luôn tươi đẹp. Bé chọn giỏi lắm!', a: [['kid', 8, 4, 22, 'hop', 'happy'], ['ch', 72, 4, 20, 'hop', 'mam'], ['pic', 42, 6, 16, 'sway', 'flower'], ['pic', 30, 60, 10, 'fly', 'bee'], ['pic', 58, 66, 9, 'fly', 'bee']] }] },
      bad: { label: 'Hái hết hoa', pic: 'flower', scenes: [
        { c: 'Vườn hết hoa rồi', s: 'Ôi! Vườn chẳng còn hoa. Bạn ong đói và buồn.', a: [['kid', 20, 4, 24, 'sway', 'sad'], ['ch', 70, 4, 20, 'sway', 'mam', 'sad'], ['pic', 42, 40, 15, 'fly', 'bee']] }] } },
    'phep-thuat': { title: 'Bút sáp để làm gì?', bg: 'phep-thuat', icon: ['b-crayon'],
      intro: [
        { c: 'Màu từ rau củ', s: 'Giáo sư ECO cho Bi xem cây bút sáp màu làm từ củ dền.', a: [['kid', 8, 4, 22, 'walk', 'wow'], ['ch', 68, 4, 22, 'hop', 'eco'], ['pic', 42, 34, 16, 'spin', 'b-crayon']] },
        { c: 'Em bé đưa lên miệng!', s: 'Em bé tưởng là kẹo, định cho bút vào miệng!', a: [['em', 38, 4, 20, 'sway', 'wow'], ['pic', 52, 20, 12, 'shake', 'b-crayon'], ['kid', 8, 4, 24, 'shake', 'wow']] }],
      ask: 'Bi nên làm gì?',
      good: { label: 'Nhắc em: để vẽ', pic: 'b-crayon', scenes: [
        { c: 'Bút để vẽ, không ăn', s: 'Bi nhẹ nhàng nói: bút để vẽ, không được ăn. Rồi gọi người lớn.', a: [['kid', 18, 4, 24, 'sway', 'happy'], ['em', 55, 4, 20, 'hop', 'happy'], ['pic', 45, 14, 11, 'draw', 'b-crayon']] },
        { c: 'Cùng vẽ thật vui!', s: 'Hai anh em cùng vẽ. Bé chọn giỏi lắm!', a: [['kid', 10, 4, 24, 'hop', 'happy'], ['em', 66, 4, 20, 'hop', 'happy'], ['pic', 40, 30, 20, 'spin', 'flower']] }] },
      bad: { label: 'Cho em nếm', pic: 'tomato', scenes: [
        { c: 'Nguy hiểm! Gọi người lớn', s: 'Không được! Bút sáp không phải đồ ăn. Phải gọi người lớn ngay.', a: [['em', 55, 4, 20, 'shake', 'sad'], ['kid', 15, 4, 24, 'shake', 'sad'], ['ch', 76, 6, 18, 'hop', 'eco', 'think']] }] } },
    'tai-che': { title: 'Chai nhựa của Bi', bg: 'tai-che', icon: ['chainhua'],
      intro: [
        { c: 'Bi uống hết nước', s: 'Bi đi dạo trong thành phố và uống hết chai nước.', a: [['kid', 20, 4, 24, 'walk', 'happy'], ['pic', 42, 22, 9, 'sway', 'chainhua'], ['ch', 70, 4, 20, 'hop', 'robo']] },
        { c: 'Không thấy thùng rác', s: 'Nhìn quanh không thấy thùng rác. Cạnh đó có một dòng suối.', a: [['kid', 10, 4, 24, 'shake', 'wow'], ['pic', 32, 22, 9, 'sway', 'chainhua'], ['anim', 54, 2, 42, 'none', 'suoisach']] }],
      ask: 'Bi nên làm gì?',
      good: { label: 'Giữ lại, tìm thùng', pic: 'b-bin', scenes: [
        { c: 'Đi tìm thùng rác', s: 'Bi cầm chai đi tiếp, tìm đúng thùng rác.', a: [['kid', 10, 4, 24, 'go', 'happy'], ['pic', 70, 4, 22, 'sway', 'b-bin']] },
        { c: 'Chai thành đồ mới!', s: 'Chai nhựa được tái chế thành đồ mới. Bé chọn giỏi lắm!', a: [['anim', 22, 28, 56, 'none', 'recycle'], ['kid', 4, 4, 18, 'hop', 'happy'], ['ch', 78, 4, 18, 'hop', 'robo']] }] },
      bad: { label: 'Vứt xuống suối', pic: 'wave', scenes: [
        { c: 'Suối bẩn mất rồi', s: 'Chai trôi trên suối. Nước bẩn, các bạn cá phải bỏ đi.', a: [['anim', 12, 4, 60, 'none', 'suoi'], ['kid', 74, 4, 22, 'sway', 'sad']] }] } },
    'hanh-tinh': { title: 'Vòi nước chảy hoài', bg: 'bath', icon: ['drop'],
      intro: [
        { c: 'Bi đang đánh răng', s: 'Buổi tối, Bi đánh răng và mở vòi nước.', a: [['kid', 20, 4, 26, 'shake', 'happy'], ['tap', 58, 8, 28, 'none', true]] },
        { c: 'Nước chảy phí quá!', s: 'Nước cứ chảy mãi. Bạn Trái Đất lo lắng.', a: [['kid', 8, 4, 24, 'shake', 'happy'], ['tap', 38, 8, 28, 'none', true], ['ch', 72, 20, 22, 'sway', 'earth', 'sad']] }],
      ask: 'Bé nhắc Bi làm gì?',
      good: { label: 'Khóa vòi lại', pic: 'drop', scenes: [
        { c: 'Tách! Khóa vòi', s: 'Bi khóa vòi khi chải răng, cần súc miệng mới mở.', a: [['kid', 20, 4, 26, 'hop', 'happy'], ['tap', 58, 8, 28, 'none', false]] },
        { c: 'Trái Đất vui ghê!', s: 'Nhiều nước sạch được giữ lại. Bé chọn giỏi lắm!', a: [['kid', 10, 4, 24, 'hop', 'happy'], ['ch', 60, 8, 30, 'hop', 'earth'], ['pic', 42, 56, 10, 'fly', 'drop']] }] },
      bad: { label: 'Cứ để chảy', pic: 'wave', scenes: [
        { c: 'Hết nước sạch rồi', s: 'Nước sạch bị phí rất nhiều. Trái Đất buồn lắm.', a: [['kid', 12, 4, 24, 'sway', 'sad'], ['tap', 40, 8, 26, 'none', false], ['ch', 70, 10, 26, 'sway', 'earth', 'sad']] }] } }
  };
  EC.FILMS = FILMS;
  /* tất cả lời kể, dùng cho phòng thu giọng */
  EC.filmLines = function () {
    var out = [];
    Object.keys(FILMS).forEach(function (k) {
      var f = FILMS[k];
      f.intro.forEach(function (s) { out.push(s.s); }); out.push(f.ask);
      f.good.scenes.concat(f.bad.scenes).forEach(function (s) { out.push(s.s); });
    });
    return out;
  };

  function backdrop(f, bad) { return f.bg === 'bath' ? bath(bad) : A.zoneScene(f.bg, bad ? 0 : 1, { flowers: true }); }
  function actors(list) {
    return list.map(function (a, i) {
      return '<div class="actor m-' + a[4] + (a[0] === 'anim' ? ' framed' : '') + '" style="left:' + a[1] + '%;bottom:' + a[2] + '%;width:' + a[3] + '%;animation-delay:' + (-i * 0.4) + 's">' + art(a) + '</div>';
    }).join('');
  }
  /* thẻ phim nằm đầu danh sách bài học của mỗi vùng đất */
  EC.filmCard = function (id) {
    var f = FILMS[id];
    if (!f) return '';
    var seen = P.data.films && P.data.films[id];
    return '<a class="lessoncard filmcard" href="#phim/' + id + '"><span class="poster-pic">' + backdrop(f) + '<span class="poster-ch">' + A.character({ 'sac-mau': 'mam', 'phep-thuat': 'eco', 'tai-che': 'robo', 'hanh-tinh': 'earth' }[id], 'happy') + '</span><i class="playdot"></i></span>' +
      '<b>' + (seen ? '✓ ' : 'Phim: ') + esc(f.title) + '</b></a>';
  };

  function page(view, name, id) {
    var f = FILMS[id];
    if (!f) { location.replace('#bai-hoc'); return; }
    view.innerHTML = '<section class="section-tight cinema"><div class="wrap stack" style="gap:14px">' +
      '<a class="back" href="#phim">‹ Rạp phim nhỏ</a><h1 class="h2">' + esc(f.title) + '</h1>' +
      '<div class="screen" id="screen"></div>' +
      '<div class="film-bar" id="film-bar"></div><div id="film-under"></div></div></section>';
    var screen = $('#screen', view), bar = $('#film-bar', view), under = $('#film-under', view);
    var list = [], at = 0, part = 'intro', timer = null, paused = false, token = 0;
    function alive() { return screen.isConnected; }
    function stopTimer() { clearTimeout(timer); timer = null; token++; }
    function speaking() { try { return (V.audio && !V.audio.paused && !V.audio.ended) || (window.speechSynthesis && window.speechSynthesis.speaking); } catch (e) { return false; } }

    function cover() {
      screen.innerHTML = backdrop(f) + actors(f.intro[0].a) + '<button type="button" class="bigplay" aria-label="Xem phim"></button>';
      bar.innerHTML = ''; under.innerHTML = '';
      $('.bigplay', screen).addEventListener('click', function () { S.play('pop'); play(f.intro, 'intro'); });
    }
    function play(scenes, p) { list = scenes; part = p; at = 0; paused = false; under.innerHTML = ''; show(); }
    function show() {
      stopTimer();
      var sc = list[at], mine = token, t0 = Date.now(), min = Math.max(3800, sc.s.length * 80);
      screen.classList.remove('paused');
      screen.innerHTML = backdrop(f, part === 'bad') + actors(sc.a) + '<p class="film-cap">' + esc(sc.c) + '</p>';
      bar.innerHTML = '<button type="button" class="btn btn-sm" id="f-pause">❚❚ Dừng</button><span class="dots">' + list.map(function (_, i) { return '<i class="' + (i < at ? 'done' : i === at ? 'now' : '') + '" style="--d:' + min + 'ms"></i>'; }).join('') + '</span><button type="button" class="btn btn-sm btn-ghost" id="f-next">Tiếp ›</button>';
      $('#f-pause', bar).addEventListener('click', toggle);
      $('#f-next', bar).addEventListener('click', function () { V.stop(); advance(); });
      V.say(sc.s);
      (function wait() {
        timer = setTimeout(function () {
          if (mine !== token || !alive()) return;
          var t = Date.now() - t0;
          if (t < min || (speaking() && t < min + 7000)) { wait(); return; }
          advance();
        }, 250);
      })();
    }
    function toggle() {
      paused = !paused;
      if (paused) { stopTimer(); V.stop(); screen.classList.add('paused'); bar.classList.add('paused'); $('#f-pause', bar).textContent = '▶ Xem tiếp'; }
      else { bar.classList.remove('paused'); show(); }
    }
    function advance() {
      stopTimer();
      if (!alive()) return;
      if (at < list.length - 1) { at++; show(); return; }
      if (part === 'intro') ask(); else if (part === 'good') done(); else retry();
    }
    function ask() {
      bar.innerHTML = '';
      screen.innerHTML = backdrop(f) + actors(f.intro[f.intro.length - 1].a) + '<p class="film-cap q">' + esc(f.ask) + '</p>';
      var opts = EC.shuffle(['good', 'bad']);
      under.innerHTML = '<div class="choices">' + opts.map(function (k, i) { return '<button type="button" class="choice c' + i + '" data-k="' + k + '">' + EC.pic(f[k].pic) + '<span>' + esc(f[k].label) + '</span></button>'; }).join('') + '</div>';
      V.say(f.ask);
      $$('.choice', under).forEach(function (b) {
        b.addEventListener('click', function () { var k = b.getAttribute('data-k'); V.stop(); S.play(k === 'good' ? 'sparkle' : 'pop'); play(f[k].scenes, k); screen.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
      });
    }
    function nextLesson() {
      var z = EC.zones().filter(function (x) { return x.id === id; })[0], l = z && z.lessons && z.lessons[0];
      return l ? '<a class="btn btn-big" href="#bai-hoc/' + l.id + '">Học bài 1 ›</a>' : '';
    }
    function done() {
      if (!P.data.films) P.data.films = {};
      P.data.films[id] = Date.now(); P.save();
      bar.innerHTML = '';
      $('.film-cap', screen).textContent = 'Hoan hô! 🎉';
      if (EC.burst) EC.burst(screen);
      under.innerHTML = '<div class="row film-end">' + nextLesson() + '<a class="btn btn-ghost" href="#vung/' + id + '">Chơi trò chơi</a><button type="button" class="btn btn-ghost" id="f-again">↻ Xem lại</button></div>';
      $('#f-again', under).addEventListener('click', cover);
    }
    function retry() {
      bar.innerHTML = '';
      under.innerHTML = '<div class="row film-end"><button type="button" class="btn btn-big" id="f-retry">Chọn lại nào!</button></div>';
      $('#f-retry', under).addEventListener('click', function () { V.stop(); ask(); });
    }
    function leave() { if (!alive() || location.hash.indexOf('#phim/' + id) !== 0) { stopTimer(); V.stop(); window.removeEventListener('hashchange', leave); } }
    window.addEventListener('hashchange', leave);
    document.addEventListener('visibilitychange', function hide() { if (!alive()) { document.removeEventListener('visibilitychange', hide); return; } if (document.hidden && timer && !paused) toggle(); });
    cover();
  }
  function cinemaHub(view) {
    view.innerHTML = '<section class="section-tight cinema"><div class="wrap stack" style="gap:22px">' +
      '<a class="back" href="#trang-chu">‹ Trang chủ</a>' +
      EC.head({ title: '🎬 Rạp Phim Nhỏ ECOCRAYON', sc: '--c-bap-cai' }) +
      '<div class="sheet stack" style="gap:12px"><h2 class="h3">🖍️ Gặp đội 7 bạn bút sáp</h2><div id="cinema-intro"></div></div>' +
      '<div class="stack" style="gap:12px"><h2 class="h3">📺 4 Phim tình huống tương tác</h2><div class="lessoncards cinema-grid">' +
        Object.keys(FILMS).map(function (k) { return EC.filmCard(k); }).join('') +
      '</div></div>' +
    '</div></section>';
    if (EC.introFilm) EC.introFilm($('#cinema-intro', view));
  }
  EC.route('phim', cinemaHub, 'Rạp phim nhỏ');
  EC.route('phim/', page, function (n, id) { return FILMS[id] ? FILMS[id].title : 'Phim tình huống'; });
})();
