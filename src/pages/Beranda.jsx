import ServiceCard from "../components/ServiceCard";
import StarRating from "../components/StarRating";
import { layanan } from "../data/layanan";
import { galeri } from "../data/galeri";
import { tombolOutlineClass, tombolClass } from "../styles";

// Halaman 1: Landing page
function Beranda({ review }) {
  const reviewTerbaru = review.slice(0, 3);

  return (
    <>
      {/* hero */}
      <section className="flex flex-col items-stretch gap-6 bg-haze pt-12 text-center text-ink md:flex-row md:items-end md:justify-between md:gap-12 md:pt-16 md:pl-12 md:text-left">
        <div className="max-w-xl flex-1 self-stretch px-6 md:self-center md:px-0 md:pb-16">
          <h1 className="mb-4 text-[32px] leading-[1.2] font-bold md:text-[44px]">
            Sahabat terbaik untuk hewan kesayanganmu
          </h1>
          <p className="font-medium">
            Pawzitive Care adalah layanan perawatan hewan peliharaan. Kami
            pecinta hewan yang siap membantu menjaga kesehatan dan kenyamanan
            peliharaanmu setiap hari.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="#/layanan" className={tombolOutlineClass}>
              Lihat Layanan
            </a>
            <a href="#/produk" className={tombolClass}>
              Belanja Produk
            </a>
          </div>
        </div>
        <img
          src="/img/hero.jpg"
          alt="Kucing dan anjing tersenyum"
          className="mx-auto w-full max-w-sm flex-none self-end md:mx-0 md:max-w-md md:flex-1"
        />
      </section>

      {/* layanan */}
      <section className="bg-white px-6 py-16 text-center">
        <h2 className="mb-8 text-[28px] font-bold">Layanan Kami</h2>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {layanan.map((item) => (
            <ServiceCard key={item.id} item={item} />
          ))}
        </div>
        <a href="#/layanan" className={`mt-8 ${tombolOutlineClass}`}>
          Selengkapnya
        </a>
      </section>

      {/* galeri */}
      <section className="bg-mint px-6 py-16 text-center">
        <h2 className="mb-8 text-[28px] font-bold">Galeri Pawzy</h2>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4">
          {galeri.map((foto) => (
            <img
              key={foto.id}
              src={foto.src}
              alt={foto.alt}
              className="h-52 w-full rounded-lg object-cover md:h-64"
            />
          ))}
        </div>
        <a href="#/galeri" className={`mt-8 ${tombolOutlineClass}`}>
          Lihat Semua Foto
        </a>
      </section>

      {/* review singkat */}
      <section className="bg-white px-6 py-16 text-center">
        <h2 className="mb-8 text-[28px] font-bold">Kata Pawrent</h2>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {reviewTerbaru.map((r) => (
            <blockquote
              key={r.id}
              className="rounded-lg border-2 border-plum p-6 text-left"
            >
              <StarRating jumlah={r.bintang} />
              <p className="mt-2">"{r.isi}"</p>
              <footer className="mt-3 text-sm font-bold text-plum">
                - {r.nama}
              </footer>
            </blockquote>
          ))}
        </div>
        <a href="#/review" className={`mt-8 ${tombolOutlineClass}`}>
          Baca & Tulis Review
        </a>
      </section>

      {/* ajakan */}
      <section className="bg-navy px-6 py-14 text-center text-white">
        <h2 className="mb-3 text-[28px] font-bold">
          Siap memanjakan anabulmu?
        </h2>
        <p className="mb-6">
          Pesan produk favoritnya atau hubungi kami untuk jadwal konsultasi.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="#/produk"
            className="rounded-full bg-mint px-6 py-2.5 font-bold text-ink hover:bg-white"
          >
            Pesan Produk
          </a>
          <a
            href="#/kontak"
            className="rounded-full border-2 border-white px-6 py-2.5 font-bold hover:bg-white hover:text-ink"
          >
            Hubungi Kami
          </a>
        </div>
      </section>
    </>
  );
}

export default Beranda;
