/* ECOCRAYON – Đồ họa 3D hoạt hình (phong cách Play Together thân thiện, sáng tự nhiên, bóng đổ mềm)
   cho Trường Học ECOCRAYON:
   - miniPreview(): hình thu nhỏ trường học trên trang chủ
   - exterior(): sân trường + kiến trúc 3D ECOCRAYON SCHOOL + cổng + khu vui chơi + học sinh
   - hallway(doneMap): hành lang 3D bên trong với 4 cửa lớp khác màu
   - roomArt / roomScience / roomEco / roomNature: 4 phòng học với nội thất & giáo viên riêng biệt */
(function () {
  'use strict';
  var INK = '#2A1E5C';

  /* Nhân vật học sinh / giáo viên chibi 3D bo tròn */
  function chibiKid(x, y, s, opts) {
    opts = opts || {};
    var shirt = opts.shirt || '#FF7A59', hair = opts.hair || '#4E3024', skin = '#FFE0BD', hat = opts.hat || '';
    var bag = opts.bag ? '<rect x="14" y="64" width="14" height="24" rx="6" fill="' + opts.bag + '" stroke="' + INK + '" stroke-width="2.4"/>' : '';
    var wave = opts.wave ? '<path d="M68 68 Q84 52 82 38" fill="none" stroke="' + skin + '" stroke-width="9" stroke-linecap="round"/><path d="M68 68 Q84 52 82 38" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' : '<path d="M68 68 L78 86" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M68 68 L78 86" stroke="' + skin + '" stroke-width="3.5" stroke-linecap="round"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" class="sc-kid ' + (opts.cls || '') + '">' +
      '<ellipse cx="45" cy="112" rx="22" ry="6" fill="rgba(42,30,92,.18)"/>' +
      bag +
      '<path d="M35 92 V108 M55 92 V108" stroke="' + INK + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M35 92 V108 M55 92 V108" stroke="#3D5A99" stroke-width="4.5" stroke-linecap="round"/>' +
      '<ellipse cx="33" cy="110" rx="8" ry="4.5" fill="#FF5E7E" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<ellipse cx="57" cy="110" rx="8" ry="4.5" fill="#FF5E7E" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<path d="M24 62 Q45 54 66 62 L70 95 Q45 100 20 95 Z" fill="' + shirt + '" stroke="' + INK + '" stroke-width="2.8" stroke-linejoin="round"/>' +
      '<path d="M24 66 L14 84" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/><path d="M24 66 L14 84" stroke="' + skin + '" stroke-width="3.5" stroke-linecap="round"/>' +
      wave +
      '<circle cx="45" cy="36" r="24" fill="' + skin + '" stroke="' + INK + '" stroke-width="2.8"/>' +
      '<path d="M21 34 Q20 10 45 11 Q70 10 69 34 Q58 20 45 24 Q32 20 21 34 Z" fill="' + hair + '" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<circle cx="36" cy="38" r="3" fill="' + INK + '"/><circle cx="54" cy="38" r="3" fill="' + INK + '"/>' +
      '<circle cx="37" cy="37" r="1" fill="#fff"/><circle cx="55" cy="37" r="1" fill="#fff"/>' +
      '<ellipse cx="29" cy="44" rx="4" ry="2.5" fill="#FF98B0" opacity=".8"/>' +
      '<ellipse cx="61" cy="44" rx="4" ry="2.5" fill="#FF98B0" opacity=".8"/>' +
      '<path d="M38 45 Q45 52 52 45" fill="none" stroke="' + INK + '" stroke-width="2.5" stroke-linecap="round"/>' +
      hat +
    '</g>';
  }

  /* Cây 3D tán tròn có ánh sáng + bóng đổ */
  function tree3d(x, y, s, hue) {
    var c1 = hue === 'mint' ? '#58CE78' : '#45BD59';
    var c2 = hue === 'mint' ? '#36A856' : '#2E9842';
    var c3 = hue === 'mint' ? '#8BE8A0' : '#7EE06B';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<ellipse cx="44" cy="116" rx="34" ry="10" fill="rgba(42,30,92,.16)"/>' +
      '<path d="M36 68 L34 114 Q44 118 54 114 L52 68 Z" fill="#9E653A" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<path d="M40 72 L39 112" stroke="#C28454" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="44" cy="48" r="34" fill="' + c2 + '" stroke="' + INK + '" stroke-width="2.8"/>' +
      '<circle cx="24" cy="56" r="21" fill="' + c1 + '" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<circle cx="64" cy="56" r="21" fill="' + c2 + '" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<circle cx="42" cy="36" r="24" fill="' + c1 + '"/>' +
      '<ellipse cx="34" cy="26" rx="14" ry="9" fill="' + c3 + '" opacity=".85"/>' +
    '</g>';
  }

  /* Chậu hoa / bồn hoa 3D */
  function flowerBed(x, y, w) {
    var fs = '';
    var cols = ['#FF5E9C', '#FFD23F', '#FF8A1F', '#9B5DE5', '#2E8BFF'];
    for (var i = 0; i < Math.floor(w / 24); i++) {
      var fx = x + 14 + i * 24, fy = y - 8 - (i % 2) * 5;
      fs += '<line x1="' + fx + '" y1="' + (y + 4) + '" x2="' + fx + '" y2="' + fy + '" stroke="#2F9E44" stroke-width="3"/>' +
        '<circle cx="' + fx + '" cy="' + fy + '" r="7" fill="' + cols[i % cols.length] + '" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="' + fx + '" cy="' + fy + '" r="2.8" fill="#FFF2A6"/>';
    }
    return '<g><rect x="' + x + '" y="' + y + '" width="' + w + '" height="18" rx="8" fill="#E39B6D" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<rect x="' + (x + 4) + '" y="' + (y + 2) + '" width="' + (w - 8) + '" height="6" rx="3" fill="#F4BC94"/>' + fs + '</g>';
  }

  /* =====================================================================
     1. HÌNH THU NHỎ TRƯỜNG HỌC CHO TRANG CHỦ
     ===================================================================== */
  function miniPreview() {
    return '<svg viewBox="0 0 320 190" class="sc-mini-svg" aria-hidden="true">' +
      '<defs><linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8FD8FF"/><stop offset="100%" stop-color="#E7F7FF"/></linearGradient></defs>' +
      '<rect width="320" height="190" rx="22" fill="url(#mSky)"/>' +
      '<circle cx="272" cy="36" r="18" fill="#FFE066" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M0 140 Q160 120 320 140 V190 H0 Z" fill="#82D867"/>' +
      '<rect x="74" y="62" width="172" height="86" rx="10" fill="#FFF5DF" stroke="' + INK + '" stroke-width="3"/>' +
      '<polygon points="60,68 160,24 260,68" fill="#FF6B57" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="128" y="34" width="64" height="22" rx="8" fill="#FFD23F" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<text x="160" y="49" text-anchor="middle" font-size="10" font-weight="900" fill="' + INK + '">ECOCRAYON</text>' +
      '<rect x="138" y="102" width="44" height="46" rx="8" fill="#FF9838" stroke="' + INK + '" stroke-width="2.8"/>' +
      '<rect x="92" y="84" width="28" height="28" rx="6" fill="#A6E3FF" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect x="200" y="84" width="28" height="28" rx="6" fill="#A6E3FF" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<circle cx="44" cy="126" r="24" fill="#45BD59" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<circle cx="280" cy="126" r="22" fill="#58CE78" stroke="' + INK + '" stroke-width="2.5"/>' +
    '</svg>';
  }

  /* =====================================================================
     2. BÊN NGOÀI TRƯỜNG HỌC 3D (SÂN TRƯỜNG, KIẾN TRÚC, CỔNG, KHU VUI CHƠI)
     ===================================================================== */
  function exterior(doneCount) {
    return '<svg viewBox="0 0 1000 560" class="sc-svg sc-exterior" role="img" aria-label="Trường học 3D ECOCRAYON SCHOOL">' +
      '<defs>' +
        '<linearGradient id="scSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#79CEFF"/><stop offset="62%" stop-color="#D4F0FF"/><stop offset="100%" stop-color="#FFF7DC"/></linearGradient>' +
        '<linearGradient id="scRoof" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FF7F6B"/><stop offset="100%" stop-color="#E54D42"/></linearGradient>' +
        '<linearGradient id="scWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFDF5"/><stop offset="100%" stop-color="#FFEEC9"/></linearGradient>' +
        '<linearGradient id="scGrass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8DE26E"/><stop offset="100%" stop-color="#5EC249"/></linearGradient>' +
        '<linearGradient id="scPlaza" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF3D6"/><stop offset="100%" stop-color="#F2D7A4"/></linearGradient>' +
        '<linearGradient id="scGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#D7F4FF"/><stop offset="100%" stop-color="#7ECBFF"/></linearGradient>' +
      '</defs>' +

      /* Bầu trời, mặt trời, mây & đồi xa */
      '<rect width="1000" height="560" fill="url(#scSky)"/>' +
      '<g class="sc-sun"><circle cx="885" cy="76" r="56" fill="#FFF2A8" opacity=".55"/><circle cx="885" cy="76" r="36" fill="#FFD84A" stroke="' + INK + '" stroke-width="3"/></g>' +
      '<g class="sc-cloud-a" fill="#FFFFFF" opacity=".92"><path d="M90 88 q-6 -24 22 -24 q12 -20 38 -6 q24 -6 24 20 q12 0 12 10 H90 Z"/></g>' +
      '<g class="sc-cloud-b" fill="#FFFFFF" opacity=".88"><path d="M620 66 q-5 -18 18 -18 q10 -14 30 -4 q18 -4 18 14 q10 0 10 8 H620 Z"/></g>' +
      '<path d="M0 325 Q180 255 380 305 T760 288 T1000 315 V560 H0 Z" fill="#A8EA84"/>' +
      '<path d="M0 345 Q240 315 500 335 T1000 330 V560 H0 Z" fill="url(#scGrass)"/>' +

      /* Sân trường lát gạch & đường đi dẫn vào cửa chính */
      '<ellipse cx="500" cy="455" rx="430" ry="96" fill="url(#scPlaza)" stroke="#DEC089" stroke-width="4"/>' +
      '<path d="M430 560 L458 370 H542 L570 560 Z" fill="#FBE8C2" stroke="#D9B67C" stroke-width="3"/>' +
      '<path d="M452 440 H548 M446 476 H554 M440 514 H560" stroke="#E4C68E" stroke-width="3" stroke-dasharray="10 8"/>' +

      /* Bóng đổ tòa nhà xuống sân */
      '<ellipse cx="505" cy="368" rx="315" ry="24" fill="rgba(42,30,92,.18)"/>' +

      /* ========= KIẾN TRÚC 3D TRƯỜNG HỌC ECOCRAYON ========= */
      /* Cánh trái 3D */
      '<polygon points="210,192 240,174 240,356 210,364" fill="#E8D2A6" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="240" y="176" width="150" height="184" rx="8" fill="url(#scWall)" stroke="' + INK + '" stroke-width="3.2"/>' +
      '<polygon points="214,186 244,142 392,142 392,186" fill="#46B8F2" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<line x1="254" y1="154" x2="380" y2="154" stroke="#8CE0FF" stroke-width="4" stroke-linecap="round"/>' +

      /* Cánh phải 3D */
      '<polygon points="790,192 760,174 760,356 790,364" fill="#E8D2A6" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="610" y="176" width="150" height="184" rx="8" fill="url(#scWall)" stroke="' + INK + '" stroke-width="3.2"/>' +
      '<polygon points="786,186 756,142 608,142 608,186" fill="#52C86A" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<line x1="620" y1="154" x2="746" y2="154" stroke="#9BF0AA" stroke-width="4" stroke-linecap="round"/>' +

      /* Khối trung tâm 2 tầng nổi bật có chiều sâu */
      '<rect x="366" y="128" width="268" height="236" rx="12" fill="url(#scWall)" stroke="' + INK + '" stroke-width="3.5"/>' +
      /* Viền trang trí sắc màu mặt tiền */
      '<rect x="366" y="242" width="268" height="14" fill="#FFD23F" stroke="' + INK + '" stroke-width="2.6"/>' +
      /* Mái ngói 3D chính */
      '<polygon points="338,142 500,66 662,142" fill="url(#scRoof)" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '<polygon points="366,142 500,82 634,142" fill="#FF8C7A" opacity=".45"/>' +
      /* Tháp đồng hồ nhỏ xinh trên mái */
      '<rect x="462" y="34" width="76" height="54" rx="12" fill="#FFF7DF" stroke="' + INK + '" stroke-width="3.2"/>' +
      '<polygon points="452,40 500,12 548,40" fill="#9B5DE5" stroke="' + INK + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<circle cx="500" cy="60" r="18" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<path d="M500 60 V49 M500 60 L509 63" stroke="' + INK + '" stroke-width="2.8" stroke-linecap="round"/>' +
      '<circle cx="500" cy="60" r="2.6" fill="#FF4F9A"/>' +

      /* Bảng tên trường nổi bật trên mặt tiền */
      '<g transform="translate(384 128)">' +
        '<rect x="0" y="0" width="232" height="40" rx="14" fill="#FFD23F" stroke="' + INK + '" stroke-width="3.2"/>' +
        '<rect x="5" y="4" width="222" height="12" rx="6" fill="#FFE88A" opacity=".7"/>' +
        '<text x="116" y="27" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="19" font-weight="800" fill="' + INK + '">ECOCRAYON SCHOOL</text>' +
      '</g>' +

      /* Ban công tầng 2 có hoa */
      '<rect x="416" y="182" width="168" height="58" rx="10" fill="url(#scGlass)" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M472 182 V240 M528 182 V240" stroke="' + INK + '" stroke-width="2.6"/>' +
      '<rect x="406" y="220" width="188" height="24" rx="6" fill="#F8A855" stroke="' + INK + '" stroke-width="2.8"/>' +
      '<path d="M426 220 V244 M454 220 V244 M482 220 V244 M510 220 V244 M538 220 V244 M566 220 V244" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<circle cx="436" cy="218" r="7" fill="#FF5E9C" stroke="' + INK + '" stroke-width="2"/><circle cx="500" cy="218" r="7" fill="#45BD59" stroke="' + INK + '" stroke-width="2"/><circle cx="564" cy="218" r="7" fill="#FFD23F" stroke="' + INK + '" stroke-width="2"/>' +

      /* Cửa sổ 2 cánh (có phản chiếu nắng) */
      [
        [264, 204], [322, 204], [264, 276], [322, 276],
        [626, 204], [684, 204], [626, 276], [684, 276]
      ].map(function (w) {
        return '<g><rect x="' + w[0] + '" y="' + w[1] + '" width="44" height="48" rx="10" fill="url(#scGlass)" stroke="' + INK + '" stroke-width="2.8"/>' +
          '<path d="M' + (w[0] + 22) + ' ' + w[1] + ' V' + (w[1] + 48) + ' M' + w[0] + ' ' + (w[1] + 24) + ' H' + (w[0] + 44) + '" stroke="#fff" stroke-width="2.5"/>' +
          '<rect x="' + (w[0] - 4) + '" y="' + (w[1] + 46) + '" width="52" height="7" rx="3.5" fill="#FF9852" stroke="' + INK + '" stroke-width="2"/></g>';
      }).join('') +

      /* Bồn hoa chân tường */
      flowerBed(248, 344, 110) +
      flowerBed(642, 344, 110) +

      /* CỬA CHÍNH LỚN (NHẤN ĐỂ VÀO TRONG TRƯỜNG!) */
      '<g class="sc-hit sc-door-main" data-act="enter" tabindex="0" role="button" aria-label="Cửa chính Trường học ECOCRAYON. Nhấn để vào bên trong">' +
        '<rect x="442" y="264" width="116" height="100" rx="18" fill="#FF9D3B" stroke="' + INK + '" stroke-width="3.5"/>' +
        /* Mái che cửa chính kẻ sọc vui mắt */
        '<path d="M432 276 Q500 250 568 276 L562 292 H438 Z" fill="#FF5E8A" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M458 268 L455 292 M486 263 L485 292 M514 263 L515 292 M542 268 L545 292" stroke="#FFF6D6" stroke-width="6"/>' +
        /* Hai cánh cửa kính gỗ */
        '<rect x="454" y="292" width="44" height="70" rx="6" fill="#C4743B" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<rect x="502" y="292" width="44" height="70" rx="6" fill="#C4743B" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<rect x="462" y="302" width="28" height="28" rx="5" fill="#BFEFFF" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<rect x="510" y="302" width="28" height="28" rx="5" fill="#BFEFFF" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="491" cy="336" r="4" fill="#FFD23F" stroke="' + INK + '" stroke-width="1.8"/>' +
        '<circle cx="509" cy="336" r="4" fill="#FFD23F" stroke="' + INK + '" stroke-width="1.8"/>' +
        /* Bậc thềm 3D */
        '<rect x="434" y="362" width="132" height="12" rx="5" fill="#E9D3AD" stroke="' + INK + '" stroke-width="2.4"/>' +
        /* Nhãn phát sáng mời vào */
        '<g class="sc-badge-float"><rect x="432" y="218" width="136" height="32" rx="16" fill="#FF4F9A" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<text x="500" y="239" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">🚪 Vào trường!</text></g>' +
      '</g>' +

      /* Cây xanh khuôn viên */
      tree3d(52, 224, 1.15, 'green') +
      tree3d(134, 248, 0.9, 'mint') +
      tree3d(824, 226, 1.12, 'mint') +
      tree3d(768, 252, 0.85, 'green') +

      /* Khu vực vui chơi nhỏ bên trái (cầu trượt 3D đáng yêu) */
      '<g transform="translate(80 364)">' +
        '<ellipse cx="64" cy="96" rx="68" ry="12" fill="rgba(42,30,92,.14)"/>' +
        '<path d="M18 90 L34 26 H54 L38 90" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M24 44 H48 M21 62 H44 M19 78 H41" stroke="#FFD23F" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M44 28 Q76 34 114 88 L98 92 Q66 44 38 40 Z" fill="#FF6B8A" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="28" y="18" width="28" height="14" rx="5" fill="#46B8F2" stroke="' + INK + '" stroke-width="2.6"/>' +
      '</g>' +

      /* Ghế đá sân trường */
      '<g transform="translate(262 414)">' +
        '<ellipse cx="44" cy="40" rx="46" ry="8" fill="rgba(42,30,92,.14)"/>' +
        '<rect x="12" y="24" width="12" height="16" rx="3" fill="#B9C4D6" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="64" y="24" width="12" height="16" rx="3" fill="#B9C4D6" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="2" y="14" width="84" height="13" rx="6" fill="#E8EEF7" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<rect x="6" y="0" width="76" height="12" rx="5" fill="#D5E0F0" stroke="' + INK + '" stroke-width="2.4"/>' +
      '</g>' +

      /* Biển chỉ dẫn các lớp học (nhấn để xem nhanh 4 lớp!) */
      '<g class="sc-hit sc-signpost" data-act="signpost" transform="translate(724 374)" tabindex="0" role="button" aria-label="Biển chỉ dẫn các lớp học">' +
        '<ellipse cx="52" cy="96" rx="28" ry="7" fill="rgba(42,30,92,.16)"/>' +
        '<rect x="46" y="16" width="12" height="80" rx="5" fill="#A86B3B" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<polygon points="10,16 94,16 106,27 94,38 10,38" fill="#FF7EA8" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<text x="54" y="32" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="12" font-weight="800" fill="#fff">🎨 Nghệ thuật</text>' +
        '<polygon points="94,42 10,42 -2,53 10,64 94,64" fill="#9B6BFF" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<text x="48" y="58" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="12" font-weight="800" fill="#fff">🧪 Khoa học</text>' +
        '<polygon points="14,68 98,68 110,79 98,90 14,90" fill="#35B95B" stroke="' + INK + '" stroke-width="2.6" stroke-linejoin="round"/>' +
        '<text x="58" y="84" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="12" font-weight="800" fill="#fff">♻️🌱 4 Lớp</text>' +
      '</g>' +

      /* Nhân vật học sinh đang vui chơi & vẫy tay chào */
      '<g class="sc-hit" data-act="kid1" role="button" tabindex="0" aria-label="Bạn học sinh đang vẫy tay">' +
        chibiKid(348, 376, 0.72, { shirt: '#FF6B8A', hair: '#4A2C22', bag: '#FFD23F', wave: true, cls: 'sc-bob1' }) +
      '</g>' +
      '<g class="sc-hit" data-act="kid2" role="button" tabindex="0" aria-label="Bạn học sinh vui chơi">' +
        chibiKid(602, 384, 0.72, { shirt: '#3B9EFF', hair: '#2D201B', bag: '#52C86A', wave: true, cls: 'sc-bob2' }) +
      '</g>' +
      '<g class="sc-hit" data-act="kid3" role="button" tabindex="0" aria-label="Bạn nhỏ bên cầu trượt">' +
        chibiKid(182, 396, 0.68, { shirt: '#FFB02E', hair: '#5A3825', cls: 'sc-bob1' }) +
      '</g>' +

      /* CỔNG TRƯỜNG NỔI BẬT PHÍA TRƯỚC (NHẤN ĐỂ VÀO!) */
      '<g class="sc-hit sc-gate" data-act="enter" tabindex="0" role="button" aria-label="Cổng trường ECOCRAYON SCHOOL. Nhấn để vào trong">' +
        '<rect x="330" y="470" width="32" height="84" rx="8" fill="#FFF7DF" stroke="' + INK + '" stroke-width="3.2"/>' +
        '<rect x="638" y="470" width="32" height="84" rx="8" fill="#FFF7DF" stroke="' + INK + '" stroke-width="3.2"/>' +
        '<circle cx="346" cy="466" r="14" fill="#FFD23F" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="654" cy="466" r="14" fill="#FFD23F" stroke="' + INK + '" stroke-width="3"/>' +
        '<path d="M346 472 Q500 416 654 472" fill="none" stroke="#FF6B57" stroke-width="18" stroke-linecap="round"/>' +
        '<path d="M346 472 Q500 416 654 472" fill="none" stroke="' + INK + '" stroke-width="3.2" stroke-linecap="round" transform="translate(0 -9)"/>' +
        '<rect x="392" y="438" width="216" height="32" rx="14" fill="#2E8BFF" stroke="' + INK + '" stroke-width="3"/>' +
        '<text x="500" y="460" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">★ ECOCRAYON SCHOOL ★</text>' +
      '</g>' +

      (doneCount ? '<g transform="translate(20 18)"><rect width="176" height="38" rx="19" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.8"/><text x="88" y="25" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="16" font-weight="800" fill="' + INK + '">⭐ Đã học ' + doneCount + '/4 lớp</text></g>' : '') +
    '</svg>';
  }

  /* =====================================================================
     3. HÀNH LANG CHÍNH BÊN TRONG TRƯỜNG HỌC (4 CỬA LỚP RIÊNG BIỆT)
     ===================================================================== */
  var DOORS = [
    { id: 'nghe-thuat', num: 1, name: 'Lớp Nghệ Thuật', sub: 'Màu sắc', icon: '🎨', x: 76, wall: '#FFD6E6', door: '#FF6B9D', trim: '#E5427A', windowBg: '#FFF0B8' },
    { id: 'khoa-hoc', num: 2, name: 'Lớp Khoa Học', sub: 'Màu tự nhiên', icon: '🧪', x: 300, wall: '#E8DBFF', door: '#8F5CF6', trim: '#6B3AD6', windowBg: '#D8F5FF' },
    { id: 'moi-truong', num: 3, name: 'Lớp Môi Trường', sub: 'Tái chế', icon: '♻️', x: 524, wall: '#FFE4C7', door: '#FF8C2E', trim: '#DC6712', windowBg: '#D7F9DE' },
    { id: 'thien-nhien', num: 4, name: 'Lớp Thiên Nhiên', sub: 'Rau củ & Cây', icon: '🌱', x: 748, wall: '#D3F7DC', door: '#36BD5B', trim: '#1F9640', windowBg: '#FFF7C2' }
  ];

  function hallway(doneMap) {
    doneMap = doneMap || {};
    var doorsSVG = DOORS.map(function (d) {
      var done = !!doneMap[d.id];
      return '<g class="sc-hit sc-class-door" data-class="' + d.id + '" transform="translate(' + d.x + ' 118)" tabindex="0" role="button" aria-label="Vào ' + d.name + '">' +
        /* Khung tường màu nhận diện riêng quanh cửa */
        '<rect x="-12" y="-12" width="200" height="278" rx="22" fill="' + d.wall + '" stroke="' + INK + '" stroke-width="3"/>' +
        /* Bảng tên lớp nổi bật phía trên cửa */
        '<rect x="4" y="0" width="168" height="44" rx="14" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.8"/>' +
        '<text x="88" y="21" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="16" font-weight="800" fill="' + INK + '">' + d.icon + ' ' + d.name + '</text>' +
        '<text x="88" y="37" text-anchor="middle" font-family="Nunito, sans-serif" font-size="12" font-weight="800" fill="' + d.trim + '">' + d.sub + '</text>' +
        /* Khung cửa 3D */
        '<rect x="24" y="56" width="128" height="206" rx="16" fill="' + d.trim + '" stroke="' + INK + '" stroke-width="3.2"/>' +
        '<rect class="sc-door-leaf" x="32" y="64" width="112" height="196" rx="12" fill="' + d.door + '" stroke="' + INK + '" stroke-width="2.8"/>' +
        /* Ô kính cửa lớp nhìn thấy ánh sáng bên trong */
        '<rect x="48" y="80" width="80" height="62" rx="12" fill="' + d.windowBg + '" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<text x="88" y="122" text-anchor="middle" font-size="36">' + d.icon + '</text>' +
        /* Tay nắm cửa 3D */
        '<circle cx="128" cy="172" r="8" fill="#FFD23F" stroke="' + INK + '" stroke-width="2.4"/>' +
        /* Số phòng & dấu hoàn thành */
        '<circle cx="34" cy="56" r="16" fill="#FFD23F" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<text x="34" y="62" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="16" font-weight="900" fill="' + INK + '">' + d.num + '</text>' +
        (done ? '<g transform="translate(144 48)"><circle r="18" fill="#2FC15A" stroke="' + INK + '" stroke-width="2.8"/><text y="7" text-anchor="middle" font-size="18" fill="#fff" font-weight="900">✓</text></g>' : '') +
        /* Thảm chùi chân nhỏ trước cửa */
        '<ellipse cx="88" cy="272" rx="56" ry="9" fill="' + d.trim + '" opacity=".35"/>' +
      '</g>';
    }).join('');

    return '<svg viewBox="0 0 1000 520" class="sc-svg sc-hallway" role="img" aria-label="Hành lang trường học ECOCRAYON với 4 cửa lớp học">' +
      '<defs>' +
        '<linearGradient id="hlCeil" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF5D6"/><stop offset="100%" stop-color="#FFFDF7"/></linearGradient>' +
        '<linearGradient id="hlWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF9EB"/><stop offset="100%" stop-color="#F7E8C8"/></linearGradient>' +
        '<linearGradient id="hlFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F2C88B"/><stop offset="100%" stop-color="#DDA25C"/></linearGradient>' +
      '</defs>' +
      /* Trần nhà & đèn thả ấm áp */
      '<rect width="1000" height="72" fill="url(#hlCeil)"/>' +
      '<line x1="0" y1="72" x2="1000" y2="72" stroke="' + INK + '" stroke-width="3"/>' +
      [164, 388, 612, 836].map(function (lx) {
        return '<g><line x1="' + lx + '" y1="0" x2="' + lx + '" y2="26" stroke="' + INK + '" stroke-width="3"/>' +
          '<path d="M' + (lx - 26) + ' 42 Q' + lx + ' 16 ' + (lx + 26) + ' 42 Z" fill="#FFD23F" stroke="' + INK + '" stroke-width="2.6"/>' +
          '<ellipse cx="' + lx + '" cy="46" rx="18" ry="6" fill="#FFF7C4" opacity=".9"/></g>';
      }).join('') +
      /* Tường hành lang */
      '<rect y="72" width="1000" height="314" fill="url(#hlWall)"/>' +
      /* Viền chân tường & sàn gỗ 3D phối cảnh */
      '<rect y="376" width="1000" height="12" fill="#C99158" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<rect y="388" width="1000" height="132" fill="url(#hlFloor)"/>' +
      /* Đường lát sàn phối cảnh tạo chiều sâu */
      '<path d="M0 426 H1000 M0 468 H1000 M120 388 L40 520 M310 388 L260 520 M500 388 V520 M690 388 L740 520 M880 388 L960 520" stroke="#C58845" stroke-width="2.4" opacity=".55"/>' +
      /* Ánh nắng chiếu mềm trên sàn */
      '<polygon points="100,388 260,388 220,520 40,520" fill="#FFF6C4" opacity=".28"/>' +
      '<polygon points="560,388 720,388 760,520 580,520" fill="#FFF6C4" opacity=".28"/>' +

      /* 4 Cửa lớp riêng biệt */
      doorsSVG +

      /* Chậu cây trang trí hành lang */
      '<g transform="translate(14 334)"><rect x="10" y="34" width="32" height="30" rx="6" fill="#E38B5B" stroke="' + INK + '" stroke-width="2.4"/><circle cx="26" cy="22" r="18" fill="#45BD59" stroke="' + INK + '" stroke-width="2.4"/><circle cx="18" cy="18" r="8" fill="#7CE06E"/></g>' +
      '<g transform="translate(938 334)"><rect x="10" y="34" width="32" height="30" rx="6" fill="#E38B5B" stroke="' + INK + '" stroke-width="2.4"/><circle cx="26" cy="22" r="18" fill="#45BD59" stroke="' + INK + '" stroke-width="2.4"/><circle cx="34" cy="18" r="8" fill="#7CE06E"/></g>' +

      /* Bé hướng dẫn thân thiện ở hành lang */
      '<g class="sc-bob2">' + chibiKid(458, 392, 0.85, { shirt: '#FFD23F', hair: '#4A2C22', wave: true }) + '</g>' +
      '<g transform="translate(546 408)"><rect width="232" height="44" rx="18" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.8"/><text x="116" y="28" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="16" font-weight="800" fill="' + INK + '">👆 Chạm 1 cửa lớp để vào!</text></g>' +
    '</svg>';
  }

  /* =====================================================================
     4. LỚP 1: LỚP HỌC NGHỆ THUẬT (MÀU SẮC & SÁNG TẠO)
     ===================================================================== */
  function roomArt() {
    var crayons = ['#F0357F', '#FF8A1F', '#FFD23F', '#2FC15A', '#2E8BFF', '#9B5DE5', '#2E2E38'].map(function (c, i) {
      return '<rect x="' + (12 + i * 16) + '" y="14" width="11" height="36" rx="4" fill="' + c + '" stroke="' + INK + '" stroke-width="1.8"/>';
    }).join('');
    return '<svg viewBox="0 0 920 400" class="sc-svg sc-room" role="img" aria-label="Không gian 3D Lớp Học Nghệ Thuật">' +
      '<defs>' +
        '<linearGradient id="artW" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF1F6"/><stop offset="100%" stop-color="#FFE1EC"/></linearGradient>' +
        '<linearGradient id="artF" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F7D59C"/><stop offset="100%" stop-color="#E3B36F"/></linearGradient>' +
      '</defs>' +
      '<rect width="920" height="278" fill="url(#artW)"/>' +
      '<rect y="278" width="920" height="122" fill="url(#artF)"/>' +
      '<line x1="0" y1="278" x2="920" y2="278" stroke="' + INK + '" stroke-width="3"/>' +
      /* Cửa lớp bên trái */
      '<rect x="20" y="96" width="84" height="182" rx="10" fill="#FF7AA8" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="32" y="114" width="60" height="50" rx="8" fill="#FFF7D6" stroke="' + INK + '" stroke-width="2.4"/>' +
      '<circle cx="88" cy="196" r="5" fill="#FFD23F" stroke="' + INK + '" stroke-width="2"/>' +
      /* Bảng lớp cầu vồng ở giữa tường */
      '<g class="sc-hit" data-obj="board" tabindex="0" role="button" aria-label="Bảng phối màu">' +
        '<rect x="260" y="42" width="320" height="148" rx="16" fill="#FFFFFF" stroke="#FF8A1F" stroke-width="8"/>' +
        '<rect x="260" y="42" width="320" height="148" rx="16" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
        '<text x="420" y="74" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="19" font-weight="800" fill="' + INK + '">🎨 3 MÀU CƠ BẢN</text>' +
        '<circle cx="332" cy="126" r="28" fill="#F0355A" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<circle cx="420" cy="126" r="28" fill="#FFD23F" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<circle cx="508" cy="126" r="28" fill="#2E8BFF" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<text x="332" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="' + INK + '">Đỏ</text>' +
        '<text x="420" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="' + INK + '">Vàng</text>' +
        '<text x="508" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="' + INK + '">Xanh dương</text>' +
      '</g>' +
      /* Tranh trang trí treo tường bên trái bảng */
      '<g transform="translate(130 62)">' +
        '<rect width="102" height="82" rx="10" fill="#FFFFFF" stroke="#9B5DE5" stroke-width="5"/>' +
        '<path d="M16 66 A35 35 0 0 1 86 66" fill="none" stroke="#FF5E9C" stroke-width="6"/>' +
        '<path d="M24 66 A27 27 0 0 1 78 66" fill="none" stroke="#FFD23F" stroke-width="6"/>' +
        '<path d="M32 66 A19 19 0 0 1 70 66" fill="none" stroke="#2E8BFF" stroke-width="6"/>' +
      '</g>' +
      /* Kệ đựng dụng cụ nghệ thuật & 7 bút màu */
      '<g class="sc-hit" data-obj="shelf" transform="translate(612 68)" tabindex="0" role="button" aria-label="Kệ dụng cụ nghệ thuật">' +
        '<rect width="146" height="134" rx="12" fill="#D99B62" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="8" y="10" width="130" height="52" rx="6" fill="#FFF7E4"/>' +
        '<rect x="8" y="72" width="130" height="52" rx="6" fill="#FFF7E4"/>' +
        crayons +
        '<circle cx="38" cy="98" r="14" fill="#FF5E9C" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="74" cy="98" r="14" fill="#FFD23F" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="110" cy="98" r="14" fill="#2E8BFF" stroke="' + INK + '" stroke-width="2.2"/>' +
      '</g>' +
      /* Giá trưng bày tác phẩm bên phải */
      '<g class="sc-hit" data-obj="easel" transform="translate(776 116)" tabindex="0" role="button" aria-label="Giá vẽ trưng bày">' +
        '<path d="M54 20 L18 190 M54 20 L92 190 M54 20 V174" stroke="#B67642" stroke-width="8" stroke-linecap="round"/>' +
        '<rect x="10" y="34" width="88" height="106" rx="10" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="38" cy="64" r="12" fill="#FFD23F"/><path d="M16 128 Q54 90 92 128 Z" fill="#52C86A"/>' +
        '<circle cx="68" cy="94" r="10" fill="#FF5E9C"/>' +
      '</g>' +
      /* Bàn vẽ học sinh & giấy vẽ */
      '<g transform="translate(150 264)">' +
        '<ellipse cx="110" cy="96" rx="104" ry="12" fill="rgba(42,30,92,.14)"/>' +
        '<rect x="26" y="42" width="12" height="54" rx="4" fill="#B67642" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="182" y="42" width="12" height="54" rx="4" fill="#B67642" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="8" y="18" width="204" height="28" rx="10" fill="#FFB86B" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="52" y="8" width="82" height="26" rx="4" fill="#FFFFFF" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<rect x="152" y="2" width="24" height="26" rx="5" fill="#FF5E9C" stroke="' + INK + '" stroke-width="2.2"/>' +
      '</g>' +
      /* Bàn giáo viên & Cô giáo nghệ thuật */
      '<g transform="translate(490 250)">' +
        '<ellipse cx="105" cy="112" rx="106" ry="12" fill="rgba(42,30,92,.15)"/>' +
        '<rect x="20" y="46" width="170" height="62" rx="10" fill="#E8A262" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="10" y="34" width="190" height="18" rx="8" fill="#FFC580" stroke="' + INK + '" stroke-width="3"/>' +
        '<ellipse cx="152" cy="24" rx="22" ry="12" fill="#FFF7DF" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="144" cy="22" r="4" fill="#F0355A"/><circle cx="154" cy="20" r="4" fill="#FFD23F"/><circle cx="162" cy="24" r="4" fill="#2E8BFF"/>' +
      '</g>' +
      '<g class="sc-hit sc-bob1" data-obj="teacher" tabindex="0" role="button" aria-label="Cô giáo nghệ thuật">' +
        chibiKid(420, 210, 1.02, {
          shirt: '#FF6B9D', hair: '#5A3222', wave: true,
          hat: '<path d="M24 22 Q45 0 70 18 Q56 26 24 22 Z" fill="#9B5DE5" stroke="' + INK + '" stroke-width="2.4"/>'
        }) +
      '</g>' +
    '</svg>';
  }

  /* =====================================================================
     5. LỚP 2: LỚP HỌC KHOA HỌC (MÀU SẮC TỪ THIÊN NHIÊN)
     ===================================================================== */
  function roomScience() {
    var jars = [
      ['#C23874', 'Củ dền'], ['#F27D24', 'Cà rốt'], ['#F5C418', 'Nghệ'],
      ['#3FA34D', 'Lá dứa'], ['#2E78D6', 'Đậu biếc'], ['#8446B2', 'Bắp cải']
    ].map(function (j, i) {
      var x = 18 + (i % 3) * 52, y = i < 3 ? 16 : 74;
      return '<g><rect x="' + x + '" y="' + y + '" width="34" height="42" rx="9" fill="' + j[0] + '" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<rect x="' + (x + 6) + '" y="' + (y - 6) + '" width="22" height="8" rx="3" fill="#E8D8BE" stroke="' + INK + '" stroke-width="2"/>' +
        '<rect x="' + (x + 6) + '" y="' + (y + 8) + '" width="6" height="22" rx="3" fill="#fff" opacity=".45"/></g>';
    }).join('');

    return '<svg viewBox="0 0 920 400" class="sc-svg sc-room" role="img" aria-label="Không gian 3D Lớp Học Khoa Học">' +
      '<defs>' +
        '<linearGradient id="sciW" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#F1EBFF"/><stop offset="100%" stop-color="#DFD4FF"/></linearGradient>' +
        '<linearGradient id="sciF" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D7EFFA"/><stop offset="100%" stop-color="#B7DEF2"/></linearGradient>' +
      '</defs>' +
      '<rect width="920" height="278" fill="url(#sciW)"/>' +
      '<rect y="278" width="920" height="122" fill="url(#sciF)"/>' +
      '<line x1="0" y1="278" x2="920" y2="278" stroke="' + INK + '" stroke-width="3"/>' +
      /* Cửa lớp khoa học */
      '<rect x="20" y="96" width="84" height="182" rx="10" fill="#8F5CF6" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="32" y="114" width="60" height="50" rx="8" fill="#D8F5FF" stroke="' + INK + '" stroke-width="2.4"/>' +
      /* Màn hình bảng khoa học */
      '<g class="sc-hit" data-obj="board" tabindex="0" role="button" aria-label="Màn hình sắc tố tự nhiên">' +
        '<rect x="136" y="40" width="320" height="148" rx="16" fill="#23395B" stroke="#78B9FF" stroke-width="8"/>' +
        '<rect x="136" y="40" width="320" height="148" rx="16" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
        '<text x="296" y="74" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="18" font-weight="800" fill="#FFE066">🧪 MÀU TỪ RAU CỦ</text>' +
        /* Hình rau củ chuẩn trên bảng */
        '<g transform="translate(172 92)"><path d="M18 14 L34 14 L26 62 Z" fill="#FF8A1F" stroke="#fff" stroke-width="2"/><path d="M26 14 L20 2 M26 14 L26 0 M26 14 L32 2" stroke="#5EE07F" stroke-width="3"/></g>' +
        '<g transform="translate(268 94)"><circle cx="26" cy="36" r="22" fill="#C23874" stroke="#fff" stroke-width="2"/><path d="M26 14 L18 2 M26 14 L34 2" stroke="#5EE07F" stroke-width="3"/></g>' +
        '<g transform="translate(364 94)"><circle cx="26" cy="36" r="22" fill="#8446B2" stroke="#fff" stroke-width="2"/><path d="M16 36 Q26 20 36 36" fill="none" stroke="#E4CCF7" stroke-width="2.5"/></g>' +
      '</g>' +
      /* Kệ đựng 6 lọ màu thiên nhiên */
      '<g class="sc-hit" data-obj="jars" transform="translate(486 58)" tabindex="0" role="button" aria-label="Kệ lọ màu thiên nhiên">' +
        '<rect width="178" height="144" rx="14" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3"/>' +
        '<line x1="8" y1="68" x2="170" y2="68" stroke="#D1C7F0" stroke-width="6"/>' +
        jars +
      '</g>' +
      /* Tranh rau củ & kính lúp trên tường phải */
      '<g transform="translate(696 58)">' +
        '<rect width="194" height="122" rx="14" fill="#FFFDF5" stroke="' + INK + '" stroke-width="3"/>' +
        '<text x="97" y="28" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="15" font-weight="800" fill="' + INK + '">🔍 QUAN SÁT MẪU</text>' +
        '<circle cx="62" cy="74" r="24" fill="#DDF5FF" stroke="' + INK + '" stroke-width="3.5"/>' +
        '<line x1="79" y1="91" x2="98" y2="110" stroke="#FF8A1F" stroke-width="8" stroke-linecap="round"/>' +
        '<circle cx="144" cy="72" r="18" fill="#52C86A" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<path d="M132 72 Q144 58 156 72" fill="none" stroke="#fff" stroke-width="2.5"/>' +
      '</g>' +
      /* Bàn thí nghiệm chính với ống nghiệm & khay mẫu rau củ */
      '<g class="sc-hit" data-obj="labtable" transform="translate(148 248)" tabindex="0" role="button" aria-label="Bàn thí nghiệm rau củ">' +
        '<ellipse cx="290" cy="116" rx="280" ry="14" fill="rgba(42,30,92,.14)"/>' +
        '<rect x="24" y="42" width="532" height="68" rx="12" fill="#FFFFFF" stroke="' + INK + '" stroke-width="3.2"/>' +
        '<rect x="12" y="30" width="556" height="20" rx="8" fill="#A6C8FF" stroke="' + INK + '" stroke-width="3"/>' +
        /* Giá ống nghiệm */
        '<rect x="52" y="-12" width="124" height="44" rx="8" fill="#E8D3B0" stroke="' + INK + '" stroke-width="2.5"/>' +
        ['#F0357F', '#FFD23F', '#3FA34D', '#2E8BFF'].map(function (c, i) {
          return '<rect x="' + (66 + i * 26) + '" y="-28" width="14" height="52" rx="7" fill="' + c + '" stroke="' + INK + '" stroke-width="2.2"/>';
        }).join('') +
        /* Bình cầu phát sáng */
        '<path d="M236 -18 H254 V2 L272 28 Q276 34 266 34 H224 Q214 34 218 28 L236 2 Z" fill="#C77DFF" stroke="' + INK + '" stroke-width="2.6"/>' +
        /* Khay trưng bày nguyên liệu thật */
        '<rect x="330" y="10" width="196" height="22" rx="8" fill="#FFE6B3" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<path d="M352 16 L396 8 L392 22 Z" fill="#FF8A1F" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="430" cy="14" r="12" fill="#C23874" stroke="' + INK + '" stroke-width="2"/>' +
        '<circle cx="468" cy="14" r="12" fill="#8446B2" stroke="' + INK + '" stroke-width="2"/>' +
        '<ellipse cx="502" cy="14" rx="14" ry="8" fill="#3FA34D" stroke="' + INK + '" stroke-width="2"/>' +
      '</g>' +
      /* Giáo sư ECO áo blouse trắng */
      '<g class="sc-hit sc-bob2" data-obj="teacher" tabindex="0" role="button" aria-label="Giáo sư ECO">' +
        chibiKid(744, 212, 1.02, {
          shirt: '#FFFFFF', hair: '#8D8FA8', wave: true,
          hat: '<rect x="26" y="30" width="38" height="12" rx="6" fill="rgba(166,227,255,.7)" stroke="' + INK + '" stroke-width="2.4"/>'
        }) +
      '</g>' +
    '</svg>';
  }

  /* =====================================================================
     6. LỚP 3: LỚP HỌC MÔI TRƯỜNG (TÁI CHẾ & BẢO VỆ MÔI TRƯỜNG)
     ===================================================================== */
  function roomEco() {
    var bins = [
      { x: 140, c: '#3B82F6', t: 'Giấy', i: '📄' },
      { x: 242, c: '#F5B820', t: 'Nhựa', i: '🧴' },
      { x: 344, c: '#8B95A5', t: 'Kim loại', i: '🥫' },
      { x: 446, c: '#35B34A', t: 'Hữu cơ', i: '🍌' }
    ].map(function (b) {
      return '<g transform="translate(' + b.x + ' 228)">' +
        '<ellipse cx="40" cy="116" rx="40" ry="8" fill="rgba(42,30,92,.14)"/>' +
        '<rect x="6" y="18" width="68" height="94" rx="12" fill="' + b.c + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="0" y="6" width="80" height="18" rx="8" fill="' + b.c + '" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="40" cy="60" r="20" fill="#FFFFFF" opacity=".92"/>' +
        '<text x="40" y="68" text-anchor="middle" font-size="22">' + b.i + '</text>' +
        '<text x="40" y="102" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="13" font-weight="800" fill="#FFFFFF">' + b.t + '</text>' +
      '</g>';
    }).join('');

    return '<svg viewBox="0 0 920 400" class="sc-svg sc-room" role="img" aria-label="Không gian 3D Lớp Học Môi Trường">' +
      '<defs>' +
        '<linearGradient id="ecoW" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E7FAE9"/><stop offset="100%" stop-color="#CCF2D2"/></linearGradient>' +
        '<linearGradient id="ecoF" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#E8CFA3"/><stop offset="100%" stop-color="#D2B07B"/></linearGradient>' +
      '</defs>' +
      '<rect width="920" height="278" fill="url(#ecoW)"/>' +
      '<rect y="278" width="920" height="122" fill="url(#ecoF)"/>' +
      '<line x1="0" y1="278" x2="920" y2="278" stroke="' + INK + '" stroke-width="3"/>' +
      /* Cửa lớp màu cam năng động */
      '<rect x="20" y="96" width="84" height="182" rx="10" fill="#FF8C2E" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="32" y="114" width="60" height="50" rx="8" fill="#D7F9DE" stroke="' + INK + '" stroke-width="2.4"/>' +
      /* Bảng thông tin môi trường 3R */
      '<g class="sc-hit" data-obj="board" tabindex="0" role="button" aria-label="Bảng thông tin 3R">' +
        '<rect x="148" y="38" width="380" height="148" rx="16" fill="#1F6E43" stroke="#C98A4B" stroke-width="8"/>' +
        '<rect x="148" y="38" width="380" height="148" rx="16" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
        '<text x="338" y="76" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="22" font-weight="800" fill="#FFE066">♻️ PHÂN LOẠI RÁC XANH</text>' +
        '<text x="338" y="112" text-anchor="middle" font-family="Nunito, sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">📄 Giấy · 🧴 Nhựa · 🥫 Kim loại · 🍌 Hữu cơ</text>' +
        '<rect x="218" y="130" width="240" height="32" rx="16" fill="#2FC15A"/>' +
        '<text x="338" y="151" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="15" font-weight="800" fill="#FFFFFF">Rửa sạch · Để khô · Tái chế!</text>' +
      '</g>' +
      /* Kệ mô hình tái chế + cây xanh */
      '<g class="sc-hit" data-obj="crafts" transform="translate(566 56)" tabindex="0" role="button" aria-label="Kệ mô hình tái chế">' +
        '<rect width="192" height="148" rx="14" fill="#FFFDF5" stroke="' + INK + '" stroke-width="3"/>' +
        '<text x="96" y="26" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="15" font-weight="800" fill="' + INK + '">💡 ĐỒ TÁI CHẾ</text>' +
        /* Ống cắm bút lõi giấy */
        '<rect x="24" y="54" width="28" height="44" rx="5" fill="#F4A261" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<line x1="32" y1="36" x2="32" y2="54" stroke="#FF4F9A" stroke-width="5"/><line x1="42" y1="38" x2="42" y2="54" stroke="#2E8BFF" stroke-width="5"/>' +
        /* Chậu cây từ chai nhựa */
        '<rect x="80" y="64" width="32" height="34" rx="6" fill="#90E0EF" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="96" cy="54" r="14" fill="#45BD59" stroke="' + INK + '" stroke-width="2.2"/>' +
        /* Ô tô carton */
        '<rect x="132" y="68" width="44" height="24" rx="6" fill="#D4A373" stroke="' + INK + '" stroke-width="2.2"/>' +
        '<circle cx="142" cy="94" r="7" fill="#2A1E5C"/><circle cx="166" cy="94" r="7" fill="#2A1E5C"/>' +
        '<text x="96" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#2E9440">Đồ cũ → Đồ mới siêu xinh!</text>' +
      '</g>' +
      /* 4 Thùng rác phân loại 3D */
      '<g class="sc-hit" data-obj="bins" tabindex="0" role="button" aria-label="4 thùng rác phân loại">' + bins + '</g>' +
      /* Cây xanh góc phải */
      tree3d(796, 174, 0.9, 'mint') +
      /* Thầy Rô-bốt Tái Chế dễ thương */
      '<g class="sc-hit sc-bob1" data-obj="teacher" transform="translate(612 204)" tabindex="0" role="button" aria-label="Thầy Rô-bốt Tái Chế">' +
        '<ellipse cx="52" cy="144" rx="34" ry="8" fill="rgba(42,30,92,.16)"/>' +
        '<line x1="52" y1="4" x2="52" y2="24" stroke="' + INK + '" stroke-width="4"/>' +
        '<ellipse cx="62" cy="8" rx="11" ry="6" fill="#45BD59" stroke="' + INK + '" stroke-width="2.2" transform="rotate(-24 62 8)"/>' +
        '<rect x="18" y="24" width="68" height="52" rx="16" fill="#70D6FF" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="28" y="34" width="48" height="28" rx="8" fill="#1F2E4D"/>' +
        '<circle cx="42" cy="48" r="5" fill="#72EFDD"/><circle cx="62" cy="48" r="5" fill="#72EFDD"/>' +
        '<path d="M44 55 Q52 60 60 55" fill="none" stroke="#FFE066" stroke-width="2.4" stroke-linecap="round"/>' +
        '<rect x="22" y="80" width="60" height="54" rx="14" fill="#48BFE3" stroke="' + INK + '" stroke-width="3"/>' +
        '<text x="52" y="114" text-anchor="middle" font-size="24">♻️</text>' +
        '<path d="M22 92 L4 110 M82 92 L100 78" stroke="' + INK + '" stroke-width="7" stroke-linecap="round"/>' +
      '</g>' +
    '</svg>';
  }

  /* =====================================================================
     7. LỚP 4: LỚP HỌC THIÊN NHIÊN (RAU CỦ & THẾ GIỚI THỰC VẬT)
     ===================================================================== */
  function roomNature() {
    return '<svg viewBox="0 0 920 400" class="sc-svg sc-room" role="img" aria-label="Không gian 3D Lớp Học Thiên Nhiên">' +
      '<defs>' +
        '<linearGradient id="natW" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFFBE8"/><stop offset="100%" stop-color="#F1F8DC"/></linearGradient>' +
        '<linearGradient id="natF" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ECC796"/><stop offset="100%" stop-color="#D4A46B"/></linearGradient>' +
        '<linearGradient id="garSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87D6FF"/><stop offset="100%" stop-color="#E7F9FF"/></linearGradient>' +
      '</defs>' +
      '<rect width="920" height="278" fill="url(#natW)"/>' +
      '<rect y="278" width="920" height="122" fill="url(#natF)"/>' +
      '<line x1="0" y1="278" x2="920" y2="278" stroke="' + INK + '" stroke-width="3"/>' +
      /* Cửa lớp xanh lá */
      '<rect x="20" y="96" width="84" height="182" rx="10" fill="#36BD5B" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="32" y="114" width="60" height="50" rx="8" fill="#FFF7C2" stroke="' + INK + '" stroke-width="2.4"/>' +
      /* Cửa sổ vòm lớn nhìn ra khu vườn đầy nắng */
      '<g class="sc-hit" data-obj="window" tabindex="0" role="button" aria-label="Cửa sổ nhìn ra khu vườn">' +
        '<path d="M140 220 V96 A95 56 0 0 1 330 96 V220 Z" fill="url(#garSky)" stroke="' + INK + '" stroke-width="4"/>' +
        '<circle cx="290" cy="86" r="18" fill="#FFD84A"/>' +
        '<path d="M142 184 Q235 154 328 184 V218 H142 Z" fill="#6FD45A"/>' +
        '<circle cx="182" cy="186" r="10" fill="#FF5E9C"/><circle cx="242" cy="178" r="11" fill="#FFD23F"/><circle cx="296" cy="190" r="9" fill="#FF8A1F"/>' +
        '<line x1="235" y1="42" x2="235" y2="220" stroke="#FFFFFF" stroke-width="5"/><line x1="140" y1="140" x2="330" y2="140" stroke="#FFFFFF" stroke-width="5"/>' +
        '<rect x="132" y="216" width="206" height="14" rx="6" fill="#C98A4B" stroke="' + INK + '" stroke-width="2.8"/>' +
      '</g>' +
      /* Bảng vòng đời thực vật */
      '<g class="sc-hit" data-obj="lifecycle" transform="translate(366 44)" tabindex="0" role="button" aria-label="Sơ đồ vòng đời của cây">' +
        '<rect width="268" height="144" rx="16" fill="#FFFFFF" stroke="#52C86A" stroke-width="7"/>' +
        '<rect width="268" height="144" rx="16" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
        '<text x="134" y="32" text-anchor="middle" font-family="Baloo 2, sans-serif" font-size="16" font-weight="800" fill="' + INK + '">🌱 VÒNG ĐỜI CỦA CÂY</text>' +
        '<text x="42" y="88" text-anchor="middle" font-size="30">🫘</text><text x="72" y="84" font-size="16" fill="#52C86A">➜</text>' +
        '<text x="102" y="88" text-anchor="middle" font-size="30">🌱</text><text x="134" y="84" font-size="16" fill="#52C86A">➜</text>' +
        '<text x="166" y="88" text-anchor="middle" font-size="30">🪴</text><text x="198" y="84" font-size="16" fill="#52C86A">➜</text>' +
        '<text x="228" y="88" text-anchor="middle" font-size="30">🌻</text>' +
        '<text x="134" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="#2F9E44">Hạt giống → Mầm → Cây con → Ra hoa</text>' +
      '</g>' +
      /* Kệ trồng cây & rau củ nhiều tầng */
      '<g class="sc-hit" data-obj="pots" transform="translate(664 56)" tabindex="0" role="button" aria-label="Kệ trồng rau củ">' +
        '<rect width="214" height="196" rx="14" fill="#D4955A" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="10" y="12" width="194" height="80" rx="8" fill="#FFF8E3"/>' +
        '<rect x="10" y="104" width="194" height="80" rx="8" fill="#FFF8E3"/>' +
        /* 3 chậu tầng trên */
        [34, 96, 158].map(function (px, k) {
          var plant = k === 0 ? '<path d="M' + px + ' 58 L' + (px - 10) + ' 36 M' + px + ' 58 V32 M' + px + ' 58 L' + (px + 10) + ' 36" stroke="#35B34A" stroke-width="5" stroke-linecap="round"/><ellipse cx="' + px + '" cy="58" rx="10" ry="6" fill="#FF8A1F"/>'
            : k === 1 ? '<circle cx="' + px + '" cy="42" r="14" fill="#35B34A"/><circle cx="' + (px - 6) + '" cy="44" r="5" fill="#E53935"/><circle cx="' + (px + 6) + '" cy="38" r="5" fill="#E53935"/>'
            : '<circle cx="' + px + '" cy="40" r="12" fill="#FFD23F" stroke="' + INK + '" stroke-width="2"/><circle cx="' + px + '" cy="40" r="5" fill="#8B5A2B"/>';
          return plant + '<polygon points="' + (px - 18) + ',58 ' + (px + 18) + ',58 ' + (px + 13) + ',88 ' + (px - 13) + ',88" fill="#E07A4F" stroke="' + INK + '" stroke-width="2.4"/>';
        }).join('') +
        /* Dụng cụ làm vườn tầng dưới: bình tưới & gói hạt giống */
        '<rect x="34" y="142" width="44" height="32" rx="10" fill="#46B8F2" stroke="' + INK + '" stroke-width="2.6"/>' +
        '<path d="M78 156 L104 142" stroke="#46B8F2" stroke-width="7" stroke-linecap="round"/>' +
        '<rect x="130" y="134" width="46" height="44" rx="8" fill="#FFE066" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<text x="153" y="162" text-anchor="middle" font-size="20">🌱</text>' +
      '</g>' +
      /* Bàn gieo hạt học sinh */
      '<g transform="translate(152 260)">' +
        '<ellipse cx="145" cy="100" rx="140" ry="12" fill="rgba(42,30,92,.14)"/>' +
        '<rect x="16" y="34" width="258" height="62" rx="12" fill="#C98A4B" stroke="' + INK + '" stroke-width="3"/>' +
        '<rect x="6" y="22" width="278" height="18" rx="8" fill="#EBB475" stroke="' + INK + '" stroke-width="3"/>' +
        '<polygon points="62,4 114,4 106,32 70,32" fill="#E07A4F" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<path d="M88 4 Q80 -14 72 -6 M88 4 Q96 -14 104 -6" stroke="#35B34A" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<polygon points="172,4 224,4 216,32 180,32" fill="#E07A4F" stroke="' + INK + '" stroke-width="2.4"/>' +
        '<circle cx="198" cy="-4" r="10" fill="#FFD23F" stroke="' + INK + '" stroke-width="2.2"/>' +
      '</g>' +
      /* Cô giáo thiên nhiên đội mũ rơm */
      '<g class="sc-hit sc-bob2" data-obj="teacher" tabindex="0" role="button" aria-label="Cô giáo thiên nhiên">' +
        chibiKid(492, 210, 1.02, {
          shirt: '#52C86A', hair: '#4E3024', wave: true,
          hat: '<ellipse cx="45" cy="16" rx="30" ry="7" fill="#FFD873" stroke="' + INK + '" stroke-width="2.4"/><path d="M26 16 Q45 -4 64 16 Z" fill="#F2B84B" stroke="' + INK + '" stroke-width="2.4"/>'
        }) +
      '</g>' +
    '</svg>';
  }

  EC.schoolArt = {
    miniPreview: miniPreview,
    exterior: exterior,
    hallway: hallway,
    roomArt: roomArt,
    roomScience: roomScience,
    roomEco: roomEco,
    roomNature: roomNature,
    DOORS: DOORS
  };
})();
