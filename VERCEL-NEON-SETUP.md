# Arunika Bakery — Vercel + Neon

## Environment Variables di Vercel
Tambahkan variabel berikut pada Project → Settings → Environment Variables:

- `DATABASE_URL`: connection string Neon (`postgresql://...`). Pilih Production, Preview, dan Development sesuai kebutuhan.
- `ADMIN_TOKEN`: kata sandi admin yang panjang dan acak. Jangan gunakan nilai contoh.
- `SITE_URL`: domain utama website, misalnya `https://nama-project.vercel.app` (opsional, untuk metadata tautan).
- `TELEGRAM_BOT_TOKEN` dan `TELEGRAM_CHAT_ID`: opsional.

Setelah mengubah Environment Variables, lakukan redeploy agar nilainya aktif.

## Deploy tanpa GitHub
Dari terminal VS Code, di folder project:

```bash
npm install
npm run build
vercel --prod
```

Pastikan folder `api/` dan file `api/[...path].js` ikut ter-deploy. API membuat tabel `arunika_store` otomatis di Neon pada request pertama dan mengisi menu/promo awal dari file bawaan project. Pesanan, stok, pengaturan, promo, menu, serta gambar yang diunggah disimpan di Neon.

## Endpoint pemeriksaan
Buka `https://DOMAIN-KAMU/api/health`. Jika sukses, hasilnya JSON dengan `data.status` bernilai `ok`.
