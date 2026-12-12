import { useState, type FormEvent, type ReactNode } from "react";
import {
  Apple, ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays, Carrot, Check, Coffee, Egg,
  HandCoins, Hexagon, Leaf, MapPin, Menu, Route, ShoppingBasket, Sprout, Store, Truck,
  Wheat, X,
} from "lucide-react";

type Role = "petani" | "pembeli";

const inputCls =
  "w-full rounded-2xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--text)] placeholder:text-[var(--dim)] transition-colors focus:border-[var(--accent)]";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionHeading({
  index,
  title,
  body,
  dark = false,
}: {
  index: string;
  title: string;
  body: string;
  dark?: boolean;
}) {
  return (
    <div className="flex items-start gap-4">
      <span
        aria-hidden
        className={`mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-extrabold ${
          dark ? "bg-[var(--gold)] text-[#332203]" : "bg-[var(--accent)] text-[var(--on-accent)]"
        }`}
      >
        {index}
      </span>
      <div>
        <h2 className={`text-3xl font-extrabold tracking-tight sm:text-4xl ${dark ? "text-white" : ""}`}>
          {title}
        </h2>
        <p className={`mt-2 max-w-xl leading-relaxed ${dark ? "text-white/75" : "text-[var(--dim)]"}`}>
          {body}
        </p>
      </div>
    </div>
  );
}

export function App() {
  const [role, setRole] = useState<Role>("petani");
  const [menuOpen, setMenuOpen] = useState(false);

  const joinAs = (r: Role) => {
    setRole(r);
    setMenuOpen(false);
    scrollToId("gabung");
  };

  const navLinks = [
    { id: "cara-kerja", label: "Cara Kerja" },
    { id: "kategori", label: "Kategori" },
    { id: "unggulan", label: "Produk Unggulan" },
    { id: "keunggulan", label: "Keunggulan" },
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)]">
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/92 pt-safe backdrop-blur-xl">
        <div aria-hidden className="stall-stripes h-1.5" />
        <div className="mx-auto flex max-w-7xl items-center gap-2.5 px-4 py-3 sm:gap-3 sm:px-6 lg:px-8">
          <a
            href="#atas"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex min-w-0 items-center gap-2.5"
            aria-label="FarmingMart, kembali ke atas"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[var(--accent)] text-[var(--on-accent)] shadow-sm">
              <Sprout size={21} aria-hidden />
            </span>
            <span className="leading-none">
              <span className="block text-[17px] font-extrabold tracking-tight">FarmingMart</span>
              <span className="mt-1 hidden text-xs font-semibold text-[var(--dim)] sm:block">
                Pasar hasil tani
              </span>
            </span>
          </a>

          <nav
            aria-label="Menu landing page"
            className="ml-auto hidden items-center gap-1 rounded-full bg-[var(--surface)] p-1 ring-1 ring-[var(--border)] lg:flex"
          >
            {navLinks.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => scrollToId(l.id)}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--dim)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
              >
                {l.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            aria-label="Gabung Sekarang"
            onClick={() => joinAs("petani")}
            className="ml-auto whitespace-nowrap rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--on-accent)] shadow-sm transition-colors hover:bg-[var(--accent-hover)] sm:px-5 lg:ml-2"
          >
            <span className="sm:hidden">Gabung</span>
            <span className="hidden sm:inline">Gabung Sekarang</span>
          </button>
          <button
            type="button"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[var(--surface)] ring-1 ring-[var(--border)] lg:hidden"
          >
            {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
        {menuOpen ? (
          <nav aria-label="Menu seluler" className="border-t border-[var(--border)] px-4 py-2 lg:hidden">
            {navLinks.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  scrollToId(l.id);
                }}
                className="flex w-full items-center justify-between rounded-2xl px-3 py-3 text-left font-semibold hover:bg-[var(--surface-2)]"
              >
                {l.label}
                <ArrowUpRight size={17} aria-hidden className="text-[var(--dim)]" />
              </button>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="atas" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <section className="relative grid items-center gap-9 py-9 sm:py-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 lg:py-16">
          <div aria-hidden className="dot-pattern pointer-events-none absolute -left-24 top-8 h-56 w-56 opacity-60" />
          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] py-1.5 pl-2 pr-3.5 text-sm font-bold text-[var(--accent)] ring-1 ring-[var(--border)]">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--gold)] text-[#332203]">
                <Leaf size={14} aria-hidden />
              </span>
              Marketplace hasil tani Indonesia
            </p>
            <h1 className="mt-5 text-[2.8rem] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-7xl">
              Dari ladang,
              <br />
              langsung ke{" "}
              <span className="relative inline-block text-[var(--accent)]">
                dapur.
                <span aria-hidden className="absolute -bottom-[0.2em] left-0 h-[0.11em] w-full rounded-full bg-[var(--gold)]" />
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--dim)] sm:text-lg">
              FarmingMart menghubungkan petani langsung ke pembeli — rumah tangga, warung, sampai
              restoran — tanpa tengkulak. Harga jelas, stok nyata, panen terjadwal.
            </p>
            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
              <button
                type="button"
                onClick={() => joinAs("petani")}
                className="flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 font-bold text-[var(--on-accent)] shadow-md shadow-emerald-900/15 transition hover:bg-[var(--accent-hover)]"
              >
                <Sprout size={19} aria-hidden /> Gabung sebagai Petani
              </button>
              <button
                type="button"
                onClick={() => joinAs("pembeli")}
                className="flex items-center justify-center gap-2 rounded-full bg-[var(--surface)] px-6 py-3.5 font-bold ring-1 ring-[var(--border)] transition hover:ring-[var(--accent)]"
              >
                <ShoppingBasket size={19} aria-hidden /> Belanja Hasil Tani
              </button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
              {["Tanpa tengkulak", "Harga transparan", "Panen terjadwal"].map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-1.5 rounded-full bg-[var(--surface)] px-3 py-2 ring-1 ring-[var(--border)]"
                >
                  <Check size={15} aria-hidden className="text-[var(--accent)]" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <figure className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rotate-1 rounded-[2rem] bg-[var(--gold)]/55" />
            <div aria-hidden className="flex aspect-[4/3] w-full items-center justify-center rounded-[2rem] bg-[var(--surface-2)] shadow-lg md:aspect-auto md:h-full md:min-h-[420px]"><div className="grid grid-cols-3 gap-4 p-8 text-[var(--accent)]"><Carrot size={64} /><Apple size={64} /><Egg size={64} /><Wheat size={64} /><Coffee size={64} /><Leaf size={64} /></div></div>
            <figcaption className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-[var(--surface)]/95 p-3.5 shadow-lg ring-1 ring-black/5 backdrop-blur sm:right-auto sm:min-w-72">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--surface-2)] text-[var(--accent)]">
                <Route size={22} aria-hidden />
              </span>
              <span>
                <span className="block font-extrabold leading-tight">Petani → Pembeli</span>
                <span className="mt-0.5 block text-sm leading-snug text-[var(--dim)]">
                  Jalur lebih pendek, harga lebih masuk akal.
                </span>
              </span>
            </figcaption>
          </figure>
        </section>

        {/* Cara kerja */}
        <section id="cara-kerja" className="scroll-mt-28 border-t border-[var(--border)] py-12 lg:py-16">
          <SectionHeading
            index="01"
            title="Cara kerjanya sederhana"
            body="Tiga langkah dari kebun sampai ke tangan pembeli, tanpa rantai yang berbelit."
          />
          <ol className="relative mt-10 grid gap-5 md:grid-cols-3">
            <span aria-hidden className="absolute left-[16%] right-[16%] top-0 hidden border-t-2 border-dashed border-[var(--border)] md:block" />
            {[
              {
                icon: <Sprout size={25} aria-hidden />,
                step: "1",
                title: "Petani pasang panen",
                body: "Petani memasang hasil panennya: harga per kg/ikat/karung, jumlah stok, lokasi kebun, dan jadwal panen. Tidak ada harga siluman.",
                tag: "Harga & stok terbuka",
              },
              {
                icon: <ShoppingBasket size={25} aria-hidden />,
                step: "2",
                title: "Pembeli pesan langsung",
                body: "Pembeli memilih produk, memasukkan ke keranjang, lalu checkout. Bayar transfer, QRIS, atau COD — dicatat rapi.",
                tag: "Transfer · QRIS · COD",
              },
              {
                icon: <Truck size={25} aria-hidden />,
                step: "3",
                title: "Diantar atau ambil sendiri",
                body: "Pesanan disiapkan sesuai jadwal panen, lalu diantar atau diambil di kebun. Statusnya jelas: Baru → Diproses → Dikirim → Selesai.",
                tag: "Status pesanan jelas",
              },
            ].map((s) => (
              <li
                key={s.step}
                className="relative rounded-[1.75rem] bg-[var(--surface)] p-6 pt-8 shadow-sm ring-1 ring-[var(--border)]"
              >
                <span
                  aria-hidden
                  className="absolute -top-4 left-6 grid h-9 w-9 place-items-center rounded-full bg-[var(--gold)] text-sm font-extrabold text-[#332203] ring-4 ring-[var(--bg)]"
                >
                  {s.step}
                </span>
                <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-[var(--surface-2)] text-[var(--accent)]">
                  {s.icon}
                </span>
                <h3 className="mt-4 text-xl font-extrabold tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--dim)]">{s.body}</p>
                <p className="mt-5 inline-flex rounded-full bg-[var(--surface-2)] px-3 py-1.5 text-xs font-bold text-[var(--accent)]">
                  {s.tag}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Kategori */}
        <section id="kategori" className="scroll-mt-28 py-12 lg:py-16">
          <SectionHeading
            index="02"
            title="Kategori hasil tani"
            body="Dari kebutuhan dapur harian sampai bahan usaha kuliner."
          />
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
            {([
              { icon: <Carrot size={30} aria-hidden />, name: "Sayur", note: "Cabai, tomat, sawi", tint: "bg-[#fde7dc] text-[#a63d1f]" },
              { icon: <Apple size={30} aria-hidden />, name: "Buah", note: "Pisang, mangga, jeruk", tint: "bg-[#fde8e8] text-[#a52a2a]" },
              { icon: <Wheat size={30} aria-hidden />, name: "Beras & Pangan", note: "Beras, jagung, singkong", tint: "bg-[#fdf0cf] text-[#8a5a00]" },
              { icon: <Egg size={30} aria-hidden />, name: "Telur & Protein", note: "Telur ayam, bebek", tint: "bg-[#fff1d6] text-[#96600a]" },
              { icon: <Coffee size={30} aria-hidden />, name: "Kopi & Rempah", note: "Kopi, jahe, kunyit", tint: "bg-[#eadfd2] text-[#6b4423]" },
              { icon: <Hexagon size={30} aria-hidden />, name: "Madu & Olahan", note: "Madu, gula aren", tint: "bg-[#f7e7bd] text-[#7c5200]" },
            ]).map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => joinAs("pembeli")}
                aria-label={`Lihat kategori ${c.name} — gabung sebagai pembeli`}
                className="group flex min-h-40 flex-col rounded-[1.75rem] bg-[var(--surface)] p-5 text-left shadow-sm ring-1 ring-[var(--border)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md hover:ring-[var(--accent)] sm:min-h-44 sm:p-6"
              >
                <span className="flex w-full items-start justify-between gap-3">
                  <span className={`grid h-14 w-14 place-items-center rounded-2xl ${c.tint}`}>{c.icon}</span>
                  <ArrowUpRight
                    size={19}
                    aria-hidden
                    className="text-[var(--dim)] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                  />
                </span>
                <span className="mt-auto block pt-5 text-lg font-extrabold leading-snug tracking-tight">
                  {c.name}
                </span>
                <span className="mt-1 block text-sm leading-snug text-[var(--dim)]">{c.note}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Produk unggulan contoh */}
        <section id="unggulan" className="scroll-mt-28 py-12 lg:py-16">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <SectionHeading
              index="03"
              title="Produk unggulan"
              body="Contoh tampilan lapak petani di FarmingMart."
            />
            <span className="mt-1 rounded-full bg-[var(--gold)] px-3 py-1.5 text-xs font-extrabold text-[#332203]">
              Contoh produk
            </span>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <Carrot size={92} strokeWidth={1.4} aria-hidden />,
                name: "Cabai Merah Keriting",
                category: "Sayur",
                location: "Malang, Jawa Timur",
                harvest: "Panen terjadwal",
                price: "Rp28.000",
                unit: "kg",
                note: "Pedas segar, dipetik pagi hari.",
                panel: "bg-[#f6d9c8] text-[#a63d1f]",
              },
              {
                icon: <Wheat size={92} strokeWidth={1.4} aria-hidden />,
                name: "Beras Premium",
                category: "Beras & Pangan",
                location: "Blitar, Jawa Timur",
                harvest: "Siap kirim",
                price: "Rp13.500",
                unit: "kg",
                note: "Pulen, gabah pilihan petani lokal.",
                panel: "bg-[#f3e3ae] text-[#7c5200]",
              },
              {
                icon: <Coffee size={92} strokeWidth={1.4} aria-hidden />,
                name: "Kopi Arabika",
                category: "Kopi & Rempah",
                location: "Kintamani, Bali",
                harvest: "Sangrai mingguan",
                price: "Rp95.000",
                unit: "kg",
                note: "Biji pilihan, cocok untuk kedai kopi.",
                panel: "bg-[#dfcdb8] text-[#5f3d20]",
              },
            ].map((p) => (
              <article
                key={p.name}
                className="flex flex-col overflow-hidden rounded-[1.75rem] bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)] transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className={`relative flex h-48 items-center justify-center overflow-hidden ${p.panel}`}>
                  <span aria-hidden className="dot-pattern-dark absolute inset-0 opacity-50" />
                  <span className="relative drop-shadow-sm">{p.icon}</span>
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-xs font-extrabold text-[#243328]">
                    {p.category}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-[#173d27] px-2.5 py-1 text-xs font-bold text-white">
                    Contoh
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm font-semibold text-[var(--dim)]">
                    <Store size={15} aria-hidden /> Lapak petani
                    <span aria-hidden>·</span>
                    <MapPin size={15} aria-hidden /> {p.location}
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold tracking-tight">{p.name}</h3>
                  <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)]">
                    <CalendarDays size={15} aria-hidden /> {p.harvest}
                  </p>
                  <p className="mb-5 mt-2 leading-relaxed text-[var(--dim)]">{p.note}</p>
                  <div className="mt-auto flex items-end justify-between gap-3 border-t border-[var(--border)] pt-5">
                    <div className="pt-1">
                      <p className="text-xs font-bold uppercase tracking-wide text-[var(--dim)]">
                        Harga contoh
                      </p>
                      <p className="mt-0.5 text-2xl font-extrabold leading-none tracking-tight">
                        {p.price}
                        <span className="text-sm font-semibold text-[var(--dim)]"> /{p.unit}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => joinAs("pembeli")}
                      className="flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-hover)]"
                    >
                      Pesan <ArrowRight size={15} aria-hidden />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Keunggulan */}
        <section id="keunggulan" className="scroll-mt-28 py-6 lg:py-10">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#123d27] p-6 text-white shadow-lg sm:p-10">
            <div aria-hidden className="dot-pattern-light pointer-events-none absolute -right-10 -top-10 h-64 w-64 opacity-70" />
            <div className="relative">
              <SectionHeading
                index="04"
                title="Kenapa FarmingMart?"
                body="Dibangun supaya petani tidak kalah harga dan pembeli tahu persis apa yang mereka terima."
                dark
              />
              <div className="mt-9 grid gap-px overflow-hidden rounded-3xl bg-white/15 ring-1 ring-white/15 sm:grid-cols-2 lg:grid-cols-4">
                {([
                  {
                    icon: <HandCoins size={24} aria-hidden />,
                    title: "Harga lebih adil",
                    body: "Tanpa rantai tengkulak yang panjang, petani dapat harga lebih baik dan pembeli tidak kemahalan.",
                  },
                  {
                    icon: <BadgeCheck size={24} aria-hidden />,
                    title: "Stok & panen jelas",
                    body: "Setiap lapak mencantumkan stok dan jadwal panen, jadi tidak ada janji kosong.",
                  },
                  {
                    icon: <Store size={24} aria-hidden />,
                    title: "Untuk rumah & usaha",
                    body: "Beli eceran untuk dapur, atau jumlah grosir untuk warung, katering, dan restoran.",
                  },
                  {
                    icon: <Truck size={24} aria-hidden />,
                    title: "Fleksibel kirimnya",
                    body: "Pilih diantar atau ambil sendiri di kebun. Pembayaran transfer, QRIS, atau COD.",
                  },
                ] as { icon: ReactNode; title: string; body: string }[]).map((s) => (
                  <div key={s.title} className="bg-[#123d27] p-6">
                    <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-[var(--gold)] ring-1 ring-white/15">
                      {s.icon}
                    </span>
                    <h3 className="mt-4 text-lg font-extrabold tracking-tight">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{s.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Gabung */}
        <section id="gabung" className="scroll-mt-28 py-12 pb-16 lg:py-16 lg:pb-20">
          <div className="grid overflow-hidden rounded-[2rem] bg-[var(--surface)] shadow-lg ring-1 ring-[var(--border)] lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative overflow-hidden bg-[var(--accent)] p-7 text-[var(--on-accent)] sm:p-10">
              <div aria-hidden className="dot-pattern-light pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 opacity-60" />
              <div className="relative">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold ring-1 ring-white/20">
                  <Sprout size={15} aria-hidden /> Mulai dari lapak pertama
                </p>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  Siap panen dan belanja lebih adil?
                </h2>
                <p className="mt-3 max-w-md leading-relaxed opacity-90">
                  Tinggalkan nama dan nomor WhatsApp — kami kabari begitu FarmingMart siap dipakai
                  di daerahmu. Petani maupun pembeli, semua boleh gabung.
                </p>
                <ul className="mt-7 space-y-3">
                  {[
                    "Petani: lapak online tanpa ribet",
                    "Pembeli: hasil tani segar harga wajar",
                  ].map((t) => (
                    <li key={t} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 font-semibold ring-1 ring-white/15">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--gold)] text-[#332203]">
                        <Check size={16} aria-hidden />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="p-7 sm:p-10">
              <JoinForm role={role} setRole={setRole} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)] pb-safe">
        <div aria-hidden className="stall-stripes h-1.5" />
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-9 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="flex items-center gap-2.5 font-extrabold tracking-tight">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent)] text-[var(--on-accent)]">
                <Sprout size={18} aria-hidden />
              </span>
              FarmingMart
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--dim)]">
              Jual beli hasil tani langsung dari petani, tanpa tengkulak.
            </p>
          </div>
          <nav aria-label="Tautan footer" className="flex flex-wrap gap-1.5">
            {navLinks.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => scrollToId(l.id)}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--dim)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
              >
                {l.label}
              </button>
            ))}
            <a
              href="https://github.com/Irwand13/FarmingMart.git"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--dim)] transition-colors hover:bg-[var(--surface-2)] hover:text-[var(--text)]"
            >
              GitHub <ArrowUpRight size={15} aria-hidden />
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function JoinForm({ role, setRole }: { role: Role; setRole: (r: Role) => void }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);


  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    if (name.trim().length < 2) return setError("Nama wajib diisi.");
    if (phone.trim().length < 8) return setError("Nomor WhatsApp wajib diisi dengan benar.");
    setError("");
    const saved = JSON.parse(localStorage.getItem("farmingmart-join") ?? "[]");
    saved.push({ role, name: name.trim(), phone: phone.trim(), location: location.trim(), at: new Date().toISOString() });
    localStorage.setItem("farmingmart-join", JSON.stringify(saved));
    setDone(true);
  };

  if (done) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-10 text-center">
        <span className="rounded-full bg-[var(--surface-2)] p-4 text-[var(--accent)]">
          <BadgeCheck size={38} aria-hidden />
        </span>
        <h3 className="mt-4 text-2xl font-extrabold tracking-tight">
          Terima kasih, {name.trim().split(" ")[0]}!
        </h3>
        <p className="mt-2 max-w-xs leading-relaxed text-[var(--dim)]">
          Minatmu sebagai {role} sudah tercatat. Kami hubungi lewat WhatsApp begitu FarmingMart siap.
        </p>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            setName("");
            setPhone("");
            setLocation("");
          }}
          className="mt-6 rounded-full px-5 py-2.5 font-bold ring-1 ring-[var(--border)] transition hover:ring-[var(--accent)]"
        >
          Daftarkan orang lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <h3 className="text-2xl font-extrabold tracking-tight">Daftar minat gabung</h3>
        <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
          Pilih peranmu, lalu isi kontak yang bisa kami hubungi.
        </p>
      </div>
      <div
        className="grid grid-cols-2 gap-1 rounded-3xl bg-[var(--surface-2)] p-1"
        role="group"
        aria-label="Saya bergabung sebagai"
      >
        {([
          { id: "petani" as const, icon: <Sprout size={18} aria-hidden />, label: "Petani" },
          { id: "pembeli" as const, icon: <ShoppingBasket size={18} aria-hidden />, label: "Pembeli" },
        ]).map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setRole(o.id)}
            aria-pressed={role === o.id}
            className={`flex items-center justify-center gap-2 rounded-[1.25rem] py-3 font-bold transition ${
              role === o.id
                ? "bg-[var(--surface)] text-[var(--accent)] shadow-sm ring-1 ring-[var(--border)]"
                : "text-[var(--dim)] hover:text-[var(--text)]"
            }`}
          >
            {o.icon} {o.label}
          </button>
        ))}
      </div>
      <div>
        <label htmlFor="join-name" className="mb-1.5 block text-sm font-bold">
          Nama
        </label>
        <input
          id="join-name"
          aria-label="Nama"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={role === "petani" ? "Nama kamu / kelompok tani" : "Nama kamu / nama usaha"}
          className={inputCls}
         
        />
      </div>
      <div>
        <label htmlFor="join-phone" className="mb-1.5 block text-sm font-bold">
          Nomor WhatsApp
        </label>
        <input
          id="join-phone"
          aria-label="Nomor WhatsApp"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="08xxxxxxxxxx"
          inputMode="tel"
          className={inputCls}
         
        />
      </div>
      <div>
        <label htmlFor="join-location" className="mb-1.5 block text-sm font-bold">
          Lokasi <span className="font-semibold text-[var(--dim)]">(opsional)</span>
        </label>
        <input
          id="join-location"
          aria-label="Lokasi"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Mis. Karangploso, Malang"
          className={inputCls}
         
        />
      </div>
      {error ? (
        <p
          role="alert"
          className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800 ring-1 ring-red-200 dark:bg-red-950 dark:text-red-200 dark:ring-red-900"
        >
          {error}
        </p>
      ) : null}
      <button
        type="submit"
        
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] py-3.5 font-bold text-[var(--on-accent)] shadow-md shadow-emerald-900/15 transition hover:bg-[var(--accent-hover)] disabled:opacity-60"
      >
        {`Gabung sebagai ${role === "petani" ? "Petani" : "Pembeli"}`}
        <ArrowRight size={17} aria-hidden />
      </button>
    </form>
  );
}
