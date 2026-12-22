/* ECOCRAYON – bản cập nhật 6: dễ hiểu cho bé tiểu học.
   1. Cách làm bút sáp bằng TRANH (dải tranh từng bước + trò xếp tranh), trò "Sắp xếp bí mật" chơi bằng tranh
   2. Bé ngồi yên lâu: bàn tay chỉ chỗ cần chạm và nhân vật nhắc
   3. Hướng dẫn từng phần: nút "?" ở góc và tự hiện lần đầu vào mỗi phần
   4. Xưởng tô màu: tranh nhỏ bằng hình, tranh mẫu đã tô, nút "Gợi ý", đếm vùng tô giống mẫu
   5. Giọng đọc: 3 kiểu giọng, ngắt nghỉ tự nhiên hơn
   6. Menu gọn, ít chữ
   Nạp SAU up5.js, trước EC.start(). */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, V = EC.voice, M = EC.music, store = EC.store;

  function route() { var h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) { /* bỏ qua */ } return h || 'trang-chu'; }
  function seen(k, set) { var all = store.get('v6-seen', {}) || {}; if (set) { all[k] = 1; store.set('v6-seen', all); } return !!all[k]; }
  function visible(el) { if (!el) return false; var r = el.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(el).visibility !== 'hidden'; }
  function say(t) { if (V && V.say) V.say(t); }
  function play(n) { try { S.play(n); } catch (e) { /* bỏ qua */ } }
  function reduced() { return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* =====================================================================
     5. GIỌNG ĐỌC
     ===================================================================== */
  var STYLES = {
    co: { name: 'Cô giáo', ico: '👩‍🏫', pitch: 1.03, rate: 0.92 },
    be: { name: 'Bạn nhỏ', ico: '🧒', pitch: 1.16, rate: 0.96 },
    cham: { name: 'Chậm rãi', ico: '🐢', pitch: 1.02, rate: 0.80 }
  };
  function style() { return STYLES[store.get('voice-style', 'co')] || STYLES.co; }
  /* chỉnh từng câu trước khi máy đọc: cao độ theo kiểu giọng, câu hỏi lên giọng, câu cảm vui hơn */
  if (window.speechSynthesis && window.speechSynthesis.speak) {
    var synth = window.speechSynthesis, rawSpeak = synth.speak.bind(synth);
    synth.speak = function (u) {
      try {
        var st = style(), t = (u.text || '').trim(), slow = EC.voiceRate ? EC.voiceRate() / 0.92 : 1;
        if (!/^en/i.test(u.lang || '')) {
          u.rate = Math.max(0.65, Math.min(1.12, st.rate * slow * (t.length < 14 ? 0.95 : 1)));
          u.pitch = Math.min(1.25, st.pitch + (/\?$/.test(t) ? 0.06 : /!$/.test(t) ? 0.04 : 0));
        }
        u.volume = 1;
      } catch (e) { /* bỏ qua */ }
      rawSpeak(u);
    };
    /* Chrome hay tự ngắt khi đọc lâu: nhắc máy đọc tiếp */
    setInterval(function () { try { if (synth.speaking && !synth.paused) { synth.pause(); synth.resume(); } } catch (e) { /* bỏ qua */ } }, 10000);
  }
  /* làm sạch câu: bỏ biểu tượng, đọc rõ chữ viết tắt */
  var EMOJI = /[←-⇿⌀-➿⬀-⯿️‍]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]/g;
  function tidy(t) {
    return String(t).replace(EMOJI, ' ').replace(/\(người lớn\)/gi, ', người lớn làm.').replace(/\bXP\b/g, 'điểm').replace(/\s*[–—-]\s+/g, ', ')
      .replace(/\.\s*Xong!/g, '. Xong rồi!').replace(/\s+/g, ' ').trim();
  }
  var prevSay = V.say;
  V.say = function (text, btn) {
    if (!text) return;
    var keep = V.hasClip && EC.audioId && V.hasClip(EC.audioId(text));
    return prevSay.call(V, keep ? text : tidy(text), btn);
  };
  /* bảng Âm thanh: thêm 3 kiểu giọng */
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-sound]')) return;
    setTimeout(function () {
      var vp = $('.voicepick'); if (!vp || $('.v6-styles', vp.parentNode)) return;
      var cur = store.get('voice-style', 'co');
      vp.insertAdjacentHTML('beforebegin', '<div class="v6-styles" role="group" aria-label="Kiểu giọng">' + Object.keys(STYLES).map(function (k) {
        return '<button type="button" class="v6-style" data-st="' + k + '" aria-pressed="' + (k === cur) + '"><span>' + STYLES[k].ico + '</span>' + STYLES[k].name + '</button>';
      }).join('') + '</div>');
      $$('.v6-style').forEach(function (b) {
        b.addEventListener('click', function () {
          store.set('voice-style', b.getAttribute('data-st'));
          $$('.v6-style').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          say('Chào bé! Mình cùng tô màu nhé!');
        });
      });
    }, 40);
  });

  /* =====================================================================
     1. CÁCH LÀM BÚT SÁP BẰNG TRANH
     ===================================================================== */
  var ADULT = /sáp ấm|sấy|nung|đổ khuôn|đun|dao/i;
  function shortStep(t) { return String(t).replace(/\s*\(người lớn\)/i, '').replace(/\.\s*Xong!?/i, '').replace(/,\s*chờ nguội/i, '').trim(); }
  /* chọn cảnh phim hợp với câu (khi công thức không đủ 6 bước) */
  function sceneOf(t, k, n) {
    if (n === 6) return k;
    var s = String(t).toLowerCase();
    if (/rửa|hái|chọn/.test(s)) return 0; if (/cắt|gọt|bào|cạo|giã|thái|tách/.test(s)) return 1; if (/ép|lọc|xay|ngâm/.test(s)) return 2;
    if (/sấy|khô|phơi|bột|nghiền|rây|nung/.test(s)) return 3; if (/trộn|sáp/.test(s)) return 4; if (/khuôn|nguội/.test(s)) return 5;
    return Math.min(5, k);
  }
  function colorOfArt(art) { var id = String(art || '').replace(/^ing-/, ''); return EC.colorById(id) || null; }
  function adultTag() { return '<span class="ps-adult" title="Người lớn làm">🧑 Người lớn</span>'; }
  function stepPic(c, scene) { return '<span class="ps-pic">' + A.film(scene, c) + '</span>'; }

  /* Dải tranh: nguyên liệu → 6 bước → cây bút */
  EC.stepStrip = function (box, c, opts) {
    opts = opts || {};
    var steps = c.film.map(function (t) { return { t: shortStep(t), adult: ADULT.test(t) }; });
    var cards = [{ pic: '<span class="ps-pic ps-ing">' + A.ingredient(c.id, '', c.name) + '</span>', t: c.name }]
      .concat(steps.map(function (s, k) { return { pic: stepPic(c, k), t: s.t, adult: s.adult }; }))
      .concat([{ pic: '<span class="ps-pic ps-end">' + (A.crayonChar ? A.crayonChar(c, 'wow') : A.crayon(c.hex)) + '</span>', t: 'Bút ' + c.color.toLowerCase() + '!' }]);
    box.innerHTML = '<div class="pstrip" style="--hex:' + c.hex + '">' +
      (opts.picker ? '<div class="ps-picker" role="group" aria-label="Chọn màu">' + EC.COLORS.map(function (x) {
        return '<button type="button" class="ps-pick" data-id="' + x.id + '" aria-pressed="' + (x.id === c.id) + '" style="--hex:' + x.hex + '" aria-label="' + esc(x.name) + '">' + A.ingredient(x.id, '', '') + '</button>';
      }).join('') + '</div>' : '') +
      '<ol class="ps-row">' + cards.map(function (k, i) {
        return '<li><button type="button" class="ps-card' + (i === 0 ? ' ps-first' : '') + (i === cards.length - 1 ? ' ps-last' : '') + '" data-k="' + i + '" aria-label="' + esc(k.t) + '">' +
          '<span class="ps-n">' + (i === 0 ? '🌱' : i === cards.length - 1 ? '⭐' : i) + '</span>' + k.pic + '<b>' + esc(k.t) + '</b>' + (k.adult ? adultTag() : '') + '</button></li>';
      }).join('') + '</ol>' +
      '<div class="ps-ctl"><button type="button" class="btn ps-play">▶ Xem từng bước</button><button type="button" class="btn c-la-dua ps-game">🧩 Bé xếp tranh</button></div>' +
      '<div class="ps-puzzle"></div></div>';
    var timer = null, cur = -1, cardsEl = $$('.ps-card', box);
    function light(i, speak) {
      cur = i;
      cardsEl.forEach(function (b, k) { b.classList.toggle('on', k === i); b.classList.toggle('past', k < i); });
      if (cardsEl[i]) { EC.flash(cardsEl[i], 'ps-pop'); if (speak !== false) say(cards[i].t + (cards[i].adult ? '. Việc này người lớn làm.' : '')); }
    }
    function stop() { clearInterval(timer); timer = null; $('.ps-play', box).textContent = '▶ Xem từng bước'; }
    $('.ps-play', box).addEventListener('click', function () {
      if (timer) { stop(); return; }
      play('pop'); light(0); this.textContent = '⏸ Dừng';
      timer = setInterval(function () { if (cur < cards.length - 1) light(cur + 1); else { stop(); EC.reward({ once: 'film-' + c.id, leaves: 1, why: 'Xem cách làm bút ' + c.name.toLowerCase() }); } }, 3200);
    });
    cardsEl.forEach(function (b, k) { b.addEventListener('click', function () { stop(); play('pop'); light(k); }); });
    $('.ps-game', box).addEventListener('click', function () {
      stop();
      var host = $('.ps-puzzle', box);
      EC.picturePuzzle(host, c, c.film, {
        onDone: function () { EC.reward({ once: 'xep-tranh-' + c.id, leaves: 1, why: 'Xếp tranh làm bút ' + c.name.toLowerCase() }); }
      });
      host.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'nearest' });
    });
    if (opts.picker) $$('.ps-pick', box).forEach(function (b) { b.addEventListener('click', function () { stop(); play('pop'); var nc = EC.colorById(b.getAttribute('data-id')); EC.stepStrip(box, nc, opts); say(nc.name); }); });
    EC.onLeave(stop);
  };

  /* Trò xếp tranh: chạm tranh theo thứ tự 1 → 6 */
  EC.picturePuzzle = function (host, c, steps, o) {
    o = o || {};
    var n = steps.length, at = 0, miss = 0;
    var order = EC.shuffle(steps.map(function (t, k) { return k; }));
    host.innerHTML = '<div class="pz">' +
      '<ol class="pz-slots">' + steps.map(function (_, k) { return '<li class="' + (k === 0 ? 'now' : '') + '"><i>' + (k + 1) + '</i><span class="pz-slot"></span></li>'; }).join('') + '</ol>' +
      '<p class="pz-tip">👆 Tranh nào trước?</p>' +
      '<div class="pz-pool">' + order.map(function (k) {
        return '<button type="button" class="pz-card" data-k="' + k + '" aria-label="' + esc(shortStep(steps[k])) + '">' + stepPic(c, sceneOf(steps[k], k, n)) + '<b>' + esc(shortStep(steps[k])) + '</b>' + (ADULT.test(steps[k]) ? adultTag() : '') + '</button>';
      }).join('') + '</div></div>';
    say('Tranh nào làm trước? Bé chạm nhé!');
    var slots = $$('.pz-slots li', host);
    $$('.pz-card', host).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        var k = +b.getAttribute('data-k');
        if (k === at) {
          slots[at].classList.remove('now'); slots[at].classList.add('filled');
          $('.pz-slot', slots[at]).innerHTML = stepPic(c, sceneOf(steps[k], k, n));
          b.disabled = true; b.classList.add('gone'); play('good'); setTimeout(function () { b.hidden = true; }, 320);
          if (o.onRight) o.onRight(at, miss > 0);
          miss = 0; at++;
          if (at < n) { slots[at].classList.add('now'); say(shortStep(steps[k]) + '. Đúng rồi!'); }
          else {
            play('sparkle'); EC.confetti && EC.confetti();
            $('.pz-tip', host).textContent = '🎉 Giỏi quá! Xếp đúng hết rồi!'; $('.pz-pool', host).hidden = true;
            say('Giỏi quá! Bé xếp đúng hết rồi!');
            if (o.onDone) o.onDone();
          }
        } else {
          miss++; play('bad'); EC.flash(b, 'shake');
          if (o.onWrong) o.onWrong();
          say('Chưa phải. Thử tranh khác nhé!');
          if (miss >= 2) { var r = $('.pz-card[data-k="' + at + '"]', host); if (r) EC.flash(r, 'pz-hint'); }
        }
      });
    });
  };

  /* trò "Sắp xếp bí mật": chơi bằng tranh */
  EC.gameType('order', function (stage, game, api) {
    var sets = EC.shuffle((game.sets || []).slice()).slice(0, +game.count || 3), i = 0, total = 0;
    if (!sets.length) throw new Error('Chưa có công thức');
    sets.forEach(function (s) { total += s.steps.length; });
    api.setMax(total * api.pts);
    function show() {
      var set = sets[i], c = colorOfArt(set.art) || EC.COLORS[i % EC.COLORS.length];
      api.progress(i, sets.length);
      stage.innerHTML = '<div class="sheet seq6">' +
        '<div class="seq6-head">' + EC.pic(set.art, 'order-art') + '<span class="seq6-arrow">➜</span>' + A.crayon(c.hex, 'seq6-crayon') + '<span class="chip">' + (i + 1) + '/' + sets.length + '</span></div>' +
        '<div class="seq6-pz"></div><div class="seq6-after"></div></div>';
      api.say('Xếp tranh làm bút ' + c.color.toLowerCase() + ' nhé!', 'think');
      EC.picturePuzzle($('.seq6-pz', stage), c, set.steps, {
        onRight: function (k, hadMiss) { api.add(hadMiss ? Math.round(api.pts / 2) : api.pts); api.good('Đúng rồi!'); },
        onWrong: function () { api.bad('Thử tranh khác nhé!'); },
        onDone: function () {
          $('.seq6-after', stage).innerHTML = '<p class="seq6-safe">🧑 Lửa, sáp nóng, dao: người lớn làm.</p><button type="button" class="btn seq6-next">' + (i < sets.length - 1 ? 'Tiếp ➜' : 'Xem kết quả ⭐') + '</button>';
          $('.seq6-next', stage).addEventListener('click', function () { i++; if (i < sets.length) show(); else api.finish(); });
        }
      });
    }
    show();
  });

  /* =====================================================================
     3. HƯỚNG DẪN TỪNG PHẦN
     ===================================================================== */
  var G = {
    home: { t: 'Chào bé!', s: [['👆', 'Chạm hình to để vào chơi'], ['🔊', 'Chạm loa để nghe đọc'], ['❓', 'Cần giúp? Chạm dấu hỏi']] },
    map: { t: 'Bản đồ', s: [['🗺️', 'Có 4 vùng đất'], ['👆', 'Chạm một vùng đất'], ['⭐', 'Chơi để nhận huy hiệu']] },
    zone: { t: 'Vùng đất', s: [['📺', 'Xem phim, học bài'], ['🎮', 'Chơi trò chơi'], ['🏅', 'Đủ sao nhận huy hiệu']] },
    lesson: { t: 'Bài học', s: [['👀', 'Xem hình'], ['🔊', 'Chạm loa nghe đọc'], ['👆', 'Làm nhiệm vụ nhỏ']] },
    color: { t: 'Bạn bút màu', s: [['🖼️', 'Xem tranh từng bước'], ['▶', 'Bấm Xem từng bước'], ['🧩', 'Bé tự xếp tranh']] },
    colors: { t: '7 bạn bút màu', s: [['👆', 'Chạm một bạn bút'], ['🖼️', 'Xem bút làm từ gì']] },
    studio: { t: 'Tô màu', s: [['🖼️', 'Chọn tranh'], ['🎨', 'Chọn màu'], ['👆', 'Chạm vào tranh để tô'], ['✨', 'Bí? Bấm Gợi ý']] },
    passport: { t: 'Sổ Bé Ngoan', s: [['🌸', '4 huy hiệu của 4 vùng đất'], ['⭐', 'Sao thưởng & tiến trình của bé']] },
    school: { t: 'Trường học 3D', s: [['🚪', 'Chạm cửa để vào trường'], ['🏫', 'Chọn 1 trong 4 lớp học'], ['✨', 'Học xong đến vùng khám phá']] },
    english: { t: 'Thế giới tiếng Anh', s: [['🌍', '6 hoạt động tiếng Anh siêu vui'], ['🔊', 'Chạm loa để nghe phát âm chuẩn'], ['⭐', 'Hoàn thành để nhận điểm và sao']] },
    films: { t: 'Rạp phim nhỏ', s: [['▶', 'Bấm xem phim'], ['🤔', 'Chọn cách làm đúng']] },
    games: { t: 'Trò chơi', s: [['👆', 'Chọn mục trò bé thích'], ['⭐', 'Chơi tốt được 3 sao']] }
  };
  var GT = {
    hunt: [['👀', 'Xem màu cần tìm'], ['👆', 'Chạm đồ vật cùng màu']],
    brew: [['🧪', 'Xem 2 màu trộn'], ['👆', 'Chạm màu mới đúng']],
    order: [['🖼️', 'Xem các tranh'], ['👆', 'Chạm tranh theo thứ tự 1, 2, 3']],
    rescue: [['🎨', 'Xem đồ vật'], ['👆', 'Chạm màu đúng']],
    detective: [['🔍', 'Xem gợi ý'], ['👆', 'Chạm câu trả lời']],
    vlab: [['🧪', 'Thử từng món'], ['👀', 'Xem màu đổi']],
    crayonlab: [['🥕', 'Chọn rau củ'], ['✏️', 'Chọn dáng bút'], ['🎁', 'Làm bút của bé']],
    rush: [['🖐️', 'Kéo rác vào thùng'], ['⏱️', 'Nhanh tay lên!']],
    reuse: [['👀', 'Tìm đồ dùng lại được'], ['👆', 'Chạm vào nó']],
    choice: [['🤔', 'Chọn cách làm'], ['👀', 'Xem chuyện gì xảy ra']],
    memory: [['🃏', 'Lật 2 thẻ'], ['👯', 'Tìm 2 thẻ giống nhau']],
    boss: [['⭐', 'Vượt từng chặng'], ['👆', 'Chạm câu đúng']],
    hide: [['🔊', 'Nghe gợi ý'], ['🔍', 'Tìm và chạm']],
    match: [['👆', 'Chạm 1 hình'], ['👆', 'Chạm hình hợp với nó']],
    mixlab: [['🖐️', 'Kéo màu vào cốc'], ['👀', 'Xem màu mới']],
    paint: [['🎨', 'Chọn màu'], ['👆', 'Chạm vào tranh để tô']],
    sort: [['🖐️', 'Kéo hình'], ['📦', 'Thả vào đúng chỗ']],
    invent: [['🧩', 'Chọn đồ vật'], ['💡', 'Ghép thành đồ mới']],
    tf: [['👂', 'Nghe câu'], ['👍', 'Đúng'], ['👎', 'Sai']],
    ocean: [['🗑️', 'Chạm nhặt rác'], ['🐠', 'Cứu biển xanh']],
    forest: [['🏗️', 'Chọn đồ để xây'], ['🌳', 'Làm nơi ở xanh']],
    scene: [['🔍', 'Tìm đồ trong tranh'], ['👆', 'Chạm vào nó']],
    hero: [['👂', 'Nghe câu hỏi'], ['👆', 'Chạm câu trả lời']],
    quiz: [['👂', 'Nghe câu hỏi'], ['👆', 'Chạm câu trả lời']]
  };
  function guideKey(r) {
    var head = r.split('/')[0];
    if (r === 'trang-chu') return 'home';
    if (head === 'kham-pha') return 'map';
    if (head === 'vung') return 'zone';
    if (head === 'bai-hoc' && r.indexOf('/') > 0) return 'lesson';
    if (head === 'choi') { var f = EC.gameById(r.split('/')[1]); return f ? 'game:' + f.game.type : null; }
    if (head === 'tro-choi') return 'games';
    if (r === 'vuon-mau') return 'colors';
    if (/^mau-/.test(r)) return 'color';
    if (head === 'to-mau') return 'studio';
    if (head === 'ho-chieu' || head === 'phieu-be-ngoan' || head === 'so-be-ngoan') return 'passport';
    if (head === 'truong-hoc') return 'school';
    if (head === 'tieng-anh') return 'english';
    if (head === 'phim' || head === 'bai-hoc') return head === 'phim' ? 'films' : null;
    return null;
  }
  function guideData(key) {
    if (!key) return null;
    if (key.indexOf('game:') === 0) {
      var f = EC.gameById(route().split('/')[1]), steps = GT[key.slice(5)] || [['👆', 'Chạm vào hình để chơi']];
      return { t: f ? f.game.title : 'Trò chơi', s: steps.concat([['⭐', 'Làm tốt được 3 sao']]) };
    }
    return G[key];
  }
  function guideChar() { return A.crayonChar ? A.crayonChar(EC.COLORS[(Date.now() / 1000 | 0) % EC.COLORS.length], 'wow') : A.mascot('happy'); }
  function openGuide(key, auto) {
    var d = guideData(key); if (!d) return;
    closeGuide();
    var box = document.createElement('div');
    box.className = 'g6'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Hướng dẫn: ' + d.t);
    box.innerHTML = '<div class="g6-card"><div class="g6-char">' + guideChar() + '</div>' +
      '<h2 class="g6-title">' + esc(d.t) + '</h2>' +
      '<ol class="g6-steps">' + d.s.map(function (s, i) { return '<li style="--i:' + i + '"><span class="g6-ico">' + s[0] + '</span><b>' + esc(s[1]) + '</b></li>'; }).join('') + '</ol>' +
      '<div class="g6-btns"><button type="button" class="g6-hear" aria-label="Nghe lại">🔊</button><button type="button" class="btn g6-go">Bé hiểu rồi! 👍</button></div></div>';
    document.body.appendChild(box);
    requestAnimationFrame(function () { box.classList.add('in'); });
    var text = d.t + '. ' + d.s.map(function (s) { return s[1]; }).join('. ') + '.';
    function hear() { say(text); }
    $('.g6-hear', box).addEventListener('click', hear);
    $('.g6-go', box).addEventListener('click', function () { play('pop'); closeGuide(); });
    box.addEventListener('click', function (e) { if (e.target === box) closeGuide(); });
    setTimeout(hear, auto ? 500 : 120);
    try { $('.g6-go', box).focus({ preventScroll: true }); } catch (e) { /* bỏ qua */ }
    seen('g:' + key, true);
  }
  function closeGuide() { var b = $('.g6'); if (b) { b.remove(); if (V.stop) V.stop(); } }
  EC.openGuide = function () { openGuide(guideKey(route())); };
  function helpBtn() {
    if ($('#g6-help')) return;
    document.body.insertAdjacentHTML('beforeend', '<button type="button" id="g6-help" class="g6-help" aria-label="Hướng dẫn"><span>?</span></button>');
    $('#g6-help').addEventListener('click', function () { play('pop'); var k = guideKey(route()); if (k) openGuide(k); else openGuide('home'); });
  }
  function autoGuide() {
    var k = guideKey(route());
    $('#g6-help') && $('#g6-help').classList.toggle('has', !!k);
    if (!k || seen('g:' + k)) return;
    setTimeout(function () {
      if (guideKey(route()) !== k || document.body.classList.contains('has-welcome') || !$('#modal').hidden || $('.g6')) return;
      openGuide(k, true);
    }, 900);
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeGuide(); });

  /* =====================================================================
     2. BÉ NGỒI YÊN LÂU → BÀN TAY CHỈ VÀ NHÂN VẬT NHẮC
     ===================================================================== */
  var idle = { t: null, n: 0, on: false, key: '' };
  var FIRST = 9000, AGAIN = 15000, MAXN = 4;
  var NEXT = /tiếp|kết quả|chơi lại|bắt đầu|xong|hoàn thành/i;
  function choices(root) {
    return $$('button, [role="button"], .sc-hit', root).filter(function (b) {
      return !b.disabled && !b.classList.contains('say') && !b.closest('.mascot-row, .g6, .lp-head') && b.getAttribute('aria-hidden') !== 'true' && visible(b);
    });
  }
  function idleTarget() {
    var r = route(), head = r.split('/')[0], view = $('#view');
    var hint = $('.hint, .pz-hint', view);
    if (hint && visible(hint)) return { el: hint, t: 'Chạm vào đây thử xem!' };
    if (head === 'choi' || head === 'bai-hoc' && r.indexOf('/') > 0) {
      var root = head === 'choi' ? $('#gstage', view) : ($('#lp-quiz', view) || view);
      if (!root) return null;
      var all = choices(root), next = all.filter(function (b) { return NEXT.test(b.textContent); }), pick = all.filter(function (b) { return !NEXT.test(b.textContent); });
      var pz = $$('.pz-card:not([disabled])', root);
      if (pz.length) return { el: pz[0], group: pz, t: 'Tranh nào làm trước? Bé chạm một tranh nhé!' };
      if (pick.length) return { el: pick[0], group: pick.length > 1 ? pick : null, t: pick.length > 1 ? 'Bé chạm vào một hình nhé!' : 'Chạm vào đây nhé!' };
      if (next.length) return { el: next[0], t: 'Bấm nút này để đi tiếp nhé!' };
      if (head === 'bai-hoc') { var nb = $('.prevnext .btn:last-child', view); if (nb) return { el: nb, t: 'Xong rồi! Bấm để sang bài tiếp nhé!' }; }
      var cv = $('canvas, svg', root); if (cv && visible(cv)) return { el: cv, t: 'Chạm vào hình để chơi nhé!' };
      return null;
    }
    if (head === 'to-mau') {
      var host = $('.studio', view); if (!host) return null;
      var filled = $$('.st-svg .f[fill]', host).length;
      if (!filled) return { el: $('.st-stage', host), t: 'Chọn một màu, rồi chạm vào tranh để tô nhé!' };
      var m = $('.st-magic', host); if (m && visible(m)) return { el: m, t: 'Chưa biết tô màu gì? Bấm Gợi ý nhé!' };
      return null;
    }
    if (/^mau-/.test(r)) { var pc = $('.ps-card', view); if (pc) return { el: pc, t: 'Chạm vào từng tranh để xem bút được làm thế nào nhé!' }; }
    if (r === 'trang-chu' || head === 'kham-pha' || head === 'vung' || head === 'tro-choi' || r === 'vuon-mau') {
      var big = $('.zpick, .crayon-pal, .bigtile, .gtile, .gcard, .zcard, .lcard', view) || choices(view)[0];
      if (big) return { el: big, t: 'Chạm vào một hình để bắt đầu nhé!' };
    }
    return null;
  }
  function hideIdle() {
    $$('.idle-hand, .idle-tip').forEach(function (x) { x.remove(); });
    $$('.idle-glow, .idle-wiggle').forEach(function (x) { x.classList.remove('idle-glow', 'idle-wiggle'); });
    idle.on = false;
  }
  function schedule(ms) { clearTimeout(idle.t); idle.t = setTimeout(showIdle, ms); }
  function showIdle() {
    if (document.hidden || $('.g6') || !$('#modal').hidden || document.body.classList.contains('has-welcome') || (window.speechSynthesis && window.speechSynthesis.speaking)) { schedule(4000); return; }
    if (idle.n >= MAXN) return;
    var tg = idleTarget(); if (!tg || !tg.el) return;
    idle.n++; idle.on = true;
    var r = tg.el.getBoundingClientRect();
    if (r.top < 70 || r.bottom > innerHeight - 90) { tg.el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'center' }); }
    setTimeout(function () {
      if (!idle.on) return;
      (tg.group || [tg.el]).forEach(function (x) { x.classList.add(tg.group ? 'idle-wiggle' : 'idle-glow'); });
      var b = tg.el.getBoundingClientRect(), hand = document.createElement('div');
      if (tg.group) {
        /* nhóm đáp án: chỉ vào giữa nhóm, không chỉ vào một đáp án nào */
        var rs = tg.group.map(function (x) { return x.getBoundingClientRect(); });
        var L = Math.min.apply(null, rs.map(function (q) { return q.left; })), R = Math.max.apply(null, rs.map(function (q) { return q.right; }));
        var T = Math.min.apply(null, rs.map(function (q) { return q.top; })), B = Math.max.apply(null, rs.map(function (q) { return q.bottom; }));
        b = { left: L, width: R - L, top: T, height: B - T };
      }
      hand.className = 'idle-hand'; hand.setAttribute('aria-hidden', 'true'); hand.textContent = '👆';
      hand.style.left = Math.round(b.left + b.width / 2 - 22) + 'px';
      hand.style.top = Math.round(Math.min(innerHeight - 70, b.top + Math.min(b.height * 0.6, b.height - 10))) + 'px';
      document.body.appendChild(hand);
      var tip = document.createElement('div');
      tip.className = 'idle-tip'; tip.setAttribute('role', 'status');
      tip.innerHTML = '<span class="idle-char">' + guideChar() + '</span><p>' + esc(tg.t) + '</p>';
      document.body.appendChild(tip);
      say(tg.t);
      setTimeout(function () { tip.classList.add('out'); }, 7000);
    }, 450);
    schedule(AGAIN);
  }
  function poke() {
    if (idle.on) hideIdle();
    if (idle.key && idle.n < MAXN) schedule(idle.n ? AGAIN : FIRST);
  }
  ['pointerdown', 'keydown', 'wheel'].forEach(function (ev) { document.addEventListener(ev, poke, { capture: true, passive: true }); });
  function idleReset() {
    hideIdle(); clearTimeout(idle.t);
    var r = route(), head = r.split('/')[0];
    var ok = ['choi', 'bai-hoc', 'to-mau', 'kham-pha', 'vung', 'tro-choi', 'vuon-mau', 'trang-chu'].indexOf(head) >= 0 || /^mau-/.test(r);
    idle.key = ok ? r : ''; idle.n = 0;
    if (ok) schedule(FIRST + 1500);
  }

  /* =====================================================================
     4. XƯỞNG TÔ MÀU
     ===================================================================== */
  var oldMount = EC.mountStudio;
  EC.mountStudio = function (host, opts) {
    oldMount(host, opts);
    try { enhanceStudio(host); } catch (e) { if (window.console) console.error(e); }
  };
  function fillHex(el) { var f = el.getAttribute('fill') || ''; var m = f.match(/#p([0-9A-Fa-f]{6})/); return m ? '#' + m[1].toUpperCase() : (/^#/.test(f) ? f.toUpperCase() : ''); }
  function enhanceStudio(host) {
    var stage = $('.st-stage', host); if (!stage) return;
    /* tranh nhỏ bằng hình */
    $$('.st-thumb', host).forEach(function (b) {
      var id = b.getAttribute('data-p'), name = b.textContent;
      b.innerHTML = (id === 'trang' ? '<svg viewBox="0 0 800 600" aria-hidden="true"><rect x="4" y="4" width="792" height="592" fill="#fff" stroke="#2B2722" stroke-width="10"/><path d="M300 360 l200 -200 l40 40 l-200 200 l-60 20 z" fill="#FFD60A" stroke="#2B2722" stroke-width="10"/></svg>' : EC.sampleSVG(id)) + '<span>' + esc(name) + '</span>';
      b.setAttribute('aria-label', name);
    });
    /* tranh mẫu */
    var ref = document.createElement('div');
    ref.className = 'st-ref';
    ref.innerHTML = '<button type="button" class="st-ref-pic" aria-label="Xem tranh mẫu to"></button>' +
      '<div class="st-ref-side"><b class="st-ref-t">🖼️ Tô giống tranh mẫu nhé!</b>' +
      '<div class="st-ref-row"><button type="button" class="btn btn-sm st-magic">✨ Gợi ý</button><span class="st-match" aria-live="polite"></span></div></div>';
    stage.parentNode.insertBefore(ref, stage);
    var svg = $('.st-svg', host);
    function pid() { var b = $('.st-thumb[aria-pressed="true"]', host); return b ? b.getAttribute('data-p') : ''; }
    function sample() { return EC.pageSample(pid()); }
    var lastCount = -1, cheered = {};
    function count() {
      var smp = sample(); if (!smp) return;
      var regs = $$('.f', svg), ok = 0;
      regs.forEach(function (el, i) { if (fillHex(el) === (smp[i] || '').toUpperCase()) ok++; });
      $('.st-match', ref).innerHTML = '⭐ <b>' + ok + '</b>/' + regs.length;
      if (lastCount >= 0 && ok > lastCount) EC.flash($('.st-match', ref), 'bump');
      lastCount = ok;
      if (ok === regs.length && !cheered[pid()]) { cheered[pid()] = 1; EC.confetti && EC.confetti(); play('sparkle'); say('Tuyệt vời! Bé tô giống hệt tranh mẫu!'); EC.reward({ once: 'giong-mau-' + pid(), leaves: 2, why: 'Tô giống tranh mẫu' }); }
    }
    function paintRef() {
      var id = pid(), has = !!EC.pageSample(id);
      ref.hidden = !has;
      if (has) $('.st-ref-pic', ref).innerHTML = EC.sampleSVG(id);
      lastCount = -1; count();
    }
    $('.st-ref-pic', ref).addEventListener('click', function () {
      play('pop');
      EC.modal('<div class="st-ref-big">' + EC.sampleSVG(pid()) + '<button type="button" class="btn" data-close>Tô thôi! 🎨</button></div>');
    });
    /* nút Gợi ý: chọn sẵn màu, vùng cần tô nhấp nháy */
    var pulseEl = null;
    function clearPulse() { if (pulseEl) { pulseEl.classList.remove('st-pulse'); pulseEl.style.removeProperty('--pulse'); pulseEl = null; } }
    $('.st-magic', ref).addEventListener('click', function () {
      var smp = sample(); if (!smp) return;
      var regs = $$('.f', svg), todo = [];
      regs.forEach(function (el, i) { if (fillHex(el) !== (smp[i] || '').toUpperCase()) todo.push(i); });
      if (!todo.length) { say('Bé tô xong hết rồi!'); return; }
      /* ưu tiên vùng nhỏ, dễ thấy (bỏ nền trời) */
      var pick = todo.length > 1 ? todo.filter(function (i) { return i !== 0; }) : todo;
      var i = pick[Math.floor(Math.random() * Math.min(pick.length, 6))];
      var hex = smp[i], pi = EC.STUDIO_PAL.indexOf(hex);
      var fillTool = $('.tool[data-mode="fill"]', host); if (fillTool && fillTool.getAttribute('aria-pressed') !== 'true') fillTool.click();
      var sw = $('.swatch[data-i="' + pi + '"]', host); if (sw) { sw.click(); sw.scrollIntoView({ block: 'nearest' }); EC.flash(sw, 'bump'); }
      clearPulse();
      pulseEl = regs[i]; pulseEl.style.setProperty('--pulse', hex); pulseEl.classList.add('st-pulse');
      say('Màu này nè! Chạm vào chỗ đang nhấp nháy nhé!');
      setTimeout(clearPulse, 6000);
    });
    svg.addEventListener('click', function () { clearPulse(); setTimeout(count, 30); });
    $$('.st-thumb', host).forEach(function (b) { b.addEventListener('click', function () { clearPulse(); setTimeout(paintRef, 30); }); });
    $$('[data-act="undo"], [data-act="clear"]', host).forEach(function (b) { b.addEventListener('click', function () { setTimeout(count, 60); }); });
    /* bớt chữ: phần kể chuyện cho người lớn gấp gọn lại */
    var story = $('.st-story', host);
    if (story) { var d = document.createElement('details'); d.className = 'st-story-wrap'; d.innerHTML = '<summary>👪 Người lớn: hỏi bé về tranh</summary>'; story.parentNode.insertBefore(d, story); d.appendChild(story); }
    var cn = $('.st-cname', host); if (cn) cn.classList.add('sr');
    var cus = $('.st-custom span', host); if (cus) cus.textContent = '🌈 Màu khác';
    paintRef();
  }

  /* =====================================================================
     TRANG MÀU, BÀI HỌC: gắn dải tranh
     ===================================================================== */
  function afterRender() {
    var r = route(), view = $('#view'); if (!view) return;
    if (/^mau-/.test(r)) {
      var c = EC.colorById(r.slice(4)), mount = $('#cs-mount', view) || $('#film', view);
      if (c && mount && !$('.pstrip', view)) {
        var box = document.createElement('div'); box.id = 'ps-mount'; mount.replaceWith(box);
        EC.stepStrip(box, c);
        var h = box.closest('section') && $('h2', box.closest('section'));
        if (h) h.innerHTML = '<span class="title-scribble">Bút ' + esc(c.color.toLowerCase()) + ' ra đời thế nào?</span>';
      }
    }
    if (r === 'bai-hoc/sm5' && !$('.pstrip', view)) {
      var vis = $('.lp-vis', view) || $('.lp-text', view);
      if (vis) { var b2 = document.createElement('div'); b2.className = 'lp-strip'; vis.parentNode.insertBefore(b2, vis.nextSibling); EC.stepStrip(b2, EC.colorById('nghe'), { picker: true }); if ($('.lp-vis', view)) $('.lp-vis', view).hidden = true; }
    }
  }
  var view = document.getElementById('view'), rt = null, lastRoute = null;
  if (view && window.MutationObserver) {
    new MutationObserver(function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        afterRender();
        var r = route();
        if (r !== lastRoute) { lastRoute = r; closeGuide(); idleReset(); autoGuide(); }
      }, 30);
    }).observe(view, { childList: true });
  }

  /* =====================================================================
     6. MENU GỌN 5 MỤC CHÍNH (ĐỔI TRÒ CHƠI -> THẾ GIỚI TIẾNG ANH)
     ===================================================================== */
  var NAV = [
    ['#trang-chu', 'home', '🏠', 'Trang chủ'],
    ['#kham-pha', 'khampha', '🗺️', 'Khám phá'],
    ['#tieng-anh', 'english', '🌍', 'Thế giới tiếng Anh'],
    ['#so-be-ngoan', 'sobe', '🌸', 'Sổ Bé Ngoan'],
    ['#phu-huynh', 'phuhuynh', '👪', 'Góc phụ huynh']
  ];
  function simplifyChrome() {
    var nav = $('.mainnav');
    if (nav) nav.innerHTML = NAV.map(function (n) { return '<a href="' + n[0] + '" data-nav="' + n[1] + '"><span class="n6-ico" aria-hidden="true">' + n[2] + '</span>' + n[3] + '</a>'; }).join('');
    var dr = $('.drawer-panel');
    if (dr) {
      var acc = $('#drawer-account', dr);
      var main = [
        ['#trang-chu', '🏠', 'Trang chủ'],
        ['#kham-pha', '🗺️', 'Khám phá'],
        ['#tieng-anh', '🌍', 'Thế giới tiếng Anh'],
        ['#so-be-ngoan', '🌸', 'Sổ Bé Ngoan'],
        ['#truong-hoc', '🏫', 'Trường học'],
        ['#phu-huynh', '👪', 'Góc phụ huynh']
      ];
      var more = [
        ['#vung/sac-mau', '🌈 Vương quốc sắc màu'],
        ['#vung/phep-thuat', '🧪 Phòng thí nghiệm phép thuật'],
        ['#vung/tai-che', '♻️ Thành phố tái chế'],
        ['#vung/hanh-tinh', '🌍 Hành tinh xanh'],
        ['#trien-lam', '🖼️ Triển lãm của bé'],
        ['#phim', '🎬 Phim hoạt hình'],
        ['#vuon-mau', '🖍️ 7 bạn bút màu'],
        ['#bo-suu-tap', '🎁 Bộ sưu tập'],
        ['#huong-dan', '📘 Hướng dẫn sử dụng'],
        ['#ho-so', '🔊 Âm thanh và giọng đọc', 1],
        ['#ve-ecocrayon', '🌿 Về ECOCRAYON'],
        ['#ma-qr', '📱 In mã QR'],
        ['#quan-tri', '⚙️ Quản trị']
      ];
      dr.innerHTML = '<div class="d6-grid">' + main.map(function (k) { return '<a class="d6-tile" href="' + k[0] + '"><span>' + k[1] + '</span>' + k[2] + '</a>'; }).join('') + '</div>' +
        '<details class="d6-adult"><summary>✨ Lối tắt &amp; Tiện ích khác</summary>' + more.map(function (a) { return '<a href="' + a[0] + '"' + (a[2] ? ' data-sound' : '') + '>' + esc(a[1]) + '</a>'; }).join('') + '</details>';
      if (acc) dr.appendChild(acc);
    }
    var foot = $('.foot-in');
    if (foot) foot.innerHTML = '<p class="f6">🖍️ <b>ECOCRAYON</b> · Tô màu thiên nhiên · <a href="#phu-huynh">Góc phụ huynh</a> · <a href="#huong-dan">Hướng dẫn</a> · <a href="#bao-mat">Bảo mật</a></p><p class="f6 small">Bút sáp để vẽ, không ăn được. Dữ liệu của bé chỉ lưu trên máy này.</p>';
  }
  function markNav() {
    var r = route(), head = r.split('/')[0];
    var grp =
      r === 'trang-chu' ? 'home' :
      (['kham-pha', 'vung', 'truong-hoc', 'vuon-mau', 'bai-hoc', 'phim', 'choi', 'to-mau', 'ghep-cap', 'pha-mau', 'phan-loai', 'vuon-xanh', 'trien-lam', 'thu-thach', 'tai-che'].indexOf(head) >= 0 || /^mau-/.test(r)) ? 'khampha' :
      ['tieng-anh', 'tro-choi', 'english-world'].indexOf(head) >= 0 ? 'english' :
      ['so-be-ngoan', 'ho-chieu', 'phieu-be-ngoan', 'so-cua-be', 'bo-suu-tap', 'ho-so'].indexOf(head) >= 0 ? 'sobe' :
      ['phu-huynh', 'huong-dan', 've-ecocrayon', 'ma-qr', 'bao-mat', 'dieu-khoan', 'quan-tri', 'thu-am'].indexOf(head) >= 0 ? 'phuhuynh' : '';
    $$('.mainnav a, .tabbar a').forEach(function (a) {
      a.classList.toggle('on', a.getAttribute('data-nav') === grp);
    });
  }
  window.addEventListener('hashchange', function () { setTimeout(markNav, 0); });

  /* ================= KHỞI ĐỘNG ================= */
  var oldStart = EC.start;
  EC.start = function () {
    oldStart();
    simplifyChrome(); helpBtn(); markNav();
    lastRoute = route(); afterRender(); idleReset();
    /* đợi màn chào đóng rồi mới hiện hướng dẫn phần đầu tiên */
    var wait = setInterval(function () { if (!document.body.classList.contains('has-welcome')) { clearInterval(wait); autoGuide(); } }, 500);
  };
})();
