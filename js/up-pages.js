/* ECOCRAYON – tính năng mới (nạp sau cùng, trước EC.start):
   1. Màn chào đầu tiên: nhân vật chào và hướng dẫn
   2. Giới thiệu từng vùng đất bằng nhân vật
   3. Hộ chiếu nổi ở góc phải (khách cũng xem được)
   4. Trang chủ ít chữ, nhiều hình
   5. Mỗi cây bút màu là một nhân vật, có "phim hoạt hình" tự kể nguyên liệu và chất tạo màu
   6. Trò chơi tìm đồ trong bức tranh khu vườn */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, V = EC.voice, P = EC.progress;

  function store(k, v) {
    try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { /* bỏ qua */ }
    return null;
  }
  function has(id) { return !!(A.has && A.has(id)); }
  function prefersReduced() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  var ZSHORT = { 'sac-mau': 'Sắc màu', 'phep-thuat': 'Phép thuật', 'tai-che': 'Tái chế', 'hanh-tinh': 'Hành tinh xanh' };
  function zshort(z) { return ZSHORT[z.id] || z.name; }

  /* ================= 6. TRÒ CHƠI TÌM ĐỒ TRONG BỨC TRANH ================= */
  EC.gameType('scene', function (stage, game, api) {
    var pool = (game.items || []).filter(function (x) { return has(x.art); });
    if (pool.length < 3) throw new Error('Cần ít nhất 3 đồ vật để tìm');
    var n = Math.min(+game.count || 6, pool.length, A.PAINT_SPOTS.length);
    var targets = EC.shuffle(pool).slice(0, n);
    var easy = A.PAINT_SPOTS.filter(function (s) { return s.easy; });
    var others = EC.shuffle(A.PAINT_SPOTS.filter(function (s) { return !s.easy; }));
    var spots = EC.shuffle(easy.concat(others.slice(0, Math.max(0, n - easy.length)))).slice(0, n);
    var found = 0, miss = 0, done = {};
    api.setMax(n * api.pts);

    var items = '', hits = '';
    targets.forEach(function (t, i) {
      var sp = spots[i], r = sp.size * 0.58;
      items += '<g class="sc-item" data-i="' + i + '" transform="translate(' + (sp.x - sp.size / 2) + ' ' + (sp.y - sp.size / 2) + ')">' +
        '<g class="sc-pop"><circle class="sc-ring" cx="' + sp.size / 2 + '" cy="' + sp.size / 2 + '" r="' + (sp.size * 0.62) + '"/>' + A.nest(t.art, 0, 0, sp.size) + '</g></g>';
      hits += '<circle class="sc-hit" data-i="' + i + '" cx="' + sp.x + '" cy="' + sp.y + '" r="' + r + '"/>';
    });
    stage.innerHTML =
      '<div class="sc-list sheet" role="list" aria-label="Các bạn cần tìm">' + targets.map(function (t, i) {
        return '<div class="sc-chip" role="listitem" data-i="' + i + '"><span class="sc-pic">' + EC.pic(t.art, '', t.name) + '</span><span class="sc-name">' + esc(t.name) + '</span><span class="sc-tick" aria-hidden="true">✓</span></div>';
      }).join('') + '</div>' +
      '<div class="sc-wrap"><svg class="sc-art" viewBox="0 0 800 560" role="group" aria-label="Bức tranh khu vườn. Chạm vào bạn rau củ đang trốn.">' + A.paintBack() + '<g class="sc-items">' + items + '</g>' + A.paintFront() + '<g class="sc-hits">' + hits + '</g></svg></div>' +
      '<div class="row sc-tools"><button class="btn btn-ghost" type="button" id="sc-hint">Gợi ý</button></div>';
    var svg = $('.sc-art', stage), hintTimer = null;
    api.say('Tìm các bạn trong danh sách đang trốn trong bức tranh. Chạm vào bạn ấy nhé!', 'happy');

    function chip(i) { return $('.sc-chip[data-i="' + i + '"]', stage); }
    function ping(i) {
      var ring = $('.sc-item[data-i="' + i + '"] .sc-ring', svg), c = chip(i);
      if (ring) ring.classList.add('hint'); if (c) c.classList.add('hint');
      clearTimeout(hintTimer);
      hintTimer = setTimeout(function () { $$('.hint', stage).forEach(function (x) { x.classList.remove('hint'); }); }, 2600);
    }
    function nextUnfound() { for (var i = 0; i < targets.length; i++) if (!done[i]) return i; return -1; }
    $('#sc-hint', stage).addEventListener('click', function () {
      var i = nextUnfound(); if (i < 0) return;
      S.play('pop'); ping(i);
      api.say('Gợi ý: ' + (targets[i].clue || 'Nhìn kỹ nhé!'), 'think');
    });
    EC.onLeave(function () { clearTimeout(hintTimer); });

    svg.addEventListener('click', function (e) {
      var h = e.target.closest ? e.target.closest('.sc-hit') : null;
      if (!h) {
        miss++;
        S.play('bad'); api.say(miss >= 3 ? 'Chưa thấy! Bấm nút Gợi ý nhé.' : 'Chưa thấy. Thử chỗ khác nhé!', 'think');
        if (miss >= 3 && miss % 3 === 0) { var j = nextUnfound(); if (j >= 0) ping(j); }
        return;
      }
      var i = +h.getAttribute('data-i'); if (done[i]) return;
      done[i] = true; found++;
      var t = targets[i], g = $('.sc-item[data-i="' + i + '"]', svg), pts = miss <= 2 ? api.pts : Math.round(api.pts / 2);
      miss = 0;
      g.classList.add('found'); svg.querySelector('.sc-hits').insertAdjacentElement('beforebegin', g);   /* đưa lên trên cùng cho bé thấy rõ */
      h.remove();
      chip(i).classList.add('found');
      api.add(pts); api.progress(found, n);
      var prog = P.data; if (!prog.cards[t.art]) { prog.cards[t.art] = Date.now(); P.save(); }
      S.play('sparkle');
      api.good('Tìm thấy rồi! Đó là ' + t.name + '. ' + (t.fact || ''), g);
      if (found === n) setTimeout(function () { api.finish(); }, 900);
    });
  });

  /* ================= 5. BẠN BÚT MÀU TỰ KỂ CHUYỆN (phim hoạt hình nhỏ) ================= */
  var FROM = {
    den: 'Mình lấy màu từ rễ củ dền.', nghe: 'Mình lấy màu từ củ nghệ.', 'la-dua': 'Mình lấy màu từ lá dứa.',
    'dau-biec': 'Mình lấy màu từ hoa đậu biếc.', 'bap-cai': 'Mình lấy màu từ lá bắp cải tím.', 'ca-rot': 'Mình lấy màu từ củ cà rốt.',
    than: 'Mình lấy màu từ than của cây tre.'
  };
  function scenesFor(c) {
    var sc = [];
    sc.push({ kind: 'ing', cap: 'Chào bé! Mình là bút ' + c.name.toLowerCase() + '.', mood: 'wow' });
    sc.push({ kind: 'ing', cap: FROM[c.id] || ('Mình lấy màu từ ' + String(c.part).toLowerCase() + '.'), mood: 'talk' });
    sc.push({ kind: 'pigment', cap: 'Chất tạo màu của mình là ' + c.pigment + '.', mood: 'talk' });
    c.film.forEach(function (f, i) { sc.push({ kind: 'film', step: i, cap: f, adult: /sáp ấm|sấy|nung|đổ khuôn/i.test(f), mood: 'talk' }); });
    sc.push({ kind: 'end', cap: 'Bé hãy vẽ thật nhiều cùng mình nhé!', mood: 'wow' });
    return sc;
  }
  function sceneArt(c, sc) {
    if (sc.kind === 'ing') return '<div class="cs-art cs-ing">' + A.ingredient(c.id, 'cs-ing-img', c.name) + '<span class="cs-spark s1"></span><span class="cs-spark s2"></span><span class="cs-spark s3"></span></div>';
    if (sc.kind === 'pigment') return '<div class="cs-art cs-pig"><span class="cs-drop" style="--hex:' + c.hex + '"></span><b class="cs-pigname">' + esc(c.pigment) + '</b>' + A.ingredient(c.id, 'cs-mini', '') + '</div>';
    if (sc.kind === 'film') return '<div class="cs-art cs-film"><span class="cs-step">' + (sc.step + 1) + '</span>' + A.film(sc.step, c) + (sc.adult ? '<span class="cs-adult">Người lớn làm</span>' : '') + '</div>';
    return '<div class="cs-art cs-end">' + A.crayon(c.hex, 'cs-crayon', c.name) + '<span class="cs-star s1">' + A.star() + '</span><span class="cs-star s2">' + A.star() + '</span><span class="cs-star s3">' + A.star() + '</span></div>';
  }
  EC.crayonShow = function (box, c) {
    var scenes = scenesFor(c), i = -1, timer = null, playing = false, DUR = 4200;
    box.innerHTML =
      '<div class="cshow" style="--hex:' + c.hex + '">' +
        '<div class="cshow-stage">' +
          '<div class="cshow-bg" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
          '<div class="cshow-char" id="cs-char"></div>' +
          '<div class="cshow-main"><div class="bubble cshow-bubble"><p id="cs-cap" aria-live="polite"></p></div><div id="cs-scene"></div></div>' +
          '<button class="cshow-start" type="button" id="cs-start"><span class="cshow-play" aria-hidden="true"></span><span>Xem phim</span></button>' +
        '</div>' +
        '<div class="cshow-bar" id="cs-bar" role="group" aria-label="Các cảnh phim">' + scenes.map(function (_, k) { return '<button type="button" class="cs-seg" data-k="' + k + '" aria-label="Cảnh ' + (k + 1) + '"></button>'; }).join('') + '</div>' +
        '<div class="row cshow-ctl"><button class="btn btn-ghost btn-sm" type="button" id="cs-prev" aria-label="Cảnh trước">‹</button><button class="btn btn-sm" type="button" id="cs-play">Dừng</button><button class="btn btn-ghost btn-sm" type="button" id="cs-next" aria-label="Cảnh sau">›</button></div>' +
      '</div>';
    var wrap = $('.cshow', box), ch = $('#cs-char', box), cap = $('#cs-cap', box), scn = $('#cs-scene', box), startBtn = $('#cs-start', box), playBtn = $('#cs-play', box);
    ch.innerHTML = A.crayonChar(c, 'happy');
    wrap.classList.add('idle');
    function paintBar() { $$('.cs-seg', box).forEach(function (b, k) { b.classList.toggle('on', k <= i); b.classList.toggle('now', k === i); }); }
    function show(k, speak) {
      i = Math.max(0, Math.min(scenes.length - 1, k));
      var sc = scenes[i];
      wrap.classList.remove('idle'); wrap.classList.toggle('talking', playing);
      ch.innerHTML = A.crayonChar(c, playing ? (sc.mood === 'wow' ? 'wow' : 'talk') : 'happy');
      cap.textContent = sc.cap;
      scn.innerHTML = sceneArt(c, sc);
      scn.firstElementChild.classList.remove('in'); void scn.offsetWidth; scn.firstElementChild.classList.add('in');
      paintBar();
      if (speak !== false) { S.babble(sc.cap, 'besap'); if (V && V.say) V.say(sc.cap); }
      if (i === scenes.length - 1) EC.reward({ once: 'film-' + c.id, leaves: 1, why: 'Xem phim bút ' + c.name.toLowerCase() });
    }
    function stop() {
      clearInterval(timer); timer = null; playing = false; wrap.classList.remove('talking');
      playBtn.textContent = i >= scenes.length - 1 ? 'Xem lại' : 'Tiếp tục';
      if (i >= 0) ch.innerHTML = A.crayonChar(c, 'happy');
    }
    function play() {
      if (i >= scenes.length - 1) i = -1;
      playing = true; startBtn.hidden = true; playBtn.textContent = 'Dừng';
      S.play('pop'); show(i + 1);
      clearInterval(timer);
      timer = setInterval(function () { if (i < scenes.length - 1) show(i + 1); else { i = -1; show(0); } }, DUR);
    }
    startBtn.addEventListener('click', play);
    playBtn.addEventListener('click', function () { if (playing) stop(); else play(); });
    $('#cs-prev', box).addEventListener('click', function () { var was = playing; stop(); startBtn.hidden = true; show(i - 1); if (was) { playing = true; playBtn.textContent = 'Dừng'; timer = setInterval(function () { if (i < scenes.length - 1) show(i + 1); else stop(); }, DUR); } });
    $('#cs-next', box).addEventListener('click', function () { var was = playing; stop(); startBtn.hidden = true; show(i + 1); if (was) { playing = true; playBtn.textContent = 'Dừng'; timer = setInterval(function () { if (i < scenes.length - 1) show(i + 1); else stop(); }, DUR); } });
    $$('.cs-seg', box).forEach(function (b) { b.addEventListener('click', function () { stop(); startBtn.hidden = true; show(+b.getAttribute('data-k')); }); });
    var io = null;
    function auto() { if (!playing && i < 0) play(); }
    if (window.IntersectionObserver) { io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { auto(); io.disconnect(); } }, { threshold: 0.35 }); io.observe(wrap); } else auto();
    EC.onLeave(function () { clearInterval(timer); if (io) io.disconnect(); });
    paintBar();
  };

  /* Trang một màu: thay phim cũ bằng bạn bút màu, thay bút tĩnh bằng nhân vật */
  function enhanceColorPage(view, id) {
    var c = EC.colorById(id); if (!c) return;
    var art = $('.cband-art', view);
    if (art) art.innerHTML = A.crayonChar(c, 'wow', 'cband-char') + A.ingredient(c.id, '', c.name);
    var film = $('#film', view);
    if (film) {
      var sec = film.closest('section'); if (sec) { var h = $('h2 .title-scribble', sec); if (h) h.textContent = 'Xem phim của bút ' + c.name.toLowerCase(); }
      var mount = document.createElement('div'); mount.id = 'cs-mount'; film.replaceWith(mount);
      EC.crayonShow(mount, c);
    }
  }

  /* ================= 3. SỔ BÉ NGOAN NỔI Ở GÓC PHẢI ================= */
  var fab = null, pop = null;
  function fabBuild() {
    if (fab) return;
    fab = document.createElement('div'); fab.className = 'ppfab'; fab.id = 'ppfab';
    fab.innerHTML = '<button class="ppfab-btn" type="button" aria-expanded="false" aria-controls="pppop" aria-label="Sổ Bé Ngoan"><span class="ppfab-ring"></span><span class="ppfab-ico" style="font-size:28px;line-height:1">🌸</span><span class="ppfab-n"></span></button>' +
      '<div class="pppop" id="pppop" hidden></div>';
    document.body.appendChild(fab); pop = $('#pppop', fab);
    $('.ppfab-btn', fab).addEventListener('click', function () {
      var open = pop.hidden; pop.hidden = !open; this.setAttribute('aria-expanded', String(open));
      if (open) { fabPop(); S.play('pop'); }
    });
    document.addEventListener('click', function (e) { if (pop && !pop.hidden && !e.target.closest('#ppfab')) { pop.hidden = true; $('.ppfab-btn', fab).setAttribute('aria-expanded', 'false'); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && pop && !pop.hidden) { pop.hidden = true; $('.ppfab-btn', fab).setAttribute('aria-expanded', 'false'); } });
    pop.addEventListener('click', function (e) { if (e.target.closest('a')) { pop.hidden = true; $('.ppfab-btn', fab).setAttribute('aria-expanded', 'false'); } });
  }
  var lastBadges = -1;
  function fabPaint() {
    if (!fab) return;
    var T, zs;
    try { T = EC.totals(); zs = EC.zones(); } catch (e) { return; }
    var pct = zs.length ? Math.round(T.badges / zs.length * 100) : 0;
    fab.style.setProperty('--pp', pct + '%');
    $('.ppfab-n', fab).textContent = T.badges + '/' + zs.length;
    if (lastBadges >= 0 && T.badges > lastBadges) { fab.classList.remove('cheer'); void fab.offsetWidth; fab.classList.add('cheer'); }
    lastBadges = T.badges;
    if (!pop.hidden) fabPop();
  }
  function fabPop() {
    var prof = EC.auth.profile(), prog = P.data, T = EC.totals(), lv = EC.levelOf(prog.xp), zs = EC.zones();
    pop.innerHTML =
      '<div class="pp-head">' + EC.avatarHTML(prof, 46) + '<div class="stack" style="gap:2px;min-width:0"><b class="pp-name">' + esc(EC.auth.isGuest() ? 'Sổ Bé Ngoan' : prof.displayName) + '</b><span class="small muted">Cấp ' + (lv.idx + 1) + ' · ' + esc(lv.name) + '</span></div></div>' +
      '<div class="meter xp" role="progressbar" aria-label="Điểm kinh nghiệm" aria-valuenow="' + lv.pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + lv.pct + '%"></span></div>' +
      '<div class="pp-stamps">' + zs.map(function (z) {
        var got = !!prog.badges[z.id];
        return '<a class="pp-stamp' + (got ? ' got' : '') + '" href="#vung/' + z.id + '" title="' + esc(z.name) + '">' + A.medal(z.badge.icon, 'var(--t-' + z.color + ')', got) + '<span>' + esc(zshort(z)) + '</span></a>';
      }).join('') + '</div>' +
      '<div class="pp-line"><span>' + A.star() + ' <b>' + T.stars + '</b>/' + T.starsMax + ' sao</span><span><b>' + prog.xp + '</b> XP</span></div>' +
      '<a class="btn btn-sm pp-open" href="#so-be-ngoan">🌸 Mở Sổ Bé Ngoan</a>';
  }

  /* ================= 2. GIỚI THIỆU VÙNG ĐẤT BẰNG NHÂN VẬT ================= */
  var INTRO = {
    'sac-mau': { say: 'Chào bé, mình là Mầm Xanh! Đây là Vương quốc sắc màu. Cùng tìm lại màu cho khu vườn nhé!',
      learn: [['sunflower', 'Nhận biết màu'], ['ing-ca-rot', 'Màu rau củ'], ['b-crayon', 'Bút màu thiên nhiên']] },
    'phep-thuat': { say: 'Xin chào, mình là Giáo sư ECO! Đây là Phòng thí nghiệm phép thuật. Ta cùng pha màu và làm khoa học vui nhé!',
      learn: [['b-beaker', 'Pha màu'], ['ing-bap-cai', 'Nước đổi màu'], ['b-bowl', 'Họa sĩ nhí']] },
    'tai-che': { say: 'Bíp bíp! Mình là Rô-bốt Tái Chế. Đây là Thành phố tái chế. Giúp mình cứu nhà máy nhé!',
      learn: [['b-bin', 'Phân loại rác'], ['b-recycle', 'Tái sử dụng'], ['factory', 'Nhà máy xanh']] },
    'hanh-tinh': { say: 'Chào bé! Mình là Bạn Trái Đất. Đây là Hành tinh xanh. Cùng giữ biển sạch và trồng rừng nhé!',
      learn: [['turtle', 'Giữ biển sạch'], ['tree', 'Trồng rừng'], ['b-star', 'Siêu anh hùng xanh']] }
  };
  function zoneIntro(z) {
    var d = INTRO[z.id] || { say: z.hello, learn: [] };
    var learn = d.learn.filter(function (l) { return has(l[0]); });
    EC.modal(
      '<div class="zintro c-' + z.color + '">' +
        '<div class="zi-char">' + A.character(z.char, 'wow') + '</div>' +
        '<div class="zi-name"><b>' + esc(z.charName) + '</b><span>' + esc(z.charRole) + '</span></div>' +
        '<div class="bubble zi-bubble"><p id="modal-title">' + esc(d.say) + '</p>' + EC.sayBtn(d.say) + '</div>' +
        '<p class="eyebrow zi-h">Ở đây bé sẽ học</p>' +
        '<div class="zi-learn">' + learn.map(function (l) { return '<div><span>' + A.thing(l[0]) + '</span><b>' + esc(l[1]) + '</b></div>'; }).join('') + '</div>' +
        '<div class="row"><button class="btn btn-big" type="button" data-close>Cùng khám phá!</button></div>' +
      '</div>');
    S.play('boing'); S.babble(d.say, z.char);
    if (V && V.say) setTimeout(function () { V.say(d.say); }, 400);
  }
  function zoneEnhance(view, zid) {
    var z = EC.zoneById(zid); if (!z || z.hidden) return;
    var g = $('.zband-guide', view);
    if (g) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn btn-sm zi-again'; b.textContent = 'Nghe ' + z.charName + ' giới thiệu';
      b.addEventListener('click', function () { zoneIntro(z); });
      g.appendChild(b);
    }
    var key = 'ec_zi_' + z.id;
    if (!store(key)) {
      store(key, '1');
      var tries = 0;
      (function wait() {   /* chờ hiệu ứng mở khóa vùng đất (nếu có) xong rồi mới giới thiệu */
        if ($('.unlock-fx') && tries++ < 20) { setTimeout(wait, 250); return; }
        if (location.hash.indexOf('#vung/' + z.id) === 0) zoneIntro(z);
      })();
    }
  }

  /* ================= 1. KHÔNG CHẶN TRANG CHỦ BẰNG POPUP ================= */
  function welcome() { store('ec_hello', '1'); }

  /* ================= 4. TRANG CHỦ 3D THOÁNG ĐẸP, ÍT CHỮ, DỄ HIỂU ================= */
  EC.route('trang-chu', function (view) {
    var zs = EC.zones(), T = EC.totals();
    var ZIMG = EC.ZONE_IMG || {
      'sac-mau': 'images/zone-sac-mau.jpg',
      'phep-thuat': 'images/zone-phep-thuat.jpg',
      'tai-che': 'images/zone-tai-che.jpg',
      'hanh-tinh': 'images/zone-hanh-tinh.jpg'
    };
    view.innerHTML =
      /* 1. HERO 3D LỚN, NHÂN VẬT HƯỚNG DẪN & NÚT BẮT ĐẦU KHÁM PHÁ NỔI BẬT */
      '<section class="hero3d"><div class="wrap hero3d-grid">' +
        '<div class="hero3d-copy">' +
          '<span class="hero3d-pill">🌿 Bút sáp từ rau củ thiên nhiên</span>' +
          '<h1 class="h1">Khám phá thế giới <span class="w2">ECOCRAYON</span></h1>' +
          '<div class="hero3d-guide">' +
            EC.mascotLine('Chào bé! Mình là Bé Sáp. Cùng học ở Trường học và khám phá 4 vùng đất sắc màu nhé!', 'wow', 'home-guide', 'besap') +
          '</div>' +
          '<div class="hero3d-cta">' +
            '<a class="btn btn-hero-main" href="#kham-pha">🚀 Bắt đầu khám phá</a>' +
            '<a class="btn btn-ghost" href="#truong-hoc">🏫 Vào Trường Học</a>' +
          '</div>' +
        '</div>' +
        '<div class="hero3d-visual">' +
          '<img src="images/hero-ecocrayon.jpg" alt="Bé Sáp ECOCRAYON cùng 7 cây bút sáp và rau củ thiên nhiên" fetchpriority="high" decoding="async">' +
        '</div>' +
      '</div></section>' +

      /* 2. TRUNG TÂM HỌC TẬP: TRƯỜNG HỌC ECOCRAYON */
      '<section class="section-tight"><div class="wrap">' +
        '<a class="school-hero-card" href="#truong-hoc">' +
          '<div class="shc-art">' + (EC.artScenes ? EC.artScenes.school() : '<img src="images/school-exterior.jpg" alt="Trường Học ECOCRAYON 3D">') + '</div>' +
          '<div class="shc-copy">' +
            '<span class="shc-tag">TRUNG TÂM HỌC TẬP</span>' +
            '<h2 class="h2">🏫 Trường Học ECOCRAYON</h2>' +
            '<p class="shc-desc">Học nhanh qua 4 lớp học trước khi lên đường khám phá 4 vùng đất!</p>' +
            '<div class="shc-pills"><span>🎨 Nghệ thuật</span><span>🧪 Khoa học</span><span>♻️ Môi trường</span><span>🌱 Thiên nhiên</span></div>' +
            '<span class="btn btn-sm">🚪 Bước vào trường ➜</span>' +
          '</div>' +
        '</a>' +
      '</div></section>' +

      /* 3. 4 VÙNG KHÁM PHÁ 3D ĐẶC TRƯNG */
      '<section class="section-tight"><div class="wrap stack" style="gap:16px">' +
        EC.head({ title: '🗺️ 4 Vùng Khám Phá', sc: '--c-la-dua', side: '<a class="btn btn-sm btn-ghost" href="#kham-pha">Xem tất cả ➜</a>' }) +
        '<div class="home-zones3d">' + zs.map(function (z) {
          var s = EC.zoneStats(z);
          return '<a class="hzone3d c-' + z.color + (s.badge ? ' done' : '') + '" href="#vung/' + z.id + '">' +
            '<div class="hz3-pic">' + (EC.artScenes ? EC.artScenes.zone(z.id) : '<img src="' + (ZIMG[z.id] || '') + '" alt="' + esc(z.name) + '">') +
              '<span class="hz3-char">' + A.character(z.char, s.badge ? 'wow' : 'happy') + '</span>' +
            '</div>' +
            '<div class="hz3-body"><b>' + esc(z.name) + '</b><span class="hz-badge">' + (s.badge ? '🏅 ' + esc(z.badge.name) : '⭐ ' + s.stars + '/' + s.starsMax + ' sao') + '</span></div>' +
          '</a>';
        }).join('') + '</div>' +
      '</div></section>' +

      /* 4. LỐI VÀO NHANH: THẾ GIỚI TIẾNG ANH, SỔ BÉ NGOAN & 7 BẠN BÚT SÁP */
      '<section class="section-tight"><div class="wrap">' +
        '<div class="home-quick">' +
          '<a class="hq-card hq1" href="#tieng-anh"><span class="hq-ico">🌍</span><div><b>ENGLISH WORLD – Thế giới tiếng Anh</b><span>6 hoạt động học tiếng Anh vui nhộn qua hình &amp; âm thanh</span></div></a>' +
          '<a class="hq-card hq2" href="#so-be-ngoan"><span class="hq-ico">🌸</span><div><b>Sổ Bé Ngoan (' + T.badges + '/4)</b><span>Lưu 4 huy hiệu, sao thưởng &amp; tiến trình của bé</span></div></a>' +
          '<a class="hq-card hq3" href="#vuon-mau"><span class="hq-ico">🖍️</span><div><b>7 Bạn Bút Sáp Thiên Nhiên</b><span>Khám phá màu sắc từ rau củ quanh bé</span></div></a>' +
        '</div>' +
      '</div></section>';
  }, '');

  /* ================= GẮN VÀO TRANG SAU KHI VẼ XONG ================= */
  var view = $('#view'), timer = null;
  function afterRender() {
    var first = view.firstElementChild; if (!first || first._upDone) return;
    first._upDone = true;
    var name = ''; try { name = decodeURIComponent(location.hash.slice(1)); } catch (e) { name = location.hash.slice(1); }
    if (name.indexOf('mau-') === 0) enhanceColorPage(view, name.slice(4));
    else if (name.indexOf('vung/') === 0) zoneEnhance(view, name.slice(5));
    fabPaint();
  }
  if (view && window.MutationObserver) {
    new MutationObserver(function () { clearTimeout(timer); timer = setTimeout(afterRender, 0); }).observe(view, { childList: true });
  }

  /* ================= KHỞI ĐỘNG ================= */
  var oldStart = EC.start;
  EC.start = function () {
    fabBuild();
    oldStart();
    fabPaint();
    ['ec:progress', 'ec:auth', 'ec:content'].forEach(function (ev) { document.addEventListener(ev, fabPaint); });
    welcome();
  };
})();
