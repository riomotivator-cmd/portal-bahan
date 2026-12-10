/* ==========================================================================
   Portal Bahan — logika tampilan
   Seluruh isi diambil dari data.js. Berkas ini tidak perlu diubah untuk
   pekerjaan sehari-hari (jadwal, bahan, kontak, angket semuanya di data.js).

   Catatan teknis: seluruh teks dimasukkan lewat textContent, tidak ada
   innerHTML, sehingga isi data.js tidak mungkin menyuntikkan HTML.
   ========================================================================== */
(function () {
  'use strict';

  var TZ = '+07:00';                                   // Waktu Indonesia Barat
  var HARI  = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli',
               'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  var BULAN_PENDEK = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul',
                      'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- Pembantu ---------- */
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text || text === 0) e.textContent = text;
    return e;
  }
  var JALUR = {
    kalender: ['M8 2v4', 'M16 2v4', 'M3 10h18', 'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'],
    jam:      ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 7v5l3 2'],
    pin:      ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z', 'M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
    berkas:   ['M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z', 'M14 2v6h6'],
    unduh:    ['M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'],
    surel:    ['M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M22 6l-10 7L2 6'],
    chat:     ['M21 11.5a8.4 8.4 0 0 1-12.8 7.2L3 21l2.3-5.2A8.4 8.4 0 1 1 21 11.5z'],
    orang:    ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z'],
    info:     ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 16v-4', 'M12 8h.01'],
    centang:  ['M20 6L9 17l-5-5'],
    panah:    ['M6 9l6 6 6-6'],
    tema:     ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z']
  };
  function ikon(nama, ukuran) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('width', ukuran || 16);
    s.setAttribute('height', ukuran || 16);
    s.setAttribute('fill', 'none');
    s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', '1.9');
    s.setAttribute('stroke-linecap', 'round');
    s.setAttribute('stroke-linejoin', 'round');
    s.setAttribute('aria-hidden', 'true');
    (JALUR[nama] || []).forEach(function (d) {
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', d);
      s.appendChild(p);
    });
    return s;
  }
  function barisIkon(kelas, nama, teks) {
    var d = el('div', kelas);
    d.appendChild(ikon(nama));
    d.appendChild(el('span', '', teks));
    return d;
  }
  function tampilkanGalat(pesan) {
    var box = document.getElementById('galat');
    if (!box) return;
    box.textContent = pesan;
    box.classList.remove('hidden');
  }

  var P = window.PORTAL;
  if (!P) {
    tampilkanGalat('Isi portal belum dapat dimuat. Muat ulang halaman; bila tetap kosong, hubungi dosen melalui grup kelas.');
    return;
  }

  /* ---------- Tanggal ---------- */
  function keDate(j, jam) {
    if (!j || !j.tanggal) return null;
    var d = new Date(j.tanggal + 'T' + (jam || '00:00') + ':00' + TZ);
    return isNaN(d.getTime()) ? null : d;
  }
  function tglPanjang(j) {
    if (!j || !j.tanggal) return '';
    var p = j.tanggal.split('-');
    var hari = HARI[new Date(j.tanggal + 'T12:00:00' + TZ).getDay()];
    return hari + ', ' + Number(p[2]) + ' ' + BULAN[Number(p[1]) - 1] + ' ' + p[0];
  }
  function jamRentang(j) {
    if (!j || !j.mulai) return '';
    return j.mulai.replace(':', '.') + (j.selesai ? '–' + j.selesai.replace(':', '.') : '') + ' WIB';
  }
  function selisihHari(d) {
    var a = new Date(); a.setHours(0, 0, 0, 0);
    var b = new Date(d.getTime()); b.setHours(0, 0, 0, 0);
    return Math.round((b - a) / 86400000);
  }

  var sekarang = new Date();
  var jadwal = Array.isArray(P.jadwal) ? P.jadwal : [];
  var daftarPertemuan = Array.isArray(P.pertemuan) ? P.pertemuan : [];
  var berikutnyaIdx = -1;

  function hitungStatus(i) {
    var j = jadwal[i];
    var mulai = keDate(j, j && j.mulai);
    var selesai = keDate(j, (j && j.selesai) || (j && j.mulai));
    if (!mulai) return { key: 'belum', label: 'Belum dijadwalkan' };
    if (selesai && sekarang > selesai) return { key: 'selesai', label: 'Selesai' };
    if (sekarang >= mulai) return { key: 'kini', label: 'Sedang berlangsung' };
    if (berikutnyaIdx === -1) { berikutnyaIdx = i; return { key: 'next', label: 'Berikutnya' }; }
    return { key: 'nanti', label: 'Akan datang' };
  }
  var daftarStatus = daftarPertemuan.map(function (_, i) { return hitungStatus(i); });
  var jumlahSelesai = daftarStatus.filter(function (s) { return s.key === 'selesai'; }).length;
  function nomor(i) { return daftarPertemuan[i] ? daftarPertemuan[i].no : i + 1; }

  /* ---------- Kepala ---------- */
  document.getElementById('mk').textContent = P.mataKuliah || '';
  document.getElementById('judul').textContent = P.judul || '';
  document.title = (P.judul || 'Portal bahan') + (P.mataKuliah ? ' — ' + P.mataKuliah : '');

  var fakta = document.getElementById('fakta');
  function tambahFakta(nama, teks) {
    if (!teks) return;
    var li = document.createElement('li');
    li.appendChild(ikon(nama));
    li.appendChild(el('span', '', teks));
    fakta.appendChild(li);
  }
  tambahFakta('kalender', (jadwal.length || 4) + ' pertemuan');
  tambahFakta('jam', '100 menit tiap pertemuan');
  tambahFakta('pin', P.tempat);

  /* ---------- Panel status ---------- */
  var sBox = document.getElementById('status');
  var idxSorot = daftarStatus.findIndex(function (s) { return s.key === 'kini'; });
  if (idxSorot === -1) idxSorot = berikutnyaIdx;

  if (idxSorot > -1) {
    var j = jadwal[idxSorot];
    var s = daftarStatus[idxSorot];
    var p = daftarPertemuan[idxSorot] || {};
    var mulai = keDate(j, j.mulai);

    sBox.appendChild(el('p', 'statuslabel',
      s.key === 'kini' ? 'Sedang berlangsung' : 'Pertemuan berikutnya'));
    sBox.appendChild(el('p', 'statusjudul', 'Pertemuan ' + nomor(idxSorot)));
    if (p.fokus) sBox.appendChild(el('p', 'statusfokus', p.fokus));

    var tgl = tglPanjang(j);
    if (tgl) sBox.appendChild(barisIkon('statusdet', 'kalender', tgl));
    if (j.mulai) sBox.appendChild(barisIkon('statusdet', 'jam', jamRentang(j)));
    if (P.tempat) sBox.appendChild(barisIkon('statusdet', 'pin', P.tempat));

    if (mulai && s.key !== 'kini') {
      var n = selisihHari(mulai);
      var kotak = el('div', 'mundur');
      if (n > 0) {
        kotak.appendChild(el('b', '', n));
        kotak.appendChild(el('span', '', n === 1 ? 'hari lagi' : 'hari lagi'));
      } else {
        kotak.appendChild(el('b', '', '!'));
        kotak.appendChild(el('span', '', 'hari ini'));
      }
      sBox.appendChild(kotak);
    }

    var sebelum = idxSorot > 0 ? daftarPertemuan[idxSorot - 1] : null;
    if (sebelum && sebelum.luar && s.key !== 'kini') {
      var isiTugas = sebelum.luar.replace(/^Sesudah pertemuan \d+:\s*/i, '');
      isiTugas = isiTugas.charAt(0).toUpperCase() + isiTugas.slice(1);
      var tg = el('div', 'tugas');
      tg.appendChild(el('p', '', 'Tugas sebelum Pertemuan ' + nomor(idxSorot)));
      tg.appendChild(el('span', '', isiTugas));
      if (tgl) tg.appendChild(el('small', '', 'Selesaikan sebelum ' + tgl + '.'));
      sBox.appendChild(tg);
    }

    if (p.bawa && p.bawa.length) {
      var sp = el('div', 'siapkan');
      sp.appendChild(el('p', '', 'Yang perlu disiapkan'));
      var ulS = document.createElement('ul');
      p.bawa.forEach(function (t) { ulS.appendChild(el('li', '', t)); });
      sp.appendChild(ulS);
      sBox.appendChild(sp);
    }
  } else if (jadwal.length && jumlahSelesai === jadwal.length) {
    sBox.appendChild(el('p', 'statuslabel', 'Unit selesai'));
    sBox.appendChild(el('p', 'statusjudul', 'Empat pertemuan sudah dilaksanakan'));
    sBox.appendChild(barisIkon('statusdet', 'info',
      'Kirimkan salinan ketik naskah akhir paling lambat tiga hari sesudah pertemuan 4.'));
  } else {
    sBox.appendChild(el('p', 'statuslabel', 'Jadwal'));
    sBox.appendChild(el('p', 'statusjudul', 'Tanggal diumumkan dosen'));
  }

  /* ---------- Penanda kemajuan ---------- */
  var dots = document.getElementById('dots');
  daftarStatus.forEach(function (s, i) {
    var li = el('li', 'dot d-' + s.key);
    li.appendChild(el('span', 'dotnum', nomor(i)));
    var j = jadwal[i];
    var ringkas = '—';
    if (j && j.tanggal) {
      var bg = j.tanggal.split('-');
      ringkas = Number(bg[2]) + ' ' + BULAN_PENDEK[Number(bg[1]) - 1];
    }
    li.appendChild(el('span', 'dotdate', ringkas));
    li.appendChild(el('span', 'sr', 'Pertemuan ' + nomor(i) + ': ' + s.label + '.'));
    li.setAttribute('title', 'Pertemuan ' + nomor(i) + ': ' + s.label);
    dots.appendChild(li);
  });
  document.getElementById('progressTxt').textContent =
    jumlahSelesai + ' dari ' + (jadwal.length || 4) + ' pertemuan selesai';

  /* ---------- Bahan baca ---------- */
  var akhirP1 = jadwal[0] ? keDate(jadwal[0], jadwal[0].selesai || jadwal[0].mulai) : null;
  var bukaTahan = P.bukaTahan === true ||
    (P.bukaTahan === 'auto' && akhirP1 !== null && sekarang > akhirP1);

  var daftarBahan = P.bahan || [];
  var bahanBox = document.getElementById('bahan');
  var siapUnduh = 0;

  daftarBahan.forEach(function (b) {
    var row = el('div', 'item');
    row.appendChild(el('div', 'kode', b.kode));

    var mid = el('div', 'itemteks');
    mid.appendChild(el('h3', '', b.judul));
    mid.appendChild(el('p', '', b.kapan + (b.cetak ? '. Bawa cetakannya ke kelas.' : '.')));
    if (b.berkasInfo) mid.appendChild(barisIkon('berkasinfo', 'berkas', b.berkasInfo));
    row.appendChild(mid);

    var bolehUnduh = b.tersedia && (!b.tahan || bukaTahan);
    if (bolehUnduh) {
      siapUnduh++;
      var a = el('a', 'btn');
      a.href = b.berkas;
      a.setAttribute('download', '');
      a.appendChild(ikon('unduh'));
      a.appendChild(el('span', '', 'Unduh PDF'));
      a.setAttribute('aria-label', 'Unduh PDF ' + b.kode + ': ' + b.judul);
      row.appendChild(a);
    } else {
      row.appendChild(el('span', 'chip wait',
        b.tahan && !bukaTahan ? 'Dibagikan setelah pertemuan 1' : 'Belum diunggah'));
    }
    bahanBox.appendChild(row);
  });
  document.getElementById('hitungBahan').textContent =
    siapUnduh + ' dari ' + daftarBahan.length + ' siap diunduh';

  /* ---------- Empat pertemuan ---------- */
  var pt = document.getElementById('pertemuan');
  daftarPertemuan.forEach(function (p, i) {
    var j = jadwal[i] || {};
    var s = daftarStatus[i] || { key: 'belum', label: 'Belum dijadwalkan' };

    var c = el('article', 'card s-' + s.key);
    var head = el('div', 'cardhead');
    var kiri = el('div', 'cardno');
    kiri.appendChild(el('b', '', p.no));
    kiri.appendChild(el('h3', '', 'Pertemuan ' + p.no));
    head.appendChild(kiri);
    head.appendChild(el('span', 'chip ' + s.key, s.label));

    var tglP = tglPanjang(j);
    var kapanBaris = barisIkon('when', 'kalender',
      tglP ? tglP + ' · ' + jamRentang(j) : 'Tanggal diumumkan dosen');

    var isi = el('div', 'isi');
    if (p.fokus) isi.appendChild(el('p', 'fokus', p.fokus));

    if (p.kegiatan && p.kegiatan.length) {
      isi.appendChild(el('p', 'label', 'Kegiatan di kelas'));
      var olK = el('ol', 'langkah');
      p.kegiatan.forEach(function (t) { olK.appendChild(el('li', '', t)); });
      isi.appendChild(olK);
    }
    if (p.hasil) {
      var hs = el('div', 'hasil');
      hs.appendChild(ikon('centang'));
      var ht = el('div');
      ht.appendChild(el('b', '', 'Hasil pertemuan'));
      ht.appendChild(el('span', '', p.hasil));
      hs.appendChild(ht);
      isi.appendChild(hs);
    }

    isi.appendChild(el('p', 'label', 'Bawa'));
    var ul = document.createElement('ul');
    (p.bawa || []).forEach(function (t) { ul.appendChild(el('li', '', t)); });
    isi.appendChild(ul);

    if (p.luar) isi.appendChild(barisIkon('note', 'info', p.luar));

    if (s.key === 'selesai') {
      // pertemuan yang sudah lewat dilipat; isinya tetap bisa dibuka
      var det = el('details', 'lipat');
      var sum = document.createElement('summary');
      sum.appendChild(head);
      sum.appendChild(kapanBaris);
      var tombol = el('span', 'lipatnya');
      tombol.appendChild(el('span', 'buka', 'Lihat isi pertemuan'));
      tombol.appendChild(el('span', 'tutup', 'Sembunyikan'));
      tombol.appendChild(ikon('panah'));
      sum.appendChild(tombol);
      det.appendChild(sum);
      det.appendChild(isi);
      c.appendChild(det);
    } else {
      c.appendChild(head);
      c.appendChild(kapanBaris);
      c.appendChild(isi);
    }
    pt.appendChild(c);
  });

  /* ---------- Yang perlu diingat ---------- */
  var ol = document.getElementById('aturan');
  (P.aturan || []).forEach(function (t) { ol.appendChild(el('li', '', t)); });

  /* ---------- Angket ---------- */
  if (P.angketUrl) {
    document.getElementById('angketSec').classList.remove('hidden');
    document.getElementById('angketLink').href = P.angketUrl;
  }

  /* ---------- Kontak ---------- */
  var k = P.kontak || {};
  var kOrang = document.getElementById('kontakOrang');
  if (k.nama) {
    kOrang.appendChild(el('b', '', k.nama));
    if (k.peran) kOrang.appendChild(el('span', '', k.peran));
  }
  var kGrid = document.getElementById('kontakGrid');
  (k.kanal || []).forEach(function (c) {
    if (!c.nilai) return;
    var tautan = c.tautan || (/@/.test(c.nilai) ? 'mailto:' + c.nilai : '');
    var kartu = el(tautan ? 'a' : 'div', 'kkartu');
    if (tautan) {
      kartu.href = tautan;
      kartu.rel = 'noopener noreferrer';
      if (/^https?:/.test(tautan)) kartu.target = '_blank';
    }
    var ik = el('div', 'kikon');
    ik.appendChild(ikon(c.ikon || 'info', 20));
    kartu.appendChild(ik);
    var teks = el('div');
    teks.appendChild(el('p', 'kjudul', c.label));
    teks.appendChild(el('p', 'knilai', c.nilai));
    if (c.ket) teks.appendChild(el('p', 'kket', c.ket));
    kartu.appendChild(teks);
    kGrid.appendChild(kartu);
  });

  /* ---------- Kaki ---------- */
  document.getElementById('prodi').textContent = P.prodi || '';
  document.getElementById('peneliti').textContent = P.peneliti ? 'Peneliti: ' + P.peneliti : '';
  if (P.diperbarui) {
    var pd = P.diperbarui.split('-');
    document.getElementById('updated').textContent =
      'Terakhir diperbarui: ' + Number(pd[2]) + ' ' + BULAN[Number(pd[1]) - 1] + ' ' + pd[0];
  }

  /* ---------- Cetak: buka semua kartu yang terlipat ---------- */
  window.addEventListener('beforeprint', function () {
    var semua = document.querySelectorAll('details.lipat');
    for (var i = 0; i < semua.length; i++) semua[i].setAttribute('open', '');
  });

  /* ---------- Tema ---------- */
  var btn = document.getElementById('themebtn');
  var teksTema = document.getElementById('themetxt');
  var urutan = ['auto', 'light', 'dark'];
  var nama = { auto: 'Otomatis', light: 'Terang', dark: 'Gelap' };
  function simpan(v) { try { localStorage.setItem('tema', v); } catch (e) { /* mode privat */ } }
  function ambil() { try { return localStorage.getItem('tema') || 'auto'; } catch (e) { return 'auto'; } }
  function terapkan(v) {
    if (v === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', v);
    teksTema.textContent = nama[v];
    btn.setAttribute('aria-label', 'Tema tampilan: ' + nama[v] + '. Klik untuk mengganti.');
  }
  var tema = ambil();
  terapkan(urutan.indexOf(tema) > -1 ? tema : 'auto');
  btn.addEventListener('click', function () {
    var next = urutan[(urutan.indexOf(ambil()) + 1) % urutan.length];
    simpan(next);
    terapkan(next);
  });
})();
