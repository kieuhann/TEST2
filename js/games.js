/* ECOCRAYON – trò chơi: ghép cặp, phân loại rác, đố vui, bếp pha màu. */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, V = EC.voice;
  var crumbs = '<a class="back" href="#kham-pha">‹ Khám phá</a>';
  function seg(id, opts, cur) {
    return '<div class="seg" id="' + id + '" role="group">' + opts.map(function (o) { return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + o[1] + '</button>'; }).join('') + '</div>';
  }
  function bindSeg(el, cb) {
    $$('button', el).forEach(function (b) {
      b.addEventListener('click', function () { $$('button', el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); cb(b.getAttribute('data-v')); });
    });
  }

  /* ================= GHÉP CẶP MÀU (VƯƠNG QUỐC SẮC MÀU) ================= */
  EC.route('ghep-cap', function (view) {
    var mode = EC.store.get('mem-mode', 'de');
    view.innerHTML = '<section class="section"><div class="wrap stack" style="gap:14px">' +
      '<div class="row" style="justify-content:space-between;align-items:center"><a class="back" href="#vung/sac-mau">‹ Vương quốc sắc màu</a><a class="btn btn-sm btn-ghost" href="#to-mau">🎨 Xưởng tô màu</a></div>' +
      EC.head({ title: '🃏 Ghép cặp màu', sc: '--c-nghe' }) +
      '<div class="gamebar">' + seg('mem-mode', [['de', 'Dễ'], ['vua', 'Khó']], mode) + '<span class="score" id="mem-score"></span></div>' +
      EC.mascotLine('Lật 2 thẻ cùng màu nhé!', 'happy', 'mem-m') +
      '<div class="memgrid" id="memgrid" style="margin-top:18px"></div>' +
      '<div class="row" style="justify-content:center;margin-top:18px"><button class="btn btn-ghost" type="button" id="mem-again">Chơi lại</button></div>' +
      '</div></section>';
    var grid = $('#memgrid'), row = $('#mem-m'), score = $('#mem-score'), lock = false, up = [], moves = 0, matched = 0, pairs = 0, timer = null;
    function start() {
      clearTimeout(timer);
      var cols = EC.shuffle(EC.COLORS).slice(0, mode === 'de' ? 3 : 6);
      pairs = cols.length; moves = 0; matched = 0; up = []; lock = false;
      var cards = [];
      cols.forEach(function (c) {
        cards.push({ id: c.id, kind: 'sap', html: A.crayon(c.hex) + '<span>' + esc(c.color) + '</span>' });
        cards.push({ id: c.id, kind: 'ing', html: A.ingredient(c.id) + '<span>' + esc(c.name) + '</span>' });
      });
      cards = EC.shuffle(cards);
      grid.style.setProperty('--cols', pairs === 3 ? 3 : 4);
      grid.innerHTML = cards.map(function (k, i) {
        return '<button class="memcard c-' + k.id + '" type="button" data-id="' + k.id + '" aria-label="Thẻ số ' + (i + 1) + ', đang úp"><div class="memcard-in">' +
          '<div class="memface memback">' + A.logo() + '</div><div class="memface memfront">' + k.html + '</div></div></button>';
      }).join('');
      paintScore();
      $$('.memcard', grid).forEach(function (b, i) { b.addEventListener('click', function () { flip(b, cards[i]); }); });
    }
    function paintScore() { score.textContent = matched + ' / ' + pairs + ' cặp'; }
    function flip(b, card) {
      if (lock || b.classList.contains('up') || b.classList.contains('matched')) return;
      b.classList.add('up'); S.play('flip'); up.push({ b: b, card: card });
      b.setAttribute('aria-label', card.kind === 'sap' ? 'Bút sáp màu ' + EC.colorById(card.id).color : EC.colorById(card.id).name);
      if (up.length < 2) return;
      moves++; lock = true;
      var a = up[0], c = up[1];
      if (a.card.id === c.card.id && a.card.kind !== c.card.kind) {
        var col = EC.colorById(a.card.id);
        a.b.classList.add('matched'); c.b.classList.add('matched'); matched++; up = []; lock = false; S.play('good');
        if (matched === pairs) {
          var best = pairs + Math.ceil(pairs / 2);
          EC.setBubble(row, moves <= best ? 'Trí nhớ siêu đỉnh!' : 'Xong rồi! Giỏi quá!', 'wow');
          EC.reward({ leaves: pairs === 3 ? 1 : 2, why: 'Ghép cặp màu', sticker: 'ghep-cap' });
        } else {
          EC.setBubble(row, 'Đúng rồi! ' + col.name + ': màu ' + col.color.toLowerCase() + '.', 'happy');
        }
      } else {
        S.play('bad');
        timer = setTimeout(function () {
          a.b.classList.remove('up'); c.b.classList.remove('up');
          a.b.setAttribute('aria-label', 'Thẻ đang úp'); c.b.setAttribute('aria-label', 'Thẻ đang úp');
          up = []; lock = false;
        }, 950);
      }
      paintScore();
    }
    bindSeg($('#mem-mode'), function (v) { mode = v; EC.store.set('mem-mode', v); start(); });
    $('#mem-again').addEventListener('click', start);
    EC.onLeave(function () { clearTimeout(timer); });
    start();
  }, 'Ghép cặp màu');

  /* ================= PHÂN LOẠI RÁC NHANH (THÀNH PHỐ TÁI CHẾ) ================= */
  var BIN_HINT = { giay: 'làm từ giấy (thùng Xanh dương)', nhua: 'làm bằng nhựa (thùng Vàng)', kimloai: 'làm bằng kim loại (thùng Xám)', huuco: 'là rác hữu cơ (thùng Xanh lá)' };
  var BIN_ICO = { giay: '📄', nhua: '🧴', kimloai: '🥫', huuco: '🍌' };
  EC.route('phan-loai', function (view) {
    view.innerHTML = '<section class="section"><div class="wrap stack" style="gap:14px">' +
      '<div class="row" style="justify-content:space-between;align-items:center"><a class="back" href="#vung/tai-che">‹ Thành phố tái chế</a><a class="btn btn-sm btn-ghost" href="#truong-hoc/lop/moi-truong">♻️ Lớp Môi Trường</a></div>' +
      EC.head({ title: '♻️ Phân loại rác nhanh', sc: '--c-la-dua' }) +
      '<div class="gamebar"><span class="score" id="sort-score"></span><span class="chip">🖐️ Kéo thả hoặc chạm món rác rồi chạm thùng</span></div>' +
      '<div class="sortwrap">' +
        EC.mascotLine('Kéo thả hoặc chạm đưa rác vào đúng thùng phân loại nhé!', 'happy', 'sort-m', 'robo') +
        '<div class="sort-fb" id="sort-fb" aria-live="polite"></div>' +
        '<div class="tray" id="tray" aria-label="Rác cần phân loại"></div>' +
        '<div class="bins" id="bins">' + EC.BINS.map(function (b) { return '<button class="binbox bin-' + b.id + '" type="button" data-bin="' + b.id + '"><span class="bin-badge">' + (BIN_ICO[b.id] || '♻️') + '</span>' + A.bin(b) + '<span>' + b.name + '</span><span class="cnt" data-cnt="' + b.id + '">0</span></button>'; }).join('') + '</div>' +
        '<div class="row" style="justify-content:center" id="sort-end" hidden><button class="btn" type="button" id="sort-again">🔄 Chơi lại</button><a class="btn btn-ghost" href="#vung/tai-che">‹ Về Thành phố tái chế</a></div>' +
      '</div></div></section>';
    var tray = $('#tray'), row = $('#sort-m'), score = $('#sort-score'), queue = [], firstTry = 0, done = 0, total = 0, missed = {}, sel = null, counts = {};
    var drag = null;
    function start() {
      queue = []; EC.BINS.forEach(function (b) { queue = queue.concat(EC.shuffle(EC.WASTE.filter(function (w) { return w.bin === b.id; })).slice(0, 3)); });
      queue = EC.shuffle(queue); total = queue.length; firstTry = 0; done = 0; missed = {}; sel = null; counts = {};
      $$('[data-cnt]').forEach(function (c) { c.textContent = '0'; });
      $('#sort-end').hidden = true; tray.innerHTML = '';
      refill(); paint();
    }
    function paint() { score.textContent = done + ' / ' + total; }
    function refill() {
      while ($$('.witem:not(.gone)', tray).length < 3 && queue.length) {
        var w = queue.shift(), b = document.createElement('button');
        b.type = 'button'; b.className = 'witem'; b.setAttribute('data-id', w.id);
        b.innerHTML = A.thing(w.id) + '<span>' + esc(w.name) + '</span>';
        tray.appendChild(b); bindItem(b);
      }
    }
    function wasteOf(el) { var id = el.getAttribute('data-id'); return EC.WASTE.filter(function (w) { return w.id === id; })[0]; }
    function select(el) {
      $$('.witem.sel', tray).forEach(function (x) { x.classList.remove('sel'); });
      sel = el; el.classList.add('sel'); S.play('pop');
      EC.setBubble(row, wasteOf(el).name + ': thùng nào nhỉ?', 'think');
    }
    function drop(el, binEl) {
      var w = wasteOf(el), binId = binEl.getAttribute('data-bin'), fb = $('#sort-fb', view);
      if (w.bin === binId) {
        if (!missed[w.id]) firstTry++;
        el.classList.remove('sel'); el.classList.add('gone'); sel = null; done++; S.play('good');
        counts[binId] = (counts[binId] || 0) + 1; $('[data-cnt="' + binId + '"]').textContent = counts[binId];
        binEl.classList.remove('bin-ok'); void binEl.offsetWidth; binEl.classList.add('bin-ok');
        if (fb) { fb.className = 'sort-fb ok'; fb.textContent = '✓ Chính xác! ' + w.name + ' — ' + w.tip; }
        setTimeout(function () { el.remove(); refill(); if (done === total) finish(); }, 380);
        EC.setBubble(row, 'Đúng rồi! ' + w.tip, 'happy');
      } else {
        missed[w.id] = true; S.play('bad');
        binEl.classList.remove('shake'); void binEl.offsetWidth; binEl.classList.add('shake');
        if (fb) { fb.className = 'sort-fb bad'; fb.textContent = '✗ Chưa đúng! ' + w.name + ' ' + BIN_HINT[w.bin] + '.'; }
        EC.setBubble(row, 'Chưa đúng! ' + w.name + ' ' + BIN_HINT[w.bin] + '.', 'think');
      }
      paint();
    }
    function finish() {
      $('#sort-end').hidden = false;
      EC.setBubble(row, 'Xong! Đúng ngay ' + firstTry + ' / ' + total + ' món.' + (firstTry >= total - 2 ? ' Giỏi quá!' : ' Chơi lại nhé!'), 'wow');
      EC.reward({ leaves: firstTry >= total - 2 ? 3 : 2, why: 'Phân loại rác', sticker: 'phan-loai' });
    }
    function binAt(x, y) { var el = document.elementFromPoint(x, y); return el && el.closest ? el.closest('.binbox') : null; }
    function clearHover() { $$('.binbox.hover').forEach(function (b) { b.classList.remove('hover'); }); }
    function bindItem(el) {
      el.addEventListener('pointerdown', function (e) {
        if (e.button > 0 || el.classList.contains('gone')) return;
        drag = { el: el, x: e.clientX, y: e.clientY, moved: false, ghost: null, id: e.pointerId };
        try { el.setPointerCapture(e.pointerId); } catch (er) { /* bỏ qua */ }
      });
      el.addEventListener('pointermove', function (e) {
        if (!drag || drag.el !== el) return;
        if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) {
          drag.moved = true; var g = el.cloneNode(true); g.classList.add('dragging'); g.classList.remove('sel');
          document.body.appendChild(g); drag.ghost = g; el.style.visibility = 'hidden';
        }
        if (drag.moved) {
          drag.ghost.style.left = (e.clientX - 52) + 'px'; drag.ghost.style.top = (e.clientY - 56) + 'px';
          clearHover(); var b = binAt(e.clientX, e.clientY); if (b) b.classList.add('hover');
        }
      });
      var end = function (e, cancel) {
        if (!drag || drag.el !== el) return;
        var d = drag; drag = null; clearHover();
        if (d.moved) {
          d.ghost.remove(); el.style.visibility = '';
          var b = cancel ? null : binAt(e.clientX, e.clientY);
          if (b) drop(el, b);
        } else if (!cancel) select(el);
        el.dataset.skipClick = '1';
      };
      el.addEventListener('pointerup', function (e) { end(e, false); });
      el.addEventListener('pointercancel', function (e) { end(e, true); });
      el.addEventListener('click', function () {
        if (el.dataset.skipClick) { delete el.dataset.skipClick; return; }
        select(el);
      });
    }
    $$('.binbox', view).forEach(function (b) {
      b.addEventListener('click', function () {
        if (sel && !sel.classList.contains('gone')) drop(sel, b);
        else EC.setBubble(row, 'Chọn một món rác trước nhé.', 'think');
      });
    });
    $('#sort-again').addEventListener('click', start);
    EC.onLeave(function () { if (drag && drag.ghost) drag.ghost.remove(); drag = null; });
    start();
  }, 'Phân loại rác');

  /* ================= ĐỐ VUI ================= */
  EC.route('do-vui', function (view) {
    var mode = EC.store.get('quiz-mode', 'nho');
    view.innerHTML = '<section class="section"><div class="wrap">' +
      EC.head({ crumbs: crumbs, title: 'Đố vui xanh', sc: '--c-dau-biec' }) +
      '<div class="gamebar">' + seg('quiz-mode', [['nho', 'Bé nhỏ'], ['lon', 'Bé lớn']], mode) + '<span class="score" id="quiz-score"></span></div>' +
      '<div class="quiz sheet" id="quiz"></div></div></section>';
    var box = $('#quiz'), qs = [], i = 0, right = 0, res = [];
    function start() {
      qs = EC.shuffle(EC.QUIZ).slice(0, 6).map(function (q) {
        var opts = q.a.map(function (t, k) { return { t: t, ok: k === 0 }; });
        if (mode === 'nho' && opts.length > 2) opts = [opts[0], EC.shuffle(opts.slice(1))[0]];
        return { q: q.q, art: q.art, ex: q.ex, opts: EC.shuffle(opts) };
      });
      i = 0; right = 0; res = []; show();
    }
    function bar() { return '<div class="qprogress" aria-hidden="true">' + qs.map(function (_, k) { return '<span class="' + (k < res.length ? (res[k] ? 'ok' : 'no') : k === i ? 'now' : '') + '"></span>'; }).join('') + '</div>'; }
    function show() {
      var q = qs[i];
      $('#quiz-score').textContent = 'Câu ' + (i + 1) + ' / ' + qs.length + ' · Đúng ' + right;
      box.innerHTML = bar() + '<div class="qcard' + (q.art && A.has(q.art) ? '' : ' noart') + '">' + (q.art && A.has(q.art) ? A.thing(q.art) : '') +
        '<p class="qtext"><span>' + esc(q.q) + '</span>' + EC.sayBtn(q.q) + '</p></div>' +
        '<div class="qopts">' + q.opts.map(function (o, k) { return '<button class="btn qopt" type="button" data-k="' + k + '"><span class="k">' + 'ABCD'[k] + '</span><span>' + esc(o.t) + '</span></button>'; }).join('') + '</div>' +
        '<div class="qexp" id="qexp"></div>';
      V.autoSay(q.q);
      $$('.qopt', box).forEach(function (b) { b.addEventListener('click', function () { answer(+b.getAttribute('data-k')); }); });
      var f = $('.qopt', box); if (f) f.focus({ preventScroll: true });
    }
    function answer(k) {
      var q = qs[i], ok = q.opts[k].ok;
      $$('.qopt', box).forEach(function (b, n) { b.disabled = true; if (q.opts[n].ok) b.classList.add('right'); else if (n === k) b.classList.add('wrong'); });
      res.push(ok); if (ok) right++;
      S.play(ok ? 'good' : 'bad');
      $('#qexp').innerHTML = EC.mascotLine((ok ? 'Đúng rồi! ' : 'Chưa đúng. ') + q.ex, ok ? 'wow' : 'think') +
        '<div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn" type="button" id="qnext">' + (i < qs.length - 1 ? 'Tiếp' : 'Xem điểm') + '</button></div>';
      V.autoSay((ok ? 'Đúng rồi! ' : 'Chưa đúng. ') + q.ex);
      $('#quiz-score').textContent = 'Câu ' + (i + 1) + ' / ' + qs.length + ' · Đúng ' + right;
      var nb = $('#qnext'); nb.focus({ preventScroll: true });
      nb.addEventListener('click', function () { if (i < qs.length - 1) { i++; show(); } else end(); });
    }
    function end() {
      var good = right >= 6;
      var msg = good ? 'Tuyệt vời! Đúng ' + right + ' / 8 câu!' : 'Đúng ' + right + ' / 8 câu. Chơi lại nhé!';
      $('#quiz-score').textContent = 'Đúng ' + right + ' / 8';
      box.innerHTML = bar() + EC.mascotLine(msg, good ? 'wow' : 'happy') +
        '<div class="row" style="margin-top:16px;justify-content:center"><button class="btn" type="button" id="qagain">Chơi lại</button><a class="btn btn-ghost" href="#tro-choi">Trò khác</a></div>';
      V.autoSay(msg);
      EC.reward({ leaves: right >= 6 ? 3 : right >= 4 ? 2 : 1, why: 'Đố vui xanh', sticker: good ? 'do-vui' : null });
      $('#qagain').addEventListener('click', start);
    }
    bindSeg($('#quiz-mode'), function (v) { mode = v; EC.store.set('quiz-mode', v); start(); });
    start();
  }, 'Đố vui xanh');

  /* ================= BẾP PHA MÀU ================= */
  function hexRgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function rgbHex(r) { return '#' + r.map(function (v) { return ('0' + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2); }).join(''); }
  EC.mixHex = function (a, b) {
    var rec = EC.MIX.filter(function (m) { return (m.a === a && m.b === b) || (m.a === b && m.b === a); })[0];
    if (rec) return rec.hex;
    if (a === b) return EC.colorById(a).hex;
    var x = hexRgb(EC.colorById(a).hex), y = hexRgb(EC.colorById(b).hex);
    return rgbHex([0, 1, 2].map(function (k) { return (x[k] + y[k]) / 2 * 0.88; }));
  };
  function bowlSVG() {
    return '<svg class="art bowl" viewBox="0 0 200 150" aria-hidden="true"><g stroke="currentColor" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M16 60 H184 C184 112 146 140 100 140 C54 140 16 112 16 60 Z" fill="#EFE6D2"/>' +
      '<ellipse class="bowlfill" cx="100" cy="60" rx="84" ry="16"/>' +
      '<path class="swirl2" d="M70 60 Q86 52 100 60 Q114 68 130 60" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="4"/>' +
      '<path d="M40 96 Q60 112 80 116" fill="none" stroke="#D8CBB0" stroke-width="4"/></g></svg>';
  }
  EC.route('pha-mau', function (view) {
    view.innerHTML = '<section class="section"><div class="wrap stack" style="gap:14px">' +
      '<div class="row" style="justify-content:space-between;align-items:center"><a class="back" href="#vung/phep-thuat">‹ Phòng thí nghiệm phép thuật</a><a class="btn btn-sm btn-ghost" href="#truong-hoc/lop/khoa-hoc">🧪 Lớp Khoa Học</a></div>' +
      EC.head({ title: '🧪 Bếp pha màu thiên nhiên', sc: '--c-ca-rot' }) +
      '<div class="gamebar"><span class="score" id="mix-score"></span><span class="chip">🥕 Chọn 2 nguyên liệu màu rau củ để kết hợp!</span></div>' +
      '<div class="sheet"><div class="mix">' +
        '<div class="stack"><div class="order" id="order"></div>' + EC.mascotLine('Chọn 2 nguyên liệu màu tự nhiên để pha nhé!', 'happy', 'mix-m', 'eco') +
          '<div class="jars jars-veg" id="jars">' + EC.COLORS.map(function (c) {
            return '<button class="jar jar-veg" type="button" data-id="' + c.id + '" aria-pressed="false">' +
              '<span class="jv-art">' + A.ingredient(c.id, '', c.name) + '</span>' +
              '<span class="jv-sw" style="background:' + c.hex + '"></span>' +
              '<b>' + esc(c.color) + '</b><small>' + esc(c.name) + '</small>' +
            '</button>';
          }).join('') + '</div></div>' +
        '<div class="bowlbox">' +
          '<div class="mix-eq" id="mix-eq"><span class="meq-slot" id="meq-a">?</span><b>+</b><span class="meq-slot" id="meq-b">?</span><b>=</b><span class="meq-slot meq-r" id="meq-r">?</span></div>' +
          bowlSVG() + '<p class="score" id="mix-now">Bát đang trống</p><p class="small muted" id="mix-edu" style="text-align:center;margin:0"></p><div class="row" id="mix-next-row" hidden><button class="btn" type="button" id="mix-next">Tiếp ➜</button></div></div>' +
      '</div></div>' +
      '<div class="sheet-flat"><b>🎨 Công thức màu bé đã khám phá</b><div class="row" id="recipes" style="margin-top:8px"><span class="small muted">Chưa có công thức nào.</span></div></div>' +
      '</div></section>';
    var orders = [], i = 0, picks = [], tries = 0, found = [], bowl = $('.bowl', view), row = $('#mix-m');
    function paintEq(a, b, resHex, resName) {
      var sa = $('#meq-a', view), sb = $('#meq-b', view), sr = $('#meq-r', view);
      var ca = a ? EC.colorById(a) : null, cb = b ? EC.colorById(b) : null;
      sa.style.background = ca ? ca.hex : '#F5F2FF'; sa.style.color = ca ? '#fff' : 'var(--ink)'; sa.textContent = ca ? ca.color : '?';
      sb.style.background = cb ? cb.hex : '#F5F2FF'; sb.style.color = cb ? '#fff' : 'var(--ink)'; sb.textContent = cb ? cb.color : '?';
      sr.style.background = resHex || '#F5F2FF'; sr.style.color = resHex ? '#fff' : 'var(--ink)'; sr.textContent = resName || '?';
    }
    function start() { orders = EC.shuffle(EC.MIX); i = 0; found = []; showOrder(); paintRecipes(); }
    function showOrder() {
      var o = orders[i]; picks = []; tries = 0;
      $('#order').innerHTML = '<span class="sw" style="background:' + o.hex + '"></span><div><p class="eyebrow">Đơn ' + (i + 1) + ' / ' + orders.length + '</p><p class="h3">Pha màu ' + esc(o.name.toLowerCase()) + '</p></div>';
      $('#mix-score').textContent = i + ' / ' + orders.length + ' màu';
      $('#mix-next-row').hidden = true; $('#mix-now').textContent = 'Chọn 2 nguyên liệu màu bên trái';
      $('#mix-edu').textContent = '';
      bowl.style.setProperty('--mix', '#F6EFDF');
      paintEq(null, null, null, null);
      paintJars();
      EC.setBubble(row, 'Pha màu ' + o.name.toLowerCase() + ' từ 2 nguyên liệu nào nhỉ?', 'think');
    }
    function paintJars() { $$('.jar', view).forEach(function (j) { var on = picks.indexOf(j.getAttribute('data-id')) >= 0; j.classList.toggle('picked', on); j.setAttribute('aria-pressed', String(on)); j.disabled = !$('#mix-next-row').hidden; }); }
    function paintRecipes() {
      $('#recipes').innerHTML = found.length ? found.map(function (m) {
        var ca = EC.colorById(m.a), cb = EC.colorById(m.b);
        return '<span class="chip"><span style="width:12px;height:12px;border-radius:50%;background:' + ca.hex + '"></span>' + esc(ca.name) + ' + <span style="width:12px;height:12px;border-radius:50%;background:' + cb.hex + '"></span>' + esc(cb.name) + ' = <b>' + esc(m.name) + '</b></span>';
      }).join('') : '<span class="small muted">Chưa có công thức nào.</span>';
    }
    $$('.jar', view).forEach(function (j) {
      j.addEventListener('click', function () {
        var id = j.getAttribute('data-id'), k = picks.indexOf(id);
        if (k >= 0) picks.splice(k, 1); else picks.push(id);
        S.play('pop'); paintJars();
        if (picks.length === 1) {
          var c1 = EC.colorById(id);
          bowl.style.setProperty('--mix', c1.hex);
          $('#mix-now').textContent = 'Đã chọn: ' + c1.name + ' (' + c1.color + ')';
          $('#mix-edu').textContent = 'Chất màu tự nhiên: ' + c1.pigment;
          paintEq(id, null, null, null);
        }
        if (picks.length === 2) pour();
        if (picks.length === 0) { bowl.style.setProperty('--mix', '#F6EFDF'); $('#mix-now').textContent = 'Bát đang trống'; $('#mix-edu').textContent = ''; paintEq(null, null, null, null); }
      });
    });
    function pour() {
      var o = orders[i], a = picks[0], b = picks[1], hex = EC.mixHex(a, b);
      bowl.classList.remove('stir'); void bowl.getBoundingClientRect(); bowl.classList.add('stir');
      bowl.style.setProperty('--mix', hex);
      var ca = EC.colorById(a), cb = EC.colorById(b);
      paintEq(a, b, hex, '...');
      var ok = (o.a === a && o.b === b) || (o.a === b && o.b === a);
      setTimeout(function () {
        if (ok) {
          S.play('good'); found.push(o); paintRecipes();
          paintEq(a, b, o.hex, o.name);
          $('#mix-now').textContent = ca.color + ' + ' + cb.color + ' = ' + o.name;
          $('#mix-edu').textContent = '🌿 ' + ca.name + ' (' + ca.pigment + ') + ' + cb.name + ' (' + cb.pigment + ') tạo sắc ' + o.name.toLowerCase() + '!';
          EC.setBubble(row, 'Chính xác! ' + ca.name + ' trộn ' + cb.name.toLowerCase() + ' ra màu ' + o.name.toLowerCase() + '!', 'wow');
          $('#mix-next').textContent = i < orders.length - 1 ? 'Tiếp ➜' : 'Hoàn thành ⭐';
          $('#mix-next-row').hidden = false; paintJars();
        } else {
          S.play('bad'); tries++;
          paintEq(a, b, hex, 'Chưa khớp');
          $('#mix-now').textContent = 'Chưa đúng màu cần pha';
          $('#mix-edu').textContent = tries >= 2 ? '💡 Gợi ý: thử bắt đầu bằng ' + EC.colorById(o.a).name + ' (' + EC.colorById(o.a).color + ') nhé!' : 'Thử kết hợp 2 màu khác xem nào!';
          EC.setBubble(row, 'Chưa đúng!' + (tries >= 2 ? ' Thử ' + EC.colorById(o.a).name + ' xem nhé!' : ' Thử lại nào!'), 'think');
          picks = []; setTimeout(function () { paintJars(); bowl.style.setProperty('--mix', '#F6EFDF'); paintEq(null, null, null, null); }, 1100);
        }
      }, 650);
    }
    var finished = false;
    $('#mix-next').addEventListener('click', function () {
      if (finished) { finished = false; start(); return; }
      if (i < orders.length - 1) { i++; showOrder(); return; }
      finished = true;
      $('#mix-score').textContent = orders.length + ' / ' + orders.length + ' màu';
      EC.setBubble(row, 'Tuyệt vời! Bé đã làm chủ Bếp pha màu thiên nhiên!', 'wow');
      $('#mix-next').textContent = '🔄 Chơi lại';
      EC.reward({ leaves: 3, why: 'Bếp pha màu', sticker: 'pha-mau' });
    });
    start();
  }, 'Bếp pha màu');

  /* ================= VƯỜN RAU CỦ CỦA BÉ (HÀNH TINH XANH) ================= */
  var CROPS = [
    { id: 'ca-rot', name: 'Cà rốt', art: 'ing-ca-rot', color: '#FF8A1F', fact: 'Củ cà rốt lớn lên dưới lòng đất, giàu vitamin A giúp sáng mắt!' },
    { id: 'ca-chua', name: 'Cà chua', art: 'tomato', color: '#E53935', fact: 'Cây cà chua cần nhiều nắng ấm để quả chuyển từ xanh sang đỏ chín mọng!' },
    { id: 'cu-den', name: 'Củ dền', art: 'ing-den', color: '#C23874', fact: 'Củ dền cho sắc đỏ hồng tự nhiên nhờ chất màu betanin!' },
    { id: 'huong-duong', name: 'Hoa hướng dương', art: 'sunflower', color: '#F5B800', fact: 'Hoa hướng dương luôn hướng về ánh nắng mặt trời và mời bạn ong đến chơi!' }
  ];
  function cropPlantSVG(crop, stage) {
    var soil = stage >= 2 ? '#6D4325' : '#9E6E47';
    var sky = stage >= 3 ? '#B8E8FF' : '#D8F3FF';
    var sun = stage >= 3
      ? '<g class="gd-sun"><circle cx="330" cy="48" r="32" fill="#FFF199" opacity=".6"/><circle cx="330" cy="48" r="22" fill="#FFD23F" stroke="#2A1E5C" stroke-width="2.6"/></g>'
      : '<circle cx="330" cy="48" r="18" fill="#FFE680" opacity=".8"/>';
    var plant = '';
    if (stage === 1) {
      plant = '<g class="gd-pop"><ellipse cx="185" cy="182" rx="8" ry="5" fill="#D9A35F" stroke="#2A1E5C" stroke-width="2.2"/>' +
        '<ellipse cx="205" cy="186" rx="8" ry="5" fill="#D9A35F" stroke="#2A1E5C" stroke-width="2.2"/>' +
        '<ellipse cx="222" cy="181" rx="7" ry="4.5" fill="#D9A35F" stroke="#2A1E5C" stroke-width="2.2"/></g>';
    } else if (stage === 2) {
      plant = '<g class="gd-pop">' +
        '<path d="M200 182 V146" stroke="#2F9E44" stroke-width="6" stroke-linecap="round"/>' +
        '<ellipse cx="184" cy="144" rx="16" ry="8" fill="#58D46B" stroke="#2A1E5C" stroke-width="2.4" transform="rotate(-28 184 144)"/>' +
        '<ellipse cx="216" cy="144" rx="16" ry="8" fill="#45BD59" stroke="#2A1E5C" stroke-width="2.4" transform="rotate(28 216 144)"/>' +
        '<text x="144" y="114" font-size="24">💧</text><text x="242" y="122" font-size="20">💧</text>' +
      '</g>';
    } else if (stage === 3) {
      plant = '<g class="gd-pop">' +
        '<path d="M200 182 V102" stroke="#2F9E44" stroke-width="8" stroke-linecap="round"/>' +
        '<ellipse cx="174" cy="148" rx="24" ry="11" fill="#58D46B" stroke="#2A1E5C" stroke-width="2.6" transform="rotate(-24 174 148)"/>' +
        '<ellipse cx="226" cy="144" rx="24" ry="11" fill="#45BD59" stroke="#2A1E5C" stroke-width="2.6" transform="rotate(24 226 144)"/>' +
        '<ellipse cx="178" cy="114" rx="20" ry="9" fill="#6EE07E" stroke="#2A1E5C" stroke-width="2.4" transform="rotate(-32 178 114)"/>' +
        '<ellipse cx="222" cy="112" rx="20" ry="9" fill="#58D46B" stroke="#2A1E5C" stroke-width="2.4" transform="rotate(32 222 112)"/>' +
        '<circle cx="200" cy="94" r="10" fill="' + crop.color + '" stroke="#2A1E5C" stroke-width="2.4"/>' +
      '</g>';
    } else if (stage === 4) {
      if (crop.id === 'ca-rot') {
        plant = '<g class="gd-pop">' +
          '<path d="M180 166 L220 166 L200 228 Z" fill="#FF8A1F" stroke="#2A1E5C" stroke-width="3" stroke-linejoin="round"/>' +
          '<path d="M190 184 H210 M194 202 H206" stroke="#D96200" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M200 166 L176 116 M200 166 L200 104 M200 166 L224 116" stroke="#2F9E44" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="174" cy="116" r="12" fill="#58D46B" stroke="#2A1E5C" stroke-width="2.4"/>' +
          '<circle cx="200" cy="102" r="14" fill="#45BD59" stroke="#2A1E5C" stroke-width="2.4"/>' +
          '<circle cx="226" cy="116" r="12" fill="#58D46B" stroke="#2A1E5C" stroke-width="2.4"/>' +
          '<text x="248" y="128" font-size="24">✨</text>' +
        '</g>';
      } else if (crop.id === 'cu-den') {
        plant = '<g class="gd-pop">' +
          '<circle cx="200" cy="188" r="28" fill="#C23874" stroke="#2A1E5C" stroke-width="3"/>' +
          '<path d="M200 216 L200 232" stroke="#C23874" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M200 160 L176 114 M200 160 L200 104 M200 160 L224 114" stroke="#9B2358" stroke-width="5" stroke-linecap="round"/>' +
          '<ellipse cx="172" cy="110" rx="16" ry="20" fill="#45BD59" stroke="#2A1E5C" stroke-width="2.6" transform="rotate(-18 172 110)"/>' +
          '<ellipse cx="200" cy="96" rx="16" ry="22" fill="#58D46B" stroke="#2A1E5C" stroke-width="2.6"/>' +
          '<ellipse cx="228" cy="110" rx="16" ry="20" fill="#45BD59" stroke="#2A1E5C" stroke-width="2.6" transform="rotate(18 228 110)"/>' +
          '<text x="248" y="132" font-size="24">✨</text>' +
        '</g>';
      } else if (crop.id === 'ca-chua') {
        plant = '<g class="gd-pop">' +
          '<path d="M200 182 V88 M200 132 L168 116 M200 120 L232 104" stroke="#2F9E44" stroke-width="7" stroke-linecap="round"/>' +
          '<circle cx="164" cy="126" r="18" fill="#E53935" stroke="#2A1E5C" stroke-width="2.8"/>' +
          '<circle cx="234" cy="116" r="19" fill="#F04438" stroke="#2A1E5C" stroke-width="2.8"/>' +
          '<circle cx="200" cy="92" r="17" fill="#E53935" stroke="#2A1E5C" stroke-width="2.8"/>' +
          '<circle cx="158" cy="120" r="4" fill="#fff" opacity=".6"/><circle cx="228" cy="110" r="4" fill="#fff" opacity=".6"/>' +
          '<text x="256" y="102" font-size="24">✨</text>' +
        '</g>';
      } else {
        plant = '<g class="gd-pop">' +
          '<path d="M200 182 V96" stroke="#2F9E44" stroke-width="8" stroke-linecap="round"/>' +
          '<ellipse cx="174" cy="146" rx="24" ry="11" fill="#58D46B" stroke="#2A1E5C" stroke-width="2.6" transform="rotate(-24 174 146)"/>' +
          '<ellipse cx="226" cy="142" rx="24" ry="11" fill="#45BD59" stroke="#2A1E5C" stroke-width="2.6" transform="rotate(24 226 142)"/>' +
          [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(function (a) {
            return '<ellipse cx="200" cy="60" rx="8" ry="18" fill="#FFD23F" stroke="#2A1E5C" stroke-width="2" transform="rotate(' + a + ' 200 84)"/>';
          }).join('') +
          '<circle cx="200" cy="84" r="18" fill="#7B4B24" stroke="#2A1E5C" stroke-width="2.8"/>' +
          '<text x="252" y="72" font-size="24">✨</text>' +
        '</g>';
      }
    } else if (stage === 5) {
      plant = '<g class="gd-pop"><text x="200" y="138" text-anchor="middle" font-size="46">🧺🎉</text></g>';
    }
    return '<svg class="gd-svg" viewBox="0 0 400 245" role="img" aria-label="Quá trình phát triển của cây ' + esc(crop.name) + '">' +
      '<rect width="400" height="245" rx="22" fill="' + sky + '"/>' +
      sun +
      '<path d="M0 168 Q200 148 400 168 V245 H0 Z" fill="#82DA68"/>' +
      '<rect x="76" y="168" width="248" height="62" rx="16" fill="#C98A4B" stroke="#2A1E5C" stroke-width="3.2"/>' +
      '<ellipse cx="200" cy="176" rx="112" ry="18" fill="' + soil + '" stroke="#2A1E5C" stroke-width="2.8"/>' +
      plant +
    '</svg>';
  }

  EC.route('vuon-xanh', function (view) {
    var prog = EC.progress.data;
    if (!prog.harvested) prog.harvested = {};
    var cropIdx = 0, stage = 0;

    function totalHarvest() {
      var n = 0;
      Object.keys(prog.harvested || {}).forEach(function (k) { n += prog.harvested[k] || 0; });
      return n;
    }

    var STEPS = [
      { n: 1, btn: '🫘 Gieo hạt giống vào đất', say: 'Đã gieo hạt giống xuống luống đất sạch! Giờ hãy tưới nước cho hạt nhé!' },
      { n: 2, btn: '💧 Tưới nước cho cây', say: 'Tí tách! Hạt giống đã hút nước và bắt đầu nảy mầm non rồi!' },
      { n: 3, btn: '☀️ Tắm nắng & chăm cây lớn', say: 'Cây con đang vươn lá xanh nhờ ánh nắng mặt trời và đất giàu dinh dưỡng!' },
      { n: 4, btn: '✨ Xem cây kết củ / ra hoa', say: '' },
      { n: 5, btn: '🧺 Thu hoạch vào giỏ!', say: '' }
    ];

    function paint() {
      var crop = CROPS[cropIdx];
      var msg = stage === 0 ? 'Chọn loại cây bé thích rồi bấm Gieo hạt để bắt đầu trồng nhé!'
        : stage === 4 ? 'Tuyệt vời! ' + crop.name + ' đã trưởng thành! ' + crop.fact + ' Bấm Thu hoạch ngay nào!'
        : stage === 5 ? 'Hoan hô! Bé đã thu hoạch ' + crop.name + ' tươi ngon vào giỏ!'
        : STEPS[stage - 1].say;

      view.innerHTML =
        '<section class="section-tight"><div class="wrap stack" style="gap:16px">' +
          '<div class="row" style="justify-content:space-between;align-items:center">' +
            '<a class="back" href="#vung/hanh-tinh">‹ Hành tinh xanh</a>' +
            '<span class="chip">🧺 Đã thu hoạch: <b>' + totalHarvest() + '</b> cây</span>' +
          '</div>' +
          EC.head({ title: '🌱 Vườn rau củ của bé', sc: '--c-la-dua' }) +
          '<div class="gd-crops" role="group" aria-label="Chọn giống cây trồng">' + CROPS.map(function (c, i) {
            return '<button type="button" class="gd-crop' + (i === cropIdx ? ' on' : '') + '" data-ci="' + i + '">' +
              EC.pic(c.art, '', c.name) + '<b>' + esc(c.name) + '</b>' +
              '<span class="gd-cnt">🧺 ' + (prog.harvested[c.id] || 0) + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<ol class="gd-steps">' +
            '<li class="' + (stage >= 1 ? 'done' : stage === 0 ? 'now' : '') + '"><span>1. 🫘 Gieo hạt</span></li>' +
            '<li class="' + (stage >= 2 ? 'done' : stage === 1 ? 'now' : '') + '"><span>2. 💧 Tưới nước</span></li>' +
            '<li class="' + (stage >= 4 ? 'done' : (stage === 2 || stage === 3) ? 'now' : '') + '"><span>3. ☀️ Quan sát lớn lên</span></li>' +
            '<li class="' + (stage >= 5 ? 'done' : stage === 4 ? 'now' : '') + '"><span>4. 🧺 Thu hoạch</span></li>' +
          '</ol>' +
          '<div class="sheet gd-stage">' +
            cropPlantSVG(crop, stage) +
            EC.mascotLine(msg, stage >= 4 ? 'wow' : 'happy', 'gd-m', 'earth') +
            '<div class="row" style="justify-content:center;gap:12px">' +
              (stage < 5
                ? '<button type="button" class="btn btn-big ' + (stage === 4 ? 'c-la-dua' : '') + '" id="gd-act">' + STEPS[stage].btn + '</button>'
                : '<button type="button" class="btn btn-big" id="gd-reset">🌱 Trồng cây mới</button><a class="btn btn-ghost" href="#vung/hanh-tinh">‹ Về Hành tinh xanh</a>') +
            '</div>' +
          '</div>' +
        '</div></section>';

      $$('.gd-crop', view).forEach(function (b) {
        b.addEventListener('click', function () {
          cropIdx = +b.getAttribute('data-ci'); stage = 0; S.play('pop'); paint();
        });
      });

      var act = $('#gd-act', view);
      if (act) {
        act.addEventListener('click', function () {
          stage++;
          if (stage === 2) S.play('splash');
          else if (stage === 4) S.play('sparkle');
          else if (stage === 5) {
            prog.harvested[crop.id] = (prog.harvested[crop.id] || 0) + 1;
            EC.progress.save();
            S.play('win');
            EC.confetti && EC.confetti();
            EC.reward({ once: 'vuon-' + crop.id, leaves: 2, repeatLeaves: 1, why: 'Thu hoạch ' + crop.name.toLowerCase() });
          } else S.play('good');
          paint();
          var sayTxt = $('#gd-m .bubble p', view);
          if (sayTxt && V && V.say) V.say(sayTxt.textContent);
        });
      }
      var rst = $('#gd-reset', view);
      if (rst) {
        rst.addEventListener('click', function () { stage = 0; S.play('pop'); paint(); });
      }
    }
    paint();
  }, 'Vườn rau củ của bé');
})();
