/* ECOCRAYON – TRƯỜNG HỌC ECOCRAYON 3D (Trung tâm học tập tương tác)
   Luồng trải nghiệm:
   1. #truong-hoc (Sân trường 3D): ngắm trường, chạm học sinh/biển chỉ dẫn, nhấn cổng hoặc cửa chính để vào trường.
   2. #truong-hoc/hanh-lang (Hành lang chính): 4 cửa lớp học riêng biệt, mỗi lớp có màu nhận diện & dấu ✓.
   3. #truong-hoc/lop/<id> (4 Lớp học): không gian 3D riêng, giáo viên giới thiệu, vật dụng chạm được + 2 hoạt động tương tác thực tế + cầu nối sang 4 vùng khám phá nhận huy hiệu. */
(function () {
  'use strict';
  var $ = EC.$, $$ = EC.$$, esc = EC.esc, A = EC.art, S = EC.sfx, V = EC.voice, P = EC.progress;

  var CLASSES = {
    'nghe-thuat': {
      id: 'nghe-thuat', num: 1, name: 'Lớp học nghệ thuật', short: 'Nhận biết màu sắc, phối màu và tô màu', icon: '🎨', color: '#FF6B9D',
      img: 'images/class-art.jpg',
      teacher: 'Cô Họa Sĩ Mầm Xanh', teacherIco: '👩‍🎨',
      intro: 'Chào bé! Ở Lớp học nghệ thuật, mình cùng nhận biết màu sắc, pha màu và tô màu nhé!',
      zoneId: 'sac-mau', zoneName: 'Vương quốc sắc màu', badgeName: 'Nhà sáng tạo sắc màu',
      roomFn: 'roomArt',
      hotspots: [
        { key: 'board', ico: '🎨', label: '3 màu cơ bản' },
        { key: 'shelf', ico: '🖍️', label: 'Kệ màu sáp' },
        { key: 'easel', ico: '🖼️', label: 'Giá trưng bày' }
      ],
      objs: {
        board: 'Đỏ, Vàng và Xanh dương là 3 màu cơ bản tạo ra rất nhiều màu đẹp!',
        shelf: 'Trên kệ có 7 bạn bút sáp thiên nhiên và các hũ màu tươi sáng.',
        easel: 'Đây là giá trưng bày những bức tranh thiên nhiên rực rỡ của các bạn nhỏ!',
        teacher: 'Bé thử pha màu hoặc tô tranh bên dưới nhé!'
      },
      acts: [
        { id: 'mix', label: '🎨 Phối 3 màu cơ bản' },
        { id: 'paint', label: '🖌️ Tô nhanh bức tranh' }
      ]
    },
    'khoa-hoc': {
      id: 'khoa-hoc', num: 2, name: 'Lớp học khoa học', short: 'Tìm hiểu rau củ và sắc tố tự nhiên', icon: '🧪', color: '#8F5CF6',
      img: 'images/class-science.jpg',
      teacher: 'Giáo sư ECO', teacherIco: '👨‍🔬',
      intro: 'Xin chào nhà khoa học nhí! Cùng tìm hiểu rau củ và sắc tố tự nhiên nhé!',
      zoneId: 'phep-thuat', zoneName: 'Phòng thí nghiệm phép thuật', badgeName: 'Nhà khoa học nhí',
      roomFn: 'roomScience',
      hotspots: [
        { key: 'board', ico: '🥕', label: 'Rau củ tạo màu' },
        { key: 'jars', ico: '🧪', label: '6 lọ sắc tố' },
        { key: 'labtable', ico: '🔍', label: 'Bàn thí nghiệm' }
      ],
      objs: {
        board: 'Cà rốt cho màu cam, củ dền màu đỏ hồng, bắp cải tím và hoa đậu biếc cho màu tím xanh tự nhiên!',
        jars: '6 lọ sắc tố thiên nhiên được chiết xuất từ rau củ và hoa lá quanh ta.',
        labtable: 'Bàn thí nghiệm có ống nghiệm, kính lúp và mẫu rau củ thật để quan sát!',
        teacher: 'Chạm chọn hoạt động bên dưới để làm thí nghiệm cùng ta nhé!'
      },
      acts: [
        { id: 'match', label: '🥕 Ghép rau củ với màu' },
        { id: 'sim', label: '🧪 Mô phỏng tạo màu tự nhiên' }
      ]
    },
    'moi-truong': {
      id: 'moi-truong', num: 3, name: 'Lớp học môi trường', short: 'Phân loại rác và tái chế đồ cũ', icon: '♻️', color: '#FF8C2E',
      img: 'images/class-eco.jpg',
      teacher: 'Thầy Rô-bốt Tái Chế', teacherIco: '🤖',
      intro: 'Bíp bíp! Chào bé đến Lớp học môi trường! Cùng học phân loại rác và tái chế nhé!',
      zoneId: 'tai-che', zoneName: 'Thành phố tái chế', badgeName: 'Chiến binh tái chế',
      roomFn: 'roomEco',
      hotspots: [
        { key: 'bins', ico: '🗑️', label: '4 thùng phân loại' },
        { key: 'crafts', ico: '💡', label: 'Đồ tái chế xinh' },
        { key: 'board', ico: '♻️', label: 'Quy tắc 3 bước xanh' }
      ],
      objs: {
        board: 'Nhớ 3 bước xanh: Rửa sạch, để khô và bỏ rác vào đúng thùng phân loại!',
        crafts: 'Lõi giấy làm ống cắm bút, chai nhựa làm chậu cây, hộp carton làm ô tô đồ chơi!',
        bins: '4 thùng rác: Xanh dương (Giấy), Vàng (Nhựa), Xám (Kim loại), Xanh lá (Hữu cơ).',
        teacher: 'Bíp bíp! Bé thử phân loại rác ở hoạt động bên dưới nhé!'
      },
      acts: [
        { id: 'sort', label: '♻️ Phân loại rác vào thùng' },
        { id: 'reuse', label: '💡 Chọn đồ tái chế được' }
      ]
    },
    'thien-nhien': {
      id: 'thien-nhien', num: 4, name: 'Lớp học thiên nhiên', short: 'Tìm hiểu hạt giống, cây trồng và cách chăm sóc cây', icon: '🌱', color: '#36BD5B',
      img: 'images/class-nature.jpg',
      teacher: 'Cô Bạn Trái Đất', teacherIco: '👩‍🌾',
      intro: 'Chào bé yêu thiên nhiên! Cùng tìm hiểu hạt giống, cây trồng và cách chăm sóc cây nhé!',
      zoneId: 'hanh-tinh', zoneName: 'Hành tinh xanh', badgeName: 'Người bạn thiên nhiên',
      roomFn: 'roomNature',
      hotspots: [
        { key: 'lifecycle', ico: '🌻', label: 'Vòng đời của cây' },
        { key: 'pots', ico: '🪴', label: 'Chậu cây & Rau củ' },
        { key: 'window', ico: '☀️', label: 'Khu vườn nắng ấm' }
      ],
      objs: {
        window: 'Nhìn qua cửa sổ kìa! Khu vườn rau củ đang tắm nắng thật tươi tốt!',
        lifecycle: 'Cây lớn qua 4 bước: Hạt giống → Nảy mầm → Cây con → Ra hoa kết quả.',
        pots: 'Cà rốt mọc củ dưới đất, cà chua ra quả đỏ trên cành, hoa hướng dương hướng về mặt trời!',
        teacher: 'Cùng sắp xếp vòng đời cây và tự tay gieo một chậu cây nhỏ nhé!'
      },
      acts: [
        { id: 'life', label: '🌱 Xếp vòng đời của cây' },
        { id: 'grow', label: '🚿 Gieo hạt & chăm cây' }
      ]
    }
  };
  var CLASS_LIST = [CLASSES['nghe-thuat'], CLASSES['khoa-hoc'], CLASSES['moi-truong'], CLASSES['thien-nhien']];

  function doneMap() {
    var d = P.data.done || {}, out = {};
    Object.keys(CLASSES).forEach(function (k) { if (d['school-' + k]) out[k] = true; });
    return out;
  }
  function markClassDone(id) {
    if (!P.data.done['school-' + id]) {
      P.data.done['school-' + id] = Date.now();
      P.save();
    }
  }
  function bindSvgClicks(svg, map) {
    $$('.sc-hit', svg).forEach(function (el) {
      function fire() {
        var act = el.getAttribute('data-act') || el.getAttribute('data-class') || el.getAttribute('data-obj');
        if (map[act]) map[act](el);
        else if (map._any) map._any(act, el);
      }
      el.addEventListener('click', fire);
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fire(); } });
    });
  }

  /* =====================================================================
     1. BÊN NGOÀI TRƯỜNG HỌC (SÂN TRƯỜNG 3D — SẠCH, KHÔNG ĐÈ CHỮ/ẢNH)
     ===================================================================== */
  function renderExterior(view) {
    var dm = doneMap(), count = Object.keys(dm).length;
    view.innerHTML =
      '<section class="section-tight"><div class="wrap school-wrap">' +
        '<div class="sc-topbar">' +
          '<div class="sc-crumbs"><a class="btn btn-sm btn-ghost" href="#kham-pha">‹ Khám phá</a><span class="sc-title-pill">🏫 Trường Học ECOCRAYON</span></div>' +
          '<div class="row"><span class="chip">⭐ Đã học ' + count + '/4 lớp</span><a class="btn btn-sm c-la-dua" href="#kham-pha">🗺️ 4 Vùng khám phá</a></div>' +
        '</div>' +

        '<div class="sc-hero-stage sc-zoom">' +
          (EC.artScenes ? EC.artScenes.school() : '<img class="sc-photo" src="images/school-exterior.jpg" alt="Khuôn viên Trường Học ECOCRAYON">') +
        '</div>' +

        '<div class="sc-dock">' +
          '<div class="sc-dock-info"><b>Trung tâm học tập trước khi khám phá 4 vùng</b><span>Vào hành lang chọn 1 trong 4 lớp học ngắn gọn, dễ hiểu!</span></div>' +
          '<div class="row" style="gap:10px">' +
            '<button type="button" class="btn btn-big" id="sc-enter-btn">🚪 Vào hành lang 4 lớp</button>' +
          '</div>' +
        '</div>' +

        '<div class="sc-class-grid">' + CLASS_LIST.map(function (c) {
          var done = !!dm[c.id];
          return '<a class="sc-ccard c' + c.num + (done ? ' done' : '') + '" href="#truong-hoc/lop/' + c.id + '">' +
            '<div class="sc-ccard-pic">' + (EC.artScenes ? EC.artScenes.classroom(c.id) : '<img src="' + c.img + '" alt="' + esc(c.name) + '">') +
              '<span class="sc-ccard-num">Lớp ' + c.num + '</span>' +
              (done ? '<span class="sc-ccard-done">✓ Đã học</span>' : '') +
            '</div>' +
            '<div class="sc-ccard-body">' +
              '<h3>' + c.icon + ' ' + esc(c.name) + '</h3>' +
              '<p>' + esc(c.short) + '</p>' +
              '<span class="sc-ccard-go">Vào lớp học ➜</span>' +
            '</div>' +
          '</a>';
        }).join('') + '</div>' +
      '</div></section>';

    $('#sc-enter-btn', view).addEventListener('click', function () {
      S.play('door');
      EC.go('truong-hoc/hanh-lang');
    });
  }

  /* =====================================================================
     2. HÀNH LANG CHÍNH BÊN TRONG TRƯỜNG HỌC (4 LỚP HỌC 3D RIÊNG BIỆT)
     ===================================================================== */
  function renderHallway(view) {
    var dm = doneMap(), count = Object.keys(dm).length;
    view.innerHTML =
      '<section class="section-tight"><div class="wrap school-wrap">' +
        '<div class="sc-topbar">' +
          '<div class="sc-crumbs"><a class="btn btn-sm btn-ghost" href="#truong-hoc">‹ Sân trường</a><span class="sc-title-pill">🏫 Hành lang 4 lớp học</span></div>' +
          '<div class="row"><span class="chip">⭐ ' + count + '/4 lớp</span><a class="btn btn-sm c-la-dua" href="#kham-pha">🗺️ 4 Vùng khám phá</a></div>' +
        '</div>' +
        '<div class="sc-dock-bubble"><span>👆</span><span>Chọn một lớp học bên dưới để bắt đầu bài học ngắn nhé!</span></div>' +
        '<div class="sc-class-grid">' + CLASS_LIST.map(function (c) {
          var done = !!dm[c.id];
          return '<a class="sc-ccard c' + c.num + (done ? ' done' : '') + '" href="#truong-hoc/lop/' + c.id + '">' +
            '<div class="sc-ccard-pic">' + (EC.artScenes ? EC.artScenes.classroom(c.id) : '<img src="' + c.img + '" alt="' + esc(c.name) + '">') +
              '<span class="sc-ccard-num">Lớp ' + c.num + '</span>' +
              (done ? '<span class="sc-ccard-done">✓ Đã học</span>' : '') +
            '</div>' +
            '<div class="sc-ccard-body">' +
              '<h3>' + c.icon + ' ' + esc(c.name) + '</h3>' +
              '<p>' + esc(c.short) + '</p>' +
              '<span class="sc-ccard-go">Mở cửa vào lớp ➜</span>' +
            '</div>' +
          '</a>';
        }).join('') + '</div>' +
      '</div></section>';
  }

  /* =====================================================================
     3. KHÔNG GIAN LỚP HỌC & HOẠT ĐỘNG TƯƠNG TÁC THỰC TẾ
     ===================================================================== */
  function renderClass(view, cid) {
    var cl = CLASSES[cid];
    if (!cl) { EC.go('truong-hoc/hanh-lang'); return; }
    var curAct = cl.acts[0].id;

    view.innerHTML =
      '<section class="section-tight"><div class="wrap school-wrap">' +
        '<div class="sc-topbar">' +
          '<div class="sc-crumbs">' +
            '<a class="btn btn-sm btn-ghost" href="#truong-hoc/hanh-lang">‹ 4 Lớp học</a>' +
            '<a class="btn btn-sm btn-ghost" href="#truong-hoc">🌳 Sân trường</a>' +
            '<span class="sc-title-pill" style="background:' + cl.color + ';color:#fff">' + cl.icon + ' ' + esc(cl.name) + '</span>' +
          '</div>' +
          '<a class="btn btn-sm c-la-dua" href="#vung/' + cl.zoneId + '">Đến ' + esc(cl.zoneName) + ' ➜</a>' +
        '</div>' +

        /* Không gian hoạt hình 3D sắc nét của lớp học — tách biệt hoàn toàn với chữ & nút */
        '<div class="sc-hero-stage sc-zoom" id="sc-room">' +
          (EC.artScenes ? EC.artScenes.classroom(cl.id) : '<img class="sc-photo" src="' + cl.img + '" alt="Không gian ' + esc(cl.name) + '">') +
        '</div>' +

        /* Nút khám phá nhanh đồ vật trong lớp (nằm gọn dưới ảnh, không bao giờ đè lên ảnh) */
        '<div class="sc-obj-bar" role="group" aria-label="Khám phá đồ vật trong lớp">' +
          '<span class="sc-obj-lbl">👀 Khám phá lớp:</span>' +
          cl.hotspots.map(function (h) {
            return '<button type="button" class="sc-obj-btn" data-obj="' + h.key + '">' + h.ico + ' ' + esc(h.label) + '</button>';
          }).join('') +
        '</div>' +

        /* Giáo viên hướng dẫn nói ngắn gọn + loa đọc */
        '<div class="sc-teacher-bar" id="sc-tbar">' +
          '<div class="sc-teacher-ava" aria-hidden="true">' + cl.teacherIco + '</div>' +
          '<div class="sc-teacher-say"><b>' + esc(cl.teacher) + '</b><p id="sc-tsay">' + esc(cl.intro) + '</p></div>' +
          '<button type="button" class="say" id="sc-tspeak" aria-label="Nghe giáo viên nói"></button>' +
        '</div>' +

        /* Chọn 1 trong 2 hoạt động ngắn gọn, tương tác của lớp */
        '<div class="sc-act-tabs" role="tablist">' + cl.acts.map(function (a, i) {
          return '<button type="button" role="tab" class="sc-act-tab" data-a="' + a.id + '" aria-selected="' + (i === 0) + '">' + a.label + '</button>';
        }).join('') + '</div>' +

        /* Khu vực hoạt động tương tác */
        '<div class="sc-act-box" id="sc-act-host"></div>' +

        /* Cầu nối rõ ràng sang Vùng khám phá tương ứng (không tạo huy hiệu ở trường) */
        '<div class="sc-zone-bridge">' +
          '<div class="sc-bridge-copy"><b>🎯 Học xong kiến thức rồi? Khám phá vùng đất để nhận huy hiệu!</b><p>Hoàn thành hoạt động chính ở <strong>' + esc(cl.zoneName) + '</strong> để nhận huy hiệu <strong>' + esc(cl.badgeName) + '</strong> vào Sổ Bé Ngoan.</p></div>' +
          '<div class="row">' +
            (cid === 'thien-nhien' || cid === 'khoa-hoc' ? '<a class="btn btn-sm btn-ghost" href="#tieng-anh">🌍 Thế giới tiếng Anh</a>' : '') +
            (cid === 'nghe-thuat' ? '<a class="btn btn-sm btn-ghost" href="#to-mau">🎨 Xưởng tô màu lớn</a>' : '') +
            '<a class="btn" href="#vung/' + cl.zoneId + '">Đến ' + esc(cl.zoneName) + ' ➜</a>' +
          '</div>' +
        '</div>' +
      '</div></section>';

    var tsay = $('#sc-tsay', view);
    function teacherSay(txt, speak) {
      tsay.textContent = txt;
      EC.flash($('#sc-tbar', view), 'bump');
      if (speak && V && V.say) V.say(txt);
    }
    $('#sc-tspeak', view).addEventListener('click', function () {
      S.play('pop');
      if (V && V.say) V.say(tsay.textContent, this);
    });

    /* Tương tác chạm nút khám phá đồ vật trong lớp */
    $$('.sc-obj-btn', view).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var obj = btn.getAttribute('data-obj');
        if (cl.objs[obj]) {
          S.play('pop');
          $$('.sc-obj-btn', view).forEach(function (x) { x.classList.toggle('active', x === btn); });
          teacherSay(cl.objs[obj], true);
        }
      });
    });

    var host = $('#sc-act-host', view);
    function completeBanner(praise) {
      markClassDone(cid);
      S.play('win');
      EC.confetti && EC.confetti();
      teacherSay(praise, true);
      if ($('.sc-done-banner', host)) return;
      host.insertAdjacentHTML('beforeend',
        '<div class="sc-done-banner">' +
          '<div><b>🎉 ' + esc(praise) + '</b><span class="small">Bé có thể chọn lớp khác hoặc đến ' + esc(cl.zoneName) + ' thực hành!</span></div>' +
          '<div class="row"><a class="btn btn-sm btn-ghost" href="#truong-hoc/hanh-lang">🏫 Chọn lớp khác</a><a class="btn btn-sm c-la-dua" href="#vung/' + cl.zoneId + '">Thực hành ngay ➜</a></div>' +
        '</div>'
      );
    }

    function openAct(actId) {
      curAct = actId;
      $$('.sc-act-tab', view).forEach(function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-a') === actId)); });
      if (cid === 'nghe-thuat' && actId === 'mix') actArtMix(host, teacherSay, completeBanner);
      else if (cid === 'nghe-thuat' && actId === 'paint') actArtPaint(host, teacherSay, completeBanner);
      else if (cid === 'khoa-hoc' && actId === 'match') actSciMatch(host, teacherSay, completeBanner);
      else if (cid === 'khoa-hoc' && actId === 'sim') actSciSim(host, teacherSay, completeBanner);
      else if (cid === 'moi-truong' && actId === 'sort') actEcoSort(host, teacherSay, completeBanner);
      else if (cid === 'moi-truong' && actId === 'reuse') actEcoReuse(host, teacherSay, completeBanner);
      else if (cid === 'thien-nhien' && actId === 'life') actNatLife(host, teacherSay, completeBanner);
      else if (cid === 'thien-nhien' && actId === 'grow') actNatGrow(host, teacherSay, completeBanner);
    }

    $$('.sc-act-tab', view).forEach(function (b) {
      b.addEventListener('click', function () { S.play('pop'); openAct(b.getAttribute('data-a')); });
    });
    openAct(curAct);
  }

  /* ---------- LỚP 1A: PHỐI 3 MÀU CƠ BẢN ---------- */
  function actArtMix(host, say, done) {
    var POTS = [
      { id: 'do', name: 'Đỏ', hex: '#F0355A' },
      { id: 'vang', name: 'Vàng', hex: '#FFD23F' },
      { id: 'xanh', name: 'Xanh dương', hex: '#2E8BFF' }
    ];
    var RECIPES = {
      'do+vang': { name: 'Cam 🥕', hex: '#FF8A1F', ex: 'Đỏ + Vàng = Màu Cam như củ cà rốt!' },
      'vang+xanh': { name: 'Xanh lá 🍃', hex: '#2FC15A', ex: 'Vàng + Xanh dương = Xanh lá như chiếc lá!' },
      'do+xanh': { name: 'Tím 🍇', hex: '#8F5CF6', ex: 'Đỏ + Xanh dương = Màu Tím như chùm nho!' }
    };
    var picked = [], found = {};
    host.innerHTML =
      '<div class="sc-act-head"><h3>🎨 Chạm 2 lọ màu cơ bản để pha màu mới!</h3><span class="score" id="mix-cnt">0/3 màu mới</span></div>' +
      '<div class="sc-mix-row">' + POTS.map(function (p) {
        return '<button type="button" class="sc-mix-pot" data-id="' + p.id + '" style="background:' + p.hex + '">' + p.name + '</button>';
      }).join('') + '</div>' +
      '<div class="sc-mix-bowl"><span class="sc-mix-dot" id="m1">?</span><b>+</b><span class="sc-mix-dot" id="m2">?</span><b>=</b><span class="sc-mix-res" id="mr">Chờ pha...</span></div>' +
      '<div class="row" style="justify-content:center;margin-top:12px" id="mix-found"></div>';

    var m1 = $('#m1', host), m2 = $('#m2', host), mr = $('#mr', host);
    function paintFound() {
      var ks = Object.keys(found);
      $('#mix-cnt', host).textContent = ks.length + '/3 màu mới';
      $('#mix-found', host).innerHTML = ks.map(function (k) {
        return '<span class="chip" style="background:' + RECIPES[k].hex + ';color:#fff">' + RECIPES[k].name + '</span>';
      }).join('');
    }
    $$('.sc-mix-pot', host).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-id');
        var p = POTS.filter(function (x) { return x.id === id; })[0];
        if (picked.length === 1 && picked[0].id === id) return;
        S.play('splash');
        picked.push(p);
        btn.classList.add('picked');
        if (picked.length === 1) {
          m1.style.background = p.hex; m1.textContent = '';
          m2.style.background = '#F5F2FF'; m2.textContent = '?';
          mr.style.background = '#fff'; mr.style.color = '#2A1E5C'; mr.textContent = 'Chọn thêm 1 màu!';
        } else {
          m2.style.background = p.hex; m2.textContent = '';
          var key = [picked[0].id, picked[1].id].sort().join('+');
          var r = RECIPES[key];
          if (r) {
            mr.style.background = r.hex; mr.style.color = '#fff'; mr.textContent = r.name;
            found[key] = true; paintFound();
            S.play('good'); say(r.ex, true);
            if (Object.keys(found).length === 3) done('Hoan hô! Bé đã pha đủ 3 màu Cam, Xanh lá, Tím!');
          }
          setTimeout(function () {
            picked = [];
            $$('.sc-mix-pot', host).forEach(function (x) { x.classList.remove('picked'); });
          }, 700);
        }
      });
    });
  }

  /* ---------- LỚP 1B: TÔ NHANH TRANH MINI TRÊN GIÁ VẼ ---------- */
  function actArtPaint(host, say, done) {
    var PAL = ['#F0357F', '#FF8A1F', '#FFD23F', '#2FC15A', '#2E8BFF', '#9B5DE5', '#8B5A2B'];
    var cur = PAL[0], painted = {};
    host.innerHTML =
      '<div class="sc-act-head"><h3>🖌️ Chọn màu rồi chạm vào bức tranh để tô nhé!</h3><span class="score" id="mp-cnt">0/6 vùng</span></div>' +
      '<div class="sc-mini-canvas">' +
        '<svg viewBox="0 0 400 280" class="sc-mini-svg-paint">' +
          '<rect class="mp" data-r="sky" x="0" y="0" width="400" height="190" fill="#FFFFFF" stroke="#2A1E5C" stroke-width="3"/>' +
          '<circle class="mp" data-r="sun" cx="330" cy="56" r="34" fill="#FFFFFF" stroke="#2A1E5C" stroke-width="3"/>' +
          '<path class="mp" data-r="hill" d="M0 190 Q200 140 400 190 V280 H0 Z" fill="#FFFFFF" stroke="#2A1E5C" stroke-width="3"/>' +
          '<rect class="mp" data-r="house" x="80" y="130" width="120" height="100" rx="8" fill="#FFFFFF" stroke="#2A1E5C" stroke-width="3"/>' +
          '<polygon class="mp" data-r="roof" points="65,135 140,72 215,135" fill="#FFFFFF" stroke="#2A1E5C" stroke-width="3" stroke-linejoin="round"/>' +
          '<circle class="mp" data-r="tree" cx="290" cy="152" r="46" fill="#FFFFFF" stroke="#2A1E5C" stroke-width="3"/>' +
          '<rect x="282" y="196" width="16" height="44" fill="#A66A3E" stroke="#2A1E5C" stroke-width="2.6"/>' +
        '</svg>' +
        '<div class="stack" style="gap:10px;align-items:center">' +
          '<div class="sc-mini-pal">' + PAL.map(function (c, i) {
            return '<button type="button" class="sc-pal-btn" data-c="' + c + '" style="background:' + c + '" aria-pressed="' + (i === 0) + '" aria-label="Chọn màu"></button>';
          }).join('') + '</div>' +
          '<button type="button" class="btn btn-sm btn-ghost" id="mp-clear">🔄 Tô lại</button>' +
        '</div>' +
      '</div>';

    $$('.sc-pal-btn', host).forEach(function (b) {
      b.addEventListener('click', function () {
        cur = b.getAttribute('data-c'); S.play('pop');
        $$('.sc-pal-btn', host).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      });
    });
    $$('.mp', host).forEach(function (el) {
      el.addEventListener('click', function () {
        el.setAttribute('fill', cur);
        painted[el.getAttribute('data-r')] = true;
        S.play('splash');
        var n = Object.keys(painted).length;
        $('#mp-cnt', host).textContent = n + '/6 vùng';
        if (n === 6) done('Bức tranh của bé thật rực rỡ! Cô treo lên giá trưng bày nhé!');
      });
    });
    $('#mp-clear', host).addEventListener('click', function () {
      painted = {};
      $$('.mp', host).forEach(function (el) { el.setAttribute('fill', '#FFFFFF'); });
      $('#mp-cnt', host).textContent = '0/6 vùng';
      S.play('pop');
    });
  }

  /* ---------- LỚP 2A: GHÉP RAU CỦ VỚI MÀU TỰ NHIÊN ---------- */
  function actSciMatch(host, say, done) {
    var PAIRS = [
      { id: 'den', name: 'Củ dền', art: 'ing-den', color: 'Đỏ hồng', hex: '#C23874', pig: 'Betanin' },
      { id: 'nghe', name: 'Củ nghệ', art: 'ing-nghe', color: 'Vàng', hex: '#E8A81A', pig: 'Curcumin' },
      { id: 'la-dua', name: 'Lá dứa', art: 'ing-la-dua', color: 'Xanh lá', hex: '#3FA34D', pig: 'Diệp lục' },
      { id: 'dau-biec', name: 'Hoa đậu biếc', art: 'ing-dau-biec', color: 'Xanh dương', hex: '#2E78D6', pig: 'Anthocyanin' },
      { id: 'bap-cai', name: 'Bắp cải tím', art: 'ing-bap-cai', color: 'Tím', hex: '#8446B2', pig: 'Anthocyanin' },
      { id: 'ca-rot', name: 'Cà rốt', art: 'ing-ca-rot', color: 'Cam', hex: '#EC761C', pig: 'Beta-carotene' }
    ];
    var vegs = EC.shuffle(PAIRS), jars = EC.shuffle(PAIRS);
    var selVeg = null, matched = 0;

    host.innerHTML =
      '<div class="sc-act-head"><h3>🥕 Chạm 1 rau củ, rồi chạm đúng lọ màu của nó!</h3><span class="score" id="sci-cnt">0/6 cặp</span></div>' +
      '<div class="sc-match-grid" id="sci-vegs">' + vegs.map(function (v) {
        return '<button type="button" class="sc-mcard" data-veg="' + v.id + '">' + EC.pic(v.art) + '<b>' + esc(v.name) + '</b></button>';
      }).join('') + '</div>' +
      '<div class="sc-match-grid" id="sci-jars" style="margin-top:14px">' + jars.map(function (j) {
        return '<button type="button" class="sc-mcard" data-jar="' + j.id + '" style="background:' + j.hex + ';color:#fff"><span style="font-size:32px">🧪</span><b>' + esc(j.color) + '</b></button>';
      }).join('') + '</div>';

    $$('[data-veg]', host).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.classList.contains('matched')) return;
        selVeg = b; S.play('pop');
        $$('[data-veg]', host).forEach(function (x) { x.classList.toggle('selected', x === b); });
      });
    });
    $$('[data-jar]', host).forEach(function (jb) {
      jb.addEventListener('click', function () {
        if (!selVeg || jb.classList.contains('matched')) return;
        var vid = selVeg.getAttribute('data-veg'), jid = jb.getAttribute('data-jar');
        if (vid === jid) {
          var item = PAIRS.filter(function (x) { return x.id === vid; })[0];
          selVeg.classList.remove('selected'); selVeg.classList.add('matched'); jb.classList.add('matched');
          selVeg = null; matched++;
          $('#sci-cnt', host).textContent = matched + '/6 cặp';
          S.play('good');
          say('Đúng rồi! ' + item.name + ' cho màu ' + item.color.toLowerCase() + ' nhờ chất ' + item.pig + '!', true);
          if (matched === PAIRS.length) done('Tuyệt vời! Bé đã nhận biết hết 6 màu sắc từ thiên nhiên!');
        } else {
          S.play('bad'); EC.flash(jb, 'shake');
          say('Chưa khớp rồi! Nhìn kỹ màu của rau củ nhé!', false);
        }
      });
    });
  }

  /* ---------- LỚP 2B: MÔ PHỎNG TẠO MÀU TỰ NHIÊN ---------- */
  function actSciSim(host, say, done) {
    var ITEMS = [
      { id: 'ca-rot', name: 'Cà rốt', art: 'ing-ca-rot', hex: '#F27D24', color: 'Cam' },
      { id: 'den', name: 'Củ dền', art: 'ing-den', hex: '#C23874', color: 'Đỏ hồng' },
      { id: 'la-dua', name: 'Lá dứa', art: 'ing-la-dua', hex: '#3FA34D', color: 'Xanh lá' },
      { id: 'dau-biec', name: 'Đậu biếc', art: 'ing-dau-biec', hex: '#2E78D6', color: 'Xanh dương' }
    ];
    var cur = ITEMS[0], step = 0;

    function draw() {
      var tubeColor = step === 0 ? '#E8E4F3' : step === 1 ? cur.hex + '88' : cur.hex;
      host.innerHTML =
        '<div class="sc-act-head"><h3>🧪 Chọn 1 rau củ rồi bấm 3 bước tạo màu!</h3><span class="score">Bước ' + step + '/3</span></div>' +
        '<div class="row" style="justify-content:center;gap:10px">' + ITEMS.map(function (it) {
          return '<button type="button" class="btn btn-sm ' + (it.id === cur.id ? '' : 'btn-ghost') + '" data-pick="' + it.id + '">' + esc(it.name) + '</button>';
        }).join('') + '</div>' +
        '<div class="sc-sim-tube">' +
          '<div style="width:84px">' + EC.pic(cur.art) + '</div>' +
          '<span style="font-size:32px;font-weight:900">➜</span>' +
          '<svg width="72" height="110" viewBox="0 0 72 110"><rect x="18" y="8" width="36" height="90" rx="18" fill="' + tubeColor + '" stroke="#2A1E5C" stroke-width="4"/><rect x="12" y="4" width="48" height="10" rx="5" fill="#E6D5B8" stroke="#2A1E5C" stroke-width="3"/></svg>' +
          (step === 3 ? '<span style="font-size:32px;font-weight:900">➜</span><div style="width:68px">' + A.crayon(cur.hex) + '</div>' : '') +
        '</div>' +
        '<div class="sc-sim-steps">' +
          '<button type="button" class="sc-sim-btn' + (step >= 1 ? ' done' : '') + '" data-st="1" ' + (step !== 0 ? 'disabled' : '') + '><span>💧</span>1. Rửa &amp; Ép nước</button>' +
          '<button type="button" class="sc-sim-btn' + (step >= 2 ? ' done' : '') + '" data-st="2" ' + (step !== 1 ? 'disabled' : '') + '><span>🔬</span>2. Lọc bột màu</button>' +
          '<button type="button" class="sc-sim-btn' + (step >= 3 ? ' done' : '') + '" data-st="3" ' + (step !== 2 ? 'disabled' : '') + '><span>🖍️</span>3. Trộn sáp tạo màu</button>' +
        '</div>';

      $$('[data-pick]', host).forEach(function (b) {
        b.addEventListener('click', function () {
          cur = ITEMS.filter(function (x) { return x.id === b.getAttribute('data-pick'); })[0];
          step = 0; S.play('pop'); draw();
        });
      });
      $$('[data-st]', host).forEach(function (b) {
        b.addEventListener('click', function () {
          step = +b.getAttribute('data-st');
          S.play(step === 3 ? 'sparkle' : 'splash');
          if (step === 1) say('Nước màu ' + cur.color.toLowerCase() + ' đang chảy ra từ ' + cur.name.toLowerCase() + '!', true);
          else if (step === 2) say('Lọc sạch để lấy bột màu thiên nhiên tinh khiết!', true);
          else { draw(); done('Xuất sắc! Bé đã mô phỏng thành công cách tạo màu ' + cur.color.toLowerCase() + ' từ ' + cur.name.toLowerCase() + '!'); return; }
          draw();
        });
      });
    }
    draw();
  }

  /* ---------- LỚP 3A: PHÂN LOẠI RÁC VÀO 4 THÙNG ---------- */
  function actEcoSort(host, say, done) {
    var DECK = EC.shuffle([
      { art: 'bao', name: 'Báo cũ', bin: 'giay' },
      { art: 'carton', name: 'Hộp carton', bin: 'giay' },
      { art: 'chainhua', name: 'Chai nhựa', bin: 'nhua' },
      { art: 'hopsua', name: 'Hộp sữa chua', bin: 'nhua' },
      { art: 'lon', name: 'Lon nhôm', bin: 'kimloai' },
      { art: 'vochuoi', name: 'Vỏ chuối', bin: 'huuco' },
      { art: 'votrung', name: 'Vỏ trứng', bin: 'huuco' }
    ]).slice(0, 6);
    var BINS = [
      { id: 'giay', name: 'Giấy', ico: '📄', bg: '#3B82F6' },
      { id: 'nhua', name: 'Nhựa', ico: '🧴', bg: '#E8A81A' },
      { id: 'kimloai', name: 'Kim loại', ico: '🥫', bg: '#7E8796' },
      { id: 'huuco', name: 'Hữu cơ', ico: '🍌', bg: '#35B34A' }
    ];
    var i = 0;

    function draw() {
      var item = DECK[i];
      host.innerHTML =
        '<div class="sc-act-head"><h3>♻️ Bỏ rác vào đúng thùng phân loại nhé!</h3><span class="score">' + i + '/' + DECK.length + ' món</span></div>' +
        '<div class="sc-trash-card">' + EC.pic(item.art) + '<b style="font-size:21px">' + esc(item.name) + '</b></div>' +
        '<div class="sc-bin-row">' + BINS.map(function (b) {
          return '<button type="button" class="sc-bin-btn" data-b="' + b.id + '" style="background:' + b.bg + '"><span>' + b.ico + '</span>' + b.name + '</button>';
        }).join('') + '</div>';

      $$('.sc-bin-btn', host).forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (btn.getAttribute('data-b') === item.bin) {
            S.play('good'); i++;
            if (i >= DECK.length) {
              host.innerHTML = '<div class="sc-act-head"><h3>♻️ Đã phân loại sạch sẽ 6/6 món!</h3></div>';
              done('Giỏi lắm! Bé đã biết phân loại rác rất chính xác!');
            } else {
              say('Chính xác! ' + item.name + ' về đúng thùng rồi!', false);
              draw();
            }
          } else {
            S.play('bad'); EC.flash(btn, 'shake');
            say('Thử thùng khác nhé! Nhìn xem ' + item.name + ' làm từ gì nào?', false);
          }
        });
      });
    }
    draw();
  }

  /* ---------- LỚP 3B: CHỌN VẬT LIỆU TÁI CHẾ ĐƯỢC ---------- */
  function actEcoReuse(host, say, done) {
    var ITEMS = EC.shuffle([
      { art: 'loigiay', name: 'Lõi giấy', ok: true, to: 'Thành ống cắm bút xinh!' },
      { art: 'chainhua', name: 'Chai nhựa sạch', ok: true, to: 'Thành chậu trồng cây!' },
      { art: 'carton', name: 'Hộp carton', ok: true, to: 'Thành ô tô đồ chơi!' },
      { art: 'lon', name: 'Lon nhôm sạch', ok: true, to: 'Tái chế thành đồ kim loại mới!' },
      { art: 'vochuoi', name: 'Vỏ chuối', ok: false, to: 'Vỏ chuối để ủ phân bón cho cây.' },
      { art: 'khanban', name: 'Khăn giấy bẩn', ok: false, to: 'Khăn giấy bẩn không tái chế được.' }
    ]);
    var got = 0;
    host.innerHTML =
      '<div class="sc-act-head"><h3>💡 Chạm vào 4 đồ vật có thể tái chế / dùng lại!</h3><span class="score" id="eu-cnt">0/4 món</span></div>' +
      '<div class="sc-match-grid">' + ITEMS.map(function (x, k) {
        return '<button type="button" class="sc-mcard" data-k="' + k + '">' + EC.pic(x.art) + '<b>' + esc(x.name) + '</b></button>';
      }).join('') + '</div>';

    $$('.sc-mcard', host).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.classList.contains('matched')) return;
        var x = ITEMS[+b.getAttribute('data-k')];
        if (x.ok) {
          b.classList.add('matched'); got++;
          $('#eu-cnt', host).textContent = got + '/4 món';
          S.play('good'); say(x.name + ': ' + x.to, true);
          if (got === 4) done('Tuyệt vời! Bé đã tìm đủ 4 vật liệu tái chế được!');
        } else {
          S.play('bad'); EC.flash(b, 'shake'); say(x.to, false);
        }
      });
    });
  }

  /* ---------- LỚP 4A: SẮP XẾP VÒNG ĐỜI CỦA CÂY ---------- */
  function actNatLife(host, say, done) {
    var STEPS = [
      { k: 0, ico: '🫘', name: '1. Hạt giống' },
      { k: 1, ico: '🌱', name: '2. Nảy mầm' },
      { k: 2, ico: '🪴', name: '3. Cây con' },
      { k: 3, ico: '🌻', name: '4. Cây lớn ra hoa' }
    ];
    var pool = EC.shuffle(STEPS), at = 0;

    host.innerHTML =
      '<div class="sc-act-head"><h3>🌱 Chạm các hình theo đúng thứ tự lớn lên của cây (1 → 4)!</h3><span class="score" id="nl-cnt">0/4 bước</span></div>' +
      '<div class="sc-life-slots">' + STEPS.map(function (_, i) {
        return '<div class="sc-life-slot" data-s="' + i + '"><span style="font-size:22px;opacity:.45">Bước ' + (i + 1) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="sc-match-grid" style="grid-template-columns:repeat(4,1fr)">' + pool.map(function (s) {
        return '<button type="button" class="sc-mcard" data-k="' + s.k + '"><span style="font-size:44px">' + s.ico + '</span><b>' + esc(s.name.replace(/^\d+\.\s*/, '')) + '</b></button>';
      }).join('') + '</div>';

    $$('.sc-mcard', host).forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.classList.contains('matched')) return;
        var k = +b.getAttribute('data-k');
        if (k === at) {
          var slot = $('.sc-life-slot[data-s="' + at + '"]', host);
          slot.classList.add('filled');
          slot.innerHTML = '<span style="font-size:42px">' + STEPS[k].ico + '</span><b>' + esc(STEPS[k].name) + '</b>';
          b.classList.add('matched');
          at++;
          $('#nl-cnt', host).textContent = at + '/4 bước';
          S.play('good');
          if (at === STEPS.length) done('Xuất sắc! Bé đã xếp đúng vòng đời của cây rồi!');
          else say('Đúng rồi! ' + STEPS[k].name + '. Tiếp theo là gì nhỉ?', false);
        } else {
          S.play('bad'); EC.flash(b, 'shake');
          say('Chưa phải bước ' + (at + 1) + '! Nghĩ xem cây bắt đầu từ đâu nhé!', false);
        }
      });
    });
  }

  /* ---------- LỚP 4B: GIEO HẠT & CHĂM SÓC CHẬU CÂY MINI ---------- */
  function actNatGrow(host, say, done) {
    var stage = 0; /* 0: đất trống, 1: đã gieo hạt, 2: đã tưới nước, 3: đón nắng → nở hoa/củ lớn */
    function draw() {
      var art = stage === 0 ? '<text x="110" y="96" text-anchor="middle" font-size="22" font-weight="800" fill="#8B5A2B">Chậu đất sạch</text>'
        : stage === 1 ? '<circle cx="110" cy="108" r="10" fill="#A66A3E" stroke="#2A1E5C" stroke-width="2.5"/><text x="110" y="76" text-anchor="middle" font-size="28">🫘</text>'
        : stage === 2 ? '<path d="M110 112 V68 Q92 52 84 64 Q98 76 110 76 Q122 52 136 64 Q122 76 110 82" fill="#45BD59" stroke="#2A1E5C" stroke-width="2.6"/><text x="150" y="54" font-size="24">💧</text>'
        : '<path d="M110 112 V46" stroke="#2F9E44" stroke-width="7" stroke-linecap="round"/><ellipse cx="88" cy="84" rx="18" ry="9" fill="#45BD59" stroke="#2A1E5C" stroke-width="2.4" transform="rotate(-24 88 84)"/><ellipse cx="132" cy="84" rx="18" ry="9" fill="#45BD59" stroke="#2A1E5C" stroke-width="2.4" transform="rotate(24 132 84)"/><circle cx="110" cy="36" r="24" fill="#FFD23F" stroke="#2A1E5C" stroke-width="3"/><circle cx="110" cy="36" r="10" fill="#8B5A2B"/><text x="168" y="34" font-size="28">☀️</text>';

      host.innerHTML =
        '<div class="sc-act-head"><h3>🚿 Thực hiện 3 bước để trồng cây nhé!</h3><span class="score">Bước ' + stage + '/3</span></div>' +
        '<div class="sc-plant-stage">' +
          '<svg width="220" height="175" viewBox="0 0 220 175">' +
            art +
            '<ellipse cx="110" cy="114" rx="54" ry="12" fill="#7B4F2C" stroke="#2A1E5C" stroke-width="3"/>' +
            '<polygon points="56,114 164,114 150,168 70,168" fill="#E07A4F" stroke="#2A1E5C" stroke-width="3" stroke-linejoin="round"/>' +
          '</svg>' +
          '<div class="row" style="justify-content:center;gap:10px">' +
            '<button type="button" class="btn btn-sm ' + (stage >= 1 ? 'c-la-dua' : '') + '" data-g="1" ' + (stage !== 0 ? 'disabled' : '') + '>🫘 1. Gieo hạt</button>' +
            '<button type="button" class="btn btn-sm ' + (stage >= 2 ? 'c-la-dua' : '') + '" data-g="2" ' + (stage !== 1 ? 'disabled' : '') + '>💧 2. Tưới nước</button>' +
            '<button type="button" class="btn btn-sm ' + (stage >= 3 ? 'c-la-dua' : '') + '" data-g="3" ' + (stage !== 2 ? 'disabled' : '') + '>☀️ 3. Đón nắng</button>' +
          '</div>' +
        '</div>';

      $$('[data-g]', host).forEach(function (b) {
        b.addEventListener('click', function () {
          stage = +b.getAttribute('data-g');
          S.play(stage === 3 ? 'sparkle' : 'splash');
          if (stage === 1) { say('Đã gieo hạt giống vào đất! Bây giờ tưới nước cho hạt nhé!', true); draw(); }
          else if (stage === 2) { say('Hạt đã nảy mầm non rồi! Mở cửa sổ cho cây đón nắng nào!', true); draw(); }
          else { draw(); done('Tuyệt vời! Cây hướng dương của bé đã nở hoa rực rỡ!'); }
        });
      });
    }
    draw();
  }

  /* ================= ĐĂNG KÝ ROUTE TRƯỜNG HỌC ================= */
  EC.route('truong-hoc', function (view) {
    renderExterior(view);
  }, 'Trường Học ECOCRAYON');

  EC.route('truong-hoc/', function (view, name, sub) {
    if (!sub || sub === 'san-truong') renderExterior(view);
    else if (sub === 'hanh-lang') renderHallway(view);
    else if (sub.indexOf('lop/') === 0) renderClass(view, sub.slice(4));
    else renderExterior(view);
  }, function (n, sub) {
    if (sub && sub.indexOf('lop/') === 0) {
      var c = CLASSES[sub.slice(4)];
      return c ? c.name : 'Trường Học ECOCRAYON';
    }
    return sub === 'hanh-lang' ? 'Hành lang · Trường Học ECOCRAYON' : 'Trường Học ECOCRAYON';
  });
})();
