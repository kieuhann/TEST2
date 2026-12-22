/* ECOCRAYON – Bộ minh họa hoạt hình 3D nét nổi tươi sáng, bắt mắt, đồng nhất phong cách
   cho Trường Học ECOCRAYON, 4 Lớp Học và 4 Vùng Khám Phá (không đặt chữ trong ảnh để tránh đè chữ). */
(function () {
  'use strict';
  var K = '#2A1E5C';

  function star(cx, cy, r, fill) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.45 : r;
      pts.push((cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="' + (fill || '#FFD84A') + '" stroke="' + K + '" stroke-width="2.4" stroke-linejoin="round"/>';
  }
  function cloud(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')" fill="#FFFFFF" stroke="' + K + '" stroke-width="2.6" stroke-linejoin="round">' +
      '<path d="M12 36 C2 36 2 20 14 19 C16 6 36 2 46 13 C56 6 74 12 72 24 C82 25 82 36 70 36 Z"/>' +
      '<path d="M16 32 H68" stroke="#E2F4FF" stroke-width="4" stroke-linecap="round"/></g>';
  }
  function tree(x, y, s, c1, c2, c3) {
    c1 = c1 || '#3EC459'; c2 = c2 || '#299B42'; c3 = c3 || '#8CF08A';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<ellipse cx="42" cy="108" rx="30" ry="8" fill="rgba(42,30,92,.16)"/>' +
      '<path d="M34 62 L32 106 Q42 110 52 106 L50 62 Z" fill="#A66A3E" stroke="' + K + '" stroke-width="3"/>' +
      '<path d="M38 66 V103" stroke="#CE905E" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="42" cy="44" r="32" fill="' + c2 + '" stroke="' + K + '" stroke-width="3"/>' +
      '<circle cx="22" cy="52" r="20" fill="' + c1 + '" stroke="' + K + '" stroke-width="2.8"/>' +
      '<circle cx="62" cy="52" r="20" fill="' + c2 + '" stroke="' + K + '" stroke-width="2.8"/>' +
      '<circle cx="40" cy="34" r="23" fill="' + c1 + '"/>' +
      '<ellipse cx="32" cy="24" rx="13" ry="8" fill="' + c3 + '" opacity=".9"/>' +
    '</g>';
  }
  function flower(x, y, s, pet, cen) {
    var p = '';
    for (var i = 0; i < 5; i++) {
      var a = i * 72;
      p += '<ellipse cx="0" cy="-12" rx="7" ry="10" fill="' + (pet || '#FF6BA8') + '" stroke="' + K + '" stroke-width="2.2" transform="rotate(' + a + ')"/>';
    }
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<line x1="0" y1="0" x2="0" y2="28" stroke="#2D9B45" stroke-width="4" stroke-linecap="round"/>' +
      p + '<circle r="7.5" fill="' + (cen || '#FFD84A') + '" stroke="' + K + '" stroke-width="2.2"/></g>';
  }
  function butterfly(x, y, s, c1, c2) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')" class="as-float">' +
      '<ellipse cx="-10" cy="-6" rx="11" ry="8" fill="' + (c1 || '#FF6BA8') + '" stroke="' + K + '" stroke-width="2.2" transform="rotate(-24 -10 -6)"/>' +
      '<ellipse cx="10" cy="-6" rx="11" ry="8" fill="' + (c1 || '#FF6BA8') + '" stroke="' + K + '" stroke-width="2.2" transform="rotate(24 10 -6)"/>' +
      '<ellipse cx="-8" cy="7" rx="8" ry="6" fill="' + (c2 || '#FFD84A') + '" stroke="' + K + '" stroke-width="2.2" transform="rotate(20 -8 7)"/>' +
      '<ellipse cx="8" cy="7" rx="8" ry="6" fill="' + (c2 || '#FFD84A') + '" stroke="' + K + '" stroke-width="2.2" transform="rotate(-20 8 7)"/>' +
      '<ellipse cx="0" cy="0" rx="3" ry="12" fill="' + K + '"/>' +
    '</g>';
  }

  /* =====================================================================
     1. TRƯỜNG HỌC ECOCRAYON (HOẠT HÌNH 3D NÉT NỔI RỰC RỠ, KHÔNG ĐÈ CHỮ)
     ===================================================================== */
  function school() {
    var fenceCols = ['#FF5E9C', '#FF8A1F', '#FFD23F', '#35C95A', '#2E9BFF', '#9B5DE5'];
    var fenceL = '', fenceR = '';
    for (var i = 0; i < 6; i++) {
      var fx1 = 36 + i * 28, fx2 = 602 + i * 28;
      var c = fenceCols[i % 6];
      fenceL += '<path d="M' + fx1 + ' 396 V356 L' + (fx1 + 10) + ' 340 L' + (fx1 + 20) + ' 356 V396 Z" fill="' + c + '" stroke="' + K + '" stroke-width="2.6" stroke-linejoin="round"/>';
      fenceR += '<path d="M' + fx2 + ' 396 V356 L' + (fx2 + 10) + ' 340 L' + (fx2 + 20) + ' 356 V396 Z" fill="' + c + '" stroke="' + K + '" stroke-width="2.6" stroke-linejoin="round"/>';
    }
    return '<svg class="as-svg" viewBox="0 0 800 450" role="img" aria-label="Trường Học ECOCRAYON">' +
      '<defs>' +
        '<linearGradient id="asSchSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7FD4FF"/><stop offset="65%" stop-color="#D7F3FF"/><stop offset="100%" stop-color="#FFF7D6"/></linearGradient>' +
        '<linearGradient id="asSchRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FF866B"/><stop offset="100%" stop-color="#EE4F4A"/></linearGradient>' +
        '<linearGradient id="asSchWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFDF5"/><stop offset="100%" stop-color="#FFE9BE"/></linearGradient>' +
        '<linearGradient id="asSchGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8AE66C"/><stop offset="100%" stop-color="#52BF45"/></linearGradient>' +
      '</defs>' +
      '<rect width="800" height="450" fill="url(#asSchSky)"/>' +
      /* Cầu vồng mềm phía sau trường */
      ['#FF5E8A', '#FF9933', '#FFD84A', '#45CF65', '#3B9EFF', '#9B6BFF'].map(function (c, k) {
        var r = 270 - k * 10;
        return '<path d="M' + (400 - r) + ' 276 A' + r + ' ' + (r * 0.72) + ' 0 0 1 ' + (400 + r) + ' 276" fill="none" stroke="' + c + '" stroke-width="10" opacity=".48"/>';
      }).join('') +
      /* Mặt trời cười */
      '<g transform="translate(696 70)"><circle r="44" fill="#FFF2A6" opacity=".55"/><circle r="30" fill="#FFD84A" stroke="' + K + '" stroke-width="3"/>' +
        '<circle cx="-8" cy="-3" r="2.8" fill="' + K + '"/><circle cx="8" cy="-3" r="2.8" fill="' + K + '"/><path d="M-7 6 Q0 12 7 6" fill="none" stroke="' + K + '" stroke-width="2.5" stroke-linecap="round"/></g>' +
      cloud(64, 44, 0.95) + cloud(500, 34, 0.8) +
      /* Đồi xanh & sân trường */
      '<path d="M0 284 Q180 230 390 264 T800 258 V450 H0 Z" fill="#A9EE84" stroke="' + K + '" stroke-width="2.8"/>' +
      '<path d="M0 318 Q250 288 520 308 T800 302 V450 H0 Z" fill="url(#asSchGrass)"/>' +
      /* Lối đi lát gạch pastel dẫn vào cửa */
      '<path d="M332 450 L368 320 H432 L468 450 Z" fill="#FFF0C8" stroke="' + K + '" stroke-width="3"/>' +
      '<path d="M358 358 H442 M350 392 H450 M342 426 H458" stroke="#E4C185" stroke-width="3" stroke-dasharray="12 8"/>' +
      /* Bóng đổ tòa nhà */
      '<ellipse cx="400" cy="322" rx="238" ry="18" fill="rgba(42,30,92,.18)"/>' +

      /* Cánh trái + tấm pin mặt trời */
      '<rect x="190" y="182" width="122" height="136" rx="14" fill="url(#asSchWall)" stroke="' + K + '" stroke-width="3.2"/>' +
      '<polygon points="174,188 202,140 318,140 318,188" fill="#46B8F2" stroke="' + K + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<polygon points="212,148 268,148 260,178 204,178" fill="#2A65C2" stroke="' + K + '" stroke-width="2.4"/>' +
      '<path d="M236 148 L228 178 M208 163 H264" stroke="#8AD4FF" stroke-width="2"/>' +
      /* Cánh phải + cối xay gió nhỏ */
      '<rect x="488" y="182" width="122" height="136" rx="14" fill="url(#asSchWall)" stroke="' + K + '" stroke-width="3.2"/>' +
      '<polygon points="626,188 598,140 482,140 482,188" fill="#48CE6C" stroke="' + K + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<g transform="translate(558 140)"><rect x="-4" y="-36" width="8" height="36" fill="#FFFFFF" stroke="' + K + '" stroke-width="2.4"/>' +
        '<g class="as-spin" style="transform-origin:0 -36px"><g transform="translate(0 -36)" fill="#FFE066" stroke="' + K + '" stroke-width="2.2">' +
          '<ellipse cy="-14" rx="5" ry="14"/><ellipse cy="14" rx="5" ry="14"/><ellipse cx="-14" rx="14" ry="5"/><ellipse cx="14" rx="14" ry="5"/><circle r="5" fill="#FF5E8A"/></g></g></g>' +

      /* Khối trung tâm 2 tầng nổi bật */
      '<rect x="302" y="128" width="196" height="192" rx="16" fill="url(#asSchWall)" stroke="' + K + '" stroke-width="3.5"/>' +
      '<rect x="302" y="218" width="196" height="12" fill="#FFD23F" stroke="' + K + '" stroke-width="2.4"/>' +
      '<polygon points="280,140 400,66 520,140" fill="url(#asSchRoof)" stroke="' + K + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      /* Đồng hồ tròn trên mái */
      '<circle cx="400" cy="112" r="20" fill="#FFFFFF" stroke="' + K + '" stroke-width="3"/>' +
      '<path d="M400 112 V100 M400 112 L409 115" stroke="' + K + '" stroke-width="2.8" stroke-linecap="round"/>' +
      '<circle cx="400" cy="112" r="3" fill="#FF4F9A"/>' +

      /* Cửa sổ vòm nhiều màu */
      [[216, 206, '#A8E4FF'], [264, 206, '#FFE394'], [216, 260, '#C8F7D4'], [264, 260, '#A8E4FF'],
       [504, 206, '#FFD1E6'], [552, 206, '#A8E4FF'], [504, 260, '#A8E4FF'], [552, 260, '#FFE394'],
       [332, 160, '#A8E4FF'], [382, 152, '#D7F4FF'], [432, 160, '#A8E4FF']
      ].map(function (w) {
        return '<rect x="' + w[0] + '" y="' + w[1] + '" width="36" height="42" rx="16" fill="' + w[2] + '" stroke="' + K + '" stroke-width="2.8"/>' +
          '<path d="M' + (w[0] + 18) + ' ' + w[1] + ' V' + (w[1] + 42) + ' M' + w[0] + ' ' + (w[1] + 22) + ' H' + (w[0] + 36) + '" stroke="#fff" stroke-width="2.4"/>';
      }).join('') +

      /* Cửa chính có mái sọc */
      '<rect x="356" y="242" width="88" height="78" rx="16" fill="#FF9D3B" stroke="' + K + '" stroke-width="3.2"/>' +
      '<path d="M344 252 Q400 226 456 252 L450 266 H350 Z" fill="#FF5E8A" stroke="' + K + '" stroke-width="3"/>' +
      '<path d="M368 242 L366 266 M390 238 L390 266 M410 238 L410 266 M432 242 L434 266" stroke="#FFF8DB" stroke-width="6"/>' +
      '<rect x="366" y="266" width="32" height="52" rx="6" fill="#FFD23F" stroke="' + K + '" stroke-width="2.6"/>' +
      '<rect x="402" y="266" width="32" height="52" rx="6" fill="#FFD23F" stroke="' + K + '" stroke-width="2.6"/>' +
      '<circle cx="392" cy="296" r="3.8" fill="' + K + '"/><circle cx="408" cy="296" r="3.8" fill="' + K + '"/>' +

      /* Cây xanh, cầu trượt & luống hoa */
      tree(52, 200, 1.05, '#47CC62', '#2EA348', '#9BF598') +
      tree(652, 204, 1.02, '#5BD87C', '#33A854', '#A5F7B4') +
      /* Cầu trượt mini bên phải */
      '<g transform="translate(610 296)">' +
        '<path d="M20 74 L34 22 H54 L40 74" fill="none" stroke="' + K + '" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M26 38 H48 M23 54 H44" stroke="#FFD23F" stroke-width="4.5" stroke-linecap="round"/>' +
        '<path d="M46 24 Q82 32 114 74 L98 78 Q70 42 40 36 Z" fill="#FF5E9C" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="28" y="14" width="28" height="13" rx="5" fill="#46B8F2" stroke="' + K + '" stroke-width="2.6"/>' +
      '</g>' +
      /* Hàng rào bút chì cầu vồng hai bên */
      '<rect x="32" y="366" width="174" height="10" rx="5" fill="#FFF7DF" stroke="' + K + '" stroke-width="2.4"/>' + fenceL +
      '<rect x="598" y="366" width="174" height="10" rx="5" fill="#FFF7DF" stroke="' + K + '" stroke-width="2.4"/>' + fenceR +
      flower(252, 378, 0.9, '#FF5E9C') + flower(282, 386, 0.8, '#FFD23F', '#FF7A1F') + flower(516, 382, 0.9, '#9B5DE5') + flower(546, 388, 0.8, '#FF8A1F') +
      butterfly(166, 134, 0.95, '#FF6BA8', '#FFD84A') +
    '</svg>';
  }

  /* =====================================================================
     2. 4 VÙNG KHÁM PHÁ (NÂNG CẤP TỪ BẢN ĐỒ HOẠT HÌNH 3D NÉT NỔI RỰC RỠ)
     ===================================================================== */
  function zoneSacMau() {
    var rb = ['#FF4D6D', '#FF8F2B', '#FFD83B', '#44CA5E', '#3A94F0', '#9B5DE5'].map(function (c, i) {
      var r = 240 - i * 14;
      return '<path d="M' + (400 - r) + ' 274 A' + r + ' ' + (r * 0.85) + ' 0 0 1 ' + (400 + r) + ' 274" fill="none" stroke="' + c + '" stroke-width="14"/>';
    }).join('');
    return '<svg class="as-svg" viewBox="0 0 800 450" role="img" aria-label="Vương quốc sắc màu">' +
      '<defs>' +
        '<linearGradient id="z1Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87DCFF"/><stop offset="70%" stop-color="#DFF6FF"/><stop offset="100%" stop-color="#FFFBE0"/></linearGradient>' +
        '<linearGradient id="z1Hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9BE86C"/><stop offset="100%" stop-color="#53BE46"/></linearGradient>' +
      '</defs>' +
      '<rect width="800" height="450" fill="url(#z1Sky)"/>' +
      rb +
      cloud(52, 48, 1.0) + cloud(624, 54, 0.95) +
      /* Mặt trời tỏa nắng */
      '<circle cx="696" cy="110" r="34" fill="#FFD84A" stroke="' + K + '" stroke-width="3"/>' +
      /* Đồi cỏ nhiều lớp có chiều sâu */
      '<path d="M0 278 Q200 218 420 264 T800 248 V450 H0 Z" fill="#B5F08B" stroke="' + K + '" stroke-width="3"/>' +
      '<path d="M0 308 Q260 270 520 302 T800 292 V450 H0 Z" fill="url(#z1Hill)" stroke="' + K + '" stroke-width="3"/>' +
      /* Lối gỗ uốn lượn */
      '<path d="M350 450 Q382 365 408 296 H434 Q422 365 456 450 Z" fill="#F2C88A" stroke="' + K + '" stroke-width="3"/>' +
      tree(28, 174, 1.0, '#46CA62', '#2E9D46', '#9DF29B') +
      tree(670, 178, 0.98, '#58D678', '#33A854', '#A6F7B4') +
      /* Luống gỗ trồng rau củ trái (Cà rốt + Củ dền) */
      '<g transform="translate(86 306)">' +
        '<ellipse cx="122" cy="96" rx="120" ry="14" fill="rgba(42,30,92,.16)"/>' +
        '<rect x="10" y="34" width="224" height="58" rx="14" fill="#D59154" stroke="' + K + '" stroke-width="3.2"/>' +
        '<ellipse cx="122" cy="36" rx="108" ry="16" fill="#7D4F2D" stroke="' + K + '" stroke-width="2.8"/>' +
        /* Cà rốt lớn chuẩn hình dáng */
        '<g transform="translate(36 -28)">' +
          '<path d="M22 44 L54 44 L38 112 Z" fill="#FF841F" stroke="' + K + '" stroke-width="3.2" stroke-linejoin="round"/>' +
          '<path d="M30 62 H46 M33 78 H43" stroke="#C95600" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path d="M38 44 L18 14 M38 44 V6 M38 44 L58 14" stroke="#2FA346" stroke-width="6" stroke-linecap="round"/>' +
          '<circle cx="18" cy="14" r="10" fill="#58D86E" stroke="' + K + '" stroke-width="2.4"/>' +
          '<circle cx="38" cy="6" r="12" fill="#44C45B" stroke="' + K + '" stroke-width="2.4"/>' +
          '<circle cx="58" cy="14" r="10" fill="#58D86E" stroke="' + K + '" stroke-width="2.4"/>' +
        '</g>' +
        /* Củ dền mũm mĩm */
        '<g transform="translate(122 -24)">' +
          '<circle cx="38" cy="60" r="28" fill="#D43678" stroke="' + K + '" stroke-width="3.2"/>' +
          '<ellipse cx="28" cy="50" rx="8" ry="5" fill="#FF85B8" opacity=".6" transform="rotate(-30 28 50)"/>' +
          '<path d="M38 32 L18 6 M38 32 V0 M38 32 L58 6" stroke="#9B2358" stroke-width="5" stroke-linecap="round"/>' +
          '<ellipse cx="16" cy="4" rx="12" ry="17" fill="#46C45C" stroke="' + K + '" stroke-width="2.4" transform="rotate(-20 16 4)"/>' +
          '<ellipse cx="38" cy="-4" rx="13" ry="18" fill="#5BE073" stroke="' + K + '" stroke-width="2.4"/>' +
          '<ellipse cx="60" cy="4" rx="12" ry="17" fill="#46C45C" stroke="' + K + '" stroke-width="2.4" transform="rotate(20 60 4)"/>' +
        '</g>' +
      '</g>' +
      /* Luống phải (Hoa hướng dương + Cà chua đỏ + Cà tím) */
      '<g transform="translate(486 306)">' +
        '<ellipse cx="122" cy="96" rx="120" ry="14" fill="rgba(42,30,92,.16)"/>' +
        '<rect x="10" y="34" width="224" height="58" rx="14" fill="#D59154" stroke="' + K + '" stroke-width="3.2"/>' +
        '<ellipse cx="122" cy="36" rx="108" ry="16" fill="#7D4F2D" stroke="' + K + '" stroke-width="2.8"/>' +
        /* Cà chua chín mọng */
        '<g transform="translate(30 -16)">' +
          '<circle cx="28" cy="46" r="22" fill="#F03A3A" stroke="' + K + '" stroke-width="3"/>' +
          '<circle cx="20" cy="38" r="5" fill="#FFFFFF" opacity=".55"/>' +
          '<path d="M18 26 L28 32 L38 26 L31 20 L28 14 L25 20 Z" fill="#35B84F" stroke="' + K + '" stroke-width="2.2"/>' +
        '</g>' +
        /* Cà tím bóng bẩy */
        '<g transform="translate(96 -20)">' +
          '<path d="M24 22 C10 34 8 62 24 68 C40 74 48 56 44 36 C42 26 34 18 24 22 Z" fill="#7B3FB8" stroke="' + K + '" stroke-width="3"/>' +
          '<ellipse cx="20" cy="42" rx="4" ry="10" fill="#CFA4FF" opacity=".5" transform="rotate(14 20 42)"/>' +
          '<path d="M18 24 Q28 10 38 24 Q28 30 18 24 Z" fill="#39B852" stroke="' + K + '" stroke-width="2.4"/>' +
        '</g>' +
        /* Hoa hướng dương rực rỡ */
        '<g transform="translate(174 -34)">' +
          '<line x1="0" y1="24" x2="0" y2="70" stroke="#2D9B45" stroke-width="6" stroke-linecap="round"/>' +
          [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(function (a) {
            return '<ellipse cx="0" cy="-22" rx="7" ry="14" fill="#FFD43B" stroke="' + K + '" stroke-width="2.2" transform="rotate(' + a + ')"/>';
          }).join('') +
          '<circle r="15" fill="#7D4F2D" stroke="' + K + '" stroke-width="2.8"/>' +
          '<circle cx="-5" cy="-2" r="2.2" fill="#FFF"/><circle cx="5" cy="-2" r="2.2" fill="#FFF"/><path d="M-5 5 Q0 10 5 5" fill="none" stroke="#FFF" stroke-width="2" stroke-linecap="round"/>' +
        '</g>' +
      '</g>' +
      flower(326, 398, 0.95, '#FF6BA8') + flower(466, 404, 0.9, '#64B5F6') +
      butterfly(216, 154, 1.15, '#FF6BA8', '#FFD84A') + butterfly(582, 168, 1.0, '#6BC5FF', '#FFE066') +
      star(300, 74, 12, '#FFE066') + star(508, 70, 10, '#FFE066') +
    '</svg>';
  }

  function zonePhepThuat() {
    var flasks = [
      { x: 162, c: '#FF4F87', h: '#FF9BBC' },
      { x: 256, c: '#FFD23F', h: '#FFF1A8' },
      { x: 350, c: '#35C95A', h: '#98F5B0' },
      { x: 444, c: '#2E9BFF', h: '#9AD4FF' },
      { x: 538, c: '#9B5DE5', h: '#D7B5FF' },
      { x: 632, c: '#FF8A1F', h: '#FFC785' }
    ].map(function (f, idx) {
      var by = 276 + (idx % 2) * 8;
      return '<g transform="translate(' + f.x + ' ' + by + ')">' +
        '<ellipse cx="0" cy="84" rx="34" ry="8" fill="rgba(42,30,92,.2)"/>' +
        '<path d="M-12 0 H12 V26 L34 66 Q38 80 22 80 H-22 Q-38 80 -34 66 L-12 26 Z" fill="#FFFFFF" stroke="' + K + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M-24 48 H24 L32 66 Q35 77 22 77 H-22 Q-35 77 -32 66 Z" fill="' + f.c + '"/>' +
        '<ellipse cx="0" cy="48" rx="24" ry="6" fill="' + f.h + '"/>' +
        '<rect x="-15" y="-8" width="30" height="10" rx="5" fill="#E8C088" stroke="' + K + '" stroke-width="2.6"/>' +
        '<circle class="as-bub" cx="-4" cy="-24" r="6" fill="' + f.h + '" stroke="' + K + '" stroke-width="2"/>' +
        '<circle class="as-bub2" cx="8" cy="-42" r="4.5" fill="' + f.c + '" stroke="' + K + '" stroke-width="2"/>' +
      '</g>';
    }).join('');

    return '<svg class="as-svg" viewBox="0 0 800 450" role="img" aria-label="Phòng thí nghiệm phép thuật">' +
      '<defs>' +
        '<linearGradient id="z2Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D7C4FF"/><stop offset="65%" stop-color="#F1E7FF"/><stop offset="100%" stop-color="#FFF2D6"/></linearGradient>' +
        '<linearGradient id="z2Dome" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#B07AF5"/><stop offset="100%" stop-color="#7B45C7"/></linearGradient>' +
      '</defs>' +
      '<rect width="800" height="450" fill="url(#z2Sky)"/>' +
      /* Tia sáng lung linh */
      '<circle cx="400" cy="180" r="190" fill="#FFFFFF" opacity=".35"/>' +
      star(110, 74, 16, '#FFD84A') + star(690, 68, 18, '#FFD84A') + star(224, 52, 11, '#FF85B8') + star(576, 54, 12, '#6BC5FF') +
      /* Tòa nhà mái vòm phòng thí nghiệm (từ bản đồ nâng cấp 3D sắc nét!) */
      '<g transform="translate(230 62)">' +
        '<path d="M40 120 A130 92 0 0 1 300 120 Z" fill="url(#z2Dome)" stroke="' + K + '" stroke-width="3.6"/>' +
        '<path d="M170 28 V120 M105 46 Q120 82 112 120 M235 46 Q220 82 228 120" fill="none" stroke="#CBA5FF" stroke-width="3.5" opacity=".75"/>' +
        '<circle cx="170" cy="22" r="12" fill="#FFD84A" stroke="' + K + '" stroke-width="3"/>' +
        '<rect x="26" y="120" width="288" height="152" rx="16" fill="#C79BFF" stroke="' + K + '" stroke-width="3.6"/>' +
        '<rect x="134" y="176" width="72" height="96" rx="36" fill="#5D2E9E" stroke="' + K + '" stroke-width="3.2"/>' +
        '<circle cx="80" cy="184" r="24" fill="#FFE066" stroke="' + K + '" stroke-width="3.2"/>' +
        '<circle cx="260" cy="184" r="24" fill="#FFE066" stroke="' + K + '" stroke-width="3.2"/>' +
        '<circle cx="72" cy="176" r="6" fill="#FFFFFF" opacity=".7"/><circle cx="252" cy="176" r="6" fill="#FFFFFF" opacity=".7"/>' +
      '</g>' +
      /* Bàn thí nghiệm gỗ lớn phía trước với 6 bình cầu sắc tố cầu vồng */
      '<rect x="0" y="340" width="800" height="110" fill="#D49456" stroke="' + K + '" stroke-width="3.5"/>' +
      '<rect x="0" y="330" width="800" height="22" fill="#F4C282" stroke="' + K + '" stroke-width="3.2"/>' +
      flasks +
      star(76, 260, 14, '#FFD84A') + star(726, 248, 15, '#FFD84A') +
    '</svg>';
  }

  function zoneTaiChe() {
    var bins = [
      { x: 204, c: '#2E8BFF', h: '#78BDFF', ico: '📄' },
      { x: 312, c: '#FFD23F', h: '#FFF0A0', ico: '🧴' },
      { x: 420, c: '#8F9BB0', h: '#C4CEDE', ico: '🥫' },
      { x: 528, c: '#35C95A', h: '#8CF0A2', ico: '🍌' }
    ].map(function (b) {
      return '<g transform="translate(' + b.x + ' 298)">' +
        '<ellipse cx="34" cy="108" rx="36" ry="8" fill="rgba(42,30,92,.18)"/>' +
        '<rect x="4" y="18" width="60" height="86" rx="14" fill="' + b.c + '" stroke="' + K + '" stroke-width="3.2"/>' +
        '<rect x="-2" y="4" width="72" height="20" rx="10" fill="' + b.h + '" stroke="' + K + '" stroke-width="3.2"/>' +
        '<circle cx="34" cy="60" r="20" fill="#FFFFFF" stroke="' + K + '" stroke-width="2.4"/>' +
        '<text x="34" y="68" text-anchor="middle" font-size="22">' + b.ico + '</text>' +
      '</g>';
    }).join('');

    return '<svg class="as-svg" viewBox="0 0 800 450" role="img" aria-label="Thành phố tái chế">' +
      '<defs>' +
        '<linearGradient id="z3Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87D8FF"/><stop offset="68%" stop-color="#DCF4FF"/><stop offset="100%" stop-color="#FFF8DC"/></linearGradient>' +
        '<linearGradient id="z3Hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#98E66B"/><stop offset="100%" stop-color="#53BC47"/></linearGradient>' +
      '</defs>' +
      '<rect width="800" height="450" fill="url(#z3Sky)"/>' +
      cloud(68, 42, 0.95) + cloud(548, 38, 0.9) +
      '<circle cx="712" cy="78" r="30" fill="#FFD84A" stroke="' + K + '" stroke-width="3"/>' +
      /* Đồi xanh & tua-bin gió trắng quay đều */
      '<path d="M0 280 Q210 215 440 264 T800 246 V450 H0 Z" fill="url(#z3Hill)" stroke="' + K + '" stroke-width="3"/>' +
      [[108, 240, 1.0], [676, 232, 0.9]].map(function (m) {
        return '<g transform="translate(' + m[0] + ' ' + m[1] + ') scale(' + m[2] + ')">' +
          '<path d="M-14 70 L-6 -70 H6 L14 70 Z" fill="#FFFDF7" stroke="' + K + '" stroke-width="3"/>' +
          '<g class="as-spin" style="transform-origin:0 -70px"><g transform="translate(0 -70)" fill="#FFFFFF" stroke="' + K + '" stroke-width="2.8">' +
            '<path d="M0 0 L-8 -58 L8 -58 Z"/><path d="M0 0 L54 22 L46 36 Z"/><path d="M0 0 L-54 22 L-46 36 Z"/>' +
            '<circle r="9" fill="#FF8A1F"/></g></g></g>';
      }).join('') +
      /* Nhà máy tái chế màu cam rực rỡ (phong cách bản đồ nâng cấp 3D!) */
      '<g transform="translate(206 112)">' +
        '<rect x="218" y="8" width="38" height="162" rx="8" fill="#C4CEDE" stroke="' + K + '" stroke-width="3.2"/>' +
        '<circle cx="242" cy="-14" r="14" fill="#FFFFFF" stroke="' + K + '" stroke-width="2.6"/>' +
        '<circle cx="266" cy="-32" r="18" fill="#FFFFFF" stroke="' + K + '" stroke-width="2.6"/>' +
        '<path d="M10 172 V78 L72 44 V78 L134 44 V78 L196 44 V172 Z" fill="#FF984F" stroke="' + K + '" stroke-width="3.4" stroke-linejoin="round"/>' +
        '<circle cx="104" cy="116" r="36" fill="#FFFFFF" stroke="' + K + '" stroke-width="3.2"/>' +
        '<text x="104" y="130" text-anchor="middle" font-size="38">♻️</text>' +
        '<rect x="28" y="132" width="28" height="24" rx="5" fill="#FFE066" stroke="' + K + '" stroke-width="2.6"/>' +
        '<rect x="150" y="132" width="28" height="24" rx="5" fill="#FFE066" stroke="' + K + '" stroke-width="2.6"/>' +
      '</g>' +
      /* Ngôi nhà hồng xanh nhỏ có pin mặt trời bên phải */
      '<g transform="translate(494 176)">' +
        '<rect x="14" y="42" width="96" height="66" rx="10" fill="#FFB3CC" stroke="' + K + '" stroke-width="3.2"/>' +
        '<polygon points="2,46 62,2 122,46" fill="#FF6B8A" stroke="' + K + '" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<rect x="48" y="66" width="28" height="42" rx="6" fill="#9E653A" stroke="' + K + '" stroke-width="2.6"/>' +
      '</g>' +
      /* Đường phố & quảng trường phân loại sạch đẹp */
      '<path d="M0 324 H800 V450 H0 Z" fill="#F2E4C8" stroke="' + K + '" stroke-width="3"/>' +
      '<path d="M0 368 H800" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="28 18" opacity=".7"/>' +
      tree(36, 224, 0.92, '#47CC62', '#2E9D46', '#98F29A') +
      tree(682, 228, 0.92, '#58D678', '#33A854', '#A6F7B4') +
      /* 4 thùng rác phân loại nổi bật phía trước */
      bins +
    '</svg>';
  }

  function zoneHanhTinh() {
    return '<svg class="as-svg" viewBox="0 0 800 450" role="img" aria-label="Hành tinh xanh">' +
      '<defs>' +
        '<linearGradient id="z4Sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#78D2FF"/><stop offset="68%" stop-color="#D7F4FF"/><stop offset="100%" stop-color="#EAF9E0"/></linearGradient>' +
        '<linearGradient id="z4Sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#48B8F2"/><stop offset="100%" stop-color="#2279C9"/></linearGradient>' +
        '<radialGradient id="z4Earth" cx="35%" cy="30%" r="70%"><stop offset="0%" stop-color="#70C8FF"/><stop offset="100%" stop-color="#2B7AD9"/></radialGradient>' +
      '</defs>' +
      '<rect width="800" height="450" fill="url(#z4Sky)"/>' +
      cloud(62, 42, 0.95) + cloud(556, 48, 0.9) +
      '<circle cx="708" cy="84" r="32" fill="#FFD84A" stroke="' + K + '" stroke-width="3"/>' +
      /* Đại dương xanh ngọc */
      '<rect y="294" width="800" height="156" fill="url(#z4Sea)" stroke="' + K + '" stroke-width="3"/>' +
      '<path d="M20 342 Q60 330 100 342 T180 342 M540 356 Q585 344 630 356 T720 356 M460 404 Q510 392 560 404 T660 404" fill="none" stroke="#B6ECFF" stroke-width="4" stroke-linecap="round" opacity=".8"/>' +
      /* Đảo rừng xanh tươi hai bên */
      '<path d="M-10 336 Q130 242 290 318 Q210 374 -10 364 Z" fill="#6ED85C" stroke="' + K + '" stroke-width="3.2"/>' +
      '<path d="M510 326 Q660 250 810 320 V366 Q650 378 510 326 Z" fill="#6ED85C" stroke="' + K + '" stroke-width="3.2"/>' +
      tree(28, 178, 1.05, '#46CA62', '#2E9D46', '#9BF29B') +
      tree(142, 206, 0.88, '#58D678', '#33A854', '#A5F7B4') +
      tree(658, 186, 1.02, '#46CA62', '#2E9D46', '#9BF29B') +
      /* Hành tinh Trái Đất cười rực rỡ ở trung tâm (từ bản đồ nâng cấp 3D bóng đẹp!) */
      '<g transform="translate(400 226)">' +
        '<ellipse cx="0" cy="118" rx="96" ry="18" fill="rgba(42,30,92,.2)"/>' +
        '<circle r="102" fill="url(#z4Earth)" stroke="' + K + '" stroke-width="4"/>' +
        '<path d="M-76 -26 C-56 -64 -10 -58 -6 -32 C-2 -12 -28 2 -44 18 C-62 30 -84 8 -76 -26 Z" fill="#52CA58" stroke="' + K + '" stroke-width="3"/>' +
        '<path d="M18 -84 C56 -84 88 -54 92 -18 C72 -18 52 -6 36 -22 C20 -38 6 -64 18 -84 Z" fill="#52CA58" stroke="' + K + '" stroke-width="3"/>' +
        '<path d="M4 46 C30 32 68 38 82 58 C66 84 32 98 8 88 C-4 72 -6 56 4 46 Z" fill="#52CA58" stroke="' + K + '" stroke-width="3"/>' +
        /* Ánh bóng trên quả địa cầu & mầm cây trên đỉnh */
        '<path d="M-68 -42 Q-46 -78 -8 -86" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity=".55"/>' +
        '<path d="M0 -102 V-126" stroke="#2F9E44" stroke-width="5" stroke-linecap="round"/>' +
        '<ellipse cx="-14" cy="-126" rx="14" ry="8" fill="#5EE07F" stroke="' + K + '" stroke-width="2.4" transform="rotate(-24 -14 -126)"/>' +
        '<ellipse cx="14" cy="-128" rx="14" ry="8" fill="#46CA62" stroke="' + K + '" stroke-width="2.4" transform="rotate(24 14 -128)"/>' +
        /* Gương mặt cười đáng yêu */
        '<circle cx="-26" cy="-4" r="7" fill="' + K + '"/><circle cx="26" cy="-4" r="7" fill="' + K + '"/>' +
        '<circle cx="-23" cy="-7" r="2.4" fill="#FFF"/><circle cx="29" cy="-7" r="2.4" fill="#FFF"/>' +
        '<ellipse cx="-40" cy="12" rx="10" ry="6" fill="#FF8EB0" opacity=".8"/><ellipse cx="40" cy="12" rx="10" ry="6" fill="#FF8EB0" opacity=".8"/>' +
        '<path d="M-18 14 Q0 32 18 14" fill="none" stroke="' + K + '" stroke-width="4" stroke-linecap="round"/>' +
      '</g>' +
      /* Rùa biển bơi vui ở góc phải & thỏ trắng trên cỏ góc trái */
      '<g transform="translate(566 352)" class="as-float">' +
        '<ellipse cx="52" cy="24" rx="14" ry="11" fill="#6ED86E" stroke="' + K + '" stroke-width="2.8"/>' +
        '<circle cx="57" cy="21" r="2.5" fill="' + K + '"/>' +
        '<path d="M4 32 C4 8 46 4 46 32 Z" fill="#35A849" stroke="' + K + '" stroke-width="3"/>' +
        '<path d="M12 32 L25 14 L38 32" fill="none" stroke="#8CF08A" stroke-width="2.4"/>' +
        '<ellipse cx="14" cy="37" rx="10" ry="5" fill="#6ED86E" stroke="' + K + '" stroke-width="2.4"/>' +
        '<ellipse cx="38" cy="37" rx="10" ry="5" fill="#6ED86E" stroke="' + K + '" stroke-width="2.4"/>' +
      '</g>' +
      /* Chim xanh bay */
      '<g transform="translate(534 114)" class="as-float">' +
        '<ellipse cx="22" cy="18" rx="18" ry="12" fill="#46B8F2" stroke="' + K + '" stroke-width="2.8"/>' +
        '<circle cx="38" cy="10" r="10" fill="#46B8F2" stroke="' + K + '" stroke-width="2.8"/>' +
        '<polygon points="47,8 56,12 47,16" fill="#FFD23F" stroke="' + K + '" stroke-width="2.2"/>' +
        '<circle cx="41" cy="8" r="2.4" fill="' + K + '"/>' +
      '</g>' +
      flower(110, 326, 0.9, '#FF6BA8') + flower(224, 330, 0.85, '#FFD23F', '#FF7A1F') + flower(634, 328, 0.9, '#FF8A1F') +
    '</svg>';
  }

  /* =====================================================================
     3. 4 LỚP HỌC 3D HOẠT HÌNH NÉT NỔI RỰC RỠ (TUYỆT ĐỐI KHÔNG CHỮ TRONG ẢNH)
     ===================================================================== */
  function classArt() {
    var crayons = ['#FF4D79', '#FF8A1F', '#FFD23F', '#35C95A', '#2E9BFF', '#9B5DE5', '#2D2742'].map(function (c, i) {
      return '<rect x="' + (16 + i * 18) + '" y="16" width="13" height="40" rx="5" fill="' + c + '" stroke="' + K + '" stroke-width="2.2"/>';
    }).join('');
    return '<svg class="as-svg" viewBox="0 0 800 450" role="img" aria-label="Lớp học nghệ thuật">' +
      '<rect width="800" height="300" fill="#FFF0F6"/>' +
      '<rect y="300" width="800" height="150" fill="#F7D094" stroke="' + K + '" stroke-width="3.2"/>' +
      /* Cửa sổ nắng bên trái */
      '<rect x="40" y="56" width="150" height="170" rx="18" fill="#B8EAFF" stroke="' + K + '" stroke-width="3.4"/>' +
      '<circle cx="152" cy="96" r="18" fill="#FFD84A"/><path d="M40 192 Q115 166 190 192 V226 H40 Z" fill="#7CE068"/>' +
      '<path d="M115 56 V226 M40 140 H190" stroke="#FFFFFF" stroke-width="6"/>' +
      /* Vòng tròn màu sắc treo tường (thuần màu sắc, không chữ) */
      '<g transform="translate(310 120)">' +
        '<rect x="-74" y="-66" width="148" height="132" rx="18" fill="#FFFFFF" stroke="' + K + '" stroke-width="3.2"/>' +
        '<circle cx="-24" cy="-14" r="24" fill="#FF4D79" stroke="' + K + '" stroke-width="2.6" opacity=".9"/>' +
        '<circle cx="24" cy="-14" r="24" fill="#FFD23F" stroke="' + K + '" stroke-width="2.6" opacity=".9"/>' +
        '<circle cx="0" cy="24" r="24" fill="#2E9BFF" stroke="' + K + '" stroke-width="2.6" opacity=".9"/>' +
      '</g>' +
      /* Kệ 7 bút sáp & hũ màu */
      '<g transform="translate(420 74)">' +
        '<rect width="164" height="156" rx="16" fill="#D9985A" stroke="' + K + '" stroke-width="3.2"/>' +
        '<rect x="10" y="10" width="144" height="60" rx="8" fill="#FFF8E6"/>' +
        '<rect x="10" y="84" width="144" height="60" rx="8" fill="#FFF8E6"/>' +
        crayons +
        '<circle cx="42" cy="114" r="16" fill="#FF4D79" stroke="' + K + '" stroke-width="2.6"/>' +
        '<circle cx="82" cy="114" r="16" fill="#FFD23F" stroke="' + K + '" stroke-width="2.6"/>' +
        '<circle cx="122" cy="114" r="16" fill="#2E9BFF" stroke="' + K + '" stroke-width="2.6"/>' +
      '</g>' +
      /* Giá vẽ có tranh cầu vồng */
      '<g transform="translate(616 112)">' +
        '<path d="M68 20 L20 230 M68 20 L118 230 M68 20 V214" stroke="#B6743E" stroke-width="9" stroke-linecap="round"/>' +
        '<rect x="12" y="38" width="112" height="132" rx="14" fill="#FFFFFF" stroke="' + K + '" stroke-width="3.4"/>' +
        '<path d="M26 128 A42 42 0 0 1 110 128" fill="none" stroke="#FF4D79" stroke-width="8"/>' +
        '<path d="M36 128 A32 32 0 0 1 100 128" fill="none" stroke="#FFD23F" stroke-width="8"/>' +
        '<path d="M46 128 A22 22 0 0 1 90 128" fill="none" stroke="#2E9BFF" stroke-width="8"/>' +
        '<path d="M16 146 Q68 122 120 146 V166 H16 Z" fill="#52CA58"/>' +
      '</g>' +
      /* Bàn vẽ học sinh + bảng pha màu + giấy vẽ */
      '<g transform="translate(116 286)">' +
        '<ellipse cx="194" cy="114" rx="190" ry="14" fill="rgba(42,30,92,.14)"/>' +
        '<rect x="28" y="42" width="16" height="72" rx="6" fill="#B6743E" stroke="' + K + '" stroke-width="2.8"/>' +
        '<rect x="344" y="42" width="16" height="72" rx="6" fill="#B6743E" stroke="' + K + '" stroke-width="2.8"/>' +
        '<rect x="6" y="18" width="376" height="32" rx="12" fill="#FFBE72" stroke="' + K + '" stroke-width="3.2"/>' +
        '<rect x="52" y="4" width="128" height="34" rx="6" fill="#FFFFFF" stroke="' + K + '" stroke-width="2.6"/>' +
        '<ellipse cx="268" cy="18" rx="46" ry="20" fill="#FFF7DF" stroke="' + K + '" stroke-width="2.8"/>' +
        '<circle cx="248" cy="16" r="7" fill="#FF4D79"/><circle cx="268" cy="12" r="7" fill="#FFD23F"/><circle cx="288" cy="18" r="7" fill="#2E9BFF"/>' +
      '</g>' +
    '</svg>';
  }

  function classScience() {
    var tubes = ['#FF4D79', '#FF8A1F', '#FFD23F', '#35C95A', '#2E9BFF', '#9B5DE5'].map(function (c, i) {
      return '<rect x="' + (28 + i * 26) + '" y="-26" width="16" height="62" rx="8" fill="' + c + '" stroke="' + K + '" stroke-width="2.6"/>';
    }).join('');
    return '<svg class="as-svg" viewBox="0 0 800 450" role="img" aria-label="Lớp học khoa học">' +
      '<rect width="800" height="300" fill="#EFE8FF"/>' +
      '<rect y="300" width="800" height="150" fill="#D5EFFC" stroke="' + K + '" stroke-width="3.2"/>' +
      /* Cửa sổ vòm ngập nắng */
      '<path d="M52 246 V108 A74 48 0 0 1 200 108 V246 Z" fill="#C4EEFF" stroke="' + K + '" stroke-width="3.4"/>' +
      '<path d="M126 60 V246 M52 158 H200" stroke="#FFFFFF" stroke-width="5"/>' +
      /* Kệ 6 lọ bột màu thiên nhiên */
      '<g transform="translate(242 58)">' +
        '<rect width="290" height="170" rx="18" fill="#FFFFFF" stroke="' + K + '" stroke-width="3.4"/>' +
        '<line x1="12" y1="86" x2="278" y2="86" stroke="#C5B6EB" stroke-width="6"/>' +
        ['#D43678', '#FF8A1F', '#FFD23F', '#35C95A', '#2E9BFF', '#8A4FC4'].map(function (c, i) {
          var x = 28 + (i % 3) * 86, y = i < 3 ? 22 : 104;
          return '<g><rect x="' + x + '" y="' + y + '" width="48" height="52" rx="12" fill="' + c + '" stroke="' + K + '" stroke-width="2.8"/>' +
            '<rect x="' + (x + 10) + '" y="' + (y - 8) + '" width="28" height="10" rx="4" fill="#E8C088" stroke="' + K + '" stroke-width="2.2"/>' +
            '<rect x="' + (x + 8) + '" y="' + (y + 10) + '" width="8" height="28" rx="4" fill="#FFF" opacity=".45"/></g>';
        }).join('') +
      '</g>' +
      /* Kính lúp & tranh chiếc lá */
      '<g transform="translate(566 66)">' +
        '<rect width="184" height="148" rx="18" fill="#FFFDF5" stroke="' + K + '" stroke-width="3.2"/>' +
        '<circle cx="72" cy="70" r="30" fill="#DDF5FF" stroke="' + K + '" stroke-width="4"/>' +
        '<line x1="94" y1="92" x2="120" y2="118" stroke="#FF8A1F" stroke-width="10" stroke-linecap="round"/>' +
        '<ellipse cx="142" cy="64" rx="22" ry="14" fill="#46CA62" stroke="' + K + '" stroke-width="2.6" transform="rotate(-35 142 64)"/>' +
      '</g>' +
      /* Bàn thí nghiệm trung tâm với ống nghiệm & khay rau củ chuẩn dáng */
      '<g transform="translate(96 276)">' +
        '<ellipse cx="304" cy="126" rx="296" ry="14" fill="rgba(42,30,92,.14)"/>' +
        '<rect x="18" y="42" width="572" height="78" rx="14" fill="#FFFFFF" stroke="' + K + '" stroke-width="3.4"/>' +
        '<rect x="6" y="26" width="596" height="24" rx="10" fill="#A8CEFF" stroke="' + K + '" stroke-width="3.2"/>' +
        '<rect x="16" y="-8" width="188" height="44" rx="10" fill="#E8C998" stroke="' + K + '" stroke-width="2.8"/>' +
        tubes +
        /* Khay rau củ thật: Cà rốt, Củ dền, Bắp cải tím, Lá dứa */
        '<rect x="244" y="4" width="320" height="28" rx="10" fill="#FFE6B3" stroke="' + K + '" stroke-width="2.8"/>' +
        '<path d="M268 12 L330 2 L322 24 Z" fill="#FF841F" stroke="' + K + '" stroke-width="2.6"/>' +
        '<circle cx="380" cy="6" r="18" fill="#D43678" stroke="' + K + '" stroke-width="2.6"/>' +
        '<circle cx="442" cy="4" r="20" fill="#8A4FC4" stroke="' + K + '" stroke-width="2.6"/>' +
        '<path d="M430 4 Q442 -10 454 4" fill="none" stroke="#DFC4FF" stroke-width="2.6"/>' +
        '<ellipse cx="514" cy="10" rx="28" ry="11" fill="#35C95A" stroke="' + K + '" stroke-width="2.6" transform="rotate(-12 514 10)"/>' +
      '</g>' +
    '</svg>';
  }

  function classEco() {
    var bins = [
      { x: 112, c: '#2E8BFF', h: '#78BDFF', i: '📄' },
      { x: 222, c: '#FFD23F', h: '#FFF0A0', i: '🧴' },
      { x: 332, c: '#8F9BB0', h: '#C4CEDE', i: '🥫' },
      { x: 442, c: '#35C95A', h: '#8CF0A2', i: '🍌' }
    ].map(function (b) {
      return '<g transform="translate(' + b.x + ' 252)">' +
        '<ellipse cx="42" cy="134" rx="44" ry="9" fill="rgba(42,30,92,.15)"/>' +
        '<rect x="6" y="20" width="72" height="108" rx="14" fill="' + b.c + '" stroke="' + K + '" stroke-width="3.2"/>' +
        '<rect x="0" y="6" width="84" height="22" rx="10" fill="' + b.h + '" stroke="' + K + '" stroke-width="3.2"/>' +
        '<circle cx="42" cy="72" r="24" fill="#FFFFFF" stroke="' + K + '" stroke-width="2.6"/>' +
        '<text x="42" y="82" text-anchor="middle" font-size="26">' + b.i + '</text>' +
      '</g>';
    }).join('');
    return '<svg class="as-svg" viewBox="0 0 800 450" role="img" aria-label="Lớp học môi trường">' +
      '<rect width="800" height="300" fill="#E6FAEA"/>' +
      '<rect y="300" width="800" height="150" fill="#ECC996" stroke="' + K + '" stroke-width="3.2"/>' +
      /* Cửa sổ nhìn ra cây xanh */
      '<rect x="46" y="46" width="210" height="164" rx="18" fill="#BFEAFF" stroke="' + K + '" stroke-width="3.4"/>' +
      '<circle cx="110" cy="164" r="36" fill="#46CA62"/><circle cx="188" cy="158" r="42" fill="#58D678"/>' +
      '<path d="M151 46 V210 M46 128 H256" stroke="#FFFFFF" stroke-width="6"/>' +
      /* Kệ đồ tái chế sáng tạo: ô tô carton, ống cắm bút lõi giấy, chậu cây chai nhựa */
      '<g transform="translate(302 52)">' +
        '<rect width="318" height="162" rx="18" fill="#FFFDF5" stroke="' + K + '" stroke-width="3.4"/>' +
        '<rect x="14" y="128" width="290" height="16" rx="8" fill="#D59154" stroke="' + K + '" stroke-width="2.6"/>' +
        /* Ống cắm bút */
        '<rect x="38" y="66" width="46" height="62" rx="8" fill="#FF9F5A" stroke="' + K + '" stroke-width="2.8"/>' +
        '<line x1="50" y1="36" x2="50" y2="66" stroke="#FF4D79" stroke-width="7" stroke-linecap="round"/>' +
        '<line x1="66" y1="30" x2="66" y2="66" stroke="#2E9BFF" stroke-width="7" stroke-linecap="round"/>' +
        /* Chậu chai nhựa */
        '<rect x="132" y="76" width="52" height="52" rx="10" fill="#A6E6FF" stroke="' + K + '" stroke-width="2.8"/>' +
        '<circle cx="158" cy="58" r="22" fill="#46CA62" stroke="' + K + '" stroke-width="2.8"/>' +
        /* Ô tô carton */
        '<rect x="218" y="76" width="72" height="36" rx="10" fill="#DFA76A" stroke="' + K + '" stroke-width="2.8"/>' +
        '<circle cx="234" cy="116" r="11" fill="#2A1E5C"/><circle cx="274" cy="116" r="11" fill="#2A1E5C"/>' +
      '</g>' +
      /* 4 thùng rác phân loại */
      bins +
      tree(648, 178, 1.0, '#46CA62', '#2E9D46', '#98F29A') +
    '</svg>';
  }

  function classNature() {
    var pots = [
      { x: 146, st: 0 }, { x: 266, st: 1 }, { x: 386, st: 2 }, { x: 506, st: 3 }
    ].map(function (p) {
      var g = '';
      if (p.st === 0) g = '<ellipse cx="0" cy="-2" rx="8" ry="5" fill="#D4A05A" stroke="' + K + '" stroke-width="2.2"/><ellipse cx="14" cy="2" rx="8" ry="5" fill="#D4A05A" stroke="' + K + '" stroke-width="2.2"/>';
      else if (p.st === 1) g = '<path d="M0 0 V-26" stroke="#2F9E44" stroke-width="5" stroke-linecap="round"/><ellipse cx="-12" cy="-28" rx="12" ry="6" fill="#5EE07F" stroke="' + K + '" stroke-width="2.2" transform="rotate(-24 -12 -28)"/><ellipse cx="12" cy="-28" rx="12" ry="6" fill="#46CA62" stroke="' + K + '" stroke-width="2.2" transform="rotate(24 12 -28)"/>';
      else if (p.st === 2) g = '<path d="M0 0 V-56" stroke="#2F9E44" stroke-width="6" stroke-linecap="round"/><ellipse cx="-18" cy="-28" rx="16" ry="8" fill="#5EE07F" stroke="' + K + '" stroke-width="2.2" transform="rotate(-24 -18 -28)"/><ellipse cx="18" cy="-34" rx="16" ry="8" fill="#46CA62" stroke="' + K + '" stroke-width="2.2" transform="rotate(24 18 -34)"/><ellipse cx="-14" cy="-54" rx="14" ry="7" fill="#6EE07E" stroke="' + K + '" stroke-width="2.2" transform="rotate(-28 -14 -54)"/><ellipse cx="14" cy="-54" rx="14" ry="7" fill="#58D678" stroke="' + K + '" stroke-width="2.2" transform="rotate(28 14 -54)"/>';
      else g = '<path d="M0 0 V-70" stroke="#2F9E44" stroke-width="7" stroke-linecap="round"/><ellipse cx="-18" cy="-32" rx="16" ry="8" fill="#5EE07F" stroke="' + K + '" stroke-width="2.2" transform="rotate(-24 -18 -32)"/><ellipse cx="18" cy="-36" rx="16" ry="8" fill="#46CA62" stroke="' + K + '" stroke-width="2.2" transform="rotate(24 18 -36)"/>' +
        [0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map(function (a) { return '<ellipse cx="0" cy="-94" rx="7" ry="14" fill="#FFD43B" stroke="' + K + '" stroke-width="2" transform="rotate(' + a + ' 0 -76)"/>'; }).join('') +
        '<circle cx="0" cy="-76" r="14" fill="#7D4F2D" stroke="' + K + '" stroke-width="2.6"/>';
      return '<g transform="translate(' + p.x + ' 310)">' + g +
        '<ellipse cx="0" cy="4" rx="34" ry="9" fill="#7B4F2C" stroke="' + K + '" stroke-width="2.6"/>' +
        '<polygon points="-34,4 34,4 25,56 -25,56" fill="#E67E4F" stroke="' + K + '" stroke-width="3" stroke-linejoin="round"/>' +
      '</g>';
    }).join('');

    return '<svg class="as-svg" viewBox="0 0 800 450" role="img" aria-label="Lớp học thiên nhiên">' +
      '<rect width="800" height="310" fill="#FFF9E6"/>' +
      '<rect y="310" width="800" height="140" fill="#E8C08B" stroke="' + K + '" stroke-width="3.2"/>' +
      /* Cửa vòm nhà kính nhìn ra vườn rau củ đầy nắng */
      '<path d="M160 270 V140 A240 112 0 0 1 640 140 V270 Z" fill="#B5E8FF" stroke="' + K + '" stroke-width="4"/>' +
      '<circle cx="546" cy="112" r="24" fill="#FFD84A"/>' +
      '<path d="M162 216 Q400 176 638 216 V268 H162 Z" fill="#7CE068"/>' +
      '<path d="M400 28 V270 M280 62 V270 M520 62 V270 M160 176 H640" stroke="#FFFFFF" stroke-width="5"/>' +
      /* Bàn gỗ ươm cây với 4 chậu vòng đời + bình tưới xanh */
      '<rect x="70" y="346" width="660" height="24" rx="10" fill="#F0BC7B" stroke="' + K + '" stroke-width="3.2"/>' +
      '<rect x="96" y="370" width="608" height="66" rx="10" fill="#C98A4B" stroke="' + K + '" stroke-width="3.2"/>' +
      pots +
      /* Bình tưới cây màu xanh dễ thương */
      '<g transform="translate(614 294)">' +
        '<rect x="0" y="18" width="58" height="44" rx="14" fill="#46B8F2" stroke="' + K + '" stroke-width="3"/>' +
        '<path d="M58 34 L88 14" stroke="#46B8F2" stroke-width="10" stroke-linecap="round"/>' +
        '<path d="M58 34 L88 14" stroke="' + K + '" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M12 18 Q28 -6 46 18" fill="none" stroke="' + K + '" stroke-width="5" stroke-linecap="round"/>' +
      '</g>' +
    '</svg>';
  }

  var ZONES = {
    'sac-mau': zoneSacMau,
    'phep-thuat': zonePhepThuat,
    'tai-che': zoneTaiChe,
    'hanh-tinh': zoneHanhTinh
  };
  var ROOMS = {
    'nghe-thuat': classArt,
    'khoa-hoc': classScience,
    'moi-truong': classEco,
    'thien-nhien': classNature
  };

  EC.artScenes = {
    school: school,
    zone: function (id) { return (ZONES[id] || zoneSacMau)(); },
    classroom: function (id) { return (ROOMS[id] || classArt)(); }
  };
})();
