/* ECOCRAYON – ENGLISH WORLD – THẾ GIỚI TIẾNG ANH cho trẻ 6–10 tuổi.
   6 hoạt động tương tác giàu hình ảnh, có âm thanh phát âm tiếng Anh chuẩn (V.sayEn) & phản hồi tức thì:
   1. Vegetable Vocabulary – Vườn rau từ vựng
   2. Match the Words – Ghép hình đoán chữ
   3. Listen and Choose – Nghe và chọn
   4. Spell It! – Xếp chữ thần tốc
   5. Memory Match – Tìm cặp bí mật
   6. English Explorer – Nhà thám hiểm tiếng Anh (6 chủ đề: Rau củ, Trái cây, Màu sắc, Động vật, Thiên nhiên, Số đếm)
   Lưu ý: Không tạo huy hiệu riêng; chỉ cộng điểm/sao/XP vào tiến trình hiện có. */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, V = EC.voice, P = EC.progress;

  /* ---------- Kho từ vựng chuẩn (ưu tiên hình vẽ chính xác có sẵn trong EC.art) ---------- */
  var VEG_WORDS = [
    { id: 'carrot', en: 'Carrot', vi: 'Cà rốt', colorEn: 'Orange', colorHex: '#F27D24', art: 'ing-ca-rot' },
    { id: 'tomato', en: 'Tomato', vi: 'Cà chua', colorEn: 'Red', colorHex: '#E53935', art: 'tomato' },
    { id: 'corn', en: 'Corn', vi: 'Bắp ngô', colorEn: 'Yellow', colorHex: '#E8A81A', art: 'corn' },
    { id: 'broccoli', en: 'Broccoli', vi: 'Bông cải xanh', colorEn: 'Green', colorHex: '#3FA34D', art: 'broccoli' },
    { id: 'cucumber', en: 'Cucumber', vi: 'Dưa leo', colorEn: 'Green', colorHex: '#4BB358', art: 'cucumber' },
    { id: 'eggplant', en: 'Eggplant', vi: 'Cà tím', colorEn: 'Purple', colorHex: '#7A42A8', art: 'eggplant' },
    { id: 'pumpkin', en: 'Pumpkin', vi: 'Bí đỏ', colorEn: 'Orange', colorHex: '#EC761C', art: 'pumpkin' },
    { id: 'beetroot', en: 'Beetroot', vi: 'Củ dền', colorEn: 'Pink', colorHex: '#C23874', art: 'ing-den' },
    { id: 'cabbage', en: 'Cabbage', vi: 'Bắp cải tím', colorEn: 'Purple', colorHex: '#8446B2', art: 'ing-bap-cai' },
    { id: 'chili', en: 'Chili', vi: 'Ớt đỏ', colorEn: 'Red', colorHex: '#D7263D', art: 'chili' },
    { id: 'potato', en: 'Sweet Potato', vi: 'Khoai lang', colorEn: 'Purple', colorHex: '#8E44AD', art: 'sweetpotato' },
    { id: 'turmeric', en: 'Turmeric', vi: 'Củ nghệ', colorEn: 'Yellow', colorHex: '#E3A21A', art: 'ing-nghe' }
  ];

  var FRUIT_WORDS = [
    { id: 'banana', en: 'Banana', vi: 'Quả chuối', colorHex: '#F5C418', art: 'banana' },
    { id: 'strawberry', en: 'Strawberry', vi: 'Dâu tây', colorHex: '#EA3D5A', art: 'strawberry' },
    { id: 'watermelon', en: 'Watermelon', vi: 'Dưa hấu', colorHex: '#E84358', art: 'watermelon' },
    { id: 'orange', en: 'Orange', vi: 'Quả cam', colorHex: '#F58A1F', art: 'orange' },
    { id: 'grapes', en: 'Grapes', vi: 'Chùm nho', colorHex: '#7B46AD', art: 'grapes' },
    { id: 'mango', en: 'Mango', vi: 'Quả xoài', colorHex: '#F5B526', art: 'mango' },
    { id: 'lime', en: 'Lime', vi: 'Quả chanh', colorHex: '#59B542', art: 'lime' }
  ];

  var COLOR_WORDS = [
    { id: 'col-red', en: 'Red', vi: 'Màu đỏ', colorHex: '#E53935', swatch: '#E53935' },
    { id: 'col-orange', en: 'Orange', vi: 'Màu cam', colorHex: '#FF8A1F', swatch: '#FF8A1F' },
    { id: 'col-yellow', en: 'Yellow', vi: 'Màu vàng', colorHex: '#F5C418', swatch: '#FFD23F' },
    { id: 'col-green', en: 'Green', vi: 'Màu xanh lá', colorHex: '#2FC15A', swatch: '#2FC15A' },
    { id: 'col-blue', en: 'Blue', vi: 'Màu xanh dương', colorHex: '#2E8BFF', swatch: '#2E8BFF' },
    { id: 'col-purple', en: 'Purple', vi: 'Màu tím', colorHex: '#8F5CF6', swatch: '#8F5CF6' },
    { id: 'col-pink', en: 'Pink', vi: 'Màu hồng', colorHex: '#FF5E9C', swatch: '#FF5E9C' },
    { id: 'col-brown', en: 'Brown', vi: 'Màu nâu', colorHex: '#8B5A2B', swatch: '#8B5A2B' }
  ];

  var ANIMAL_WORDS = [
    { id: 'ani-rabbit', en: 'Rabbit', vi: 'Bạn thỏ', colorHex: '#FF8A1F', art: 'rabbit' },
    { id: 'ani-fish', en: 'Fish', vi: 'Bạn cá', colorHex: '#2E8BFF', art: 'fish' },
    { id: 'ani-bird', en: 'Bird', vi: 'Bạn chim', colorHex: '#45B5F5', art: 'bird' },
    { id: 'ani-turtle', en: 'Turtle', vi: 'Bạn rùa', colorHex: '#2FC15A', art: 'turtle' },
    { id: 'ani-frog', en: 'Frog', vi: 'Bạn ếch', colorHex: '#45BD59', art: 'frog' },
    { id: 'ani-crab', en: 'Crab', vi: 'Bạn cua', colorHex: '#E53935', art: 'crab' },
    { id: 'ani-bee', en: 'Bee', vi: 'Bạn ong', colorHex: '#F5C418', art: 'bee' },
    { id: 'ani-butterfly', en: 'Butterfly', vi: 'Bạn bướm', colorHex: '#FF5E9C', art: 'butterfly' }
  ];

  var NATURE_WORDS = [
    { id: 'nat-sun', en: 'Sun', vi: 'Mặt trời', colorHex: '#F5B800', art: 'sun' },
    { id: 'nat-tree', en: 'Tree', vi: 'Cây xanh', colorHex: '#2FC15A', art: 'tree' },
    { id: 'nat-flower', en: 'Flower', vi: 'Bông hoa', colorHex: '#FF5E9C', art: 'flower' },
    { id: 'nat-leaf', en: 'Leaf', vi: 'Chiếc lá', colorHex: '#3FA34D', art: 'leaf' },
    { id: 'nat-water', en: 'Water', vi: 'Giọt nước', colorHex: '#2E8BFF', art: 'drop' },
    { id: 'nat-earth', en: 'Earth', vi: 'Trái Đất', colorHex: '#2E78D6', art: 'earth' },
    { id: 'nat-seed', en: 'Seed', vi: 'Hạt giống', colorHex: '#C98A4B', art: 'seed' },
    { id: 'nat-mushroom', en: 'Mushroom', vi: 'Cây nấm', colorHex: '#E53935', art: 'mushroom' }
  ];

  var NUMBER_WORDS = [
    { id: 'num-1', en: 'One', vi: 'Số 1', colorHex: '#FF5E9C', num: '1' },
    { id: 'num-2', en: 'Two', vi: 'Số 2', colorHex: '#FF8A1F', num: '2' },
    { id: 'num-3', en: 'Three', vi: 'Số 3', colorHex: '#E8A81A', num: '3' },
    { id: 'num-4', en: 'Four', vi: 'Số 4', colorHex: '#2FC15A', num: '4' },
    { id: 'num-5', en: 'Five', vi: 'Số 5', colorHex: '#2E8BFF', num: '5' },
    { id: 'num-6', en: 'Six', vi: 'Số 6', colorHex: '#8F5CF6', num: '6' },
    { id: 'num-7', en: 'Seven', vi: 'Số 7', colorHex: '#E53935', num: '7' },
    { id: 'num-8', en: 'Eight', vi: 'Số 8', colorHex: '#17BFAE', num: '8' },
    { id: 'num-9', en: 'Nine', vi: 'Số 9', colorHex: '#F27D24', num: '9' },
    { id: 'num-10', en: 'Ten', vi: 'Số 10', colorHex: '#2F62B0', num: '10' }
  ];

  var ALL_PIC_WORDS = VEG_WORDS.concat(FRUIT_WORDS);
  var SPELL_POOL = [
    { id: 'corn', en: 'CORN', vi: 'Bắp ngô', art: 'corn', colorHex: '#E8A81A' },
    { id: 'lime', en: 'LIME', vi: 'Quả chanh', art: 'lime', colorHex: '#59B542' },
    { id: 'mango', en: 'MANGO', vi: 'Quả xoài', art: 'mango', colorHex: '#F5B526' },
    { id: 'carrot', en: 'CARROT', vi: 'Cà rốt', art: 'ing-ca-rot', colorHex: '#F27D24' },
    { id: 'tomato', en: 'TOMATO', vi: 'Cà chua', art: 'tomato', colorHex: '#E53935' },
    { id: 'grapes', en: 'GRAPES', vi: 'Chùm nho', art: 'grapes', colorHex: '#7B46AD' },
    { id: 'orange', en: 'ORANGE', vi: 'Quả cam', art: 'orange', colorHex: '#F58A1F' },
    { id: 'banana', en: 'BANANA', vi: 'Quả chuối', art: 'banana', colorHex: '#F5C418' },
    { id: 'rabbit', en: 'RABBIT', vi: 'Bạn thỏ', art: 'rabbit', colorHex: '#FF8A1F' },
    { id: 'turtle', en: 'TURTLE', vi: 'Bạn rùa', art: 'turtle', colorHex: '#2FC15A' },
    { id: 'flower', en: 'FLOWER', vi: 'Bông hoa', art: 'flower', colorHex: '#FF5E9C' }
  ];

  var TOPICS = [
    { id: 'vegetables', ico: '🥕', en: 'Vegetables', vi: 'Rau củ', list: VEG_WORDS },
    { id: 'fruits', ico: '🍓', en: 'Fruits', vi: 'Trái cây', list: FRUIT_WORDS },
    { id: 'colors', ico: '🌈', en: 'Colors', vi: 'Màu sắc', list: COLOR_WORDS },
    { id: 'animals', ico: '🐢', en: 'Animals', vi: 'Động vật', list: ANIMAL_WORDS },
    { id: 'nature', ico: '🌿', en: 'Nature', vi: 'Thiên nhiên', list: NATURE_WORDS },
    { id: 'numbers', ico: '🔢', en: 'Numbers', vi: 'Số đếm', list: NUMBER_WORDS }
  ];

  var ACTIVITIES = [
    { id: 'vocabulary', ico: '🥕', en: 'Vegetable Vocabulary', vi: 'Vườn rau từ vựng', desc: 'Học tên rau củ tiếng Anh có hình & phát âm', cls: 'ew-c1' },
    { id: 'match', ico: '🧩', en: 'Match the Words', vi: 'Ghép hình đoán chữ', desc: 'Ghép từ tiếng Anh với đúng hình ảnh', cls: 'ew-c2' },
    { id: 'listen', ico: '🔊', en: 'Listen and Choose', vi: 'Nghe và chọn', desc: 'Nghe phát âm tiếng Anh rồi chạm hình đúng', cls: 'ew-c3' },
    { id: 'spell', ico: '🔤', en: 'Spell It!', vi: 'Xếp chữ thần tốc', desc: 'Xếp chữ cái thành từ tiếng Anh hoàn chỉnh', cls: 'ew-c4' },
    { id: 'memory', ico: '🃏', en: 'Memory Match', vi: 'Tìm cặp bí mật', desc: 'Lật thẻ tìm cặp hình ảnh & từ tiếng Anh', cls: 'ew-c5' },
    { id: 'explorer', ico: '🧭', en: 'English Explorer', vi: 'Nhà thám hiểm tiếng Anh', desc: 'Khám phá 6 chủ đề: Rau củ, Trái cây, Màu, Động vật, Thiên nhiên, Số', cls: 'ew-c6' }
  ];

  EC.EN_WORDS = ALL_PIC_WORDS;

  function speakEn(txt, btn) {
    if (V && V.sayEn) V.sayEn(txt, btn);
    else if (V && V.say) V.say(txt, btn);
  }

  function itemVisual(item) {
    if (item.swatch) {
      return '<span class="ew-swatch" style="background:' + item.swatch + '" aria-hidden="true"></span>';
    }
    if (item.num) {
      return '<span class="ew-num-badge" style="background:' + item.colorHex + '" aria-hidden="true">' + esc(item.num) + '</span>';
    }
    return EC.pic(item.art, '', item.en);
  }

  /* Lưu điểm/sao/XP vào hệ thống hiện có — KHÔNG tạo huy hiệu riêng */
  function saveEnglishScore(actId, score, max) {
    var pct = Math.round(score / Math.max(1, max) * 100);
    var stars = EC.calcStars(pct);
    var prog = P.data;
    var key = 'en-' + actId;
    var rec = prog.games[key] || { best: 0, stars: 0, plays: 0, done: false };
    var prevBest = rec.best || 0;
    var xp = Math.max(0, score - prevBest) + (rec.plays < 5 ? 4 : 0);
    rec.plays++;
    rec.best = Math.max(prevBest, score);
    rec.max = max;
    rec.stars = Math.max(rec.stars || 0, stars);
    rec.done = true;
    rec.lastAt = Date.now();
    prog.games[key] = rec;
    /* Đồng bộ tổng hợp nhẹ vào key cũ tieng-anh-rau-cu nếu cao hơn */
    var legacy = prog.games['tieng-anh-rau-cu'] || { best: 0, stars: 0, plays: 0, done: false };
    legacy.stars = Math.max(legacy.stars || 0, stars);
    legacy.best = Math.max(legacy.best || 0, score);
    legacy.done = true;
    prog.games['tieng-anh-rau-cu'] = legacy;
    if (xp > 0) prog.xp += xp;
    P.save();
    EC.pulsePill();
    return { stars: stars, xp: xp };
  }

  /* =====================================================================
     TRANG CHÍNH: ENGLISH WORLD – THẾ GIỚI TIẾNG ANH
     ===================================================================== */
  function renderHub(view, actId) {
    var cur = actId || '';
    if (cur === 'flashcard') cur = 'vocabulary';
    if (cur && !ACTIVITIES.some(function (a) { return a.id === cur; })) cur = '';

    var prog = P.data;
    if (!cur) {
      view.innerHTML =
        '<section class="section-tight en-page"><div class="wrap stack" style="gap:20px">' +
          '<div class="ew-hero sheet">' +
            '<div class="ew-hero-copy">' +
              '<span class="ew-tag">🌍 ENGLISH WORLD · 6–10 TUỔI</span>' +
              '<h1 class="h1">ENGLISH WORLD<small>THẾ GIỚI TIẾNG ANH</small></h1>' +
              '<p class="ew-lead">Học từ vựng tiếng Anh vui nhộn qua hình ảnh, âm thanh phát âm và 6 trò chơi tương tác!</p>' +
            '</div>' +
            '<div class="ew-hero-mascot">' + A.character('besap', 'wow') + '</div>' +
          '</div>' +
          '<div class="ew-grid">' + ACTIVITIES.map(function (a, i) {
            var r = prog.games['en-' + a.id];
            return '<a class="ew-card ' + a.cls + '" href="#tieng-anh/' + a.id + '">' +
              '<div class="ew-card-top"><span class="ew-num">' + (i + 1) + '</span><span class="ew-ico">' + a.ico + '</span>' + (r ? EC.starsHTML(r.stars) : '<span class="chip">Chơi ngay</span>') + '</div>' +
              '<h2>' + esc(a.en) + '</h2>' +
              '<h3>' + esc(a.vi) + '</h3>' +
              '<p>' + esc(a.desc) + '</p>' +
            '</a>';
          }).join('') + '</div>' +
        '</div></section>';
      return;
    }

    var active = ACTIVITIES.filter(function (a) { return a.id === cur; })[0];
    view.innerHTML =
      '<section class="section-tight en-page"><div class="wrap stack" style="gap:16px">' +
        '<div class="row" style="justify-content:space-between;align-items:center">' +
          '<a class="back" href="#tieng-anh">‹ Thế giới tiếng Anh</a>' +
          '<a class="btn btn-sm btn-ghost" href="#kham-pha">🗺️ Khám phá 4 vùng</a>' +
        '</div>' +
        '<div class="ew-act-banner ' + active.cls + '">' +
          '<span class="ew-act-ico">' + active.ico + '</span>' +
          '<div><h1 class="h2">' + esc(active.en) + '</h1><p>' + esc(active.vi) + ' · ' + esc(active.desc) + '</p></div>' +
        '</div>' +
        '<div class="en-modes" role="navigation" aria-label="6 hoạt động tiếng Anh">' + ACTIVITIES.map(function (a) {
          return '<a class="en-tab' + (a.id === cur ? ' on' : '') + '" href="#tieng-anh/' + a.id + '" aria-current="' + (a.id === cur ? 'page' : 'false') + '">' + a.ico + ' ' + esc(a.vi) + '</a>';
        }).join('') + '</div>' +
        '<div id="en-stage"></div>' +
      '</div></section>';

    var stage = $('#en-stage', view);
    if (cur === 'vocabulary') mountVocabulary(stage);
    else if (cur === 'match') mountMatch(stage);
    else if (cur === 'listen') mountListen(stage);
    else if (cur === 'spell') mountSpell(stage);
    else if (cur === 'memory') mountMemory(stage);
    else if (cur === 'explorer') mountExplorer(stage);
  }

  /* =====================================================================
     1. VEGETABLE VOCABULARY – VƯỜN RAU TỪ VỰNG
     ===================================================================== */
  function mountVocabulary(stage) {
    var heard = {};
    function draw() {
      var n = Object.keys(heard).length;
      stage.innerHTML =
        '<div class="en-fc-top">' +
          '<span class="chip">👆 Chạm từng thẻ rau củ để nghe phát âm tiếng Anh!</span>' +
          '<span class="score">🔊 Đã nghe ' + n + '/' + VEG_WORDS.length + ' từ</span>' +
        '</div>' +
        '<div class="en-fc-grid">' + VEG_WORDS.map(function (w) {
          return '<button type="button" class="en-fc' + (heard[w.id] ? ' heard' : '') + '" data-id="' + w.id + '" style="--ec:' + w.colorHex + '">' +
            '<span class="en-fc-dot" style="background:' + w.colorHex + '">' + esc(w.colorEn) + '</span>' +
            '<span class="en-fc-spk" aria-hidden="true">🔊</span>' +
            '<span class="en-fc-pic">' + itemVisual(w) + '</span>' +
            '<b class="en-fc-en">' + esc(w.en) + '</b>' +
            '<span class="en-fc-vi">' + esc(w.vi) + '</span>' +
          '</button>';
        }).join('') + '</div>';

      $$('.en-fc', stage).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var id = btn.getAttribute('data-id');
          var w = VEG_WORDS.filter(function (x) { return x.id === id; })[0];
          if (!w) return;
          heard[id] = true;
          btn.classList.add('heard');
          S.play('pop');
          EC.flash(btn, 'en-pop');
          speakEn(w.en, btn);
          var cnt = Object.keys(heard).length;
          var sc = $('.en-fc-top .score', stage);
          if (sc) sc.textContent = '🔊 Đã nghe ' + cnt + '/' + VEG_WORDS.length + ' từ';
          if (cnt === VEG_WORDS.length) {
            saveEnglishScore('vocabulary', 100, 100);
            EC.toast('🎉 Bé đã nghe hết 12 từ vựng rau củ!');
          }
        });
      });
    }
    draw();
  }

  /* =====================================================================
     2. MATCH THE WORDS – GHÉP HÌNH ĐOÁN CHỮ
     ===================================================================== */
  function mountMatch(stage) {
    var ROUNDS = 3, PER = 4;
    var rIdx = 0, score = 0;

    function showRound() {
      var set = EC.shuffle(ALL_PIC_WORDS).slice(0, PER);
      var pics = EC.shuffle(set), words = EC.shuffle(set);
      var selPic = null, selWord = null, matched = 0, miss = false;

      stage.innerHTML =
        '<div class="sheet en-card">' +
          '<div class="en-bar">' +
            '<div class="gbar"><span style="width:' + Math.round(rIdx / ROUNDS * 100) + '%"></span></div>' +
            '<span class="score">Vòng ' + (rIdx + 1) + '/' + ROUNDS + ' · ⭐ ' + score + '</span>' +
          '</div>' +
          '<p class="ew-hint">👆 Chạm 1 hình ảnh rồi chạm đúng từ tiếng Anh tương ứng!</p>' +
          '<div class="ew-match-cols">' +
            '<div class="ew-col">' + pics.map(function (w) {
              return '<button type="button" class="ew-mbtn pic" data-pic="' + w.id + '"><span class="ew-mpic">' + itemVisual(w) + '</span><span>' + esc(w.vi) + '</span></button>';
            }).join('') + '</div>' +
            '<div class="ew-col">' + words.map(function (w) {
              return '<button type="button" class="ew-mbtn word" data-word="' + w.id + '"><b>' + esc(w.en) + '</b><span class="en-opt-mini" data-say="' + esc(w.en) + '" title="Nghe phát âm">🔊</span></button>';
            }).join('') + '</div>' +
          '</div>' +
          '<div class="en-feedback" id="ew-mfb" aria-live="polite"></div>' +
        '</div>';

      $$('[data-say]', stage).forEach(function (sp) {
        sp.addEventListener('click', function (e) { e.stopPropagation(); speakEn(sp.getAttribute('data-say')); });
      });

      function check() {
        if (!selPic || !selWord) return;
        var pid = selPic.getAttribute('data-pic'), wid = selWord.getAttribute('data-word');
        var fb = $('#ew-mfb', stage);
        if (pid === wid) {
          var item = set.filter(function (x) { return x.id === pid; })[0];
          selPic.classList.remove('sel'); selWord.classList.remove('sel');
          selPic.classList.add('right'); selWord.classList.add('right');
          selPic.disabled = true; selWord.disabled = true;
          selPic = null; selWord = null; matched++;
          score += miss ? 5 : 10; miss = false;
          S.play('good');
          speakEn(item.en);
          fb.innerHTML = '<span class="en-ok">🎉 Đúng rồi! <b>' + esc(item.en) + '</b> = ' + esc(item.vi) + '</span>';
          if (matched === PER) {
            setTimeout(function () {
              if (!stage.isConnected) return;
              rIdx++;
              if (rIdx < ROUNDS) showRound();
              else finish('match', score, ROUNDS * PER * 10, set, function () { mountMatch(stage); });
            }, 950);
          }
        } else {
          miss = true; S.play('bad');
          EC.flash(selPic, 'shake'); EC.flash(selWord, 'shake');
          fb.innerHTML = '<span class="en-try">🤔 Chưa khớp rồi! Thử lại nhé!</span>';
          selPic.classList.remove('sel'); selWord.classList.remove('sel');
          selPic = null; selWord = null;
        }
      }

      $$('[data-pic]', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          S.play('pop');
          $$('[data-pic]', stage).forEach(function (x) { x.classList.toggle('sel', x === b); });
          selPic = b; check();
        });
      });
      $$('[data-word]', stage).forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          S.play('pop');
          var w = set.filter(function (x) { return x.id === b.getAttribute('data-word'); })[0];
          if (w) speakEn(w.en);
          $$('[data-word]', stage).forEach(function (x) { x.classList.toggle('sel', x === b); });
          selWord = b; check();
        });
      });
    }
    showRound();
  }

  /* =====================================================================
     3. LISTEN AND CHOOSE – NGHE VÀ CHỌN
     ===================================================================== */
  function mountListen(stage) {
    var TOTAL = 6;
    var deck = EC.shuffle(ALL_PIC_WORDS).slice(0, TOTAL);
    var idx = 0, score = 0, locked = false, firstTry = true, showWord = true;

    function showQ() {
      locked = false; firstTry = true;
      var q = deck[idx];
      var choices = EC.shuffle([q].concat(EC.shuffle(ALL_PIC_WORDS.filter(function (x) { return x.id !== q.id; })).slice(0, 3)));
      stage.innerHTML =
        '<div class="sheet en-card">' +
          '<div class="en-bar">' +
            '<div class="gbar"><span style="width:' + Math.round(idx / TOTAL * 100) + '%"></span></div>' +
            '<span class="score">' + (idx + 1) + '/' + TOTAL + ' · ⭐ ' + score + '</span>' +
          '</div>' +
          '<div class="en-prompt listen">' +
            '<button type="button" class="en-big-spk" id="en-spk" aria-label="Nghe phát âm tiếng Anh">' +
              '<span class="spk-ico">🔊</span><span class="spk-word">' + (showWord ? esc(q.en) : 'Nghe từ...') + '</span>' +
            '</button>' +
            '<button type="button" class="btn btn-sm btn-ghost" id="en-toggle-w">' + (showWord ? '🙈 Ẩn chữ để luyện nghe' : '👀 Hiện chữ gợi ý') + '</button>' +
          '</div>' +
          '<div class="en-opts pics">' + choices.map(function (c) {
            return '<button type="button" class="en-opt pic-opt" data-id="' + c.id + '" style="--ec:' + c.colorHex + '" aria-label="' + esc(c.en) + '">' +
              '<span class="en-opt-pic">' + itemVisual(c) + '</span>' +
              '<span class="en-opt-cap">' + esc(c.vi) + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<div class="en-feedback" id="en-fb" aria-live="polite"></div>' +
        '</div>';

      var spk = $('#en-spk', stage);
      spk.addEventListener('click', function () { S.play('pop'); EC.flash(spk, 'en-pop'); speakEn(q.en, spk); });
      setTimeout(function () { if (stage.isConnected) speakEn(q.en, spk); }, 250);
      $('#en-toggle-w', stage).addEventListener('click', function () { showWord = !showWord; S.play('pop'); showQ(); });

      $$('.en-opt', stage).forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (locked || btn.disabled) return;
          var ok = btn.getAttribute('data-id') === q.id, fb = $('#en-fb', stage);
          if (ok) {
            locked = true; btn.classList.add('right');
            score += firstTry ? 10 : 5;
            S.play('good'); speakEn(q.en);
            fb.innerHTML = '<span class="en-ok">🎉 Tuyệt vời! <b>' + esc(q.en) + '</b> = ' + esc(q.vi) + '!</span>';
            setTimeout(function () {
              if (!stage.isConnected) return;
              idx++;
              if (idx < TOTAL) showQ();
              else finish('listen', score, TOTAL * 10, deck, function () { mountListen(stage); });
            }, 1250);
          } else {
            firstTry = false; btn.disabled = true; btn.classList.add('wrong');
            S.play('bad'); EC.flash(btn, 'shake');
            fb.innerHTML = '<span class="en-try">🤔 Chưa đúng! Bấm loa nghe lại nhé!</span>';
          }
        });
      });
    }
    showQ();
  }

  /* =====================================================================
     4. SPELL IT! – XẾP CHỮ THẦN TỐC
     ===================================================================== */
  function mountSpell(stage) {
    var TOTAL = 6;
    var deck = EC.shuffle(SPELL_POOL).slice(0, TOTAL);
    var idx = 0, score = 0;

    function showWord() {
      var q = deck[idx];
      var letters = q.en.split('');
      var pool = EC.shuffle(letters.map(function (ch, i) { return { i: i, ch: ch, used: false }; }));
      var typed = [], hadMistake = false;

      function paint() {
        stage.innerHTML =
          '<div class="sheet en-card">' +
            '<div class="en-bar">' +
              '<div class="gbar"><span style="width:' + Math.round(idx / TOTAL * 100) + '%"></span></div>' +
              '<span class="score">' + (idx + 1) + '/' + TOTAL + ' · ⭐ ' + score + '</span>' +
            '</div>' +
            '<div class="ew-spell-top">' +
              '<div class="en-hero-pic" style="--ec:' + q.colorHex + '">' + itemVisual(q) + '</div>' +
              '<div class="stack" style="gap:8px;align-items:center">' +
                '<span class="en-vi-pill">' + esc(q.vi) + '</span>' +
                '<button type="button" class="btn btn-sm" id="sp-say">🔊 Nghe phát âm</button>' +
              '</div>' +
            '</div>' +
            '<div class="ew-slots" aria-label="Ô chữ bé xếp">' + letters.map(function (_, k) {
              var t = typed[k];
              return '<span class="ew-slot' + (t ? ' filled' : k === typed.length ? ' now' : '') + '">' + (t ? esc(t.ch) : '') + '</span>';
            }).join('') + '</div>' +
            '<div class="ew-letters">' + pool.map(function (p, k) {
              return '<button type="button" class="ew-lbtn" data-k="' + k + '"' + (p.used ? ' disabled' : '') + '>' + esc(p.ch) + '</button>';
            }).join('') + '</div>' +
            '<div class="row" style="justify-content:center;gap:10px">' +
              '<button type="button" class="btn btn-sm btn-ghost" id="sp-back">⌫ Xóa chữ</button>' +
              '<button type="button" class="btn btn-sm btn-ghost" id="sp-hint">💡 Gợi ý 1 chữ</button>' +
            '</div>' +
            '<div class="en-feedback" id="sp-fb" aria-live="polite"></div>' +
          '</div>';

        $('#sp-say', stage).addEventListener('click', function () { S.play('pop'); speakEn(q.en); });
        $('#sp-back', stage).addEventListener('click', function () {
          if (!typed.length) return;
          var last = typed.pop(); last.used = false; S.play('pop'); paint();
        });
        $('#sp-hint', stage).addEventListener('click', function () {
          if (typed.length >= letters.length) return;
          hadMistake = true;
          var need = letters[typed.length];
          var found = pool.filter(function (p) { return !p.used && p.ch === need; })[0];
          if (found) { found.used = true; typed.push(found); S.play('pop'); checkDone(); }
        });

        $$('.ew-lbtn', stage).forEach(function (b) {
          b.addEventListener('click', function () {
            var p = pool[+b.getAttribute('data-k')];
            if (!p || p.used || typed.length >= letters.length) return;
            p.used = true; typed.push(p); S.play('pop');
            checkDone();
          });
        });
      }

      function checkDone() {
        paint();
        if (typed.length < letters.length) return;
        var word = typed.map(function (x) { return x.ch; }).join('');
        var fb = $('#sp-fb', stage);
        if (word === q.en) {
          score += hadMistake ? 5 : 10;
          S.play('good'); speakEn(q.en);
          fb.innerHTML = '<span class="en-ok">🎉 Chính xác! <b>' + esc(q.en) + '</b> = ' + esc(q.vi) + '!</span>';
          setTimeout(function () {
            if (!stage.isConnected) return;
            idx++;
            if (idx < TOTAL) showWord();
            else finish('spell', score, TOTAL * 10, deck, function () { mountSpell(stage); });
          }, 1250);
        } else {
          hadMistake = true; S.play('bad');
          fb.innerHTML = '<span class="en-try">🤔 Chưa đúng thứ tự rồi! Bấm Xóa chữ hoặc Gợi ý nhé!</span>';
          setTimeout(function () {
            if (!stage.isConnected) return;
            pool.forEach(function (p) { p.used = false; });
            typed = []; paint();
          }, 1100);
        }
      }

      paint();
      setTimeout(function () { if (stage.isConnected) speakEn(q.en); }, 260);
    }
    showWord();
  }

  /* =====================================================================
     5. MEMORY MATCH – TÌM CẶP BÍ MẬT (HÌNH ẢNH ↔ TỪ TIẾNG ANH)
     ===================================================================== */
  function mountMemory(stage) {
    var PAIRS = 6;
    var set = EC.shuffle(ALL_PIC_WORDS).slice(0, PAIRS);
    var cards = [];
    set.forEach(function (w) {
      cards.push({ id: w.id, kind: 'pic', w: w });
      cards.push({ id: w.id, kind: 'word', w: w });
    });
    cards = EC.shuffle(cards);
    var up = [], matched = 0, moves = 0, lock = false, timer = null;

    stage.innerHTML =
      '<div class="sheet en-card">' +
        '<div class="en-bar">' +
          '<span class="chip">🃏 Lật 2 thẻ: 1 hình ảnh + 1 từ tiếng Anh giống nhau!</span>' +
          '<span class="score" id="em-score">0/' + PAIRS + ' cặp</span>' +
        '</div>' +
        '<div class="ew-memgrid" id="em-grid">' + cards.map(function (c, i) {
          return '<button type="button" class="ew-mcard" data-i="' + i + '" aria-label="Thẻ úp ' + (i + 1) + '">' +
            '<span class="ew-mback">❓</span>' +
            '<span class="ew-mfront">' + (c.kind === 'pic' ? '<span class="ew-mfpic">' + itemVisual(c.w) + '</span>' : '<b>' + esc(c.w.en) + '</b><small>🔊</small>') + '</span>' +
          '</button>';
        }).join('') + '</div>' +
        '<div class="en-feedback" id="em-fb" aria-live="polite"></div>' +
      '</div>';

    EC.onLeave(function () { clearTimeout(timer); });

    $$('.ew-mcard', stage).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (lock || btn.classList.contains('up') || btn.classList.contains('matched')) return;
        var c = cards[+btn.getAttribute('data-i')];
        btn.classList.add('up'); S.play('flip');
        if (c.kind === 'word') speakEn(c.w.en);
        up.push({ btn: btn, c: c });
        if (up.length < 2) return;
        moves++; lock = true;
        var a = up[0], b = up[1], fb = $('#em-fb', stage);
        if (a.c.id === b.c.id && a.c.kind !== b.c.kind) {
          a.btn.classList.add('matched'); b.btn.classList.add('matched');
          matched++; up = []; lock = false; S.play('good');
          speakEn(a.c.w.en);
          $('#em-score', stage).textContent = matched + '/' + PAIRS + ' cặp';
          fb.innerHTML = '<span class="en-ok">🎉 Tuyệt vời! <b>' + esc(a.c.w.en) + '</b> = ' + esc(a.c.w.vi) + '!</span>';
          if (matched === PAIRS) {
            var pts = Math.max(30, 60 - Math.max(0, moves - PAIRS) * 3);
            setTimeout(function () {
              if (stage.isConnected) finish('memory', pts, 60, set, function () { mountMemory(stage); });
            }, 900);
          }
        } else {
          S.play('bad');
          fb.innerHTML = '<span class="en-try">🤔 Chưa khớp! Nhớ vị trí thẻ nhé!</span>';
          timer = setTimeout(function () {
            a.btn.classList.remove('up'); b.btn.classList.remove('up');
            up = []; lock = false;
          }, 950);
        }
      });
    });
  }

  /* =====================================================================
     6. ENGLISH EXPLORER – NHÀ THÁM HIỂM TIẾNG ANH (6 CHỦ ĐỀ)
     ===================================================================== */
  function mountExplorer(stage) {
    var curTopic = TOPICS[0].id;
    var subMode = 'cards'; /* cards | quiz */

    function draw() {
      var topic = TOPICS.filter(function (t) { return t.id === curTopic; })[0] || TOPICS[0];
      stage.innerHTML =
        '<div class="stack" style="gap:16px">' +
          '<div class="ew-topics" role="tablist" aria-label="6 chủ đề tiếng Anh">' + TOPICS.map(function (t) {
            return '<button type="button" role="tab" class="ew-topic" data-t="' + t.id + '" aria-selected="' + (t.id === curTopic) + '">' +
              '<span>' + t.ico + '</span><b>' + esc(t.en) + '</b><small>' + esc(t.vi) + '</small>' +
            '</button>';
          }).join('') + '</div>' +
          '<div class="row" style="justify-content:center;gap:10px">' +
            '<button type="button" class="btn btn-sm ' + (subMode === 'cards' ? '' : 'btn-ghost') + '" data-sm="cards">🃏 Học từ vựng ' + esc(topic.vi) + '</button>' +
            '<button type="button" class="btn btn-sm ' + (subMode === 'quiz' ? 'c-la-dua' : 'btn-ghost') + '" data-sm="quiz">🎯 Đố vui ' + esc(topic.vi) + ' (5 câu)</button>' +
          '</div>' +
          '<div id="ex-body"></div>' +
        '</div>';

      $$('.ew-topic', stage).forEach(function (b) {
        b.addEventListener('click', function () { curTopic = b.getAttribute('data-t'); S.play('pop'); draw(); });
      });
      $$('[data-sm]', stage).forEach(function (b) {
        b.addEventListener('click', function () { subMode = b.getAttribute('data-sm'); S.play('pop'); draw(); });
      });

      var body = $('#ex-body', stage);
      if (subMode === 'cards') {
        body.innerHTML = '<div class="en-fc-grid">' + topic.list.map(function (w) {
          return '<button type="button" class="en-fc" data-id="' + w.id + '" style="--ec:' + w.colorHex + '">' +
            '<span class="en-fc-spk" aria-hidden="true">🔊</span>' +
            '<span class="en-fc-pic">' + itemVisual(w) + '</span>' +
            '<b class="en-fc-en">' + esc(w.en) + '</b>' +
            '<span class="en-fc-vi">' + esc(w.vi) + '</span>' +
          '</button>';
        }).join('') + '</div>';
        $$('.en-fc', body).forEach(function (btn) {
          btn.addEventListener('click', function () {
            var w = topic.list.filter(function (x) { return x.id === btn.getAttribute('data-id'); })[0];
            if (!w) return;
            btn.classList.add('heard'); S.play('pop'); EC.flash(btn, 'en-pop'); speakEn(w.en, btn);
          });
        });
      } else {
        mountTopicQuiz(body, topic);
      }
    }

    function mountTopicQuiz(box, topic) {
      var QN = Math.min(5, topic.list.length);
      var deck = EC.shuffle(topic.list).slice(0, QN);
      var i = 0, sc = 0, locked = false, first = true;

      function step() {
        locked = false; first = true;
        var q = deck[i];
        var opts = EC.shuffle([q].concat(EC.shuffle(topic.list.filter(function (x) { return x.id !== q.id; })).slice(0, 3)));
        box.innerHTML =
          '<div class="sheet en-card">' +
            '<div class="en-bar"><div class="gbar"><span style="width:' + Math.round(i / QN * 100) + '%"></span></div><span class="score">' + (i + 1) + '/' + QN + ' · ⭐ ' + sc + '</span></div>' +
            '<div class="en-prompt listen"><button type="button" class="en-big-spk" id="ex-spk"><span class="spk-ico">🔊</span><span class="spk-word">' + esc(q.en) + '</span></button></div>' +
            '<div class="en-opts pics">' + opts.map(function (c) {
              return '<button type="button" class="en-opt pic-opt" data-id="' + c.id + '"><span class="en-opt-pic">' + itemVisual(c) + '</span><span class="en-opt-cap">' + esc(c.vi) + '</span></button>';
            }).join('') + '</div>' +
            '<div class="en-feedback" id="ex-fb" aria-live="polite"></div>' +
          '</div>';
        var spk = $('#ex-spk', box);
        spk.addEventListener('click', function () { S.play('pop'); speakEn(q.en, spk); });
        setTimeout(function () { if (box.isConnected) speakEn(q.en, spk); }, 240);
        $$('.en-opt', box).forEach(function (b) {
          b.addEventListener('click', function () {
            if (locked || b.disabled) return;
            var fb = $('#ex-fb', box);
            if (b.getAttribute('data-id') === q.id) {
              locked = true; b.classList.add('right'); sc += first ? 10 : 5;
              S.play('good'); speakEn(q.en);
              fb.innerHTML = '<span class="en-ok">🎉 Đúng rồi! <b>' + esc(q.en) + '</b> = ' + esc(q.vi) + '</span>';
              setTimeout(function () {
                if (!box.isConnected) return;
                i++;
                if (i < QN) step();
                else finish('explorer', sc, QN * 10, deck, function () { mountTopicQuiz(box, topic); });
              }, 1150);
            } else {
              first = false; b.disabled = true; b.classList.add('wrong');
              S.play('bad'); EC.flash(b, 'shake');
              fb.innerHTML = '<span class="en-try">🤔 Thử chọn hình khác nhé!</span>';
            }
          });
        });
      }
      step();
    }

    draw();
  }

  /* =====================================================================
     MÀN KẾT QUẢ CHUNG (CHỈ CỘNG SAO & XP, KHÔNG TẠO HUY HIỆU RIÊNG)
     ===================================================================== */
  function finish(actId, score, max, learned, onReplay) {
    var res = saveEnglishScore(actId, score, max);
    S.play('win');
    if (res.stars >= 2) EC.confetti && EC.confetti();
    speakEn(res.stars === 3 ? 'Awesome! Great job!' : 'Good job!');

    var host = $('#en-stage');
    if (!host) return;
    host.innerHTML =
      '<div class="sheet en-result">' +
        '<div class="result-stars">' + [1, 2, 3].map(function (i) {
          return '<span class="rstar' + (i <= res.stars ? ' on' : '') + '" style="--d:' + i + '">' + A.star() + '</span>';
        }).join('') + '</div>' +
        '<h2 class="h2">' + (res.stars === 3 ? 'Tuyệt vời! 🌟' : 'Giỏi lắm! 👏') + '</h2>' +
        '<p class="en-res-score"><b>' + score + '</b> / ' + max + ' điểm' + (res.xp > 0 ? ' · <span class="chip chip-xp">+' + res.xp + ' XP</span>' : '') + '</p>' +
        '<div class="en-learned">' + (learned || []).slice(0, 6).map(function (w) {
          return '<button type="button" class="en-chip-word" data-en="' + esc(w.en) + '">' + itemVisual(w) + '<b>' + esc(w.en) + '</b><span>' + esc(w.vi) + '</span></button>';
        }).join('') + '</div>' +
        '<div class="row" style="justify-content:center;margin-top:14px">' +
          '<button type="button" class="btn btn-big" id="en-again">🔄 Chơi lại</button>' +
          '<a class="btn btn-ghost" href="#tieng-anh">🌍 Chọn hoạt động khác</a>' +
        '</div>' +
      '</div>';

    $$('.en-chip-word', host).forEach(function (b) {
      b.addEventListener('click', function () { S.play('pop'); speakEn(b.getAttribute('data-en'), b); });
    });
    $('#en-again', host).addEventListener('click', function () { S.play('pop'); onReplay(); });
  }

  EC.englishWorld = renderHub;
  EC.route('tieng-anh', function (view) { renderHub(view, ''); }, 'ENGLISH WORLD – Thế giới tiếng Anh');
  EC.route('tieng-anh/', function (view, name, m) { renderHub(view, m); }, 'ENGLISH WORLD – Thế giới tiếng Anh');
  EC.route('english-world', function (view) { renderHub(view, ''); }, 'ENGLISH WORLD – Thế giới tiếng Anh');
})();
