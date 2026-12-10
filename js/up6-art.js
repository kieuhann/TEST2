/* ECOCRAYON – bản cập nhật 6 (phần hình): 4 tranh tô màu mới và "tranh mẫu đã tô" cho mọi tranh.
   Mỗi vùng tô có một màu mẫu. Màu mẫu lấy đúng từ hộp màu trong xưởng tô để bé tô theo được.
   Nạp sau art.js, data.js. */
(function () {
  'use strict';
  var A = EC.art, INK = A.INKC || '#2B2722';

  /* ---------- Hộp màu (giống hệt thứ tự trong xưởng tô, để chọn đúng ô màu) ---------- */
  var PAL = EC.COLORS.map(function (c) { return c.hex; });
  [['#FFB3B3', '#F2333F', '#A8121F'], ['#FFD1E3', '#FF6FA8', '#C2185B'], ['#FFD9B0', '#FF8A1F', '#C75B00'], ['#FFF3A6', '#FFD60A', '#D9A400'],
    ['#E3F7A1', '#A6D93A', '#6B9A12'], ['#BDEBB5', '#2FAE4A', '#14672C'], ['#BFF1E8', '#17BFAE', '#08766E'], ['#CBEBFF', '#45B5F5', '#1573B5'],
    ['#C3D0FF', '#2F5FE0', '#172F86'], ['#E4CCF7', '#9B4DD0', '#5A1E87'], ['#E7C9A5', '#A86B33', '#5E3716'], ['#FFE7D1', '#F5C296', '#C98B5C'], ['#E4E4E8', '#9A9AA5', '#55555F']
  ].forEach(function (r) { PAL.push(r[0], r[1], r[2]); });
  PAL.push('#1F1B16', '#FFFFFF');
  EC.STUDIO_PAL = PAL;
  function rgb(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  /* màu gần nhất trong hộp màu */
  EC.nearestPal = function (hex) {
    var a = rgb(hex), best = 0, bd = 1e9;
    PAL.forEach(function (p, i) { var b = rgb(p), d = Math.pow(a[0] - b[0], 2) * 0.3 + Math.pow(a[1] - b[1], 2) * 0.59 + Math.pow(a[2] - b[2], 2) * 0.11; if (d < bd) { bd = d; best = i; } });
    return best;
  };

  /* bảng màu đặt tên cho dễ đọc */
  var C = {
    sky: '#CBEBFF', w: '#FFFFFF', sun: '#FFD60A', ray: '#FF8A1F', grass: '#A6D93A', green: '#2FAE4A', dgreen: '#14672C', lgreen: '#BDEBB5', olive: '#6B9A12',
    red: '#F2333F', lred: '#FFB3B3', pink: '#FF6FA8', lpink: '#FFD1E3', mag: '#C2185B', orange: '#FF8A1F', lorange: '#FFD9B0', yellow: '#FFD60A', lyellow: '#FFF3A6', gold: '#D9A400',
    teal: '#17BFAE', lteal: '#BFF1E8', blue: '#45B5F5', dblue: '#2F5FE0', navy: '#172F86', lblue: '#C3D0FF', purple: '#9B4DD0', lilac: '#E4CCF7', dpurple: '#5A1E87',
    brown: '#A86B33', lbrown: '#E7C9A5', dbrown: '#5E3716', skin: '#F5C296', tan: '#C98B5C', cream: '#FFE7D1', grey: '#9A9AA5', lgrey: '#E4E4E8', dgrey: '#55555F', black: '#1F1B16'
  };
  /* [ "chỉ số" hoặc "từ-đến", màu ] */
  function map(n, pairs) {
    var out = []; for (var i = 0; i < n; i++) out.push(C.lgrey);
    pairs.forEach(function (p) {
      String(p[0]).split(',').forEach(function (part) {
        var ab = part.split('-'), a = +ab[0], b = ab.length > 1 ? +ab[1] : a;
        for (var k = a; k <= b; k++) out[k] = C[p[1]] || p[1];
      });
    });
    return out;
  }

  var SAMPLES = {};
  SAMPLES.vuon = map(50, [['0', 'sky'], ['1', 'grass'], ['2-9', 'ray'], ['10', 'sun'], ['11,12', 'w'], ['13', 'lbrown'], ['14,15', 'pink'], ['16,17', 'lpink'], ['18', 'dbrown'],
    ['19,20,27,28', 'green'], ['21-25', 'red'], ['26,34', 'yellow'], ['29-33', 'purple'], ['35-37,39-41', 'green'], ['38', 'orange'], ['42', 'mag'], ['43', 'lilac'], ['44,45', 'purple'],
    ['46,47', 'orange'], ['48', 'lorange'], ['49', 'olive']]);
  SAMPLES.dongvat = map(56, [['0', 'sky'], ['1', 'grass'], ['2-9', 'ray'], ['10', 'sun'], ['11', 'w'], ['12', 'brown'], ['13', 'green'], ['14-16', 'red'], ['17', 'lyellow'], ['18', 'red'],
    ['19', 'brown'], ['20', 'yellow'], ['21,22', 'sky'], ['23,24', 'lgrey'], ['25,26', 'lpink'], ['27-30', 'lgrey'], ['31', 'w'], ['32-36', 'orange'], ['37,38', 'lorange'],
    ['39,40', 'yellow'], ['41', 'orange'], ['42', 'gold'], ['43,44', 'green'], ['45-49', 'pink'], ['50', 'yellow'], ['51,52', 'blue'], ['53,54', 'purple'], ['55', 'dbrown']]);
  SAMPLES.bien = map(41, [['0', 'sky'], ['1-8', 'ray'], ['9', 'sun'], ['10', 'blue'], ['11', 'lyellow'], ['12', 'green'], ['13', 'grass'], ['14', 'pink'], ['15,16', 'yellow'], ['17', 'orange'],
    ['18', 'w'], ['19', 'purple'], ['20', 'lilac'], ['21-25', 'grass'], ['26', 'dgreen'], ['27', 'green'], ['28', 'orange'], ['29,30', 'w'], ['31', 'red'], ['32-36', 'sky'],
    ['37', 'grey'], ['38', 'lteal'], ['39', 'dblue'], ['40', 'red']]);
  SAMPLES.rung = map(62, [['0', 'sky'], ['1', 'lblue'], ['2', 'lgreen'], ['3,4', 'w'], ['5', 'grass'], ['6-13', 'ray'], ['14', 'sun'], ['15', 'w'], ['16,21', 'brown'], ['17', 'green'],
    ['18-20', 'red'], ['22', 'dgreen'], ['23-25', 'orange'], ['26', 'blue'], ['27', 'green'], ['28,29', 'w'], ['30,31', 'dgreen'], ['32,33', 'brown'], ['34,35,38', 'tan'],
    ['36,37', 'dbrown'], ['39,40', 'cream'], ['41,42,49,50', 'green'], ['43-47', 'pink'], ['48,56', 'yellow'], ['51-55', 'purple'], ['57,58', 'orange'], ['59,60', 'yellow'], ['61', 'dbrown']]);
  SAMPLES.thanhpho = map(78, [['0', 'sky'], ['1-8', 'ray'], ['9', 'sun'], ['10,11', 'w'], ['12', 'pink'], ['13-21,23-34,36-44,48', 'lyellow'], ['22', 'blue'], ['35', 'orange'],
    ['45', 'red'], ['46', 'lorange'], ['47', 'brown'], ['49', 'lgrey'], ['50', 'dgrey'], ['51-55', 'w'], ['56', 'green'], ['57', 'dblue'], ['58', 'sky'], ['59,61', 'black'],
    ['60,62', 'grey'], ['63', 'w'], ['64', 'dblue'], ['65', 'navy'], ['66,69,72', 'w'], ['67', 'yellow'], ['68', 'gold'], ['70', 'green'], ['71', 'dgreen'], ['73', 'brown'],
    ['74', 'grass'], ['75-77', 'red']]);
  SAMPLES.phongthinghiem = map(24, [['0', 'lyellow'], ['1', 'brown'], ['2', 'tan'], ['3', 'red'], ['4', 'dblue'], ['5', 'yellow'], ['6', 'green'], ['7,10,12,13,15', 'sky'],
    ['8', 'purple'], ['9', 'brown'], ['11', 'green'], ['14', 'orange'], ['16', 'pink'], ['17,20', 'lilac'], ['18', 'lgreen'], ['19', 'lpink'], ['21', 'lorange'], ['22', 'yellow'], ['23', 'w']]);

  /* ---------- 4 tranh mới: hình to, nét đậm, vùng khép kín ---------- */
  function pen() {
    var cols = [];
    var o = {
      cols: cols,
      f: function (tag, attrs, col) { cols.push(C[col] || col); return '<' + tag + ' class="f" ' + attrs + '/>'; },
      p: function (d, col, extra) { return o.f('path', 'd="' + d + '"' + (extra || ''), col); },
      c: function (cx, cy, r, col) { return o.f('circle', 'cx="' + cx + '" cy="' + cy + '" r="' + r + '"', col); },
      e: function (cx, cy, rx, ry, col, rot) { return o.f('ellipse', 'cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : ''), col); },
      r: function (x, y, w, h, rx, col) { return o.f('rect', 'x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '"', col); }
    };
    return o;
  }
  function l(d) { return '<path class="l" fill="none" d="' + d + '"/>'; }
  function eye(cx, cy, r) { return '<circle class="e" fill="' + INK + '" stroke="none" cx="' + cx + '" cy="' + cy + '" r="' + (r || 6) + '"/>'; }
  function smile(cx, cy, w) { w = w || 14; return l('M' + (cx - w) + ' ' + cy + ' Q' + cx + ' ' + (cy + w) + ' ' + (cx + w) + ' ' + cy); }
  function face(cx, cy, gap, r) { gap = gap || 18; return eye(cx - gap, cy, r) + eye(cx + gap, cy, r) + smile(cx, cy + 14, gap * 0.7); }
  function cloud(o, cx, cy, s, col) {
    var k = function (v) { return (v * s).toFixed(1); }, X = function (v) { return (cx + v * s).toFixed(1); }, Y = function (v) { return (cy + v * s).toFixed(1); };
    return o.p('M' + X(-70) + ' ' + Y(25) + ' C' + X(-98) + ' ' + Y(25) + ' ' + X(-98) + ' ' + Y(-12) + ' ' + X(-62) + ' ' + Y(-12) + ' C' + X(-60) + ' ' + Y(-48) + ' ' + X(-14) + ' ' + Y(-52) + ' ' + X(0) + ' ' + Y(-30) +
      ' C' + X(16) + ' ' + Y(-58) + ' ' + X(66) + ' ' + Y(-46) + ' ' + X(62) + ' ' + Y(-12) + ' C' + X(98) + ' ' + Y(-12) + ' ' + X(98) + ' ' + Y(25) + ' ' + X(70) + ' ' + Y(25) + ' Z', col || 'w') + (k ? '' : '');
  }
  function sun(o, cx, cy, r) {
    var s = '';
    for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += l('M' + (cx + (r + 10) * Math.cos(a)).toFixed(1) + ' ' + (cy + (r + 10) * Math.sin(a)).toFixed(1) + ' L' + (cx + (r + 34) * Math.cos(a)).toFixed(1) + ' ' + (cy + (r + 34) * Math.sin(a)).toFixed(1)); }
    return s + o.c(cx, cy, r, 'sun') + face(cx, cy - 6, r * 0.34, 5);
  }
  function flower(o, cx, cy, r, petal, mid) {
    var s = o.r(cx - 5, cy, 10, r * 3, 5, 'green') + o.e(cx + 16, cy + r * 2, r * 0.9, r * 0.45, 'green', -30);
    for (var i = 0; i < 5; i++) { var a = -Math.PI / 2 + i * Math.PI * 2 / 5; s += o.c((cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1), (r * 0.72).toFixed(1), petal); }
    return s + o.c(cx, cy, r * 0.62, mid || 'yellow');
  }
  function frame(o, col) { return o.f('rect', 'x="2" y="2" width="796" height="596"', col || 'sky'); }

  var NEW = {};
  /* Cầu vồng và khinh khí cầu */
  NEW.cauvong = function () {
    var o = pen(), s = frame(o, 'sky');
    var bands = ['red', 'orange', 'yellow', 'green', 'blue', 'dblue', 'purple'], cx = 400, cy = 470;
    bands.forEach(function (b, k) {
      var R = 320 - 30 * k, r = R - 30;
      s += o.p('M' + (cx - R) + ' ' + cy + ' A' + R + ' ' + R + ' 0 0 1 ' + (cx + R) + ' ' + cy + ' L' + (cx + r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 0 ' + (cx - r) + ' ' + cy + ' Z', b);
    });
    s += o.p('M' + (cx - 110) + ' ' + cy + ' A110 110 0 0 1 ' + (cx + 110) + ' ' + cy + ' Z', 'sky');
    s += sun(o, 86, 90, 42) + cloud(o, 110, 440, 1.25) + cloud(o, 690, 440, 1.25);
    /* khinh khí cầu */
    s += o.p('M660 52 C740 52 762 130 726 186 L694 232 L626 232 L594 186 C558 130 580 52 660 52 Z', 'red') +
      o.p('M660 52 C690 72 698 160 682 232 L638 232 C622 160 630 72 660 52 Z', 'yellow') +
      l('M632 232 L640 262 M688 232 L680 262') + o.r(632, 260, 56, 36, 6, 'brown');
    /* đồi và hoa */
    s += o.p('M2 500 C160 450 300 470 420 500 C560 535 700 470 798 488 L798 598 L2 598 Z', 'grass') +
      o.p('M2 560 C200 530 420 548 560 566 C660 578 740 560 798 552 L798 598 L2 598 Z', 'green');
    s += flower(o, 250, 482, 18, 'pink') + flower(o, 560, 500, 18, 'purple') + flower(o, 740, 476, 16, 'orange');
    return { svg: s, cols: o.cols };
  };
  /* Đội bút sáp ECOCRAYON */
  NEW.butsap = function () {
    var o = pen(), s = frame(o, 'sky') + sun(o, 90, 92, 44) + cloud(o, 420, 86, 1.1) + cloud(o, 640, 60, 0.8);
    s += o.p('M2 470 C200 440 600 446 798 470 L798 598 L2 598 Z', 'grass');
    var team = [[130, 'red', 'mag'], [310, 'yellow', 'gold'], [490, 'green', 'dgreen'], [670, 'dblue', 'navy']];
    team.forEach(function (t, k) {
      var x = t[0], top = k % 2 ? 220 : 200;
      s += o.e(x - 22, 520, 22, 13, t[2]) + o.e(x + 22, 520, 22, 13, t[2]);
      s += o.p('M' + (x - 46) + ' ' + (top + 62) + ' L' + (x - 18) + ' ' + (top - 2) + ' Q' + x + ' ' + (top - 22) + ' ' + (x + 18) + ' ' + (top - 2) + ' L' + (x + 46) + ' ' + (top + 62) + ' Z', 'lbrown');
      s += o.p('M' + (x - 18) + ' ' + (top - 2) + ' Q' + x + ' ' + (top - 22) + ' ' + (x + 18) + ' ' + (top - 2) + ' L' + (x + 9) + ' ' + (top + 18) + ' L' + (x - 9) + ' ' + (top + 18) + ' Z', t[1]);
      s += o.r(x - 46, top + 60, 92, 452 - top, 18, t[1]);
      s += o.r(x - 34, top + 140, 68, 74, 12, 'cream');
      s += o.p('M' + x + ' ' + (top + 200) + ' C' + (x - 26) + ' ' + (top + 186) + ' ' + (x - 20) + ' ' + (top + 154) + ' ' + x + ' ' + (top + 152) + ' C' + (x + 20) + ' ' + (top + 154) + ' ' + (x + 26) + ' ' + (top + 186) + ' ' + x + ' ' + (top + 200) + ' Z', 'green');
      s += o.r(x - 46, 470, 92, 22, 6, t[2]);
      s += face(x, top + 98, 15, 6);
      s += l('M' + (x - 46) + ' ' + (top + 150) + ' q-28 -10 -34 -40 M' + (x + 46) + ' ' + (top + 150) + ' q28 -10 34 -40');
    });
    return { svg: s, cols: o.cols };
  };
  /* Bạn nhím và cây táo */
  NEW.nhim = function () {
    var o = pen(), s = frame(o, 'sky') + sun(o, 700, 90, 42) + cloud(o, 440, 80, 1);
    s += o.p('M2 430 C220 400 520 416 798 440 L798 598 L2 598 Z', 'grass');
    /* cây táo */
    s += o.p('M118 520 L130 290 L170 290 L184 520 Z', 'brown');
    s += o.p('M60 300 C10 290 14 210 60 200 C50 130 130 100 170 140 C210 100 290 140 262 200 C300 230 280 300 230 300 C200 330 100 330 60 300 Z', 'green');
    [[96, 210], [170, 182], [222, 244], [120, 274]].forEach(function (a) { s += o.c(a[0], a[1], 20, 'red'); });
    s += o.c(214, 506, 18, 'red');
    /* nhím */
    var cx = 520, cy = 510, pts = [];
    for (var i = 0; i <= 18; i++) { var a = Math.PI + i * Math.PI / 18, R = i % 2 ? 172 : 136; pts.push((cx + R * Math.cos(a)).toFixed(1) + ' ' + (cy + R * 0.85 * Math.sin(a)).toFixed(1)); }
    s += o.e(450, 532, 26, 14, 'tan') + o.e(560, 532, 26, 14, 'tan');
    s += o.p('M' + pts.join(' L') + ' Z', 'brown');
    s += o.c(540, 380, 26, 'red') + o.e(552, 352, 12, 6, 'green', -30);
    s += o.p('M360 500 C340 450 380 420 430 432 C460 440 476 480 470 512 C440 530 380 528 360 500 Z', 'skin');
    s += o.c(352, 486, 11, 'black') + eye(404, 466, 7) + smile(420, 492, 10);
    /* nấm */
    s += o.r(660, 492, 40, 56, 12, 'cream') + o.p('M610 500 Q680 404 750 500 Z', 'red') + o.c(660, 470, 10, 'w') + o.c(700, 456, 9, 'w');
    s += o.r(752, 526, 24, 34, 8, 'cream') + o.p('M728 532 Q764 476 800 532 Z', 'orange');
    s += flower(o, 300, 470, 14, 'pink');
    return { svg: s, cols: o.cols };
  };
  /* Cá voi và con thuyền */
  NEW.cavoi = function () {
    var o = pen(), s = frame(o, 'sky') + sun(o, 700, 84, 40) + cloud(o, 430, 70, 1);
    s += o.p('M2 250 C60 230 120 270 180 250 C240 230 300 270 360 250 C420 230 480 270 540 250 C600 230 660 270 720 250 C760 236 790 250 798 254 L798 598 L2 598 Z', 'blue');
    s += o.p('M2 556 C200 536 600 540 798 560 L798 598 L2 598 Z', 'lyellow');
    /* thuyền */
    s += o.r(145, 112, 10, 140, 4, 'brown') + o.p('M160 120 L160 232 L246 232 Z', 'w') + o.p('M140 140 L140 232 L80 232 Z', 'orange');
    s += o.p('M56 240 L250 240 L218 296 L88 296 Z', 'red');
    /* cá voi */
    s += o.p('M690 420 C730 400 756 364 770 330 C786 372 768 404 744 414 C774 414 792 444 792 466 C760 452 730 444 700 448 Z', 'dblue');
    s += o.p('M300 424 C300 334 420 304 540 322 C640 338 694 384 704 432 C708 482 652 522 560 522 L380 522 C330 522 300 484 300 424 Z', 'dblue');
    s += o.p('M318 462 C360 500 430 510 500 506 C570 502 630 490 668 470 C646 510 596 522 560 522 L380 522 C346 522 324 498 318 462 Z', 'lblue');
    s += o.p('M470 470 C492 504 536 514 560 504 C540 482 508 470 470 470 Z', 'navy');
    s += eye(372, 404, 8) + smile(380, 436, 14);
    [[390, 262], [424, 236], [458, 262]].forEach(function (d) { s += o.p('M' + d[0] + ' ' + (d[1] - 22) + ' C' + (d[0] + 14) + ' ' + d[1] + ' ' + (d[0] + 12) + ' ' + (d[1] + 14) + ' ' + d[0] + ' ' + (d[1] + 14) + ' C' + (d[0] - 12) + ' ' + (d[1] + 14) + ' ' + (d[0] - 14) + ' ' + d[1] + ' ' + d[0] + ' ' + (d[1] - 22) + ' Z', 'sky'); });
    /* cá nhỏ */
    s += o.p('M196 440 L226 420 L226 460 Z', 'yellow') + o.e(160, 440, 40, 24, 'orange') + eye(140, 434, 5);
    s += o.p('M262 520 L284 506 L284 534 Z', 'pink') + o.e(236, 520, 28, 17, 'purple') + eye(222, 516, 4);
    s += o.c(120, 360, 12, 'w') + o.c(640, 300, 10, 'w') + o.c(90, 520, 9, 'w');
    return { svg: s, cols: o.cols };
  };

  var cache = {};
  function built(id) { if (!cache[id]) cache[id] = NEW[id](); return cache[id]; }
  var oldInner = A.pageInner;
  A.pageInner = function (id) {
    if (NEW[id]) return '<g fill="#FFFFFF" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">' + built(id).svg + '</g>';
    return oldInner(id);
  };
  /* màu mẫu của tranh (đã chọn đúng ô trong hộp màu) */
  EC.pageSample = function (id) {
    var cols = NEW[id] ? built(id).cols : SAMPLES[id];
    if (!cols) return null;
    return cols.map(function (h) { return PAL[EC.nearestPal(h)]; });
  };
  /* tranh mẫu đã tô (SVG đầy đủ) */
  EC.sampleSVG = function (id, cls) {
    var cols = EC.pageSample(id), inner = A.pageInner(id), i = -1;
    if (cols) inner = inner.replace(/class="f"/g, function () { i++; return 'class="f" fill="' + (cols[i] || '#FFFFFF') + '"'; });
    return '<svg class="' + (cls || '') + '" viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + inner.replace('stroke-width="5"', 'stroke-width="6"') + '</svg>';
  };

  /* thêm 4 tranh mới vào danh sách (trước "Giấy trắng") */
  var add = [
    { id: 'cauvong', name: 'Cầu vồng', story: ['Cầu vồng có mấy màu?', 'Khinh khí cầu bay đi đâu?', 'Bé thích màu nào nhất?'] },
    { id: 'butsap', name: 'Đội bút sáp', story: ['Có mấy bạn bút sáp?', 'Bạn nào màu vàng?', 'Đặt tên cho các bạn nhé!'] },
    { id: 'nhim', name: 'Bạn nhím', story: ['Nhím mang gì trên lưng?', 'Cây có mấy quả táo?', 'Nhím đi đâu vậy?'] },
    { id: 'cavoi', name: 'Cá voi', story: ['Cá voi phun nước kìa!', 'Thuyền có mấy cánh buồm?', 'Làm gì để biển sạch?'] }
  ];
  var at = EC.PAGES.findIndex(function (p) { return p.id === 'trang'; });
  if (at < 0) at = EC.PAGES.length;
  add.forEach(function (p) { if (!EC.PAGES.some(function (q) { return q.id === p.id; })) EC.PAGES.splice(at++, 0, p); });
  /* tên tranh ngắn hơn */
  var SHORT = { vuon: 'Vườn rau', dongvat: 'Con vật', bien: 'Biển xanh', rung: 'Khu rừng', thanhpho: 'Thành phố', phongthinghiem: 'Thí nghiệm', trang: 'Giấy trắng' };
  EC.PAGES.forEach(function (p) { if (SHORT[p.id]) p.name = SHORT[p.id]; });
})();
