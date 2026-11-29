import BottomCard from "./components/BottomCard";
import TopCard from "./components/TopCard";
import AddToCart from "./components/AddToCart";
import GuestList from "./components/GuestList";
import FetchData from "./components/FetchData";
import PageHeader from "./components/PageHeader";
import ServiceCard from "./components/ServiceCard";
import useLocalStorage from "./hooks/useLocalStorage";
import { produk, rupiah } from "./data/produk";
import { layanan } from "./data/layanan";

function App() {
  const [keranjang, setKeranjang] = useLocalStorage("pawzy-keranjang", []);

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

  return (
    <div>
      <TopCard></TopCard>
      <PageHeader
        judul="Percobaan Judul"
        sub="Ini subjudul. Coba hapus bagian sub= untuk lihat bedanya."
      ></PageHeader>
      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-8 md:grid-cols-3">
        {layanan.map((item) => (
          <ServiceCard key={item.id} item={item} />
        ))}
      </section>

      <section className="mx-auto grid max-w-5xl gap-6 px-6 py-8 md:grid-cols-3">
        {layanan.map((item) => (
          <ServiceCard key={item.id} item={item} lengkap />
        ))}
      </section>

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
      <BottomCard></BottomCard>
    </div>
  );
}

export default App;
