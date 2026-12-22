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

  /* ================= 3. PHIẾU BÉ NGOAN NỔI Ở GÓC PHẢI ================= */
  var fab = null, pop = null;
  function fabBuild() {
    if (fab) return;
    fab = document.createElement('div'); fab.className = 'ppfab'; fab.id = 'ppfab';
    fab.innerHTML = '<button class="ppfab-btn" type="button" aria-expanded="false" aria-controls="pppop" aria-label="Phiếu bé ngoan"><span class="ppfab-ring"></span><span class="ppfab-ico" style="font-size:28px;line-height:1">🌸</span><span class="ppfab-n"></span></button>' +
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
      '<div class="pp-head">' + EC.avatarHTML(prof, 46) + '<div class="stack" style="gap:2px;min-width:0"><b class="pp-name">' + esc(EC.auth.isGuest() ? 'Phiếu bé ngoan' : prof.displayName) + '</b><span class="small muted">Cấp ' + (lv.idx + 1) + ' · ' + esc(lv.name) + '</span></div></div>' +
      '<div class="meter xp" role="progressbar" aria-label="Điểm kinh nghiệm" aria-valuenow="' + lv.pct + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + lv.pct + '%"></span></div>' +
      '<div class="pp-stamps">' + zs.map(function (z) {
        var got = !!prog.badges[z.id];
        return '<a class="pp-stamp' + (got ? ' got' : '') + '" href="#vung/' + z.id + '" title="' + esc(z.name) + '">' + A.medal(z.badge.icon, 'var(--t-' + z.color + ')', got) + '<span>' + esc(zshort(z)) + '</span></a>';
      }).join('') + '</div>' +
      '<div class="pp-line"><span>' + A.star() + ' <b>' + T.stars + '</b>/' + T.starsMax + ' sao</span><span><b>' + prog.xp + '</b> XP</span></div>' +
      '<a class="btn btn-sm pp-open" href="#ho-chieu">🌸 Mở Phiếu bé ngoan</a>';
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

  /* ================= 1. MÀN CHÀO ĐẦU TIÊN ================= */
  function welcome() {
    if (store('ec_hello')) return;
    var h = location.hash.replace(/^#/, ''); if (h && h !== 'trang-chu') { store('ec_hello', '1'); return; }
    var box = document.createElement('div');
    box.className = 'welcome welcome2'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Chào mừng đến ECOCRAYON');
    box.innerHTML = '<div class="wl-card"><button class="wl-skip" type="button" data-skip>Bỏ qua</button><h2 class="wl-title">ECOCRAYON</h2><p class="wl-sub">Chào mừng bé đến với thế giới sắc màu thiên nhiên!</p>' +
      EC.castHTML() + '<div class="row" style="justify-content:center;gap:12px"><button class="btn wl-start" type="button" data-school>🏫 Vào Trường Học</button><button class="btn wl-start c-la-dua" type="button" data-start>🗺️ Khám phá 4 vùng</button></div><p class="small muted">Chạm vào 7 bạn bút để nghe lời chào!</p></div>';
    document.body.appendChild(box); document.body.classList.add('has-welcome');
    EC.bindCast(box);
    function close() { store('ec_hello', '1'); box.classList.add('out'); document.body.classList.remove('has-welcome'); setTimeout(function () { box.remove(); }, 350); }
    box.addEventListener('click', function (e) {
      if (e.target.closest('[data-skip]')) close();
      else if (e.target.closest('[data-school]')) { S.play('door'); close(); EC.go('truong-hoc'); }
      else if (e.target.closest('[data-start]')) { S.play('win'); close(); EC.go('kham-pha'); }
    });
    box.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    $('[data-start]', box).focus();
  }

  /* ================= 4. TRANG CHỦ GỌN GÀNG, ÍT CHỮ, NHIỀU HÌNH ================= */
  EC.route('trang-chu', function (view) {
    var zs = EC.zones(), PR = EC.PRODUCT;
    view.innerHTML =
      '<section class="hero2"><div class="wrap stack hero2-in"><h1 class="h1">Thế giới <span class="w2">ECOCRAYON!</span></h1>' +
        EC.castHTML() +
        '<div class="row hero-cta"><a class="btn wl-start" href="#truong-hoc">🏫 Vào Trường Học 3D</a><a class="btn wl-start c-la-dua" href="#kham-pha">🗺️ 4 Vùng Khám Phá</a></div>' +
      '</div></section>' +

      '<section class="section-tight"><div class="wrap">' +
        '<a class="school-hero-card" href="#truong-hoc">' +
          '<div class="shc-art">' + (EC.schoolArt ? EC.schoolArt.miniPreview() : '🏫') + '</div>' +
          '<div class="shc-copy">' +
            '<span class="shc-tag">TRUNG TÂM HỌC TẬP 3D</span>' +
            '<h2 class="h2">Trường Học ECOCRAYON</h2>' +
            '<div class="shc-pills"><span>🎨 Nghệ thuật</span><span>🧪 Khoa học</span><span>♻️ Môi trường</span><span>🌱 Thiên nhiên</span></div>' +
            '<span class="btn btn-sm">🚪 Bước vào sân trường ➜</span>' +
          '</div>' +
        '</a>' +
      '</div></section>' +

      '<section class="section-tight"><div class="wrap">' +
        EC.head({ title: '🗺️ 4 Vùng Đất Nhận Huy Hiệu', sc: '--c-la-dua', side: '<a class="btn btn-sm btn-ghost" href="#kham-pha">Bản đồ</a>' }) +
        '<div class="home-zones">' + zs.map(function (z) {
          var s = EC.zoneStats(z);
          return '<a class="hzone c-' + z.color + (s.badge ? ' done' : '') + '" href="#vung/' + z.id + '">' +
            '<div class="hz-char">' + A.character(z.char, s.badge ? 'wow' : 'happy') + '</div>' +
            '<div class="hz-info"><b>' + esc(z.name) + '</b><span class="hz-badge">' + (s.badge ? '🏅 ' + esc(z.badge.name) : '⭐ ' + s.stars + '/' + s.starsMax + ' sao') + '</span></div>' +
          '</a>';
        }).join('') + '</div>' +
      '</div></section>' +

      '<section class="section-tight"><div class="wrap">' +
        EC.head({ title: '✨ Chơi & Học Vui', sc: '--c-bap-cai' }) +
        '<nav class="doors" aria-label="Hoạt động vui">' + [
          ['tieng-anh', '🍎 Tiếng Anh rau củ', A.ingredient('ca-rot', '', 'Carrot')],
          ['tro-choi', '🎮 Trò chơi', A.character('robo', 'happy')],
          ['phim', '🎬 Rạp phim nhỏ', A.character('eco', 'happy')],
          ['to-mau', '🎨 Tô màu & Triển lãm', A.crayonChar(EC.COLORS[0], 'happy')]
        ].map(function (d, k) { return '<a class="door d' + k + '" href="#' + d[0] + '"><span>' + d[2] + '</span><b>' + d[1] + '</b></a>'; }).join('') + '</nav>' +
      '</div></section>' +

      '<section class="section-tight"><div class="wrap">' +
        EC.head({ title: '🖍️ 7 Bạn Bút Màu Thiên Nhiên', sc: '--c-den', side: '<a class="btn btn-sm btn-ghost" href="#trien-lam">🖼️ Triển lãm</a>' }) +
        '<div class="crayon-rail">' + EC.COLORS.map(function (c, k) {
          return '<a class="crayon-pal c-' + c.id + '" href="#mau-' + c.id + '" style="--k:' + k + '">' + A.crayonChar(c, 'happy') + '<span>' + esc(c.color) + '</span></a>';
        }).join('') + '</div>' +
      '</div></section>' +

      '<section class="section-tight"><div class="wrap stack" style="gap:14px">' +
        '<details class="adult"><summary>👪 Góc người lớn: QR &amp; Thông tin sản phẩm</summary><div class="stack" style="gap:12px">' +
          '<div class="qr-world">' + EC.worldQR() + '</div>' +
          '<p>' + esc(PR.intro) + '</p>' +
          '<nav class="grownups" aria-label="Dành cho người lớn"><a href="#phu-huynh">Phụ huynh &amp; giáo viên</a><a href="#huong-dan">Hướng dẫn</a><a href="#ve-ecocrayon">Về ECOCRAYON</a><a href="#ho-so" data-sound>Âm thanh &amp; Giọng đọc</a></nav>' +
        '</div></details>' +
      '</div></section>';
    EC.bindCast(view);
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
