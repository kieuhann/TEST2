/* ECOCRAYON – bản 7: giao diện đơn giản cho bé. Trang chủ chỉ có hình to, không chữ.
   Muốn bỏ bản 7: xóa 2 dòng up7 trong index.html. */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art;

  function tile(href, cls, art, label) {
    return '<a class="h7-tile ' + cls + '" href="' + href + '" aria-label="' + esc(label) + '"><span class="h7-art">' + art + '</span></a>';
  }

  EC.route('trang-chu', function (view) {
    var zones = EC.zones().map(function (z) {
      return tile('#vung/' + z.id, 'c-' + z.color, A.character(z.char, 'happy'), z.name);
    }).join('');
    var main = [
      tile('#to-mau', 'c-den h7-wide', A.crayonChar(EC.COLORS[0], 'happy'), 'Tô màu'),
      tile('#tro-choi', 'c-dau-biec h7-wide', A.thing('b-cards'), 'Trò chơi')
    ].join('');
    var crayons = EC.COLORS.map(function (c, k) {
      return '<a class="h7-cray" href="#mau-' + c.id + '" style="--k:' + k + '" aria-label="Bút ' + esc(c.name) + '">' + A.crayonChar(c, 'happy') + '</a>';
    }).join('');
    view.innerHTML =
      '<section class="h7"><div class="wrap">' +
        '<div class="h7-logo" aria-hidden="true">' + A.logo() + '</div>' +
        '<div class="h7-main">' + main + '</div>' +
        '<div class="h7-zones">' + zones + '</div>' +
        '<div class="h7-rail">' + crayons + '</div>' +
        '<div class="h7-low">' +
          '<a class="h7-pill" href="#bai-hoc" aria-label="Phim và bài học">📺</a>' +
          '<a class="h7-pill" href="#ho-chieu" aria-label="Hộ chiếu">🏅</a>' +
          '<a class="h7-pill" href="#phu-huynh" aria-label="Dành cho người lớn">👪</a>' +
        '</div>' +
      '</div></section>';
  }, '');

  /* Menu trên và thanh dưới: chỉ hình */
  function labels() {
    $$('.mainnav a, .tabbar a, .drawer-panel .d6-tile').forEach(function (a) {
      if (a.getAttribute('aria-label')) return;
      var t = (a.textContent || '').replace(/\s+/g, ' ').trim();
      if (t) a.setAttribute('aria-label', t);
    });
  }
  var oldStart = EC.start;
  EC.start = function () { oldStart(); labels(); setTimeout(labels, 600); };
  window.addEventListener('hashchange', function () { setTimeout(labels, 300); });
})();
