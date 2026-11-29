// Kartu layanan. Dipakai di Beranda (ringkas) dan halaman Layanan (lengkap).
function ServiceCard({ item, lengkap = false }) {
  return (
    <article className="flex w-full flex-col rounded-lg border-2 border-plum bg-white p-6 text-center">
      <img
        src={item.gambar}
        alt={item.judul}
        className="mx-auto mb-3 size-24"
      />
      <h3 className="mb-2 text-lg font-bold">{item.judul}</h3>
      <p>{lengkap ? item.detail : item.ringkas}</p>

      {lengkap && (
        <>
          <ul className="mt-4 space-y-1 text-left text-sm">
            {item.fitur.map((f) => (
              <li key={f}>✓ {f}</li>
            ))}
          </ul>
          <p className="mt-4 font-bold text-plum">{item.harga}</p>
        </>
      )}
    </article>
  );
}

export default ServiceCard;
