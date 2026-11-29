import PageHeader from "../components/PageHeader";

const nilai = [
  {
    ikon: "💙",
    judul: "Peduli",
    isi: "Setiap hewan kami perlakukan seperti bagian dari keluarga.",
  },
  {
    ikon: "🩺",
    judul: "Profesional",
    isi: "Ditangani dokter hewan dan petugas yang berpengalaman.",
  },
  {
    ikon: "🏡",
    judul: "Nyaman",
    isi: "Tempat bersih dan tenang supaya hewan merasa seperti di rumah.",
  },
];

const angka = [
  { nilai: "500+", label: "Anabul terlayani" },
  { nilai: "3", label: "Layanan utama" },
  { nilai: "5", label: "Tahun pengalaman" },
];

function Tentang() {
  return (
    <>
      <PageHeader
        judul="Tentang Kami"
        sub="Kenalan dulu dengan Pawzitive Care."
      />

      <section className="mx-auto grid max-w-5xl items-center gap-8 px-6 py-14 md:grid-cols-2">
        <img
          src="/assets/galeri-2.jpg"
          alt="Resepsionis Pawzitive Care"
          className="mx-auto max-h-80 w-full rounded-lg object-cover"
        />
        <div>
          <h2 className="mb-3 text-2xl font-bold">Cerita Kami</h2>
          <p className="mb-3">
            Pawzitive Care berawal dari sekelompok pecinta hewan yang ingin
            menyediakan satu tempat untuk semua kebutuhan peliharaan: mulai dari
            pemeriksaan kesehatan, penitipan saat liburan, sampai makanan dan
            perlengkapan harian.
          </p>
          <p>
            Kami percaya hewan yang bahagia membuat pemiliknya ikut bahagia.
            Karena itu kami berusaha memberi perawatan yang positif, ramah, dan
            terpercaya.
          </p>
        </div>
      </section>

      <section className="bg-mint px-6 py-14">
        <div className="mx-auto grid max-w-5xl grid-cols-3 gap-4 text-center">
          {angka.map((a) => (
            <div key={a.label}>
              <p className="text-3xl font-bold text-plum md:text-4xl">
                {a.nilai}
              </p>
              <p className="text-sm md:text-base">{a.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-14 text-center">
        <h2 className="mb-8 text-2xl font-bold">Nilai yang Kami Pegang</h2>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          {nilai.map((n) => (
            <article
              key={n.judul}
              className="rounded-lg border-2 border-plum p-6"
            >
              <p className="mb-2 text-4xl">{n.ikon}</p>
              <h3 className="mb-1 text-lg font-bold">{n.judul}</h3>
              <p>{n.isi}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export default Tentang;
