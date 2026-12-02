# PETA KODE Arunika Bakery

Panduan untuk mencari kode tanpa harus paham coding. Setiap file kode sekarang punya **kotak label di baris paling atas** berisi KATEGORI, FILE, ISI, dan UBAH DI SINI KALAU.

## Cara mencari (VS Code)

Tekan **Ctrl+Shift+F** (Mac: Cmd+Shift+F), lalu ketik salah satu:

| Ketik ini | Hasilnya |
|---|---|
| `KATEGORI : ANIMASI` | file pusat animasi |
| `ANIMASI  :` | SEMUA file yang mengandung animasi |
| `KATEGORI : MENU` | semua file soal menu |
| `KATEGORI : KERANJANG` | semua file soal keranjang & checkout |
| `KATEGORI : DATA ISI TOKO` | file yang isinya sering kamu ganti |
| `[TAB ` atau `[API]` atau `[BAGIAN` | penanda bagian di dalam file besar (Admin, server, CSS) |

Kata kategori yang bisa dicari: `HALAMAN`, `BERANDA (SECTION)`, `MENU`, `KERANJANG & CHECKOUT`, `NAVIGASI & TATA LETAK`, `ANIMASI`, `WARNA & GAYA`, `KOMPONEN UMUM`, `DATA ISI TOKO`, `BAHASA (ID / EN)`, `ADMIN`, `SERVER (BACKEND)`, `API (HUBUNGAN KE SERVER)`, `PENYIMPANAN DATA (STATE)`, `FUNGSI BANTU`, `TIPE DATA`, `SEO & SHARE LINK`, `PENGATURAN PROYEK`.

## Mau ubah apa? Buka file mana?

| Yang mau diubah | Buka |
|---|---|
| Nomor WhatsApp, alamat, jam buka, Instagram | src/data/business.ts |
| Foto hero / Tentang / galeri | src/data/home.ts, src/data/gallery.ts |
| Nama, harga, deskripsi, foto menu | lewat /admin tab Menu (datanya di server/data/menu.json) |
| Promo | lewat /admin tab Promo (datanya di server/data/promo.json) |
| Pertanyaan FAQ | src/data/faq.ts |
| Info pembayaran QRIS / DANA / bank | src/data/payment.ts |
| Tulisan / terjemahan apa saja | src/i18n/translations.ts |
| Warna website | src/index.css, bagian [BAGIAN WARNA] |
| Kecepatan animasi muncul saat scroll | src/components/ui/Motion.tsx |
| Animasi tombol, hero, FAQ, denyut WhatsApp | src/index.css, bagian [ANIMASI ...] |
| Link navbar | src/data/navigation.ts (tampilannya di src/components/layout/Header.tsx) |
| Isi pesan WhatsApp ke toko | src/utils/whatsapp.ts |
| Aturan ongkir / stok / validasi pesanan | server/index.js, cari [API] |
| Password admin, Telegram | file .env (contoh: .env.example) |
| Menambah halaman baru | src/App.tsx + buat file baru di src/pages/ |

## Daftar semua file per kategori

### HALAMAN
Satu file = satu halaman website (alamat di browser).

| File | Isi | Buka kalau |
|---|---|---|
| `src/pages/About.tsx` | Halaman Tentang (alamat /tentang): Tentang + Galeri + Testimoni. | mau menukar isi halaman Tentang |
| `src/pages/Contact.tsx` | Halaman Lokasi & Kontak (alamat /kontak). | mau menukar isi halaman Kontak |
| `src/pages/Faq.tsx` | Halaman FAQ / pertanyaan umum (alamat /faq). | mau menukar tampilan halaman FAQ |
| `src/pages/Home.tsx` | Halaman Beranda (alamat /). Menyusun section beranda: Hero + Promo + Cara Pesan. | mau menukar urutan / menyembunyikan section di beranda |
| `src/pages/Menu.tsx` | Halaman Menu (alamat /menu): kolom cari, filter kategori, urut & filter harga, tombol favorit, pagination, daftar kartu menu. | mau ubah cara cari / urut / filter / jumlah menu per halaman |
| `src/pages/MenuDetail.tsx` | Halaman detail satu menu (alamat /menu/nama-menu): foto besar, deskripsi, harga, tombol tambah. | mau ubah tampilan detail menu |
| `src/pages/NotFound.tsx` | Halaman 404 (alamat tidak ditemukan). | mau ubah tulisan / gambar halaman 404 |
| `src/pages/Track.tsx` | Halaman Cek Pesanan (alamat /pesanan): pelanggan isi kode pesanan lalu lihat statusnya. | mau ubah tampilan cek pesanan |

### BERANDA (SECTION)
Potongan-potongan yang menyusun halaman Beranda dan Tentang.

| File | Isi | Buka kalau |
|---|---|---|
| `src/components/home/About.tsx` | Section Tentang Kami (cerita toko + foto). | mau ubah tampilan Tentang |
| `src/components/home/Contact.tsx` | Section Kontak (tombol WhatsApp & Instagram). | mau ubah tampilan kontak |
| `src/components/home/Faq.tsx` | Daftar pertanyaan FAQ yang bisa dibuka-tutup (akordeon). | mau ubah tampilan FAQ (isi pertanyaan di data/faq.ts) |
| `src/components/home/FavoritPelanggan.tsx` | Kartu 'Favorit Pelanggan' di bawah hero (menu Best Seller, ada efek miring mengikuti gerakan). | mau ubah kartu favorit di beranda |
| `src/components/home/Gallery.tsx` | Section Galeri foto (6 foto, bisa diklik untuk diperbesar). | mau ubah tampilan grid galeri |
| `src/components/home/Hero.tsx` | Bagian paling atas beranda: foto besar, judul, tombol, status Buka/Tutup. | mau ubah judul / tombol / susunan bagian atas beranda |
| `src/components/home/HowToOrder.tsx` | Section 'Cara Pesan' (3 langkah). | mau ubah langkah / tampilan cara pesan |
| `src/components/home/IntroHeading.tsx` | Judul besar di tengah beranda sebelum section Promo. | mau ubah judul tengah beranda |
| `src/components/home/Lightbox.tsx` | Jendela perbesar foto galeri (tombol kiri/kanan/tutup). | mau ubah cara foto galeri diperbesar |
| `src/components/home/Location.tsx` | Section Lokasi & Jam Buka + peta Google Maps. | mau ubah tampilan lokasi (alamat/jam ada di data/business.ts) |
| `src/components/home/Promo.tsx` | Section Promo di beranda (menu promo + harga coret). | mau ubah tampilan promo di beranda |
| `src/components/home/Testimonials.tsx` | Section Testimoni pelanggan (otomatis hilang kalau datanya kosong). | mau ubah tampilan testimoni (isinya di data/testimonials.ts) |

### MENU
Kartu menu, tombol tambah, jumlah, kategori, favorit, pagination.

| File | Isi | Buka kalau |
|---|---|---|
| `src/components/menu/AddToCartControl.tsx` | Tombol 'Tambah' yang berubah jadi pemilih jumlah / tulisan 'Habis'. | mau ubah perilaku tombol tambah ke keranjang |
| `src/components/menu/CategoryPills.tsx` | Tombol-tombol kategori (Semua, Roti Bakar, Pastry, dst). | mau ubah tampilan filter kategori |
| `src/components/menu/FavoriteButton.tsx` | Tombol hati untuk menandai menu favorit. | mau ubah tombol favorit |
| `src/components/menu/MenuCard.tsx` | Satu kartu menu (foto, nama, harga, tombol tambah, tombol favorit). | mau ubah tampilan kartu menu |
| `src/components/menu/MenuDetailSkeleton.tsx` | Kerangka abu-abu saat halaman detail menu masih memuat. | mau ubah tampilan loading detail menu |
| `src/components/menu/Pagination.tsx` | Tombol nomor halaman di bawah daftar menu. | mau ubah tampilan pagination |
| `src/components/menu/Price.tsx` | Menampilkan harga (harga asli dicoret kalau sedang promo). | mau ubah tampilan harga |
| `src/components/menu/QuantityStepper.tsx` | Tombol - dan + untuk jumlah (1 sampai 99). | mau ubah tombol jumlah |

### KERANJANG & CHECKOUT
Panel keranjang, checkout, pembayaran, kirim ke WhatsApp.

| File | Isi | Buka kalau |
|---|---|---|
| `src/components/cart/CartBar.tsx` | Bar kuning melayang di bawah layar berisi jumlah & total keranjang. | mau ubah bar keranjang di bawah layar |
| `src/components/cart/CartItemsStep.tsx` | Langkah 1: daftar item di keranjang, ubah jumlah, hapus, pilih Ambil/Diantar. | mau ubah isi langkah daftar keranjang |
| `src/components/cart/CartPanel.tsx` | Panel keranjang yang meluncur dari samping; mengatur langkah 1 (daftar) dan langkah 2 (checkout). | mau ubah cara panel keranjang membuka/menutup |
| `src/components/cart/CheckoutStep.tsx` | Langkah 2: isi nama, pilih pembayaran, kirim pesanan lewat WhatsApp. | mau ubah proses checkout |
| `src/components/cart/FulfillmentFields.tsx` | Isian Ambil/Diantar (alamat & nomor HP kalau diantar, ongkir). | mau ubah isian antar / ambil |
| `src/components/cart/PanelHeader.tsx` | Judul + tombol tutup di atas panel keranjang. | mau ubah kepala panel keranjang |
| `src/components/cart/PaymentDetail.tsx` | Detail cara bayar (QRIS, DANA, rekening) + tombol salin. | mau ubah tampilan info pembayaran |

### NAVIGASI & TATA LETAK
Navbar, footer, kerangka semua halaman, tombol WhatsApp melayang.

| File | Isi | Buka kalau |
|---|---|---|
| `src/components/layout/FloatingWhatsApp.tsx` | Tombol WhatsApp hijau melayang di pojok layar. | mau ubah tombol WhatsApp melayang |
| `src/components/layout/Footer.tsx` | Kaki halaman (footer): link, jam buka, kontak. | mau ubah footer |
| `src/components/layout/Header.tsx` | Navbar atas: logo, menu navigasi, dropdown, tombol keranjang, menu HP. | mau ubah navbar (daftar link ada di data/navigation.ts) |
| `src/components/layout/LanguageToggle.tsx` | Saklar bahasa ID | EN di header. | mau ubah tampilan saklar bahasa |
| `src/components/layout/Layout.tsx` | Kerangka semua halaman: header + isi halaman + footer + bar keranjang + garis progres scroll di atas. | mau menambah/menghapus elemen yang tampil di semua halaman |
| `src/components/layout/ScrollManager.tsx` | Mengatur scroll: ke atas saat pindah halaman, atau ke section saat klik link seperti /#lokasi. | kalau scroll saat pindah halaman terasa aneh |
| `src/data/navigation.ts` | Daftar link navbar (Menu, Tentang, Cek Pesanan, Lokasi, FAQ). | mau menambah/menghapus/mengganti urutan link navbar |

### ANIMASI
Pusat animasi. Animasi juga tersebar, cari kata ANIMASI (lihat bagian bawah).

| File | Isi | Buka kalau |
|---|---|---|
| `src/components/ui/Motion.tsx` | PUSAT ANIMASI MASUK: Reveal (muncul naik+fade saat di-scroll) dan SplitText (judul muncul per kata). Dipakai di hampir semua section. | mau ubah kecepatan / gaya animasi muncul saat scroll |

### WARNA & GAYA
Warna, tombol, font, dan animasi CSS.

| File | Isi | Buka kalau |
|---|---|---|
| `postcss.config.js` | Pengaturan pemroses CSS (Tailwind + autoprefixer). Jarang perlu diubah. | hampir tidak pernah |
| `src/index.css` | Gaya global: 6 warna palet, tombol (btn-*), semua animasi CSS (hero, tombol berkilau, denyut WhatsApp, kartu menu, FAQ, logo bergerak, hati berdetak). Di dalam file ada penanda [BAGIAN ...]. | mau ubah warna, tombol, atau animasi CSS |
| `tailwind.config.js` | Mendaftarkan warna & font ke Tailwind (nilai warna aslinya di src/index.css). | mau menambah font / nama warna baru |

### KOMPONEN UMUM
Potongan kecil yang dipakai di banyak tempat (logo, gambar, stiker, tombol salin).

| File | Isi | Buka kalau |
|---|---|---|
| `src/components/ui/CopyButton.tsx` | Tombol 'Salin' (nomor rekening, nominal). | mau ubah tombol salin |
| `src/components/ui/Doodle.tsx` | Kumpulan gambar doodle (roti, croissant, dll) berbentuk SVG; dipakai sebagai dekorasi & placeholder foto. | mau ubah / menambah gambar doodle |
| `src/components/ui/Logo.tsx` | Logo toko (gambar, atau tulisan 'Arunika' kalau gambar belum ada). | mau ubah tampilan logo |
| `src/components/ui/MenuGate.tsx` | Penjaga: menampilkan loading / pesan error dulu sebelum halaman yang butuh data menu tampil. | mau ubah tampilan saat menu gagal dimuat |
| `src/components/ui/OpenStatus.tsx` | Lencana 'Buka / Tutup' dengan titik hijau berdenyut. | mau ubah tampilan status buka |
| `src/components/ui/PhotoPlaceholder.tsx` | Kotak pengganti foto bertuliskan 'Ganti dengan foto ...'. | mau ubah tampilan placeholder foto |
| `src/components/ui/SectionHeading.tsx` | Judul section yang dipakai berulang di banyak bagian. | mau ubah gaya judul section |
| `src/components/ui/SmartImage.tsx` | Gambar pintar: kalau foto kosong / gagal dimuat, otomatis tampil placeholder. | mau ubah perilaku foto gagal dimuat |
| `src/components/ui/Sticker.tsx` | Stiker bulat kecil yang 'pop' muncul saat terlihat. | mau ubah stiker dekorasi |

### DATA ISI TOKO
Isi yang paling sering diganti pemilik: nomor WA, alamat, jam, foto, FAQ, pembayaran.

| File | Isi | Buka kalau |
|---|---|---|
| `src/data/business.ts` | Info toko: nomor WhatsApp, alamat, jam buka, link Maps, Instagram, logo. | mau ganti nomor WA / alamat / jam buka / Instagram |
| `src/data/fallback.ts` | Salinan cadangan menu & promo supaya website tetap tampil kalau server API mati. | hampir tidak pernah diubah |
| `src/data/faq.ts` | Isi pertanyaan & jawaban FAQ (Indonesia + Inggris). | mau ubah pertanyaan FAQ |
| `src/data/gallery.ts` | Daftar 6 foto galeri. | mau ganti foto galeri |
| `src/data/home.ts` | Konten beranda: foto hero, foto Tentang, menu favorit. | mau ganti foto hero / Tentang |
| `src/data/menu.ts` | Daftar kategori menu & batas jumlah per menu (99). | mau menambah kategori menu |
| `src/data/payment.ts` | Data pembayaran: QRIS, DANA, rekening bank (kosong = disembunyikan). | mau isi / ganti cara pembayaran |
| `src/data/testimonials.ts` | Daftar testimoni pelanggan (kosong = section hilang). | mau menambah testimoni asli |

### BAHASA (ID / EN)
Semua tulisan website dan terjemahan Inggris.

| File | Isi | Buka kalau |
|---|---|---|
| `src/contexts/LanguageContext.tsx` | Mesin bahasa: menyimpan pilihan ID/EN, fungsi t("kunci"), dan ikut mengganti bahasa halaman. | kalau saklar bahasa bermasalah |
| `src/hooks/useLang.ts` | Jalan pintas untuk memakai bahasa di komponen: const { t } = useLang(). | hampir tidak pernah diubah |
| `src/i18n/menuTranslations.ts` | Terjemahan Inggris untuk nama & deskripsi menu bawaan. | mau ubah terjemahan nama menu |
| `src/i18n/translations.ts` | KAMUS TEKS: semua tulisan di website dalam Indonesia (const id) dan Inggris (const en). Dikelompokkan per bagian (Navigasi, Hero, Keranjang, dst). | mau ubah tulisan / terjemahan di website |

### ADMIN
Halaman /admin untuk pemilik toko.

| File | Isi | Buka kalau |
|---|---|---|
| `src/pages/Admin.tsx` | Halaman Admin untuk pemilik (alamat /admin). Isinya 6 tab: Pesanan, Rekap, Stok, Menu, Promo, Pengaturan + cetak struk + bunyi notifikasi. | mau ubah apapun di halaman admin; tiap tab punya penanda [TAB ...] di dalam file |

### SERVER (BACKEND)
Otak di belakang layar: simpan pesanan, stok, login admin.

| File | Isi | Buka kalau |
|---|---|---|
| `server/index.js` | Seluruh server: API menu/pesanan/stok/promo/pengaturan, simpan ke file JSON, Telegram, backup, login admin, melayani website. Di dalam file ada penanda [API ...]. | mau ubah aturan di sisi server (validasi pesanan, ongkir, stok, keamanan) |

### API (HUBUNGAN KE SERVER)
Cara tampilan website 'menelepon' server.

| File | Isi | Buka kalau |
|---|---|---|
| `src/api/client.ts` | Pengirim permintaan dasar ke server (timeout, error). | kalau ada masalah koneksi ke server |
| `src/api/index.ts` | Daftar fungsi ke server: ambil menu, kirim pesanan, ubah status, simpan menu, dst. | mau menambah / mengubah panggilan ke server |

### PENYIMPANAN DATA (STATE)
Ingatan website saat dipakai: isi keranjang, menu, favorit, toast.

| File | Isi | Buka kalau |
|---|---|---|
| `src/contexts/CartContext.tsx` | Menyimpan isi keranjang, total, ongkir, Ambil/Diantar (tersimpan di browser). | mau ubah logika keranjang |
| `src/contexts/FavoritesContext.tsx` | Menyimpan menu favorit (di browser). | mau ubah logika favorit |
| `src/contexts/MenuContext.tsx` | Menyimpan data menu, promo, & status toko yang diambil dari server (loading / error / cadangan). | kalau data menu tidak muncul |
| `src/contexts/ToastContext.tsx` | Notifikasi kecil (toast) yang muncul sebentar di layar. | mau ubah tampilan / durasi toast |
| `src/hooks/useCart.ts` | Jalan pintas memakai keranjang di komponen. | hampir tidak pernah |
| `src/hooks/useFavorites.ts` | Jalan pintas memakai favorit di komponen. | hampir tidak pernah |
| `src/hooks/useFocusTrap.ts` | Menjaga fokus keyboard tetap di dalam panel yang terbuka (aksesibilitas). | hampir tidak pernah |
| `src/hooks/useMediaQuery.ts` | Mendeteksi ukuran layar (HP / laptop). | hampir tidak pernah |
| `src/hooks/useMenu.ts` | Jalan pintas memakai data menu di komponen. | hampir tidak pernah |
| `src/hooks/useToast.ts` | Jalan pintas memunculkan toast di komponen. | hampir tidak pernah |

### FUNGSI BANTU
Fungsi kecil: format rupiah, isi pesan WhatsApp, status buka.

| File | Isi | Buka kalau |
|---|---|---|
| `src/utils/cartStorage.ts` | Simpan / baca keranjang di browser (localStorage). | hampir tidak pernah |
| `src/utils/clipboard.ts` | Fungsi menyalin teks ke clipboard. | hampir tidak pernah |
| `src/utils/cn.ts` | Menggabungkan nama kelas CSS. | hampir tidak pernah |
| `src/utils/currency.ts` | Mengubah angka jadi format rupiah (18000 -> Rp18.000). | mau ubah format harga |
| `src/utils/delivery.ts` | Hitung ongkir & validasi alamat antar. | mau ubah aturan ongkir di sisi tampilan |
| `src/utils/menu.ts` | Fungsi turunan menu & promo (harga promo, filter kategori, dll). | mau ubah hitungan harga promo |
| `src/utils/openStatus.ts` | Menentukan toko sedang buka atau tutup (dari jam buka). | mau ubah logika status buka |
| `src/utils/orderCode.ts` | Kunci penyimpan kode pesanan terakhir di browser. | hampir tidak pernah |
| `src/utils/payment.ts` | Menyusun daftar metode pembayaran yang datanya lengkap. | mau ubah cara metode bayar ditampilkan |
| `src/utils/pickup.ts` | Fungsi jam ambil (pesanan lama) berdasarkan zona WIB. | hampir tidak pernah |
| `src/utils/whatsapp.ts` | Menyusun isi pesan WhatsApp & link wa.me untuk pesanan. | mau ubah isi pesan WhatsApp ke toko |

### TIPE DATA
Penjelasan bentuk data untuk TypeScript. Jarang disentuh.

| File | Isi | Buka kalau |
|---|---|---|
| `src/types/api.ts` | Bentuk data dari/ke server (pesanan, promo, pengaturan). | mau menambah field data baru |
| `src/types/cart.ts` | Bentuk data keranjang. | mau menambah field keranjang |
| `src/types/content.ts` | Bentuk data konten (foto, link navbar, testimoni). | mau menambah field konten |
| `src/types/menu.ts` | Bentuk data menu & daftar jenis doodle. | mau menambah kategori / jenis doodle |
| `src/types/payment.ts` | Bentuk data pembayaran. | mau menambah metode bayar |
| `src/vite-env.d.ts` | Daftar variabel .env yang dikenali TypeScript. | mau menambah variabel .env |

### SEO & SHARE LINK
Judul tab dan deskripsi untuk Google.

| File | Isi | Buka kalau |
|---|---|---|
| `src/components/layout/SeoHead.tsx` | Mengatur judul tab, deskripsi Google, dan data terstruktur FAQ untuk tiap halaman. | mau ubah judul tab / deskripsi di Google |

### PENGATURAN PROYEK
File konfigurasi. Kebanyakan tidak perlu disentuh.

| File | Isi | Buka kalau |
|---|---|---|
| `.env.example` | Contoh isi file .env (ADMIN_TOKEN, PORT, Telegram, dll). Salin jadi .env. | mau mengatur password admin / Telegram |
| `.eslintrc.cjs` | Aturan pemeriksa gaya kode (lint). | hampir tidak pernah |
| `index.html` | Kerangka HTML dasar: judul tab, deskripsi, gambar preview link (Open Graph), font. | mau ubah judul / preview link default |
| `scripts/dev.mjs` | Menjalankan server API + website sekaligus (npm run dev). | hampir tidak pernah |
| `src/App.tsx` | PETA ALAMAT website: alamat mana membuka halaman mana, plus pembungkus (bahasa, menu, keranjang, toast). | mau menambah halaman baru / ganti alamat halaman |
| `src/canvas.manifest.js` | Daftar 'layar' dari alat desain (bukan bagian tampilan website). | tidak perlu disentuh |
| `src/index.tsx` | Titik awal website: menyalakan React. | hampir tidak pernah |
| `src/useScreenInit.js` | Pembaca layar alat desain (bukan bagian tampilan website). | tidak perlu disentuh |
| `vite.config.ts` | Pengaturan Vite (alat build) + penerusan /api ke server saat development. | hampir tidak pernah |

## Peta ANIMASI (semua file yang mengandung animasi)

Aturan animasi ada di `src/README.md` bagian "Aturan animasi (v23)".

| File | Jenis animasi |
|---|---|
| `src/components/cart/CartBar.tsx` | framer-motion (animasi lewat kode); kelas CSS: cart-glow (definisi di src/index.css) |
| `src/components/cart/CartItemsStep.tsx` | framer-motion (animasi lewat kode); kelas CSS: btn-shine (definisi di src/index.css) |
| `src/components/cart/CartPanel.tsx` | framer-motion (animasi lewat kode) |
| `src/components/home/About.tsx` | kelas CSS: card-lux (definisi di src/index.css) |
| `src/components/home/Contact.tsx` | kelas CSS: btn-shine (definisi di src/index.css) |
| `src/components/home/Faq.tsx` | kelas CSS: faq-panel (definisi di src/index.css) |
| `src/components/home/FavoritPelanggan.tsx` | framer-motion (animasi lewat kode); kelas CSS: heart-beat, card-sheen, card-lux, zoom-img (definisi di src/index.css) |
| `src/components/home/Gallery.tsx` | kelas CSS: card-lux (definisi di src/index.css) |
| `src/components/home/Hero.tsx` | kelas CSS: hero-rise, hero-img (definisi di src/index.css) |
| `src/components/home/HowToOrder.tsx` | kelas CSS: card-lux (definisi di src/index.css) |
| `src/components/home/Lightbox.tsx` | framer-motion (animasi lewat kode) |
| `src/components/home/Promo.tsx` | kelas CSS: logo-pattern (definisi di src/index.css) |
| `src/components/home/Testimonials.tsx` | kelas CSS: card-lux (definisi di src/index.css) |
| `src/components/layout/FloatingWhatsApp.tsx` | framer-motion (animasi lewat kode); kelas CSS: wa-pulse (definisi di src/index.css) |
| `src/components/layout/Header.tsx` | framer-motion (animasi lewat kode); kelas CSS: nav-link (definisi di src/index.css) |
| `src/components/layout/Layout.tsx` | framer-motion (animasi lewat kode) |
| `src/components/menu/AddToCartControl.tsx` | framer-motion (animasi lewat kode) |
| `src/components/menu/CategoryPills.tsx` | framer-motion (animasi lewat kode) |
| `src/components/menu/MenuCard.tsx` | kelas CSS: card-lux (definisi di src/index.css) |
| `src/components/menu/QuantityStepper.tsx` | framer-motion (animasi lewat kode) |
| `src/components/ui/Doodle.tsx` | kelas CSS: doodle-float (definisi di src/index.css) |
| `src/components/ui/Motion.tsx` | file ini ADALAH pusat animasi masuk (framer-motion) |
| `src/components/ui/OpenStatus.tsx` | kelas CSS: open-dot (definisi di src/index.css) |
| `src/components/ui/Sticker.tsx` | framer-motion (animasi lewat kode); kelas CSS: sticker-in (definisi di src/index.css) |
| `src/contexts/ToastContext.tsx` | framer-motion (animasi lewat kode) |
| `src/index.css` | semua animasi CSS ada di file ini |
| `src/pages/Menu.tsx` | kelas CSS: menu-item-in (definisi di src/index.css) |

## File yang tidak bisa diberi label

File JSON tidak boleh berisi komentar, jadi dijelaskan di sini:

| File | Isi |
|---|---|
| `server/data/menu.json` | 20 menu: nama, harga, kategori, foto. Diedit lewat /admin. |
| `server/data/promo.json` | Data promo. Diedit lewat /admin. |
| `package.json` | Daftar paket yang dipakai & perintah npm. Jarang disentuh. |
| `tsconfig*.json` | Pengaturan TypeScript. Jangan diubah. |
| `public/assets/images/` | Semua foto & logo (hero, menu, galeri, QRIS). |

> Catatan: label hanya komentar. Kode di bawahnya tidak diubah sama sekali (sudah diperiksa otomatis: hasil kode sebelum dan sesudah identik).
