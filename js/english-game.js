/* ECOCRAYON – Trò chơi Tiếng Anh Rau Củ Quả cho trẻ 6–10 tuổi.
   Ít chữ, giàu hình ảnh, phát âm tiếng Anh chuẩn tự nhiên (V.sayEn).
   3 chế độ chơi vui + Thẻ từ vựng (Flashcards) chạm là đọc! */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, V = EC.voice, P = EC.progress;

  var WORDS = [
    { id: 'carrot', en: 'Carrot', vi: 'Cà rốt', colorEn: 'Orange', colorHex: '#F27D24', art: 'ing-ca-rot' },
    { id: 'tomato', en: 'Tomato', vi: 'Cà chua', colorEn: 'Red', colorHex: '#E53935', art: 'tomato' },
    { id: 'corn', en: 'Corn', vi: 'Bắp ngô', colorEn: 'Yellow', colorHex: '#F5C418', art: 'corn' },
    { id: 'broccoli', en: 'Broccoli', vi: 'Bông cải xanh', colorEn: 'Green', colorHex: '#3FA34D', art: 'broccoli' },
    { id: 'cucumber', en: 'Cucumber', vi: 'Dưa leo', colorEn: 'Green', colorHex: '#4BB358', art: 'cucumber' },
    { id: 'eggplant', en: 'Eggplant', vi: 'Cà tím', colorEn: 'Purple', colorHex: '#7A42A8', art: 'eggplant' },
    { id: 'pumpkin', en: 'Pumpkin', vi: 'Bí đỏ', colorEn: 'Orange', colorHex: '#EC761C', art: 'pumpkin' },
    { id: 'beetroot', en: 'Beetroot', vi: 'Củ dền', colorEn: 'Pink', colorHex: '#C23874', art: 'ing-den' },
    { id: 'cabbage', en: 'Cabbage', vi: 'Bắp cải tím', colorEn: 'Purple', colorHex: '#8446B2', art: 'ing-bap-cai' },
    { id: 'banana', en: 'Banana', vi: 'Quả chuối', colorEn: 'Yellow', colorHex: '#F7CE22', art: 'banana' },
    { id: 'strawberry', en: 'Strawberry', vi: 'Dâu tây', colorEn: 'Red', colorHex: '#EA3D5A', art: 'strawberry' },
    { id: 'watermelon', en: 'Watermelon', vi: 'Dưa hấu', colorEn: 'Red', colorHex: '#E84358', art: 'watermelon' },
    { id: 'orange', en: 'Orange', vi: 'Quả cam', colorEn: 'Orange', colorHex: '#F58A1F', art: 'orange' },
    { id: 'grapes', en: 'Grapes', vi: 'Chùm nho', colorEn: 'Purple', colorHex: '#7B46AD', art: 'grapes' },
    { id: 'mango', en: 'Mango', vi: 'Quả xoài', colorEn: 'Yellow', colorHex: '#F5B526', art: 'mango' },
    { id: 'lime', en: 'Lime', vi: 'Quả chanh', colorEn: 'Green', colorHex: '#59B542', art: 'lime' }
  ];
  EC.EN_WORDS = WORDS;

  function speakEn(txt, btn) {
    if (V && V.sayEn) V.sayEn(txt, btn);
    else if (V && V.say) V.say(txt, btn);
  }

  function pickDistractors(target, n) {
    return EC.shuffle(WORDS.filter(function (w) { return w.id !== target.id; })).slice(0, n);
  }

  function renderPage(view, mode) {
    var curMode = mode || 'listen';
    if (['listen', 'word', 'color', 'flashcard'].indexOf(curMode) < 0) curMode = 'listen';
    var rec = P.data.games['tieng-anh-rau-cu'];

    view.innerHTML =
      '<section class="section-tight en-page"><div class="wrap stack" style="gap:18px">' +
        '<div class="row" style="justify-content:space-between;align-items:center">' +
          '<a class="back" href="#tro-choi">‹ Trò chơi</a>' +
          '<a class="btn btn-sm btn-ghost" href="#truong-hoc/lop/thien-nhien">🌱 Lớp Thiên Nhiên</a>' +
        '</div>' +
        EC.head({
          title: '🍎 Tiếng Anh Rau Củ',
          sc: '--c-ca-rot',
          side: rec ? '<span class="chip">' + EC.starsHTML(rec.stars) + '</span>' : ''
        }) +
        '<div class="en-modes" role="tablist" aria-label="Chế độ chơi">' +
          '<button type="button" class="en-tab" data-m="listen" aria-selected="' + (curMode === 'listen') + '">🔊 Nghe &amp; Chọn</button>' +
          '<button type="button" class="en-tab" data-m="word" aria-selected="' + (curMode === 'word') + '">👀 Nhìn Hình Đoán Từ</button>' +
          '<button type="button" class="en-tab" data-m="color" aria-selected="' + (curMode === 'color') + '">🌈 Màu &amp; Rau Củ</button>' +
          '<button type="button" class="en-tab" data-m="flashcard" aria-selected="' + (curMode === 'flashcard') + '">🃏 Thẻ Từ Vựng</button>' +
        '</div>' +
        '<div id="en-stage"></div>' +
      '</div></section>';

    var stage = $('#en-stage', view);

    function mountMode(m) {
      curMode = m;
      $$('.en-tab', view).forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-m') === m)); });
      if (m === 'flashcard') mountFlashcards(stage);
      else mountQuiz(stage, m);
    }

    $$('.en-tab', view).forEach(function (b) {
      b.addEventListener('click', function () { S.play('pop'); mountMode(b.getAttribute('data-m')); });
    });

    mountMode(curMode);
  }

  /* ---------- Chế độ Thẻ Từ Vựng (chạm là đọc + lật nghĩa tiếng Việt) ---------- */
  function mountFlashcards(stage) {
    stage.innerHTML =
      '<div class="en-fc-top"><span class="chip">👆 Chạm hình để nghe tiếng Anh!</span></div>' +
      '<div class="en-fc-grid">' + WORDS.map(function (w) {
        return '<button type="button" class="en-fc" data-id="' + w.id + '" style="--ec:' + w.colorHex + '">' +
          '<span class="en-fc-dot" style="background:' + w.colorHex + '">' + esc(w.colorEn) + '</span>' +
          '<span class="en-fc-pic">' + EC.pic(w.art, '', w.en) + '</span>' +
          '<b class="en-fc-en">' + esc(w.en) + '</b>' +
          '<span class="en-fc-vi">' + esc(w.vi) + '</span>' +
          '<span class="en-fc-spk" aria-hidden="true">🔊</span>' +
        '</button>';
      }).join('') + '</div>';

    $$('.en-fc', stage).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var w = WORDS.filter(function (x) { return x.id === btn.getAttribute('data-id'); })[0];
        if (!w) return;
        S.play('pop');
        EC.flash(btn, 'en-pop');
        btn.classList.add('heard');
        speakEn(w.colorEn + ' ' + w.en, btn);
      });
    });
  }

  /* ---------- 3 Chế độ Trò chơi trắc nghiệm vui (6 câu / lượt, siêu ít chữ) ---------- */
  function mountQuiz(stage, mode) {
    var TOTAL = 6;
    var deck = EC.shuffle(WORDS).slice(0, TOTAL);
    var idx = 0, score = 0, locked = false, firstTry = true;

    function showQuestion() {
      locked = false; firstTry = true;
      var q = deck[idx];
      var choices = EC.shuffle([q].concat(pickDistractors(q, mode === 'listen' ? 3 : 2)));
      var pct = Math.round(idx / TOTAL * 100);
      var phrase = mode === 'color' ? (q.colorEn + ' ' + q.en) : q.en;

      var promptHTML = '';
      if (mode === 'listen') {
        promptHTML =
          '<div class="en-prompt listen">' +
            '<button type="button" class="en-big-spk" id="en-spk" aria-label="Nghe đọc">' +
              '<span class="spk-ico">🔊</span><span class="spk-word">' + esc(q.en) + '</span>' +
            '</button>' +
          '</div>';
      } else if (mode === 'word') {
        promptHTML =
          '<div class="en-prompt word">' +
            '<div class="en-hero-pic" style="--ec:' + q.colorHex + '">' + EC.pic(q.art, '', q.vi) + '</div>' +
            '<span class="en-vi-pill">' + esc(q.vi) + '</span>' +
          '</div>';
      } else {
        promptHTML =
          '<div class="en-prompt color">' +
            '<button type="button" class="en-big-spk color-spk" id="en-spk" style="--ec:' + q.colorHex + '" aria-label="Nghe đọc">' +
              '<span class="spk-ico">🔊</span>' +
              '<span class="spk-badge" style="background:' + q.colorHex + '">' + esc(q.colorEn) + '</span>' +
              '<span class="spk-word">' + esc(q.en) + '</span>' +
            '</button>' +
          '</div>';
      }

      var optsHTML = '';
      if (mode === 'word') {
        optsHTML = '<div class="en-opts words">' + choices.map(function (c) {
          return '<button type="button" class="en-opt word-opt" data-id="' + c.id + '">' +
            '<b>' + esc(c.en) + '</b>' +
            '<span class="en-opt-mini" data-say-en="' + esc(c.en) + '" title="Nghe từ này">🔊</span>' +
          '</button>';
        }).join('') + '</div>';
      } else {
        optsHTML = '<div class="en-opts pics">' + choices.map(function (c) {
          return '<button type="button" class="en-opt pic-opt" data-id="' + c.id + '" style="--ec:' + c.colorHex + '" aria-label="' + esc(c.en) + '">' +
            '<span class="en-opt-pic">' + EC.pic(c.art, '', c.en) + '</span>' +
            '<span class="en-opt-cap">' + esc(c.vi) + '</span>' +
          '</button>';
        }).join('') + '</div>';
      }

      stage.innerHTML =
        '<div class="sheet en-card">' +
          '<div class="en-bar">' +
            '<div class="gbar"><span style="width:' + pct + '%"></span></div>' +
            '<span class="score">' + (idx + 1) + '/' + TOTAL + ' · ⭐ ' + score + '</span>' +
          '</div>' +
          promptHTML +
          optsHTML +
          '<div class="en-feedback" id="en-fb" aria-live="polite"></div>' +
        '</div>';

      var spk = $('#en-spk', stage);
      if (spk) {
        spk.addEventListener('click', function () {
          S.play('pop');
          EC.flash(spk, 'en-pop');
          speakEn(phrase, spk);
        });
        setTimeout(function () { if (stage.isConnected) speakEn(phrase, spk); }, 250);
      }

      $$('.en-opt-mini', stage).forEach(function (mini) {
        mini.addEventListener('click', function (e) {
          e.stopPropagation();
          speakEn(mini.getAttribute('data-say-en'));
        });
      });

      $$('.en-opt', stage).forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (locked || btn.disabled) return;
          var ok = btn.getAttribute('data-id') === q.id;
          var fb = $('#en-fb', stage);
          if (ok) {
            locked = true;
            btn.classList.add('right');
            score += firstTry ? 10 : 5;
            S.play('good');
            speakEn(q.colorEn + ' ' + q.en);
            fb.innerHTML = '<span class="en-ok">🎉 <b>' + esc(q.en) + '</b> = ' + esc(q.vi) + '!</span>';
            setTimeout(function () {
              if (!stage.isConnected) return;
              idx++;
              if (idx < TOTAL) showQuestion();
              else showResult();
            }, 1350);
          } else {
            firstTry = false;
            btn.disabled = true;
            btn.classList.add('wrong');
            S.play('bad');
            EC.flash(btn, 'shake');
            fb.innerHTML = '<span class="en-try">🤔 Thử lại nhé!</span>';
          }
        });
      });
    }

    function showResult() {
      var max = TOTAL * 10;
      var pct = Math.round(score / max * 100);
      var stars = EC.calcStars(pct);
      var prog = P.data;
      var rec = prog.games['tieng-anh-rau-cu'] || { best: 0, stars: 0, plays: 0, done: false };
      var prevBest = rec.best || 0;
      var xp = Math.max(0, score - prevBest) + (rec.plays < 5 ? 4 : 0);
      rec.plays++; rec.best = Math.max(prevBest, score); rec.max = max;
      rec.stars = Math.max(rec.stars || 0, stars); rec.done = true; rec.lastAt = Date.now();
      prog.games['tieng-anh-rau-cu'] = rec;
      if (xp > 0) prog.xp += xp;
      P.save(); EC.pulsePill(); EC.checkUnlocks();

      S.play('win');
      if (stars >= 2) EC.confetti();
      speakEn(stars === 3 ? 'Awesome! Great job!' : 'Good job!');

      stage.innerHTML =
        '<div class="sheet en-result">' +
          '<div class="result-stars">' + [1, 2, 3].map(function (i) {
            return '<span class="rstar' + (i <= stars ? ' on' : '') + '" style="--d:' + i + '">' + A.star() + '</span>';
          }).join('') + '</div>' +
          '<h2 class="h2">' + (stars === 3 ? 'Tuyệt vời! 🌟' : 'Giỏi lắm! 👏') + '</h2>' +
          '<p class="en-res-score"><b>' + score + '</b> / ' + max + ' điểm' + (xp > 0 ? ' · <span class="chip chip-xp">+' + xp + ' XP</span>' : '') + '</p>' +
          '<div class="en-learned">' + deck.map(function (w) {
            return '<button type="button" class="en-chip-word" data-en="' + esc(w.en) + '">' + EC.pic(w.art) + '<b>' + esc(w.en) + '</b><span>' + esc(w.vi) + '</span></button>';
          }).join('') + '</div>' +
          '<div class="row" style="justify-content:center;margin-top:14px">' +
            '<button type="button" class="btn btn-big" id="en-again">🔄 Chơi tiếp</button>' +
            '<a class="btn btn-ghost" href="#truong-hoc">🏫 Về Trường học</a>' +
          '</div>' +
        '</div>';

      $$('.en-chip-word', stage).forEach(function (b) {
        b.addEventListener('click', function () { S.play('pop'); speakEn(b.getAttribute('data-en'), b); });
      });
      $('#en-again', stage).addEventListener('click', function () { S.play('pop'); mountQuiz(stage, mode); });
    }

    showQuestion();
  }

  EC.route('tieng-anh', function (view) { renderPage(view, 'listen'); }, 'Tiếng Anh rau củ');
  EC.route('tieng-anh/', function (view, name, m) { renderPage(view, m); }, 'Tiếng Anh rau củ');
})();
