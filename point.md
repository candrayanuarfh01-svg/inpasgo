# point.md — WebGIS INPASGO! (UTS KIVD)

Sumber: `Kode_HTML_UTS_KIVD_Candra_Yanuar_Fawazul_Haq_2406361132.pdf` (47 halaman, kode `index.html`)
Pemilik: Candra Yanuar Fawazul Haq, NPM 2406361132

> Catatan untuk melanjutkan di akun lain: unggah ulang PDF/HTML aslinya bersama file ini. File ini adalah ringkasan poin, bukan salinan kode penuh.

---

## 1. Gambaran Umum

- Judul: **INPASGO! – WebGIS Informasi Pasar Kota Bogor** (`lang="id"`)
- Tagline hero: "Cari Pasar Boleh, Kehilangan Arah Jangan." / eyebrow "TEMUKAN PASAR LO!"
- Dasar: ekspor **qgis2web** (OpenLayers) + lapisan kustom di atasnya
- Satu file HTML dengan dua "halaman": `#landing` dan `#webmap-page` (ditukar via `showLanding()` / `showMap()`)
- Warna utama hijau `#315b43`, aksen emas `#c7a86c`; ada **mode gelap** (`body.dark`)
- Font: Inter / Segoe UI / Arial

## 2. Dependensi & Struktur File

Resource lokal (`./resources/`): `ol.css`, `fontawesome-all.min.css`, `ol-layerswitcher.css`, `qgis2web.css`, `qgis2web_expressions.js`, `functions.js`, `ol.js`, `ol-layerswitcher.js`, `olms.js`, `Autolinker.min.js`, `qgis2web.js`

Layer (`./layers/`): `JaringanJalanKotaBogor_3.js`, `BatasKecamatan_4.js`, `InformasiPasar_5.js`, `layers.js`

Style (`./styles/`): `JaringanJalanKotaBogor_3_style.js`, `BatasKecamatan_4_style.js`, `InformasiPasar_5_style.js`

Layanan eksternal:
- Basemap: Google Maps (`mt1.google.com`), Esri World Topo Map, Esri World Street Map
- Routing: **Valhalla** `https://valhalla1.openstreetmap.de/route` (polyline presisi 6)

## 3. Landing Page

- Navbar: brand INPASGO!, tombol **TEMA** (dark/light), tombol **Buka Peta**
- Hero: judul, deskripsi, tombol "Jelajahi Peta Interaktif" dan "Pelajari WebGIS", ilustrasi peta SVG
- **Statistik Jaringan Pasar** (3 widget):
  - 13 Total Pasar Terdata (100%, Pasar Rakyat)
  - 6 Kecamatan Terjangkau (100%)
  - >7.000 Pedagang (~85%, Pedagang Aktif)
- **Tentang WebGIS**: 3 kartu fitur (Persebaran Pasar, Informasi Spasial, Eksplorasi dan Akses)
- **Panduan Penggunaan** 3 langkah: Cari lokasi → Buka informasi → Eksplorasi peta
- CTA "Jelajahi Pasar Kota Bogor" + footer
- Responsif: breakpoint 850px dan 600px

## 4. Halaman WebMap (Fitur)

| Komponen | Fungsi |
|---|---|
| Topbar | Brand, tombol Beranda, tombol tema |
| Welcome modal | Popup sambutan INPASGO! sekali per sesi (`window.inpasgoPopupShown`) |
| Pencarian | Cari nama/kecamatan/alamat/jenis pasar, maks 20 hasil, Enter pilih hasil pertama, Esc tutup |
| Ukur | Tool ukur jarak (`ol.interaction.Draw` LineString, hitung `ol.sphere.getLength`) |
| Kompas | Widget panah, berputar mengikuti `change:rotation` view |
| Filter Pasar | Dropdown Kecamatan & Jenis pasar, Atur Ulang, statistik "Pasar tampil" & "Kecamatan" |
| Lapisan Peta | Toggle: lokasi pasar, batas kecamatan, jaringan jalan, rute; tombol Ekspor Pasar Terfilter / Semua |
| Legenda | Lokasi pasar, Jaringan jalan, Rute perjalanan, Batas kecamatan |
| Pilihan Basemap | Google Maps (default), Esri Topographic, Esri Standard; dark mode memakai filter CSS |
| Navigasi Pasar | Moda (Mobil / Jalan kaki / "Sepeda motor" = bicycle), titik awal (GPS / pilih di peta), Buat Rute, Cari Pasar Terdekat; panel bisa ditutup & dibuka lagi |
| Popup Info Pasar | 6 bagian: Identitas, Fasilitas & Kapasitas, Komoditas, Pantauan Harga Pangan, Aksesibilitas, Pembaruan & Sumber; tombol Fokuskan Pasar & Buat Rute |
| Daftar Belanja | Panel to-do dengan checkbox & hapus, disimpan di `localStorage` (`webgis_shopping_list`) |
| Umpan Balik | Modal form nama + pesan (hanya menampilkan pesan terima kasih, tidak mengirim ke server) |
| Hapus Rute | Tombol muncul setelah rute dibuat |
| Status toast | Fungsi `message(text, duration)` |

## 5. Logika JavaScript Penting

- IIFE `"use strict"`, state global objek `S` (map, layer, marker, filter, origin, draw, dsb.)
- Pembantu: `esc()` (escape HTML), `norm()` (normalisasi teks: hilangkan aksen, lowercase), `field()` (cari atribut dengan alias/regex), `marketName/district/address/marketType/manager`, `pointCoord`
- `findLayer()` menemukan layer qgis2web lewat nama global (`lyr_InformasiPasar_5`, dll) atau pencocokan judul
- Layer pasar asli disembunyikan, diganti `S.marketDisplay` (Vector + **Cluster**, distance 20); ikon SVG rumah, terpilih berwarna emas `#c7a04c`
- Klik cluster → zoom fit + pesan; klik titik tunggal → `buildPopup`
- `distanceMeters` = rumus Haversine, dipakai `findNearest()`
- `routeTo()`: POST ke Valhalla, decode polyline, gambar garis putih (8px) + biru `#3478db` (4px), fit ke extent, tampilkan jarak (km) & waktu (menit)
- `exportGeoJSON()`: ekspor EPSG:4326 ke `pasar_kota_bogor_semua.geojson` / `pasar_kota_bogor_terfilter.geojson`
- Inisialisasi dengan polling `setInterval` 300 ms, maks 40 percobaan, sampai map qgis2web siap
- Style kustom: batas kecamatan (garis putus abu `#858e89`), jalan (kuning `#e0a32e`)

## 6. Data Manual `MANUAL_MARKET_DATA` (13 pasar)

Harga acuan rata-rata Kota Bogor (`hargaAcuanBogor`, sumber PIHPS): beras Rp16.600/kg, gula Rp19.200/kg, minyak goreng Rp23.300/liter, telur Rp26.750/kg, ayam Rp40.500/kg, cabai merah Rp65.000/kg, bawang merah Rp34.500/kg. Semua pasar memakai harga yang sama.

| Pasar | Kios | Los | Pedagang | Luas | Catatan |
|---|---|---|---|---|---|
| Pasar Tekum | – | – | – | – | 05.00–15.00 |
| Pasar Tanah Baru | 14 | 126 | 140 | – | perlu konfirmasi pengelola |
| Pasar Taman Kencana | – | – | – | – | 06.00–16.00 |
| Pasar Sukasari | 108 | 32 | 173 | – | 04.00–16.00 |
| Plaza Bogor | – | – | – | – | status: tidak beroperasi di beberapa titik |
| Pasar Pamoyanan | – | – | – | – | – |
| Pasar Padasuka | 64 | 150 | 374 | 2.168 m² | – |
| Pasar Merdeka | 467 | 262 | 937 | 5.985 m² tanah / 6.290 m² bangunan | Jl. Perintis Kemerdekaan |
| Pasar Kebon Kembang Blok A, B, F & G | 1.702 | 58 | 2.298 | beda per blok | Jl. Dewi Sartika |
| Pasar Jambu Dua | – | 336 | – | 6.124 m² | sentra kuliner & pertanian |
| Pasar Gunung Batu | 168 | 98 | 292 | 2.495 m² / 2.778 m² | Jl. Mayjen Ishak Juarsa |
| Pasar Devries | – | – | – | 400 m² | – |
| Pasar Baru Bogor | 2.043 | 199 | 2.970 | 7.367 m² / 26.232 m² | pusat kota |

- Tanggal pembaruan semua: 2026-10-16
- Pengelola umum: Perumda Pasar Pakuan Jaya (Jambu Dua juga PT Bogor Artha Makmur)
- Sumber: PIHPS Kota Bogor, profil resmi Perumda Pasar Pakuan Jaya
- Data kosong ditampilkan sebagai "Data belum tersedia" / "Belum diisi"

## 7. Temuan & Catatan Perbaikan

1. **Artefak PDF (bukan bug kode asli)**: beberapa baris tampil rusak karena konversi PDF, misalnya `const ds=("𝑑𝑖𝑠𝑡𝑟𝑖𝑐𝑡 − 𝑓𝑖𝑙𝑡𝑒𝑟")`, `("𝑓𝑒𝑒𝑑𝑏𝑎𝑐𝑘 − 𝑏𝑢𝑡𝑡𝑜𝑛"). 𝑜𝑛𝑐𝑙𝑖𝑐𝑘`, dan `costing=("𝑡𝑟𝑎𝑛𝑠𝑝𝑜𝑟𝑡 − 𝑚𝑜𝑑𝑒")`. Aslinya diduga `$("district-filter")`, `$("feedback-button").onclick`, `$("transport-mode").value`. Jangan salin dari PDF, pakai file HTML asli.
2. Ada baris yang terpotong oleh pembungkus halaman PDF (URL Esri dan beberapa string); periksa saat menyalin.
3. Teks heading "Sepeda motor" memakai nilai `bicycling` (Valhalla `bicycle`) — rute sepeda, bukan motor; label bisa menyesatkan.
4. Umpan balik tidak benar-benar terkirim (hanya toast); bila perlu hubungkan ke Google Forms / backend.
5. Tile Google (`mt1.google.com`) tidak resmi, berpotensi dibatasi; pertimbangkan alternatif.
6. Statistik landing page (13 pasar, 6 kecamatan, >7.000 pedagang) ditulis manual (hardcode); jumlah pedagang dari data tabel di atas yang terisi hanya sekitar 7.184, sedangkan banyak pasar belum punya data.
7. `Plaza Bogor` masuk daftar tapi berstatus tidak beroperasi di beberapa titik; pertimbangkan penandaan khusus.
8. Komentar kode `REVISI KALI INI: MENGUBAH URUTAN LEGENDA` masih tertinggal di HTML (perlu dibersihkan sebelum pengumpulan).

## 8. Ide Lanjutan (belum dikerjakan)

- Memastikan semua baris rusak di poin 7.1 benar sebelum dikumpulkan
- Melengkapi data "Data belum tersedia" dari sumber resmi
- Menambah pembaruan harga per pasar (bukan acuan rata-rata kota)
- Membuat laporan/penjelasan UTS dari struktur di atas

---

## 9. Hasil Review (sesi pengembangan storymap)

Catatan: review ini berdasarkan ringkasan point_inpasgo.md, bukan kode asli. Untuk implementasi perlu index.html + folder resources/layers/styles.

### Kekurangan Data & Konten
- Data pasar banyak kosong (kios/los/pedagang/luas "Data belum tersedia") di sekitar 6 dari 13 pasar
- Harga pangan sama untuk semua pasar (rata-rata kota) -> kurang informatif per pasar
- Statistik landing hardcode (13, 6, >7.000, persentase 100%/85% tidak jelas dasar hitungnya)
- Tidak ada foto pasar, hari/jam ramai, kontak pengelola, rute angkot
- Plaza Bogor berstatus tidak beroperasi tapi tampil setara pasar lain

### Kekurangan Fungsi & UX
- Label "Sepeda motor" memakai routing bicycle (menyesatkan)
- Umpan balik tidak terkirim ke mana pun
- Rute bergantung server publik Valhalla tanpa fallback/pesan error jelas
- Basemap Google tile tidak resmi; atribusi sumber data belum jelas
- Belum ada pencarian komoditas ("di pasar mana beli cabai?")
- Belum ada analisis spasial (area layanan/buffer, kecamatan tanpa pasar)
- Belum ada link bagikan (permalink) ke pasar tertentu
- Belum ada tutorial/onboarding di peta, loading indicator, atau cek aksesibilitas (kontras, keyboard, alt)
- Inisialisasi lewat polling 300 ms rapuh; satu file HTML besar sulit dirawat
- Komentar "REVISI KALI INI..." masih tertinggal; baris rusak artefak PDF harus dicek

## 10. Saran Pengembangan (prioritas)

**P1 – Wajib (inti tugas)**
- Storymap di landing page (scrollytelling), lihat bagian 11
- Perbaiki label moda "Sepeda" atau tambah moda motor yang benar
- Bersihkan komentar sisa, cek baris rusak, ganti statistik hardcode jadi dihitung dari layer
- Atribusi data + halaman "Sumber & Metadata"

**P2 – Nilai tambah besar**
- Grafik (Chart.js): kapasitas pedagang per pasar, jumlah pasar per kecamatan
- Cari komoditas + filter status operasional
- Tombol "Lihat di Peta" dari storymap -> buka WebMap fokus ke pasar (deep link hash)
- Analisis buffer 1 km/2 km dan indikasi wilayah belum terlayani
- Foto + jam operasional + kontak per pasar di popup
- Form umpan balik ke Google Forms

**P3 – Poles**
- Bagikan link, cetak/ekspor peta PNG, bahasa ID/EN
- Mode ramah mobile (bottom sheet), onboarding tur singkat
- Rute alternatif / info angkot, tren harga mingguan (data PIHPS)

## 11. Rancangan Storymap (landing page)

Format: scrollytelling, peta OpenLayers menempel di sisi, teks bergulir; step dipicu IntersectionObserver, peta bergerak dengan view.animate.

1. Pembuka: "Cari Pasar Boleh, Kehilangan Arah Jangan" (peta Kota Bogor)
2. Mengapa pasar penting bagi warga Bogor
3. Sebaran 13 pasar (marker muncul bertahap)
4. Per kecamatan: zoom ke tiap kecamatan, jumlah pasar
5. Pasar terbesar: Baru Bogor, Kebon Kembang, Merdeka (grafik kios/pedagang)
6. Komoditas & harga acuan PIHPS (kartu angka)
7. Akses: jaringan jalan & contoh rute
8. Kesenjangan layanan (buffer) -> area kurang terlayani
9. CTA: "Jelajahi Peta Interaktif" + "Lihat di Peta" per pasar

## 12. Langkah Berikutnya
- Unggah index.html asli + folder resources/layers/styles agar storymap bisa dibuat langsung
- Tentukan: storymap di dalam index.html (tanpa library, IntersectionObserver) atau halaman terpisah
- Tentukan target hosting (GitHub Pages?) dan tenggat tugas

---

## 13. Sesi 8 Des 2026: Storymap sejarah pasar (SELESAI DIKERJAKAN)

Permintaan: sejarah tiap pasar di storymap; peta yang menyambungkan tiap pasar berisi sejarah dll; storymap digabung ke HTML yang ada.

### File
- File utama: `HTML WEBGIS INPASGO.html` (BUKAN `index.html`; index.html = ekspor qgis2web polos, tidak diubah)
- Paket hasil: `INPASGO_storymap.zip` (seluruh folder proyek + point.md)

### Yang dibuat
- Halaman ketiga `#storymap-page`; tombol Storymap di landing & webmap, "Baca Sejarah Pasar" di hero
- Scrollytelling: teks kiri, peta menempel kanan (di ponsel: peta di atas)
- 13 pasar bernomor tersambung garis (urutan cerita, bukan rute jalan); klik titik -> ringkasan -> "Baca sejarahnya"
- Tiap bab: era, sejarah, info pasar, tautan sumber, tombol "Lihat di Peta Interaktif"
- Isi cerita ada di array `STORY` (urutan array = urutan di peta)
- Urutan: Baru Bogor, Plaza Bogor, Sukasari, Padasuka, Pamoyanan, Gunung Batu, Merdeka, Devries, Kebon Kembang, Tekum, Taman Kencana, Tanah Baru, Jambu Dua
- Basemap storymap: Esri World Street Map

### Data yang diubah
- Kunci "Plaza Bogor" -> "Pasar Plaza Bogor" (bug: popup Plaza sebelumnya "Belum diisi")
- Status/jam/hari Pasar Baru Bogor & Plaza Bogor: gedung dibongkar 2026 (parkir Plaza: eks lahan dipakai sementara)

### WAJIB DICEK sebelum dikumpulkan
- Koordinat Pasar Tekum (sumber: kawasan Kemang; titik layer dekat pusat kota)
- Pasar Merdeka: apakah pedagang sudah pindah ke gedung baru (jadwal Nov 2026); angka kios/los masih lama
- Sukasari: angka kios/pedagang mungkin sebelum revitalisasi (nama baru: Pasar Gembrong Sukasari)
- Pasar Baru Bogor masih bisa dipilih untuk rute / pasar terdekat walau gedung dibongkar
- Statistik landing (13 pasar, >7.000 pedagang) masih memuat data pasar yang dibongkar
- Gunung Batu: SNI ditulis 2021 (berita saat penyerahan); berita 2026 menyebut 2024
- Tahun berdiri belum ditemukan: Pamoyanan, Gunung Batu, Devries, Taman Kencana, Tanah Baru (sebelum 2023)
- 1770 (Pasar Bogor), 1881 (Kebon Kembang), Pasar Mardika (Merdeka), Cunpok (Padasuka) dari sumber non-arsip

### Pengujian
- Browser headless desktop 1366px & ponsel 390px: navigasi 13 bab, klik titik, "Lihat di Peta", mode gelap OK
- Ubin basemap internet tidak termuat saat uji (belum dicek tampilannya)
- Satu error console bawaan qgis2web.js baris 98 (sudah ada sebelum perubahan)

### Belum dikerjakan
- Saran bagian 10 lainnya (label sepeda motor, grafik, buffer, umpan balik, dll)

---

## 14. Sesi 8 Des 2026 (lanjutan): Upgrade v2 (SELESAI DIKERJAKAN)

Permintaan: kredit pembuat, update informasi (harga, komoditas), gambar tiap pasar, fitur baru yang berguna di peta interaktif dan storymap.

### Kredit
- "Candra Yanuar Fawazul Haq" / "2406361132" tampil di: footer landing (+ tautan Tentang), chip bawah peta interaktif (disembunyikan di layar <600px), popup sambutan, modal "Tentang", pojok storymap, kartu pengantar & penutup storymap, meta author, komentar HTML.

### Data diperbarui
- Harga: array `PRICES` (PIHPS Bank Indonesia, rata-rata NASIONAL, 7–8 Des 2026): beras medium I 16.800; gula lokal 20.050 (8 Des); minyak goreng kemasan 23.550; telur 29.500; ayam 38.700; daging sapi 1 153.250; cabai merah besar 64.400; keriting 80.150; rawit merah 94.100; bawang merah 39.500; bawang putih 38.350. Ada tren naik/turun. Ganti angka cukup di `PRICES` + `PRICE_DATE_TEXT`.
- Label sumber diganti jadi "acuan nasional PIHPS" (sebelumnya tertulis "Kota Bogor", padahal tidak diverifikasi per kota). Tanggal pembaruan semua pasar: 2026-12-08.
- Pasar Merdeka: gedung baru ±90% (Agu 2026), konsep pasar bersih, kapasitas ±450 pedagang; media 1 Okt 2026 melaporkan ±500 kios pasar masih kosong. Status/cerita diperbarui + 2 sumber baru.

### Fitur baru
- Gambar tiap pasar (popup peta, kartu storymap, galeri landing, popup titik storymap). Memuat `images/pasar-<slug>.jpg`; jika tidak ada, tampil ilustrasi SVG buatan (belum ada foto asli: lingkungan tanpa internet). Daftar nama file ada di `images/README.txt`.
- Status "Buka sekarang / Tutup / Tidak beroperasi" (waktu WIB) di popup + filter "Hanya yang buka sekarang".
- Filter komoditas; pencarian kini juga mencocokkan komoditas.
- Jangkauan layanan: lingkaran radius 500 m / 1 km / 2 km.
- Modal Harga Pangan, modal Statistik (grafik batang pedagang, kios+los, pasar per kecamatan), modal Tentang.
- Daftar belanja: tombol cepat + estimasi biaya dari harga acuan.
- Tautan langsung: `#pasar=<slug>`, `#cerita=<n>`, `#peta`; tombol "Salin tautan" di popup dan bab storymap.
- Storymap: gambar tiap bab, grafik skala pedagang, dropdown loncat bab, tombol panah ← →.
- Landing: statistik dihitung otomatis dari data (13 pasar, 6 kecamatan, 7.184 pedagang tercatat dari 7 pasar), bagian harga terbaru, galeri 13 pasar.
- Perbaikan: moda "Sepeda motor" kini memakai `motor_scooter` Valhalla; ditambah moda "Sepeda" terpisah. Komentar "REVISI KALI INI" dihapus.

### Pengujian (headless Chromium, 1366px & 390px)
- Landing, galeri, popup, 3 modal, filter, buffer, belanja (Rp59.025 sesuai hitung manual), storymap, deep link #pasar=merdeka dan #cerita=6: OK.
- Error console tunggal qgis2web.js baris 98 sudah ada di file asli.
- Basemap online belum bisa dicek tampilannya (tanpa internet saat uji); rute Valhalla belum diuji.

### Catatan / WAJIB DICEK
- Harga di aplikasi = rata-rata nasional, bukan harga per pasar Kota Bogor (data per kota tidak ditemukan terbuka). Sumber PIHPS bervariasi antar artikel (mis. bawang merah 39.500 vs 45.650 pada 7–8 Des); dipakai angka BI/detik 7 Des.
- Foto asli belum ada; ilustrasi hanya pengganti.
- Masih berlaku dari sesi 13: koordinat Tekum, angka Sukasari lama, Baru Bogor masih bisa dipilih untuk rute, tahun berdiri beberapa pasar belum ditemukan.
- Umpan balik masih hanya toast (belum terkirim).

### Ide berikutnya
- Taruh foto asli di images/; hubungkan umpan balik ke Google Forms; tren harga mingguan; info angkot; analisis wilayah belum terlayani (buffer gabungan); mode tur/onboarding.

---

## 15. Sesi 8 Des 2026 (lanjutan): Perbaikan UI peta interaktif v3 (SELESAI DIKERJAKAN)

Permintaan: popup tidak menumpuk, kompas dipindah, filter bisa dipencet, garis tepi hijau mode terang, tombol stop/hapus ukur.

### Yang diubah di `HTML WEBGIS INPASGO.html`
- **Popup Informasi Pasar** digeser ke atas (`top:82px`, sebelumnya 133px). Fungsi `layoutPopup()` membatasi tinggi popup agar berhenti di atas panel Daftar Belanja (bila terbuka) atau deretan tombol bawah (Harga, Statistik, Tentang, Umpan Balik). Di ponsel popup ditumpuk di atas panel belanja. Terpasang via MutationObserver/ResizeObserver/resize.
- **Kompas** pindah ke kiri peta, tepat di utara panel Filter Pasar (desktop `top:84px; left:12px`; ponsel `top:116px`, panel kiri digeser ke `top:152px`).
- **Filter Pasar**: logika sudah benar (diuji 13 -> 7 -> 5). Perbaikan: panel kiri `z-index` naik ke 1050 agar tidak tertutup lapisan lain, listener `change`+`input` untuk semua dropdown, `applyFilters()` kini memaksa re-render cluster (`source.changed()` + `map.render()`), pemasangan handler ganda dihapus.
- **Mode terang**: garis tepi hijau `#2f7a49` 2px + glow hijau untuk panel, topbar, popup, modal, panel belanja, hasil pencarian, kolom cari, tombol bawah, kompas, chip kredit, popup storymap. Blok CSS "MODE TERANG" di akhir `<style>`.
- **Ukur**: tombol baru **"✕ Hapus Ukur"** (muncul setelah ada garis) menghapus garis + label jarak; tombol Ukur jadi "Selesai Ukur" untuk berhenti; label jarak ditampilkan di ujung garis. Fungsi `stopRuler()`, `clearRuler()`, `toggleRuler()`.

### Pengujian (Chromium headless, 1366x768 dan 390x780)
- Filter, reset, popup+belanja tidak tumpang tindih (popup berakhir 8px di atas panel belanja), kompas di kiri, ukur -> selesai -> hapus: OK.
- Error console tunggal `qgis2web.js:98` sudah ada sejak file asli.

### Catatan
- Penyebab filter "tidak bisa dipencet" di browser asli tidak bisa direproduksi di headless; jika masih bermasalah, sebutkan browser/perangkat dan ukuran layar.
- Basemap online & rute Valhalla belum bisa diuji (tanpa internet).

---

## 16. Sesi 8 Des 2026: Review kekurangan WebGIS (pendapat Claude)

### Data & akurasi (paling berisiko)
- Harga = rata-rata nasional PIHPS, bukan harga per pasar Kota Bogor; di UI harus jelas berlabel "acuan nasional".
- Data kios/los/pedagang/luas kosong di sekitar 6 dari 13 pasar; angka Sukasari & Merdeka kemungkinan lama (sebelum revitalisasi).
- Koordinat Pasar Tekum diragukan; Pasar Baru Bogor & Plaza Bogor (gedung dibongkar) masih bisa dipilih untuk rute.
- Foto asli belum ada (masih ilustrasi SVG); tahun berdiri beberapa pasar belum ditemukan.
- Statistik landing (13 pasar, >7.000 pedagang) masih memuat pasar yang dibongkar.

### Fungsi & analisis spasial
- Belum ada analisis spasial sungguhan: buffer gabungan, kecamatan tanpa pasar, wilayah belum terlayani (sekarang hanya lingkaran per pasar).
- Rute bergantung Valhalla publik tanpa fallback; belum diuji online. Basemap Google tile tidak resmi.
- Umpan balik hanya toast, belum terkirim ke mana pun.
- Filter "tidak bisa dipencet" di browser asli belum terkonfirmasi penyebabnya (tidak bisa direproduksi headless).

### UX
- Belum diuji di perangkat nyata (ponsel, Safari/iOS, layar kecil); panel kiri padat di layar pendek.
- Belum ada onboarding/tur, loading indicator, cek aksesibilitas (kontras, keyboard, alt).
- Satu file HTML ~150 KB berisi CSS+JS+data; sulit dirawat; init via polling 300 ms.

### Dokumentasi tugas
- Belum ada halaman Sumber & Metadata/atribusi lengkap; belum ada laporan UTS dari struktur ini.

### Prioritas saran
1. Uji di perangkat nyata + online (filter, rute, basemap). 2. Rapikan data (hapus/tandai pasar dibongkar, isi kosong, label harga). 3. Hubungkan umpan balik ke Google Forms. 4. Analisis wilayah belum terlayani. 5. Foto asli + halaman sumber.

---

## 17. Sesi 8 Des 2026: Perbaikan performa & tampilan ponsel v4 (SELESAI DIKERJAKAN)

Laporan pengguna: di ponsel lambat/patah-patah, popup tumpang tindih; di mode desktop (ponsel) tidak bisa dipencet apa-apa. Situs sudah di GitHub Pages: https://candrayanuarfh01-svg.github.io/inpasgo/ (repo candrayanuarfh01-svg/inpasgo, branch main, root). Di repo file utama bernama `index.html`.

### Penyebab ditemukan
- `layers/JaringanJalanKotaBogor_3.js` 3,2 MB (4.261 ruas, 23 atribut tak terpakai, koordinat 15 desimal).
- Handler hover/highlight bawaan qgis2web (`onPointerMove`, `pointerOnFeature`) memindai semua fitur di semua layer pada setiap gerakan jari/mouse (doHighlight=true). Inilah dugaan utama penyebab UI terasa beku / tidak bisa dipencet.
- Kanvas peta ponsel dpr 3 terlalu besar.

### Perbaikan
- Layer jalan dirampingkan: 3,2 MB -> 1,0 MB (titik 37.442 -> 20.825, toleransi ±1,3 m, hanya atribut NAMRJL & REMARK). Salinan asli tidak disertakan.
- Hover/highlight qgis2web dimatikan (`window.doHover/doHighlight=false` + `map.un('pointermove',...)`) di `initialize()`.
- Ponsel layar sentuh dpr>2: `S.map.pixelRatio_=2` (kanvas 1170x2340 -> 780x1560).
- Ponsel (<=600px): jaringan jalan mati default (bisa dinyalakan di Lapisan Peta); panel kiri disembunyikan di balik tombol **☰ Menu** (kiri bawah); bar bawah satu baris yang bisa digeser; popup pasar dan Daftar Belanja saling menutup; menu tertutup otomatis saat peta disentuh/popup dibuka.
- Benchmark headless (CPU 4x, tanpa GPU): drag peta 18,8 dtk -> 11,9 dtk; tanpa jalan 8,9 dtk. Angka hanya perbandingan relatif, bukan kecepatan di ponsel asli.
- Uji tap sentuh (390x780): filter 13->7->13, menu, popup, belanja, modal harga OK; tanpa error baru.

### Cara update GitHub
Unggah ulang `index.html` dan `layers/JaringanJalanKotaBogor_3.js` (Add file -> Upload files, timpa), commit, tunggu 1-3 menit, refresh dengan Ctrl+F5 / buka tab privat.

### Belum / catatan
- Belum diuji di ponsel asli (hanya emulator). Mode gelap memakai filter CSS pada basemap yang berat di ponsel; bila lambat pakai mode terang.
- Rute Valhalla dan basemap online masih belum teruji.

---

## 18. Sesi 18 Des 2026: Upgrade v5, landing baru + peta 3D (SELESAI DIKERJAKAN)

Permintaan: landing page eye-catching dan informatif, ganti kata tidak sopan, basemap tampil 3D di peta interaktif. File: `index.html` (paket `INPASGO_github_v5.zip`).

### Landing page
- Hero baru gelap hijau: judul "Semua pasar Kota Bogor, dalam satu peta.", 3 tombol (peta interaktif, peta 3D, sejarah), angka pasar/kecamatan/pedagang diambil dari statistik otomatis, ilustrasi peta berlapis 3D (lahan, jalan, pin berdenyut), pita nama 13 pasar berjalan.
- Fitur jadi 6 kartu (ditambah Peta 3D, Harga & daftar belanja, Rute & pasar terdekat).
- Kata diganti: "TEMUKAN PASAR LO!" dihapus; teks ilustrasi "aja/ga ya" dihapus; toast umpan balik jadi "Masukan Anda sangat berarti." (sebelumnya menyatakan terkirim, padahal tidak).
- Font judul Fraunces (Google Fonts, cadangan Georgia).

### Peta 3D
- Tombol **3D** (tengah atas peta), **Satelit**, **Putar** (orbit otomatis). Memakai MapLibre GL lokal (`resources/maplibre-gl.js/.css`, v4.7.1), dimuat hanya saat 3D dibuka.
- Basemap: OpenFreeMap "liberty" (gedung 3D), relief dari tile elevasi Terrarium (AWS) dengan hillshade, langit/kabut, citra Esri opsional.
- Overlay di 3D: 13 pin pasar (ikut filter, klik membuka popup yang sama), batas kecamatan, rute. Kembali ke 2D menyamakan posisi peta. Deep link: tombol "Coba peta 3D" di landing.
- Layer jalan qgis2web tidak ditampilkan di 3D (jalan sudah ada di basemap).

### Pengujian (headless, tile offline)
- Landing tampil, 3D terbuka, 13 pin, popup pasar dari pin, kembali ke 2D: OK.
- BELUM TERUJI: tampilan tile asli (butuh internet), relief, gedung 3D, citra satelit, performa di ponsel. Mode gelap 3D memakai filter CSS.
- Error lama `qgis2web.js:99` masih ada (bawaan). MapLibre sempat mencatat "Attempting to run()" saat tile offline.

### Catatan
- Tile OpenFreeMap/AWS/Esri gratis tanpa API key, tetapi tergantung layanan publik.
- Foto asli pasar dan koordinat Tekum masih WAJIB DICEK (lihat bagian 14).

---

## 19. Sesi 18 Des 2026 (lanjutan): Perbaikan 3D v6 (SELESAI DIKERJAKAN)

Permintaan: 3D masih lemot dan belum beroperasi baik; simbol pasar dibuat 3D; ada bagian yang tertumpuk popup lain.

### Performa 3D
- Simbol pasar kini digambar di GPU (layer fill-extrusion + circle + symbol), bukan 13 elemen HTML; label bertabrakan otomatis disembunyikan.
- antialias mati, pixelRatio dibatasi 1,5, fadeDuration 0, tile elevasi maxzoom 12, hillshade dibuang, filter CSS mode gelap pada kanvas 3D dibuang (3D selalu tampil terang).
- Relief dapat dimatikan lewat tombol Relief (default MATI di layar sentuh/ponsel). Putar memakai satu animasi `rotateTo` (bukan setBearing tiap frame).
- Pencarian/pemasangan terrain ditunda 60 ms setelah load untuk menghindari error render ganda.

### Simbol 3D
- Menara heksagon per pasar: tinggi mengikuti jumlah pedagang (data kosong = tinggi tetap), tutup emas. Warna: hijau = buka, merah = tutup, abu = tidak beroperasi, oranye = jam belum diketahui. Cincin emas di dasar agar terlihat saat zoom jauh. Klik menara = popup + kamera terbang ke pasar.

### Tumpang tindih (diuji otomatis di 1366, 1000, 768, 390 px, dengan dan tanpa popup)
- Kontrol bawaan MapLibre di kiri atas (tertutup topbar/kompas) dibuang; diganti kontrol sendiri (+, -, Relief, Satelit, Putar, 2D) di kanan bawah. Kontrol bergeser ke kiri popup saat popup/Daftar Belanja terbuka; di ponsel disembunyikan saat popup terbuka.
- Atribusi peta diciutkan jadi ikon (i), diletakkan di atas bar tombol bawah.
- Popup pasar di layar 601-1100 px turun di bawah kolom pencarian (sebelumnya menimpa). Kredit pembuat di bawah disembunyikan di layar <1180 px (tetap ada di modal Tentang).
- Kompas diklik = utara di atas. Tombol "Mode 3D" juga ada di panel Pilihan Basemap.

### Belum teruji
- Gambar GPU (menara, relief, gedung, satelit) TIDAK bisa dilihat di lingkungan uji (headless tanpa internet, GL tidak menggambar geometri). Yang teruji: data 13 pasar -> 26 bentuk, klik menara membuka popup, tidak ada tumpang tindih elemen, kembali ke 2D.
- Kecepatan di ponsel asli belum diukur. Jika masih lemot: matikan Relief dan Satelit.


## Sesi 19 Des 2026 (v7)
- AKAR MASALAH 3D macet: Relief (terrain) menyala otomatis di desktop (pointer bukan coarse) -> peta tidak responsif. Kini relief OFF default + auto-off bila FPS < 6.
- 3D diperkuat: deteksi WebGL, pemuat lib dengan cadangan CDN, style cadangan raster Esri (timeout 9 dtk), kartu status/gagal + Coba lagi / Kembali ke 2D, tap toleran (bbox 14px + terdekat 44px), tombol aman sebelum style siap, Esc keluar 3D, showLanding menutup 3D.
- Bug slug 'Devries' (kapital) -> 'devries' (gambar 404 di GitHub Pages).
- qgis2web.js: error closer.onclick null diberi guard.
- Landing baru: 'Pasar hari ini' (peta SVG mini dari data layer, status buka WIB, pencarian cepat, aksi cepat), ticker harga, FAQ, progress bar scroll, tombol ke atas, animasi reveal.
- Belum: uji di GPU/HP asli, foto asli pasar, umpan balik, halaman Sumber, laporan UTS.

## Sesi 19 Des 2026 (v8)
- Mode 3D DIHAPUS total (CSS, HTML, JS, maplibre-gl.js/css, tombol di basemap, fitur di landing). Penyebab sebelumnya tetap dicatat: terrain default menyala membuat peta macet.
- Landing didesain ulang menyeluruh tanpa info ganda: Hero (peta mini SVG live status buka WIB + pencarian + aksi cepat) -> Statistik -> Harga -> Galeri -> Fitur -> Panduan -> FAQ -> CTA dua kartu (Peta/Storymap) -> Footer. KPI hero, marquee, ticker, dan bagian 'Pasar hari ini' terpisah dibuang karena duplikat.
- Batas kecamatan bertipe MultiLineString (bukan polygon).
- Peta interaktif: panel kaca, search bulat, chip 'N buka' (klik = filter buka), tombol Pusatkan & Layar penuh, pintasan '/' fokus cari.
- Storymap: bar progres baca, bab aktif menyala, kartu beraksen, kontrol bulat, panah kiri/kanan ganti bab.
- Belum: uji HP asli, foto asli pasar, umpan balik terhubung, halaman Sumber, laporan UTS.

## Sesi 19 Des 2026 (v9): perbaikan popup pasar hilang, landing baru, storymap jelas (SELESAI DIKERJAKAN)

Laporan pengguna: (1) landing: hapus kolom cari pasar + animasi peta yang bisa diklik, ganti yang fresh dan hanya tampilan; (2) storymap: kartu cerita pudar seperti berkabut; (3) KRUSIAL: popup informasi pasar di peta interaktif hilang semua saat titik diklik. File: `index.html` (paket `INPASGO_github_v9.zip`).

### Akar masalah popup hilang (v8)
- Di v7 `resources/qgis2web.js` diberi guard `if (closer) closer.onclick = ...`. Akibatnya skrip bawaan qgis2web berjalan sampai akhir dan mendaftarkan handler `onSingleClickFeatures` + `onSingleClickWMS`.
- Handler bawaan itu memanggil `closer.blur()` padahal `closer` null -> melempar error ("Cannot read properties of null (reading 'blur')") dan OpenLayers berhenti memanggil handler berikutnya, sehingga `buildPopup` milik INPASGO tidak pernah jalan.
- Di v4 tidak terjadi karena error di baris 99 membatalkan sisa skrip qgis2web (handler bawaan tak pernah terdaftar).
- Terbukti: v8 `singleclick` bawaan 3 listener, klik titik tidak membuka popup; v4 1 listener, popup terbuka.

### Perbaikan
- `qgis2web.js`: overlay popup bawaan memakai `div` dummy (tidak lagi memakai elemen `#popup` kita).
- `index.html` `initialize()`: `S.map.un("singleclick", onSingleClickFeatures/onSingleClickWMS)`.
- Diuji (headless Chromium): klik semua titik pasar di 1366px dan tap di 390px (sentuh) -> popup terbuka, tanpa error konsol.
- `layoutPopup`: di layar <1500px popup turun di bawah toolbar (tombol Pusatkan/Layar penuh tidak tertutup lagi).

### Landing page
- Kolom cari pasar + hasil pencarian DIHAPUS.
- Pengganti: panel **Denyut Pasar** (hanya tampilan): angka pasar buka sekarang, jam WIB, grafik 24 jam jumlah pasar buka per jam (dihitung dari `jamOperasional`), batang emas = jam sekarang, catatan jam paling pagi/akhir dan jam paling ramai.
- Animasi hero diganti **radar**: cakram hijau miring 3D melayang, batas kecamatan tergambar sendiri, sapuan radar berputar (9 dtk), titik pasar berkedip saat disapu, 4 chip komoditas melayang. `pointer-events:none`, tidak bisa diklik, hormati `prefers-reduced-motion`, chip disembunyikan di ponsel.
- Tombol aksi cepat (Buka peta, Buka sekarang, Terdekat, Storymap) tetap berfungsi.

### Storymap
- Penyebab pudar: `opacity:.45` pada `.story-card` (CSS lama) ditumpuk `opacity:.45` pada `.story-step` (v8) + observer `.act`.
- Kini kartu selalu opacity 1, latar putih solid (gelap solid di mode gelap), teks kontras; bab aktif ditandai garis hijau + glow. Observer `.act` dimatikan, memakai `.active` bawaan.

### Catatan / belum
- Animasi radar dan tampilan di perangkat asli belum diuji (hanya headless). Basemap online dan rute Valhalla masih belum teruji.
- Masih belum: foto asli pasar, umpan balik ke Google Forms, halaman Sumber & Metadata, laporan UTS, analisis wilayah belum terlayani, cek koordinat Pasar Tekum.
- Cara update GitHub: unggah ulang `index.html` dan `resources/qgis2web.js` (timpa), commit, tunggu 1-3 menit, refresh Ctrl+F5.

## Sesi 19 Des 2026 (v9.1): batas kecamatan jadi poligon berwarna transparan

- Permintaan: batas kecamatan dibuat seperti poligon (bukan hanya garis), basemap di belakang tetap terlihat; elemen lain jangan diubah.
- Penyebab sebelumnya tidak ada fill: data `layers/BatasKecamatan_4.js` bertipe `MultiLineString` (6 kecamatan, semua ring tertutup).
- Perbaikan: tipe geometri diubah ke `Polygon` (struktur koordinat sama), style peta utama diberi fill per kecamatan dengan alpha 0,22 (Bogor Barat biru, Selatan oranye, Tengah merah muda, Timur ungu, Utara hijau, Tanah Sereal kuning), garis putus-putus abu tetap. Di storymap fill lebih tipis (alpha 0,18). Landing (radar) tidak diubah.
- File yang berubah: `layers/BatasKecamatan_4.js` dan `index.html`. Paket: `INPASGO_github_v9_1.zip`.
- Catatan: legenda `styles/legend/BatasKecamatan_4.png` masih gambar garis; belum diganti.

## Sesi 19 Des 2026 (v9.2): kecamatan terangkat, garis storymap titik 2, statistik baru, animasi (SELESAI DIKERJAKAN)

Permintaan: warna poligon kecamatan tetap; saat titik pasar diklik, kecamatannya "terangkat"; garis penghubung titik 2 di storymap hilang; popup Statistik dibuat lebih fresh; tambah animasi di peta interaktif; JANGAN ubah hal lain. Hanya `index.html` yang berubah (paket `INPASGO_github_v9_2.zip`).

### Kecamatan terangkat saat pasar diklik
- Kecamatan ditentukan dengan point-in-polygon (bukan dari teks atribut). Layer baru (zIndex 650, di bawah titik pasar): bayangan di tanah, dinding tipis, permukaan terangkat 9 px (geser ke atas), warna kecamatan lebih pekat (alpha .46), garis tepi putih + warna kecamatan. Naik dengan efek memantul (±0,5 dtk), turun halus saat popup ditutup/filter menyembunyikan pasar.
- Kecamatan lain tidak berubah. Ikut hilang bila "Batas kecamatan" dimatikan.
- Fungsi: `selectEffects`, `clearEffects`, `kecamatanOf`, objek `FX`. Dipasang di `buildPopup` dan `closePopup`.

### Animasi baru di peta interaktif
- Riak emas berdenyut (3 cincin bergantian, 2,4 dtk) di sekitar pasar terpilih; berhenti saat popup ditutup. Mode `prefers-reduced-motion`: cincin diam.

### Storymap
- Penyebab garis titik 2 hilang: Plaza Bogor hanya ±25 m dari Pasar Baru Bogor, ikon digeser 22 px tapi garis tetap di koordinat asli (tertutup ikon).
- Perbaikan: ikon digeser `PLAZA_PX=[-32,17]` dan garis (kelabu putus-putus + garis oranye progres) ikut digeser sebesar itu per resolusi lewat `storyPathGeom`. Garis 1→2→3 kini tersambung.

### Popup Statistik (peta interaktif)
- Header gradien hijau + aksen emas; 4 kartu KPI dengan hitung naik (13 pasar, 6 kecamatan, 7.184 pedagang, 5.827 kios+los); tab Pedagang / Kios + Los / Per Kecamatan; batang beranking (medali emas/perak/perunggu) tumbuh bergantian + kilau; donat warna kecamatan + legenda; mode gelap dan ponsel diuji. Isi data tidak diubah (rumus sama dengan sebelumnya).
- Ejaan "Tanah Sareal" (data) dan "Tanah Sereal" (warna) keduanya dipetakan ke kuning.

### Pengujian (headless Chromium, tile offline)
- Klik pasar di beberapa kecamatan: popup terbuka, kecamatan benar terangkat, tutup/filter membersihkan efek, tanpa error konsol. Storymap bab 2-3 garis tersambung. Statistik: 3 tab, 1366 px, 390 px, mode gelap OK.
- BELUM TERUJI: tampilan di basemap online asli, performa animasi riak di ponsel asli (jika patah-patah, cukup hapus panggilan `fxRippleLoop`).
- Masih belum: foto asli pasar, umpan balik ke Google Forms, halaman Sumber & Metadata, laporan UTS, cek koordinat Pasar Tekum, legenda kecamatan masih gambar garis.

### Cara update GitHub
Unggah ulang `index.html` saja (timpa), commit, tunggu 1-3 menit, refresh Ctrl+F5.

## Sesi 19 Des 2026 (v10): upgrade besar animasi + popup (SELESAI DIKERJAKAN)

Permintaan: warna poligon kecamatan seragam (basemap tetap terlihat); animasi untuk modal Harga (peta + landing), Tentang, Umpan Balik, Daftar Belanja; ikon pasar lebih fresh; animasi storymap; animasi zoom saat titik pasar dituju/diklik; semua popup peta interaktif dibuat menarik (termasuk isinya). Hanya `index.html` yang berubah (paket `INPASGO_github_v10.zip`).

### Yang diubah
- **Kecamatan**: semua poligon satu warna hijau `47,122,73` (alpha .22 di peta, .18 di storymap); kecamatan yang "terangkat" juga memakai warna itu. Donat statistik tetap berwarna per kecamatan (bukan poligon).
- **Ikon pasar**: pin tetesan bergradien (hijau; emas saat terpilih) dengan ikon kios beratap + titik status (hijau buka, oranye tutup, abu tidak beroperasi). Ikon di-cache per status (lebih ringan dari sebelumnya). Anchor `[.5,.9]`.
- **Zoom**: fungsi `flyToMarket(coord, zoom)`: kamera terbang (zoom out sedikit lalu zoom in ke 17,5; "Fokuskan" ke 18), dipakai saat klik titik, pencarian, pasar terdekat, deep link `#pasar=`, dan tombol Fokuskan. Mode `prefers-reduced-motion` = langsung pindah.
- **Popup pasar**: header gradien hijau + kecamatan, badge buka berdenyut, 3 kartu angka (pedagang/kios/los, hitung naik), bagian bergrid dengan ikon + animasi bertahap, harga dalam kartu mini (hitung naik), 4 tombol aksi bergaya (Fokuskan, Rute, Salin Tautan, Sejarah). ID tombol tidak berubah. Fungsi baru: `countUp()`, `section()` ditulis ulang, `priceSection()` ditulis ulang.
- **Modal Harga / Tentang / Umpan Balik / Sambutan**: overlay fade+blur, kartu muncul memantul, header gradien, kartu harga muncul bertahap + hitung naik + panah tren bergerak, judul sambutan berkilau.
- **Daftar Belanja**: panel meluncur masuk, header gradien, item masuk dari kiri, chip dan tombol hapus interaktif; toast status memantul.
- **Storymap**: kamera terbang antar bab (zoom out lalu in, 1,4 dtk), cincin radar `story-ping` di titik bab aktif, isi kartu muncul bertahap, foto efek zoom pelan (Ken Burns), judul bab berkilau.
- CSS baru ada di akhir `<style>` (blok "UPGRADE v10"). Fungsi `marketIconOld` = sisa kode lama, tidak dipakai.

### Pengujian (headless Chromium, tile offline)
- 1366px: popup Pasar Merdeka (3 kartu, 19 baris, 11 kartu harga), modal Harga/Tentang/Umpan Balik, storymap bab 3 (ping tampil), warna kecamatan seragam; ponsel 390px: popup terbuka. Tanpa error konsol.
- BELUM TERUJI: tampilan di basemap online asli, kelancaran animasi di ponsel asli (animasi kamera/riak/ping bisa berat; bila patah-patah, hapus `fxRippleLoop` atau `.story-ping`), rute Valhalla.
- Legenda kecamatan masih gambar garis lama (`styles/legend/BatasKecamatan_4.png`).

### Masih belum
- Foto asli pasar, umpan balik ke Google Forms, halaman Sumber & Metadata, laporan UTS, analisis wilayah belum terlayani, cek koordinat Pasar Tekum, data Sukasari/Merdeka lama.

### Cara update GitHub
Unggah ulang `index.html` saja (timpa), commit, tunggu 1-3 menit, refresh Ctrl+F5.
