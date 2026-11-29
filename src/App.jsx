import { useState, useEffect } from "react";
import useLocalStorage from "./hooks/useLocalStorage";

import BottomCard from "./components/BottomCard";
import TopCard from "./components/TopCard";

import Beranda from "./pages/Beranda";
import Tentang from "./pages/Tentang";
import Layanan from "./pages/Layanan";
import { reviewAwal } from "./data/review";

function bacaRoute() {
  return window.location.hash.replace(/^#\/?/, "") || "beranda";
}
function App() {
  const [route, setRoute] = useState(bacaRoute);
  const [keranjang, setKeranjang] = useLocalStorage("pawzy-keranjang", []);
  const [review] = useLocalStorage("pawzy-review", reviewAwal);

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

  let halaman;
  switch (route) {
    case "tentang":
      halaman = <Tentang />;
      break;
    case "layanan":
      halaman = <Layanan />;
      break;
    default:
      halaman = <Beranda review={review} />;
  }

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
