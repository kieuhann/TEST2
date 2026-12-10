/* ECOCRAYON – hoạt cảnh nhỏ bằng SVG: minh họa manh mối và lời giải thích thay cho chữ dài. */
(function () {
  'use strict';
  var K = '#2B2352';
  function svg(body, label) { return '<svg class="anim" viewBox="0 0 160 110" role="img" aria-label="' + (label || 'Hình động minh họa') + '" stroke="' + K + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">' + body + '</svg>'; }
  function r(x, y, w, h, f, extra) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '" ' + (extra || '') + '/>'; }
  function c(x, y, rad, f, extra) { return '<circle cx="' + x + '" cy="' + y + '" r="' + rad + '" fill="' + f + '" ' + (extra || '') + '/>'; }
  function p(d, f, extra) { return '<path d="' + d + '" fill="' + (f || 'none') + '" ' + (extra || '') + '/>'; }
  function g(cls, body, delay) { return '<g class="' + cls + '"' + (delay ? ' style="animation-delay:' + delay + 's"' : '') + '>' + body + '</g>'; }
  var sky = r(0, 0, 160, 110, '#DCF1FF', 'stroke="none"');
  var land = p('M0 62 Q40 50 80 62 T160 60 L160 110 L0 110 Z', '#9FD67A');
  function stream(water, line) {
    var s = p('M0 66 C40 56 70 80 110 70 S150 66 160 68 L160 100 C120 92 90 110 55 98 S20 96 0 100 Z', water), i;
    for (i = 0; i < 3; i++) s += g('a-flow', p('M' + (6 + i * 18) + ' ' + (74 + i * 9) + ' q10 -6 20 0 t20 0', null, 'stroke="' + line + '"'), -i * 0.6);
    return s;
  }
  var bottle = r(0, 4, 26, 12, '#BFE3F2', 'rx="4"') + r(26, 7, 6, 6, '#2F62B0') + r(8, 4, 8, 12, '#7FC36B');
  var bag = p('M2 8 Q0 26 6 28 L22 28 Q28 26 24 8 L18 8 Q18 0 13 8 Q8 0 8 8 Z', '#FFFFFF', 'fill-opacity=".92"');
  var fish = p('M0 8 Q10 -2 22 8 Q10 18 0 8 Z M22 8 L30 2 L30 14 Z', '#FF9A3D') + c(6, 7, 1.6, K);
  function flower(x, y, col) { return p('M' + x + ' ' + y + ' v22', null, 'stroke="#2E8B3A" stroke-width="4"') + c(x - 7, y, 6, col) + c(x + 7, y, 6, col) + c(x, y - 7, 6, col) + c(x, y + 7, 6, col) + c(x, y, 5, '#FFE45C'); }
  var bee = '<ellipse cx="14" cy="12" rx="13" ry="9" fill="#FFD21F"/>' + p('M10 4 v16 M18 4 v16') + g('a-wing', '<ellipse cx="14" cy="1" rx="7" ry="6" fill="#FFFFFF"/>') + c(23, 10, 1.6, K);
  var frog = '<ellipse cx="18" cy="20" rx="18" ry="13" fill="#5CBF4A"/>' + c(9, 8, 7, '#5CBF4A') + c(27, 8, 7, '#5CBF4A') + c(9, 8, 2.5, K) + c(27, 8, 2.5, K) + p('M10 23 q8 6 16 0');
  function drop(x, y, col) { return p('M' + x + ' ' + y + ' q-9 13 0 17 q9 -4 0 -17 Z', col || '#4FB3F0'); }
  var sun = g('a-spin', c(132, 24, 12, '#FFD21F') + p('M132 4 v5 M132 39 v5 M112 24 h5 M147 24 h5 M118 10 l4 4 M142 34 l4 4 M146 10 l-4 4 M122 34 l-4 4'));

  var SCENES = {
    suoi: function () { return svg(sky + land + stream('#A8A27A', '#6F6A48') + g('a-float', '<g transform="translate(28 70)">' + bottle + '</g>') + g('a-float', '<g transform="translate(96 66)">' + bag + '</g>', -1.1) + g('a-float', '<g transform="translate(70 82) rotate(14)">' + bottle + '</g>', -0.5), 'Dòng suối bẩn trôi đầy chai và túi nilon'); },
    suoisach: function () { return svg(sky + sun + land + stream('#6CC6F2', '#FFFFFF') + g('a-swim', '<g transform="translate(40 76)">' + fish + '</g>'), 'Dòng suối sạch có cá bơi'); },
    heo: function () { return svg(sky + land + sun + p('M0 96 h160', null, 'stroke="#C89B5C" stroke-width="10"') + g('a-droop', p('M80 98 C80 70 76 54 64 46', null, 'stroke="#8A7A3A" stroke-width="6"') + p('M64 46 q-24 0 -26 20 q20 2 26 -20 Z', '#C98A3A') + p('M76 64 q24 -6 30 14 q-22 6 -30 -14 Z', '#D9A44A')), 'Cây héo rũ lá'); },
    ech: function () { return svg(sky + land + stream('#A8A27A', '#6F6A48') + g('a-hop', '<g transform="translate(22 44)">' + frog + '</g>'), 'Bạn ếch nhảy đi chỗ khác'); },
    hoa: function () { return svg(sky + land + g('a-droop', flower(40, 62, '#E9A6C4')) + p('M80 90 v-18 M116 94 v-14', null, 'stroke="#8A7A3A" stroke-width="4"') + g('a-fall', c(52, 56, 5, '#E9A6C4')) + g('a-fall', c(30, 60, 4, '#E9A6C4'), -1), 'Vườn hoa gần hết hoa'); },
    xit: function () { var s = sky + land + '<g transform="translate(18 40)">' + r(8, 18, 28, 48, '#9C6ADE', 'rx="7"') + r(14, 6, 16, 13, '#F3EFE4') + r(26, 6, 16, 7, K) + '</g>', i; for (i = 0; i < 7; i++) s += g('a-puff', c(70, 46 + (i % 3) * 9, 6 + i % 3, '#C9E58A', 'stroke="none"'), -i * 0.3); return svg(s + flower(134, 66, '#E9A6C4'), 'Bình xịt phun thuốc vào vườn'); },
    ong: function () { return svg(sky + land + flower(132, 74, '#F58CA8') + g('a-tired', '<g transform="translate(46 38) scale(1.3)">' + bee + '</g>'), 'Bạn ong bay mệt mỏi'); },
    cay: function () { return svg(sky + sun + r(0, 78, 160, 32, '#C89B5C') + g('a-sway', p('M80 80 v-18', null, 'stroke="#2E8B3A" stroke-width="5"') + p('M80 64 q-16 -2 -16 -14 q16 0 16 14 q0 -14 16 -14 q0 12 -16 14 Z', '#7FC36B')), 'Cây non bé xíu'); },
    nilon: function () { return svg(sky + r(0, 40, 160, 70, '#B98A55') + p('M80 40 v-14', null, 'stroke="#2E8B3A" stroke-width="5"') + p('M80 40 v14 l-10 8 M80 54 l10 8', null, 'stroke="#FFF3D6" stroke-width="4"') + g('a-pulse', '<g transform="translate(38 62) scale(1.4)">' + bag + '</g>') + g('a-pulse', '<g transform="translate(98 66) rotate(20) scale(1.2)">' + bag + '</g>', -0.8), 'Mảnh nilon nằm trong đất'); },
    nuoc: function () { return svg(sky + r(0, 78, 160, 32, '#B98A55') + '<ellipse cx="82" cy="80" rx="40" ry="6" fill="#6CC6F2"/>' + g('a-drip', drop(70, 14)) + g('a-drip', drop(96, 14), -0.7), 'Nước đọng trên mặt đất'); },
    mix: function (a, b, res) { a = a || '#FFD21F'; b = b || '#2F7BE0'; res = res || '#3FA34D'; return svg(r(0, 0, 160, 110, '#FFF6E0', 'stroke="none"') + g('a-left', '<g transform="translate(44 16) scale(2.2)">' + drop(0, 0, a) + '</g>') + g('a-right', '<g transform="translate(116 16) scale(2.2)">' + drop(0, 0, b) + '</g>') + g('a-pop', c(80, 76, 24, res)), 'Hai giọt màu trộn thành màu mới'); },
    grow: function () { return svg(sky + sun + r(0, 86, 160, 24, '#C89B5C') + g('a-grow', p('M70 88 v-34', null, 'stroke="#2E8B3A" stroke-width="6"') + p('M70 66 q-24 -2 -24 -20 q24 0 24 20 q0 -20 24 -22 q0 20 -24 22 Z', '#5CBF4A') + flower(70, 40, '#F58CA8')) + g('a-drip', drop(104, 40)), 'Cây lớn lên và nở hoa'); },
    recycle: function () { return svg(r(0, 0, 160, 110, '#E9F8E4', 'stroke="none"') + '<g transform="translate(8 46) scale(1.1)">' + bottle + '</g>' + g('a-spin', p('M80 38 a18 18 0 0 1 17 22 M80 74 a18 18 0 0 1 -17 -22', null, 'stroke="#2E9B45" stroke-width="7"') + p('M92 56 l6 8 l5 -9 Z M68 56 l-6 -8 l-5 9 Z', '#2E9B45')) + g('a-pop', p('M118 62 h32 l-5 28 h-22 Z', '#E57A26') + flower(134, 44, '#F58CA8')), 'Chai cũ biến thành chậu hoa'); },
    wax: function () { return svg(r(0, 0, 160, 110, '#FFF6E0', 'stroke="none"') + p('M20 62 h54 l-8 36 h-38 Z', '#C8CDD3') + g('a-drip', c(40, 30, 5, '#E3A21A') + c(52, 22, 4, '#E3A21A') + c(60, 34, 4, '#E3A21A')) + g('a-rise', r(104, 40, 26, 54, '#E3A21A', 'rx="3"') + p('M104 40 L117 16 L130 40 Z', '#E3A21A') + r(104, 58, 26, 20, '#FFF1CC')), 'Bột màu trộn với sáp thành bút'); },
    bulb: function () { return svg(r(0, 0, 160, 110, '#3A3568', 'stroke="none"') + g('a-blink', c(80, 46, 38, '#FFE45C', 'stroke="none" fill-opacity=".45"')) + p('M62 46 a18 18 0 1 1 36 0 q0 8 -8 18 h-20 q-8 -10 -8 -18 Z', '#FFE45C') + r(70, 66, 20, 16, '#C8CDD3', 'rx="3"'), 'Bóng đèn bật tắt'); },
    fade: function () { return svg(sky + sun + r(30, 28, 70, 70, '#FFFFFF') + g('a-fade', c(65, 63, 24, '#B8336A')), 'Màu trên tranh nhạt dần ngoài nắng'); },
    star: function () { var s = r(0, 0, 160, 110, '#FFF6C7', 'stroke="none"'), i; for (i = 0; i < 5; i++) s += g('a-twinkle', p('M' + (24 + i * 28) + ' ' + (30 + (i % 2) * 34) + ' l5 11 l12 2 l-9 8 l2 12 l-10 -6 l-10 6 l2 -12 l-9 -8 l12 -2 Z', '#FFC928'), -i * 0.35); return svg(s, 'Ngôi sao lấp lánh'); }
  };
  EC.anim = function (name) { var a = [].slice.call(arguments, 1); return (SCENES[name] || SCENES.star).apply(null, a); };

  /* màu theo tên, để hình giọt màu luôn khớp với câu chữ (đỏ + xanh dương = tím, không phải vàng + xanh) */
  var HUE = [['xanh da trời', '#8EC5F5'], ['xanh dương', '#2563C9'], ['xanh lá', '#3FA34D'], ['đỏ', '#E02B3C'], ['vàng', '#FFD21F'], ['cam', '#F47B20'], ['tím', '#7B3FA0'], ['hồng', '#F58CA8'], ['trắng', '#FFFFFF'], ['đen', '#26221E'], ['xám', '#98948E']];
  EC.hueHex = function (name) { for (var i = 0; i < HUE.length; i++) if (HUE[i][0] === String(name).toLowerCase()) return HUE[i][1]; return null; };
  function hexMix(x, y) { var n = function (h, k) { return parseInt(h.substr(1 + k * 2, 2), 16); }, o = '#', k, v; for (k = 0; k < 3; k++) { v = Math.round((n(x, k) + n(y, k)) / 2).toString(16); o += v.length < 2 ? '0' + v : v; } return o; }
  /* đọc các màu trong câu theo thứ tự xuất hiện: [màu 1, màu 2, (kết quả)] */
  function huesIn(text) {
    var found = [], t = String(text).toLowerCase(), i, at, keep = [];
    HUE.forEach(function (h) { var re = new RegExp(h[0].replace(/ /g, '\\s'), 'g'), m; while ((m = re.exec(t))) found.push({ at: m.index, len: h[0].length, hex: h[1] }); });
    found.sort(function (u, v) { return u.at - v.at || v.len - u.len; });
    for (i = 0; i < found.length; i++) { at = found[i]; if (keep.length && at.at < keep[keep.length - 1].at + keep[keep.length - 1].len) continue; keep.push(at); }
    return keep.map(function (k) { return k.hex; });
  }
  EC.mixFor = function (text) { var h = huesIn(text); if (h.length >= 3) return EC.anim('mix', h[0], h[1], h[h.length - 1]); if (h.length === 2) return EC.anim('mix', h[0], h[1], hexMix(h[0], h[1])); return null; };
  EC.swatch = function (hex, label) { return '<svg class="swatch-pic" viewBox="0 0 100 100" role="img" aria-label="' + (label || 'Ô màu') + '" stroke="' + K + '" stroke-width="3.5"><circle cx="50" cy="52" r="38" fill="' + hex + '"/><path d="M30 38 q8 -14 24 -14" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="5" stroke-linecap="round"/></svg>'; };

  /* chọn hoạt cảnh theo nội dung lời giải thích */
  var RULES = [[/phai|nắng nhiều/i, 'fade'], [/\+|=|thêm|nhạt đi/i, 'mixc'], [/trộn|pha|chanh|màu nóng|đổi màu|anthocyanin|betanin|curcumin/i, 'mix'], [/tái chế|nhựa|lon|giấy|chai|rác|nilon|túi/i, 'recycle'],
    [/suối|nước|biển|sông|vòi/i, 'suoisach'], [/điện|đèn/i, 'bulb'], [/sáp|bột|khuôn|người lớn làm/i, 'wax'], [/cây|hoa|ong|phân|đất|lá|rừng/i, 'grow']];
  EC.animFor = function (text) { for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(text)) { if (RULES[i][1] === 'mixc') { var mc = EC.mixFor(text); if (mc) return mc; continue; } if (RULES[i][1] === 'mix') return EC.mixFor(text) || EC.anim('star'); return EC.anim(RULES[i][1]); } return EC.anim('star'); };

  var oldPic = EC.pic;
  EC.pic = function (id, cls, label) {
    if (/^sw-/.test(id || '')) return '<span class="anim-pic ' + (cls || '') + '">' + EC.swatch(EC.hueHex(id.slice(3).replace(/-/g, ' ')) || '#ccc', label) + '</span>';
    if (/^an-/.test(id || '')) return '<span class="anim-pic ' + (cls || '') + '">' + EC.anim(id.slice(3)) + '</span>';
    return oldPic.apply(this, arguments);
  };
})();
