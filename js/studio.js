/* ECOCRAYON – xưởng tô màu: tô vùng, vẽ sáp, tẩy, hoàn tác, lưu tranh vào Bộ sưu tập, tải ảnh, in tranh trống.
   EC.mountStudio(host, opts) dùng cho cả trang Tô màu tự do (#to-mau) và trò Họa sĩ nhí tài ba. */
(function () {
  EC.mixHex = function (a, b) {
    function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
    function hue(c) { var r = c[0] / 255, g = c[1] / 255, bl = c[2] / 255, mx = Math.max(r, g, bl), mn = Math.min(r, g, bl), d = mx - mn, h = 0; if (d) { h = mx === r ? ((g - bl) / d) % 6 : mx === g ? (bl - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; } return { h: h, s: mx ? d / mx : 0, v: mx }; }
    var A1 = hue(rgb(a)), B1 = hue(rgb(b));
    /* đổi sang vòng màu đỏ–vàng–xanh của họa sĩ rồi lấy điểm giữa */
    var MAP = [[0, 0], [60, 120], [120, 180], [220, 240], [280, 300], [360, 360]];
    function conv(h, i, o) { for (var k = 1; k < MAP.length; k++) if (h <= MAP[k][i]) return MAP[k - 1][o] + (h - MAP[k - 1][i]) / (MAP[k][i] - MAP[k - 1][i]) * (MAP[k][o] - MAP[k - 1][o]); return h; }
    var x = conv(A1.h, 0, 1), y = conv(B1.h, 0, 1), h;
    if (A1.s < 0.15) h = B1.h; else if (B1.s < 0.15) h = A1.h;
    else { var d = ((y - x + 540) % 360) - 180; if (Math.abs(d) > 150) return '#7A5636'; /* hai màu đối nhau trộn ra nâu */ h = conv((x + d / 2 + 360) % 360, 1, 0); }
    var s = (A1.s + B1.s) / 2, v = (A1.v + B1.v) / 2, c = v * s, X = c * (1 - Math.abs((h / 60) % 2 - 1)), m = v - c;
    var t = h < 60 ? [c, X, 0] : h < 120 ? [X, c, 0] : h < 180 ? [0, c, X] : h < 240 ? [0, X, c] : h < 300 ? [X, 0, c] : [c, 0, X];
    return '#' + t.map(function (u) { return ('0' + Math.round((u + m) * 255).toString(16)).slice(-2); }).join('').toUpperCase();
  };
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx;
  var W = 1200, H = 900, FW = 600, FH = 450, NS = 'http://www.w3.org/2000/svg';

  function hexRgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function tint(hex, k) { var c = hexRgb(hex); return '#' + c.map(function (v) { return ('0' + Math.round(v + (255 - v) * k).toString(16)).slice(-2); }).join(''); }
  /* 7 màu sáp thiên nhiên trước, sau đó là hộp màu đầy đủ (xếp theo dải màu, từ nhạt đến đậm) */
  var PALETTE = [];
  EC.COLORS.forEach(function (c) { PALETTE.push({ hex: c.hex, name: c.color + ' (' + c.name.toLowerCase() + ')' }); });
  [['Đỏ', '#FFB3B3', '#F2333F', '#A8121F'], ['Hồng', '#FFD1E3', '#FF6FA8', '#C2185B'], ['Cam', '#FFD9B0', '#FF8A1F', '#C75B00'], ['Vàng', '#FFF3A6', '#FFD60A', '#D9A400'],
    ['Xanh chuối', '#E3F7A1', '#A6D93A', '#6B9A12'], ['Xanh lá', '#BDEBB5', '#2FAE4A', '#14672C'], ['Xanh ngọc', '#BFF1E8', '#17BFAE', '#08766E'], ['Xanh trời', '#CBEBFF', '#45B5F5', '#1573B5'],
    ['Xanh dương', '#C3D0FF', '#2F5FE0', '#172F86'], ['Tím', '#E4CCF7', '#9B4DD0', '#5A1E87'], ['Nâu', '#E7C9A5', '#A86B33', '#5E3716'], ['Da', '#FFE7D1', '#F5C296', '#C98B5C'], ['Xám', '#E4E4E8', '#9A9AA5', '#55555F']
  ].forEach(function (r) { PALETTE.push({ hex: r[1], name: r[0] + ' nhạt' }, { hex: r[2], name: r[0] }, { hex: r[3], name: r[0] + ' đậm' }); });
  PALETTE.push({ hex: '#1F1B16', name: 'Đen (sáp đen)' });
  PALETTE.push({ hex: '#FFFFFF', name: 'Trắng (sáp trắng)' });
  /* Màu giấy: sáp trắng nổi rõ trên giấy màu và giấy đen */
  var PAPERS = [
    { hex: '#FFFFFF', name: 'Giấy trắng', line: '#2B2722' },
    { hex: '#FFF1CC', name: 'Giấy kem', line: '#2B2722' },
    { hex: '#CFEBFF', name: 'Giấy xanh trời', line: '#2B2722' },
    { hex: '#2B2722', name: 'Giấy đen', line: '#EDE7DA' }
  ];
  function paperOf(h) { return PAPERS.filter(function (p) { return p.hex === h; })[0] || PAPERS[0]; }

  /* Vân giấy cho màu tô vùng (ảnh PNG nhỏ, tạo một lần) */
  var grainURL = null;
  function grain() {
    if (grainURL) return grainURL;
    var c = document.createElement('canvas'); c.width = c.height = 96;
    var x = c.getContext('2d'), d = x.createImageData(96, 96);
    for (var i = 0; i < d.data.length; i += 4) {
      var r = Math.random();
      d.data[i] = d.data[i + 1] = d.data[i + 2] = 255;
      d.data[i + 3] = r < 0.14 ? 150 + Math.random() * 90 : r < 0.36 ? 30 + Math.random() * 30 : 0;
    }
    x.putImageData(d, 0, 0);
    grainURL = c.toDataURL('image/png');
    return grainURL;
  }
  /* Vân sáp cho nét vẽ tay */
  var crayonCache = {};
  function crayonTile(hex) {
    if (crayonCache[hex]) return crayonCache[hex];
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var x = c.getContext('2d'), d = x.createImageData(64, 64), rgb = hexRgb(hex);
    for (var i = 0; i < d.data.length; i += 4) {
      var r = Math.random();
      d.data[i] = rgb[0]; d.data[i + 1] = rgb[1]; d.data[i + 2] = rgb[2];
      d.data[i + 3] = r < 0.2 ? 30 + Math.random() * 70 : 190 + Math.random() * 65;
    }
    x.putImageData(d, 0, 0);
    crayonCache[hex] = c; return c;
  }
  /* Vân chì than: nét mảnh, xám, hơi lốm đốm */
  var pencilTile = {};
  function graphiteTile(light) {
    var k = light ? 'l' : 'd';
    if (pencilTile[k]) return pencilTile[k];
    var c = document.createElement('canvas'); c.width = c.height = 48;
    var x = c.getContext('2d'), d = x.createImageData(48, 48);
    for (var i = 0; i < d.data.length; i += 4) {
      var r = Math.random();
      d.data[i] = light ? 225 : 70; d.data[i + 1] = light ? 221 : 74; d.data[i + 2] = light ? 210 : 80;
      d.data[i + 3] = r < 0.25 ? 70 + Math.random() * 50 : 170 + Math.random() * 70;
    }
    x.putImageData(d, 0, 0); pencilTile[k] = c; return c;
  }
  function drawStroke(ctx, s) {
    if (!s || !s.pts || !s.pts.length) return;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = s.size;
    if (s.erase) { ctx.globalCompositeOperation = 'destination-out'; ctx.strokeStyle = '#000'; }
    else if (s.tool === 'pencil') { ctx.lineWidth = Math.max(2.5, s.size * 0.24); ctx.strokeStyle = ctx.createPattern(graphiteTile(s.light), 'repeat'); ctx.globalAlpha = 0.9; }
    else { ctx.strokeStyle = ctx.createPattern(crayonTile(s.hex), 'repeat'); ctx.globalAlpha = 0.92; }
    ctx.beginPath(); ctx.moveTo(s.pts[0][0], s.pts[0][1]);
    for (var i = 1; i < s.pts.length; i++) ctx.lineTo(s.pts[i][0], s.pts[i][1]);
    if (s.pts.length === 1) ctx.lineTo(s.pts[0][0] + 0.5, s.pts[0][1] + 0.5);
    ctx.stroke(); ctx.restore();
  }
  /* Nét chắn đặc dùng để khoanh vùng khi bé tô màu trên Giấy trắng (tránh màu tràn qua nét chì mảnh) */
  function drawWallStroke(ctx, s) {
    if (!s || !s.pts || !s.pts.length) return;
    var sx = FW / W, sy = FH / H;
    var visW = s.tool === 'pencil' ? Math.max(2.5, s.size * 0.24) : s.size;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (s.erase) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = Math.max(3, s.size * sx);
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = '#000';
      ctx.globalAlpha = 1;
      ctx.lineWidth = Math.max(3.2, visW * sx);
    }
    ctx.beginPath(); ctx.moveTo(s.pts[0][0] * sx, s.pts[0][1] * sy);
    for (var i = 1; i < s.pts.length; i++) ctx.lineTo(s.pts[i][0] * sx, s.pts[i][1] * sy);
    if (s.pts.length === 1) ctx.lineTo(s.pts[0][0] * sx + 0.5, s.pts[0][1] * sy + 0.5);
    ctx.stroke(); ctx.restore();
  }
  /* Tô vùng theo đường vẽ tay (scanline flood-fill) cho trang Giấy trắng */
  function applyBucketFill(fctx, wctx, tmpCanvas, b) {
    if (!b || !b.hex) return 0;
    var sx = Math.max(0, Math.min(FW - 1, Math.round(b.x * FW / W)));
    var sy = Math.max(0, Math.min(FH - 1, Math.round(b.y * FH / H)));
    var wdata = wctx.getImageData(0, 0, FW, FH).data;
    if (wdata[(sy * FW + sx) * 4 + 3] >= 96) return 0;

    var visited = new Uint8Array(FW * FH);
    var stack = [sx, sy];
    var count = 0;

    while (stack.length) {
      var y = stack.pop();
      var x = stack.pop();
      var row = y * FW;
      if (visited[row + x] || wdata[(row + x) * 4 + 3] >= 96) continue;

      var lx = x;
      while (lx > 0 && !visited[row + lx - 1] && wdata[(row + lx - 1) * 4 + 3] < 96) lx--;
      var rx = x;
      while (rx < FW - 1 && !visited[row + rx + 1] && wdata[(row + rx + 1) * 4 + 3] < 96) rx++;

      var spanAbove = false, spanBelow = false;
      for (var px = lx; px <= rx; px++) {
        visited[row + px] = 1;
        count++;
        if (y > 0) {
          var aboveOpen = !visited[row - FW + px] && wdata[(row - FW + px) * 4 + 3] < 96;
          if (aboveOpen && !spanAbove) { stack.push(px, y - 1); spanAbove = true; }
          else if (!aboveOpen) spanAbove = false;
        }
        if (y < FH - 1) {
          var belowOpen = !visited[row + FW + px] && wdata[(row + FW + px) * 4 + 3] < 96;
          if (belowOpen && !spanBelow) { stack.push(px, y + 1); spanBelow = true; }
          else if (!belowOpen) spanBelow = false;
        }
      }
    }
    if (!count) return 0;

    /* Nới viền 1px lấn nhẹ dưới nét vẽ để mép màu khít đẹp, không bị khe trắng */
    var out = new Uint8Array(visited);
    for (var yy = 0; yy < FH; yy++) {
      var r0 = yy * FW;
      for (var xx = 0; xx < FW; xx++) {
        var idx = r0 + xx;
        if (!visited[idx]) continue;
        if (xx > 0) out[idx - 1] = 1;
        if (xx < FW - 1) out[idx + 1] = 1;
        if (yy > 0) out[idx - FW] = 1;
        if (yy < FH - 1) out[idx + FW] = 1;
      }
    }

    var tctx = tmpCanvas.getContext('2d');
    var img = tctx.createImageData(FW, FH);
    var d = img.data, rgb = hexRgb(b.hex);
    for (var i = 0; i < out.length; i++) {
      if (!out[i]) continue;
      var p = i * 4;
      var g = ((i * 2654435761) >>> 24) & 31;
      var k = g < 4 ? 0.16 : g < 10 ? 0.05 : 0;
      d[p] = Math.round(rgb[0] + (255 - rgb[0]) * k);
      d[p + 1] = Math.round(rgb[1] + (255 - rgb[1]) * k);
      d[p + 2] = Math.round(rgb[2] + (255 - rgb[2]) * k);
      d[p + 3] = 255;
    }
    tctx.putImageData(img, 0, 0);
    fctx.save();
    fctx.imageSmoothingEnabled = true;
    fctx.drawImage(tmpCanvas, 0, 0, W, H);
    fctx.restore();
    return count;
  }

  var ICON = {
    fill: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12l7-7 8 8-7 7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M19 15c1.5 2 2 3 2 4a2 2 0 01-4 0c0-1 .5-2 2-4z" fill="currentColor"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4.6L16.6 4a1.7 1.7 0 012.4 0l1 1a1.7 1.7 0 010 2.4L8.6 18.8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14.5 6.2l3.3 3.3M4 20l4.4-1" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    draw: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="2" transform="rotate(35 12 12)"/><path d="M9.2 16.6l-3.6 4 5.2-1.2z" fill="currentColor"/><path d="M13 5.6l5.4 4.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    erase: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15l8-8 7 7-5 5H7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 20h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  EC.mountStudio = function (host, opts) {
    opts = opts || {};
    var game = !!opts.game, pid = EC.auth.pid();
    var pages = (opts.pages && opts.pages.length ? opts.pages : EC.PAGES.map(function (p) { return p.id; }))
      .map(function (id) { return EC.PAGES.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean);
    if (!pages.length) pages = EC.PAGES.slice(0, 1);
    var pfx = 'v3-' + (game ? 'gst-' : 'st-') + (pid === 'guest' ? '' : pid + '-');
    var want = !opts.pages && EC.store.get('studio-open', '');
    if (want) EC.store.set('studio-open', '');
    var pageId = want || EC.store.get(pfx + 'page', pages[0].id);
    if (!pages.some(function (p) { return p.id === pageId; })) pageId = pages[0].id;
    var mode = pageId === 'trang' ? 'pencil' : 'fill', hex = PALETTE[1].hex, size = 20;
    var state = null, undo = [], saveTimer = null, finished = false;

    host.innerHTML = '<div class="studio' + (game ? ' studio-game' : '') + '"><div style="min-width:0">' +
        '<div class="st-pages" role="group" aria-label="Chọn tranh">' + pages.map(function (p) { return '<button class="st-thumb" type="button" data-p="' + p.id + '" aria-pressed="' + (p.id === pageId) + '">' + esc(p.name) + '</button>'; }).join('') + '</div>' +
        '<div class="st-stage"><svg class="st-svg" xmlns="' + NS + '" viewBox="0 0 800 600" aria-label="Tranh tô màu"></svg><canvas class="st-ink" width="' + W + '" height="' + H + '"></canvas><canvas class="st-live live" width="' + W + '" height="' + H + '"></canvas><svg class="st-lines" xmlns="' + NS + '" viewBox="0 0 800 600" aria-hidden="true" pointer-events="none"></svg></div>' +
      '</div>' +
      '<div class="st-side">' +
        '<div class="st-box"><div class="tools" role="group" aria-label="Công cụ">' +
          '<button class="tool" type="button" data-mode="pencil">' + ICON.pencil + 'Bút chì</button>' +
          '<button class="tool" type="button" data-mode="fill">' + ICON.fill + 'Tô vùng</button>' +
          '<button class="tool" type="button" data-mode="draw">' + ICON.draw + 'Vẽ sáp</button>' +
          '<button class="tool" type="button" data-mode="erase">' + ICON.erase + 'Tẩy</button></div>' +
          '<div class="sizes" style="margin-top:10px" role="group" aria-label="Cỡ nét">' +
          [10, 20, 36].map(function (s, i) { return '<button type="button" data-size="' + s + '" aria-label="Nét ' + ['nhỏ', 'vừa', 'to'][i] + '"><span style="width:' + (6 + i * 6) + 'px;height:' + (6 + i * 6) + 'px"></span></button>'; }).join('') + '</div></div>' +
        '<div class="st-box"><div class="swatches" role="group" aria-label="Màu sáp">' +
          PALETTE.map(function (p, i) { return '<button class="swatch" type="button" data-i="' + i + '" style="background:' + p.hex + '" aria-label="' + esc(p.name) + '" title="' + esc(p.name) + '"></button>'; }).join('') +
          '</div>' +
          '<p class="st-cname" aria-live="polite"></p><label class="st-custom"><input type="color" value="#ff7ab6" aria-label="Tự pha màu bất kỳ"><span>Tự chọn màu khác</span></label><p class="small"><b>Pha 2 màu</b></p><div class="mixer"><button type="button" data-mx="0" aria-label="Màu thứ nhất">1</button>+<button type="button" data-mx="1" aria-label="Màu thứ hai">2</button>=<button type="button" data-mx="r" aria-label="Màu pha được">?</button></div>' +
          '<div class="papers" role="group" aria-label="Màu giấy">' +
          PAPERS.map(function (p) { return '<button class="paper" type="button" data-paper="' + p.hex + '" style="background:' + p.hex + '" aria-label="' + esc(p.name) + '" title="' + esc(p.name) + '"></button>'; }).join('') +
          '</div></div>' +
        (game
          ? '<div class="st-box st-progress" aria-live="polite"></div>' +
            '<div class="st-box"><div class="st-actions">' +
              '<button class="btn btn-sm btn-ghost" type="button" data-act="undo">Hoàn tác</button>' +
              '<button class="btn btn-sm btn-ghost" type="button" data-act="clear">Làm lại</button>' +
              '<button class="btn btn-sm c-la-dua st-wide" type="button" data-act="finish">Hoàn thành &amp; lưu tranh</button></div></div>'
          : '<div class="st-box"><div class="st-actions">' +
              '<button class="btn btn-sm btn-ghost" type="button" data-act="undo">Hoàn tác</button>' +
              '<button class="btn btn-sm btn-ghost" type="button" data-act="clear">Xóa hết</button>' +
              '<button class="btn btn-sm c-la-dua st-wide" type="button" data-act="keep">Lưu vào bộ sưu tập</button>' +
              '<button class="btn btn-sm" type="button" data-act="download">Tải ảnh</button>' +
              '<button class="btn btn-sm c-nghe" type="button" data-act="print">In tranh trống</button></div></div>' +
            '<div class="st-box st-story"></div>') +
      '</div></div>';

    var svg = $('.st-svg', host), lines = $('.st-lines', host), ink = $('.st-ink', host), live = $('.st-live', host), stage = $('.st-stage', host);
    var ictx = ink.getContext('2d'), lctx = live.getContext('2d');
    var fillLayer = document.createElement('canvas'); fillLayer.width = W; fillLayer.height = H;
    var fillCtx = fillLayer.getContext('2d');
    var lineLayer = document.createElement('canvas'); lineLayer.width = W; lineLayer.height = H;
    var lineCtx = lineLayer.getContext('2d');
    var wallLayer = document.createElement('canvas'); wallLayer.width = FW; wallLayer.height = FH;
    var wallCtx = wallLayer.getContext('2d', { willReadFrequently: true });
    var tmpFill = document.createElement('canvas'); tmpFill.width = FW; tmpFill.height = FH;
    function compositeInk() {
      ictx.clearRect(0, 0, W, H);
      ictx.drawImage(fillLayer, 0, 0);
      ictx.drawImage(lineLayer, 0, 0);
    }
    function act(name) { return $('[data-act="' + name + '"]', host); }
    function curPage() { return EC.PAGES.filter(function (p) { return p.id === pageId; })[0]; }
    function key(id) { return pfx + id; }
    function load(id) {
      var s = EC.store.get(key(id), null);
      return { fills: (s && s.fills) || {}, strokes: (s && s.strokes) || [], trash: (s && s.trash) || [], paper: (s && s.paper) || '#FFFFFF' };
    }
    function persistNow() {
      if (finished || !state) return;
      var total = 0; state.strokes.forEach(function (s) { total += s.pts ? s.pts.length : 1; });
      if (total > 60000) return; /* tranh quá nhiều nét: không lưu tạm để tránh đầy bộ nhớ */
      EC.store.set(key(pageId), state);
    }
    function persist() { clearTimeout(saveTimer); saveTimer = setTimeout(persistNow, 500); }
    function patternId(h) { return 'p' + h.replace('#', ''); }
    function ensurePattern(h) {
      var id = patternId(h), defs = $('defs', svg);
      if (!defs.querySelector('#' + id)) {
        var p = document.createElementNS(NS, 'pattern');
        p.setAttribute('id', id); p.setAttribute('patternUnits', 'userSpaceOnUse'); p.setAttribute('width', '96'); p.setAttribute('height', '96');
        p.innerHTML = '<rect width="96" height="96" fill="' + h + '"/><image href="' + grain() + '" width="96" height="96"/>';
        defs.appendChild(p);
      }
      return 'url(#' + id + ')';
    }
    function paintRegion(el, h) { if (h) el.setAttribute('fill', ensurePattern(h)); else el.removeAttribute('fill'); }
    /* Màu giấy: tô nền các vùng chưa tô và đổi màu nét viền cho dễ nhìn */
    function applyPaper() {
      var p = paperOf(state.paper), g = svg.querySelector('g');
      stage.style.background = p.hex;
      if (g) { g.setAttribute('fill', p.hex); g.setAttribute('stroke', p.line); }
      $$('.e', svg).forEach(function (e) { e.setAttribute('fill', p.line); });
      $$('.paper', host).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-paper') === p.hex)); });
      /* lớp nét viền nằm trên nét sáp để sáp không che mất đường viền */
      lines.innerHTML = A.pageInner(pageId);
      var lg = lines.querySelector('g'); if (!lg) return;
      /* tô nền đặc rồi hoà lớp: hình phía trước che được nét khuất phía sau mà không che màu sáp */
      var dark = p.hex.toUpperCase() === '#2B2722';
      lg.setAttribute('fill', dark ? '#000000' : '#FFFFFF'); lg.setAttribute('stroke', p.line);
      lines.style.mixBlendMode = dark ? 'screen' : 'multiply';
      $$('.trash, .e', lines).forEach(function (n) { n.parentNode.removeChild(n); });
    }
    function regions() { return $$('.f', svg); }

    /* Điểm của trò Họa sĩ nhí: tô khoảng 1/3 số vùng (tối đa 15 vùng) là đạt điểm tối đa */
    function scoreNow() {
      var filled = Object.keys(state.fills).length, total = regions().length || 1, needN = Math.min(15, Math.max(4, Math.round(total * 0.3)));
      var crayonN = state.strokes.filter(function (k) { return !k.erase && k.tool !== 'pencil'; }).length;
      var eff = filled + Math.min(crayonN, Math.round(needN * 0.3));
      var used = {}; Object.keys(state.fills).forEach(function (k) { used[state.fills[k]] = 1; }); state.strokes.forEach(function (k) { if (!k.erase && k.tool !== 'pencil') used[k.hex] = 1; });
      var colors = Object.keys(used).length;
      return { filled: filled, need: needN, eff: eff, colors: colors, score: Math.round(Math.min(1, eff / needN) * 70 + Math.min(1, colors / 5) * 30) };
    }
    function changed() {
      if (!game) { maybeStory(); return; }
      var sc = scoreNow();
      $('.st-progress', host).innerHTML = '<b>Đã tô ' + sc.filled + ' vùng</b><div class="meter"><span style="width:' + Math.min(100, sc.score) + '%"></span></div><p class="small muted">Để đạt điểm tối đa: tô khoảng ' + sc.need + ' vùng với ít nhất 5 màu (đang dùng ' + sc.colors + ').</p>';
      if (opts.onChange) opts.onChange(Math.min(sc.eff, sc.need), sc.need);
    }

    function buildPage() {
      svg.innerHTML = '<defs></defs>' + A.pageInner(pageId);
      regions().forEach(function (el, i) { el.setAttribute('data-i', i); });
      if (pageId === 'trang') state.fills = {};
      Object.keys(state.fills).forEach(function (i) { var el = svg.querySelector('[data-i="' + i + '"]'); if (el) paintRegion(el, state.fills[i]); });
      state.trash.forEach(function (t) { var g = svg.querySelector('[data-trash="' + t + '"]'); if (g) g.style.display = 'none'; });
      applyPaper(); redraw(); if (!game) story(); changed();
    }
    function redraw() {
      fillCtx.clearRect(0, 0, W, H);
      lineCtx.clearRect(0, 0, W, H);
      wallCtx.clearRect(0, 0, FW, FH);
      state.strokes.forEach(function (s) {
        if (s.tool === 'bucket') {
          applyBucketFill(fillCtx, wallCtx, tmpFill, s);
        } else if (s.erase) {
          drawStroke(fillCtx, s);
          drawStroke(lineCtx, s);
          drawWallStroke(wallCtx, s);
        } else {
          drawStroke(lineCtx, s);
          drawWallStroke(wallCtx, s);
        }
      });
      compositeInk();
    }

    function setMode(m) {
      mode = m;
      $$('.tool', host).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)); });
      /* Trên Giấy trắng, luôn nhận chạm trên canvas vẽ để Tô vùng tô đúng từng khu vực đã vẽ */
      ink.style.pointerEvents = (m === 'fill' && pageId !== 'trang') ? 'none' : 'auto';
      stage.classList.toggle('mode-pencil', m === 'pencil');
      stage.classList.toggle('mode-draw', m !== 'fill');
      stage.style.touchAction = m === 'fill' ? 'manipulation' : 'none';
    }
    function setColor(i) {
      hex = PALETTE[i].hex;
      var cn = $('.st-cname', host); if (cn) cn.textContent = 'Đang dùng: ' + PALETTE[i].name;
      $$('.swatch', host).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-i') === i)); });
      if (mode === 'erase') setMode('fill'); else if (mode === 'pencil') setMode('draw');
    }
    function setSize(s) { size = s; $$('.sizes button', host).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-size') === s)); }); }

    function pickTrash(g) {
      var id = g.getAttribute('data-trash');
      if (state.trash.indexOf(id) >= 0) return;
      g.classList.add('picked'); state.trash.push(id); undo.push({ t: 'trash', id: id }); S.play('good');
      setTimeout(function () { g.style.display = 'none'; g.classList.remove('picked'); }, 600);
      var total = $$('.trash', svg).length;
      if (state.trash.length >= total) {
        EC.toast('Cảm ơn bé đã nhặt rác giúp biển!');
        EC.reward({ once: 'trash-bien', leaves: 2, why: 'Nhặt rác giúp biển', sticker: 'giu-bien' });
      } else EC.toast('Nhặt được ' + state.trash.length + ' / ' + total + '. Còn nữa đấy!');
      persist();
    }
    function fillAt(target, h) {
      var i = target.getAttribute('data-i'), prev = state.fills[i] || null;
      if (prev === h) return;
      undo.push({ t: 'fill', i: i, prev: prev });
      if (h) state.fills[i] = h; else delete state.fills[i];
      paintRegion(target, h); S.play('pop'); persist(); changed();
    }
    svg.addEventListener('click', function (e) {
      if (mode !== 'fill') return;
      var tr = e.target.closest('.trash'); if (tr) { pickTrash(tr); return; }
      if (e.target.classList && e.target.classList.contains('f')) fillAt(e.target, hex);
    });

    /* Vẽ tay, tô vùng trên Giấy trắng và tẩy */
    var cur = null;
    function pt(e) { var r = ink.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * W), Math.round((e.clientY - r.top) / r.height * H)]; }
    ink.addEventListener('pointerdown', function (e) {
      if (e.button && e.button > 0) return;
      if (mode === 'fill') {
        if (pageId !== 'trang') return;
        e.preventDefault();
        var p = pt(e);
        var b = { tool: 'bucket', x: p[0], y: p[1], hex: hex };
        if (applyBucketFill(fillCtx, wallCtx, tmpFill, b) > 0) {
          state.strokes.push(b); undo.push({ t: 'stroke' });
          compositeInk(); S.play('pop'); persist(); changed();
        }
        return;
      }
      e.preventDefault(); try { ink.setPointerCapture(e.pointerId); } catch (er) { /* bỏ qua */ }
      cur = { hex: hex, light: paperOf(state.paper).hex === '#2B2722', tool: mode === 'pencil' ? 'pencil' : 'crayon', size: mode === 'erase' ? size * 1.6 : size, erase: mode === 'erase', pts: [pt(e)], sx: e.clientX, sy: e.clientY, moved: false };
      if (!cur.erase) drawStroke(lctx, cur);
    });
    ink.addEventListener('pointermove', function (e) {
      if (!cur) return;
      var p = pt(e), last = cur.pts[cur.pts.length - 1];
      if (Math.abs(p[0] - last[0]) + Math.abs(p[1] - last[1]) < 3) return;
      if (Math.hypot(e.clientX - cur.sx, e.clientY - cur.sy) > 4) cur.moved = true;
      cur.pts.push(p);
      if (cur.erase) drawStroke(ictx, { erase: true, size: cur.size, pts: [last, p] });
      else { lctx.clearRect(0, 0, W, H); drawStroke(lctx, cur); }
    });
    function endStroke(e) {
      if (!cur) return;
      var s = cur; cur = null; lctx.clearRect(0, 0, W, H);
      if (s.erase && !s.moved && pageId !== 'trang') {
        /* chạm một cái bằng tẩy: xóa màu của vùng bên dưới */
        ink.style.pointerEvents = 'none';
        var el = document.elementFromPoint(e.clientX, e.clientY);
        ink.style.pointerEvents = 'auto';
        if (el && el.classList && el.classList.contains('f') && state.fills[el.getAttribute('data-i')]) fillAt(el, null);
        return;
      }
      var stroke = { hex: s.hex, light: s.light, tool: s.tool, size: s.size, erase: s.erase, pts: s.pts };
      state.strokes.push(stroke); undo.push({ t: 'stroke' });
      if (s.erase) {
        drawStroke(fillCtx, stroke);
        drawStroke(lineCtx, stroke);
        drawWallStroke(wallCtx, stroke);
        compositeInk();
      } else {
        drawStroke(lineCtx, stroke);
        drawWallStroke(wallCtx, stroke);
        drawStroke(ictx, stroke);
      }
      persist(); changed();
    }
    ink.addEventListener('pointerup', endStroke);
    ink.addEventListener('pointercancel', endStroke);

    /* Hoàn tác, xóa */
    act('undo').addEventListener('click', function () {
      var u = undo.pop(); if (!u) { EC.toast('Không còn gì để hoàn tác'); return; }
      if (u.t === 'fill') { if (u.prev) state.fills[u.i] = u.prev; else delete state.fills[u.i]; paintRegion(svg.querySelector('[data-i="' + u.i + '"]'), u.prev); }
      else if (u.t === 'stroke') { state.strokes.pop(); redraw(); }
      else if (u.t === 'trash') { state.trash.splice(state.trash.indexOf(u.id), 1); var g = svg.querySelector('[data-trash="' + u.id + '"]'); if (g) g.style.display = ''; }
      else if (u.t === 'clear') { state = u.prev; buildPage(); }
      persist(); changed();
    });
    var clearArm = null;
    act('clear').addEventListener('click', function () {
      var b = act('clear'), label = game ? 'Làm lại' : 'Xóa hết';
      if (!clearArm) { b.textContent = 'Bấm lần nữa để xóa'; clearArm = setTimeout(function () { clearArm = null; b.textContent = label; }, 3000); return; }
      clearTimeout(clearArm); clearArm = null; b.textContent = label;
      undo.push({ t: 'clear', prev: JSON.parse(JSON.stringify(state)) });
      state = { fills: {}, strokes: [], trash: [], paper: state.paper }; buildPage(); persist(); EC.toast('Đã xóa. Bấm Hoàn tác để lấy lại.');
    });

    /* Ghép tranh (giấy + vùng tô + nét chì/sáp + nét viền) thành ảnh */
    function svgImage(node) {
      return new Promise(function (resolve, reject) {
        var src = new XMLSerializer().serializeToString(node);
        if (src.indexOf('xmlns=') < 0) src = src.replace('<svg', '<svg xmlns="' + NS + '"');
        var img = new Image(); img.onload = function () { resolve(img); }; img.onerror = function () { reject(new Error('svg')); };
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
      });
    }
    function renderCanvas() {
      var page = curPage(), p = paperOf(state.paper), c = document.createElement('canvas'); c.width = W; c.height = H;
      var x = c.getContext('2d'); x.fillStyle = p.hex; x.fillRect(0, 0, W, H);
      return svgImage(svg).then(function (img) {
        x.drawImage(img, 0, 0, W, H); x.drawImage(ink, 0, 0);
        return svgImage(lines);
      }).then(function (img2) {
        x.globalCompositeOperation = lines.style.mixBlendMode || 'source-over';
        x.drawImage(img2, 0, 0, W, H);
        x.globalCompositeOperation = 'source-over';
        x.font = '600 24px Mali, "Comic Sans MS", sans-serif'; x.fillStyle = p.line;
        var who = EC.auth.profile().displayName;
        x.fillText('ECOCRAYON · ' + page.name + (who && !EC.auth.isGuest() ? ' · ' + who : ''), 22, H - 22);
        return c;
      });
    }
    function saveToCollection() {
      var page = curPage();
      return renderCanvas().then(function (c) {
        var t = document.createElement('canvas'); t.width = 320; t.height = 240; t.getContext('2d').drawImage(c, 0, 0, 320, 240);
        var rec = { id: EC.db.uid('art'), owner: EC.auth.pid(), title: page.name, pageId: page.id, createdAt: Date.now(),
          img: c.toDataURL('image/jpeg', 0.86), thumb: t.toDataURL('image/jpeg', 0.8), from: game ? 'hoa-si-nhi' : 'to-mau' };
        return EC.gallery.add(rec).then(function () { return rec; });
      });
    }

    if (game) {
      act('finish').addEventListener('click', function () {
        var sc = scoreNow(), b = act('finish');
        if (!sc.filled && !state.strokes.length) { EC.toast('Bé tô vài vùng trước đã nhé!'); return; }
        b.disabled = true; b.textContent = 'Đang lưu…';
        var done = function (rec) {
          finished = true; clearTimeout(saveTimer); EC.store.set(key(pageId), null);
          if (rec) EC.progress.award('hoa-si');
          if (opts.onFinish) opts.onFinish({ score: sc.score, saved: !!rec, title: rec ? rec.title : curPage().name });
        };
        saveToCollection().then(done, function () { done(null); });
      });
    } else {
      act('keep').addEventListener('click', function () {
        var b = act('keep'); b.disabled = true;
        saveToCollection().then(function () {
          EC.toast('Đã lưu vào Bộ sưu tập!');
          EC.reward({ once: 'save-' + pageId, leaves: 2, why: 'Lưu tranh ' + curPage().name, sticker: 'hoa-si' });
        }, function () { EC.toast('Không lưu được tranh trên trình duyệt này. Thử nút Tải ảnh nhé.'); }).then(function () { b.disabled = false; });
      });
      act('download').addEventListener('click', function () {
        renderCanvas().then(function (c) {
          try {
            c.toBlob(function (blob) {
              if (!blob) { EC.toast('Không tạo được ảnh. Thử lại nhé.'); return; }
              EC.download('ecocrayon-' + pageId + '.png', blob);
              EC.toast('Đã tải tranh vào thư mục Tải về');
            }, 'image/png');
          } catch (er) { EC.toast('Trình duyệt chặn lưu ảnh. Hãy mở trang qua máy chủ web (xem README).'); }
        }, function () { EC.toast('Không tạo được ảnh. Thử lại nhé.'); });
      });
      act('print').addEventListener('click', function () {
        var page = curPage();
        EC.printHTML('<div class="pr-page"><p class="pr-title">' + esc(page.name) + ' · ECOCRAYON</p><svg xmlns="' + NS + '" viewBox="0 0 800 600">' + A.pageInner(pageId) + '</svg>' +
          '<p style="font-size:10pt;color:#5F574A;margin-top:4mm">Tô bằng bút sáp ECOCRAYON. Gợi ý: ' + esc(page.story[0]) + '</p></div>');
      });
    }

    /* Kể chuyện từ bức tranh (trang Tô màu tự do) */
    var storyShown = false, tellKey = function () { return 'tell-' + (pid === 'guest' ? '' : pid + '-') + pageId; };
    function story() {
      var page = curPage(), done = EC.progress.isDone('story-' + pageId), box = $('.st-story', host);
      box.innerHTML = '<h3>Kể chuyện</h3><ol class="story-list">' + page.story.map(function (q) { return '<li>' + esc(q) + ' ' + EC.sayBtn(q) + '</li>'; }).join('') + '</ol>' +
        '<label class="sr" for="st-tell">Lời bé kể</label><textarea id="st-tell" placeholder="Ba mẹ ghi lại lời bé kể..."></textarea>' +
        '<button class="btn btn-sm c-den" type="button" id="st-told" style="margin-top:8px"' + (done ? ' disabled' : '') + '>' + (done ? 'Đã kể ✓' : 'Kể xong rồi!') + '</button>';
      $('#st-tell', box).value = EC.store.get(tellKey(), '');
      $('#st-tell', box).addEventListener('input', function (e) { EC.store.set(tellKey(), e.target.value.slice(0, 2000)); });
      $('#st-told', box).addEventListener('click', function () {
        EC.reward({ once: 'story-' + pageId, leaves: 1, why: 'Kể chuyện từ bức tranh', sticker: 'ke-chuyen' });
        story();
      });
    }
    function maybeStory() {
      if (storyShown) return;
      var n = Object.keys(state.fills).length, all = regions().length;
      if (n >= Math.min(12, all) || state.strokes.length >= 6) { storyShown = true; EC.toast('Tranh đẹp quá! Kể chuyện về tranh nhé.'); }
    }

    /* Đổi tranh */
    function openPage(id) {
      if (state) persistNow();
      pageId = id; EC.store.set(pfx + 'page', id); state = load(id); undo = []; storyShown = false;
      $$('.st-thumb', host).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-p') === id)); });
      buildPage();
      setMode(id === 'trang' ? 'pencil' : 'fill');
    }
    $$('.st-thumb', host).forEach(function (b) { b.addEventListener('click', function () { openPage(b.getAttribute('data-p')); }); });
    $$('.tool', host).forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); }); });
    $$('.swatch', host).forEach(function (b) { b.addEventListener('click', function () { setColor(+b.getAttribute('data-i')); S.play('pop'); }); });
    /* pha 2 màu: chạm ô 1 rồi ô 2 để lấy màu đang chọn; ô "=" dùng màu pha được */
    var mx = [null, null];
    $$('[data-mx]', host).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-mx'), res = $('[data-mx="r"]', host);
        if (k === 'r') { if (b.dataset.hex) { var c = $('.st-custom input', host); c.value = b.dataset.hex; c.dispatchEvent(new Event('input')); } return; }
        mx[+k] = hex; b.style.setProperty('--hex', hex); b.textContent = ''; S.play('pop');
        if (mx[0] && mx[1]) {
          var m = EC.mixHex(mx[0], mx[1]); res.dataset.hex = m; res.style.setProperty('--hex', m); res.textContent = ''; res.classList.add('hint'); S.play('sparkle'); EC.toast('Chạm ô màu mới để tô');
        } else EC.toast('Chọn màu khác, rồi chạm ô còn lại');
      });
    });
    $('.st-custom input', host).addEventListener('input', function (e) { var k = PALETTE.length; for (var j = 0; j < PALETTE.length; j++) if (PALETTE[j].own) k = j; PALETTE[k] = { hex: e.target.value.toUpperCase(), name: 'Màu bé tự chọn', own: true }; setColor(k); });
    $$('.sizes button', host).forEach(function (b) { b.addEventListener('click', function () { setSize(+b.getAttribute('data-size')); }); });
    $$('.paper', host).forEach(function (b) { b.addEventListener('click', function () { state.paper = b.getAttribute('data-paper'); applyPaper(); S.play('pop'); persist(); }); });
    EC.onLeave(function () { clearTimeout(saveTimer); persistNow(); });

    setColor(1); setSize(20); openPage(pageId);
  };

  EC.route('to-mau', function (view) {
    view.innerHTML = '<section class="section"><div class="wrap stack" style="gap:14px">' +
      '<div class="row" style="justify-content:space-between;align-items:center"><a class="back" href="#vung/sac-mau">‹ Vương quốc sắc màu</a><div class="row"><a class="btn btn-sm" href="#trien-lam">🖼️ Triển lãm của bé</a><a class="btn btn-sm btn-ghost" href="#ghep-cap">🃏 Ghép cặp màu</a></div></div>' +
      EC.head({ title: '🎨 Xưởng Tô Màu', sc: '--c-nghe' }) +
      '<div id="studio-host"></div></div></section>';
    EC.mountStudio($('#studio-host', view), {});
  }, 'Xưởng tô màu');
})();
