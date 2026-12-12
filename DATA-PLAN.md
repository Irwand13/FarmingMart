# Data Plan

## Context provenance
- `oke bro aku pilih project FarmingMart web untuk tempat jual beli hasil tani` (verbatim request; marketplace dua sisi petani menjual, pembeli membeli)
- `Setuju rancangan FarmingMart ini dibangun? Petani pasang produk (harga, stok, satuan, jadwal panen, foto, lokasi); pembeli rumah tangga dan usaha cari/filter produk, keranjang, checkout (antar/ambil, transfer/QRIS/COD), stok otomatis berkurang, status pesanan Baru→Diproses→Dikirim→Selesai; petani kelola produk, pesanan, dan laporan penjualan. Pembayaran dicatat manual dulu, belum payment gateway.` (rancangan yang ditanyakan build sebelumnya)
- `oke gas eksekusi gunakan 21.dev untuk referensi design dan gunkaan skill yg terinstall dan relevan untuk digunakan` (persetujuan pengguna + arahan referensi desain 21st.dev dan skill terinstall)
- Repo tujuan pengguna: https://github.com/Irwand13/FarmingMart.git — kode proyek disiapkan agar bisa di-push agen utama; path folder dilaporkan di hasil akhir. Di dalam folder proyek ditambah README.md dan .gitignore yang layak repo.
- Referensi pola pasar dari rancangan: Sayurbox (farm-to-table, pre-order panen), TaniHub (petani langsung ke pembeli/restoran), Eden Farm (B2B usaha kuliner). Hanya pola alur, bukan data.
- Tidak ada data petani/produk/harga/pesanan yang diberikan, jadi katalog mulai kosong dan semua baris dibuat pengguna di UI. Chip cepat (Beras, Cabai Merah, Tomat, Telur Ayam, Kopi, Madu) hanya prefill nama/kategori/satuan di form jual; harga, stok, petani, lokasi selalu diisi pengguna.

## Design reference (21st.dev) + skills
- 21st.dev Product Card / Card Studio (https://21st.dev/@clevision/components/card-studio/product-card, dilihat via view_reference + browser.search): kartu produk area gambar besar di atas, badge outline pill di bawah judul, deskripsi singkat, footer harga kiri + tombol Add to cart kanan, rounded-xl, permukaan putih bersih, pencarian menonjol. Pola ini diadaptasi (bukan disalin kodenya): gambar/foto produk, badge kategori + lokasi, info panen/stok, harga per satuan + tombol + Keranjang.
- Skill terinstall yang dipakai: anti-ui-slop (design contract, states lengkap, finish gate desktop/mobile), ui-ux-pro-max (design-system search `farm marketplace ecommerce fresh produce` → Organic Biophilic, earth green #15803D + harvest gold, rounded 16-24px, checklist aksesibilitas/touch 44px), design-dna (token warna/tipografi/spacing konsisten), shadcn/tailwind-best-practices sebagai pola komponen (badge, button, card) yang diimplementasikan dengan Tailwind yang sudah ada, tanpa menambah dependency baru.

## Tested sources
No external data source is fetched at runtime. All data is user-entered and stored in the artifact DB (products, orders, order_items). Product photos are user uploads stored as blobs via ctx.blobs.

## Image slots
- Hero illustration (lapak pasar hasil tani, flat illustration, no text): already generated at build time in client/src/assets/media-generation-hero-pasar-*.webp and visually verified (tenda kuning, keranjang cabai/tomat/pisang/telur/kopi, terasering + gunung). Decorative illustration, not a real photo.
- Product photos: user-uploaded per product (optional, base64 via action to ctx.blobs); products without a photo render a category icon block with category-tinted background.

## Long-term data behavior
- **Refresh policy**: none; no external data, no schedule.
- **Growth**: products and orders accumulate as the user adds them; order items snapshot name/price/unit so deleting a product never rewrites past orders.
- **Ordering**: products newest first by default, sortable by price/stock/harvest client-side; orders newest first.
- **Time semantics**: created_at instants rendered viewer-local; harvest date is a plain date the seller enters.
- **Stock integrity**: checkout validates stock + min order server-side and decrements atomically in one batch; cancelling an order restores stock once (status guard).

## Rejected approaches
- **Tried**: seeding a demo catalog of invented farmers/prices.
  **Why rejected**: no real listings were supplied; invented sellers would be presented as real marketplace data. Empty start with a prominent sell flow and prefill chips instead.
- **Tried**: copying 21st.dev component code verbatim / adding shadcn dependency tree.
  **Why rejected**: source behind account and extra deps; adapt the visual pattern with existing Tailwind + lucide-react instead.
