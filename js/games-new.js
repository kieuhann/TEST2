/* ECOCRAYON – các trò chơi mới. Mỗi trò đều có: kiến thức mới, báo đúng/sai và giải thích.
   Nạp SAU zone-games.js. Dữ liệu từng trò nằm trong js/zones.js. */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, V = EC.voice, P = EC.progress;

  function nextBtn(label) { return '<div class="row g-next"><button class="btn btn-big" type="button" data-next>' + (label || 'Tiếp') + ' ›</button></div>'; }
  function onNext(box, fn) {
    var b = $('[data-next]', box); if (!b) return;
    b.addEventListener('click', function () { b.disabled = true; fn(); });
    try { b.focus({ preventScroll: true }); b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* bỏ qua */ }
  }
  function know(text, title, anim) { return '<div class="know">' + (anim || EC.animFor(text)) + '<div><b>' + esc(title || 'Bé có biết?') + '</b><p>' + esc(text) + '</p></div></div>'; }
  function pts(tries, p) { return tries === 0 ? p : tries === 1 ? Math.round(p / 2) : 0; }
  function need(c) { if (!c) throw new Error('Thiếu dữ liệu trò chơi'); }
  function later(api, fn, ms) { var t = setTimeout(fn, ms); api.onLeave(function () { clearTimeout(t); }); }
  function step(label, n, total) { return '<p class="eyebrow">' + esc(label) + ' ' + n + '/' + total + '</p>'; }
  function tile(it, k, cls) { return '<button class="tile ' + (cls || '') + '" type="button" data-k="' + k + '">' + EC.pic(it.art, '', it.name) + '<span>' + esc(it.name) + '</span></button>'; }

  /* ===== NHÀ PHA CHẾ MÀU: kéo 2 lọ → đoán màu → xem kết quả ===== */
  EC.gameType('brew', function (stage, game, api) {
    var bases = game.bases, recs = game.recipes, orders = EC.shuffle(recs).slice(0, +game.count || 5), i = 0;
    need(orders.length);
    api.setMax(orders.length * api.pts);
    function base(id) { return bases.filter(function (b) { return b.id === id; })[0]; }
    function show() {
      var o = orders[i], picks = [], tries = 0;
      api.progress(i, orders.length);
      stage.innerHTML = '<div class="sheet brew">' + step('Mẻ pha', i + 1, orders.length) +
        '<p class="g-q">Kéo lọ <b>' + esc(base(o.a).name) + '</b> và lọ <b>' + esc(base(o.b).name) + '</b> vào bình!</p>' +
        '<div class="pots">' + bases.map(function (b) { return '<button class="pot-btn" type="button" data-id="' + b.id + '">' + A.pot(b.hex) + '<span>' + esc(b.name) + '</span></button>'; }).join('') + '</div>' +
        '<div class="brew-flask" id="flask"><span class="liquid"></span><span class="bub b1"></span><span class="bub b2"></span><span class="bub b3"></span><b id="flask-t">?</b></div>' +
        '<div id="brew-after" aria-live="polite"></div></div>';
      var fl = $('#flask', stage), liq = $('.liquid', fl);
      api.say('Kéo lọ vào bình!', 'happy');
      function add(id) {
        if (picks.length >= 2) return;
        if ((id !== o.a && id !== o.b) || picks.indexOf(id) >= 0) { api.bad('Mẻ này cần ' + base(o.a).name.toLowerCase() + ' và ' + base(o.b).name.toLowerCase() + ' nhé!', fl); return; }
        picks.push(id); S.play('pop'); $('.pot-btn[data-id="' + id + '"]', stage).disabled = true;
        liq.style.height = (picks.length * 34) + '%';
        liq.style.background = picks.length === 1 ? base(id).hex : 'linear-gradient(90deg,' + base(picks[0]).hex + ' 50%,' + base(picks[1]).hex + ' 50%)';
        EC.flash(fl, 'wob');
        if (picks.length === 2) guess();
      }
      function guess() {
        var wrong = EC.shuffle(recs.filter(function (r) { return r.name !== o.name; })).slice(0, 2);
        var opts = EC.shuffle([o].concat(wrong));
        $('#brew-after', stage).innerHTML = '<p class="g-q">Đoán xem: trộn lên sẽ ra màu gì?</p><div class="guess">' + opts.map(function (r, k) { return '<button class="swbtn" type="button" data-k="' + k + '" style="--sw:' + r.hex + '"><span class="blob"></span><span>' + esc(r.name) + '</span></button>'; }).join('') + '</div><div id="brew-ex"></div>';
        api.say('Bé đoán thử nào!', 'think');
        $$('.guess .swbtn', stage).forEach(function (b) {
          b.addEventListener('click', function () {
            var r = opts[+b.getAttribute('data-k')];
            if (r === o) {
              api.add(pts(tries, api.pts)); $$('.guess .swbtn', stage).forEach(function (x) { x.disabled = true; }); b.classList.add('right');
              liq.style.background = o.hex; liq.style.height = '72%'; $('#flask-t', stage).textContent = o.name; fl.classList.add('done'); S.play('sparkle');
              api.good('Đúng rồi! Ra màu ' + o.name.toLowerCase() + '!');
              $('#brew-ex', stage).innerHTML = know(o.ex, null, EC.anim('mix', base(o.a).hex, base(o.b).hex, o.hex)) + nextBtn(i < orders.length - 1 ? 'Mẻ tiếp theo' : 'Xem kết quả');
              onNext(stage, function () { i++; if (i < orders.length) show(); else api.finish(); });
            } else { tries++; b.disabled = true; b.classList.add('wrong'); api.bad('Nhìn hai lọ màu nhé!', b); EC.hint($$('.guess .swbtn', stage)[opts.indexOf(o)]); }
          });
        });
      }
      $$('.pot-btn', stage).forEach(function (el) { EC.dragSource(el, { targetSel: '#flask', canDrag: function (x) { return !x.disabled; }, onDrop: function (e) { add(e.getAttribute('data-id')); }, onTap: function (e) { if (!e.disabled) add(e.getAttribute('data-id')); } }); });
    }
    show();
  });

  /* ===== THÁM TỬ THIÊN NHIÊN: thu thập manh mối → giả thuyết → giải pháp ===== */
  EC.gameType('detective', function (stage, game, api) {
    var cases = EC.shuffle(game.cases).slice(0, +game.count || 2), i = 0;
    need(cases.length);
    api.setMax(cases.length * api.pts * 2);
    function show() {
      var c = cases[i], seen = {};
      api.progress(i, cases.length);
      stage.innerHTML = '<div class="sheet case"><span class="case-tag">Vụ án số 0' + (i + 1) + '</span><h2 class="h3">' + esc(c.title) + '</h2>' +
        '<p class="small muted">Chạm để xem!</p>' +
        '<div class="clues">' + c.clues.map(function (k, n) { return '<button class="clue-card" type="button" data-k="' + n + '"><span class="cc-q">' + A.thing('b-quiz') + '<b>Manh mối ' + (n + 1) + '</b></span><span class="cc-a">' + EC.pic(k.art) + '<b>' + esc(k.name) + '</b><small>' + esc(k.text) + '</small></span></button>'; }).join('') + '</div>' +
        '<div id="case-step" aria-live="polite"></div></div>';
      api.say('Mở 3 manh mối!', 'think');
      $$('.clue-card', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var n = +b.getAttribute('data-k'); if (seen[n]) return;
          seen[n] = 1; b.classList.add('open'); S.play('flip'); V.autoSay(c.clues[n].text);
          if (Object.keys(seen).length === c.clues.length) ask('Theo bé, vì sao lại như vậy?', c.cause, c.why, function () {
            ask('Bé chọn cách giải quyết nào?', c.fix, c.fixWhy, function () { i++; if (i < cases.length) show(); else api.finish(); }, i < cases.length - 1 ? 'Vụ án tiếp theo' : 'Xem kết quả');
          }, 'Tìm cách giải quyết');
        });
      });
      function ask(q, list, why, done, label) {
        var opts = EC.shuffle(list.map(function (t, k) { return { t: t, ok: k === 0 }; })), tries = 0, box = $('#case-step', stage);
        box.innerHTML = '<p class="g-q">' + esc(q) + '</p><div class="biglist">' + opts.map(function (o, k) { return '<button class="btn qopt" type="button" data-k="' + k + '"><span class="k">' + 'ABC'[k] + '</span><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div><div class="case-ex"></div>';
        api.say(q, 'think'); try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { /* bỏ qua */ }
        $$('.qopt', box).forEach(function (b) {
          b.addEventListener('click', function () {
            if (opts[+b.getAttribute('data-k')].ok) {
              api.add(pts(tries, api.pts)); $$('.qopt', box).forEach(function (x) { x.disabled = true; }); b.classList.add('right'); api.good('Suy luận chính xác!');
              $('.case-ex', box).innerHTML = know(why, 'Vì sao?') + nextBtn(label); onNext(box, done);
            } else { tries++; b.disabled = true; b.classList.add('wrong'); api.bad('Xem lại manh mối nhé!', b); EC.hint($$('.qopt', box)[opts.findIndex(function (x) { return x.ok; })]); }
          });
        });
      }
    }
    show();
  });

  /* ===== PHÒNG THÍ NGHIỆM ẢO: chọn → đoán → kéo vào máy → chọn cách lấy màu → quan sát ===== */
  var METHODS = { ep: 'Giã nhỏ rồi ép, lọc', xay: 'Xay với nước rồi lọc', ngam: 'Ngâm trong nước ấm' };
  EC.gameType('vlab', function (stage, game, api) {
    var items = game.items, n = +game.count || 3, round = 0, used = {};
    need(items.length);
    api.setMax(n * api.pts * 2);
    var missions = EC.shuffle(items).slice(0, n);
    function shelf() {
      api.progress(round, n);
      var it = missions[round], tries = 0, opts = EC.shuffle([it].concat(EC.shuffle(items.filter(function (x) { return x !== it; })).slice(0, 3)));
      stage.innerHTML = '<div class="sheet vlab">' + step('Nhiệm vụ', round + 1, n) + '<div class="mission"><i style="--hex:' + it.hex + '"></i><p class="g-q">Cần màu ' + esc(it.color.toLowerCase()) + '!</p></div><div class="tiles">' + opts.map(function (x, k) { return tile(x, k); }).join('') + '</div></div>';
      api.say('Nguyên liệu nào đây?', 'think'); V.autoSay('Giáo sư cần màu ' + it.color + '. Bé tìm nguyên liệu nhé!');
      $$('.tile', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var x = opts[+b.getAttribute('data-k')];
          if (x === it) { api.add(pts(tries, api.pts)); api.good('Đúng rồi!'); grind(it); }
          else { tries++; b.disabled = true; api.bad(x.name + ' cho màu ' + x.color.toLowerCase() + '.', b); EC.hint($$('.tile', stage)[opts.indexOf(it)]); }
        });
      });
    }
    function grind(it) {
      stage.innerHTML = '<div class="sheet vlab"><p class="g-q">Kéo ' + esc(it.name.toLowerCase()) + ' vào máy nghiền</p><div class="vl-bench"><button class="tile vl-drag" type="button">' + EC.pic(it.art) + '<span>' + esc(it.name) + '</span></button><span class="vl-arrow">' + A.thing('arrow') + '</span><div class="grinder" id="grinder" style="--hex:' + it.hex + '"><span class="g-hop"></span><span class="g-body"><i></i></span><span class="g-cup"><em></em></span></div></div><div id="vl-after"></div></div>';
      var done = false, gr = $('#grinder', stage), el = $('.vl-drag', stage);
      function load() { if (done) return; done = true; el.classList.add('gone'); gr.classList.add('loaded'); S.play('boing'); method(it, gr); }
      EC.dragSource(el, { targetSel: '#grinder', onDrop: load, onTap: load });
      api.say('Kéo vào máy nhé!', 'happy');
    }
    function method(it, gr) {
      var box = $('#vl-after', stage), tries = 0;
      box.innerHTML = '<p class="g-q">Lấy màu cách nào?</p><div class="biglist">' + Object.keys(METHODS).map(function (m, k) { return '<button class="btn qopt" type="button" data-m="' + m + '"><span class="k">' + 'ABC'[k] + '</span><span>' + METHODS[m] + '</span></button>'; }).join('') + '</div>';
      $$('.qopt', box).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.getAttribute('data-m') === it.method) {
            api.add(pts(tries, api.pts)); $$('.qopt', box).forEach(function (x) { x.disabled = true; }); b.classList.add('right'); gr.classList.add('run'); S.play('sparkle');
            api.say('Máy đang chạy…', 'wow');
            later(api, function () { observe(it, box); }, 1700);
          } else { tries++; b.disabled = true; b.classList.add('wrong'); api.bad('Thử cách khác!', b); EC.hint($('.qopt[data-m="' + it.method + '"]', box)); }
        });
      });
    }
    function observe(it, box) {
      api.good('Ra màu ' + it.color.toLowerCase() + '!');
      box.innerHTML = '<div class="vl-result"><span class="vl-drop" style="--hex:' + it.hex + '"></span><b class="h2">Màu ' + esc(it.color.toLowerCase()) + '</b></div>' +
        know(it.why + ' ' + it.note, 'Vì sao?') + nextBtn(round < n - 1 ? 'Tiếp' : 'Xem kết quả');
      onNext(box, function () { round++; if (round < n) shelf(); else api.finish(); });
    }
    shelf();
  });

  /* ===== SẮP XẾP BÍ MẬT: chạm hoặc kéo từng bước vào đúng thứ tự ===== */
  EC.gameType('order', function (stage, game, api) {
    var sets = EC.shuffle(game.sets).slice(0, +game.count || 3), i = 0, total = 0;
    need(sets.length);
    sets.forEach(function (s) { total += s.steps.length; });
    api.setMax(total * api.pts);
    function show() {
      var set = sets[i], at = 0, miss = false, cards = EC.shuffle(set.steps.map(function (t, k) { return { t: t, k: k }; }));
      api.progress(i, sets.length);
      stage.innerHTML = '<div class="sheet seq">' + step('Công thức', i + 1, sets.length) + '<div class="row" style="align-items:center">' + EC.pic(set.art, 'order-art') + '<h2 class="h3">' + esc(set.name) + '</h2></div>' +
        '<ol class="slots">' + set.steps.map(function (_, k) { return '<li class="' + (k === 0 ? 'now' : '') + '" data-k="' + k + '"><i>' + (k + 1) + '</i><span>?</span></li>'; }).join('') + '</ol>' +
        '<p class="small muted">Chạm bước tiếp theo!</p><div class="steps-pool">' + cards.map(function (c) { return '<button class="stepcard" type="button" data-k="' + c.k + '">' + esc(c.t) + '</button>'; }).join('') + '</div><div id="or-after"></div></div>';
      api.say('Việc nào làm đầu tiên nhỉ?', 'think');
      function put(el) {
        if (el.disabled) return;
        var k = +el.getAttribute('data-k'), slots = $$('.slots li', stage);
        if (k === at) {
          api.add(miss ? Math.round(api.pts / 2) : api.pts); miss = false;
          slots[at].classList.remove('now'); slots[at].classList.add('filled'); $('span', slots[at]).textContent = set.steps[at];
          el.disabled = true; el.classList.add('gone'); at++;
          if (at < set.steps.length) { slots[at].classList.add('now'); api.good('Đúng bước rồi! Tiếp theo là gì?'); }
          else {
            api.good('Công thức hoàn chỉnh!'); S.play('sparkle');
            $('#or-after', stage).innerHTML = know('Các bước có sáp ấm, dao hay lửa luôn do người lớn làm. Phải làm khô thành bột trước thì màu mới trộn đều vào sáp.') + nextBtn(i < sets.length - 1 ? 'Công thức tiếp' : 'Xem kết quả');
            onNext(stage, function () { i++; if (i < sets.length) show(); else api.finish(); });
          }
        } else { miss = true; EC.flash(el, 'shake'); api.bad('Chưa tới bước này!', el); EC.hint($('.stepcard[data-k="' + at + '"]', stage)); }
      }
      $$('.stepcard', stage).forEach(function (el) { EC.dragSource(el, { targetSel: '.slots li', onDrop: put, onTap: put }); });
    }
    show();
  });

  /* ===== XƯỞNG SÁP CỦA BÉ ===== */
  var INGS = [['ing-den', 'Củ dền', '#B8336A'], ['ing-nghe', 'Củ nghệ', '#E3A21A'], ['ing-la-dua', 'Lá dứa', '#4C9A3B'], ['ing-dau-biec', 'Hoa đậu biếc', '#2F62B0'], ['ing-bap-cai', 'Bắp cải tím', '#6E3C8F'], ['ing-ca-rot', 'Cà rốt', '#E2702A'], ['ing-than', 'Than tre', '#2E2E38']];
  var SHAPES = [['tron', 'Bút tròn'], ['tamgiac', 'Tam giác dễ cầm'], ['sao', 'Đầu ngôi sao'], ['trai-tim', 'Đầu trái tim'], ['vien-da', 'Viên đá']];
  var PATTERNS = [['tron', 'Trơn'], ['cham', 'Chấm bi'], ['soc', 'Sọc'], ['la', 'Lá cây'], ['sao', 'Sao nhỏ']];
  function mixHex(a, b, t) { var p = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }; var x = p(a), y = p(b); return '#' + x.map(function (v, i) { return ('0' + Math.round(v + (y[i] - v) * t).toString(16)).slice(-2); }).join(''); }
  /* Hình cây sáp do bé thiết kế (120×220) */
  EC.crayonDesign = function (d, cls) {
    var h = d.hex || '#CCCCCC', ink = '#2B2352', body, tip = '';
    var star = function (x, y, r, f) { var q = []; for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.46 : r; q.push((x + rr * Math.cos(a)).toFixed(1) + ',' + (y + rr * Math.sin(a)).toFixed(1)); } return '<polygon points="' + q.join(' ') + '" fill="' + f + '"/>'; };
    if (d.shape === 'vien-da') body = '<path d="M30 80 C54 52 96 70 100 112 C112 150 90 200 62 204 C30 210 14 176 22 144 C16 118 18 94 30 80Z" fill="' + h + '"/>';
    else if (d.shape === 'tamgiac') body = '<path d="M60 14 L90 66 L96 200 Q60 214 24 200 L30 66Z" fill="' + h + '"/><path d="M60 14 L60 206" stroke="rgba(0,0,0,.18)" fill="none"/>';
    else if (d.shape === 'sao') { body = '<rect x="34" y="68" width="52" height="136" rx="10" fill="' + h + '"/>'; tip = star(60, 42, 34, h); }
    else if (d.shape === 'trai-tim') { body = '<rect x="34" y="68" width="52" height="136" rx="10" fill="' + h + '"/>'; tip = '<path d="M60 72 C20 50 18 14 40 12 C52 11 58 20 60 26 C62 20 68 11 80 12 C102 14 100 50 60 72Z" fill="' + h + '"/>'; }
    else body = '<path d="M40 62 L52 20 Q60 6 68 20 L80 62Z" fill="' + h + '"/><rect x="32" y="60" width="56" height="144" rx="10" fill="' + h + '"/>';
    var pat = '', i;
    if (d.pattern === 'cham') for (i = 0; i < 6; i++) pat += '<circle cx="' + (i % 2 ? 70 : 50) + '" cy="' + (96 + i * 18) + '" r="6" fill="#FFFFFF" stroke="none"/>';
    if (d.pattern === 'soc') for (i = 0; i < 4; i++) pat += '<path d="M38 ' + (104 + i * 26) + ' L82 ' + (90 + i * 26) + '" stroke="#FFFFFF" stroke-width="7" fill="none"/>';
    if (d.pattern === 'la') for (i = 0; i < 3; i++) pat += '<path d="M46 ' + (118 + i * 32) + ' C48 ' + (98 + i * 32) + ' 66 ' + (94 + i * 32) + ' 74 ' + (96 + i * 32) + ' C74 ' + (112 + i * 32) + ' 62 ' + (122 + i * 32) + ' 46 ' + (118 + i * 32) + 'Z" fill="#B9E48F" stroke-width="2"/>';
    if (d.pattern === 'sao') for (i = 0; i < 4; i++) pat += star(i % 2 ? 72 : 48, 100 + i * 28, 10, '#FFE45C');
    return '<svg class="cdesign ' + (cls || '') + '" viewBox="0 0 120 220" aria-hidden="true"><g stroke="' + ink + '" stroke-width="3.5" stroke-linejoin="round">' + tip + body + '</g><g stroke="' + ink + '">' + pat + '</g>' +
      '<g fill="' + ink + '"><circle cx="49" cy="84" r="4"/><circle cx="71" cy="84" r="4"/></g><path d="M52 93 Q60 101 68 93" stroke="' + ink + '" stroke-width="3" fill="none" stroke-linecap="round"/></svg>';
  };
  function cardPNG(d) {
    var c = document.createElement('canvas'); c.width = 800; c.height = 1100; var x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, mixHex(d.hex, '#FFFFFF', 0.7)); g.addColorStop(1, '#FFFDF5'); x.fillStyle = g; x.fillRect(0, 0, 800, 1100);
    x.lineWidth = 16; x.strokeStyle = d.hex; x.strokeRect(24, 24, 752, 1052);
    x.fillStyle = '#2B2352'; x.textAlign = 'center'; x.font = '800 40px "Baloo 2", sans-serif'; x.fillText('ECOCRAYON · THẺ SƯU TẬP', 400, 100);
    x.font = '800 64px "Baloo 2", sans-serif'; x.fillText(d.name, 400, 810, 700);
    x.font = '600 32px Nunito, sans-serif'; x.fillText('Màu từ: ' + d.from, 400, 880, 700); x.fillText('Chất tạo màu tự nhiên · Bé thiết kế', 400, 935); x.fillText(EC.fmtDate(d.at), 400, 1010);
    return new Promise(function (res) {
      var img = new Image(); img.onload = function () { x.drawImage(img, 220, 130, 360, 660); res(c); }; img.onerror = function () { res(c); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(EC.crayonDesign(d).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="660" '));
    });
  }
  EC.crayonCardPNG = cardPNG;
  EC.gameType('crayonlab', function (stage, game, api) {
    var d = { main: null, second: null, ratio: 0, shape: 'tron', pattern: 'tron', name: '', hex: '#DDDDDD' }, at = 0, ratioSet = false;
    api.setMax(100);
    var TITLES = ['Chọn nguyên liệu chính', 'Phối màu theo ý thích', 'Chọn hình dáng', 'Trang trí họa tiết', 'Đặt tên cho cây sáp'];
    function color() { if (!d.main) return '#DDDDDD'; return d.second ? mixHex(d.main[2], d.second[2], d.ratio) : d.main[2]; }
    function from() { return d.main[1] + (d.second && d.ratio ? ' + ' + d.second[1].toLowerCase() : ''); }
    function paint() {
      d.hex = color(); api.progress(at, 5);
      stage.innerHTML = '<div class="sheet cl">' + step('Bước', at + 1, 5) + '<h2 class="h3">' + TITLES[at] + '</h2><div class="cl-grid"><div class="cl-preview">' + EC.crayonDesign(d) + '<b>' + esc(d.name || 'Cây sáp của bé') + '</b></div><div class="cl-body"></div></div>' +
        '<div class="row cl-nav">' + (at ? '<button class="btn btn-ghost" type="button" data-back>‹ Quay lại</button>' : '') + '<button class="btn btn-big" type="button" data-go' + (d.main ? '' : ' disabled') + '>' + (at < 4 ? 'Tiếp ›' : 'Đúc cây sáp!') + '</button></div></div>';
      var body = $('.cl-body', stage), pv = $('.cl-preview', stage);
      function refresh() { d.hex = color(); pv.innerHTML = EC.crayonDesign(d) + '<b>' + esc(d.name || 'Cây sáp của bé') + '</b>'; }
      function chips(list, cur, onPick) {
        body.insertAdjacentHTML('beforeend', '<div class="chips">' + list.map(function (o) { return '<button class="pick" type="button" data-v="' + o[0] + '" aria-pressed="' + (cur === o[0]) + '">' + esc(o[1]) + '</button>'; }).join('') + '</div>');
        $$('.pick', body).forEach(function (b) { b.addEventListener('click', function () { $$('.pick', body).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); S.play('pop'); onPick(b.getAttribute('data-v')); refresh(); }); });
      }
      function ings(cur, onPick) {
        body.innerHTML = '<div class="tiles">' + INGS.map(function (g, k) { return '<button class="tile" type="button" data-k="' + k + '" aria-pressed="' + (cur === g) + '">' + EC.pic(g[0]) + '<span>' + g[1] + '</span><i style="background:' + g[2] + '"></i></button>'; }).join('') + '</div>';
        $$('.tile', body).forEach(function (b) { b.addEventListener('click', function () { $$('.tile', body).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); b.setAttribute('aria-pressed', 'true'); S.play('pop'); onPick(INGS[+b.getAttribute('data-k')]); refresh(); }); });
      }
      if (at === 0) {
        ings(d.main, function (g) { d.main = g; var c = EC.colorById(g[0].slice(4)); $('[data-go]', stage).disabled = false; api.good(g[1] + ' cho màu nhờ chất ' + (c ? c.pigment : 'tự nhiên') + '!'); });
      } else if (at === 1) {
        ings(d.second, function (g) { d.second = g; if (!d.ratio) d.ratio = 0.3; sl.value = d.ratio * 100; api.say('Thử kéo thanh pha để đổi đậm nhạt nhé!', 'wow'); });
        body.insertAdjacentHTML('afterbegin', '<p class="small">Chạm thêm một nguyên liệu để pha (có thể bỏ qua).</p>');
        body.insertAdjacentHTML('beforeend', '<label class="mixbar"><span>Lượng màu pha thêm</span><input type="range" min="0" max="60" value="' + d.ratio * 100 + '"></label><p class="sim">Màu trên màn hình là mô phỏng. Màu sáp thật có thể khác.</p>');
        var sl = $('input[type=range]', body); sl.addEventListener('input', function () { d.ratio = sl.value / 100; refresh(); });
      } else if (at === 2) { body.innerHTML = ''; chips(SHAPES, d.shape, function (v) { d.shape = v; }); body.insertAdjacentHTML('beforeend', know('Bút dáng tam giác giúp bé cầm chắc và bút ít lăn khỏi bàn.')); }
      else if (at === 3) { body.innerHTML = ''; chips(PATTERNS, d.pattern, function (v) { d.pattern = v; }); body.insertAdjacentHTML('beforeend', know('Họa tiết trên vỏ giấy tái chế giúp nhận ra cây bút mà không cần thêm nhựa.')); }
      else {
        body.innerHTML = '<label class="field"><span>Tên cây sáp</span><input id="cl-name" maxlength="24" placeholder="Ví dụ: Mặt trời nhỏ" value="' + esc(d.name) + '"></label><div class="chips">' + ['Mặt trời nhỏ', 'Giọt mưa', 'Lá non', 'Cầu vồng'].map(function (n) { return '<button class="pick" type="button">' + n + '</button>'; }).join('') + '</div>';
        var inp = $('#cl-name', body);
        inp.addEventListener('input', function () { d.name = inp.value.slice(0, 24); refresh(); });
        $$('.pick', body).forEach(function (b) { b.addEventListener('click', function () { d.name = inp.value = b.textContent; S.play('pop'); refresh(); }); });
      }
      var back = $('[data-back]', stage); if (back) back.addEventListener('click', function () { at--; paint(); });
      $('[data-go]', stage).addEventListener('click', function () { if (at < 4) { at++; paint(); } else quiz(); });
    }
    function quiz() {
      var c = EC.colorById(d.main[0].slice(4)), right = c ? c.pigment : '', others = EC.shuffle(EC.COLORS.map(function (x) { return x.pigment; }).filter(function (p, i, a) { return p !== right && a.indexOf(p) === i; })).slice(0, 2), opts = EC.shuffle([right].concat(others)), tries = 0;
      stage.innerHTML = '<div class="sheet cl"><h2 class="h3">Câu hỏi của thợ đúc sáp</h2><p class="g-q">' + esc(d.main[1]) + ' có màu nhờ chất nào?</p><div class="biglist">' + opts.map(function (o, k) { return '<button class="btn qopt" type="button" data-k="' + k + '"><span class="k">' + 'ABC'[k] + '</span><span>' + esc(o) + '</span></button>'; }).join('') + '</div><div id="cl-ex"></div></div>';
      $$('.qopt', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          if (opts[+b.getAttribute('data-k')] === right) {
            $$('.qopt', stage).forEach(function (x) { x.disabled = true; }); b.classList.add('right'); api.good('Đúng! Khuôn đã sẵn sàng.');
            $('#cl-ex', stage).innerHTML = know(c.adult) + nextBtn('Nhận thẻ sưu tập');
            onNext(stage, function () { save(tries); });
          } else { tries++; b.disabled = true; b.classList.add('wrong'); api.bad('Chưa đúng, thử lại nhé!', b); }
        });
      });
    }
    function save(tries) {
      var rec = { id: EC.db.uid('cr'), name: (d.name || '').trim() || 'Cây sáp ' + d.main[1], from: from(), hex: color(), shape: d.shape, pattern: d.pattern, at: Date.now() };
      var prog = P.data; prog.myCrayons = (prog.myCrayons || []).concat(rec).slice(-30); P.save();
      api.add(tries === 0 ? 100 : tries === 1 ? 80 : 60);
      api.finish({ extraHTML: '<div class="collect-card" style="--hex:' + rec.hex + '">' + EC.crayonDesign(rec) + '<b>' + esc(rec.name) + '</b><span>Màu từ: ' + esc(rec.from) + '</span></div><p class="note">Đã lưu vào <a href="#bo-suu-tap">Bộ sưu tập</a>. Ngoài đời, bé hãy thử vẽ bằng bút sáp ECOCRAYON cùng màu nhé!</p>' });
    }
    api.say('Bé là thợ làm sáp! Chọn nguyên liệu đầu tiên nào.', 'wow');
    paint();
  });

  /* ===== ĐỘI QUÂN TÁI CHẾ: phân loại có đồng hồ ===== */
  EC.gameType('rush', function (stage, game, api) {
    var items = [], per = Math.ceil((+game.count || 14) / EC.BINS.length);
    EC.BINS.forEach(function (b) { items = items.concat(EC.shuffle(EC.WASTE.filter(function (w) { return w.bin === b.id; })).slice(0, per)); });
    items = EC.shuffle(items).slice(0, +game.count || 14); need(items.length);
    var total = items.length, i = 0, combo = 0, left = +game.seconds || 90, timer = null, over = false, wrong = [], lock = false;
    api.setMax(total * api.pts);
    stage.innerHTML = '<div class="sheet rush-intro"><h2 class="h3">Sẵn sàng chưa, đội trưởng?</h2><p>' + total + ' món rác · ' + left + ' giây. Chạm vào thùng đúng, hoặc kéo món rác vào thùng.</p>' + know('Rác tái chế cần sạch và khô. Rác hữu cơ đem ủ thành phân.') + '<button class="btn btn-big" type="button" id="go">Xuất quân!</button></div>';
    $('#go', stage).addEventListener('click', function () {
      stage.innerHTML = '<div class="sheet rush"><div class="rush-top"><span class="chip">Còn <b id="r-t">' + left + '</b> giây</span><span class="chip" id="r-c">Chuỗi đúng: 0</span></div><div class="meter"><span id="r-bar" style="width:100%"></span></div><div class="rush-item" id="r-item"></div><p class="rush-fb" id="r-fb" aria-live="polite">&nbsp;</p></div>' +
        '<div class="bins">' + EC.BINS.map(function (b) { return '<button class="binbox" type="button" data-bin="' + b.id + '">' + A.bin(b) + '<span>' + b.name + '</span></button>'; }).join('') + '</div>';
      $$('.binbox', stage).forEach(function (b) { b.addEventListener('click', function () { throwIn(b); }); });
      var full = left;
      timer = setInterval(function () { left--; var t = $('#r-t', stage); if (!t) return; t.textContent = left; $('#r-bar', stage).style.width = (left / full * 100) + '%'; if (left <= 0) end(); }, 1000);
      next();
    });
    api.onLeave(function () { clearInterval(timer); });
    function next() {
      var w = items[i], box = $('#r-item', stage);
      box.innerHTML = '<button class="witem" type="button">' + EC.pic(w.art || w.id) + '<span>' + esc(w.name) + '</span></button>';
      EC.dragSource(box.firstChild, { targetSel: '.binbox', onDrop: function (e, bin) { throwIn(bin); } });
      lock = false;
    }
    function throwIn(binEl) {
      if (over || lock) return; lock = true;
      var w = items[i], ok = w.bin === binEl.getAttribute('data-bin'), fb = $('#r-fb', stage);
      var bin = EC.BINS.filter(function (b) { return b.id === w.bin; })[0];
      if (ok) { combo++; api.add(api.pts); api.good(combo >= 3 ? 'Đúng liên tiếp ' + combo + ' món!' : 'Đúng rồi!', binEl); }
      else { combo = 0; wrong.push(w); api.bad(w.name + ' thuộc thùng ' + bin.name.toLowerCase() + '.', binEl); EC.flash(binEl, 'shake'); }
      fb.className = 'rush-fb ' + (ok ? 'ok' : 'no'); fb.textContent = (ok ? '✓ ' : '✗ ' + w.name + ' → ' + bin.name + '. ') + (w.tip || '');
      $('#r-c', stage).textContent = 'Chuỗi đúng: ' + combo;
      i++; api.progress(i, total);
      later(api, function () { if (over) return; if (i < total) next(); else end(); }, ok ? 650 : 1700);
    }
    function end() {
      if (over) return; over = true; clearInterval(timer);
      var review = wrong.length ? '<div class="review"><b>Mình ôn lại nhé:</b><ul>' + wrong.map(function (w) { return '<li>' + esc(w.name) + ' → ' + esc(EC.BINS.filter(function (b) { return b.id === w.bin; })[0].name) + '</li>'; }).join('') + '</ul></div>' : know('Bé phân loại không sai món nào!', 'Siêu đội trưởng');
      api.finish({ extraHTML: (left <= 0 ? '<p>Hết giờ! Bé đã xử lý ' + i + '/' + total + ' món.</p>' : '') + review });
    }
    api.say('Rác đổ về rồi! Đội quân tái chế đâu?', 'wow');
  });

  /* ===== TÌM ĐỒ VẬT TÁI SỬ DỤNG ===== */
  EC.gameType('reuse', function (stage, game, api) {
    var rounds = game.rounds, r = 0, total = 0;
    rounds.forEach(function (R) { total += R.items.filter(function (x) { return x.to; }).length; });
    need(total);
    api.setMax(total * api.pts);
    function show() {
      var R = rounds[r], items = EC.shuffle(R.items), want = items.filter(function (x) { return x.to; }).length, got = 0;
      api.progress(r, rounds.length);
      stage.innerHTML = '<div class="sheet">' + step('Khu', r + 1, rounds.length) + '<p class="g-q">' + esc(R.title) + ': tìm ' + want + ' đồ còn dùng lại được</p><div class="tiles">' + items.map(function (it, k) { return tile(it, k); }).join('') + '</div><div class="ru-out" aria-live="polite"></div></div>';
      api.say('Đồ nào cũ mà vẫn có ích nhỉ?', 'think');
      var out = $('.ru-out', stage);
      $$('.tile', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var it = items[+b.getAttribute('data-k')]; if (b.disabled) return; b.disabled = true;
          if (it.to) {
            got++; api.add(api.pts); b.classList.add('right'); b.innerHTML = EC.pic(it.to) + '<span>' + esc(it.use) + '</span>'; EC.flash(b, 'pop-in'); api.good(it.name + ' dùng lại được! ' + it.use);
            if (got === want) { $$('.tile', stage).forEach(function (x) { x.disabled = true; }); out.innerHTML = know('Dùng lại đồ cũ trước khi vứt giúp bớt rác và bớt phải làm đồ mới.') + nextBtn(r < rounds.length - 1 ? 'Khu tiếp theo' : 'Xem kết quả'); onNext(out, function () { r++; if (r < rounds.length) show(); else api.finish(); }); }
          } else { api.add(-Math.round(api.pts / 2)); b.classList.add('wrong'); api.bad(it.no, b); out.innerHTML = '<p class="note note-safe">' + esc(it.no) + '</p>'; }
        });
      });
    }
    show();
  });

  /* ===== GIẢI CỨU THÀNH PHỐ: lựa chọn có hệ quả, sai thì được sửa ===== */
  EC.gameType('choice', function (stage, game, api) {
    var list = EC.shuffle(game.scenes).slice(0, +game.count || 4), i = 0, clean = 0;
    need(list.length);
    api.setMax(list.length * api.pts);
    function show() {
      var sc = list[i], tries = 0, opts = EC.shuffle(sc.options);
      api.progress(i, list.length);
      stage.innerHTML = '<div class="sheet choice"><div class="city" id="city">' + A.zoneScene('tai-che', clean / list.length) + '</div>' + step('Chuyện', i + 1, list.length) +
        '<div class="qcard">' + EC.pic(sc.art) + '<p class="qtext"><span>' + esc(sc.q) + ' Bé sẽ làm gì?</span>' + EC.sayBtn(sc.q) + '</p></div>' +
        '<div class="biglist">' + opts.map(function (o, k) { return '<button class="btn qopt" type="button" data-k="' + k + '"><span class="k">' + 'ABC'[k] + '</span><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div><div class="ch-then" aria-live="polite"></div></div>';
      api.say('Mỗi lựa chọn đều dẫn tới một điều sẽ xảy ra.', 'think'); V.autoSay(sc.q);
      var then = $('.ch-then', stage), city = $('#city', stage);
      $$('.qopt', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          var o = opts[+b.getAttribute('data-k')];
          if (o.ok) {
            api.add(pts(tries, api.pts)); clean++; $$('.qopt', stage).forEach(function (x) { x.disabled = true; }); b.classList.add('right'); city.classList.remove('smog'); city.innerHTML = A.zoneScene('tai-che', clean / list.length);
            api.good('Thành phố đẹp hơn rồi!'); then.innerHTML = know(o.then, 'Chuyện xảy ra tiếp theo') + nextBtn(i < list.length - 1 ? 'Chuyện tiếp theo' : 'Xem kết quả');
            onNext(then, function () { i++; if (i < list.length) show(); else api.finish(); });
          } else {
            tries++; b.disabled = true; b.classList.add('wrong'); city.classList.add('smog'); api.bad('Ôi, nhìn thành phố kìa! Mình sửa lại nhé.', b);
            then.innerHTML = '<div class="note note-safe"><b>Nếu làm vậy:</b> ' + esc(o.then) + ' <br>Bé hãy chọn lại để sửa nhé!</div>';
          }
        });
      });
    }
    show();
  });

  /* ===== LẬT THẺ SỐNG XANH ===== */
  EC.gameType('memory', function (stage, game, api) {
    var list = EC.shuffle(game.cards).slice(0, +game.count || 6), found = 0, up = [], lock = false, moves = 0;
    need(list.length >= 2);
    var deck = EC.shuffle(list.concat(list));
    api.setMax(list.length * api.pts);
    stage.innerHTML = '<div class="memgrid green" style="--cols:' + (deck.length > 8 ? 4 : 4) + '">' + deck.map(function (c, k) { return '<button class="memcard" type="button" data-k="' + k + '" aria-label="Thẻ số ' + (k + 1) + '"><div class="memcard-in"><div class="memface memback">' + A.logo() + '</div><div class="memface memfront">' + EC.pic(c.art) + '<span>' + esc(c.name) + '</span></div></div></button>'; }).join('') + '</div><div id="mm-info" aria-live="polite"></div>';
    var info = $('#mm-info', stage);
    api.say('Lật 2 thẻ giống nhau nhé!', 'happy');
    $$('.memcard', stage).forEach(function (b) {
      b.addEventListener('click', function () {
        if (lock || b.classList.contains('up')) return;
        var c = deck[+b.getAttribute('data-k')]; b.classList.add('up'); b.setAttribute('aria-label', c.name); S.play('flip'); up.push({ b: b, c: c });
        if (up.length < 2) return;
        lock = true; moves++;
        if (up[0].c === up[1].c) { up.forEach(function (u) { u.b.classList.add('matched'); }); up = []; api.good('Một cặp rồi! Khám phá thôi.'); ask(c); }
        else later(api, function () { up.forEach(function (u) { u.b.classList.remove('up'); }); up = []; lock = false; }, 1000);
      });
    });
    function ask(c) {
      var opts = EC.shuffle(c.a.map(function (t, k) { return { t: t, ok: k === 0 }; })), tries = 0;
      info.innerHTML = '<div class="sheet mm-card"><div class="qcard">' + EC.pic(c.art) + '<div><b class="h3">' + esc(c.name) + '</b><p>' + esc(c.info) + '</p></div></div><p class="g-q">' + esc(c.q) + '</p><div class="biglist">' + opts.map(function (o, k) { return '<button class="btn qopt" type="button" data-k="' + k + '"><span class="k">' + 'AB'[k] + '</span><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div><div class="mm-next"></div></div>';
      info.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      $$('.qopt', info).forEach(function (b) {
        b.addEventListener('click', function () {
          if (opts[+b.getAttribute('data-k')].ok) {
            api.add(pts(tries, api.pts)); found++; api.progress(found, list.length); $$('.qopt', info).forEach(function (x) { x.disabled = true; }); b.classList.add('right'); api.good('Chính xác!');
            $('.mm-next', info).innerHTML = nextBtn(found < list.length ? 'Lật tiếp' : 'Xem kết quả');
            onNext(info, function () { info.innerHTML = ''; lock = false; if (found === list.length) api.finish({ extraHTML: '<p>Bé lật ' + moves + ' lượt để tìm đủ ' + list.length + ' cặp.</p>' }); });
          } else { tries++; b.disabled = true; b.classList.add('wrong'); api.bad('Đọc lại thẻ ở trên rồi chọn nhé!', b); }
        });
      });
    }
  });

  /* ===== TRÙM CUỐI: nhiều chặng, quái vật yếu dần, thế giới sáng dần ===== */
  function monster(name) {
    return '<div class="monster"><svg viewBox="0 0 120 100" aria-hidden="true"><path d="M18 76 C0 66 4 40 24 40 C18 16 48 4 62 22 C76 2 108 14 100 40 C122 42 120 74 100 78 C96 96 74 94 68 84 C58 98 36 96 34 82 C28 86 20 82 18 76Z" fill="#6B6478" stroke="#2B2352" stroke-width="4"/><circle cx="46" cy="50" r="10" fill="#fff"/><circle cx="78" cy="50" r="10" fill="#fff"/><circle cx="48" cy="52" r="4.5" fill="#2B2352"/><circle cx="76" cy="52" r="4.5" fill="#2B2352"/><path d="M36 36 L56 44 M90 36 L68 44" stroke="#2B2352" stroke-width="5" stroke-linecap="round"/><path d="M46 74 Q62 62 80 74" stroke="#2B2352" stroke-width="4" fill="none" stroke-linecap="round"/></svg><b>' + esc(name) + '</b></div>';
  }
  EC.gameType('boss', function (stage, game, api) {
    var stages = game.stages || [], s = 0, total = 0, done = 0, mistakes = 0;
    need(stages.length);
    stages.forEach(function (st) { total += st.type === 'pick' ? st.items.filter(function (x) { return x.ok; }).length : st.type === 'sort' ? st.items.length : st.type === 'quiz' ? st.list.length : st.need; });
    api.setMax(total * api.pts);
    stage.innerHTML = '<div class="arena" id="arena"><div id="ar-scene"></div>' + monster(game.boss || 'Quái vật') + '<div class="hp"><span id="hp"></span></div></div><div id="boss-body"></div>';
    var arena = $('#arena', stage), body = $('#boss-body', stage);
    function world() {
      var f = total ? done / total : 0;
      $('#ar-scene', stage).innerHTML = A.zoneScene(game.scene || 'hanh-tinh', f);
      $('#hp', stage).style.width = (100 - f * 100) + '%';
      var m = $('.monster', arena); m.style.setProperty('--m', 1 - f * 0.6); if (f >= 1) arena.classList.add('won');
    }
    function hit(first) { done++; api.add(first ? api.pts : Math.round(api.pts / 2)); api.progress(done, total); world(); EC.flash($('.monster', arena), 'hurt'); }
    function endStage() {
      var last = s >= stages.length - 1;
      var box = document.createElement('div'); box.innerHTML = nextBtn(last ? 'Nhận chiến thắng' : 'Sang chặng tiếp'); body.appendChild(box);
      onNext(box, function () { s++; if (s < stages.length) run(); else api.finish({ extraHTML: '<div class="result-scene">' + A.zoneScene(game.scene || 'hanh-tinh', 1) + '</div><p>' + esc(game.boss) + ' đã bị đánh bại!</p>' }); });
    }
    function run() {
      var st = stages[s];
      body.innerHTML = '<div class="sheet boss-step"><h2 class="h3">' + esc(st.title) + '</h2>' + (st.hint ? '<p>' + esc(st.hint) + '</p>' : '') + '<div class="bs-main"></div><div class="bs-ex" aria-live="polite"></div></div>';
      var main = $('.bs-main', body), ex = $('.bs-ex', body), got = 0, tries = 0;
      api.say(st.title, 'think');
      function say(text, ok) { ex.innerHTML = '<p class="note' + (ok ? '' : ' note-safe') + '">' + esc(text) + '</p>'; }
      if (st.type === 'pick' || st.type === 'build') {
        var items = EC.shuffle(st.items), want = st.type === 'build' ? st.need : items.filter(function (x) { return x.ok; }).length;
        main.innerHTML = '<div class="tiles">' + items.map(function (it, k) { return tile(it, k); }).join('') + '</div>';
        $$('.tile', main).forEach(function (b) {
          b.addEventListener('click', function () {
            var it = items[+b.getAttribute('data-k')]; b.disabled = true;
            if (it.ok) { got++; b.classList.add('right'); hit(tries === 0); api.good('Trúng rồi!'); say('✓ ' + it.name + (st.type === 'pick' ? ' đúng là nguyên nhân.' : ' giúp nơi này xanh hơn.'), true);
              if (got >= want) { $$('.tile', main).forEach(function (x) { x.disabled = true; }); endStage(); }
            } else { tries++; b.classList.add('wrong'); api.bad('Chưa đúng!', b); say('✗ ' + (it.why || it.name + ' chưa đúng.'), false); }
          });
        });
      } else if (st.type === 'sort') {
        var q = EC.shuffle(st.items), n = 0;
        var one = function () {
          var it = q[n]; tries = 0;
          main.innerHTML = '<div class="bs-one">' + EC.pic(it.art) + '<b>' + esc(it.name) + '</b></div><div class="tfopts"><button class="btn tfbtn tf-yes" type="button" data-v="1">Có ích</button><button class="btn tfbtn tf-no" type="button" data-v="0">Gây hại</button></div>';
          $$('[data-v]', main).forEach(function (b) { b.addEventListener('click', function () {
            if ((b.getAttribute('data-v') === '1') === !!it.ok) { hit(tries === 0); api.good('Đúng!'); say('✓ ' + it.name + (it.ok ? ' có ích cho rừng, giữ lại.' : ' gây hại, dọn đi!'), true); n++; if (n < q.length) one(); else { main.innerHTML = ''; endStage(); } }
            else { tries++; b.disabled = true; api.bad('Nghĩ lại nhé!', b); say('✗ ' + it.name + ' không phải vậy đâu.', false); }
          }); });
        };
        one();
      } else {
        var m = 0;
        var ask = function () {
          var Q = st.list[m], opts = EC.shuffle(Q.a.map(function (t, k) { return { t: t, ok: k === (Q.ok || 0) }; })); tries = 0;
          main.innerHTML = '<p class="g-q">' + esc(Q.q) + '</p><div class="biglist">' + opts.map(function (o, k) { return '<button class="btn qopt" type="button" data-k="' + k + '"><span class="k">' + 'ABC'[k] + '</span><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div>';
          $$('.qopt', main).forEach(function (b) { b.addEventListener('click', function () {
            if (opts[+b.getAttribute('data-k')].ok) {
              $$('.qopt', main).forEach(function (x) { x.disabled = true; }); b.classList.add('right'); hit(tries === 0); api.good('Tuyệt!'); ex.innerHTML = know(Q.ex, 'Vì sao?'); m++;
              if (m < st.list.length) { var bx = document.createElement('div'); bx.innerHTML = nextBtn('Câu tiếp'); ex.appendChild(bx); onNext(bx, function () { ex.innerHTML = ''; ask(); }); } else endStage();
            } else { tries++; b.disabled = true; b.classList.add('wrong'); mistakes++; api.bad('Chưa đúng, thử lại nhé!', b); }
          }); });
        };
        ask();
      }
    }
    world(); run();
  });
})();
