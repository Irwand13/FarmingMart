# FarmingMart — Landing Page

Landing page web jual beli hasil tani: petani menjual langsung ke pembeli (rumah tangga, warung, restoran) tanpa tengkulak.

Repo: https://github.com/Irwand13/FarmingMart.git

## Isi halaman

1. **Hero** — "Dari ladang, langsung ke dapur." + ajakan gabung sebagai petani / belanja hasil tani, ilustrasi lapak pasar.
2. **Cara kerja** — petani pasang panen (harga, stok, satuan, jadwal panen, lokasi) → pembeli pesan & checkout (transfer/QRIS/COD) → diantar atau ambil sendiri, status Baru → Diproses → Dikirim → Selesai.
3. **Kategori hasil tani** — Sayur, Buah, Beras & Pangan, Telur & Protein, Kopi & Rempah, Madu & Olahan.
4. **Produk unggulan** — contoh tampilan kartu lapak petani (berlabel contoh, harga contoh).
5. **Keunggulan** — harga lebih adil, stok & panen jelas, untuk rumah & usaha, fleksibel kirimnya.
6. **Ajakan gabung** — form minat petani/pembeli (nama, WhatsApp, lokasi) yang tersimpan di database.
7. **Footer** — navigasi + tautan GitHub.

Referensi desain kartu produk: 21st.dev (Product Card / Card Studio) — pola visual diadaptasi, bukan disalin kodenya. Referensi pola pasar: Sayurbox, TaniHub, Eden Farm.

## Teknologi

- React 19 + TypeScript + Tailwind CSS 4, ikon lucide-react, font Plus Jakarta Sans
- Server action bertipe (zod) di `server/src/actions.ts` (`joinInterest`), skema Drizzle di `server/src/schema.ts`, migrasi SQL di `drizzle/`
- Mode terang/gelap mengikuti sistem, mobile-first

## Struktur

```
client/src/App.tsx      landing page (hero, cara kerja, kategori, unggulan, keunggulan, form gabung, footer)
client/src/theme.css    token warna hijau daun / kunyit / tanah liat
client/src/assets/      ilustrasi hero lapak pasar
server/src/actions.ts   joinInterest — simpan minat gabung petani/pembeli
server/src/schema.ts    tabel join_interests
drizzle/                migrasi database
```

## Berikutnya

Etalase produk sungguhan, keranjang & checkout, form jual/pasang produk petani, daftar pesanan berstatus, laporan penjualan. Pembayaran dicatat manual dulu, belum payment gateway.

## Deploy

Proyek ini aplikasi Vite + React mandiri. Di platform deploy (mis. skalo.id / Vercel / Netlify):

- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

Form gabung versi landing page menyimpan minat di `localStorage` browser; backend menyusul.
