# Portal Bahan — Unit Menulis Esai Argumentatif

Laman bahan baca dan jadwal untuk mata kuliah Menulis, Program Studi Pendidikan
Bahasa dan Sastra Indonesia, FKIP Universitas Muhammadiyah Bengkulu.

Laman langsung: <https://riomotivator-cmd.github.io/portal-bahan/>

## Isi repositori

| Berkas | Isi | Perlu diubah? |
|---|---|---|
| `data.js` | Semua isi: jadwal, bahan, aturan, kontak, angket | **Ya — hanya ini** |
| `index.html` | Rangka halaman | Jarang |
| `app.js` | Logika tampilan (status, hitung mundur, daftar) | Jarang |
| `style.css` | Tampilan dan warna | Jarang |
| `materi/` | Berkas PDF bahan baca | Ya, saat mengunggah PDF |

Semua yang berubah dari waktu ke waktu ada di `data.js`.

## Lima pekerjaan yang paling sering

### 1. Mengunggah PDF bahan baca

Unggah PDF ke folder `materi/` dengan nama **persis** seperti di bawah, lalu
ubah `tersedia: false` menjadi `tersedia: true` pada baris bahan tersebut.

| Kode | Nama berkas | Status |
|---|---|---|
| L7 | `materi/L7_Ketentuan_AI.pdf` | sudah diunggah |
| L2 | `materi/L2_Bahan_Ajar_Ringkas.pdf` | sudah diunggah |
| L5 | `materi/L5_Panduan_Mode.pdf` | sudah diunggah |
| L8 | `materi/L8_Rubrik_Mahasiswa.pdf` | sudah diunggah |
| L4A | `materi/L4A_Paket_Sumber.pdf` | diunggah setelah pertemuan 1 (lihat bagian 5) |

Nama berkas peka huruf besar-kecil dan tidak boleh memakai spasi.
Bila menambah bahan baru, isi juga `berkasInfo` dengan jumlah halaman dan
ukurannya, misalnya `'4 halaman · 63 KB'`.

### 2. Mengubah jadwal

```js
{ tanggal: '2026-12-10', mulai: '09:00', selesai: '10:40' }
```

Nama hari, hitung mundur, tanggal ringkas pada penanda kemajuan, dan label
Selesai / Sedang berlangsung / Berikutnya semuanya dihitung sendiri oleh
halaman dari tanggal ini. Tanggal dikosongkan = "Tanggal diumumkan dosen".

### 3. Mengubah kontak

Pada bagian `kontak.kanal`. Kanal yang `nilai`-nya kosong tidak ditampilkan.
Ikon yang tersedia: `chat`, `surel`, `pin`, `orang`, `info`. Nilai yang
mengandung `@` otomatis menjadi tautan surel.

### 4. Membuka angket

Tempel tautan Google Form pada `angketUrl`. Selama kosong, seluruh bagian
angket tersembunyi dari mahasiswa.

### 5. Bahan yang baru boleh dibuka setelah pertemuan tertentu

Repositori ini **publik**: berkas apa pun yang sudah diunggah dapat dijangkau
siapa saja yang menebak alamatnya atau membuka daftar berkas di GitHub,
walaupun tombol unduhnya disembunyikan. Karena itu bahan yang ditahan
(contohnya L4A sebelum pertemuan 1) **jangan diunggah dulu** ke `materi/`.
L4A sudah diunggah pada 10 Desember 2026, sesudah pertemuan 1.

Untuk bahan baru yang perlu ditahan: beri `tahan: true`, unggah PDF-nya pada
waktunya, lalu ubah `tersedia: false` menjadi `true`. `bukaTahan` mengatur
tombolnya: `'auto'` (terbuka sendiri setelah pertemuan 1 selesai), `true`, atau
`false`.

## Catatan teknis

- Tidak ada kerangka kerja, tidak ada paket, tidak ada proses bangun.
  Cukup tiga berkas statis; cukup diunggah ke GitHub Pages.
- Seluruh teks dimasukkan dengan `textContent`, bukan `innerHTML`, sehingga
  isi `data.js` tidak dapat menyuntikkan HTML ke halaman.
- `Content-Security-Policy` pada `index.html` hanya mengizinkan skrip dari
  domain sendiri. Tidak ada skrip pihak ketiga dan tidak ada pelacak.
- Halaman diberi `noindex` agar instrumen penelitian tidak masuk mesin pencari.
- Warna sudah diperiksa terhadap rasio kontras WCAG AA pada mode terang
  maupun gelap.
- Ada gaya cetak: Ctrl+P menghasilkan lembar bersih tanpa tombol dan menu.

## Catatan isi

Kop pada kelima PDF tertulis "Mata Kuliah Menulis Akademik", sedangkan nama
resmi mata kuliah adalah "Menulis". Perlu diseragamkan pada berkas sumber
buku model saat revisi Prototipe II, sekalian mencocokkan isi `data.js`
dengan Tabel 4.2 dan Bagian 5 buku.
