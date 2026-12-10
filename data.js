/* ============================================================
   PORTAL BAHAN — SATU-SATUNYA BERKAS YANG PERLU DIUBAH
   Semua isi yang sering berubah ada di sini. Jangan mengubah
   index.html, app.js, atau style.css kecuali memang mengubah tampilan.

   Cara mengubah yang paling sering dipakai:
   1. Jadwal berubah .......... ubah bagian "jadwal"
   2. PDF sudah diunggah ...... ubah tersedia: false -> true
   3. Angket siap ............. isi "angketUrl"
   4. Setelah revisi Prototipe II, cocokkan lagi dengan
      Tabel 4.2 dan Bagian 5 buku model.
   ============================================================ */
window.PORTAL = {

  /* ---------- Identitas ---------- */
  judul: 'Unit Menulis Esai Argumentatif',
  mataKuliah: 'Mata kuliah Menulis',
  prodi: 'Program Studi Pendidikan Bahasa dan Sastra Indonesia, FKIP Universitas Muhammadiyah Bengkulu',
  peneliti: 'Rio Saputra',
  diperbarui: '2026-12-08',   // tanggal terakhir isi portal ini diubah (YYYY-MM-DD)

  /* ---------- Tempat kegiatan ---------- */
  tempat: 'Ruang Literasi, Perpustakaan Kampus 1 Universitas Muhammadiyah Bengkulu',

  /* ---------- Kontak ----------
     Jangan menulis nomor pribadi di sini: laman ini publik.        */
  kontak: {
    nama: 'Rio Saputra',
    peran: 'Dosen pengampu sekaligus peneliti',
    // ikon yang tersedia: chat, surel, pin, orang, info
    // kanal dengan nilai kosong tidak ditampilkan
    kanal: [
      { label: 'WhatsApp', nilai: '0852-6717-3732', ket: 'Pesan singkat, dibalas pada jam kerja',
        tautan: 'https://wa.me/6285267173732', ikon: 'chat' },
      { label: 'Surel', nilai: 'riosaputra@umb.ac.id', ket: 'Untuk hal yang perlu catatan tertulis',
        tautan: '', ikon: 'surel' },
      { label: 'Temu langsung', nilai: 'Ruang Literasi', ket: 'Sebelum dan sesudah pertemuan',
        tautan: '', ikon: 'pin' }
    ]
  },

  /* ---------- Angket ----------
     Kosong = seluruh bagian angket tersembunyi.                    */
  angketUrl: '',   // tempel tautan Google Form di antara tanda kutip

  /* ---------- Jadwal empat pertemuan ----------
     tanggal  : YYYY-MM-DD
     mulai/selesai : jam 24 jam, format HH:MM
     Kosongkan tanggal bila belum pasti -> otomatis tertulis
     "Tanggal diumumkan dosen".                                     */
  jadwal: [
    { tanggal: '2026-12-10', mulai: '09:00', selesai: '10:40' },
    { tanggal: '2026-12-14', mulai: '09:15', selesai: '10:55' },
    { tanggal: '2026-12-17', mulai: '09:00', selesai: '10:40' },
    { tanggal: '2026-12-21', mulai: '09:15', selesai: '10:55' }
  ],

  /* ---------- Bahan baca ----------
     tersedia : false = tombol unduh mati, tertulis "Belum diunggah"
                true  = tombol unduh hidup (PDF harus sudah ada di folder materi/)
     tahan    : true  = baru boleh dibuka sesudah pertemuan 1
     Hanya bahan baca. Lembar kerja, templat, dan Contoh Terisi
     sengaja TIDAK ada di sini.                                     */
  bukaTahan: 'auto',   // 'auto' = terbuka sendiri sesudah pertemuan 1 selesai | true | false

  bahan: [
    { kode: 'L7', judul: 'Ketentuan pemakaian kecerdasan buatan generatif',
      berkas: 'materi/L7_Ketentuan_AI.pdf',
      kapan: 'Dibaca sebelum pertemuan 1', tersedia: true, berkasInfo: '2 halaman · 34 KB', cetak: true },

    { kode: 'L2', judul: 'Bahan ajar ringkas: menulis argumen kritis-kreatif bermultimodal',
      berkas: 'materi/L2_Bahan_Ajar_Ringkas.pdf',
      kapan: 'Dibaca sebelum pertemuan 1. Salinan cetaknya dibagikan dosen di kelas; boleh dibawa pulang, lalu dibawa kembali ke kelas', tersedia: true, berkasInfo: '6 halaman · 295 KB', cetak: false },

    { kode: 'L5', judul: 'Panduan pemanfaatan mode verbal, visual, dan data',
      berkas: 'materi/L5_Panduan_Mode.pdf',
      kapan: 'Dibaca sebelum pertemuan 1', tersedia: true, berkasInfo: '4 halaman · 63 KB', cetak: true },

    { kode: 'L8', judul: 'Rubrik penilaian (versi mahasiswa)',
      berkas: 'materi/L8_Rubrik_Mahasiswa.pdf',
      kapan: 'Dibaca sebelum pertemuan 1. Salinan cetaknya dibagikan dosen di kelas; boleh dibawa pulang, lalu dibawa kembali ke kelas', tersedia: true, berkasInfo: '4 halaman · 61 KB', cetak: false },

    // L4A: sengaja baru diunggah setelah pertemuan 1 selesai (10 Des 2026), karena
    // repositori ini publik. Tombol unduhnya juga tertahan oleh bukaTahan.
    { kode: 'L4A', judul: 'Paket sumber unit (salinan)',
      berkas: 'materi/L4A_Paket_Sumber.pdf',
      kapan: 'Dibagikan dosen pada pertemuan 1; salinan unduhan tersedia di sini',
      tersedia: true, berkasInfo: '6 halaman · 218 KB', cetak: true, tahan: true }
  ],

  /* ---------- Isi tiap pertemuan ----------
     fokus    : satu kalimat tentang tujuan pertemuan.
     kegiatan : urutan kegiatan di kelas (3 sampai 5 butir, singkat).
     hasil    : satu kalimat tentang apa yang Anda hasilkan pada pertemuan itu.
     bawa     : yang dibawa ke kelas.
     luar     : tugas di luar kelas. Ikut tampil di panel status sebagai
                "Tugas sebelum Pertemuan N+1" selama pertemuan N+1 belum mulai.
     Semua kolom boleh dikosongkan; kolom kosong tidak ditampilkan.
     Sumber isi: L2, L4A, L5, L7, dan L8 (Fase 1 sampai 4 = Pertemuan 1 sampai 4). */
  pertemuan: [
    { no: 1,
      fokus: 'Memahami isu unit, menafsirkan sumber, lalu menjajaki gagasan sampai Anda punya rumusan tesis sementara.',
      kegiatan: ['Orientasi unit dan ketentuan pemakaian AI (L7), lalu isu unit dibacakan.',
               'Membaca dua teks pendapat dan menafsirkan grafik serta tabel pada paket sumber.',
               'Menjajaki gagasan lewat catatan curah gagasan dan peta pikiran, tanpa menilai dulu.',
               'Memilih satu gagasan dan menuliskannya sebagai tesis sementara.',
               'Menerima paket sumber untuk dibawa pulang.'],
      hasil: 'Catatan curah gagasan, peta pikiran, dan rumusan tesis sementara.',
      bawa: ['Map artefak dan alat tulis',
             'L5 dan L7 yang sudah dibaca di rumah (cetak)'],
      luar: 'Sesudah pertemuan 1: telusuri sedikitnya satu sumber tambahan, termasuk satu yang berlawanan dengan dugaan awal Anda. Catat penulis, tahun, judul, dan penerbit atau laman setiap sumber. Ketentuan L7 berlaku.' },

    { no: 2,
      fokus: 'Menguji dugaan awal Anda dengan sumber: menilai kredibilitasnya, memeriksa data, lalu memetakan bukti dan kontraargumen.',
      kegiatan: ['Menilai kredibilitas dan relevansi sumber tambahan yang Anda temukan.',
               'Menjawab pertanyaan tentang kebijakan lembaga pada paket sumber.',
               'Memeriksa grafik dan tabel: skala, pemilihan data, cara penyajian, dan apa yang boleh serta tidak boleh disimpulkan.',
               'Menyusun matriks bukti untuk melihat celah dan bukti yang berat sebelah.',
               'Menggambar peta argumen versi 1 dengan kolom kontraargumen.'],
      hasil: 'Daftar sumber beralasan, matriks bukti, dan peta argumen versi 1.',
      bawa: ['Paket sumber (cetak)',
             'Daftar sumber tambahan hasil penelusuran',
             'L2 (salinan dari dosen) dan L5 (cetak)'],
      luar: '' },

    { no: 3,
      fokus: 'Mengubah peta argumen menjadi esai: menentukan bagian mana yang disajikan sebagai teks, grafik, atau tabel, lalu menulis dan saling meninjau draf.',
      kegiatan: ['Menyempurnakan peta argumen (versi 2) dengan klaim, data, jaminan, dukungan, pembatas, sanggahan, dan kontraargumen.',
               'Menentukan bagian argumen yang disajikan sebagai teks, grafik, atau tabel, dan hanya memakai yang benar-benar berfungsi.',
               'Menulis draf esai sambil memeriksa diri dengan rubrik (L8).',
               'Meninjau draf teman; setiap saran menyebut kode indikator rubrik.',
               'Menguji setiap grafik atau tabel dengan pertanyaan: apa yang ditambahkannya pada argumen?'],
      hasil: 'Peta argumen versi 2, draf esai, dan lembar tinjauan sejawat.',
      bawa: ['Rubrik L8 (salinan dari dosen), serta L5 dan paket sumber (cetak)'],
      luar: '' },

    { no: 4,
      fokus: 'Menutup esai dengan simpulan yang sebanding dengan bukti, merevisi, lalu menyerahkan tulisan akhir.',
      kegiatan: ['Menulis paragraf simpulan yang sebanding dengan bukti, beserta implikasinya.',
               'Membuat peta konsep simpulan dan implikasi untuk memeriksa hubungan yang belum jelas.',
               'Menulis catatan refleksi.',
               'Merevisi tulisan, menilai tulisan sendiri dengan rubrik (L8), dan melampirkan pernyataan pemakaian AI.',
               'Memotret naskah akhir di depan dosen pada penutup pertemuan.'],
      hasil: 'Tulisan akhir, catatan refleksi, dan pernyataan pemakaian AI.',
      bawa: ['Rubrik L8 dan L2 (salinan dari dosen)',
             'Ponsel, hanya untuk memotret naskah akhir Anda di depan dosen pada penutup pertemuan'],
      luar: 'Sesudah pertemuan 4: ketik salinan naskah akhir tanpa menambah isi, lalu kirim kepada dosen paling lambat tiga hari sesudah pertemuan 4.' }
  ],

  /* ---------- Yang perlu diingat ---------- */
  aturan: [
    'Semua lembar kerja dikerjakan di kertas, di kelas. Lembar dibagikan dosen pada langkah yang memakainya, jadi tidak ada yang perlu diunduh.',
    'Ponsel tidak dipakai di kelas, kecuali satu kali untuk memotret naskah akhir di depan dosen. Di luar kelas, ponsel boleh dipakai untuk menelusuri sumber tambahan.',
    'Bacalah ketentuan pemakaian kecerdasan buatan (L7) sebelum pertemuan 1.',
    'Dosen menyimpan map artefak di antara pertemuan. Anda hanya membawa pulang bahan baca (termasuk salinan L2 dan L8 dari dosen), paket sumber, dan daftar sumber.',
    'Ikut serta dalam penelitian ini tidak memengaruhi nilai mata kuliah. Jangan membagikan bahan ini kepada kelas lain selama penelitian berlangsung.'
  ]
};
