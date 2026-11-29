import PageHeader from "../components/PageHeader";
import ServiceCard from "../components/ServiceCard";
import { layanan } from "../data/layanan";
import { tombolClass } from "../styles";

// Halaman 3: Layanan
function Layanan() {
  return (
    <>
      <PageHeader
        judul="Layanan Kami"
        sub="Tiga layanan utama untuk menjaga kesehatan dan kenyamanan peliharaanmu."
      />

      <section className="px-6 py-14">
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {layanan.map((item) => (
            <ServiceCard key={item.id} item={item} lengkap />
          ))}
        </div>
      </section>

      <section className="bg-mint px-6 py-12 text-center">
        <h2 className="mb-2 text-2xl font-bold">
          Mau booking atau tanya-tanya dulu?
        </h2>
        <p className="mb-5">Hubungi kami, tim Pawzitive Care siap membantu.</p>
        <a href="#/kontak" className={tombolClass}>
          Hubungi Kami
        </a>
      </section>
    </>
  );
}

export default Layanan;
