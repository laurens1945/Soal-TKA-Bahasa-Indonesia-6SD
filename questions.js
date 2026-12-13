/**
 * Bank Data 25 Soal Interaktif TKA Bahasa Indonesia SD Kelas 6
 * Fokus: Materi Inti Bahasa Indonesia dengan Stimulus Ringkas (Tanpa Essay / Isian Singkat)
 * Format Soal: MCQ (Pilihan Ganda), MCMA (Pilihan Ganda Kompleks), TF (Benar/Salah / Kategori), Match (Menjodohkan)
 * Bobot: 25 soal x 4 poin = 100 poin
 */

window.TKA_DATA = {
  modules: [
    {
      id: 1,
      badge: 'Modul 1 • Soal 1–5',
      title: 'Kosakata, Sinonim–Antonim & Kata Baku',
      image: 'assets/images/modul-kosakata.jpg',
      imageAlt: 'Ilustrasi dua siswa SD membaca buku kamus di perpustakaan sekolah',
      concepts: [
        '<strong>Makna Kata Kontekstual:</strong> Pahami arti istilah (misalnya <em>reboisasi, abrasi, evakuasi</em>) dari petunjuk kalimat di sekitarnya.',
        '<strong>Sinonim &amp; Antonim:</strong> Sinonim = persamaan arti (<em>ramah = bersahabat</em>); Antonim = lawan arti (<em>hemat &times; boros</em>).',
        '<strong>Kata Baku (KBBI):</strong> Penulisan resmi seperti <em>apotek, praktik, nasihat, jadwal, risiko, silakan</em> (bukan <em>apotik, praktek, nasehat</em>).'
      ],
      questions: [
        {
          id: 1,
          type: 'mcq',
          level: 'Easy',
          points: 4,
          stimulusLabel: 'Kalimat Singkat',
          stimulus: 'Warga segera melakukan <strong>evakuasi</strong> ke tempat yang lebih tinggi sebelum air sungai meluap ke permukiman.',
          prompt: 'Makna kata <em>evakuasi</em> pada kalimat di atas adalah ...',
          options: [
            'pemindahan penduduk dari daerah berbahaya ke tempat yang aman',
            'pembangunan tanggul baru di pinggir sungai',
            'pembagian makanan kepada warga desa',
            'pengukuran tinggi air sungai saat hujan deras'
          ],
          correct: 0,
          explanation: 'Menurut KBBI dan konteks kalimat ("ke tempat yang lebih tinggi sebelum air sungai meluap"), evakuasi berarti pemindahan penduduk dari daerah berbahaya ke tempat yang aman.'
        },
        {
          id: 2,
          type: 'mcq',
          level: 'Easy',
          points: 4,
          stimulusLabel: 'Kalimat Singkat',
          stimulus: 'Dina dikenal sebagai anak yang <strong>hemat</strong> karena ia selalu menyisihkan sebagian uang sakunya untuk ditabung.',
          prompt: 'Antonim (lawan kata) dari kata <em>hemat</em> pada kalimat tersebut adalah ...',
          options: [
            'rajin',
            'cermat',
            'boros',
            'sederhana'
          ],
          correct: 2,
          explanation: 'Hemat berarti berhati-hati dalam membelanjakan uang; lawan katanya (antonim) adalah boros (berlebih-lebihan dalam memakai uang/barang).'
        },
        {
          id: 3,
          type: 'match',
          level: 'Easy',
          points: 4,
          prompt: 'Pasangkanlah istilah lingkungan di sebelah kiri dengan arti yang paling tepat di sebelah kanan!',
          pairs: [
            { left: '1. Reboisasi', answer: 'B' },
            { left: '2. Abrasi', answer: 'C' },
            { left: '3. Habitat', answer: 'A' }
          ],
          choices: [
            { key: 'A', text: 'Tempat tinggal alami bagi makhluk hidup' },
            { key: 'B', text: 'Penanaman kembali hutan yang gundul' },
            { key: 'C', text: 'Pengikisan daratan pantai oleh ombak laut' },
            { key: 'D', text: 'Pembuangan limbah pabrik ke sungai' }
          ],
          explanation: 'Reboisasi = penanaman kembali hutan gundul (B); Abrasi = pengikisan pantai oleh ombak (C); Habitat = tempat tinggal alami makhluk hidup (A).'
        },
        {
          id: 4,
          type: 'tf',
          level: 'Easy–Medium',
          points: 4,
          prompt: 'Tentukan apakah penulisan kata berikut termasuk <strong>Baku</strong> atau <strong>Tidak Baku</strong> sesuai KBBI!',
          labels: ['Baku', 'Tidak Baku'],
          statements: [
            { text: 'a. Ibu membeli obat flu di <strong>apotek</strong> dekat rumah.', answer: 'Baku' },
            { text: 'b. Siswa kelas 6 sedang melaksanakan <strong>praktek</strong> membuat magnet.', answer: 'Tidak Baku' },
            { text: 'c. Kita harus mendengarkan <strong>nasihat</strong> orang tua dan guru.', answer: 'Baku' }
          ],
          explanation: 'Apotek dan nasihat sudah baku sesuai KBBI. Kata "praktek" tidak baku; bentuk bakunya adalah "praktik".'
        },
        {
          id: 5,
          type: 'mcma',
          level: 'Medium',
          points: 4,
          prompt: 'Pilihlah <strong>DUA (2) kalimat</strong> yang seluruh katanya menggunakan <strong>kata baku</strong> dengan tepat!',
          selectCount: 2,
          options: [
            'Silakan duduk di kursi yang telah disediakan oleh panitia.',
            'Ayah sudah menyimpan kwitansi pembelian sepeda di dalam map.',
            'Jadwal latihan pramuka minggu ini dimajukan menjadi hari Kamis.',
            'Setiap keputusan pasti memiliki resiko yang harus dipertimbangkan.'
          ],
          correct: [0, 2],
          explanation: 'Kalimat A ("silakan") dan C ("jadwal") sudah baku. Pada B seharusnya "kuitansi" (bukan kwitansi), dan pada D seharusnya "risiko" (bukan resiko).'
        }
      ]
    },
    {
      id: 2,
      badge: 'Modul 2 • Soal 6–10',
      title: 'Ungkapan (Idiom), Peribahasa & Majas',
      image: 'assets/images/modul-majas.jpg',
      imageAlt: 'Ilustrasi matahari tersenyum di balik bukit dan anak membawa kotak oleh-oleh',
      concepts: [
        '<strong>Ungkapan (Idiom):</strong> Gabungan kata bermakna kiasan. Contoh: <em>buah tangan</em> (oleh-oleh), <em>kutu buku</em> (gemar membaca), <em>lapang dada</em> (ikhlas/sabar).',
        '<strong>Personifikasi:</strong> Benda mati seolah hidup seperti manusia (<em>angin berbisik</em>).',
        '<strong>Hiperbola:</strong> Melebih-lebihkan kenyataan (<em>suaranya membelah angkasa</em>).',
        '<strong>Simile:</strong> Perbandingan memakai kata <em>seperti, bagai, bak, laksana</em>.'
      ],
      questions: [
        {
          id: 6,
          type: 'mcq',
          level: 'Easy',
          points: 4,
          stimulusLabel: 'Kalimat Singkat',
          stimulus: 'Sepulang dari Yogyakarta, Paman membawa <strong>buah tangan</strong> berupa bakpia hangat untuk kami sekeluarga.',
          prompt: 'Arti ungkapan <em>buah tangan</em> pada kalimat di atas adalah ...',
          options: [
            'hasil karya kerajinan tangan sendiri',
            'oleh-oleh yang dibawa dari bepergian',
            'buah-buahan segar yang dipetik langsung',
            'hadiah perlombaan yang dimenangkan'
          ],
          correct: 1,
          explanation: 'Ungkapan "buah tangan" bermakna oleh-oleh atau cenderamata yang dibawa sepulang bepergian.'
        },
        {
          id: 7,
          type: 'match',
          level: 'Easy–Medium',
          points: 4,
          prompt: 'Pasangkanlah ungkapan di sebelah kiri dengan arti kiasannya yang tepat di sebelah kanan!',
          pairs: [
            { left: '1. Kutu buku', answer: 'C' },
            { left: '2. Banting tulang', answer: 'A' },
            { left: '3. Lapang dada', answer: 'B' }
          ],
          choices: [
            { key: 'A', text: 'Bekerja keras demi mencukupi kebutuhan' },
            { key: 'B', text: 'Menerima suatu keadaan dengan ikhlas dan sabar' },
            { key: 'C', text: 'Orang yang sangat gemar membaca buku' },
            { key: 'D', text: 'Suka membicarakan keburukan orang lain' }
          ],
          explanation: 'Kutu buku = gemar membaca (C); Banting tulang = bekerja keras (A); Lapang dada = ikhlas/sabar (B).'
        },
        {
          id: 8,
          type: 'mcq',
          level: 'Medium',
          points: 4,
          stimulusLabel: 'Kalimat Singkat',
          stimulus: '<em>"Angin sore berbisik lembut di antara dedaunan bambu."</em>',
          prompt: 'Kalimat tersebut menggunakan majas ...',
          options: [
            'Hiperbola',
            'Personifikasi',
            'Simile',
            'Metafora'
          ],
          correct: 1,
          explanation: 'Majas personifikasi memberikan sifat manusia ("berbisik lembut") kepada benda mati/alam ("angin sore").'
        },
        {
          id: 9,
          type: 'match',
          level: 'Medium',
          points: 4,
          prompt: 'Cocokkanlah setiap kalimat berikut dengan jenis majas yang digunakannya!',
          pairs: [
            { left: '1. Ombak pantai berlarian mengejar tepi pasir.', answer: 'A' },
            { left: '2. Wajahnya bersinar bagaikan bulan purnama.', answer: 'C' },
            { left: '3. Sorak penonton menggelegar membelah langit.', answer: 'B' }
          ],
          choices: [
            { key: 'A', text: 'Majas Personifikasi' },
            { key: 'B', text: 'Majas Hiperbola' },
            { key: 'C', text: 'Majas Simile (Perumpamaan)' },
            { key: 'D', text: 'Majas Ironi (Sindiran)' }
          ],
          explanation: '"Ombak berlarian" = Personifikasi (A); "bagaikan bulan purnama" memakai kata pembanding = Simile (C); "membelah langit" melebih-lebihkan = Hiperbola (B).'
        },
        {
          id: 10,
          type: 'mcma',
          level: 'Medium',
          points: 4,
          prompt: 'Pilihlah <strong>DUA (2) kalimat</strong> yang mengandung <strong>Majas Hiperbola</strong> (melebih-lebihkan kenyataan)!',
          selectCount: 2,
          options: [
            'Tumpukan buku di mejanya menjulang setinggi gunung.',
            'Lampu jalan di depan sekolah menyala setiap pukul enam sore.',
            'Pelari itu melesat secepat kilat menyambar bumi.',
            'Adik menyiram bunga melati di halaman rumah dengan ember kecil.'
          ],
          correct: [0, 2],
          explanation: '"Menjulang setinggi gunung" (A) dan "secepat kilat menyambar bumi" (C) adalah ungkapan yang melebih-lebihkan kenyataan (Hiperbola). Opsi B dan D adalah kalimat biasa.'
        }
      ]
    },
    {
      id: 3,
      badge: 'Modul 3 • Soal 11–15',
      title: 'Kalimat Efektif, Imbuhan & Konjungsi',
      image: 'assets/images/modul-kalimat.jpg',
      imageAlt: 'Ilustrasi siswa SD menyusun balok jembatan kata di atas sungai kecil',
      concepts: [
        '<strong>Konjungsi (Kata Hubung):</strong> <em>karena/sebab</em> (alasan), <em>tetapi/namun</em> (pertentangan), <em>agar/supaya</em> (tujuan), <em>sehingga</em> (akibat).',
        '<strong>Imbuhan:</strong> <em>ber-</em> (melakukan/memakai), <em>pe-</em> (pelaku/profesi, misal <em>penulis</em>), <em>me-</em> (tindakan aktif).',
        '<strong>Kalimat Efektif:</strong> Hemat kata (hindari <em>para siswa-siswa, agar supaya, naik ke atas</em>) dan jelas subjek-predikatnya.'
      ],
      questions: [
        {
          id: 11,
          type: 'mcq',
          level: 'Easy',
          points: 4,
          stimulusLabel: 'Kalimat Rumpang',
          stimulus: 'Raka ingin bermain bola di lapangan, <strong>...</strong> hujan deras tiba-tiba turun.',
          prompt: 'Kata hubung (konjungsi) yang paling tepat untuk melengkapi kalimat di atas adalah ...',
          options: [
            'karena',
            'supaya',
            'tetapi',
            'sehingga'
          ],
          correct: 2,
          explanation: 'Dua bagian kalimat tersebut menyatakan hubungan pertentangan (ingin bermain vs hujan turun), sehingga konjungsi yang tepat adalah "tetapi".'
        },
        {
          id: 12,
          type: 'mcq',
          level: 'Easy–Medium',
          points: 4,
          stimulusLabel: 'Kalimat Singkat',
          stimulus: 'Setiap hari Minggu pagi, Ayah dan Budi <strong>bersepeda</strong> mengelilingi taman kota.',
          prompt: 'Makna imbuhan <em>ber-</em> pada kata <em>bersepeda</em> adalah ...',
          options: [
            'membuat sepeda baru',
            'mengendarai atau menggunakan sepeda',
            'menjual sepeda di toko',
            'memiliki banyak sepeda'
          ],
          correct: 1,
          explanation: 'Imbuhan ber- yang melekat pada nama kendaraan (bersepeda, bermobil, berkereta) bermakna mengendarai atau menggunakan kendaraan tersebut.'
        },
        {
          id: 13,
          type: 'mcq',
          level: 'Medium',
          points: 4,
          stimulusLabel: 'Kalimat Tidak Efektif',
          stimulus: '<em>"Para siswa-siswa sekalian diharapkan agar supaya segera masuk ke dalam kelas."</em>',
          prompt: 'Perbaikan kalimat di atas agar menjadi <strong>kalimat efektif</strong> yang hemat kata adalah ...',
          options: [
            'Para siswa-siswa diharapkan segera masuk ke kelas.',
            'Semua para siswa sekalian supaya masuk ke dalam kelas.',
            'Para siswa diharapkan segera masuk ke kelas.',
            'Siswa-siswa sekalian agar supaya segera masuk kelas.'
          ],
          correct: 2,
          explanation: '"Para" sudah bermakna jamak sehingga tidak perlu "siswa-siswa" atau "sekalian", dan "agar supaya" boros kata. Bentuk paling efektif: "Para siswa diharapkan segera masuk ke kelas."'
        },
        {
          id: 14,
          type: 'tf',
          level: 'Medium',
          points: 4,
          prompt: 'Tentukan apakah setiap kalimat berikut termasuk <strong>Efektif</strong> atau <strong>Tidak Efektif</strong>!',
          labels: ['Efektif', 'Tidak Efektif'],
          statements: [
            { text: 'a. Burung itu terbang <strong>naik ke atas</strong> awan yang tinggi sekali.', answer: 'Tidak Efektif' },
            { text: 'b. Ibu membeli bayam, wortel, dan tomat di pasar pagi.', answer: 'Efektif' },
            { text: 'c. <strong>Bagi</strong> seluruh peserta lomba harap berkumpul di aula.', answer: 'Tidak Efektif' }
          ],
          explanation: 'Kalimat (a) boros kata ("naik ke atas"). Kalimat (c) menempatkan kata depan "Bagi" sebelum subjek. Kalimat (b) sudah jelas, hemat, dan efektif.'
        },
        {
          id: 15,
          type: 'mcma',
          level: 'Medium',
          points: 4,
          prompt: 'Pilihlah <strong>DUA (2) kalimat</strong> yang menggunakan <strong>huruf kapital dan tanda baca (EYD V)</strong> dengan benar!',
          selectCount: 2,
          options: [
            'Ibu bertanya, "Apakah kamu sudah mengerjakan PR hari ini?"',
            'Pada hari senin kami mengunjungi museum nasional di jakarta.',
            'Sungai Bengawan Solo mengalir melewati Provinsi Jawa Tengah dan Jawa Timur.',
            'Ayah membeli jeruk bali apel dan mangga di Pasar Baru.'
          ],
          correct: [0, 2],
          explanation: 'Kalimat A benar dalam penulisan tanda koma, petik, dan tanya pada kalimat langsung. Kalimat C benar dalam kapitalisasi nama geografis. Pada B nama hari/tempat tidak kapital, dan pada D kurang tanda koma perincian.'
        }
      ]
    },
    {
      id: 4,
      badge: 'Modul 4 • Soal 16–20',
      title: 'Ide Pokok, Kalimat Utama, Fakta & Opini',
      image: 'assets/images/modul-ide-pokok.jpg',
      imageAlt: 'Ilustrasi siswa SD memegang kaca pembesar mengamati bola dunia, gelas air, dan lampu ide',
      concepts: [
        '<strong>Kalimat Utama &amp; Ide Pokok:</strong> Kalimat utama memuat gagasan inti paragraf (biasanya di awal atau akhir), sedangkan <em>ide pokok</em> adalah ringkasan intinya.',
        '<strong>Fakta:</strong> Kenyataan yang bisa dibuktikan (ada data, tanggal, angka, atau peristiwa nyata).',
        '<strong>Opini:</strong> Pendapat/perkiraan pribadi (sering memakai kata <em>sepertinya, menurut saya, paling enak, sebaiknya</em>).'
      ],
      questions: [
        {
          id: 16,
          type: 'mcq',
          level: 'Easy',
          points: 4,
          stimulusLabel: 'Paragraf Mini (3 Kalimat)',
          stimulus: '(1) Minum air putih secara rutin sangat penting bagi kesehatan tubuh. (2) Air membantu melancarkan pencernaan serta menjaga suhu tubuh tetap stabil. (3) Selain itu, cukup minum air membuat kita lebih mudah berkonsentrasi saat belajar.',
          prompt: 'Kalimat utama paragraf di atas terdapat pada kalimat nomor ...',
          options: [
            'kalimat (1)',
            'kalimat (2)',
            'kalimat (3)',
            'kalimat (2) dan (3)'
          ],
          correct: 0,
          explanation: 'Kalimat (1) bersifat umum dan menjadi inti pembahasan, sedangkan kalimat (2) dan (3) menjelaskan rincian manfaat air putih (paragraf deduktif).'
        },
        {
          id: 17,
          type: 'mcq',
          level: 'Medium',
          points: 4,
          stimulusLabel: 'Paragraf Mini (3 Kalimat)',
          stimulus: 'Bersepeda ke sekolah dapat mengurangi polusi udara di lingkungan sekitar. Kegiatan ini juga melatih otot kaki agar tubuh tetap bugar setiap pagi. Oleh karena itu, bersepeda memberi manfaat ganda bagi lingkungan sekaligus kesehatan.',
          prompt: 'Ide pokok paragraf di atas adalah ...',
          options: [
            'cara merawat sepeda agar tidak mudah rusak',
            'manfaat bersepeda bagi lingkungan dan kesehatan',
            'penyebab kemacetan lalu lintas di depan sekolah',
            'jenis-jenis sepeda yang paling disukai anak SD'
          ],
          correct: 1,
          explanation: 'Seluruh paragraf (dipertegas di kalimat terakhir/induktif) membahas manfaat ganda bersepeda, yaitu mengurangi polusi (lingkungan) dan membuat tubuh bugar (kesehatan).'
        },
        {
          id: 18,
          type: 'tf',
          level: 'Easy–Medium',
          points: 4,
          prompt: 'Tentukan apakah setiap pernyataan singkat berikut termasuk <strong>Fakta</strong> atau <strong>Opini</strong>!',
          labels: ['Fakta', 'Opini'],
          statements: [
            { text: 'a. Indonesia memproklamasikan kemerdekaan pada tanggal 17 Agustus 1945.', answer: 'Fakta' },
            { text: 'b. Menurut saya, buah mangga harum manis adalah buah paling lezat di dunia.', answer: 'Opini' },
            { text: 'c. Sebaiknya seluruh siswa membawa botol minum sendiri agar lebih keren.', answer: 'Opini' }
          ],
          explanation: 'Pernyataan (a) adalah fakta sejarah yang dapat dibuktikan. Pernyataan (b) memakai "Menurut saya/paling lezat" dan (c) memakai "Sebaiknya/lebih keren" sehingga keduanya adalah opini.'
        },
        {
          id: 19,
          type: 'mcma',
          level: 'Medium',
          points: 4,
          prompt: 'Pilihlah <strong>DUA (2) pernyataan</strong> di bawah ini yang merupakan <strong>FAKTA</strong>!',
          selectCount: 2,
          options: [
            'Matahari terbit di sebelah timur dan terbenam di sebelah barat.',
            'Sepertinya besok pagi kota kita akan diguyur hujan sangat lebat.',
            'Satu tahun pada kalender Masehi terdiri atas 12 bulan.',
            'Pelajaran menggambar jauh lebih menyenangkan dibandingkan pelajaran lainnya.'
          ],
          correct: [0, 2],
          explanation: 'Arah terbit/terbenam matahari (A) dan jumlah bulan dalam setahun (C) adalah kenyataan objektif (Fakta). Opsi B (perkiraan) dan D (selera pribadi) adalah Opini.'
        },
        {
          id: 20,
          type: 'mcq',
          level: 'Medium',
          points: 4,
          stimulusLabel: 'Mini-Teks Sebab–Akibat',
          stimulus: 'Banyak sampah plastik dibuang sembarangan ke dalam selokan di pinggir jalan. Ketika hujan deras turun selama dua jam, saluran air tersumbat dan jalanan langsung tergenang banjir.',
          prompt: 'Hubungan sebab–akibat yang tepat berdasarkan mini-teks di atas adalah ...',
          options: [
            'Sebab: jalanan tergenang banjir -> Akibat: hujan deras turun',
            'Sebab: selokan tersumbat sampah plastik saat hujan deras -> Akibat: jalanan tergenang banjir',
            'Sebab: warga membersihkan selokan -> Akibat: sampah plastik bertambah',
            'Sebab: hujan turun sebentar -> Akibat: selokan menjadi kering'
          ],
          correct: 1,
          explanation: 'Penyebab (sebab) adalah selokan yang tersumbat sampah plastik ketika hujan deras turun, dan akibatnya adalah jalanan tergenang banjir.'
        }
      ]
    },
    {
      id: 5,
      badge: 'Modul 5 • Soal 21–25',
      title: 'Unsur Intrinsik Cerita & Pemahaman Mini-Teks TKA',
      image: 'assets/images/modul-cerita.jpg',
      imageAlt: 'Ilustrasi buku cerita terbuka dengan adegan fabel kancil, kura-kura, dan anak tupai di hutan',
      concepts: [
        '<strong>Tokoh &amp; Watak:</strong> Pelaku cerita dan sifatnya (dapat disimpulkan dari ucapan atau perbuatannya).',
        '<strong>Latar (Setting):</strong> Tempat, waktu, dan suasana terjadinya peristiwa.',
        '<strong>Amanat:</strong> Pesan moral atau pelajaran baik yang ingin disampaikan penulis.'
      ],
      questions: [
        {
          id: 21,
          type: 'mcq',
          level: 'Easy',
          points: 4,
          stimulusLabel: 'Penggalan Cerita Singkat',
          stimulus: 'Tepat pukul 06.30 pagi, bel tanda masuk berbunyi nyaring di halaman SD Merdeka. Para siswa segera berbaris rapi di depan kelas masing-masing.',
          prompt: 'Latar waktu dan latar tempat pada penggalan cerita di atas adalah ...',
          options: [
            'siang hari di lapangan desa',
            'pagi hari di halaman SD Merdeka',
            'sore hari di perpustakaan sekolah',
            'malam hari di rumah siswa'
          ],
          correct: 1,
          explanation: 'Tersurat jelas pada kalimat pertama: "pukul 06.30 pagi" (latar waktu) dan "di halaman SD Merdeka" (latar tempat).'
        },
        {
          id: 22,
          type: 'mcq',
          level: 'Medium',
          points: 4,
          stimulusLabel: 'Dialog Singkat',
          stimulus: '<strong>Beni:</strong> "Aduh, pensilku patah dan aku lupa membawa rautan!"<br><strong>Rina:</strong> "Tenang, Ben. Ini pakai saja pensil cadanganku dulu supaya kamu bisa lanjut mengerjakan tugas."',
          prompt: 'Berdasarkan dialog singkat tersebut, watak tokoh Rina adalah ...',
          options: [
            'pelit dan pemarah',
            'peduli dan suka menolong',
            'ceroboh dan pelupa',
            'sombong dan keras kepala'
          ],
          correct: 1,
          explanation: 'Rina langsung menenangkan Beni dan meminjamkan pensil cadangannya. Sikap ini menunjukkan watak peduli dan suka menolong.'
        },
        {
          id: 23,
          type: 'match',
          level: 'Easy–Medium',
          points: 4,
          prompt: 'Pasangkanlah unsur intrinsik cerita di sebelah kiri dengan penjelasannya di sebelah kanan!',
          pairs: [
            { left: '1. Tokoh', answer: 'B' },
            { left: '2. Latar', answer: 'C' },
            { left: '3. Amanat', answer: 'A' }
          ],
          choices: [
            { key: 'A', text: 'Pesan moral atau nasihat baik dalam cerita' },
            { key: 'B', text: 'Pelaku yang mengalami peristiwa dalam cerita' },
            { key: 'C', text: 'Keterangan tempat, waktu, dan suasana cerita' },
            { key: 'D', text: 'Jumlah halaman pada buku cerita' }
          ],
          explanation: 'Tokoh = pelaku cerita (B); Latar = tempat, waktu, dan suasana (C); Amanat = pesan moral/nasihat (A).'
        },
        {
          id: 24,
          type: 'tf',
          level: 'Medium',
          points: 4,
          stimulusLabel: 'Mini-Fabel (3 Kalimat)',
          stimulus: 'Suatu sore, seekor anak tupai terjatuh dari dahan pohon mangga dan kakinya terkilir. Kancil segera mencari daun obat, sementara Kura-kura membantu menggendong anak tupai pulang ke sarangnya. Ibu Tupai sangat berterima kasih atas kerja sama kedua sahabat itu.',
          prompt: 'Tentukan apakah setiap pernyataan berikut <strong>Sesuai</strong> atau <strong>Tidak Sesuai</strong> dengan isi mini-fabel di atas!',
          labels: ['Sesuai', 'Tidak Sesuai'],
          statements: [
            { text: 'a. Anak tupai terjatuh dari pohon mangga pada pagi hari.', answer: 'Tidak Sesuai' },
            { text: 'b. Kancil dan Kura-kura bekerja sama menolong anak tupai yang terluka.', answer: 'Sesuai' },
            { text: 'c. Amanat cerita tersebut adalah pentingnya saling membantu saat teman kesulitan.', answer: 'Sesuai' }
          ],
          explanation: 'Pernyataan (a) Tidak Sesuai karena peristiwa terjadi pada "suatu sore", bukan pagi hari. Pernyataan (b) dan (c) Sesuai dengan isi dan pesan moral cerita.'
        },
        {
          id: 25,
          type: 'mcma',
          level: 'Medium',
          points: 4,
          stimulusLabel: 'Mini-Pengumuman Sekolah',
          stimulus: '<strong>LOMBA KEBERSIHAN KELAS</strong> — Dalam rangka Hari Bumi, SD Nusantara mengadakan Lomba Kebersihan Kelas pada hari Jumat, 22 April pukul 08.00 WIB. Penilaian meliputi kerapian meja, pemilahan sampah, dan tanaman hias kelas. Kelas terbaik akan menerima piala bergilir dan paket buku bacaan.',
          prompt: 'Pilihlah <strong>DUA (2) informasi yang BENAR</strong> berdasarkan pengumuman singkat di atas!',
          selectCount: 2,
          options: [
            'Lomba Kebersihan Kelas dilaksanakan dalam rangka memperingati Hari Bumi.',
            'Lomba tersebut hanya boleh diikuti oleh siswa kelas 6 saja.',
            'Kerapian meja dan pemilahan sampah termasuk aspek yang dinilai juri.',
            'Pemenang lomba akan mendapatkan hadiah berupa sepeda lipat.'
          ],
          correct: [0, 2],
          explanation: 'Opsi A (dalam rangka Hari Bumi) dan C (kerapian meja & pemilahan sampah dinilai) sesuai dengan isi pengumuman. Hadiahnya adalah piala bergilir dan paket buku bacaan, bukan sepeda.'
        }
      ]
    }
  ]
};
