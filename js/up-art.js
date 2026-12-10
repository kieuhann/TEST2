/* ECOCRAYON – hình vẽ mới: bạn bút màu (nhân vật), nhà máy tái chế chi tiết, bức tranh khu vườn để tìm đồ.
   Nạp sau art.js và art2.js. Dùng chung bút vẽ A.h. */
(function () {
  'use strict';
  var A = EC.art, H = A.h, svg = H.svg, g = H.g, el = H.el, ci = H.ci, p = H.p, line = H.line;
  var nest = A.nest;

  function lum(hex) {
    var h = String(hex).replace('#', ''), r = parseInt(h.substr(0, 2), 16), gg = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return (0.2126 * r + 0.7152 * gg + 0.0722 * b) / 255;
  }
  A.lum = lum;

  /* ================= BẠN BÚT MÀU (nhân vật, 120×206) ================= */
  function petals(cx, cy, n, r, rx, ry, fill, start) {
    var s = '';
    for (var i = 0; i < n; i++) { var a = (start || 0) + i * 360 / n, k = a * Math.PI / 180; s += el(cx + r * Math.cos(k), cy + r * Math.sin(k), rx, ry, fill, a); }
    return s;
  }
  /* Mũ nhỏ trên đầu: mỗi bạn một kiểu */
  var ACC = {
    den: function () { return g(2.6, line('M56 18 Q50 10 49 4', '#B8336A', 2.4) + line('M64 18 Q70 10 71 4', '#B8336A', 2.4) + el(49, 2, 6, 12, '#5DA34A', -22) + el(60, -4, 6, 14, '#4C9A3B') + el(71, 2, 6, 12, '#5DA34A', 22)); },
    nghe: function () { return g(2.6, p('M60 20 C46 10 50 -6 66 -8 C72 4 68 14 60 20 Z', '#6AA84F') + line('M60 18 Q62 4 65 -4', '#3E7A2E', 2) + ci(46, 12, 5, '#F2A516')); },
    'la-dua': function () { return g(2.6, p('M60 22 Q44 8 36 -8 Q54 -2 62 14 Z', '#3E8530') + p('M60 22 Q58 2 62 -14 Q70 4 63 22 Z', '#5DA34A') + p('M60 22 Q76 8 84 -8 Q66 -2 58 14 Z', '#4C9A3B')); },
    'dau-biec': function () { return g(2.4, petals(60, 6, 5, 9, 8, 5.5, '#4C7BD0', -90) + ci(60, 6, 4.4, '#F2C744')); },
    'bap-cai': function () { return g(2.6, p('M41 22 C38 -2 82 -2 79 22 Z', '#8A55AA') + line('M50 20 Q60 4 70 20', '#DCC6EC', 2.2) + line('M60 3 V20', '#DCC6EC', 2.2)); },
    'ca-rot': function () { return g(2.4, el(50, 10, 4.6, 14, '#4C9A3B', -24) + el(60, 3, 4.6, 16, '#5DA34A') + el(70, 10, 4.6, 14, '#4C9A3B', 24)); },
    than: function () { return g(2.6, '<rect x="54" y="-14" width="12" height="36" rx="4" fill="#7DB85A"/>' + line('M54 -2 H66', '#4C8A33', 2) + line('M54 10 H66', '#4C8A33', 2) + el(76, -4, 11, 4.2, '#5DA34A', -25) + el(44, -8, 9, 3.6, '#5DA34A', 25)); }
  };

  /* mood: happy | wow | talk (miệng mở khép) */
  A.crayonChar = function (c, mood, cls) {
    var hex = c.hex, dark = lum(hex) < 0.42, ink = dark ? '#FFFFFF' : '#2B2722';
    mood = mood || 'happy';
    var mouth = mood === 'talk'
      ? '<ellipse class="cc-mouth" cx="60" cy="105" rx="6" ry="4.5" fill="#7A2E2E" stroke="none"/>'
      : mood === 'wow'
        ? '<ellipse cx="60" cy="106" rx="4.5" ry="5.5" fill="#7A2E2E" stroke="none"/>'
        : '<path d="M52 101 Q60 111 68 101" fill="none" stroke="' + ink + '" stroke-width="3.2" stroke-linecap="round"/>';
    var eye = function (x) {
      return ci(x, 89, 6.4, '#FFFFFF', ' stroke="#2B2722" stroke-width="2"') + ci(x + 0.6, 90, 3.4, '#2B2722', ' stroke="none"') + ci(x + 1.6, 88.4, 1.3, '#FFFFFF', ' stroke="none"');
    };
    var body = g(3,
      el(46, 184, 12, 6, hex) + el(74, 184, 12, 6, hex) +
      line('M32 112 Q18 108 12 94') + line('M88 112 Q102 108 108 94') + ci(11, 91, 6, hex) + ci(109, 91, 6, hex) +
      p('M34 62 L52 22 Q60 10 68 22 L86 62 Z', hex) +
      '<rect x="32" y="60" width="56" height="122" rx="10" fill="' + hex + '"/>' +
      '<rect x="32" y="124" width="56" height="48" fill="#F1DDB4"/>' +
      line('M32 124 L38 119 L44 124 L50 119 L56 124 L62 119 L68 124 L74 119 L80 124 L86 119 L88 124', '#B08A55', 2)) +
      (A.has && A.has('ing-' + c.id) ? nest('ing-' + c.id, 42, 128, 36) : '') +
      '<path d="M40 68 L40 116" stroke="rgba(255,255,255,.4)" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      (ACC[c.id] ? ACC[c.id]() : '') +
      ci(43, 99, 5, '#FF9EB5', ' opacity=".85"') + ci(77, 99, 5, '#FF9EB5', ' opacity=".85"') +
      eye(49) + eye(71) + mouth;
    return svg('0 -16 120 208', body, 'mascot crayonchar cc-' + c.id + ' ' + (cls || ''));
  };

  /* ================= NHÀ MÁY TÁI CHẾ (480×300) =================
     Càng phân loại đúng, nhà máy càng sáng đèn, mọc cây hoa, có cầu vồng. Vẽ đủ chi tiết, co giãn theo bề ngang. */
  A.factoryScene = function (pct) {
    pct = Math.max(0, Math.min(1, +pct || 0));
    var lit = Math.round(pct * 5), full = pct >= 1, run = pct > 0, s = '', i;
    s += '<rect width="480" height="300" rx="22" fill="#CDEBFF"/>';
    s += '<circle cx="438" cy="46" r="24" fill="#FFD84A" stroke="currentColor" stroke-width="3"/>';
    s += '<g fill="#FFFFFF" stroke="currentColor" stroke-width="2.6"><path d="M40 62 q-4 -18 16 -18 q8 -14 26 -4 q18 -4 18 14 Z"/><path d="M196 48 q-3 -13 12 -13 q6 -10 19 -3 q13 -3 13 10 Z"/></g>';
    if (full) {
      ['#D7263D', '#E2702A', '#F2C230', '#4C9A3B', '#2F62B0', '#6E3C8F'].forEach(function (c, k) {
        var r = 214 - k * 9; s += '<path d="M' + (240 - r) + ' 248 A' + r + ' ' + r + ' 0 0 1 ' + (240 + r) + ' 248" fill="none" stroke="' + c + '" stroke-width="8" opacity=".85"/>';
      });
    }
    s += '<path d="M0 232 C80 196 170 204 250 228 C330 200 410 196 480 224 V300 H0 Z" fill="#B7E08E" stroke="currentColor" stroke-width="2.6"/>';
    s += '<path d="M0 252 H480 V278 Q480 300 458 300 H22 Q0 300 0 278 Z" fill="#9ED36B" stroke="currentColor" stroke-width="2.6"/>';
    /* cây và hoa mọc dần */
    if (pct >= 0.35) s += nest('tree', 412, 158, 64);
    if (pct >= 0.5) s += nest('flower', 66, 252, 30);
    if (pct >= 0.75) s += nest('flower', 232, 256, 28);
    /* ống khói + khói / hoa */
    s += g(3, '<rect x="318" y="68" width="32" height="184" fill="#A9B0B8"/><rect x="312" y="60" width="44" height="14" rx="4" fill="#8E96A0"/>' + line('M326 90 V240 M342 90 V240', 'rgba(255,255,255,.35)', 3));
    s += full ? nest('leaf', 316, 22, 30) + nest('flower', 342, 6, 32) + nest('leaf', 300, 4, 24)
      : '<g class="fac-smoke" stroke="currentColor" stroke-width="2.6"><circle cx="334" cy="46" r="9" fill="#9AA0A8"/><circle cx="346" cy="30" r="12" fill="#9AA0A8"/><circle cx="362" cy="12" r="14" fill="#9AA0A8"/></g>';
    /* tòa nhà */
    var win = ''; for (i = 0; i < 5; i++) win += '<rect x="' + (76 + i * 44) + '" y="168" width="28" height="26" rx="4" fill="' + (i < lit ? '#FFE27A' : '#5E666F') + '"/>';
    s += g(3, '<rect x="60" y="150" width="240" height="102" fill="#F39A5E"/>' +
      p('M60 150 L60 112 L110 138 L110 112 L160 138 L160 112 L210 138 L210 112 L260 138 L260 112 L300 134 L300 150 Z', '#E8854A') + win +
      '<rect x="164" y="204" width="44" height="48" rx="3" fill="#8B5A2B"/>' + ci(200, 230, 2.6, '#F2C230') + line('M72 200 H152 M222 200 H288', 'rgba(0,0,0,.18)', 3));
    s += nest('b-recycle', 90, 206, 42) + nest('b-recycle', 238, 206, 42);
    if (pct >= 0.6) s += g(2.6, p('M74 96 L128 96 L138 114 L66 114 Z', '#3C6FB4') + line('M92 96 L88 114 M110 96 L112 114', '#BFD8F5', 2));
    /* băng chuyền */
    var items = ['#E0412F', '#2F62B0', '#F2C744'].map(function (c, k) { return '<rect class="fac-item" x="' + (318 + k * 52) + '" y="212" width="26" height="20" rx="4" fill="' + c + '" stroke="currentColor" stroke-width="2.4" style="animation-delay:' + (k * -1.1) + 's"/>'; }).join('');
    s += '<g class="fac-belt' + (run ? ' run' : '') + '"><rect x="300" y="232" width="172" height="16" rx="8" fill="#5E666F" stroke="currentColor" stroke-width="3"/>' +
      [318, 346, 374, 402, 430, 458].map(function (x) { return '<circle cx="' + x + '" cy="240" r="5" fill="#C8CDD3" stroke="currentColor" stroke-width="2"/>'; }).join('') + '</g>';
    s += '<g clip-path="url(#facbeltclip)">' + items + '</g>';
    /* bánh răng quay */
    var teeth = ''; for (i = 0; i < 8; i++) teeth += '<rect x="-6" y="-37" width="12" height="12" rx="2" fill="#7D8590" transform="rotate(' + i * 45 + ')"/>';
    s += '<g class="gear' + (run ? ' run' : '') + '" style="transform-origin:408px 112px"><g transform="translate(408 112)" stroke="currentColor" stroke-width="2.6">' + teeth + '<circle r="28" fill="#A9B0B8"/><circle r="9" fill="#5E666F"/></g></g>';
    /* Rô-bốt */
    s += A.character('robo', full ? 'wow' : 'happy').replace('<svg ', '<svg x="-2" y="168" width="66" height="88" ');
    return '<svg class="art factory-scene" viewBox="0 0 480 300" aria-hidden="true" style="filter:grayscale(' + (1 - pct).toFixed(2) + ')"><defs><clipPath id="facbeltclip"><rect x="300" y="200" width="172" height="46"/></clipPath></defs>' + s + '</svg>';
  };

  /* ================= BỨC TRANH KHU VƯỜN ĐỂ TÌM ĐỒ (800×560) ================= */
  /* Chỗ có thể giấu đồ: x, y = tâm; size = cỡ hình; easy = chỗ dễ thấy (luôn có trong mỗi lượt) */
  A.PAINT_SPOTS = [
    { x: 150, y: 122, size: 92 },                 /* trong tán cây */
    { x: 188, y: 330, size: 92 },                 /* dưới gốc cây */
    { x: 112, y: 432, size: 96, easy: true },     /* luống rau 1 */
    { x: 256, y: 452, size: 96 },                 /* luống rau 2 */
    { x: 352, y: 342, size: 92 },                 /* sau bụi cây */
    { x: 478, y: 298, size: 88 },                 /* trên hàng rào */
    { x: 508, y: 432, size: 90 },                 /* bên hồ, sau cây sậy */
    { x: 650, y: 190, size: 84 },                 /* cửa sổ chuồng */
    { x: 736, y: 468, size: 92 },                 /* vườn hoa */
    { x: 412, y: 462, size: 92 },                 /* trong giỏ */
    { x: 296, y: 258, size: 90, easy: true }      /* trên đồi */
  ];
  A.paintBack = function () {
    var s = '<defs><linearGradient id="pSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD3FF"/><stop offset="1" stop-color="#E6F7FF"/></linearGradient></defs>';
    s += '<rect width="800" height="560" rx="26" fill="url(#pSky)"/>';
    /* mặt trời */
    s += '<g class="p-sun" style="transform-origin:706px 82px"><circle cx="706" cy="82" r="62" fill="#FFF3B0" opacity=".7"/>' + ci(706, 82, 40, '#FFD84A', ' stroke="currentColor" stroke-width="3"') + '</g>';
    s += '<g fill="#FFFFFF" stroke="currentColor" stroke-width="3"><path d="M96 98 q-10 -34 28 -34 q14 -28 50 -8 q38 -6 38 24 q22 0 20 18 Z"/><path d="M420 78 q-8 -26 22 -26 q10 -22 38 -6 q30 -4 30 18 q16 0 14 14 Z"/><path d="M560 150 q-6 -18 14 -18 q8 -16 26 -4 q20 -2 20 12 q10 0 9 10 Z"/></g>';
    /* đồi xa, mặt đất */
    s += '<path d="M0 300 C120 214 260 232 380 282 C500 226 640 216 800 292 V340 H0 Z" fill="#C6EBA4" stroke="currentColor" stroke-width="3"/>';
    s += '<path d="M0 318 C220 290 560 296 800 322 V560 H0 Z" fill="#A5DA72" stroke="currentColor" stroke-width="3"/>';
    s += '<path d="M0 386 C200 360 600 362 800 398 V560 H0 Z" fill="#92CF5E" opacity=".9"/>';
    /* chuồng đỏ */
    s += g(3, '<rect x="560" y="196" width="180" height="108" fill="#E8574B"/>' + p('M544 202 L650 132 L756 202 Z', '#B8453B') + '<rect x="620" y="238" width="64" height="66" fill="#FFF3E0"/>' + line('M620 238 L684 304 M684 238 L620 304') + line('M560 226 H740 M560 256 H620 M684 256 H740', 'rgba(255,255,255,.3)', 3));
    /* tán cây to */
    s += g(3, '<path d="M70 190 L74 322 L118 322 L122 196 Z" fill="#8B5A2B"/>' + line('M92 230 L92 300 M104 212 L104 290', 'rgba(0,0,0,.2)', 3) +
      ci(52, 150, 46, '#4CAF50') + ci(140, 152, 50, '#43A047') + ci(96, 100, 56, '#57B95C') + ci(96, 160, 44, '#4CAF50'));
    /* hồ nước */
    s += g(3, el(612, 436, 116, 46, '#7FC8F0')) + '<g fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"><path d="M560 428 q12 -6 24 0 M640 446 q14 -6 28 0 M600 414 q10 -5 20 0"/></g>' + g(2.6, el(574, 440, 20, 8, '#4C9A3B') + el(662, 424, 15, 6, '#5DA34A') + ci(574, 436, 5, '#FF9EC4'));
    /* luống rau */
    s += g(3, p('M34 400 L338 400 L366 520 L8 520 Z', '#B07A44')) + '<g stroke="#8E5E2E" stroke-width="4" stroke-linecap="round" fill="none"><path d="M44 440 H330 M30 480 H350"/></g>';
    /* vườn hoa */
    s += '<g stroke="currentColor" stroke-width="3" stroke-linecap="round">' + [[694, 520, '#FF7BAC'], [726, 524, '#FFC928'], [758, 520, '#B58AFF'], [782, 526, '#FF8A24'], [706, 540, '#FFC928'], [744, 542, '#FF7BAC']].map(function (f) {
      return '<path d="M' + f[0] + ' ' + f[1] + ' V' + (f[1] + 26) + '" fill="none" stroke="#3E8530"/>' + petals(f[0], f[1], 5, 8, 7, 5, f[2], 0) + ci(f[0], f[1], 4.6, '#FFF3B0');
    }).join('') + '</g>';
    /* hàng rào */
    s += g(3, [0, 1, 2, 3, 4, 5].map(function (k) { return '<rect x="' + (394 + k * 30) + '" y="292" width="14" height="46" rx="4" fill="#E2B070"/>'; }).join('') + '<rect x="388" y="304" width="190" height="9" rx="4" fill="#D9A15C"/>');
    return s;
  };
  /* Lớp phía trước: che một phần đồ vật cho vui, nhưng vẫn thấy rõ hơn nửa hình */
  A.paintFront = function () {
    var sp = A.PAINT_SPOTS, s = '';
    s += g(3, ci(180, 150, 30, '#3FA044'));                                            /* lá che tán cây */
    s += '<g stroke="#3E8530" stroke-width="4" stroke-linecap="round" fill="none">' + [-24, -12, 0, 12, 24].map(function (d) { return '<path d="M' + (188 + d) + ' 378 q' + (d / 3) + ' -26 ' + (d / 2 + 4) + ' -34"/>'; }).join('') + '</g>';
    s += g(3, el(sp[2].x, sp[2].y + 44, 54, 22, '#8E5E2E'));                            /* đất luống 1 */
    s += g(3, el(sp[3].x, sp[3].y + 44, 54, 22, '#8E5E2E'));                            /* đất luống 2 */
    s += g(3, ci(318, 392, 32, '#3E9A48') + ci(354, 384, 38, '#43A047') + ci(390, 394, 30, '#3E9A48'));  /* bụi cây */
    s += g(3, '<rect x="388" y="318" width="190" height="9" rx="4" fill="#D9A15C"/>');   /* thanh ngang hàng rào phía trước */
    s += '<g stroke="#3E8530" stroke-width="4" stroke-linecap="round" fill="none">' + [488, 496, 504, 512, 520, 528].map(function (x, k) { return '<path d="M' + x + ' 478 q' + (k % 2 ? 4 : -4) + ' -34 ' + (k % 2 ? 8 : -8) + ' -56"/>'; }).join('') + '</g>';  /* sậy */
    s += '<g stroke="currentColor" stroke-width="3" fill="none"><circle cx="650" cy="190" r="34" stroke-width="5" stroke="#FFFFFF"/><path d="M650 156 V224 M616 190 H684" stroke="#FFFFFF" stroke-width="4"/></g>';  /* khung cửa sổ */
    s += '<g stroke="currentColor" stroke-width="3" stroke-linecap="round">' + [[704, 494, '#FF7BAC'], [736, 498, '#FFC928'], [768, 494, '#B58AFF']].map(function (f) {
      return petals(f[0], f[1], 5, 9, 8, 5.5, f[2], 10) + ci(f[0], f[1], 5, '#FFF3B0');
    }).join('') + '</g>';
    s += g(3, '<path d="M366 480 H458 L448 530 H376 Z" fill="#D9A15C"/>' + line('M372 496 H452 M376 512 H448 M392 482 L396 528 M412 482 V528 M432 482 L428 528', 'rgba(0,0,0,.22)', 2.4));  /* giỏ */
    return s;
  };
})();
