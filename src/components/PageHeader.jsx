//buat style di tiap page berbeda. judul dan sub nya bisa diganti di tiap halaman
function PageHeader({ judul, sub }) {
  return (
    <section className="bg-haze px-6 py-12 text-center text-ink">
      <h1 className="mb-2 text-3xl font-bold md:text-4xl">{judul}</h1>
      {sub && <p className="mx-auto max-w-xl font-medium">{sub}</p>}
    </section>
  );
  //sub && artinya opsional, jadi kalo kosong bakal dilewati
}

export default PageHeader;
