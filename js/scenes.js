/* ECOCRAYON – cảnh 4 vùng đất đổi theo tiến độ của bé (0 = mất màu, 1 = khôi phục hoàn toàn). */
(function () {
  'use strict';
  var A = EC.art, P = EC.progress, esc = EC.esc, INK = '#2B2352';
  function put(id, x, y, s) { var a = A.innerOf(id); return a ? '<svg x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" viewBox="' + a.vb + '" overflow="visible">' + a.inner + '</svg>' : ''; }
  /* từng nhóm hình xuất hiện ở một mốc tiến độ */
  function at(f, need, html) { return f >= need - 0.001 ? '<g class="zs-new">' + html + '</g>' : ''; }
  function trash(f) { return (f < 0.25 ? put('bag', 38, 128, 36) : '') + (f < 0.5 ? put('chainhua', 150, 132, 38) : '') + (f < 0.75 ? put('lon', 252, 134, 32) : '') + (f < 1 ? put('vochuoi', 320, 134, 32) : ''); }
  function rainbow(f) { return f < 1 ? '' : ['#F0455A', '#FF9A2E', '#FFD93B', '#4CBB5C', '#3A8DE0', '#9255C9'].map(function (c, i) { var r = 150 - i * 9; return '<path d="M' + (200 - r) + ' 130 A' + r + ' ' + (r * 0.75) + ' 0 0 1 ' + (200 + r) + ' 130" fill="none" stroke="' + c + '" stroke-width="9"/>'; }).join(''); }
  function house(x, y, w, h, c) { var win = ''; for (var r = 0; r < Math.floor((h - 14) / 22); r++) for (var k = 0; k < 2; k++) win += '<rect x="' + (x + 8 + k * (w - 28)) + '" y="' + (y + 10 + r * 22) + '" width="12" height="12" rx="2" fill="#FFF3A8"/>'; return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + win; }
  var BUILD = {
    'sac-mau': function (f, o) {
      var fl = o && o.flowers;
      return '<path d="M0 118 Q100 86 200 112 T400 104 V180 H0Z" fill="#7ECF5C"/><path d="M0 146 Q130 128 250 148 T400 142 V180 H0Z" fill="#5BB544"/>' +
        put('tree', 8, 54, 80) + at(f, 0.25, put('flower', 92, 118, 42) + put('flower', 130, 130, 34) + (fl ? put('flower', 168, 126, 40) : put('ing-ca-rot', 170, 124, 46))) +
        at(f, 0.5, put('sunflower', 226, 94, 62) + put('butterfly', 118, 62, 34) + (fl ? put('flower', 288, 130, 38) : put('ing-den', 286, 128, 44))) +
        at(f, 0.75, put('tree', 318, 52, 82) + put('rabbit', 58, 126, 46) + put('bee', 258, 60, 30));
    },
    'phep-thuat': function (f) {
      var jar = function (x, c, on) { return '<path d="M' + (x + 10) + ' 92 h16 v16 l14 30 q4 12 -8 12 h-28 q-12 0 -8 -12 l14 -30z" fill="' + (on ? c : '#E8E4EE') + '" stroke="' + INK + '" stroke-width="3"/>' + (on ? '<circle class="zs-bub" cx="' + (x + 18) + '" cy="80" r="5" fill="' + c + '"/>' : ''); };
      return '<rect x="0" y="0" width="400" height="150" fill="#E9DDFB"/><rect x="0" y="148" width="400" height="32" fill="#9C6B45"/><rect x="0" y="148" width="400" height="8" fill="#C08A5C"/>' +
        jar(24, '#E8457C', true) + jar(86, '#FFC928', f >= 0.25) + jar(148, '#35B34A', f >= 0.5) + jar(210, '#2F7DE1', f >= 0.75) + jar(272, '#8A4FC4', f >= 1) +
        '<rect x="320" y="22" width="62" height="66" rx="8" fill="' + (f >= 0.5 ? '#BFE6FF' : '#D9D6DE') + '" stroke="' + INK + '" stroke-width="3"/><path d="M351 22 V88 M320 55 H382" stroke="' + INK + '" stroke-width="3"/>' +
        at(f, 0.5, put('sun', 322, 22, 30)) + at(f, 0.75, put('b-star', 40, 26, 34) + put('b-star', 190, 16, 26));
    },
    'tai-che': function (f) {
      return house(22, 56, 56, 86, f >= 0.25 ? '#FF9F6E' : '#C9C4CE') + house(86, 36, 62, 106, f >= 0.5 ? '#6CB8F2' : '#BDB8C4') + house(250, 48, 58, 94, f >= 0.75 ? '#B58AE8' : '#C9C4CE') + house(316, 70, 62, 72, f >= 1 ? '#FFD05C' : '#BDB8C4') +
        '<rect x="0" y="140" width="400" height="40" fill="#8E8A9A"/><path d="M10 162 H390" stroke="#fff" stroke-width="4" stroke-dasharray="22 16"/>' +
        (f < 0.75 ? '<g fill="#8C8794" opacity="' + (0.75 - f * 0.6) + '"><circle cx="170" cy="36" r="22"/><circle cx="198" cy="28" r="28"/><circle cx="228" cy="40" r="20"/></g>' : '') +
        at(f, 0.25, put('b-bin', 162, 108, 40)) + at(f, 0.5, put('tree', 196, 88, 58)) + at(f, 0.75, put('tree', 0, 100, 46) + put('flower', 222, 122, 28)) + trash(f);
    },
    'hanh-tinh': function (f) {
      return '<path d="M0 112 Q90 78 190 108 T400 96 V180 H0Z" fill="#69C568"/><path d="M230 180 C232 144 268 128 330 132 C366 132 392 140 400 146 V180Z" fill="' + (f >= 0.5 ? '#4DB4EE' : '#8C9A78') + '" stroke="' + INK + '" stroke-width="3"/>' +
        put('tree', 14, 62, 66) + at(f, 0.25, put('tree', 66, 78, 70) + put('flower', 140, 136, 30)) + at(f, 0.5, put('fish', 286, 138, 36) + put('tree', 142, 66, 78) + put('frog', 232, 134, 34)) +
        at(f, 0.75, put('rabbit', 100, 130, 42) + put('bird', 232, 34, 36) + put('butterfly', 186, 120, 28)) + trash(f);
    }
  };
  A.zoneScene = function (zid, f, opts) {
    f = Math.max(0, Math.min(1, +f || 0));
    var b = BUILD[zid] || BUILD['sac-mau'];
    return '<svg class="zscene" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Vùng đất khôi phục ' + Math.round(f * 100) + '%">' +
      '<g style="filter:saturate(' + (0.08 + f * 0.92).toFixed(2) + ')"><rect width="400" height="180" fill="#BDE7FF"/>' +
      (zid === 'phep-thuat' ? '' : rainbow(f) + (f >= 0.5 ? put('sun', 336, 8, 52) : '') + put('cloudrain', -100, -100, 1)) + b(f, opts) + '</g></svg>';
  };
  EC.zoneLevel = function (z, prog) {
    prog = prog || P.data;
    var list = EC.gamesOf(z).concat(z.challenge ? [z.challenge] : []);
    if (!list.length) return 0;
    return list.filter(function (g) { var r = prog.games[g.id]; return r && r.done; }).length / list.length;
  };
  var LOST = {
    'sac-mau': ['Khu vườn mất sắc màu thiên nhiên.', 'Khu vườn đã rực rỡ trở lại!'],
    'phep-thuat': ['Các lọ màu trong phòng thí nghiệm đã nhạt hết.', 'Phép màu khoa học đã trở lại!'],
    'tai-che': ['Rác và khói làm thành phố xám xịt.', 'Thành phố xanh sạch và đầy màu!'],
    'hanh-tinh': ['Khu rừng và dòng nước đang bị ô nhiễm.', 'Hành tinh xanh đã hồi sinh!']
  };
  EC.worldPanel = function (z) {
    var f = EC.zoneLevel(z), n = EC.gamesOf(z).length + (z.challenge ? 1 : 0);
    return '<div class="worldpanel sheet">' + A.zoneScene(z.id, f) + '<div class="wp-info"><b>' + esc(f >= 1 ? LOST[z.id][1] : f > 0 ? 'Màu đang trở lại… ' + Math.round(f * 100) + '%' : LOST[z.id][0]) + '</b>' +
      '<div class="wp-drops" aria-label="' + Math.round(f * n) + ' trên ' + n + ' nguồn màu">' + Array.apply(null, Array(n)).map(function (_, i) { return '<i class="' + (i < Math.round(f * n) ? 'on' : '') + '"></i>'; }).join('') + '</div></div></div>';
  };
  EC.worldAll = function () {
    var zs = EC.zones(), sum = 0;
    var cells = zs.map(function (z) { var f = EC.zoneLevel(z); sum += f; return '<a class="wcell c-' + z.color + '" href="#vung/' + z.id + '">' + A.zoneScene(z.id, f) + '<span><b>' + esc(z.name) + '</b><em>' + Math.round(f * 100) + '%</em></span></a>'; }).join('');
    var all = zs.length ? Math.round(sum / zs.length * 100) : 0;
    return '<div class="worldall"><p class="wa-story">' + (all >= 100 ? 'Cả thế giới ECOCRAYON đã đầy màu sắc nhờ bé!' : 'Một ngày nọ, thế giới ECOCRAYON bị mất sắc màu. Bé hãy đến 4 vùng đất tìm lại nhé!') + '</p>' +
      '<div class="meter wa-meter" role="progressbar" aria-label="Thế giới đã khôi phục" aria-valuenow="' + all + '"><span style="width:' + all + '%"></span></div><p class="wa-pct">Đã khôi phục ' + all + '%</p><div class="wgrid">' + cells + '</div></div>';
  };
})();
