/* ECOCRAYON – hình minh họa SVG vẽ tay bằng code. */
(function () {
  var A = EC.art = {};
  var INK = 'currentColor';

  function svg(vb, inner, cls, label) {
    var a = label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg class="art ' + (cls || '') + '" viewBox="' + vb + '"' + a + '>' + inner + '</svg>';
  }
  function g(sw, inner) {
    return '<g stroke="' + INK + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round">' + inner + '</g>';
  }
  function el(cx, cy, rx, ry, fill, rot, extra) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + (extra || '') + '/>';
  }
  function ci(cx, cy, r, fill, extra) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function p(d, fill, extra) { return '<path d="' + d + '" fill="' + (fill || 'none') + '"' + (extra || '') + '/>'; }
  function line(d, color, w) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '"' + (w ? ' stroke-width="' + w + '"' : '') + '/>'; }
  A.svg = svg;
  /* Cho các file hình khác (art2.js) dùng chung bút vẽ và kho hình. */
  A.h = { svg: svg, g: g, el: el, ci: ci, p: p, line: line };
  A.EXTRA = {};

  /* ---------- Nguyên liệu (120×120) ---------- */
  var ING = {
    den: function () {
      return g(3,
        el(34, 24, 10, 20, '#5DA34A', -35) + el(62, 18, 10, 19, '#4C9A3B') + el(89, 26, 10, 19, '#5DA34A', 35) +
        line('M57 50 Q46 38 37 27', '#B8336A', 3) + line('M60 50 L62 20', '#B8336A', 3) + line('M63 50 Q74 38 86 28', '#B8336A', 3) +
        p('M60 46 C88 46 100 66 95 84 C90 100 74 106 62 108 L58 108 C46 106 30 100 25 84 C20 66 32 46 60 46 Z', '#B8336A') +
        line('M60 108 Q63 114 57 119') +
        line('M40 64 Q35 76 40 90', '#E57AA6', 4) + line('M72 60 Q80 66 81 76', '#8E2150', 2.5));
    },
    nghe: function () {
      return g(3,
        p('M86 8 C106 30 104 60 88 76 C76 56 74 30 86 8 Z', '#6AA84F') + line('M86 12 Q86 44 88 74', '#3E7A2E', 2) +
        p('M44 66 C38 50 46 40 55 43 C62 46 61 57 57 63 Z', '#C98A3A') +
        p('M78 70 C80 55 92 50 97 58 C100 65 93 71 86 73 Z', '#C98A3A') +
        p('M18 82 C16 68 32 61 46 64 C58 58 74 60 82 70 C96 68 106 78 100 90 C96 100 80 100 70 96 C58 104 40 104 30 98 C20 96 15 89 18 82 Z', '#C98A3A') +
        line('M38 70 Q35 84 39 97', '#8C5A22', 2) + line('M62 66 Q59 82 63 99', '#8C5A22', 2) + line('M84 73 Q82 84 85 95', '#8C5A22', 2) +
        ci(24, 100, 14, '#C98A3A') + ci(24, 100, 9.5, '#F2A516', ' stroke="none"') + ci(24, 100, 4, '#F7C548', ' stroke="none"'));
    },
    'la-dua': function () {
      var tips = [[14, 34], [34, 10], [60, 4], [88, 12], [108, 36]], fills = ['#3E8530', '#5DA34A', '#4C9A3B', '#6CB04F', '#3E8530'], out = '';
      tips.forEach(function (t, i) {
        var bx = 60, by = 110, mx = (bx + t[0]) / 2, my = (by + t[1]) / 2;
        out += p('M' + (bx - 5) + ' ' + by + ' Q' + (mx - 9) + ' ' + my + ' ' + t[0] + ' ' + t[1] + ' Q' + (mx + 9) + ' ' + my + ' ' + (bx + 5) + ' ' + by + ' Z', fills[i]);
        out += line('M' + bx + ' ' + (by - 4) + ' Q' + mx + ' ' + my + ' ' + t[0] + ' ' + t[1], '#2E6B24', 1.6);
      });
      return g(2.6, out + '<rect x="49" y="94" width="22" height="9" rx="3" fill="#D9BC8C"/>' + line('M54 94 L54 103') + line('M66 94 L66 103'));
    },
    'dau-biec': function () {
      return g(3,
        line('M4 110 C30 90 40 104 60 94 C80 84 96 102 116 88', '#4C9A3B', 3.5) +
        el(26, 90, 7, 13, '#6CB04F', -50) + el(94, 98, 7, 13, '#6CB04F', 50) + el(110, 80, 6, 11, '#5DA34A', 20) +
        p('M54 92 L60 102 L66 92 Z', '#4C9A3B') +
        el(47, 89, 9, 6, '#4C7BD0') + el(73, 89, 9, 6, '#4C7BD0') +
        p('M60 14 C90 14 104 38 99 62 C95 82 74 92 60 92 C46 92 25 82 21 62 C16 38 30 14 60 14 Z', '#2F62B0') +
        line('M60 26 Q57 40 59 48', '#1F4A8C', 2) + line('M40 34 Q48 44 52 52', '#1F4A8C', 2) + line('M80 34 Q72 44 68 52', '#1F4A8C', 2) +
        line('M30 56 Q42 58 50 62', '#1F4A8C', 2) + line('M90 56 Q78 58 70 62', '#1F4A8C', 2) +
        p('M60 46 C71 52 71 72 60 82 C49 72 49 52 60 46 Z', '#F6EBC0') + p('M60 54 C65 60 65 70 60 76 C55 70 55 60 60 54 Z', '#F2C744', ' stroke="none"'));
    },
    'bap-cai': function () {
      return g(3,
        ci(60, 66, 46, '#6E3C8F') +
        p('M16 72 C10 42 30 18 55 18 C40 30 30 52 34 80 Z', '#8A55AA') +
        p('M104 72 C110 42 90 18 65 18 C80 30 90 52 86 80 Z', '#8A55AA') +
        ci(60, 68, 30, '#7B479D') +
        line('M38 62 Q60 38 82 62', '#4E2468', 2.5) +
        line('M60 108 Q56 84 60 44', '#DCC6EC', 2.5) + line('M58 104 Q40 86 30 60', '#DCC6EC', 2) + line('M62 104 Q80 86 90 60', '#DCC6EC', 2) +
        line('M24 70 Q20 54 26 42', '#DCC6EC', 2) + line('M96 70 Q100 54 94 42', '#DCC6EC', 2));
    },
    'ca-rot': function () {
      return g(3,
        el(50, 22, 7, 18, '#4C9A3B', -22) + el(62, 16, 7, 19, '#5DA34A') + el(75, 23, 7, 18, '#4C9A3B', 22) +
        p('M38 34 C50 30 72 30 84 34 C86 44 74 80 63 112 C61 117 58 117 56 112 C44 80 34 44 38 34 Z', '#E2702A') +
        line('M46 50 l11 2', '#A8501A', 2.5) + line('M76 60 l-11 2', '#A8501A', 2.5) + line('M50 78 l9 2', '#A8501A', 2.5) + line('M70 92 l-7 1', '#A8501A', 2.5) +
        line('M47 42 Q50 62 57 86', '#F5A06A', 3));
    },
    /* Than tre: hai cây tre xanh và đống than đen */
    than: function () {
      return g(3,
        '<rect x="20" y="14" width="17" height="82" rx="6" fill="#7DB85A"/>' + line('M20 38 H37', '#4C8A33', 2.6) + line('M20 66 H37', '#4C8A33', 2.6) +
        '<rect x="46" y="4" width="17" height="92" rx="6" fill="#8CC66A"/>' + line('M46 28 H63', '#4C8A33', 2.6) + line('M46 54 H63', '#4C8A33', 2.6) + line('M46 78 H63', '#4C8A33', 2.6) +
        el(80, 22, 17, 6.5, '#5DA34A', -28) + el(84, 46, 15, 6, '#4C9A3B', -14) + el(10, 28, 12, 5, '#5DA34A', 28) +
        p('M12 108 C9 92 24 84 40 88 C52 80 72 82 80 92 C96 90 110 98 106 109 C102 117 18 117 12 108 Z', '#2E2E38') +
        line('M24 100 Q30 94 40 96', '#9A9AB0', 3) + line('M62 96 Q70 91 78 96', '#9A9AB0', 3) + line('M86 104 Q92 100 98 104', '#9A9AB0', 2.6));
    }
  };
  A.ingredient = function (id, cls, label) { return svg('0 0 120 120', ING[id](), 'ing ' + (cls || ''), label); };
  A.ingInner = function (id) { return ING[id](); };

  /* ---------- Đồ vật trong tự nhiên (64×64) ---------- */
  var NAT = {
    tomato: function () { return g(2.6, ci(32, 36, 20, '#E0412F') + p('M21 20 L28 21 L32 13 L36 21 L43 20 L37 25 L32 23 L27 25 Z', '#4C9A3B') + line('M21 33 Q21 27 26 25', '#F7A08F', 3)); },
    strawberry: function () {
      var seeds = [[26, 32], [38, 32], [32, 40], [24, 42], [40, 42], [32, 49]].map(function (s) { return el(s[0], s[1], 1.4, 2.2, '#F4D35E', 0, ' stroke="none"'); }).join('');
      return g(2.6, p('M32 57 C18 49 11 35 15 27 C19 20 27 22 32 24 C37 22 45 20 49 27 C53 35 46 49 32 57 Z', '#E0413F') + seeds + p('M19 23 L25 15 L32 21 L39 15 L45 23 L32 27 Z', '#4C9A3B'));
    },
    chili: function () { return g(2.6, p('M12 18 C20 15 24 21 26 29 C30 43 40 52 55 56 C41 61 22 53 16 37 C13 29 12 23 12 18 Z', '#D7263D') + line('M12 18 Q9 11 14 6', '#3E8530', 3.5) + line('M20 26 Q22 36 28 42', '#F27B8A', 2.5)); },
    watermelon: function () {
      var seeds = [[22, 34], [32, 40], [42, 34], [27, 44], [37, 44]].map(function (s) { return el(s[0], s[1], 1.6, 2.6, '#2B2722', 0, ' stroke="none"'); }).join('');
      return g(2.6, p('M6 24 A26 26 0 0 0 58 24 Z', '#4C9A3B') + p('M11 24 A21 21 0 0 0 53 24 Z', '#EF5A6F', ' stroke="none"') + seeds);
    },
    banana: function () { return g(2.6, p('M10 16 C14 40 31 52 53 48 C57 47 59 44 55 42 C37 42 23 32 18 15 C17 11 11 11 10 16 Z', '#F2CF3A') + line('M16 22 Q24 38 40 44', '#C9A21E', 2) + ci(54, 45, 2, '#5A4A1A', ' stroke="none"')); },
    corn: function () {
      var k = ''; for (var y = 14; y <= 46; y += 8) k += line('M24 ' + y + ' L44 ' + y, '#C99A1A', 1.6);
      return g(2.6, el(34, 30, 11, 22, '#F4C430') + k + line('M30 10 L30 52', '#C99A1A', 1.6) + line('M38 10 L38 52', '#C99A1A', 1.6) +
        p('M22 28 C15 42 19 56 31 60 C26 50 26 40 30 33 Z', '#6CB04F') + p('M46 28 C53 42 49 56 37 60 C42 50 42 40 38 33 Z', '#5DA34A'));
    },
    sunflower: function () {
      var pet = ''; for (var i = 0; i < 12; i++) { var a = i * 30, r = a * Math.PI / 180; pet += el((32 + 14 * Math.cos(r)).toFixed(1), (26 + 14 * Math.sin(r)).toFixed(1), 4.5, 8, '#F4C430', a + 90); }
      return g(2.2, line('M32 36 L32 62', '#3E8530', 3) + el(42, 52, 4, 8, '#5DA34A', 50) + pet + ci(32, 26, 9, '#7A4A1E'));
    },
    mango: function () { return g(2.6, p('M17 41 C11 24 26 10 42 14 C56 18 58 38 46 50 C36 60 21 55 17 41 Z', '#F6B32B') + line('M38 14 Q40 8 44 6', '#6B4A1E', 3) + el(50, 9, 4, 8, '#4C9A3B', 60) + line('M24 32 Q26 22 34 19', '#FBD56E', 3)); },
    cucumber: function () {
      var bumps = [[20, 42], [28, 36], [36, 30], [44, 24], [24, 47], [33, 41], [41, 35], [50, 28], [14, 46]].map(function (d) { return ci(d[0], d[1], 1.1, '#B9E294', ' stroke="none"'); }).join('');
      return g(2.4,
        p('M6 47 C4 41 9 36 16 31 C28 22 43 13 53 12 C59 11 62 16 60 21 C58 27 49 34 39 41 C29 48 17 55 11 53 C8 52 6 50 6 47 Z', '#4A9A3A') +
        line('M12 45 C23 37 37 27 53 17', '#8CCB62', 3.2) + line('M16 51 C27 44 42 33 57 23', '#2F6F26', 1.8) + line('M13 40 C20 34 27 30 35 26', '#2F6F26', 1.6) +
        bumps + ci(9, 49, 2.6, '#CFDB74') + p('M55 12 L59 6 L63 8 L61 14 Z', '#6B8F3A') +
        ci(49, 50, 9.5, '#3B8C30') + ci(49, 50, 7.2, '#E2F2BE') + ci(49, 50, 3.8, '#C6E19A', ' stroke="none"') +
        [0, 60, 120, 180, 240, 300].map(function (a) { var r = a * Math.PI / 180; return el(49 + 5 * Math.cos(r), 50 + 5 * Math.sin(r), 1.2, 0.8, '#F8F4D0', a, ' stroke="none"'); }).join(''));
    },
    broccoli: function () { return g(2.6, p('M28 34 L26 58 L38 58 L36 34 Z', '#8CC66A') + ci(20, 28, 10, '#3E8530') + ci(44, 28, 10, '#3E8530') + ci(32, 20, 11, '#4C9A3B') + ci(32, 33, 9, '#3E8530')); },
    leaf: function () { return g(2.6, p('M10 54 C10 28 28 10 54 10 C54 36 36 54 10 54 Z', '#4C9A3B') + line('M10 54 L44 20', '#2E6B24', 2) + line('M22 42 L22 30', '#2E6B24', 1.8) + line('M30 34 L40 34', '#2E6B24', 1.8)); },
    lime: function () { return g(2.6, el(46, 14, 5, 10, '#4C9A3B', 50) + ci(30, 36, 19, '#6DB33F') + ci(30, 36, 2, '#3E7A2E', ' stroke="none"') + line('M18 30 Q20 22 27 20', '#B5DE8E', 3)); },
    coal: function () { return g(2.6, p('M8 46 C6 32 16 22 29 24 C36 15 51 20 53 32 C60 40 55 53 44 55 L19 55 C13 55 9 51 8 46 Z', '#2E2E38') + line('M16 36 L26 30 L34 36', '#8A8AA0', 2) + line('M34 36 L44 30 L50 38', '#8A8AA0', 2) + line('M20 46 Q28 42 36 46', '#8A8AA0', 2) + line('M18 30 Q22 27 26 28', '#C9C9D8', 2.4)); },
    crow: function () { return g(2.6, p('M14 38 L2 30 L4 46 Z', '#2E2E38') + el(30, 38, 19, 13, '#2E2E38') + ci(46, 25, 10, '#2E2E38') + p('M54 22 L63 27 L54 31 Z', '#F2A516') + p('M18 38 Q30 26 42 38 Q30 47 18 38 Z', '#4A4A5C') + line('M26 51 L24 59 M34 51 L36 59', '#F2A516', 2.4) + ci(48, 23, 2.8, '#FFFFFF') + ci(48.6, 23.2, 1.2, '#2B2722', ' stroke="none"')); },
    blackboard: function () { return g(2.6, '<rect x="7" y="10" width="50" height="38" rx="3" fill="#2B2B33"/>' + '<rect x="5" y="8" width="54" height="42" rx="4" fill="none" stroke="#B5864A" stroke-width="4"/>' + line('M13 21 Q17 14 21 21 T29 21', '#FFFFFF', 2) + line('M13 33 H40', '#FFFFFF', 2) + ci(47, 30, 3.2, '#F2C230', ' stroke="none"') + '<rect x="10" y="51" width="44" height="5" rx="2" fill="#B5864A"/>' + '<rect x="38" y="47" width="10" height="4" rx="2" fill="#FFFFFF"/>'); },
    bamboo: function () { return g(2.6, '<rect x="18" y="6" width="12" height="52" rx="4" fill="#7DB85A"/>' + line('M18 22 H30', '#4C8A33', 2) + line('M18 40 H30', '#4C8A33', 2) + '<rect x="36" y="2" width="12" height="56" rx="4" fill="#8CC66A"/>' + line('M36 18 H48', '#4C8A33', 2) + line('M36 34 H48', '#4C8A33', 2) + line('M36 48 H48', '#4C8A33', 2) + el(52, 14, 10, 4, '#5DA34A', -25) + el(10, 20, 8, 3.5, '#5DA34A', 25)); },
    sky: function () { return g(2.6, '<rect x="6" y="10" width="52" height="44" rx="10" fill="#5B9BD5"/>' + p('M16 40 C11 40 11 31 18 31 C18 24 27 22 31 27 C33 20 44 20 45 29 C52 29 53 40 46 40 Z', '#FFFFFF')); },
    wave: function () { return g(2.6, p('M6 30 C14 21 23 21 31 30 C39 39 47 39 58 29 L58 56 L6 56 Z', '#2F62B0') + line('M10 40 C18 33 26 34 32 41', '#A9C7F0', 2.5)); },
    eggplant: function () { return g(2.6, p('M41 18 C53 24 55 41 47 51 C39 61 22 59 16 51 C10 42 16 34 26 30 C32 28 35 20 41 18 Z', '#5B2C83') + p('M36 14 L45 11 L50 20 L41 23 Z', '#4C9A3B') + line('M24 40 Q28 36 32 36', '#9C78C2', 2.5)); },
    grapes: function () {
      var pts = [[22, 24], [34, 24], [46, 24], [28, 35], [40, 35], [34, 46], [22, 35], [46, 35]].slice(0, 7);
      return g(2.4, line('M34 18 Q34 10 40 6', '#6B4A1E', 3) + el(44, 10, 5, 8, '#4C9A3B', 60) + pts.map(function (q) { return ci(q[0], q[1], 7, '#6E3C8F'); }).join('') + ci(34, 56, 7, '#6E3C8F'));
    },
    sweetpotato: function () { return g(2.6, line('M10 38 Q4 40 3 46', null, 2) + line('M54 38 Q60 34 62 28', null, 2) + p('M10 36 C12 24 28 18 42 22 C54 26 58 36 52 44 C44 52 22 52 14 46 C10 44 9 40 10 36 Z', '#7B3F8C') + line('M24 30 l3 2', '#C79AD8', 2) + line('M38 40 l3 2', '#C79AD8', 2)); },
    orange: function () { return g(2.6, el(42, 14, 5, 9, '#4C9A3B', 60) + ci(30, 36, 20, '#F08A24') + [[24, 30], [36, 42], [30, 46], [40, 32]].map(function (d) { return ci(d[0], d[1], 1.2, '#C2611A', ' stroke="none"'); }).join('') + line('M18 30 Q20 22 27 19', '#F9C08A', 3)); },
    pumpkin: function () { return g(2.6, line('M32 22 Q31 14 36 10', '#6B4A1E', 4) + el(20, 38, 13, 17, '#E57A26') + el(44, 38, 13, 17, '#E57A26') + el(32, 38, 12, 19, '#F08A3A')); }
  };

  /* ---------- Rác (64×64) ---------- */
  var WASTE = {
    bao: function () { return g(2.4, p('M10 14 L50 10 L54 52 L14 56 Z', '#F3EFE4') + '<rect x="17" y="18" width="16" height="10" fill="#9DB4CF" transform="rotate(-5 25 23)"/>' + line('M37 18 L47 17', null, 2) + line('M37 24 L47 23', null, 2) + line('M18 34 L48 31', null, 2) + line('M18 40 L48 37', null, 2) + line('M18 46 L40 44', null, 2)); },
    carton: function () { return g(2.6, p('M10 26 L42 26 L42 56 L10 56 Z', '#C99A5B') + p('M42 26 L54 18 L54 48 L42 56 Z', '#B3864A') + p('M10 26 L22 18 L54 18 L42 26 Z', '#DDB57A') + line('M18 38 L34 38', '#8A6334', 2) + p('M10 26 L4 16 L22 18 Z', '#DDB57A')); },
    vo: function () { return g(2.6, '<rect x="14" y="8" width="38" height="48" rx="3" fill="#6FA8DC"/>' + '<rect x="22" y="18" width="22" height="10" rx="2" fill="#FFFFFF"/>' + [14, 22, 30, 38, 46].map(function (y) { return ci(14, y, 2.4, '#F3EFE4'); }).join('')); },
    loigiay: function () { return g(2.6, '<rect x="16" y="16" width="32" height="38" fill="#C8A06A"/>' + el(32, 54, 16, 6, '#C8A06A') + el(32, 16, 16, 6, '#DDBB86') + el(32, 16, 8, 3, '#6E5230')); },
    chainhua: function () { return g(2.6, p('M24 22 L24 16 L40 16 L40 22 C48 26 48 32 48 36 L48 54 C48 57 46 58 44 58 L20 58 C18 58 16 57 16 54 L16 36 C16 32 16 26 24 22 Z', '#BFE3F2') + '<rect x="25" y="8" width="14" height="8" rx="2" fill="#2F62B0"/>' + '<rect x="16" y="36" width="32" height="10" fill="#7FC36B"/>' + line('M21 26 L21 33', '#FFFFFF', 2.5)); },
    nap: function () { return g(2.6, '<rect x="14" y="22" width="36" height="20" rx="4" fill="#E0412F"/>' + el(32, 22, 18, 6, '#F06A55') + [20, 26, 32, 38, 44].map(function (x) { return line('M' + x + ' 30 L' + x + ' 40', '#9C2A1E', 1.6); }).join('')); },
    hopsua: function () { return g(2.6, p('M14 18 L50 18 L45 56 L19 56 Z', '#FFFFFF') + '<rect x="17" y="30" width="30" height="10" fill="#F2A0A0" stroke="none"/>' + el(32, 18, 18, 4, '#E9E2D2')); },
    daugoi: function () { return g(2.6, '<rect x="18" y="20" width="28" height="38" rx="7" fill="#9C6ADE"/>' + '<rect x="26" y="12" width="12" height="9" fill="#F3EFE4"/>' + line('M32 12 L32 6 L42 6', null, 3) + '<rect x="23" y="32" width="18" height="12" rx="2" fill="#F3EFE4"/>'); },
    lon: function () { return g(2.6, '<rect x="18" y="12" width="28" height="44" rx="5" fill="#D7263D"/>' + el(32, 12, 14, 4, '#C8CDD3') + line('M30 12 L36 10', null, 2) + line('M22 26 C28 30 36 22 42 26', '#FFFFFF', 3)); },
    hopca: function () { return g(2.6, '<rect x="10" y="22" width="44" height="26" rx="4" fill="#A9B0B8"/>' + el(32, 22, 22, 5, '#C8CDD3') + '<rect x="10" y="29" width="44" height="12" fill="#F2A516"/>' + p('M22 35 C26 31 34 31 38 35 C34 39 26 39 22 35 Z M38 35 L43 32 L43 38 Z', '#2F62B0', ' stroke-width="1.6"')); },
    napkl: function () {
      var pts = []; for (var i = 0; i < 21; i++) { var r = i % 2 ? 17 : 21, a = i / 21 * Math.PI * 2; pts.push((32 + r * Math.cos(a)).toFixed(1) + ',' + (32 + r * Math.sin(a)).toFixed(1)); }
      return g(2.4, '<polygon points="' + pts.join(' ') + '" fill="#B8BEC6"/>' + ci(32, 32, 12, '#D5DADF'));
    },
    khanban: function () { return g(2.6, p('M10 20 L24 12 L34 18 L52 14 L54 34 L48 52 L34 48 L18 54 L12 40 Z', '#F8F6F0') + line('M24 12 L28 30 L18 54', '#C9C4B8', 2) + line('M52 14 L36 32 L48 52', '#C9C4B8', 2) + el(26, 38, 7, 5, '#B98A4A', 0, ' stroke="none"') + el(43, 26, 4, 3, '#D4552F', 0, ' stroke="none"')); },
    vochuoi: function () { return g(2.6, p('M32 30 C22 34 12 46 10 56 C18 50 24 44 30 40 Z', '#F2CF3A') + p('M32 30 C42 34 52 46 54 56 C46 50 40 44 34 40 Z', '#F2CF3A') + p('M28 30 C26 40 28 52 32 58 C36 52 38 40 36 30 Z', '#FFF2B0') + p('M27 32 C27 22 30 14 32 8 C34 14 37 22 37 32 Z', '#F2CF3A') + '<rect x="30" y="4" width="4" height="6" fill="#5A4A1A"/>'); },
    loitao: function () { return g(2.6, p('M20 14 C28 18 36 18 44 14 C46 20 40 26 38 32 C40 38 46 44 44 50 C36 46 28 46 20 50 C18 44 24 38 26 32 C24 26 18 20 20 14 Z', '#FFF4D6') + p('M20 14 C28 18 36 18 44 14 C40 9 24 9 20 14 Z', '#E0412F') + p('M20 50 C28 46 36 46 44 50 C40 56 24 56 20 50 Z', '#E0412F') + el(30, 31, 1.8, 3, '#5A3A1A', 0, ' stroke="none"') + el(34, 33, 1.8, 3, '#5A3A1A', 0, ' stroke="none"') + line('M32 10 L33 4', null, 3)); },
    votrung: function () { return g(2.6, p('M12 32 L18 26 L23 33 L29 25 L35 33 L41 26 L46 33 L52 28 C54 46 44 56 32 56 C20 56 10 46 12 32 Z', '#F8EEDC') + line('M20 44 Q28 48 36 46', '#E2D2B4', 2.5)); },
    lakho: function () { return g(2.6, p('M8 50 C10 26 28 10 54 8 C54 34 36 52 8 50 Z', '#C98A3A') + line('M8 50 L42 18', '#7A4E1E', 2) + line('M20 40 L18 28', '#7A4E1E', 1.6) + line('M28 32 L40 34', '#7A4E1E', 1.6)); },
    raucu: function () { return g(2.6, p('M8 40 C18 30 30 34 34 42 C26 40 18 42 12 48 Z', '#E2702A') + p('M30 50 C36 38 48 36 56 42 C48 44 42 48 38 56 Z', '#F08A3A') + p('M22 20 C30 14 40 18 42 26 C34 24 28 26 24 30 Z', '#E57A26') + line('M44 14 L48 6', '#3E8530', 3) + line('M48 16 L54 10', '#3E8530', 3)); }
  };

  /* ---------- Huy hiệu, bộ sản phẩm (64×64) ---------- */
  var BADGE = {
    'b-rainbow': function () { return '<g fill="none" stroke-linecap="round" stroke-width="5">' + ['#B8336A', '#E2702A', '#E3A21A', '#4C9A3B', '#2F62B0', '#6E3C8F'].map(function (c, i) { var r = 26 - i * 4; return '<path d="M' + (32 - r) + ' 46 A' + r + ' ' + r + ' 0 0 1 ' + (32 + r) + ' 46" stroke="' + c + '"/>'; }).join('') + '</g>'; },
    'b-cards': function () { return g(2.6, '<rect x="10" y="14" width="24" height="34" rx="4" fill="#E3A21A" transform="rotate(-12 22 31)"/>' + '<rect x="30" y="14" width="24" height="34" rx="4" fill="#F7F1E3" transform="rotate(10 42 31)"/>' + ci(42, 31, 6, '#B8336A')); },
    'b-bin': function () { return g(2.6, '<rect x="14" y="14" width="36" height="7" rx="2" fill="#4C9A3B"/>' + p('M17 21 H47 L44 54 H20 Z', '#6CB04F') + line('M27 28 L27 48', null, 2) + line('M37 28 L37 48', null, 2)); },
    'b-quiz': function () { return g(2.6, p('M10 14 H54 V42 H30 L20 52 V42 H10 Z', '#2F62B0') + '<text x="32" y="36" text-anchor="middle" font-size="22" font-weight="700" fill="#FFFFFF" stroke="none" font-family="Mali, sans-serif">?</text>'); },
    'b-bowl': function () { return g(2.6, p('M8 30 H56 C56 46 46 54 32 54 C18 54 8 46 8 30 Z', '#F7F1E3') + el(32, 30, 24, 6, '#5C9A3A') + line('M24 30 Q30 26 36 30 Q40 33 44 30', '#E3A21A', 2.5)); },
    'b-beaker': function () { return g(2.6, p('M24 8 H40 M27 8 V24 L12 52 C10 56 12 58 16 58 H48 C52 58 54 56 52 52 L37 24 V8', '#F7F1E3') + p('M18 42 H46 L52 52 C54 56 52 58 48 58 H16 C12 58 10 56 12 52 Z', '#8A4DB0')); },
    'b-crayon': function () { return g(2.6, '<g transform="rotate(35 32 32)"><path d="M26 10 L32 0 L38 10 Z" fill="#B8336A"/><rect x="26" y="10" width="12" height="46" rx="2" fill="#B8336A"/><rect x="26" y="20" width="12" height="26" fill="#DCC29A"/></g>'); },
    'b-story': function () { return g(2.6, p('M32 18 C24 12 14 12 8 14 V50 C14 48 24 48 32 54 Z', '#F7F1E3') + p('M32 18 C40 12 50 12 56 14 V50 C50 48 40 48 32 54 Z', '#F7F1E3') + line('M14 24 L26 26', null, 2) + line('M14 32 L26 34', null, 2) + line('M38 26 L50 24', null, 2)); },
    'b-wave': function () { return g(2.6, p('M6 34 C14 26 22 26 30 34 C38 42 46 42 58 33 L58 56 L6 56 Z', '#2F62B0') + p('M32 26 C26 18 16 22 20 30 C22 34 32 40 32 40 C32 40 42 34 44 30 C48 22 38 18 32 26 Z', '#E0413F')); },
    'b-leaf': function () { return NAT.leaf(); },
    'b-star': function () { var pts = []; for (var i = 0; i < 10; i++) { var r = i % 2 ? 11 : 25, a = -Math.PI / 2 + i * Math.PI / 5; pts.push((32 + r * Math.cos(a)).toFixed(1) + ',' + (33 + r * Math.sin(a)).toFixed(1)); } return g(2.6, '<polygon points="' + pts.join(' ') + '" fill="#E3A21A"/>'); },
    'b-recycle': function () { return '<g fill="none" stroke="#4C9A3B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M22 18 A18 18 0 0 1 48 22"/><path d="M50 34 A18 18 0 0 1 34 52"/><path d="M22 48 A18 18 0 0 1 14 26"/><path d="M42 14 L49 22 L40 26"/><path d="M42 52 L33 52 L36 44"/><path d="M10 34 L14 25 L22 30"/></g>'; },
    'k-crayon': function () { return g(2.4, ['#B8336A', '#E3A21A', '#4C9A3B'].map(function (c, i) { var x = 14 + i * 14; return '<path d="M' + x + ' 18 L' + (x + 5) + ' 6 L' + (x + 10) + ' 18 Z" fill="' + c + '"/><rect x="' + x + '" y="18" width="10" height="40" rx="2" fill="' + c + '"/><rect x="' + x + '" y="28" width="10" height="20" fill="#DCC29A"/>'; }).join('')); },
    'k-box': function () { return WASTE.carton(); },
    'k-book': function () { return g(2.6, '<rect x="12" y="8" width="40" height="50" rx="3" fill="#F7F1E3"/>' + ci(32, 28, 10, '#E3A21A') + el(26, 44, 6, 4, '#4C9A3B', -20) + line('M18 8 L18 58', null, 2)); },
    'k-card': function () { return g(2.6, '<rect x="14" y="6" width="36" height="52" rx="5" fill="#F7F1E3"/>' + '<rect x="14" y="6" width="36" height="14" rx="5" fill="#E3A21A"/>' + ci(32, 36, 8, '#C98A3A') + line('M22 50 L42 50', null, 2)); },
    'k-qr': function () { return g(2, '<rect x="8" y="8" width="48" height="48" rx="4" fill="#FFFFFF"/>' + '<rect x="13" y="13" width="14" height="14" fill="#2B2722"/><rect x="37" y="13" width="14" height="14" fill="#2B2722"/><rect x="13" y="37" width="14" height="14" fill="#2B2722"/><rect x="37" y="37" width="6" height="6" fill="#2B2722" stroke="none"/><rect x="45" y="45" width="6" height="6" fill="#2B2722" stroke="none"/><rect x="31" y="31" width="4" height="4" fill="#2B2722" stroke="none"/>'); },
    'k-bag': function () { return g(2.6, p('M8 22 H56 V50 C56 54 54 56 50 56 H14 C10 56 8 54 8 50 Z', '#8FB6C9') + line('M8 34 H56', null, 2) + [18, 28, 38, 48].map(function (x) { return line('M' + x + ' 34 V56', null, 1.6); }).join('') + line('M56 30 C62 30 62 40 56 40', '#B8336A', 3)); }
  };

  A.thing = function (id, cls, label) {
    if (id.indexOf('ing-') === 0) return A.ingredient(id.slice(4), cls, label);
    var f = NAT[id] || WASTE[id] || BADGE[id] || A.EXTRA[id];
    if (!f) return '';
    return svg('0 0 64 64', f(), 'thing ' + (cls || ''), label);
  };
  A.has = function (id) { id = String(id || ''); return id.indexOf('ing-') === 0 ? !!ING[id.slice(4)] : !!(NAT[id] || WASTE[id] || BADGE[id] || A.EXTRA[id]); };
  /* Phần ruột của một hình (không có thẻ <svg> ngoài) để lồng vào hình lớn hơn. */
  A.innerOf = function (id) {
    id = String(id || '');
    if (id.indexOf('ing-') === 0) return ING[id.slice(4)] ? { vb: '0 0 120 120', inner: ING[id.slice(4)]() } : null;
    var f = NAT[id] || WASTE[id] || BADGE[id] || A.EXTRA[id];
    return f ? { vb: '0 0 64 64', inner: f() } : null;
  };
  A.ids = function () { return Object.keys(NAT).concat(Object.keys(WASTE), Object.keys(BADGE), Object.keys(A.EXTRA), Object.keys(ING).map(function (k) { return 'ing-' + k; })); };

  /* ---------- Thùng rác (100×110) ---------- */
  A.bin = function (b) {
    var icon = { giay: 'bao', nhua: 'chainhua', kimloai: 'lon', huuco: 'vochuoi' }[b.id];
    return svg('0 0 100 110', g(3,
      '<rect x="40" y="2" width="20" height="9" rx="3" fill="' + b.color + '"/>' +
      '<rect x="6" y="10" width="88" height="14" rx="5" fill="' + b.color + '"/>' +
      p('M12 24 H88 L81 106 H19 Z', b.color) +
      line('M30 32 L32 98', 'rgba(0,0,0,.18)', 3) + line('M70 32 L68 98', 'rgba(0,0,0,.18)', 3) +
      ci(50, 62, 24, '#FFFDF7')) +
      '<svg x="30" y="42" width="40" height="40" viewBox="0 0 64 64">' + WASTE[icon]() + '</svg>', 'bin');
  };

  /* ---------- Bút sáp (40×170) ---------- */
  A.crayonShape = function (hex) {
    return g(2.6,
      p('M7 42 L17 8 Q20 2 23 8 L33 42 Z', hex) +
      '<rect x="5" y="40" width="30" height="128" rx="5" fill="' + hex + '"/>' +
      '<rect x="5" y="66" width="30" height="78" fill="#DCC29A"/>' +
      '<rect x="5" y="72" width="30" height="5" fill="' + hex + '" stroke="none"/><rect x="5" y="133" width="30" height="5" fill="' + hex + '" stroke="none"/>' +
      line('M12 46 L12 162', 'rgba(255,255,255,.35)', 3));
  };
  A.crayon = function (hex, cls, label) { return svg('0 0 40 170', A.crayonShape(hex), 'crayon ' + (cls || ''), label); };

  A.logo = function () {
    return svg('0 0 40 40', g(2.4,
      p('M20 10 C22 4 30 1 36 3 C34 9 28 12 20 10 Z', '#6CB04F') +
      p('M10 38 L10 22 L18 9 Q20 6 22 9 L30 22 L30 38 Z', '#4C9A3B') +
      '<rect x="10" y="24" width="20" height="10" fill="#DCC29A"/>'), 'logo');
  };

  /* ---------- Linh vật Bé Sáp (120×160) ---------- */
  A.mascot = function (mood, cls, vb) { return svg(vb || '0 0 120 160', A.mascotInner(mood), 'mascot ' + (cls || '')); };
  A.mascotInner = function (mood) {
    var mouth = {
      happy: line('M53 99 Q60 106 67 99'),
      wow: el(60, 101, 4, 5, '#7A2E2E'),
      sad: line('M54 103 Q60 97 66 103'),
      think: line('M55 101 L65 100')
    }[mood] || line('M53 99 Q60 106 67 99');
    var eyes = mood === 'think'
      ? ci(53, 86, 3.6, INK) + ci(69, 86, 3.6, INK)
      : ci(52, 89, 4.2, INK) + ci(68, 89, 4.2, INK) + ci(53.5, 87.5, 1.3, '#FFFFFF', ' stroke="none"') + ci(69.5, 87.5, 1.3, '#FFFFFF', ' stroke="none"');
    return g(3,
      line('M60 22 Q58 14 62 8', '#3E7A2E', 3) +
      p('M61 12 C64 2 78 -1 90 4 C85 15 72 18 61 12 Z', '#6CB04F') +
      p('M40 54 L57 23 Q60 18 63 23 L80 54 Z', '#4C9A3B') +
      '<rect x="38" y="52" width="44" height="92" rx="9" fill="#4C9A3B"/>' +
      '<rect x="38" y="70" width="44" height="54" fill="#DDBF8E"/>' +
      line('M38 70 L44 66 L50 70 L56 66 L62 70 L68 66 L74 70 L82 66', '#B08A55', 2) +
      line('M38 96 Q26 92 20 80') + line('M82 96 Q94 92 100 82') + ci(19, 78, 5, '#4C9A3B') + ci(101, 80, 5, '#4C9A3B') +
      el(50, 148, 10, 6, '#3E8530') + el(70, 148, 10, 6, '#3E8530')) +
      ci(46, 99, 4.5, '#F2A0A0', ' opacity=".8"') + ci(74, 99, 4.5, '#F2A0A0', ' opacity=".8"') +
      '<g stroke="' + INK + '" stroke-width="3" stroke-linecap="round" fill="none">' + eyes + mouth + '</g>';
  };

  /* ---------- Hộp bút ở trang chủ (440×380) ---------- */
  A.heroBox = function () {
    var heights = [62, 40, 56, 32, 50, 66, 44];
    var crayons = EC.COLORS.map(function (c, i) {
      var x = 62 + i * 44;
      return '<a class="hero-crayon" href="#mau-' + c.id + '" aria-label="' + c.color + ' từ ' + c.name + '" style="--i:' + i + '">' +
        '<title>' + c.color + ' – ' + c.name + '</title>' +
        '<g transform="translate(' + x + ' ' + heights[i] + ') scale(1.05)"><rect x="5" y="150" width="30" height="110" fill="' + c.hex + '" stroke="currentColor" stroke-width="2.6"/>' + A.crayonShape(c.hex) + '</g></a>';
    }).join('');
    var fibers = '';
    for (var i = 0; i < 26; i++) {
      var fx = 60 + (i * 53) % 320, fy = 248 + (i * 37) % 92;
      fibers += '<path d="M' + fx + ' ' + fy + ' l' + (6 + i % 5) + ' ' + (i % 3 - 1) + '" stroke="#B08A55" stroke-width="1.4" opacity=".55"/>';
    }
    return '<svg class="art herobox" viewBox="0 0 440 380" role="group" aria-label="Hộp bút sáp ECOCRAYON với 7 màu">' +
      '<ellipse cx="220" cy="356" rx="190" ry="16" fill="rgba(60,40,10,.18)"/>' +
      g(3, p('M56 122 L92 34 L408 34 L384 122 Z', '#B48A52') + line('M120 60 Q150 46 180 60 M250 56 Q280 42 310 56', '#8C6838', 2)) +
      g(3, '<rect x="56" y="120" width="328" height="132" fill="#6E5030"/>') +
      '<clipPath id="hb-clip"><rect x="0" y="0" width="440" height="240"/></clipPath><g clip-path="url(#hb-clip)">' + crayons + '</g>' +
      g(3, p('M38 232 L402 232 L392 352 L48 352 Z', '#D2AE74') + '<rect x="34" y="226" width="372" height="14" rx="4" fill="#C49C5E"/>') +
      fibers +
      '<text x="220" y="296" text-anchor="middle" class="herobox-word">ECOCRAYON</text>' +
      '<text x="220" y="322" text-anchor="middle" class="herobox-sub">bộ màu sáp thiên nhiên</text>' +
      '<g transform="translate(46 268) scale(.55)">' + g(3, p('M10 54 C10 28 28 10 54 10 C54 36 36 54 10 54 Z', 'none') + line('M10 54 L44 20')) + '</g>' +
      '<g transform="translate(358 268) scale(.55)">' + g(3, p('M54 54 C54 28 36 10 10 10 C10 36 28 54 54 54 Z', 'none') + line('M54 54 L20 20')) + '</g>' +
      '</svg>';
  };

  /* ---------- Cây xanh của bé (220×220) ---------- */
  A.tree = function (stage) {
    var ground = g(3, p('M8 194 C60 176 160 176 212 194 L212 216 L8 216 Z', '#8B6A43')) +
      line('M30 186 l-3 -8 M36 184 l1 -9 M186 186 l3 -8 M180 184 l-1 -9', '#4C9A3B', 2.5);
    var t = '';
    if (stage === 0) {
      t = g(3, el(110, 190, 13, 9, '#A0703A', -15)) + '<text x="132" y="170" class="tree-z">z</text><text x="146" y="156" class="tree-z small">z</text>';
    } else if (stage === 1) {
      t = g(3, line('M110 190 Q108 172 110 160', '#3E8530', 5) + el(97, 158, 13, 7, '#6CB04F', -25) + el(123, 158, 13, 7, '#5DA34A', 25));
    } else if (stage === 2) {
      t = g(3, line('M110 190 Q106 160 110 126', '#3E8530', 6) + el(94, 162, 15, 8, '#5DA34A', -25) + el(126, 150, 15, 8, '#6CB04F', 25) + el(95, 132, 14, 7, '#6CB04F', -30) + el(124, 122, 14, 7, '#5DA34A', 30) + el(110, 112, 7, 13, '#4C9A3B'));
    } else {
      var big = stage >= 4;
      var trunk = big ? 'M98 192 C102 160 100 130 96 100 L124 100 C120 130 118 160 124 192 Z' : 'M103 192 C106 168 104 146 102 126 L118 126 C116 146 114 168 118 192 Z';
      var canopy = big
        ? ci(70, 92, 34, '#4C9A3B') + ci(150, 92, 34, '#4C9A3B') + ci(110, 60, 44, '#5DA34A') + ci(86, 116, 28, '#3E8530') + ci(134, 116, 28, '#3E8530') + ci(110, 98, 34, '#5DA34A', ' stroke="none"')
        : ci(88, 108, 26, '#4C9A3B') + ci(132, 108, 26, '#4C9A3B') + ci(110, 84, 32, '#5DA34A') + ci(110, 112, 24, '#5DA34A', ' stroke="none"');
      t = g(3, p(trunk, '#8B5A2B') + '<g class="canopy">' + canopy + '</g>');
      if (stage >= 5) {
        var spots = [[78, 84], [140, 80], [110, 46], [92, 120], [130, 122], [110, 92], [152, 112]];
        t += g(2.5, EC.COLORS.map(function (c, i) { return ci(spots[i][0], spots[i][1], 9, c.hex); }).join(''));
      }
    }
    return svg('0 0 220 220', ground + t, 'tree tree-' + stage, 'Cây ở mức ' + (EC.TREE[stage] ? EC.TREE[stage].name : ''));
  };

  /* ---------- Cảnh phim nhỏ "Màu được làm ra thế nào" (200×140) ---------- */
  A.film = function (step, color) {
    var c = color.hex, ingMini = '<g transform="translate(70 18) scale(.5)">' + ING[color.id]() + '</g>';
    var scenes = [
      function () { return g(3, p('M30 80 H170 L158 124 H42 Z', '#9CC9E8') + el(100, 80, 70, 10, '#BFE0F3')) + ingMini.replace('translate(70 18)', 'translate(72 34)') + '<g class="drip">' + ci(60, 30, 4, '#7FB7DE') + ci(140, 40, 4, '#7FB7DE') + ci(100, 20, 4, '#7FB7DE') + '</g>'; },
      function () { return g(3, '<rect x="26" y="88" width="148" height="30" rx="8" fill="#D9B178"/>' + '<g class="chop"><rect x="112" y="40" width="54" height="16" rx="3" fill="#C9CED4"/><rect x="160" y="42" width="26" height="12" rx="4" fill="#5A3A1A"/></g>' + ci(52, 86, 8, c) + ci(70, 84, 7, c) + ci(86, 86, 8, c)); },
      function () { return g(3, p('M44 96 H156 C156 120 132 130 100 130 C68 130 44 120 44 96 Z', '#F7F1E3') + el(100, 96, 56, 8, c)) + ingMini + '<g class="drip">' + ci(100, 78, 4, c) + ci(92, 86, 3, c) + '</g>'; },
      function () { return '<g class="spin" style="transform-origin:160px 30px">' + g(3, ci(160, 30, 14, '#F4C430') + line('M160 8 V2 M160 52 V58 M138 30 H132 M182 30 H188 M145 15 L141 11 M175 45 L179 49 M145 45 L141 49 M175 15 L179 11', '#E3A21A', 3)) + '</g>' + g(3, '<rect x="30" y="104" width="120" height="16" rx="5" fill="#D9B178"/>' + p('M50 104 C60 76 110 74 126 104 Z', c)); },
      function () { return '<g class="steam">' + line('M80 30 q-6 -8 0 -16 q6 -8 0 -16', '#B9AE9A', 3) + line('M110 34 q-6 -8 0 -16 q6 -8 0 -16', '#B9AE9A', 3) + '</g>' + g(3, '<rect x="40" y="56" width="120" height="66" rx="12" fill="#9AA3AD"/>' + el(100, 58, 60, 10, '#F1E3B8') + '<g class="swirl">' + line('M74 58 Q100 50 126 58', c, 5) + '</g>' + line('M130 40 L150 10', '#8B5A2B', 5) + '<rect x="20" y="70" width="22" height="8" rx="4" fill="#5E666F"/><rect x="158" y="70" width="22" height="8" rx="4" fill="#5E666F"/>'); },
      function () { return g(3, '<rect x="20" y="92" width="160" height="34" rx="6" fill="#B9AE9A"/>' + [44, 80, 116].map(function (x) { return '<rect x="' + x + '" y="100" width="28" height="12" rx="5" fill="' + c + '"/>'; }).join('')) + '<g class="pop"><g transform="translate(150 6) rotate(18) scale(.5)">' + A.crayonShape(c) + '</g></g>'; }
    ];
    return svg('0 0 200 140', scenes[step](), 'film-scene');
  };

  /* ---------- Cốc thí nghiệm (120×150) ---------- */
  A.beaker = function () {
    return svg('0 0 120 150', g(3,
      p('M22 20 H98 L92 138 C92 143 88 146 83 146 H37 C32 146 28 143 28 138 Z', 'rgba(255,255,255,.55)') +
      '<path class="lab-liquid" d="M25 60 H95 L92 138 C92 143 88 146 83 146 H37 C32 146 28 143 28 138 Z"/>' +
      line('M36 34 L38 132', 'rgba(255,255,255,.8)', 4) + line('M18 20 H102')), 'beaker');
  };

  /* ================= TRANH TÔ MÀU (800×600) ================= */
  var INKC = '#2B2722';
  function f(tag, attrs) { return '<' + tag + ' class="f" ' + attrs + '/>'; }
  function l(d) { return '<path class="l" fill="none" d="' + d + '"/>'; }
  function eye(cx, cy, r) { return '<circle class="e" fill="' + INKC + '" stroke="none" cx="' + cx + '" cy="' + cy + '" r="' + (r || 4) + '"/>'; }
  function eyeE(cx, cy, rx, ry) { return '<ellipse class="e" fill="' + INKC + '" stroke="none" cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"/>'; }
  function fe(cx, cy, rx, ry, rot) { return f('ellipse', 'cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '')); }
  function fc(cx, cy, r) { return f('circle', 'cx="' + cx + '" cy="' + cy + '" r="' + r + '"'); }
  function fp(d, extra) { return f('path', 'd="' + d + '"' + (extra || '')); }
  function rays(cx, cy, r1, r2, n) { var s = ''; for (var i = 0; i < n; i++) { var a = i / n * Math.PI * 2; s += l('M' + (cx + r1 * Math.cos(a)).toFixed(1) + ' ' + (cy + r1 * Math.sin(a)).toFixed(1) + ' L' + (cx + r2 * Math.cos(a)).toFixed(1) + ' ' + (cy + r2 * Math.sin(a)).toFixed(1)); } return s; }
  function cloud(tx, ty, s) { return fp('M110 150 C88 150 88 118 114 116 C114 92 152 84 165 104 C176 80 216 82 220 110 C246 108 252 142 228 150 Z', ' transform="translate(' + tx + ' ' + ty + ') scale(' + s + ')"'); }
  function flower(cx, cy) {
    var s = l('M' + cx + ' ' + (cy + 8) + ' L' + cx + ' ' + (cy + 46)) + fe(cx + 10, cy + 34, 5, 10, 45);
    for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * Math.PI * 2 / 5; s += fc((cx + 11 * Math.cos(a)).toFixed(1), (cy + 11 * Math.sin(a)).toFixed(1), 8); }
    return s + fc(cx, cy, 7);
  }
  function blade(bx, by, tx, ty, w) { var mx = (bx + tx) / 2, my = (by + ty) / 2; return fp('M' + (bx - w) + ' ' + by + ' Q' + (mx - 10) + ' ' + my + ' ' + tx + ' ' + ty + ' Q' + (mx + 10) + ' ' + my + ' ' + (bx + w) + ' ' + by + ' Z'); }
  function star(cx, cy, R, r) { var pts = []; for (var i = 0; i < 10; i++) { var rr = i % 2 ? r : R, a = -Math.PI / 2 + i * Math.PI / 5; pts.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); } return f('polygon', 'points="' + pts.join(' ') + '"'); }

  var PAGES = {};
  /* Tranh tô: hình to, nét đậm, vùng khép kín, ít chi tiết vụn để bé nhìn rõ và tô dễ */
  function frame() { return f('rect', 'x="2" y="2" width="796" height="596"'); }
  function face(cx, cy, w) { w = w || 26; return eye(cx - w, cy, 7) + eye(cx + w, cy, 7) + l('M' + (cx - 14) + ' ' + (cy + 16) + ' Q' + cx + ' ' + (cy + 30) + ' ' + (cx + 14) + ' ' + (cy + 16)); }
  function sunBig(cx, cy, r) { var s = ''; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4, q = function (rr, d) { return (cx + rr * Math.cos(a + d)).toFixed(1) + ' ' + (cy + rr * Math.sin(a + d)).toFixed(1); }; s += fp('M' + q(r + 9, -0.2) + ' L' + q(r + 42, 0) + ' L' + q(r + 9, 0.2) + ' Z'); } return s + fc(cx, cy, r) + face(cx, cy - 6, r * 0.36); }
  function bloom(cx, cy, r) { var s = fp('M' + (cx - 7) + ' ' + cy + ' h14 v' + (r * 3.2) + ' h-14 Z') + fp('M' + (cx + 7) + ' ' + (cy + r * 2.4) + ' q' + r + ' ' + (-r) + ' ' + (r * 1.5) + ' ' + (-r * 0.2) + ' q' + (-r * 0.6) + ' ' + r + ' ' + (-r * 1.5) + ' ' + (r * 0.2) + ' Z'); for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * Math.PI * 2 / 5; s += fc((cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1), r * 0.68); } return s + fc(cx, cy, r * 0.6); }
  function fly(cx, cy) { return fp('M' + cx + ' ' + cy + ' c-20 -52 -76 -46 -62 -8 c6 18 40 14 62 8 Z') + fp('M' + cx + ' ' + cy + ' c20 -52 76 -46 62 -8 c-6 18 -40 14 -62 8 Z') + fp('M' + cx + ' ' + cy + ' c-48 0 -56 44 -26 42 c16 -2 24 -24 26 -42 Z') + fp('M' + cx + ' ' + cy + ' c48 0 56 44 26 42 c-16 -2 -24 -24 -26 -42 Z') + fe(cx, cy + 6, 8, 34) + l('M' + (cx - 3) + ' ' + (cy - 28) + ' q-6 -20 -20 -22 M' + (cx + 3) + ' ' + (cy - 28) + ' q6 -20 20 -22'); }
  function treeBig(x, y, k) { var t = function (v) { return v * k; }; return fp('M' + (x - t(24)) + ' ' + y + ' L' + (x - t(16)) + ' ' + (y - t(130)) + ' L' + (x + t(16)) + ' ' + (y - t(130)) + ' L' + (x + t(24)) + ' ' + y + ' Z') +
    fp('M' + (x - t(70)) + ' ' + (y - t(118)) + ' c' + t(-60) + ' ' + t(-6) + ' ' + t(-52) + ' ' + t(-92) + ' ' + t(6) + ' ' + t(-86) + ' c' + t(-4) + ' ' + t(-70) + ' ' + t(92) + ' ' + t(-84) + ' ' + t(108) + ' ' + t(-30) + ' c' + t(56) + ' ' + t(-28) + ' ' + t(104) + ' ' + t(40) + ' ' + t(60) + ' ' + t(70) + ' c' + t(34) + ' ' + t(36) + ' ' + t(-14) + ' ' + t(72) + ' ' + t(-62) + ' ' + t(46) + ' Z') +
    fc(x - t(40), y - t(180), t(17)) + fc(x + t(22), y - t(214), t(17)) + fc(x + t(46), y - t(162), t(17)); }

  PAGES.vuon = function () {
    var s = frame() + fp('M2 300 C180 240 320 330 470 290 C600 250 710 270 798 292 L798 598 L2 598 Z') + sunBig(690, 98, 46) + cloud(-40, -50, 1.15) + cloud(250, -20, 0.9) +
      fp('M2 420 C220 392 560 400 798 424 L798 598 L2 598 Z');
    s += fly(385, 190) + bloom(90, 262, 34) + bloom(205, 288, 28);
    // cà rốt to
    s += fp('M110 430 C70 390 66 360 92 352 C112 356 120 390 120 430 Z') + fp('M122 428 C100 370 112 330 134 332 C156 346 142 400 134 430 Z') + fp('M136 430 C142 388 164 354 186 362 C196 384 168 416 144 432 Z') +
      fp('M72 438 C84 420 176 420 190 440 C184 478 152 548 134 578 C130 584 124 584 120 578 C102 548 76 478 72 438 Z') + l('M92 478 h28 M168 500 h-26 M108 530 h20') + face(131, 462, 22);
    // củ dền
    s += fp('M318 428 C260 400 262 340 292 338 C320 350 326 390 326 428 Z') + fp('M330 426 C310 360 322 310 346 314 C366 336 352 390 344 428 Z') + fp('M348 430 C352 386 386 344 408 356 C412 392 380 414 354 432 Z') +
      fp('M336 428 C396 424 416 468 400 512 C388 544 360 556 344 560 L336 590 L328 560 C312 556 284 544 272 512 C256 468 276 424 336 428 Z') + face(336, 482);
    // bắp cải
    s += fc(530, 500, 78) + fp('M455 520 C430 450 470 404 524 410 C490 440 478 490 488 566 Z') + fp('M605 520 C630 450 590 404 536 410 C570 440 582 490 572 566 Z') + face(530, 500, 22);
    // bí đỏ
    s += fe(668, 520, 48, 58) + fe(736, 520, 48, 58) + fe(702, 520, 44, 66) + fp('M694 456 C692 430 706 416 724 420 L722 434 C712 434 710 444 712 456 Z') + face(702, 514, 18);
    return s;
  };

  PAGES.dongvat = function () {
    var s = frame() + fp('M2 372 C220 336 560 346 798 376 L798 598 L2 598 Z') + sunBig(96, 98, 44) + cloud(220, -40, 1.1) + treeBig(668, 420, 1.12);
    // nhà
    s += f('rect', 'x="60" y="270" width="190" height="150"') + fp('M36 276 L155 176 L274 276 Z') + f('rect', 'x="132" y="334" width="50" height="86" rx="6"') + fc(171, 380, 6) + f('rect', 'x="76" y="300" width="40" height="40"') + f('rect', 'x="196" y="300" width="40" height="40"') + l('M96 300 v40 M76 320 h40 M216 300 v40 M196 320 h40');
    // thỏ
    s += fe(346, 330, 22, 66, -12) + fe(414, 330, 22, 66, 12) + fe(346, 332, 9, 44, -12) + fe(414, 332, 9, 44, 12) + fe(380, 500, 74, 70) + fc(380, 420, 62) + face(380, 412, 24) + fe(340, 566, 32, 17) + fe(420, 566, 32, 17) + fe(380, 512, 38, 42);
    // mèo
    s += fp('M612 540 C676 552 700 488 664 458 C690 460 730 500 700 550 C680 578 640 576 612 566 Z') + fe(566, 508, 62, 68) + fp('M516 428 L508 354 L560 398 Z') + fp('M616 428 L624 354 L572 398 Z') + fc(566, 432, 58) + face(566, 422, 22) + l('M514 440 h-36 M514 454 l-34 10 M618 440 h36 M618 454 l34 10') + fe(540, 574, 24, 14) + fe(592, 574, 24, 14);
    // gà con
    s += fc(160, 522, 50) + fc(192, 468, 34) + fp('M222 462 L252 472 L222 484 Z') + eye(200, 460, 6) + fp('M130 512 C156 492 190 512 178 538 C158 552 134 540 130 512 Z') + l('M146 572 l-6 20 M174 572 l6 20');
    return s + bloom(280, 460, 24) + fly(460, 190);
  };

  PAGES.bien = function () {
    var wave = 'M2 96'; for (var i = 0; i < 8; i++) wave += (i ? ' t100 0' : ' q50 -30 100 0');
    var s = frame() + sunBig(690, 60, 28) + fp(wave + ' L798 598 L2 598 Z') + fp('M2 510 C220 468 500 548 798 494 L798 598 L2 598 Z');
    // rong, san hô
    s += fp('M70 540 C30 480 96 450 62 390 C48 360 70 336 80 312 C120 360 78 390 106 438 C134 490 92 514 112 540 Z') + fp('M720 524 C690 470 752 440 722 380 C710 354 730 330 740 308 C780 356 740 390 766 434 C792 486 750 506 762 524 Z') +
      fp('M606 540 C608 500 564 500 566 458 C586 452 598 470 604 486 C600 444 600 416 628 412 C650 422 634 456 636 484 C648 462 666 446 684 456 C690 494 644 500 646 540 Z');
    // cá to
    s += fp('M290 210 L362 158 L350 214 L362 270 Z') + fp('M170 160 C190 112 250 116 268 164 Z') + fe(206, 214, 98, 62) + fe(160, 202, 19, 19) + eye(156, 202, 9) + l('M114 232 q20 16 40 4') + l('M210 156 C188 190 188 238 210 272 M252 166 C234 196 234 232 252 262');
    // cá nhỏ
    s += fp('M520 190 L466 150 L474 192 L466 234 Z') + fe(560, 192, 60, 40) + eye(590, 182, 8) + l('M598 206 q-12 10 -24 4 M548 156 q-18 36 0 72');
    // rùa
    s += fe(300, 360, 46, 22, -30) + fe(500, 360, 46, 22, 30) + fe(310, 462, 40, 18, 30) + fe(490, 462, 40, 18, -30) + fc(400, 318, 44) + face(400, 308, 18) + fe(400, 420, 96, 80) + fp('M400 380 L440 402 L440 442 L400 464 L360 442 L360 402 Z') + l('M400 380 V342 M440 402 L484 386 M440 442 L480 466 M400 464 V499 M360 442 L320 466 M360 402 L316 386');
    // sao biển, cua, bong bóng
    s += star(190, 546, 44, 20) + eye(178, 542, 4) + eye(202, 542, 4) + l('M504 556 l-30 18 M508 540 l-34 4 M580 556 l30 18 M576 540 l34 4') + fc(512, 514, 18) + fc(574, 514, 18) + fe(542, 550, 48, 30) + face(542, 542, 14);
    [[330, 160, 16], [352, 124, 10], [640, 300, 15], [620, 264, 9], [150, 330, 13]].forEach(function (b) { s += fc(b[0], b[1], b[2]); });
    s += '<g class="trash" data-trash="tui">' + fp('M404 124 L480 124 L490 214 C470 224 420 224 394 214 Z') + l('M420 124 C420 98 440 98 440 124 M448 124 C448 98 468 98 468 124') + '</g>';
    s += '<g class="trash" data-trash="chai" transform="rotate(30 690 232)">' + fp('M676 186 L704 186 L704 200 C720 208 724 216 724 228 L724 282 C724 288 720 290 714 290 L666 290 C660 290 656 288 656 282 L656 228 C656 216 660 208 676 200 Z') + f('rect', 'x="678" y="170" width="24" height="16" rx="3"') + f('rect', 'x="656" y="236" width="68" height="24"') + '</g>';
    return s;
  };

  PAGES.rung = function () {
    var s = frame() + fp('M2 330 L170 130 L330 330 Z') + fp('M220 330 L420 90 L640 330 Z') + fp('M120 192 L170 130 L222 195 L196 184 L172 204 L150 184 Z') + fp('M358 165 L420 90 L490 166 L456 154 L424 180 L392 154 Z') +
      fp('M2 322 C240 300 560 300 798 322 L798 598 L2 598 Z') + sunBig(700, 90, 40) + cloud(-30, -60, 0.9) + treeBig(120, 440, 1.05) + treeBig(690, 440, 1.0);
    // suối
    s += fp('M360 320 C420 380 300 430 330 480 C356 524 280 560 250 598 L470 598 C490 540 420 520 440 472 C466 420 520 380 400 320 Z');
    // ếch
    s += fe(190, 532, 66, 44) + fc(158, 486, 24) + fc(222, 486, 24) + eye(158, 486, 9) + eye(222, 486, 9) + l('M160 526 q30 24 60 0') + fe(132, 572, 30, 14) + fe(248, 572, 30, 14);
    // nai nhỏ
    s += f('rect', 'x="526" y="500" width="20" height="76" rx="8"') + f('rect', 'x="590" y="500" width="20" height="76" rx="8"') + fe(570, 478, 72, 46) + fp('M500 480 L488 400 L526 400 L540 462 Z') + fp('M484 350 l-22 -36 14 -6 12 24 4 -34 14 2 -6 44 Z') + fp('M520 350 l22 -36 -14 -6 -12 24 -4 -34 -14 2 6 44 Z') + fe(500, 380, 42, 38) + face(500, 372, 15) + fc(568, 466, 11) + fc(600, 484, 9);
    return s + bloom(60, 480, 26) + bloom(744, 480, 26) + fly(330, 232);
  };

  PAGES.thanhpho = function () {
    var win = function (x, y, c, r) { var s = ''; for (var i = 0; i < r; i++) for (var k = 0; k < c; k++) s += f('rect', 'x="' + (x + k * 52) + '" y="' + (y + i * 58) + '" width="34" height="38" rx="4"'); return s; };
    var s = frame() + sunBig(92, 90, 40) + cloud(180, -40, 1) + cloud(480, -30, 0.8) +
      f('rect', 'x="40" y="220" width="150" height="230"') + win(58, 240, 3, 3) + f('rect', 'x="220" y="150" width="160" height="300"') + win(240, 174, 3, 4) + f('rect', 'x="590" y="190" width="170" height="260"') + win(612, 214, 3, 3) +
      fp('M406 290 L480 226 L556 290 Z') + f('rect', 'x="416" y="290" width="130" height="160"') + f('rect', 'x="458" y="370" width="44" height="80" rx="20"') + fc(481, 262, 16) +
      f('rect', 'x="2" y="450" width="796" height="148"') + f('rect', 'x="2" y="500" width="796" height="62"') + [40, 200, 360, 520, 680].map(function (x) { return f('rect', 'x="' + x + '" y="524" width="80" height="14" rx="7"'); }).join('');
    // xe thu gom và 3 thùng
    s += f('rect', 'x="90" y="418" width="150" height="86" rx="12"') + fp('M240 440 h50 l28 34 v30 h-78 Z') + f('rect', 'x="254" y="450" width="30" height="24" rx="4"') + fc(136, 510, 27) + fc(136, 510, 11) + fc(278, 510, 27) + fc(278, 510, 11) + fp('M165 436 l20 32 h-40 Z');
    [430, 500, 570].forEach(function (x) { s += fp('M' + x + ' 416 h52 l-6 80 h-40 Z') + f('rect', 'x="' + (x - 4) + '" y="402" width="60" height="16" rx="6"') + fc(x + 26, 452, 13); });
    return s + treeBig(716, 470, 0.7);
  };

  PAGES.phongthinghiem = function () {
    return f('rect', 'x="2" y="2" width="796" height="596"') + f('rect', 'x="2" y="440" width="796" height="158"') +
      f('rect', 'x="60" y="60" width="680" height="22"') + f('rect', 'x="100" y="22" width="44" height="38" rx="8"') + f('circle', 'cx="200" cy="38" r="22"') + f('rect', 'x="260" y="14" width="36" height="46" rx="8"') + f('circle', 'cx="640" cy="38" r="22"') +
      f('path', 'd="M150 220 L210 220 L210 300 L290 450 Q300 480 270 480 L90 480 Q60 480 70 450 L150 300 Z"') + f('path', 'd="M112 380 L248 380 L286 450 Q290 466 270 466 L90 466 Q72 466 76 450 Z"') + f('rect', 'x="136" y="196" width="88" height="24" rx="8"') +
      f('circle', 'cx="400" cy="380" r="100"') + f('path', 'd="M304 355 Q350 335 400 355 T496 355 Q510 470 400 478 Q290 470 304 355 Z"') + f('rect', 'x="372" y="220" width="56" height="66"') +
      f('rect', 'x="560" y="250" width="60" height="230" rx="30"') + f('rect', 'x="566" y="370" width="48" height="104" rx="24"') + f('rect', 'x="660" y="290" width="60" height="190" rx="30"') + f('rect', 'x="666" y="380" width="48" height="94" rx="24"') +
      f('circle', 'cx="180" cy="160" r="22"') + f('circle', 'cx="214" cy="118" r="14"') + f('circle', 'cx="400" cy="180" r="26"') + f('circle', 'cx="446" cy="136" r="18"') + f('circle', 'cx="590" cy="200" r="16"') +
      f('path', 'd="M470 170 L540 100 L610 170 Z"') + f('circle', 'cx="540" cy="146" r="12"');
  };
  PAGES.trang = function () { return f('rect', 'x="2" y="2" width="796" height="596"'); };

  A.pageInner = function (id) {
    return '<g fill="#FFFFFF" stroke="' + INKC + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' + PAGES[id]() + '</g>';
  };
  A.INKC = INKC;
})();
