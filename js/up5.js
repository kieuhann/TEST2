/* ECOCRAYON – bản cập nhật 5: giọng đọc tự nhiên hơn, phòng thu giọng, hiệu ứng chạm. Nạp sau up4.js. */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, V = EC.voice, M = EC.music, store = EC.store;

  /* ---------- Giọng đọc ---------- */
  function clean(t) {
    return String(t).replace(/(\d+)\s*\/\s*(\d+)/g, '$1 trên $2').replace(/\s\+\s/g, ' cộng ').replace(/\s=\s/g, ' bằng ').replace(/ECO(?=\s|CRAYON|$)/g, 'Ê cô ')
      .replace(/CRAYON/g, 'cray-on').replace(/[✓★☆›‹→↻▶❚👈👉🎉…]+/g, ' ').replace(/\s+/g, ' ').trim();
  }
  var clipOld = { has: V.hasClip, say: V.sayClip };
  V.hasClip = function (id) { return !!window.EC_VOICE[id] || clipOld.has.call(V, id); };
  V.sayClip = function (id, btn, tok) {
    var data = window.EC_VOICE[id];
    if (!data) return clipOld.say.call(V, id, btn, tok);
    if (V.audio) V.audio.pause();
    var a = new Audio(data); V.audio = a;
    var done = function () { if (btn) btn.classList.remove('speaking'); if (tok === V.tok) M.duck(false); };
    a.onended = done; a.onerror = done; if (btn) btn.classList.add('speaking'); M.duck(true);
    var pr = a.play(); if (pr && pr.catch) pr.catch(done);
  };
  function voices() { try { return window.speechSynthesis.getVoices().filter(function (x) { return /^vi([-_]|$)/i.test(x.lang); }); } catch (e) { return []; } }
  var oldSay = V.say;
  V.say = function (text, btn) {
    if (!text) return;
    var want = store.get('voice-name', ''), v = want && voices().filter(function (x) { return x.name === want; })[0];
    if (v) { V.v = v; V.ok = true; }
    /* câu đã thu âm tra theo câu gốc; giọng máy thì đọc câu đã làm sạch */
    return oldSay.call(V, V.hasClip(EC.audioId(text)) ? text : clean(text), btn);
  };

  /* chọn giọng ngay trong bảng Âm thanh */
  document.addEventListener('click', function (e) {
    if (!e.target.closest('[data-sound]')) return;
    setTimeout(function () {
      var box = $('.optbtn'); if (!box) return;
      box = box.parentNode; if ($('.voicepick', box)) return;
      var vs = voices(), cur = store.get('voice-name', '') || (V.v && V.v.name);
      box.insertAdjacentHTML('beforeend', '<div class="voicepick">' + (vs.length ?
        '<label>Giọng máy <select id="vp">' + vs.map(function (x) { return '<option' + (x.name === cur ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select></label><button type="button" class="btn btn-sm" id="vp-try">Nghe thử</button>' :
        '<p class="small">Máy này chưa có giọng tiếng Việt.</p>') + '<a class="btn btn-sm btn-ghost" href="#thu-am">Người lớn thu giọng</a></div>');
      var sel = $('#vp', box);
      if (sel) {
        sel.addEventListener('change', function () { store.set('voice-name', sel.value); });
        $('#vp-try', box).addEventListener('click', function () { store.set('voice-name', sel.value); V.say('Chào bé! Mình cùng khám phá sắc màu nhé!'); });
      }
    }, 0);
  });

  /* ---------- Phòng thu giọng (cho người lớn) ---------- */
  var takes = {};
  function db(mode, fn) {
    return new Promise(function (ok, no) {
      var r = indexedDB.open('ec_voice', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('t'); };
      r.onerror = function () { no(r.error); };
      r.onsuccess = function () { var tx = r.result.transaction('t', mode), req = fn(tx.objectStore('t')); tx.oncomplete = function () { ok(req && req.result); r.result.close(); }; tx.onerror = function () { no(tx.error); }; };
    });
  }
  EC.route('thu-am', function (view) {
    var lines = EC.filmLines(), rec = null, stream = null;
    view.innerHTML = '<section class="section-tight"><div class="wrap-s stack" style="gap:14px"><h1 class="h2">Phòng thu giọng</h1>' +
      '<p class="note">Dành cho người lớn. 1) Bấm <b>Thu</b>, đọc câu, bấm <b>Xong</b>. 2) Bấm <b>Tải file giọng đọc</b>. 3) Chép file <b>giong-doc.js</b> đè vào thư mục <b>js</b> trên GitHub. Khi đó mọi bé đều nghe giọng này.</p>' +
      '<ol class="reclist">' + lines.map(function (t, i) { return '<li data-i="' + i + '"><p>' + esc(t) + '</p><button type="button" class="btn btn-sm r-rec">● Thu</button><button type="button" class="btn btn-sm btn-ghost r-play" disabled>▶ Nghe</button></li>'; }).join('') + '</ol>' +
      '<p id="r-count" class="h3" aria-live="polite"></p><button type="button" class="btn btn-big" id="r-down">Tải file giọng đọc</button></div></section>';
    function mark() {
      var n = 0;
      $$('.reclist li', view).forEach(function (li) { var has = !!takes[EC.audioId(lines[+li.getAttribute('data-i')])]; if (has) n++; li.classList.toggle('has', has); $('.r-play', li).disabled = !has; });
      $('#r-count', view).textContent = 'Đã thu ' + n + '/' + lines.length + ' câu';
    }
    lines.forEach(function (t) { var id = EC.audioId(t); if (window.EC_VOICE[id]) takes[id] = window.EC_VOICE[id]; });
    db('readonly', function (s) { return s.get('all'); }).then(function (saved) { for (var k in saved || {}) takes[k] = saved[k]; if (view.isConnected) mark(); }).catch(function () {});
    mark();
    function stopStream() { if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
    $$('.reclist li', view).forEach(function (li) {
      var id = EC.audioId(lines[+li.getAttribute('data-i')]), b = $('.r-rec', li);
      b.addEventListener('click', function () {
        if (rec && rec.state === 'recording') { if (rec.btn === b) rec.stop(); return; }
        if (!navigator.mediaDevices || !window.MediaRecorder) { EC.toast('Trình duyệt này không thu âm được'); return; }
        M.stop(); M.playing = false;
        navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
          stream = st; var parts = [];
          var type = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm'].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0];
          rec = new MediaRecorder(st, type ? { mimeType: type } : {}); rec.btn = b;
          rec.ondataavailable = function (e) { parts.push(e.data); };
          rec.onstop = function () {
            stopStream(); b.textContent = '● Thu';
            var fr = new FileReader();
            fr.onload = function () { takes[id] = window.EC_VOICE[id] = fr.result; db('readwrite', function (s) { return s.put(takes, 'all'); }).catch(function () {}); mark(); };
            fr.readAsDataURL(new Blob(parts, { type: rec.mimeType }));
          };
          rec.start(); b.textContent = '■ Xong';
        }).catch(function () { EC.toast('Chưa được phép dùng micro'); });
      });
      $('.r-play', li).addEventListener('click', function () { if (takes[id]) new Audio(takes[id]).play(); });
    });
    $('#r-down', view).addEventListener('click', function () {
      if (!Object.keys(takes).length) { EC.toast('Chưa thu câu nào'); return; }
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['window.EC_VOICE = ' + JSON.stringify(takes) + ';\n'], { type: 'text/javascript' }));
      a.download = 'giong-doc.js'; document.body.appendChild(a); a.click(); a.remove();
    });
    window.addEventListener('hashchange', function bye() { window.removeEventListener('hashchange', bye); if (rec && rec.state === 'recording') rec.stop(); stopStream(); });
  }, 'Phòng thu giọng');

  /* ---------- Chạm đâu cũng lấp lánh ---------- */
  var COLORS = ['#FF4F7B', '#FFB800', '#35B34A', '#2F9BFF', '#9C5CF0'], calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.addEventListener('pointerdown', function (e) {
    if (calm || !e.target.closest('a, button, .actor') || e.target.closest('.st-stage, input, select')) return;
    for (var i = 0; i < 7; i++) {
      var s = document.createElement('i'), ang = i / 7 * 6.283;
      s.className = 'spark'; s.style.cssText = 'left:' + e.clientX + 'px;top:' + e.clientY + 'px;background:' + COLORS[i % 5] + ';--dx:' + Math.cos(ang) * 46 + 'px;--dy:' + Math.sin(ang) * 46 + 'px';
      document.body.appendChild(s); setTimeout(function (n) { n.remove(); }, 600, s);
    }
  }, { passive: true });

  /* bầu trời có mây trôi và bóng bay phía sau mọi trang */
  var sky = document.createElement('div'); sky.className = 'sky'; sky.setAttribute('aria-hidden', 'true');
  sky.innerHTML = '<i class="cloud k1"></i><i class="cloud k2"></i><i class="cloud k3"></i><i class="balloon b1"></i><i class="balloon b2"></i><i class="balloon b3"></i>';
  document.body.insertBefore(sky, document.body.firstChild);
})();
