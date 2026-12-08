# Portal Bahan — Unit Menulis Esai Argumentatif

Laman bahan baca dan jadwal untuk mata kuliah Menulis, Program Studi Pendidikan
Bahasa dan Sastra Indonesia, FKIP Universitas Muhammadiyah Bengkulu.

Laman langsung: <https://riomotivator-cmd.github.io/portal-bahan/>

## Isi repositori

| Berkas | Isi | Perlu diubah? |
|---|---|---|
| `data.js` | Semua isi: jadwal, bahan, aturan, kontak, angket | **Ya — hanya ini** |
| `index.html` | Rangka halaman dan logika tampilan | Jarang |
| `style.css` | Tampilan | Jarang |
| `materi/` | Berkas PDF bahan baca | Ya, saat mengunggah PDF |

Semua isi yang berubah dari waktu ke waktu ada di `data.js`. Tidak perlu
menyentuh `index.html` atau `style.css` untuk pekerjaan harian.

## Empat pekerjaan yang paling sering

### 1. Mengunggah PDF bahan baca

Unggah PDF ke folder `materi/` dengan nama **persis** seperti di bawah, lalu
ubah `tersedia: false` menjadi `tersedia: true` pada baris bahan tersebut di
`data.js`. Tombol "Unduh PDF" langsung hidup.

| Kode | Nama berkas |
|---|---|
| L7 | `materi/L7_Ketentuan_AI.pdf` |
| L2 | `materi/L2_Bahan_Ajar_Ringkas.pdf` |
| L5 | `materi/L5_Panduan_Mode.pdf` |
| L8 | `materi/L8_Rubrik_Mahasiswa.pdf` |
| L4A | `materi/L4A_Paket_Sumber.pdf` |

Nama berkas peka huruf besar-kecil dan tidak boleh memakai spasi.

### 2. Mengubah jadwal

Pada bagian `jadwal` di `data.js`:

```js
{ tanggal: '2026-12-10', mulai: '09:00', selesai: '10:40' }
```

Nama hari, hitung mundur ("lusa", "3 hari lagi"), dan penanda
Selesai / Sedang berlangsung / Berikutnya dihitung sendiri oleh halaman.
Tanggal dikosongkan = tertulis "Tanggal diumumkan dosen".

### 3. Membuka angket

Tempel tautan Google Form pada `angketUrl`. Selama kosong, seluruh bagian
angket tersembunyi dari mahasiswa.

### 4. Membuka paket sumber (L4A)

`bukaTahan: 'auto'` — L4A terbuka sendiri setelah pertemuan 1 selesai.
Ganti menjadi `true` untuk membukanya sekarang, atau `false` untuk menahannya.

## Catatan

- Jangan menulis nomor telepon pribadi di `data.js`: laman ini publik.
- Lembar kerja, templat, dan Contoh Terisi memang **tidak** dimuat di portal;
  semuanya dibagikan dosen di kelas dalam bentuk kertas.
- Setelah revisi Prototipe II, cocokkan kembali isi `data.js` dengan
  Tabel 4.2 dan Bagian 5 buku model.
