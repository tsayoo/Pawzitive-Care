import { useState, useEffect } from "react";
import useLocalStorage from "./hooks/useLocalStorage";

import BottomCard from "./components/BottomCard";
import TopCard from "./components/TopCard";
import AddToCart from "./components/AddToCart";
import GuestList from "./components/GuestList";
import FetchData from "./components/FetchData";

import { produk, rupiah } from "./data/produk";

function bacaRoute() {
  return window.location.hash.replace(/^#\/?/, "") || "beranda";
}
function App() {
  const [route, setRoute] = useState(bacaRoute);
  const [keranjang, setKeranjang] = useLocalStorage("pawzy-keranjang", []);

  // ganti halaman kalau bagian # di URL berubah
  useEffect(() => {
    function saatBerubah() {
      setRoute(bacaRoute());
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", saatBerubah);
    return () => window.removeEventListener("hashchange", saatBerubah);
  }, []);

  function tambahKeKeranjang(produkDipilih, qty) {
    const sudahAda = keranjang.find((item) => item.id === produkDipilih.id);
    if (sudahAda) {
      setKeranjang(
        keranjang.map((item) =>
          item.id === produkDipilih.id
            ? { ...item, qty: item.qty + qty }
            : item,
        ),
      );
    } else {
      setKeranjang([...keranjang, { ...produkDipilih, qty }]);
    }
  }

  const jumlahKeranjang = keranjang.reduce(
    (jumlah, item) => jumlah + item.qty,
    0,
  );

  const halaman = (
    <>
      <section className="mx-auto max-w-5xl px-6 py-8">
        <h2 className="mb-1 text-xl font-bold">Produk</h2>
        <p className="mb-4 text-sm text-plum">
          Isi keranjang: {jumlahKeranjang} item
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {produk.map((p) => (
            <article
              key={p.id}
              className="rounded-lg border-2 border-plum p-4 text-center"
            >
              <div className="mb-2 text-4xl">{p.ikon}</div>
              <h3 className="font-bold">{p.nama}</h3>
              <p className="text-plum">{rupiah(p.harga)}</p>
              <AddToCart produk={p} onTambah={tambahKeKeranjang} />
            </article>
          ))}
        </div>
      </section>
      <GuestList></GuestList>
      <FetchData></FetchData>
    </>
  );

  // halaman tak dikenal dianggap beranda untuk menu aktif
  const routeAktif = [
    "tentang",
    "layanan",
    "galeri",
    "produk",
    "pesan",
    "review",
    "komunitas",
    "kontak",
  ].includes(route)
    ? route
    : "beranda";

  return (
    <div className="flex min-h-screen flex-col">
      <TopCard route={routeAktif} jumlahKeranjang={jumlahKeranjang} />
      <main className="flex-1">{halaman}</main>
      <BottomCard />
    </div>
  );
}

export default App;
