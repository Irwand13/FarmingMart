import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import {
Apple, ArrowRight, BadgeCheck, CalendarDays, Carrot, Check, Coffee, Egg, HandCoins,
Hexagon, Leaf, MapPin, Menu, ShoppingBasket, Sprout, Store, Truck, Wheat, X,
} from "lucide-react";
import type { Actions } from "../../server/src/actions";
import { api } from "./api";
import heroPasar from "./assets/media-generation-hero-pasar-0-5b46a6b4-e80f-47a0-b3b1-4c542c7946ca.webp";

const FIELDS = actionFields<typeof Actions>();

type Role = "petani" | "pembeli";

const inputCls =
  "w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-base text-[var(--text)] placeholder:text-[var(--dim)]";

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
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
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 pt-safe backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <a href="#atas" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="flex items-center gap-2 font-extrabold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--on-accent)]">
              <Sprout size={20} aria-hidden />
            </span>
            FarmingMart
          </a>
          <nav aria-label="Menu landing page" className="ml-auto hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <button key={l.id} type="button" onClick={() => scrollToId(l.id)} className="rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--dim)] hover:bg-[var(--surface-2)] hover:text-[var(--text)]">
                {l.label}
              </button>
            ))}
          </nav>
          <button type="button" onClick={() => joinAs("petani")} className="ml-auto rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--on-accent)] md:ml-2">
            Gabung Sekarang
          </button>
          <button
            type="button"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-full p-2 ring-1 ring-[var(--border)] md:hidden"
          >
            {menuOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
          </button>
        </div>
        {menuOpen ? (
          <nav aria-label="Menu seluler" className="border-t border-[var(--border)] px-4 py-2 md:hidden">
            {navLinks.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => { setMenuOpen(false); scrollToId(l.id); }}
                className="block w-full rounded-xl px-3 py-2.5 text-left font-semibold hover:bg-[var(--surface-2)]"
              >
                {l.label}
              </button>
            ))}
          </nav>
        ) : null}
      </header>

      <main id="atas" className="mx-auto max-w-6xl px-4">
        {/* Hero */}
        <section className="grid items-center gap-8 py-10 md:grid-cols-2 md:py-16">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3 py-1.5 text-sm font-bold text-[var(--accent)]">
              <Leaf size={15} aria-hidden /> Marketplace hasil tani Indonesia
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] md:text-6xl">
              Dari ladang,<br />langsung ke dapur.
            </h1>
            <p className="mt-4 max-w-md text-lg text-[var(--dim)]">
              FarmingMart menghubungkan petani langsung ke pembeli — rumah tangga, warung, sampai
              restoran — tanpa tengkulak. Harga jelas, stok nyata, panen terjadwal.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => joinAs("petani")} className="flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 font-bold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-hover)]">
                <Sprout size={19} aria-hidden /> Gabung sebagai Petani
              </button>
              <button type="button" onClick={() => joinAs("pembeli")} className="flex items-center gap-2 rounded-full bg-[var(--surface)] px-6 py-3.5 font-bold ring-1 ring-[var(--border)]">
                <ShoppingBasket size={19} aria-hidden /> Belanja Hasil Tani
              </button>
            </div>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
              {["Tanpa tengkulak", "Harga transparan", "Panen terjadwal"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check size={16} aria-hidden className="text-[var(--accent)]" /> {t}
                </li>
              ))}
            </ul>
          </div>
          <img
            src={heroPasar}
            alt="Ilustrasi lapak pasar hasil tani dengan keranjang cabai, tomat, pisang, telur, dan kopi di depan terasering dan gunung"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lg md:aspect-auto md:h-full md:min-h-[420px]"
          />
        </section>

        {/* Cara kerja */}
        <section id="cara-kerja" className="scroll-mt-24 py-10">
          <h2 className="text-3xl font-extrabold">Cara kerjanya sederhana</h2>
          <p className="mt-2 max-w-xl text-[var(--dim)]">Tiga langkah dari kebun sampai ke tangan pembeli.</p>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: <Sprout size={24} aria-hidden />, step: "1", title: "Petani pasang panen",
                body: "Petani memasang hasil panennya: harga per kg/ikat/karung, jumlah stok, lokasi kebun, dan jadwal panen. Tidak ada harga siluman.",
              },
              {
                icon: <ShoppingBasket size={24} aria-hidden />, step: "2", title: "Pembeli pesan langsung",
                body: "Pembeli memilih produk, memasukkan ke keranjang, lalu checkout. Bayar transfer, QRIS, atau COD — dicatat rapi.",
              },
              {
                icon: <Truck size={24} aria-hidden />, step: "3", title: "Diantar atau ambil sendiri",
                body: "Pesanan disiapkan sesuai jadwal panen, lalu diantar atau diambil di kebun. Statusnya jelas: Baru → Diproses → Dikirim → Selesai.",
              },
            ].map((s) => (
              <li key={s.step} className="rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)]">
                <div className="flex items-center justify-between">
                  <span className="rounded-2xl bg-[var(--surface-2)] p-3 text-[var(--accent)]">{s.icon}</span>
                  <span className="text-4xl font-extrabold text-[var(--surface-2)]" aria-hidden>{s.step}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-[var(--dim)]">{s.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Kategori */}
        <section id="kategori" className="scroll-mt-24 py-10">
          <h2 className="text-3xl font-extrabold">Kategori hasil tani</h2>
          <p className="mt-2 max-w-xl text-[var(--dim)]">Dari kebutuhan dapur harian sampai bahan usaha kuliner.</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {([
              { icon: <Carrot size={30} aria-hidden />, name: "Sayur", note: "Cabai, tomat, sawi" },
              { icon: <Apple size={30} aria-hidden />, name: "Buah", note: "Pisang, mangga, jeruk" },
              { icon: <Wheat size={30} aria-hidden />, name: "Beras & Pangan", note: "Beras, jagung, singkong" },
              { icon: <Egg size={30} aria-hidden />, name: "Telur & Protein", note: "Telur ayam, bebek" },
              { icon: <Coffee size={30} aria-hidden />, name: "Kopi & Rempah", note: "Kopi, jahe, kunyit" },
              { icon: <Hexagon size={30} aria-hidden />, name: "Madu & Olahan", note: "Madu, gula aren" },
            ]).map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => joinAs("pembeli")}
                aria-label={`Lihat kategori ${c.name} — gabung sebagai pembeli`}
                className="rounded-3xl bg-[var(--surface)] p-5 text-left ring-1 ring-[var(--border)] transition-colors hover:bg-[var(--surface-2)]"
              >
                <span className="text-[var(--accent)]">{c.icon}</span>
                <span className="mt-3 block font-bold leading-snug">{c.name}</span>
                <span className="mt-0.5 block text-sm text-[var(--dim)]">{c.note}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Produk unggulan contoh */}
        <section id="unggulan" className="scroll-mt-24 py-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-3xl font-extrabold">Produk unggulan</h2>
              <p className="mt-2 max-w-xl text-[var(--dim)]">Contoh tampilan lapak petani di FarmingMart.</p>
            </div>
            <span className="rounded-full bg-[var(--gold)] px-3 py-1 text-xs font-bold text-[#3a2703]">Contoh produk</span>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: <Carrot size={56} aria-hidden />, name: "Cabai Merah Keriting", category: "Sayur", location: "Malang, Jawa Timur", harvest: "Panen terjadwal", price: "Rp28.000", unit: "kg", note: "Pedas segar, dipetik pagi hari." },
              { icon: <Wheat size={56} aria-hidden />, name: "Beras Premium", category: "Beras & Pangan", location: "Blitar, Jawa Timur", harvest: "Siap kirim", price: "Rp13.500", unit: "kg", note: "Pulen, gabah pilihan petani lokal." },
              { icon: <Coffee size={56} aria-hidden />, name: "Kopi Arabika", category: "Kopi & Rempah", location: "Kintamani, Bali", harvest: "Sangrai mingguan", price: "Rp95.000", unit: "kg", note: "Biji pilihan, cocok untuk kedai kopi." },
            ].map((p) => (
              <article key={p.name} className="flex flex-col overflow-hidden rounded-3xl bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)]">
                <div className="flex h-44 items-center justify-center bg-[var(--surface-2)] text-[var(--accent)]">{p.icon}</div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-[var(--border)]">{p.category}</span>
                    <span className="flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium text-[var(--dim)] ring-1 ring-[var(--border)]">
                      <MapPin size={12} aria-hidden /> {p.location}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold">{p.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--dim)]">
                    <CalendarDays size={14} aria-hidden /> {p.harvest}
                  </p>
                  <p className="mt-1.5 text-sm text-[var(--dim)]">{p.note}</p>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wide text-[var(--dim)]">Harga contoh</p>
                      <p className="text-xl font-extrabold leading-tight">
                        {p.price}<span className="text-sm font-semibold text-[var(--dim)]"> /{p.unit}</span>
                      </p>
                    </div>
                    <button type="button" onClick={() => joinAs("pembeli")} className="flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--on-accent)]">
                      Pesan <ArrowRight size={15} aria-hidden />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Keunggulan */}
        <section id="keunggulan" className="scroll-mt-24 py-10">
          <h2 className="text-3xl font-extrabold">Kenapa FarmingMart?</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {([
              { icon: <HandCoins size={24} aria-hidden />, title: "Harga lebih adil", body: "Tanpa rantai tengkulak yang panjang, petani dapat harga lebih baik dan pembeli tidak kemahalan." },
              { icon: <BadgeCheck size={24} aria-hidden />, title: "Stok & panen jelas", body: "Setiap lapak mencantumkan stok dan jadwal panen, jadi tidak ada janji kosong." },
              { icon: <Store size={24} aria-hidden />, title: "Untuk rumah & usaha", body: "Beli eceran untuk dapur, atau jumlah grosir untuk warung, katering, dan restoran." },
              { icon: <Truck size={24} aria-hidden />, title: "Fleksibel kirimnya", body: "Pilih diantar atau ambil sendiri di kebun. Pembayaran transfer, QRIS, atau COD." },
            ] as { icon: ReactNode; title: string; body: string }[]).map((s) => (
              <div key={s.title} className="rounded-3xl bg-[var(--surface)] p-6 ring-1 ring-[var(--border)]">
                <span className="inline-block rounded-2xl bg-[var(--surface-2)] p-3 text-[var(--accent)]">{s.icon}</span>
                <h3 className="mt-3 font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-[var(--dim)]">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Gabung */}
        <section id="gabung" className="scroll-mt-24 py-10 pb-16">
          <div className="grid overflow-hidden rounded-[2rem] bg-[var(--accent)] text-[var(--on-accent)] md:grid-cols-2">
            <div className="p-7 md:p-10">
              <h2 className="text-3xl font-extrabold leading-tight">Siap panen dan belanja lebih adil?</h2>
              <p className="mt-3 opacity-90">
                Tinggalkan nama dan nomor WhatsApp — kami kabari begitu FarmingMart siap dipakai
                di daerahmu. Petani maupun pembeli, semua boleh gabung.
              </p>
              <ul className="mt-5 space-y-2 font-semibold">
                {["Petani: lapak online tanpa ribet", "Pembeli: hasil tani segar harga wajar"].map((t) => (
                  <li key={t} className="flex items-center gap-2"><Check size={18} aria-hidden /> {t}</li>
                ))}
              </ul>
            </div>
            <div className="bg-[var(--surface)] p-7 text-[var(--text)] md:p-10">
              <JoinForm role={role} setRole={setRole} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] pb-safe">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="flex items-center gap-2 font-extrabold">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--on-accent)]">
                <Sprout size={17} aria-hidden />
              </span>
              FarmingMart
            </p>
            <p className="mt-1.5 text-sm text-[var(--dim)]">Jual beli hasil tani langsung dari petani, tanpa tengkulak.</p>
          </div>
          <nav aria-label="Tautan footer" className="flex flex-wrap gap-1">
            {navLinks.map((l) => (
              <button key={l.id} type="button" onClick={() => scrollToId(l.id)} className="rounded-full px-3 py-2 text-sm font-semibold text-[var(--dim)] hover:bg-[var(--surface-2)]">
                {l.label}
              </button>
            ))}
            <a
              href="https://github.com/Irwand13/FarmingMart.git"
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-3 py-2 text-sm font-semibold text-[var(--dim)] hover:bg-[var(--surface-2)]"
            >
              GitHub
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

  const join = useMutation({
    mutationFn: () => api.joinInterest({ role, name, phone, location }),
    onSuccess: () => setDone(true),
    onError: (e) => setError(e instanceof Error ? e.message : "Gagal terkirim, coba lagi."),
  });

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    if (name.trim().length < 2) return setError("Nama wajib diisi.");
    if (phone.trim().length < 8) return setError("Nomor WhatsApp wajib diisi dengan benar.");
    setError("");
    join.mutate();
  };

  if (done) {
    return (
      <div className="flex h-full flex-col items-center justify-center py-8 text-center">
        <span className="rounded-full bg-[var(--surface-2)] p-4 text-[var(--accent)]">
          <BadgeCheck size={36} aria-hidden />
        </span>
        <h3 className="mt-4 text-xl font-extrabold">Terima kasih, {name.trim().split(" ")[0]}!</h3>
        <p className="mt-2 max-w-xs text-[var(--dim)]">
          Minatmu sebagai {role} sudah tercatat. Kami hubungi lewat WhatsApp begitu FarmingMart siap.
        </p>
        <button
          type="button"
          onClick={() => { setDone(false); setName(""); setPhone(""); setLocation(""); }}
          className="mt-5 rounded-full px-5 py-2.5 font-bold ring-1 ring-[var(--border)]"
        >
          Daftarkan orang lain
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3.5">
      <div className="grid grid-cols-2 gap-2" role="group" aria-label="Saya bergabung sebagai">
        {([
          { id: "petani" as const, icon: <Sprout size={18} aria-hidden />, label: "Petani" },
          { id: "pembeli" as const, icon: <ShoppingBasket size={18} aria-hidden />, label: "Pembeli" },
        ]).map((o) => (
          <button
            key={o.id}
            type="button"
            onClick={() => setRole(o.id)}
            aria-pressed={role === o.id}
            className={`flex items-center justify-center gap-2 rounded-2xl py-3 font-bold ring-2 transition-colors ${
              role === o.id ? "bg-[var(--surface-2)] ring-[var(--accent)]" : "ring-[var(--border)]"
            }`}
          >
            {o.icon} {o.label}
          </button>
        ))}
      </div>
      <div>
        <label htmlFor="join-name" className="mb-1.5 block text-sm font-semibold">Nama</label>
        <input id="join-name" aria-label="Nama" value={name} onChange={(e) => setName(e.target.value)} placeholder={role === "petani" ? "Nama kamu / kelompok tani" : "Nama kamu / nama usaha"} className={inputCls} {...FIELDS.joinInterest.name} />
      </div>
      <div>
        <label htmlFor="join-phone" className="mb-1.5 block text-sm font-semibold">Nomor WhatsApp</label>
        <input id="join-phone" aria-label="Nomor WhatsApp" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="08xxxxxxxxxx" inputMode="tel" className={inputCls} {...FIELDS.joinInterest.phone} />
      </div>
      <div>
        <label htmlFor="join-location" className="mb-1.5 block text-sm font-semibold">Lokasi (opsional)</label>
        <input id="join-location" aria-label="Lokasi" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Mis. Karangploso, Malang" className={inputCls} {...FIELDS.joinInterest.location} />
      </div>
      {error ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800 dark:bg-red-950 dark:text-red-200">{error}</p>
      ) : null}
      <button type="submit" disabled={join.isPending} className="w-full rounded-full bg-[var(--accent)] py-3.5 font-bold text-[var(--on-accent)] disabled:opacity-60">
        {join.isPending ? "Mengirim…" : `Gabung sebagai ${role === "petani" ? "Petani" : "Pembeli"}`}
      </button>
    </form>
  );
}
