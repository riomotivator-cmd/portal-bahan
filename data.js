/* Semua isi yang sering berubah ada di berkas ini. Ubah di sini, bukan di index.html.
   Setelah buku model direvisi (Prototipe II), cocokkan lagi dengan Tabel 4.2 dan Bagian 5 buku. */
window.PORTAL = {
  judul: 'Unit Menulis Esai Argumentatif',
  mataKuliah: 'Mata kuliah Menulis',
  prodi: 'Program Studi Pendidikan Bahasa dan Sastra Indonesia, FKIP Universitas Muhammadiyah Bengkulu',
  peneliti: 'Rio Saputra',
  kontak: 'Hubungi peneliti melalui grup kelas.',  // jangan tulis nomor pribadi bila situs ini publik
  angketUrl: '',                                    // tempel tautan Google Form mahasiswa; kosong = bagian angket tersembunyi
  jadwal: ['', '', '', ''],                         // mis. 'Selasa, 1 Desember 2026, 08.00'; kosong = belum diumumkan

  // Hanya bahan baca. Lembar kerja, templat, dan Contoh Terisi sengaja TIDAK ada di sini.
  bahan: [
    { kode: 'L7', judul: 'Ketentuan pemakaian kecerdasan buatan generatif', berkas: 'materi/L7_Ketentuan_AI.pdf',
      kapan: 'Dibaca sebelum pertemuan 1', tersedia: false, cetak: true },
    { kode: 'L2', judul: 'Bahan ajar ringkas: menulis argumen kritis-kreatif bermultimodal', berkas: 'materi/L2_Bahan_Ajar_Ringkas.pdf',
      kapan: 'Dibaca sebelum pertemuan 1', tersedia: false, cetak: true },
    { kode: 'L5', judul: 'Panduan pemanfaatan mode verbal, visual, dan data', berkas: 'materi/L5_Panduan_Mode.pdf',
      kapan: 'Dibaca sebelum pertemuan 1', tersedia: false, cetak: true },
    { kode: 'L8', judul: 'Rubrik penilaian (versi mahasiswa)', berkas: 'materi/L8_Rubrik_Mahasiswa.pdf',
      kapan: 'Dibaca sebelum pertemuan 1', tersedia: false, cetak: true },
    { kode: 'L4A', judul: 'Paket sumber unit (salinan)', berkas: 'materi/L4A_Paket_Sumber.pdf',
      kapan: 'Tersedia setelah pertemuan 1; cetakan dibagikan dosen di kelas', tersedia: false, cetak: true,
      tahan: true }
  ],

  pertemuan: [
    { no: 1, bawa: ['Map artefak dan alat tulis', 'L2, L5, L7, dan L8 yang sudah dibaca di rumah (cetak)'],
      luar: 'Sesudah pertemuan 1: telusuri sedikitnya satu sumber tambahan, termasuk satu yang berlawanan dengan dugaan awal Anda. Catat penulis, tahun, judul, dan penerbit atau laman setiap sumber. Ketentuan L7 berlaku.' },
    { no: 2, bawa: ['Paket sumber (cetak)', 'Daftar sumber tambahan hasil penelusuran', 'L2 dan L5 (cetak)'], luar: '' },
    { no: 3, bawa: ['Rubrik (L8), L5, dan paket sumber (cetak)'], luar: '' },
    { no: 4, bawa: ['Rubrik (L8) dan L2 (cetak)', 'Ponsel, hanya untuk memotret naskah akhir Anda di depan dosen pada penutup pertemuan'],
      luar: 'Sesudah pertemuan 4: ketik salinan naskah akhir tanpa menambah isi, lalu kirim kepada dosen paling lambat tiga hari sesudah pertemuan 4.' }
  ],

  aturan: [
    'Semua lembar kerja dikerjakan di kertas, di kelas. Lembar dibagikan dosen pada langkah yang memakainya, jadi tidak ada yang perlu diunduh.',
    'Ponsel tidak dipakai di kelas, kecuali satu kali untuk memotret naskah akhir di depan dosen. Di luar kelas, ponsel boleh dipakai untuk menelusuri sumber tambahan.',
    'Bacalah ketentuan pemakaian kecerdasan buatan (L7) sebelum pertemuan 1.',
    'Dosen menyimpan map artefak di antara pertemuan. Anda hanya membawa pulang bahan baca, paket sumber, dan daftar sumber.',
    'Ikut serta dalam penelitian ini tidak memengaruhi nilai mata kuliah. Jangan membagikan bahan ini kepada kelas lain selama penelitian berlangsung.'
  ]
};
