/* ECOCRAYON – giấy chứng nhận (vẽ một ảnh A4 ngang, dùng cho cả Tải và In). */
(function () {
  'use strict';
  var A = EC.art, P = EC.progress;
  var W = 1754, H = 1240, C = ['#E8457C', '#FF8A2A', '#FFC928', '#35B34A', '#2F7DE1', '#8A4FC4'];
  var HF = '"Baloo 2", "Nunito", sans-serif', TF = 'Nunito, sans-serif';
  function img(svg, w, h) {
    return new Promise(function (res) {
      var s = svg.replace('<svg ', '<svg ' + (svg.indexOf('xmlns=') < 0 ? 'xmlns="http://www.w3.org/2000/svg" ' : '') + 'width="' + w + '" height="' + h + '" ');
      /* biến CSS không dùng được trong ảnh rời */
      s = s.replace(/var\(--[a-z0-9-]+\)/g, '#FFFDF7').replace(/currentColor/g, '#2B2352');
      var i = new Image(); i.onload = function () { res(i); }; i.onerror = function () { res(null); }; i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    });
  }
  function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
  function star(x, cx, cy, r, c) { x.beginPath(); for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * 0.46 : r; x[i ? 'lineTo' : 'moveTo'](cx + q * Math.cos(a), cy + q * Math.sin(a)); } x.closePath(); x.fillStyle = c; x.fill(); }
  EC.certificate = function (name) {
    var prog = P.data, zs = EC.zones(), T = EC.totals();
    var fonts = document.fonts && document.fonts.load ? Promise.all([document.fonts.load('800 80px "Baloo 2"', 'Ấ'), document.fonts.load('700 30px Nunito', 'Ấ')]).catch(function () {}) : Promise.resolve();
    return fonts.then(function () {
      return Promise.all(EC.COLORS.map(function (c) { return img(A.crayonChar(c, 'wow'), 240, 340); }).concat(zs.map(function (z) { return img(A.medal(z.badge.icon, '#FFFDF7', true), 240, 280); })));
    }).then(function (im) {
      var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'), i;
      var bg = x.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#E3F4FF'); bg.addColorStop(0.45, '#FFFDF4'); bg.addColorStop(1, '#EEF9E4'); x.fillStyle = bg; x.fillRect(0, 0, W, H);
      /* khung cầu vồng */
      C.forEach(function (col, k) { x.strokeStyle = col; x.lineWidth = 9; rr(x, 18 + k * 9, 18 + k * 9, W - 36 - k * 18, H - 36 - k * 18, 46 - k * 4); x.stroke(); });
      x.fillStyle = '#FFFEF9'; rr(x, 92, 92, W - 184, H - 184, 28); x.fill(); x.strokeStyle = '#D9A520'; x.lineWidth = 5; x.stroke(); x.lineWidth = 2; rr(x, 106, 106, W - 212, H - 212, 20); x.stroke();
      /* lá ở bốn góc, hoa giấy */
      [[150, 150, 0], [W - 150, 150, 1.57], [W - 150, H - 150, 3.14], [150, H - 150, 4.71]].forEach(function (q) {
        x.save(); x.translate(q[0], q[1]); x.rotate(q[2]);
        [[0, 62, '#35B34A'], [62, 0, '#7CCB4E'], [38, 38, '#2E9440']].forEach(function (l, k) { x.save(); x.translate(l[0] * 0.7, l[1] * 0.7); x.rotate([1.2, 0.35, 0.78][k]); x.fillStyle = l[2]; x.beginPath(); x.ellipse(0, 0, 40, 16, 0, 0, 7); x.fill(); x.restore(); });
        x.restore();
      });
      for (i = 0; i < 40; i++) { var px = i % 2 ? 130 + (i * 37) % 250 : W - 130 - (i * 41) % 250, py = 190 + (i * 97) % 380; star(x, px, py, 6 + (i % 3) * 3, C[i % 6]); }
      x.textAlign = 'center';
      x.fillStyle = '#2E8B45'; x.font = '800 34px ' + HF; x.fillText('E C O C R A Y O N', W / 2, 180);
      x.fillStyle = '#6B6488'; x.font = '700 24px ' + TF; x.fillText('Tô màu thiên nhiên – Khơi nguồn tri thức xanh', W / 2, 218);
      var title = 'GIẤY CHỨNG NHẬN'; x.font = '800 100px ' + HF; var tw = x.measureText(title).width, tx = W / 2 - tw / 2; x.textAlign = 'left';
      title.split(' ').join(' ').split('').forEach(function (ch, k) { x.fillStyle = C[[0, 1, 3, 4, 5][k % 5]]; x.fillText(ch, tx, 340); tx += x.measureText(ch).width; });
      x.textAlign = 'center'; x.fillStyle = '#2B2352'; x.font = '700 32px ' + TF; x.fillText('Trân trọng trao tặng bạn nhỏ', W / 2, 405);
      x.fillStyle = '#2457B8'; var fs = 96; do { x.font = '800 ' + fs + 'px ' + HF; fs -= 4; } while (x.measureText(name || '').width > 900 && fs > 40); x.fillText(name || '', W / 2, 515);
      x.strokeStyle = '#D9A520'; x.lineWidth = 4; x.setLineDash([4, 12]); x.lineCap = 'round'; x.beginPath(); x.moveTo(W / 2 - 480, 545); x.lineTo(W / 2 + 480, 545); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#2B2352'; x.font = '700 32px ' + TF; x.fillText('đã khôi phục sắc màu cho ' + zs.length + ' vùng đất và trở thành', W / 2, 600);
      /* dải ruy băng */
      x.fillStyle = '#1F7A38'; [[-1], [1]].forEach(function (s) { var d = s[0], e = W / 2 + d * 520; x.beginPath(); x.moveTo(e - d * 40, 655); x.lineTo(e + d * 70, 655); x.lineTo(e + d * 35, 695); x.lineTo(e + d * 70, 735); x.lineTo(e - d * 40, 735); x.fill(); });
      x.fillStyle = '#2E9E48'; rr(x, W / 2 - 500, 630, 1000, 90, 14); x.fill(); x.fillStyle = '#FFFFFF'; x.font = '800 54px ' + HF; x.fillText('NHÀ KHÁM PHÁ ECOCRAYON', W / 2, 695);
      var gap = 270, x0 = W / 2 - gap * (zs.length - 1) / 2;
      zs.forEach(function (z, k) { var cx = x0 + gap * k, m = im[7 + k]; if (m) x.drawImage(m, cx - 66, 750, 132, 154); x.fillStyle = '#2B2352'; x.font = '800 21px ' + TF; x.fillText(z.badge.name, cx, 934); });
      /* đội bút sáp */
      for (i = 0; i < 7; i++) { var side = i < 4 ? 0 : 1, n = side ? i - 4 : i, cx2 = side ? W - 430 + n * 100 : 120 + n * 92; if (im[i]) x.drawImage(im[i], cx2, 960, 108, 153); }
      x.fillStyle = '#6B6488'; x.font = '700 24px ' + TF; x.fillText('Ngày ' + EC.fmtDate(prog.title || Date.now()) + '  ·  ' + T.stars + ' sao  ·  ' + prog.xp + ' XP', W / 2, 990);
      x.strokeStyle = '#2B2352'; x.lineWidth = 2; x.setLineDash([3, 8]); [-190, 190].forEach(function (d) { x.beginPath(); x.moveTo(W / 2 + d - 130, 1080); x.lineTo(W / 2 + d + 130, 1080); x.stroke(); }); x.setLineDash([]);
      x.fillStyle = '#2B2352'; x.font = '700 22px ' + TF; x.fillText('Phụ huynh / Giáo viên', W / 2 - 190, 1112); x.fillText('Bé Sáp (ký bằng bút sáp)', W / 2 + 190, 1112);
      /* con dấu */
      x.save(); x.translate(W - 290, 440); for (i = 0; i < 28; i++) { x.rotate(Math.PI / 14); x.fillStyle = '#E9B52C'; x.beginPath(); x.arc(0, 92, 13, 0, 7); x.fill(); }
      x.fillStyle = '#FFD45A'; x.beginPath(); x.arc(0, 0, 94, 0, 7); x.fill(); x.strokeStyle = '#A9780C'; x.lineWidth = 4; x.beginPath(); x.arc(0, 0, 76, 0, 7); x.stroke(); star(x, 0, -22, 30, '#FFFFFF'); x.fillStyle = '#7A5400'; x.font = '800 24px ' + HF; x.fillText('SỨ GIẢ', 0, 32); x.fillText('XANH', 0, 58); x.restore();
      return c;
    });
  };
})();
