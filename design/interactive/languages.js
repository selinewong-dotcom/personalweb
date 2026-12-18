// English stays in the HTML so the portfolio also reads without JavaScript.
// Each entry pairs written Mandarin (Simplified Chinese) with Indonesian.
const i18n = (() => {
  const copy = {
    'I speak English, Mandarin and Indonesian.': ['我会说英语、普通话和印尼语。','Aku bisa berbahasa Inggris, Mandarin, dan Indonesia.'],
    'i speak': ['我会说','aku bisa berbahasa'],
    'Skip to sections': ['跳到目录','Lewati ke daftar isi'],
    'move to explore ↓ scroll': ['移动鼠标探索 ↓ 向下滚动','gerakkan kursor ↓ gulir'],
    'Open piano scores and performances': ['查看琴谱和演奏视频','Buka partitur dan pertunjukan piano'],
    'I played the Sydney Opera House.': ['我在悉尼歌剧院演奏过钢琴。','Aku pernah bermain piano di Sydney Opera House.'],
    'I led Durham Women in Tech.': ['我曾担任 Durham Women in Tech 主席。','Aku pernah memimpin Durham Women in Tech.'],
    'Can the shape of a face give away a deepfake?': ['看脸部轮廓，能识破 AI 换脸吗？','Bisakah bentuk wajah mengungkap deepfake?'],
    'Explore a side of Seline': ['认识不同的我','Kenali sisi lain Seline'],
    'concert pianist': ['钢琴演奏家','pianis konser'],
    'duwit president': ['DUWiT 主席','ketua DUWiT'],
    'researcher': ['研究者','peneliti'],
    'Portfolio sections': ['作品集目录','Daftar isi portofolio'],
    'JOURNEY': ['我的足迹','PERJALANAN'],
    'MY WORK': ['我的作品','KARYAKU'],
    'TOOLBOX': ['工具箱','PERALATAN'],
    'Ages 8–13': ['8 至 13 岁','Usia 8–13 tahun'],
    'STEM Olympiads and competitions': ['参加 STEM 奥林匹克竞赛和其他比赛','Ikut olimpiade dan kompetisi STEM'],
    'Piano ↗': ['钢琴 ↗','Piano ↗'],
    'STEM fair projects': ['为科技展做项目','Proyek pameran STEM'],
    'Deepfake detection': ['识别 AI 换脸','Deteksi deepfake'],
    'Watch the face. Turn it sideways.': ['看看这张脸，再转到侧面看看。','Perhatikan wajahnya, lalu putar ke samping.'],
    'More of my work ↗': ['更多作品 ↗','Karya lainnya ↗'],
    'Play the board ↗': ['玩桌游 ↗','Main gim papan ↗'],
    'Things I build with': ['我常用的工具','Alat yang kupakai'],
    'Rust, Python, SQLite and C': ['Rust、Python、SQLite 和 C','Rust, Python, SQLite, dan C'],
    'See them in action ↗': ['看看我怎么用 ↗','Lihat cara kerjanya ↗'],

    // Board
    'Seline · Dotcom Square': ['Seline · Dotcom 广场','Seline · Alun-Alun Dotcom'],
    'Places': ['地点','Tempat'],
    'Sydney Opera House': ['悉尼歌剧院','Sydney Opera House'],
    'DUWiT president': ['DUWiT 主席','Ketua DUWiT'],
    'Computer science': ['计算机科学','Ilmu komputer'],
    'Fundraising': ['筹款','Penggalangan dana'],
    'Close': ['关闭','Tutup'],
    'I performed here as a concert pianist. Play a note.': ['我曾在这里演奏钢琴。你也来弹个音吧。','Aku pernah tampil di sini sebagai pianis konser. Coba tekan satu tuts.'],
    'Play': ['弹奏','Mainkan'],
    'As president of Durham Women in Tech, I worked with Jane Street and Accenture on sponsorship. Event turnout grew by 35%.': ['担任 Durham Women in Tech 主席时，我和 Jane Street、埃森哲洽谈赞助。活动参与人数增加了 35%。','Saat memimpin Durham Women in Tech, aku bekerja sama dengan Jane Street dan Accenture untuk mendapat sponsor. Jumlah peserta acara naik 35%.'],
    'Explore my deepfake detection research ↗': ['了解我的 AI 换脸检测研究 ↗','Lihat riset deteksi deepfake-ku ↗'],
    'Follow Raven’s first simulated trade.': ['跟着 Raven 做第一笔模拟交易。','Ikuti simulasi transaksi pertama Raven.'],
    'Make the first swap': ['第一次兑换','Tukar pertama kali'],
    'Make the second swap': ['第二次兑换','Tukar kedua kali'],
    'Make the last swap': ['最后一次兑换','Tukar terakhir kali'],
    'Replay · gain of 42 RED': ['再来一次 · 赚了 42 RED','Ulangi · untung 42 RED'],
    'I raised 5,000 for Durham University Women in Tech.': ['我为杜伦大学的 Women in Tech 社团筹集了 5,000。','Aku menggalang dana sebesar 5.000 untuk Durham University Women in Tech.'],

    // Research
    'Deepfake detection · seline.com': ['识别 AI 换脸 · seline.com','Deteksi deepfake · seline.com'],
    '← My work': ['← 我的作品','← Karyaku'],
    'deepfake detection': ['识别 AI 换脸','deteksi deepfake'],
    'A swapped face can look convincing in a single frame. For my dissertation, I asked whether its shape still made sense as the person moved.': ['单看一帧，换过的脸也能以假乱真。写毕业论文时，我想知道，人一动起来，这张脸的立体轮廓还自然吗？','Kalau hanya melihat satu gambar, wajah hasil manipulasi bisa terlihat asli. Dalam skripsiku, aku ingin tahu apakah bentuk wajahnya masih terlihat wajar ketika orang itu bergerak.'],
    'The face swap': ['换脸视频','Wajah hasil manipulasi'],
    'Silent excerpt from a face-swapped video': ['换脸视频片段（无声）','Cuplikan video tukar wajah tanpa suara'],
    'The same face in 3D': ['同一张脸的三维模型','Wajah yang sama dalam 3D'],
    'A rotatable line drawing of the face in the current video frame': ['可旋转的面部线框图，与视频画面同步','Gambar garis wajah yang bisa diputar dan mengikuti video'],
    'Play clip': ['播放','Putar'],
    'Pause clip': ['暂停','Jeda'],
    'Replay clip': ['重播','Putar ulang'],
    'Scrub the clip': ['拖动进度条','Geser waktu video'],
    'Turn the face': ['旋转脸部','Putar wajah'],
    'Play or scrub to see the two views move together. Turn the drawing to see how the nose, cheeks and chin sit at different depths.': ['播放视频或拖动进度条，两边的画面会同步变化。转动线框图，就能看出鼻子、脸颊和下巴的高低起伏。','Putar atau geser videonya untuk melihat kedua tampilan bergerak bersamaan. Putar gambarnya untuk melihat perbedaan kedalaman hidung, pipi, dan dagu.'],
    'Would the call change?': ['判断会变吗？','Apakah hasilnya berubah?'],
    'Choose what the detector gets to see.': ['选一下让模型看到哪些信息。','Pilih apa yang bisa dilihat oleh model.'],
    'Evidence available': ['可用信息','Informasi yang tersedia'],
    'Face in 2D': ['只看平面图像','Wajah 2D'],
    'Add 3D shape': ['加入三维轮廓','Tambah bentuk 3D'],
    'confidence the face is fake': ['模型判断这张脸是假的把握','tingkat keyakinan model bahwa wajah ini palsu'],
    'Illustrative scores. The model’s actual confidence for this public clip is unknown.': ['数字仅供演示。我们不知道模型对这段公开视频的实际判断有多大把握。','Angka ini hanya ilustrasi. Tingkat keyakinan model yang sebenarnya untuk video publik ini tidak diketahui.'],
    'In my research I looked at how a face appeared, how it moved and how its shape changed between frames. The drawing here was made from this public example to illustrate that last idea.': ['我研究了面部外观、动作，以及相邻画面之间脸部形状的变化。这张线框图取自这段公开视频，用来说明最后一点。','Aku meneliti tampilan wajah, gerakannya, dan perubahan bentuknya dari satu gambar ke gambar berikutnya. Gambar garis dari video publik ini menggambarkan poin terakhir.'],
    'Clip adapted from': ['视频改编自','Cuplikan diadaptasi dari'],
    'Face Swap by Msahique': ['Msahique 的《Face Swap》','Face Swap karya Msahique'],
    'The clip could not play. Try refreshing the page.': ['视频无法播放，请刷新页面。','Video gagal diputar. Coba muat ulang halaman.'],
    'The face drawing could not load. Refresh to try again.': ['面部线框图加载失败，请刷新页面。','Gambar wajah gagal dimuat. Coba muat ulang halaman.'],

    // Piano
    'Piano · Seline Wongso': ['钢琴 · Seline Wongso','Piano · Seline Wongso'],
    'Piano slides': ['钢琴页面导览','Bagian piano'],
    'Pieces I’ve played': ['我弹过的曲子','Karya yang pernah kumainkan'],
    'One piece, three pianists': ['一首曲子，三位钢琴家','Satu karya, tiga pianis'],
    'Also on repeat': ['最近还在循环听','Juga sering kuputar'],
    'piano': ['钢琴','piano'],
    'pieces I’ve played': ['我弹过的曲子','yang pernah kumainkan'],
    'Play Chopin’s Ballade No. 1': ['播放肖邦《第一叙事曲》','Putar Ballade No. 1 karya Chopin'],
    'First page of Chopin’s Ballade No. 1': ['肖邦《第一叙事曲》谱面首页','Halaman pertama Ballade No. 1 karya Chopin'],
    'Open score': ['打开琴谱','Buka partitur'],
    'Chopin': ['肖邦','Chopin'],
    'Ballade No. 1': ['第一叙事曲','Ballade No. 1'],
    'Frank Lévy · second theme': ['Frank Lévy · 第二主题','Frank Lévy · tema kedua'],
    'Play Khachaturian’s Toccata': ['播放哈恰图良《托卡塔》','Putar Toccata karya Khachaturian'],
    'First page of Khachaturian’s Toccata': ['哈恰图良《托卡塔》谱面首页','Halaman pertama Toccata karya Khachaturian'],
    'Khachaturian': ['哈恰图良','Khachaturian'],
    'Toccata': ['托卡塔','Toccata'],
    'Close performance': ['关闭演奏视频','Tutup pertunjukan'],
    'Play Liszt’s Liebestraum No. 3': ['播放李斯特《爱之梦》第三首','Putar Liebestraum No. 3 karya Liszt'],
    'First page of Liszt’s Liebestraum No. 3': ['李斯特《爱之梦》第三首谱面首页','Halaman pertama Liebestraum No. 3 karya Liszt'],
    'Liszt': ['李斯特','Liszt'],
    'Liebestraum No. 3': ['爱之梦 第三首','Liebestraum No. 3'],
    'Martha Goldstein · first cadenza': ['Martha Goldstein · 第一段华彩','Martha Goldstein · kadensa pertama'],
    'Hover sound': ['悬停试听','Suara saat kursor diarahkan'],
    'hover to listen': ['悬停试听','arahkan kursor untuk mendengarkan'],
    'sound off · tap to enable': ['已静音 · 点按开启','suara mati · ketuk untuk mengaktifkan'],
    'click to enable sound': ['点击开启声音','klik untuk menyalakan suara'],
    'tap a score to listen': ['轻点琴谱试听','ketuk partitur untuk mendengarkan'],
    'audio unavailable': ['暂时无法播放','audio tidak tersedia'],
    'press play on the video': ['点击视频播放','tekan putar di video'],
    'credits': ['来源','sumber'],
    'three pianists ↓': ['三位钢琴家 ↓','tiga pianis ↓'],
    'rach 2': ['拉二','rach 2'],
    'one piece, three pianists': ['一首曲子，三位钢琴家','satu karya, tiga pianis'],
    'I love hearing how differently three people play the same piece.': ['我喜欢听不同的钢琴家演绎同一首曲子。','Aku suka mendengar betapa berbedanya satu karya saat dimainkan oleh tiga pianis.'],
    'RACH 2 - YUJA WANG': ['拉二 - 王羽佳','RACH 2 - YUJA WANG'],
    'RACH 2 - ANNA FEDOROVA': ['拉二 - 安娜·费多洛娃','RACH 2 - ANNA FEDOROVA'],
    'Listen to Krystian Zimerman’s Rach 2 on YouTube': ['在 YouTube 听齐默尔曼演奏拉二','Dengarkan Rach 2 versi Krystian Zimerman di YouTube'],
    '♫ Krystian Zimerman ↗': ['♫ 克里斯蒂安·齐默尔曼 ↗','♫ Krystian Zimerman ↗'],
    'also on repeat ↓': ['最近还在循环听 ↓','juga sering kuputar ↓'],
    'repeat': ['循环','ulang'],
    'also on repeat': ['最近还在循环听','juga sering kuputar'],
    'RACH 3 - YUJA WANG': ['拉三 - 王羽佳','RACH 3 - YUJA WANG'],
    'RACH 3 - VALENTINA LISITSA': ['拉三 - 瓦伦蒂娜·李斯蒂莎','RACH 3 - VALENTINA LISITSA'],
    'LISZT SONATA - FRANCESCO PIEMONTESI': ['李斯特奏鸣曲 - 弗朗切斯科·皮埃蒙特西','SONATA LISZT - FRANCESCO PIEMONTESI'],
    'TCHAIKOVSKY 1 - MARTHA ARGERICH': ['柴一 - 玛尔塔·阿格里奇','TCHAIKOVSKY 1 - MARTHA ARGERICH'],
    'back to the scores ↑': ['回到琴谱 ↑','kembali ke partitur ↑'],
    'Credits': ['来源','Sumber'],
    'Close credits': ['关闭来源','Tutup sumber'],
    'Sheet music': ['琴谱','Partitur'],
    'Piano recordings': ['钢琴录音','Rekaman piano'],
    'Chopin · Frank Lévy': ['肖邦 · Frank Lévy','Chopin · Frank Lévy'],
    'Khachaturian · Ruben Yessayan': ['哈恰图良 · Ruben Yessayan','Khachaturian · Ruben Yessayan'],
    'Liszt · Martha Goldstein': ['李斯特 · Martha Goldstein','Liszt · Martha Goldstein'],
    'The Chopin and Liszt excerpts were trimmed, levelled and faded. Each retains its original licence.': ['肖邦和李斯特的录音片段经过剪辑、音量调整和淡入淡出处理，沿用各自的原许可协议。','Cuplikan Chopin dan Liszt telah dipotong, disesuaikan volumenya, serta diberi efek masuk dan keluar perlahan. Lisensi asli masing-masing tetap berlaku.'],
    'Watch on YouTube ↗': ['在 YouTube 观看 ↗','Tonton di YouTube ↗'],

    // Work and toolbox
    'Concert pianist at the Sydney Opera House, Durham Women in Tech president and computer science graduate. Seline’s corner of the internet.': ['这是 Seline 的个人网站。我在悉尼歌剧院演奏过钢琴，担任过 Durham Women in Tech 主席，也读完了计算机科学专业。','Ruang Seline di internet. Pianis konser di Sydney Opera House, ketua Durham Women in Tech, dan lulusan ilmu komputer.'],
    'Skip navigation': ['跳过导航','Lewati navigasi'],
    'Seline dotcom home': ['Seline 主页','Beranda Seline'],
    'Pages': ['页面','Halaman'],
    'Me': ['关于我','Aku'],
    'My work': ['我的作品','Karyaku'],
    'Toolbox': ['工具箱','Peralatan'],
    'Meet Seline': ['认识 Seline','Kenalan dengan Seline'],
    'Concert pianist': ['钢琴演奏家','Pianis konser'],
    'Why dotcom?': ['为什么叫 dotcom？','Kenapa dotcom?'],
    'Fundraiser': ['筹款人','Penggalang dana'],
    'Pick a sticker.': ['选一张贴纸。','Pilih stiker.'],
    'Shuffle the sticker positions': ['打乱贴纸位置','Acak posisi stiker'],
    '⤨ Remix': ['⤨ 换一换','⤨ Acak'],
    'Algorithmic trading': ['算法交易','Trading algoritmik'],
    'How close can an algorithm get to the best possible trade?': ['算法能离最赚钱的那笔交易有多近？','Seberapa dekat hasil algoritma dengan transaksi paling menguntungkan?'],
    'Exact matches to the best profit': ['恰好达到最大利润的次数','Jumlah hasil yang persis mencapai laba maksimum'],
    'Rounded baseline': ['四舍五入基准','Patokan pembulatan'],
    'We can check the answer in a simulation by trying every allowed trade size. Across 746 profitable cases, Raven missed the maximum twice, by one token unit each time.': ['在模拟中，把每个允许的交易量都试一遍，就能验证结果。在 746 个有利可图的案例中，Raven 只有两次没达到最大利润，每次只差一个代币单位。','Dalam simulasi, kita bisa mencoba semua ukuran transaksi yang diizinkan. Dari 746 kasus yang menguntungkan, Raven hanya dua kali meleset dari laba maksimum, masing-masing selisih satu unit token.'],
    'Original benchmark plot': ['原始测试图表','Grafik pengujian asli'],
    'Open the full-size Raven benchmark plot': ['查看 Raven 测试原图','Buka grafik pengujian Raven ukuran penuh'],
    'Original Raven trade-sizing comparison plot': ['Raven 交易量对比原图','Grafik asli perbandingan ukuran transaksi Raven'],
    '900 synthetic cases, including 154 with no profitable trade. Select the plot for full size.': ['共 900 个模拟案例，其中 154 个没有盈利机会。点击查看大图。','900 kasus simulasi, termasuk 154 tanpa peluang untung. Klik grafik untuk memperbesar.'],
    'Society president': ['社团主席','Ketua organisasi'],
    'event turnout': ['活动参与人数','jumlah peserta acara'],
    'Attendance indexed to 100': ['以原参与人数为 100','Indeks kehadiran dengan acuan 100'],
    'Before': ['之前','Sebelum'],
    'After': ['之后','Sesudah'],
    'I used targeted outreach and social campaigns to bring more students to events. I also worked with Jane Street and Accenture on sponsorship and raised 5,000 for DUWiT.': ['我通过定向邀请和社交媒体宣传吸引更多同学参加活动。我还和 Jane Street、埃森哲洽谈赞助，为 DUWiT 筹集了 5,000。','Aku mengajak lebih banyak mahasiswa lewat undangan terarah dan kampanye media sosial. Aku juga bekerja sama dengan Jane Street dan Accenture untuk mendapat sponsor dan menggalang dana sebesar 5.000 untuk DUWiT.'],
    'Price modelling': ['价格建模','Pemodelan harga'],
    'offline tests passed': ['离线测试通过','uji luring berhasil'],
    'Two prices can arrive in the same minute. Keeping the first gives the model one consistent observation per minute.': ['一分钟内可能收到两次报价。只保留第一条，模型就能每分钟得到一条记录。','Dua harga bisa masuk dalam menit yang sama. Menyimpan harga pertama memberi model satu data yang konsisten per menit.'],
    'Same-minute storage test': ['同一分钟内的存储测试','Uji penyimpanan dalam menit yang sama'],
    'First quote': ['首次报价','Harga pertama'],
    'Second quote': ['第二次报价','Harga kedua'],
    'Stored price': ['保存的价格','Harga tersimpan'],
    'BTC-USD · test fixture': ['BTC-USD · 测试数据','BTC-USD · data uji'],
    'Lab demonstrator': ['实验课助教','Asisten praktikum'],
    'Teaching': ['教学','Mengajar'],
    'In the lab, I helped students work through practicals.': ['我在实验室辅导学生完成上机练习。','Aku mendampingi mahasiswa mengerjakan latihan di lab.'],
    'Open days': ['校园开放日','Open house kampus'],
    'Speaking': ['交流','Berbicara di depan umum'],
    'I spoke with prospective students and answered questions about student life.': ['我和有意报考的同学聊天，回答他们关于大学生活的问题。','Aku mengobrol dengan calon mahasiswa dan menjawab pertanyaan tentang kehidupan kampus.'],
    'Design': ['设计','Desain'],
    'A prototype for university enterprise teams. After a partner walkthrough, I proposed breaking a dashboard with 15 competencies into one question at a time.': ['这是为高校创业团队设计的原型。和合作方一起看过演示后，我建议把同时显示 15 项能力的面板改成一次只问一个问题。','Prototipe untuk tim kewirausahaan kampus. Setelah meninjaunya bersama mitra, aku mengusulkan agar dasbor berisi 15 kompetensi dipecah menjadi satu pertanyaan per langkah.'],
    'Choose a tool': ['选择工具','Pilih alat'],
    'Same pools. Fewer calls.': ['同样的资金池，更少的请求。','Pool yang sama, lebih sedikit permintaan.'],
    '30 network requests with Python and 3 with Rust': ['Python 发出 30 次网络请求，Rust 发出 3 次','30 permintaan jaringan dengan Python dan 3 dengan Rust'],
    'Python · 30 requests': ['Python · 30 次请求','Python · 30 permintaan'],
    'Rust · 3 requests': ['Rust · 3 次请求','Rust · 3 permintaan'],
    'Both collectors matched all 300 pools at Ethereum block 26,553,595. Batching reduced the network calls by 90% in this comparison.': ['在以太坊区块 26,553,595 上，两种采集程序得到的 300 个资金池数据完全一致。这次对比中，批量处理让网络请求减少了 90%。','Kedua program menghasilkan data yang sama untuk seluruh 300 pool di blok Ethereum 26.553.595. Pengelompokan permintaan mengurangi akses jaringan sebesar 90% dalam uji ini.'],
    'src/data/snapshot.rs · lines 13–23': ['src/data/snapshot.rs · 第 13–23 行','src/data/snapshot.rs · baris 13–23'],
    'The snapshot structure keeps each pool tied to a specific block so the market can be replayed.': ['快照将每个资金池与特定区块关联起来，方便还原当时的市场。','Struktur snapshot mengaitkan setiap pool dengan blok tertentu agar kondisi pasar bisa diputar ulang.'],
    'One loop, three swaps.': ['一圈，三次兑换。','Satu putaran, tiga pertukaran.'],
    'The simulated loop ended 42 red tokens ahead after pool fees, before gas. Each swap’s output becomes the next swap’s input.': ['扣除资金池手续费、尚未计入网络费时，模拟交易一圈净赚 42 个红色代币。每次换到的代币都用来进行下一次兑换。','Simulasi ini menghasilkan 42 token merah setelah biaya pool, sebelum biaya gas. Hasil setiap pertukaran dipakai untuk pertukaran berikutnya.'],
    'raven/solver.py · lines 174–180': ['raven/solver.py · 第 174–180 行','raven/solver.py · baris 174–180'],
    'Two quotes. One row.': ['两次报价，一条记录。','Dua harga, satu baris.'],
    'Incoming prices': ['收到的报价','Harga masuk'],
    'Saved price': ['保存的价格','Harga tersimpan'],
    'The product and minute form a unique key. When another price arrives in that minute, the database keeps the first. The offline test verifies this with two BTC-USD quotes.': ['产品和分钟组成唯一键。同一分钟内再次收到报价时，数据库保留第一条。我用两条 BTC-USD 报价做了离线测试。','Produk dan menit membentuk kunci unik. Jika harga lain masuk pada menit yang sama, basis data menyimpan harga pertama. Uji luring menggunakan dua harga BTC-USD untuk memastikannya.'],
    'main.py · lines 94–96': ['main.py · 第 94–96 行','main.py · baris 94–96'],
    'C / Gravity modelling': ['C / 引力建模','C / Pemodelan gravitasi'],
    'Distance changes the pull.': ['距离改变引力。','Jarak memengaruhi gaya tarik.'],
    'I modelled gravity in C. This interactive illustration shows how gravitational force changes with distance for two fixed masses.': ['我用 C 语言模拟了引力。试着调整两个物体之间的距离，看看质量不变时引力如何变化。','Aku membuat model gravitasi dengan C. Coba ubah jarak antara dua benda bermassa tetap untuk melihat perubahan gaya gravitasinya.'],
    'Distance between masses': ['物体间距','Jarak antar benda'],
    'Relative force': ['当前引力为初始值的','Gaya relatif'],
    'of the starting force': ['','dari gaya awal'],
    'Contact Seline': ['联系 Seline','Hubungi Seline'],
    'Email': ['邮箱','Email'],
    'Close story': ['关闭故事','Tutup cerita'],
    'I played the Sydney Opera House as a concert pianist. I’ve also performed in Hong Kong.': ['我曾在悉尼歌剧院和香港演奏钢琴。','Aku pernah tampil sebagai pianis konser di Sydney Opera House dan juga di Hong Kong.'],
    'As president, I negotiated sponsorship with Jane Street and Accenture and helped bring 35% more people to our events.': ['担任主席时，我和 Jane Street、埃森哲洽谈赞助，帮助活动参与人数增长了 35%。','Sebagai ketua, aku bernegosiasi dengan Jane Street dan Accenture soal sponsor dan membantu meningkatkan jumlah peserta acara sebesar 35%.'],
    'I studied computer science at Durham. I’ve modelled gravity in C and minute-to-minute price changes in Python.': ['我在杜伦大学读计算机科学。我用 C 模拟引力，用 Python 为每分钟的价格变化建模。','Aku kuliah ilmu komputer di Durham. Aku membuat model gravitasi dengan C dan model perubahan harga per menit dengan Python.'],
    '5,000 for DUWiT': ['为 DUWiT 筹集 5,000','5.000 untuk DUWiT'],
    'I named my GitHub dotcom because it’s a dotcom where I create my stuff.': ['我给 GitHub 账号取名 dotcom，因为那就是我捣鼓各种东西的那个 .com。','Aku menamai akun GitHub-ku dotcom karena di situlah aku bikin macam-macam, di sebuah .com.'],
    'Playable piano': ['可以弹奏的钢琴','Piano yang bisa dimainkan'],
    'Open toolbox': ['打开工具箱','Buka peralatan'],
    'See my work': ['查看作品','Lihat karyaku'],
    'Visit my GitHub': ['访问我的 GitHub','Kunjungi GitHub-ku']
  };

  const storageKey = 'seline.language';
  const languages = [
    ['en', 'EN', 'English'],
    ['zh-Hans', '中文', '中文（普通话）'],
    ['id', 'ID', 'Bahasa Indonesia']
  ];
  const picker = document.querySelector('.languages');
  const bindings = [];
  const live = new Map();
  let locale = 0;
  const translate = key => copy[key]?.[locale - 1] ?? key;
  function set(element, key) {
    live.set(element, key);
    element.textContent = translate(key);
  }

  // Keep original text nodes so switching never rebuilds links, media or controls.
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.data;
    const key = original.trim().replace(/\s+/g, ' ');
    if (Object.hasOwn(copy, key) && !node.parentElement.closest('script,style,code')) {
      bindings.push(() => { node.data = original.replace(original.trim(), translate(key)); });
    }
  }
  for (const element of document.querySelectorAll('[aria-label],[title],[alt],meta[name=description]')) {
    for (const name of ['aria-label','title','alt','content']) {
      const key = element.getAttribute(name);
      if (Object.hasOwn(copy, key)) bindings.push(() => element.setAttribute(name, translate(key)));
    }
  }
  function readLanguage() {
    try { return localStorage.getItem(storageKey); } catch { return null; }
  }
  function apply(code) {
    locale = Math.max(0, languages.findIndex(([lang]) => lang === code));
    document.documentElement.lang = languages[locale][0];
    const label = translate('I speak English, Mandarin and Indonesian.');
    picker.setAttribute('aria-label', label);
    picker.title = label;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === locale)));
    bindings.forEach(update => update());
    live.forEach((key, element) => { element.textContent = translate(key); });
  }
  picker.setAttribute('role', 'group');
  const buttons = languages.map(([lang, short, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.lang = lang;
    button.textContent = short;
    if (picker.closest('.stage')) {
      const full = document.createElement('span');
      full.textContent = lang === 'id' ? 'Indonesia' : label;
      if (lang !== 'zh-Hans') {
        const compact = document.createElement('span');
        compact.textContent = short;
        button.replaceChildren(compact, full);
      }
    }
    button.title = label;
    button.setAttribute('aria-label', label);
    button.addEventListener('click', () => {
      apply(lang);
      try { localStorage.setItem(storageKey, lang); } catch { /* Keep switching available in private browsing. */ }
    });
    picker.append(button);
    return button;
  });
  apply(readLanguage());
  window.addEventListener('pageshow', event => {
    if (event.persisted) apply(readLanguage() || document.documentElement.lang);
  });
  return {translate, set};
})();
