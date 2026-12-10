/* ECOCRAYON – dàn nhân vật bút sáp vẫy chào và phim giới thiệu tự chạy ở trang chủ. */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, V = EC.voice;
  var NOTES = [523, 587, 659, 784, 880, 1047, 1175];
  EC.castHTML = function () {
    return '<div class="crew" role="group" aria-label="Các bạn bút sáp. Chạm để bạn ấy vẫy chào">' + EC.COLORS.map(function (c, k) {
      return '<button class="crew-m" type="button" data-k="' + k + '" style="--k:' + k + ';--hex:' + c.hex + '" aria-label="Bút ' + esc(c.name) + '"><span class="crew-hi">Chào bé!</span>' + A.crayonChar(c, 'happy') + '</button>';
    }).join('') + '</div>';
  };
  function chime(k) {
    if (!S.on || !S.audio()) return;
    try { var t = S.ctx.currentTime; S.tone(NOTES[k], 0.22, 'sine', t, 0.12); S.tone(NOTES[k] * 1.5, 0.25, 'sine', t + 0.09, 0.07); } catch (e) { /* bỏ qua */ }
  }
  EC.bindCast = function (root) {
    $$('.crew-m', root).forEach(function (b) {
      var last = 0;
      function wave() {
        if (Date.now() - last < 900) return; last = Date.now();
        var c = EC.COLORS[+b.getAttribute('data-k')], svg = b.lastElementChild;
        svg.outerHTML = A.crayonChar(c, 'wow'); b.classList.add('waving'); chime(+b.getAttribute('data-k'));
        setTimeout(function () { b.classList.remove('waving'); if (b.lastElementChild) b.lastElementChild.outerHTML = A.crayonChar(c, 'happy'); }, 1100);
      }
      b.addEventListener('mouseenter', wave); b.addEventListener('click', wave);
    });
  };
  /* Phim giới thiệu: tự chạy khi nhìn thấy, lặp lại, mỗi bạn một cảnh */
  EC.introFilm = function (box) {
    var scenes = [{ title: 'Đội bút sáp ECOCRAYON', text: '7 bạn màu từ thiên nhiên xin chào bé!' }].concat(EC.COLORS.map(function (c) {
      return { c: c, title: 'Bút ' + c.name, text: 'Màu ' + c.color.toLowerCase() + ' từ ' + c.part.toLowerCase() + ', nhờ chất ' + c.pigment + '.' };
    }));
    var i = 0, timer = null, on = false, paused = false, DUR = 3800;
    box.innerHTML = '<div class="film"><div class="film-stage" aria-live="off"></div><div class="film-bar">' + scenes.map(function () { return '<i></i>'; }).join('') + '</div><button class="btn btn-sm btn-ghost film-pause" type="button">Tạm dừng</button></div>';
    var stg = $('.film-stage', box), segs = $$('.film-bar i', box), btn = $('.film-pause', box);
    function show() {
      var s = scenes[i];
      stg.style.setProperty('--hex', s.c ? s.c.hex : '#FFC928');
      stg.innerHTML = '<div class="film-scene">' + (s.c ? '<span class="film-ing">' + A.ingredient(s.c.id, '', s.c.name) + '</span><span class="film-char">' + A.crayonChar(s.c, 'wow') + '</span>'
        : '<span class="film-all">' + EC.COLORS.map(function (c, k) { return '<em style="--k:' + k + '">' + A.crayonChar(c, 'happy') + '</em>'; }).join('') + '</span>') +
        '<p><b>' + esc(s.title) + '</b>' + esc(s.text) + '</p></div>';
      segs.forEach(function (x, k) { x.className = k < i ? 'done' : k === i ? 'now' : ''; });
    }
    function tick() { i = (i + 1) % scenes.length; show(); }
    function run(v) { clearInterval(timer); timer = null; if (v && !paused) timer = setInterval(tick, DUR); box.firstChild.classList.toggle('stopped', !timer); }
    btn.addEventListener('click', function () { paused = !paused; btn.textContent = paused ? 'Xem tiếp' : 'Tạm dừng'; run(on); });
    show();
    var io = window.IntersectionObserver ? new IntersectionObserver(function (e) { on = e[0].isIntersecting; run(on); }, { threshold: 0.4 }) : null;
    if (io) io.observe(box); else { on = true; run(true); }
    EC.onLeave(function () { clearInterval(timer); if (io) io.disconnect(); });
  };
})();
