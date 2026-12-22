/* ECOCRAYON – nội dung "Thế giới khám phá": 4 vùng đất, bài học, 16 trò chơi (8 ngắn, 4 tư duy, 4 thử thách cuối),
   cấp độ, huy hiệu và vật phẩm.
   Nhóm có thể sửa trực tiếp file này, hoặc sửa trong trang Quản trị (#quan-tri) rồi bấm
   "Xuất file nội dung" để có file js/content.js dùng chung cho mọi máy. */
window.EC = window.EC || {};

/* Bảng màu dùng trong trò chơi (tên màu bé học) */
EC.COLORSET = {
  do: { name: 'Đỏ', hex: '#D7263D', fam: 'do' },
  hong: { name: 'Đỏ hồng', hex: '#B8336A', fam: 'do' },
  cam: { name: 'Cam', hex: '#E2702A', fam: 'cam' },
  vang: { name: 'Vàng', hex: '#F2C230', fam: 'vang' },
  xanhla: { name: 'Xanh lá', hex: '#4C9A3B', fam: 'xanhla' },
  xanhduong: { name: 'Xanh dương', hex: '#2F62B0', fam: 'xanhduong' },
  tim: { name: 'Tím', hex: '#6E3C8F', fam: 'tim' },
  nau: { name: 'Nâu', hex: '#8B5A2B', fam: 'nau' },
  trang: { name: 'Trắng', hex: '#FFFFFF', fam: 'trang' },
  den: { name: 'Đen', hex: '#2B2722', fam: 'den' }
};

/* Ảnh đại diện có sẵn (nhân vật vùng đất mở khóa thêm qua Bộ sưu tập) */
EC.AVATARS = [
  { id: 'besap', name: 'Bé Sáp' }, { id: 'ing-den', name: 'Củ Dền' }, { id: 'ing-nghe', name: 'Nghệ' },
  { id: 'ing-la-dua', name: 'Lá Dứa' }, { id: 'ing-dau-biec', name: 'Đậu Biếc' }, { id: 'ing-bap-cai', name: 'Bắp Cải' },
  { id: 'ing-ca-rot', name: 'Cà Rốt' }, { id: 'rabbit', name: 'Thỏ' }, { id: 'fish', name: 'Cá' },
  { id: 'bird', name: 'Chim' }, { id: 'turtle', name: 'Rùa' }, { id: 'frog', name: 'Ếch' }
];
EC.AGE_GROUPS = ['Dưới 5 tuổi', '5–6 tuổi', '6–8 tuổi', '8–11 tuổi', 'Trên 11 tuổi'];

(function () {
  /* Câu Đúng/Sai: ok = true nghĩa là câu đó đúng */
  function tf(q, ok, ex) { return { q: q, a: ['Đúng', 'Sai'], ok: ok ? 0 : 1, ex: ex || (ok ? 'Câu này đúng.' : 'Câu này sai.'), tf: true }; }
  function mc(q, a, ex, extra) { var o = { q: q, a: a, ok: 0, ex: ex || '' }; if (extra) for (var k in extra) o[k] = extra[k]; return o; }

  EC.DEFAULT_CONTENT = {
    v: 5,
    settings: {
      stars: [40, 70],          /* % để đạt 2 sao và 3 sao (dưới mức đầu là 1 sao) — để thấp cho bé nhỏ */
      xpLesson: 5,              /* XP khi xem một bài học lần đầu */
      xpLessonQuiz: 5,          /* XP khi trả lời đúng câu hỏi nhỏ lần đầu */
      xpPlay: 2,                /* XP thưởng mỗi lượt chơi (tối đa xpPlayLimit lượt mỗi trò) */
      xpPlayLimit: 5,
      badgeGames: 3,            /* số trò chơi của vùng cần hoàn thành để nhận huy hiệu */
      badgeChallengeStars: 2,   /* số sao tối thiểu ở thử thách tổng kết */
      contact: { org: 'Nhóm dự án ECOCRAYON', email: '', phone: '', address: '', facebook: '' }
    },

    levels: [
      { name: 'Người mới khám phá', xp: 0 },
      { name: 'Nhà khám phá nhí', xp: 200 },
      { name: 'Nhà khám phá tài năng', xp: 600 },
      { name: 'Siêu nhà khám phá', xp: 1100 }
    ],

    zones: [
      /* ================= VÙNG 1 ================= */
      {
        id: 'sac-mau', name: 'Vương quốc sắc màu', color: 'la-dua', place: 'Khu vườn kỳ diệu',
        char: 'mam', charName: 'Mầm Xanh', charRole: 'Người bạn thực vật',
        short: 'Khu vườn kỳ diệu, nơi rau củ, hoa lá cho ta những màu sắc tự nhiên.',
        learn: ['Màu sắc trong tự nhiên', 'Màu của rau củ, hoa lá', 'Màu sáp làm từ thực vật'],
        hello: 'Chào bé! Mình là Mầm Xanh. Cùng mình tìm lại màu cho khu vườn nhé!',
        story: ['Gió xám cuốn mất màu của khu vườn!', 'Bé giúp Mầm Xanh nhé!'],
        badge: { name: 'Nhà sáng tạo sắc màu', icon: 'b-rainbow' },
        lessons: [
          { id: 'sm1', title: 'Màu sắc quanh bé', vis: ['sky', 'leaf', 'sunflower', 'tomato'],
            text: 'Trời xanh, lá xanh, hoa vàng, cà chua đỏ.',
            quiz: mc('Mầm Xanh muốn tô quả cà chua chín. Bé đưa màu nào?', ['Đỏ', 'Xanh dương', 'Tím'], 'Cà chua chín màu đỏ.', { pics: ['sw-đỏ', 'sw-xanh-dương', 'sw-tím'] }) },
          { id: 'sm2', title: 'Màu của rau củ', vis: ['ing-ca-rot', 'ing-den', 'eggplant', 'corn'],
            text: 'Mỗi loại rau củ có một màu riêng.',
            quiz: mc('Thỏ cần một củ màu cam. Bé chọn giúp!', ['Cà rốt', 'Củ dền', 'Cà tím'], 'Cà rốt màu cam.', { pics: ['ing-ca-rot', 'ing-den', 'eggplant'] }) },
          { id: 'sm3', title: 'Màu của hoa', vis: ['ing-dau-biec', 'flower', 'leaf', 'lakho'],
            text: 'Hoa nhiều màu. Ong và bướm rất thích.',
            quiz: mc('Vườn hoa mới nở. Ai sẽ đến chơi?', ['Bạn ong', 'Bạn cá', 'Bạn cua'], 'Ong đến hút mật hoa.', { pics: ['bee', 'fish', 'crab'] }) },
          { id: 'sm4', title: 'Cây có những phần nào?', vis: 'plantparts',
            text: 'Cây có rễ, thân, lá và hoa.',
            quiz: mc('Cây đang khát. Bé tưới vào đâu?', ['Gốc cây', 'Bông hoa', 'Bầu trời'], 'Rễ ở dưới đất hút nước.', { pics: ['sprout', 'flower', 'sky'] }) },
          { id: 'sm5', title: 'Từ rau củ đến bút sáp', vis: ['ing-nghe', 'arrow', 'b-crayon'],
            text: 'Người lớn lấy màu từ cây, làm thành bút sáp.',
            link: { href: '#vuon-mau', label: 'Gặp 7 bạn màu sáp' },
            quiz: mc('Em bé định cho bút sáp vào miệng. Bé làm gì?', ['Nhắc em: bút để vẽ', 'Cho em ăn thử'], 'Bút sáp để vẽ, không ăn.', { pics: ['b-crayon', 'tomato'] }) }
        ],
        games: [
          { id: 'truy-tim-sac-mau', kind: 'ngan', type: 'hunt', title: 'Truy tìm sắc màu', icon: 'b-rainbow', pts: 10,
            desc: 'Tìm đúng màu!',
            rounds: [{ color: 'do', n: 3, size: 8 }, { color: 'vang', n: 3, size: 8 }, { color: 'xanhla', n: 3, size: 8 }, { color: 'cam', n: 2, size: 8 }, { color: 'tim', n: 3, size: 8 }],
            items: [
              { art: 'tomato', name: 'Cà chua', color: 'do', fact: 'Cà chua xanh chín dần thành đỏ.' }, { art: 'strawberry', name: 'Dâu tây', color: 'do', fact: 'Hạt dâu tây nằm ở bên ngoài quả.' },
              { art: 'chili', name: 'Ớt đỏ', color: 'do', fact: 'Ớt cay, bé không dụi tay lên mắt nhé.' }, { art: 'watermelon', name: 'Dưa hấu', color: 'do', fact: 'Dưa hấu có rất nhiều nước.' },
              { art: 'banana', name: 'Quả chuối', color: 'vang', fact: 'Chuối chín chuyển từ xanh sang vàng.' }, { art: 'corn', name: 'Bắp ngô', color: 'vang', fact: 'Mỗi bắp ngô có hàng trăm hạt.' },
              { art: 'sunflower', name: 'Hoa hướng dương', color: 'vang', fact: 'Hoa hướng dương non quay theo mặt trời.' }, { art: 'mango', name: 'Quả xoài', color: 'vang', fact: 'Xoài chín thơm và ngọt.' },
              { art: 'cucumber', name: 'Dưa leo', color: 'xanhla', fact: 'Dưa leo mọc trên dây leo.' }, { art: 'broccoli', name: 'Bông cải xanh', color: 'xanhla', fact: 'Phần ta ăn là các nụ hoa non.' },
              { art: 'leaf', name: 'Chiếc lá', color: 'xanhla', fact: 'Lá xanh nhờ chất diệp lục.' }, { art: 'lime', name: 'Quả chanh', color: 'xanhla', fact: 'Vỏ chanh xanh có mùi rất thơm.' },
              { art: 'orange', name: 'Quả cam', color: 'cam', fact: 'Cam có nhiều vitamin C.' }, { art: 'pumpkin', name: 'Bí đỏ', color: 'cam', fact: 'Màu cam của bí đỏ có beta-carotene.' },
              { art: 'ing-ca-rot', name: 'Cà rốt', color: 'cam', fact: 'Cà rốt có chất màu beta-carotene.' },
              { art: 'eggplant', name: 'Cà tím', color: 'tim', fact: 'Cà tím thật ra là một loại quả.' }, { art: 'grapes', name: 'Chùm nho', color: 'tim', fact: 'Vỏ nho tím có chất màu anthocyanin.' },
              { art: 'sweetpotato', name: 'Khoai lang tím', color: 'tim', fact: 'Khoai lang tím cũng có anthocyanin.' }, { art: 'ing-bap-cai', name: 'Bắp cải tím', color: 'tim', fact: 'Nước bắp cải tím đổi màu khi gặp chanh.' }
            ] },
          { id: 'nha-pha-che', kind: 'ngan', type: 'brew', title: 'Nhà pha chế màu', icon: 'b-beaker', pts: 10, count: 5,
            desc: 'Trộn màu, đoán màu!',
            bases: [{ id: 'do', name: 'Đỏ', hex: '#E02B3C' }, { id: 'vang', name: 'Vàng', hex: '#FFD21F' }, { id: 'xanh', name: 'Xanh dương', hex: '#2563C9' }, { id: 'trang', name: 'Trắng', hex: '#FFFFFF' }, { id: 'den', name: 'Đen', hex: '#26221E' }],
            recipes: [
              { a: 'do', b: 'vang', name: 'Cam', hex: '#F47B20', ex: 'Đỏ và vàng đều là màu nóng, trộn lại ra màu cam.' },
              { a: 'vang', b: 'xanh', name: 'Xanh lá', hex: '#3FA34D', ex: 'Vàng gặp xanh dương thành xanh lá, màu của cây cối.' },
              { a: 'do', b: 'xanh', name: 'Tím', hex: '#7B3FA0', ex: 'Đỏ và xanh dương trộn lại ra màu tím.' },
              { a: 'do', b: 'trang', name: 'Hồng', hex: '#F58CA8', ex: 'Màu trắng làm màu đỏ nhạt đi thành hồng.' },
              { a: 'xanh', b: 'trang', name: 'Xanh da trời', hex: '#8EC5F5', ex: 'Thêm trắng, xanh dương nhạt như bầu trời.' },
              { a: 'den', b: 'trang', name: 'Xám', hex: '#98948E', ex: 'Đen trộn trắng ra màu xám như mây mưa.' }
            ] },
          { id: 'tham-tu', kind: 'tuduy', type: 'detective', title: 'Thám tử thiên nhiên', icon: 'b-quiz', pts: 10, count: 2,
            desc: 'Xem manh mối, phá án!',
            cases: [
              { title: 'Vì sao khu vườn héo?', art: 'leaf',
                clues: [{ art: 'an-suoi', name: 'Dòng suối', text: 'Nước bẩn, đầy rác' }, { art: 'an-heo', name: 'Cây cối', text: 'Héo vì khát' }, { art: 'an-ech', name: 'Bạn ếch', text: 'Bỏ đi mất' }],
                cause: ['Rác làm bẩn suối', 'Mặt trời đi ngủ', 'Cây giận dỗi'], why: 'Suối bẩn nên cây khát, ếch mất nhà.',
                fix: ['Người lớn và bé dọn rác', 'Sơn lá màu xanh', 'Đổ nước ngọt xuống'], fixWhy: 'Dọn rác, không vứt thêm.' },
              { title: 'Ong đi đâu rồi?', art: 'bee',
                clues: [{ art: 'an-hoa', name: 'Vườn hoa', text: 'Gần hết hoa' }, { art: 'an-xit', name: 'Bình xịt', text: 'Xịt thuốc nhiều' }, { art: 'an-ong', name: 'Bạn ong', text: 'Đói và mệt' }],
                cause: ['Thiếu hoa, nhiều thuốc xịt', 'Ong đi bơi', 'Quá nhiều lá'], why: 'Ong cần hoa. Thuốc làm hại ong.',
                fix: ['Trồng hoa, bớt xịt thuốc', 'Nhốt ong vào lọ', 'Cắm hoa giấy'], fixWhy: 'Hoa thật cho ong thức ăn.' },
              { title: 'Sao cây mãi không lớn?', art: 'sprout',
                clues: [{ art: 'an-cay', name: 'Cây non', text: 'Bé xíu' }, { art: 'an-nilon', name: 'Trong đất', text: 'Có mảnh nilon' }, { art: 'an-nuoc', name: 'Nước tưới', text: 'Đọng trên mặt' }],
                cause: ['Nilon chặn nước và rễ', 'Cây ghét cái chậu', 'Trời có mây'], why: 'Nilon rất lâu mới phân hủy.',
                fix: ['Nhặt nilon, thêm phân ủ', 'Tưới nước ngọt', 'Phủ thêm nilon'], fixWhy: 'Đất sạch thì rễ lớn khỏe.' }
            ] }
        ],
        challenge: { id: 'hoa-si-nhi', kind: 'cuoi', type: 'paint', title: 'Họa sĩ nhí: trả màu cho khu vườn', icon: 'b-crayon', pts: 10,
          desc: 'Tô màu cho khu vườn!', pages: ['vuon', 'dongvat', 'bien'] }
      },

      /* ================= VÙNG 2 ================= */
      {
        id: 'phep-thuat', name: 'Phòng thí nghiệm phép thuật', color: 'bap-cai', place: 'Phòng thí nghiệm',
        char: 'eco', charName: 'Giáo sư ECO', charRole: 'Nhà khoa học màu sắc',
        short: 'Nơi pha trộn, khám phá và sáng tạo màu sắc như một nhà khoa học.',
        learn: ['Màu cơ bản, màu nóng và màu lạnh', 'Pha màu, sắc độ đậm nhạt', 'Vẽ tranh thật đẹp'],
        hello: 'Xin chào trợ lý nhí! Ta là Giáo sư ECO. Hôm nay mình cùng pha màu nhé!',
        story: ['Bình thần kỳ đã tắt cầu vồng.', 'Bé làm trợ lý của Giáo sư nhé!'],
        badge: { name: 'Nhà khoa học nhí', icon: 'b-beaker' },
        lessons: [
          { id: 'pt1', title: 'Ba màu cơ bản', vis: 'primaries',
            text: 'Đỏ, vàng, xanh dương là ba màu cơ bản.',
            quiz: mc('Giáo sư cần một màu cơ bản. Đưa lọ nào?', ['Vàng', 'Cam', 'Tím'], 'Vàng là màu cơ bản.', { pics: ['ing-nghe', 'ing-ca-rot', 'ing-bap-cai'] }) },
          { id: 'pt2', title: 'Màu nóng và màu lạnh', vis: 'warmcool',
            text: 'Đỏ, cam, vàng: màu nóng. Xanh: màu mát.',
            quiz: mc('Bé vẽ ông mặt trời. Chọn màu nào?', ['Cam', 'Xanh dương'], 'Cam là màu nóng, như nắng.', { pics: ['ing-ca-rot', 'ing-dau-biec'] }) },
          { id: 'pt3', title: 'Cặp màu đứng cạnh nhau', vis: 'pairs',
            text: 'Đỏ đứng cạnh xanh lá rất nổi.',
            quiz: mc('Muốn bông hoa đỏ thật nổi. Tô nền màu gì?', ['Xanh lá', 'Đỏ hồng'], 'Đỏ và xanh lá làm nhau nổi bật.', { pics: ['ing-la-dua', 'ing-den'] }) },
          { id: 'pt4', title: 'Pha trộn màu sắc', vis: 'mixes',
            text: 'Trộn hai màu, ra màu mới!',
            quiz: mc('Hết màu xanh lá. Bé trộn gì?', ['Vàng + xanh dương', 'Đỏ + vàng', 'Đỏ + xanh dương'], 'Vàng + xanh dương = xanh lá.', { pics: ['leaf', 'orange', 'grapes'] }) },
          { id: 'pt5', title: 'Màu đậm, màu nhạt', vis: 'shades',
            text: 'Thêm trắng: màu nhạt đi.',
            quiz: mc('Bé cần màu hồng. Làm sao?', ['Đỏ thêm trắng', 'Đỏ thêm đen'], 'Đỏ thêm trắng thành hồng.', { pics: ['flower', 'coal'] }) },
          { id: 'pt6', title: 'Vẽ tranh bằng màu', vis: 'painting',
            text: 'Màu nóng thấy ấm. Màu lạnh thấy mát.',
            link: { href: '#to-mau', label: 'Mở sổ tô màu' },
            quiz: mc('Bé vẽ biển. Chọn màu nào?', ['Xanh dương', 'Đỏ'], 'Biển thường vẽ xanh dương.', { pics: ['ing-dau-biec', 'ing-den'] }) }
        ],
        games: [
          { id: 'chon-nguyen-lieu', kind: 'ngan', type: 'vlab', title: 'Chọn nguyên liệu', icon: 'ing-den', pts: 10, count: 3,
            desc: 'Tìm nguyên liệu, làm ra màu!',
            items: [
              { art: 'ing-den', name: 'Củ dền', color: 'Đỏ hồng', hex: '#B8336A', method: 'ep', why: 'Nhờ chất màu betanin.', note: 'Gặp nắng thì dễ phai.' },
              { art: 'ing-nghe', name: 'Củ nghệ', color: 'Vàng', hex: '#E3A21A', method: 'ep', why: 'Nhờ chất curcumin.', note: 'Gặp xà phòng hóa đỏ.' },
              { art: 'ing-la-dua', name: 'Lá dứa', color: 'Xanh lá', hex: '#4C9A3B', method: 'xay', why: 'Nhờ chất diệp lục.', note: 'Lá non, lá già màu khác.' },
              { art: 'ing-dau-biec', name: 'Hoa đậu biếc', color: 'Xanh dương', hex: '#2F62B0', method: 'ngam', why: 'Nhờ chất anthocyanin.', note: 'Gặp chanh hóa tím.' },
              { art: 'ing-bap-cai', name: 'Bắp cải tím', color: 'Tím', hex: '#6E3C8F', method: 'ngam', why: 'Nhờ chất anthocyanin.', note: 'Gặp chanh hóa hồng.' },
              { art: 'ing-ca-rot', name: 'Cà rốt', color: 'Cam', hex: '#E2702A', method: 'ep', why: 'Nhờ chất beta-carotene.', note: 'Mỗi giống một sắc cam.' }
            ] },
          { id: 'sap-xep-bi-mat', kind: 'ngan', type: 'order', title: 'Sắp xếp bí mật', icon: 'b-cards', pts: 10, count: 3,
            desc: 'Xếp đúng thứ tự!',
            sets: [
              { name: 'Bút sáp vàng từ nghệ', art: 'ing-nghe', steps: ['Rửa sạch củ nghệ', 'Cạo vỏ, giã nhỏ', 'Lọc lấy nước vàng', 'Làm khô thành bột màu', 'Trộn vào sáp ấm (người lớn)', 'Đổ khuôn, chờ nguội'] },
              { name: 'Bút sáp đỏ hồng từ củ dền', art: 'ing-den', steps: ['Rửa sạch củ dền', 'Gọt vỏ, bào nhỏ', 'Ép lấy nước đỏ', 'Sấy thành bột màu', 'Trộn vào sáp ấm (người lớn)', 'Đổ khuôn, chờ nguội'] },
              { name: 'Bút sáp xanh từ lá dứa', art: 'ing-la-dua', steps: ['Hái lá, rửa sạch', 'Cắt nhỏ lá', 'Xay và lọc nước xanh', 'Làm khô thành bột', 'Trộn vào sáp ấm (người lớn)', 'Đổ khuôn, chờ nguội'] },
              { name: 'Bút sáp đen từ than tre', art: 'ing-than', steps: ['Chọn tre khô, sạch', 'Nung thành than (người lớn)', 'Nghiền than thành bột', 'Rây lấy bột mịn', 'Trộn vào sáp ấm (người lớn)', 'Đổ khuôn, chờ nguội'] }
            ] },
          { id: 'nha-khoa-hoc', kind: 'tuduy', type: 'hero', title: 'Nhà khoa học nhí', icon: 'b-beaker', pts: 10, count: 6,
            desc: 'Giải tình huống!',
            questions: [
              mc('Vắt chanh vào nước đậu biếc?', ['Nước hóa tím', 'Nước vẫn y nguyên', 'Nước hóa vàng'], 'Chanh có vị chua, làm chất anthocyanin đổi sang tím.', { art: 'ing-dau-biec' }),
              mc('Tranh củ dền phơi nắng lâu?', ['Màu nhạt dần', 'Màu đậm thêm', 'Tranh phát sáng'], 'Màu thực vật dễ phai khi gặp nắng. Nên cất tranh nơi mát.', { art: 'ing-den' }),
              mc('Sao hai củ cà rốt khác màu?', ['Mỗi củ có lượng chất màu khác nhau', 'Một củ bị làm phép', 'Vì cái đĩa khác nhau'], 'Giống cây, đất, nắng và độ chín làm lượng chất màu khác nhau.', { art: 'ing-ca-rot' }),
              mc('Làm sao có màu xanh lá?', ['Tô chồng hai màu lên nhau', 'Tô thật mạnh màu vàng', 'Đành chịu thôi'], 'Vàng chồng xanh dương cho ra xanh lá.', { art: 'leaf' }),
              mc('Bút sáp rau củ có ăn được?', ['Không, bút để vẽ', 'Ăn được như rau', 'Ăn một chút cũng được'], 'Bút sáp có sáp và được làm để vẽ, không phải thức ăn.', { art: 'b-crayon' }),
              mc('Vỏ rau củ thừa làm gì?', ['Ủ làm phân bón', 'Đổ xuống cống', 'Gói nilon vứt ra đường'], 'Vỏ rau củ là rác hữu cơ, ủ thành phân nuôi cây.', { art: 'raucu' }),
              mc('Nghệ gặp xà phòng hóa đỏ. Vì sao?', ['Chất curcumin đổi màu khi gặp xà phòng', 'Xà phòng có sơn đỏ', 'Tay bé bị nóng'], 'Một số chất màu tự nhiên đổi màu khi môi trường thay đổi.', { art: 'ing-nghe' }),
              mc('Hộp màu đã trống. Làm gì?', ['Dùng lại đựng đồ hoặc tái chế giấy', 'Ném xuống sông', 'Đốt ở sân'], 'Dùng lại trước, hỏng rồi thì bỏ thùng giấy để tái chế.', { art: 'k-box' })
            ] }
        ],
        challenge: { id: 'cong-thuc-mau-sap', kind: 'cuoi', type: 'crayonlab', title: 'Công thức màu sáp của bé', icon: 'b-crayon', pts: 10,
          desc: 'Tạo cây sáp của bé!' }
      },

      /* ================= VÙNG 3 ================= */
      {
        id: 'tai-che', name: 'Thành phố tái chế', color: 'ca-rot', place: 'Nhà máy tái chế',
        char: 'robo', charName: 'Rô-bốt Tái Chế', charRole: 'Kỹ sư tái chế',
        short: 'Thành phố nơi rác được phân loại đúng cách và biến thành đồ dùng mới.',
        learn: ['Phân loại giấy, nhựa, kim loại, hữu cơ', 'Quy trình tái chế', 'Tái sử dụng và giảm rác'],
        hello: 'Bíp bíp! Chào bé! Mình là Rô-bốt Tái Chế. Cùng làm sạch thành phố nhé!',
        story: ['Rác lộn xộn, nhà máy dừng chạy!', 'Bé giúp Rô-bốt nhé!'],
        badge: { name: 'Chiến binh tái chế', icon: 'b-recycle' },
        lessons: [
          { id: 'tc1', title: 'Rác là gì?', vis: ['chainhua', 'vochuoi', 'bao', 'lon'],
            text: 'Rác là thứ ta bỏ đi.',
            quiz: mc('Ăn chuối xong, thứ nào là rác?', ['Vỏ chuối', 'Cái đĩa sạch'], 'Vỏ chuối ăn xong là rác.', { pics: ['vochuoi', 'b-bin'] }) },
          { id: 'tc2', title: 'Bỏ rác vào đúng thùng', vis: 'bins',
            text: 'Mỗi loại rác một thùng.',
            quiz: mc('Bé cầm chai rỗng giữa sân. Làm gì?', ['Bỏ vào thùng', 'Để dưới gốc cây'], 'Bỏ đúng thùng mới tái chế được.', { pics: ['b-bin', 'tree'] }) },
          { id: 'tc3', title: 'Giấy, nhựa và kim loại', vis: ['carton', 'chainhua', 'lon'],
            text: 'Giấy, nhựa, kim loại: sạch và khô thì tái chế.',
            quiz: mc('Rô-bốt cần kim loại. Đưa món nào?', ['Lon nước', 'Hộp giấy', 'Chai nhựa'], 'Lon nước làm bằng kim loại.', { pics: ['lon', 'carton', 'chainhua'] }) },
          { id: 'tc4', title: 'Rác hữu cơ', vis: ['vochuoi', 'votrung', 'lakho', 'raucu'],
            text: 'Vỏ rau quả ủ thành phân cho cây.',
            quiz: mc('Món nào nuôi được cây?', ['Vỏ chuối', 'Nắp chai', 'Lon nước'], 'Vỏ chuối là rác hữu cơ.', { pics: ['vochuoi', 'nap', 'lon'] }) },
          { id: 'tc5', title: 'Rác được tái chế thế nào?', vis: 'process',
            text: 'Thu gom → làm sạch → thành đồ mới.',
            quiz: mc('Muốn chai cũ thành đồ mới. Việc đầu tiên?', ['Gom chai lại', 'May áo ngay'], 'Phải thu gom trước.', { pics: ['chainhua', 'p-bag'] }) },
          { id: 'tc6', title: 'Dùng lại đồ cũ', vis: ['loigiay', 'arrow', 'p-penholder'],
            text: 'Đồ cũ có thể dùng lại.',
            link: { href: '#thu-thach', label: 'Xem đồ tái chế tự làm' },
            quiz: mc('Bé cần chậu ươm hạt. Lấy gì?', ['Hộp sữa chua sạch', 'Vỏ chuối'], 'Hộp sữa chua làm chậu rất tốt.', { pics: ['hopsua', 'vochuoi'] }) },
          { id: 'tc7', title: 'Bớt rác đi nhé', vis: ['k-bag', 'p-bag', 'drop'],
            text: 'Mang túi vải, bình nước: bớt rác.',
            quiz: mc('Đi chợ với mẹ. Bé mang gì?', ['Túi vải', 'Túi nilon mới'], 'Túi vải dùng được nhiều lần.', { pics: ['k-bag', 'bag'] }) }
        ],
        games: [
          { id: 'doi-quan-tai-che', kind: 'ngan', type: 'rush', title: 'Đội quân tái chế', icon: 'b-recycle', pts: 10, count: 14, seconds: 90,
            desc: 'Phân loại thật nhanh!' },
          { id: 'tai-su-dung', kind: 'ngan', type: 'reuse', title: 'Tìm đồ vật tái sử dụng', icon: 'p-penholder', pts: 10,
            desc: 'Tìm đồ dùng lại!',
            rounds: [
              { title: 'Trong bếp', items: [{ art: 'hopsua', name: 'Hộp sữa chua sạch', to: 'p-sprout', use: 'Thành chậu ươm mầm.' }, { art: 'chainhua', name: 'Chai nhựa sạch', to: 'p-pot', use: 'Cắt đôi thành chậu cây (người lớn cắt).' }, { art: 'vochuoi', name: 'Vỏ chuối', no: 'Vỏ chuối để ủ phân, không làm đồ dùng.' }, { art: 'votrung', name: 'Vỏ trứng bẩn', no: 'Vỏ trứng vụn bỏ vào rác hữu cơ.' }, { art: 'khanban', name: 'Khăn giấy bẩn', no: 'Giấy bẩn không dùng lại được.' }, { art: 'loitao', name: 'Lõi táo', no: 'Lõi táo là rác hữu cơ.' }] },
              { title: 'Góc học tập', items: [{ art: 'loigiay', name: 'Lõi giấy', to: 'p-penholder', use: 'Thành ống cắm bút.' }, { art: 'carton', name: 'Hộp carton', to: 'p-car', use: 'Thành ô tô đồ chơi.' }, { art: 'vaivun', name: 'Vải vụn', to: 'p-bag', use: 'May thành túi vải.' }, { art: 'lakho', name: 'Lá khô', no: 'Lá khô có thể làm tranh, rồi ủ phân. Vòng này mình tìm đồ dùng nhé.' }, { art: 'vochuoi', name: 'Vỏ chuối', no: 'Vỏ chuối hỏng nhanh, đem ủ phân.' }, { art: 'raucu', name: 'Rau thừa', no: 'Rau thừa là rác hữu cơ.' }] },
              { title: 'Ngoài sân', items: [{ art: 'lon', name: 'Lon nhôm sạch', to: 'p-phone', use: 'Làm điện thoại dây đồ chơi.' }, { art: 'nap', name: 'Nắp chai', to: 'p-car', use: 'Làm bánh xe đồ chơi.' }, { art: 'day', name: 'Sợi dây', to: 'p-bag', use: 'Làm quai túi.' }, { art: 'loitao', name: 'Lõi táo', no: 'Lõi táo đem ủ phân.' }, { art: 'khanban', name: 'Khăn giấy bẩn', no: 'Khăn bẩn bỏ vào thùng rác.' }, { art: 'votrung', name: 'Vỏ trứng', no: 'Vỏ trứng là rác hữu cơ.' }] }
            ] },
          { id: 'giai-cuu-thanh-pho', kind: 'tuduy', type: 'choice', title: 'Giải cứu thành phố', icon: 'factory', pts: 10, count: 4,
            desc: 'Bé sẽ chọn gì?',
            scenes: [
              { art: 'chainhua', q: 'Bi định vứt chai nước.', options: [{ t: 'Rửa sạch, bỏ vào thùng tái chế', ok: true, then: 'Chai đến nhà máy và thành đồ mới.' }, { t: 'Vứt xuống sông cho nhanh', then: 'Chai trôi ra biển, cá và rùa có thể mắc phải.' }, { t: 'Đốt chai đi', then: 'Nhựa cháy tạo khói độc, cả phố khó thở.' }] },
              { art: 'bao', q: 'Giấy mới viết một mặt.', options: [{ t: 'Dùng mặt còn lại để vẽ nháp', ok: true, then: 'Tiết kiệm giấy là giữ lại thêm cây xanh.' }, { t: 'Vò lại ném đi hết', then: 'Phải chặt thêm cây để làm giấy mới.' }, { t: 'Trộn chung với rác thức ăn', then: 'Giấy bị bẩn, không tái chế được nữa.' }] },
              { art: 'vochuoi', q: 'Chợ đầy vỏ rau củ.', options: [{ t: 'Gom riêng để ủ phân', ok: true, then: 'Phân ủ giúp vườn hoa thành phố tươi tốt.' }, { t: 'Bỏ chung với lon và chai', then: 'Rác tái chế bị bẩn và bốc mùi.' }, { t: 'Đổ xuống miệng cống', then: 'Cống tắc, mưa xuống là phố ngập.' }] },
              { art: 'k-bag', q: 'Cô bán hàng đưa túi nilon.', options: [{ t: 'Đưa túi vải mang theo', ok: true, then: 'Thành phố bớt đi nhiều túi nilon.' }, { t: 'Xin thêm vài túi nữa', then: 'Túi nilon dùng một lúc nhưng rất lâu mới phân hủy.' }, { t: 'Lấy rồi thả cho gió bay', then: 'Túi mắc lên cây, làm tắc cống.' }] },
              { art: 'lon', q: 'Thùng đầy, tay còn lon rỗng.', options: [{ t: 'Giữ lại, tìm thùng khác để bỏ', ok: true, then: 'Công viên vẫn sạch cho mọi người chơi.' }, { t: 'Đặt bừa dưới ghế đá', then: 'Lon đọng nước, muỗi đến đẻ trứng.' }, { t: 'Đá lon ra đường', then: 'Người đi đường có thể vấp ngã.' }] }
            ] }
        ],
        challenge: { id: 'xay-thanh-pho', kind: 'cuoi', type: 'boss', title: 'Xây dựng thành phố xanh', icon: 'factory', pts: 10, scene: 'tai-che', boss: 'Quái Rác',
          desc: 'Đuổi Quái Rác!',
          stages: [
            { type: 'pick', title: 'Chặng 1: Cái gì làm thành phố bẩn?', hint: 'Chạm vào TẤT CẢ thủ phạm.', items: [{ art: 'bag', name: 'Túi nilon vứt bừa', ok: true }, { art: 'factory', name: 'Khói bụi', ok: true }, { art: 'chainhua', name: 'Chai nhựa dưới cống', ok: true }, { art: 'tree', name: 'Cây xanh', ok: false, why: 'Cây giúp không khí trong lành.' }, { art: 'bird', name: 'Chim hót', ok: false, why: 'Chim không làm bẩn thành phố.' }, { art: 'k-bag', name: 'Túi vải', ok: false, why: 'Túi vải giúp bớt rác.' }] },
            { type: 'quiz', title: 'Chặng 2: Chọn giải pháp', list: [mc('Phố nhiều rác. Làm gì?', ['Đặt thùng phân loại và bỏ đúng thùng', 'Quét rác xuống cống', 'Che rác bằng tấm bạt'], 'Phân loại từ đầu thì rác được tái chế thay vì nằm trên đường.'), mc('Phố nóng và khói. Làm gì?', ['Trồng thêm cây, đi bộ khi đường gần', 'Đốt lá khô', 'Chặt cây cho thoáng'], 'Cây cho bóng mát. Đi bộ không tạo khói.')] },
            { type: 'build', title: 'Chặng 3: Xây thành phố xanh', hint: 'Chọn đúng 4 thứ làm thành phố xanh hơn.', need: 4, items: [{ art: 'tree', name: 'Hàng cây', ok: true }, { art: 'b-bin', name: 'Thùng phân loại', ok: true }, { art: 'flower', name: 'Vườn hoa', ok: true }, { art: 'sun', name: 'Đèn năng lượng mặt trời', ok: true }, { art: 'bag', name: 'Quầy phát túi nilon', ok: false, why: 'Sẽ có thêm nhiều rác nilon.' }, { art: 'coal', name: 'Bãi đốt rác', ok: false, why: 'Đốt rác tạo khói độc.' }] }
          ] }
      },

      /* ================= VÙNG 4 ================= */
      {
        id: 'hanh-tinh', name: 'Hành tinh xanh', color: 'dau-biec', place: 'Trái Đất',
        char: 'earth', charName: 'Bạn Trái Đất', charRole: 'Người bảo vệ hành tinh',
        short: 'Khám phá rừng, biển, động vật và cách bảo vệ ngôi nhà chung Trái Đất.',
        learn: ['Cây xanh, động vật, hệ sinh thái', 'Nguồn nước và ô nhiễm', 'Tiết kiệm năng lượng'],
        hello: 'Chào bé! Mình là Trái Đất. Cùng mình làm cho hành tinh xanh hơn nhé!',
        story: ['Biển có rác, rừng thiếu cây.', 'Bé cứu Trái Đất nhé!'],
        badge: { name: 'Người bạn thiên nhiên', icon: 'earth' },
        lessons: [
          { id: 'ht1', title: 'Trái Đất của mình', vis: ['earth'],
            text: 'Trái Đất là nhà chung.',
            quiz: mc('Ai cũng sống ở đâu?', ['Trái Đất', 'Mặt Trời'], 'Trái Đất là nhà của chúng ta.', { pics: ['earth', 'sun'] }) },
          { id: 'ht2', title: 'Cây xanh rất quý', vis: ['tree', 'sun', 'drop'],
            text: 'Cây cho bóng mát và không khí sạch.',
            quiz: mc('Trưa nắng quá! Bé đứng đâu cho mát?', ['Dưới bóng cây', 'Cạnh ống khói'], 'Cây cho bóng mát.', { pics: ['tree', 'factory'] }) },
          { id: 'ht3', title: 'Rừng, biển và ao hồ', vis: 'ecos',
            text: 'Rừng, biển, ao là nhà của nhiều bạn.',
            quiz: mc('Bạn rùa biển lạc rồi. Đưa về đâu?', ['Biển', 'Rừng cây'], 'Rùa biển sống ở biển.', { pics: ['wave', 'tree'] }) },
          { id: 'ht4', title: 'Con vật sống ở đâu?', vis: ['fish', 'bird', 'rabbit'],
            text: 'Cá ở nước. Chim ở cây. Thỏ ở đất.',
            quiz: mc('Bạn nào cần ở dưới nước?', ['Cá', 'Chim', 'Thỏ'], 'Cá thở dưới nước.', { pics: ['fish', 'bird', 'rabbit'] }) },
          { id: 'ht5', title: 'Rác làm bẩn môi trường', vis: ['factory', 'bag', 'chainhua'],
            text: 'Rác và khói làm môi trường bẩn.',
            quiz: mc('Bạn định vứt túi xuống sông. Bé bảo gì?', ['Bỏ vào thùng rác', 'Cứ vứt đi'], 'Rác làm bẩn nước, hại cá.', { pics: ['b-bin', 'wave'] }) },
          { id: 'ht6', title: 'Tiết kiệm nước', vis: ['drop', 'wave', 'fish'],
            text: 'Nước sạch rất quý.',
            quiz: mc('Đang đánh răng, vòi vẫn chảy. Làm gì?', ['Khóa vòi', 'Mặc kệ'], 'Khóa vòi để tiết kiệm nước.', { pics: ['drop', 'wave'] }) },
          { id: 'ht7', title: 'Tiết kiệm điện', vis: ['bulb', 'sun'],
            text: 'Ra khỏi phòng nhớ tắt điện.',
            quiz: mc('Trời sáng, phòng không ai, đèn còn bật. Làm gì?', ['Tắt đèn', 'Bật thêm đèn'], 'Tắt đèn là tiết kiệm điện.', { pics: ['bulb', 'sun'] }) },
          { id: 'ht8', title: 'Việc tốt cho Trái Đất', vis: ['sprout', 'k-bag', 'b-recycle'],
            text: 'Việc nhỏ cũng giúp Trái Đất.',
            link: { href: '#thu-thach', label: 'Xem thử thách xanh ở nhà' },
            quiz: mc('Cuối tuần, việc nào giúp Trái Đất?', ['Trồng một cây', 'Bẻ cành hoa'], 'Trồng cây giúp Trái Đất xanh.', { pics: ['sprout', 'flower'] }) }
        ],
        games: [
          { id: 'giai-cuu-hanh-tinh', kind: 'ngan', type: 'ocean', title: 'Giải cứu hành tinh', icon: 'turtle', pts: 10, trashCount: 7,
            desc: 'Cứu biển xanh!',
            trash: [
              { art: 'chainhua', name: 'Chai nhựa', fact: 'Chai nhựa có thể trôi trên biển rất nhiều năm.' }, { art: 'bag', name: 'Túi nilon', fact: 'Rùa dễ nhầm túi nilon với sứa.' }, { art: 'lon', name: 'Lon nước', fact: 'Lon nhôm tái chế được nhiều lần.' },
              { art: 'hopsua', name: 'Hộp nhựa', fact: 'Hộp nhựa vỡ thành mảnh rất nhỏ.' }, { art: 'nap', name: 'Nắp chai', fact: 'Chim biển có thể tưởng nắp chai là thức ăn.' }, { art: 'daugoi', name: 'Chai dầu gội', fact: 'Dùng chai to, đổ thêm lại thì bớt rác.' }, { art: 'carton', name: 'Hộp giấy', fact: 'Giấy bẩn và ướt rất khó tái chế.' }
            ],
            animals: [{ art: 'turtle', name: 'Rùa biển', trapped: true }, { art: 'fish', name: 'Cá nhỏ', trapped: true }, { art: 'crab', name: 'Bạn cua', trapped: false }, { art: 'jelly', name: 'Bạn sứa', trapped: false }] },
          { id: 'bao-ve-dong-vat', kind: 'ngan', type: 'forest', title: 'Bảo vệ động vật', icon: 'rabbit', pts: 10,
            desc: 'Đưa bạn về nhà!',
            homes: { dat: 'Mặt đất', nuoc: 'Ao nước', troi: 'Bầu trời' },
            items: [
              { art: 'rabbit', name: 'Thỏ', home: 'dat', why: 'Thỏ chạy nhảy và đào hang dưới đất.' }, { art: 'fish', name: 'Cá', home: 'nuoc', why: 'Cá thở bằng mang, phải ở trong nước.' },
              { art: 'frog', name: 'Ếch', home: 'nuoc', why: 'Ếch đẻ trứng dưới nước.' }, { art: 'turtle', name: 'Rùa', home: 'nuoc', why: 'Rùa này sống ở ao, thích bơi lội.' },
              { art: 'bird', name: 'Chim', home: 'troi', why: 'Chim bay lượn và làm tổ trên cao.' }, { art: 'butterfly', name: 'Bướm', home: 'troi', why: 'Bướm bay đi tìm hoa.' },
              { art: 'bee', name: 'Ong', home: 'troi', why: 'Ong bay đi hút mật, giúp hoa kết quả.' }, { art: 'mushroom', name: 'Cây nấm', home: 'dat', why: 'Nấm mọc trên đất ẩm.' }
            ],
            slots: [{ home: 'troi', x: 22, y: 18 }, { home: 'troi', x: 50, y: 12 }, { home: 'troi', x: 78, y: 22 }, { home: 'dat', x: 14, y: 68 }, { home: 'dat', x: 38, y: 78 }, { home: 'nuoc', x: 64, y: 70 }, { home: 'nuoc', x: 86, y: 74 }, { home: 'nuoc', x: 74, y: 88 }] },
          { id: 'song-xanh', kind: 'tuduy', type: 'memory', title: 'Thử thách sống xanh', icon: 'b-cards', pts: 10, count: 6,
            desc: 'Lật thẻ, tìm cặp!',
            cards: [
              { art: 'drop', name: 'Tiết kiệm nước', info: 'Khóa vòi khi đánh răng giúp tiết kiệm nhiều nước sạch.', q: 'Đang xoa xà phòng thì vòi nước nên...', a: ['Khóa lại', 'Mở to'] },
              { art: 'bulb', name: 'Tiết kiệm điện', info: 'Tắt đèn, tắt quạt khi ra khỏi phòng.', q: 'Phòng không có ai thì đèn nên...', a: ['Tắt', 'Bật'] },
              { art: 'tree', name: 'Trồng cây', info: 'Cây hút khí carbonic và thải ra khí oxy.', q: 'Cây xanh giúp không khí...', a: ['Trong lành hơn', 'Nhiều khói hơn'] },
              { art: 'k-bag', name: 'Túi vải', info: 'Một túi vải có thể dùng đi dùng lại rất lâu.', q: 'Đi chợ nên mang...', a: ['Túi vải', 'Không mang gì, xin túi nilon'] },
              { art: 'b-bin', name: 'Phân loại rác', info: 'Rác sạch, khô và đúng loại dễ được tái chế.', q: 'Vỏ chuối bỏ vào thùng...', a: ['Hữu cơ', 'Nhựa'] },
              { art: 'turtle', name: 'Giữ biển sạch', info: 'Rác trên đường có thể theo mưa trôi ra biển.', q: 'Đi biển, rác của mình thì...', a: ['Mang về bỏ thùng', 'Chôn trong cát'] },
              { art: 'bee', name: 'Bảo vệ ong', info: 'Ong thụ phấn giúp nhiều loài cây kết quả.', q: 'Thấy tổ ong ngoài vườn, bé nên...', a: ['Tránh xa và báo người lớn', 'Chọc cho vỡ'] }
            ] }
        ],
        challenge: { id: 'kien-tao-trai-dat', kind: 'cuoi', type: 'boss', title: 'Nhà kiến tạo Trái Đất', icon: 'earth', pts: 10, scene: 'hanh-tinh', boss: 'Quái Ô Nhiễm',
          desc: 'Đánh bại Quái Ô Nhiễm!',
          stages: [
            { type: 'pick', title: 'Chặng 1: Nhận diện nguyên nhân', hint: 'Chạm vào TẤT CẢ nguyên nhân gây ô nhiễm.', items: [{ art: 'factory', name: 'Khói thải', ok: true }, { art: 'chainhua', name: 'Rác nhựa', ok: true }, { art: 'daugoi', name: 'Nước xà phòng đổ xuống suối', ok: true }, { art: 'cloudrain', name: 'Mưa sạch', ok: false, why: 'Mưa cho cây nước uống.' }, { art: 'butterfly', name: 'Bướm bay', ok: false, why: 'Bướm giúp hoa thụ phấn.' }, { art: 'seed', name: 'Hạt giống', ok: false, why: 'Hạt giống sẽ thành cây xanh.' }] },
            { type: 'sort', title: 'Chặng 2: Dọn những vật gây hại', hint: 'Mỗi món: gây hại hay có ích cho rừng?', items: [{ art: 'bag', name: 'Túi nilon', ok: false }, { art: 'lakho', name: 'Lá khô', ok: true }, { art: 'lon', name: 'Lon rỉ', ok: false }, { art: 'bee', name: 'Đàn ong', ok: true }, { art: 'nap', name: 'Nắp nhựa', ok: false }, { art: 'sprout', name: 'Cây non', ok: true }] },
            { type: 'quiz', title: 'Chặng 3: Chọn giải pháp', list: [mc('Suối bị đổ rác. Làm gì?', ['Báo người lớn, cùng dọn và đặt thùng rác', 'Lấp suối đi', 'Mặc kệ, mưa sẽ cuốn'], 'Mưa chỉ đưa rác đi chỗ khác. Phải dọn và ngăn rác mới.'), mc('Cắm trại xong, làm gì?', ['Nhờ người lớn dập lửa, mang rác về', 'Để lửa cháy tiếp', 'Giấu rác trong bụi'], 'Lửa còn lại có thể gây cháy rừng.')] },
            { type: 'build', title: 'Chặng 4: Khôi phục khu rừng', hint: 'Chọn đúng 4 thứ giúp rừng sống lại.', need: 4, items: [{ art: 'tree', name: 'Trồng cây', ok: true }, { art: 'flower', name: 'Gieo hoa', ok: true }, { art: 'drop', name: 'Suối sạch', ok: true }, { art: 'bird', name: 'Tổ chim', ok: true }, { art: 'factory', name: 'Nhà máy xả khói', ok: false, why: 'Khói làm rừng ốm.' }, { art: 'bag', name: 'Bãi rác', ok: false, why: 'Rác làm đất và nước bẩn.' }] }
          ] }
      }
    ],

    /* Vật phẩm mở khóa khi chơi (không mua bằng tiền).
       rule.t: free | stars (n) | level (n) | badge (zone) | badges (n) | game (id, stars?) | title | xp (n) */
    rewards: [
      { id: 'nv-mam', kind: 'char', art: 'mam', name: 'Nhân vật Mầm Xanh', rule: { t: 'badge', zone: 'sac-mau' } },
      { id: 'nv-eco', kind: 'char', art: 'eco', name: 'Nhân vật Giáo sư ECO', rule: { t: 'badge', zone: 'phep-thuat' } },
      { id: 'nv-robo', kind: 'char', art: 'robo', name: 'Nhân vật Rô-bốt Tái Chế', rule: { t: 'badge', zone: 'tai-che' } },
      { id: 'nv-earth', kind: 'char', art: 'earth', name: 'Nhân vật Bạn Trái Đất', rule: { t: 'badge', zone: 'hanh-tinh' } },
      { id: 'nv-hero', kind: 'char', art: 'hero', name: 'Bé Sáp siêu anh hùng', rule: { t: 'game', id: 'kien-tao-trai-dat', stars: 3 } },
      { id: 'khung-la', kind: 'frame', art: 'leaf', name: 'Khung lá xanh', rule: { t: 'stars', n: 6 } },
      { id: 'khung-sao', kind: 'frame', art: 'b-star', name: 'Khung ngôi sao', rule: { t: 'stars', n: 20 } },
      { id: 'khung-cau-vong', kind: 'frame', art: 'b-rainbow', name: 'Khung cầu vồng', rule: { t: 'level', n: 3 } },
      { id: 'khung-vang', kind: 'frame', art: 'i-passport', name: 'Khung vàng Nhà khám phá', rule: { t: 'title' } },
      { id: 'ho-chieu-bien', kind: 'theme', art: 'wave', name: 'Phiếu bé ngoan Biển xanh', rule: { t: 'level', n: 2 } },
      { id: 'ho-chieu-rung', kind: 'theme', art: 'tree', name: 'Phiếu bé ngoan Rừng xanh', rule: { t: 'badges', n: 2 } },
      { id: 'ho-chieu-cau-vong', kind: 'theme', art: 'b-rainbow', name: 'Phiếu bé ngoan Cầu vồng', rule: { t: 'level', n: 4 } },
      { id: 'deco-cau-vong', kind: 'deco', art: 'b-rainbow', name: 'Cầu vồng trên bản đồ', rule: { t: 'game', id: 'truy-tim-sac-mau' } },
      { id: 'deco-khinh-khi-cau', kind: 'deco', art: 'b-star', name: 'Khinh khí cầu trên bản đồ', rule: { t: 'stars', n: 12 } },
      { id: 'deco-coi-xay-gio', kind: 'deco', art: 'factory', name: 'Cối xay gió trên bản đồ', rule: { t: 'game', id: 'doi-quan-tai-che' } },
      { id: 'deco-thuyen', kind: 'deco', art: 'boat', name: 'Thuyền buồm trên bản đồ', rule: { t: 'game', id: 'giai-cuu-hanh-tinh' } },
      { id: 'deco-dan-chim', kind: 'deco', art: 'bird', name: 'Đàn chim trên bản đồ', rule: { t: 'game', id: 'bao-ve-dong-vat' } }
    ]
  };
})();
