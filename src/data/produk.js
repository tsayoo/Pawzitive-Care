export const produk = [
  {
    id: 1,
    nama: "Makanan Kucing Dewasa 1 kg",
    kategori: "Makanan",
    harga: 65000,
    ikon: "🍗",
  },
  {
    id: 2,
    nama: "Makanan Anjing Dewasa 1 kg",
    kategori: "Makanan",
    harga: 70000,
    ikon: "🍖",
  },
  {
    id: 3,
    nama: "Snack Ikan Kering",
    kategori: "Makanan",
    harga: 15000,
    ikon: "🐟",
  },
  {
    id: 4,
    nama: "Mainan Bola Berlonceng",
    kategori: "Mainan",
    harga: 20000,
    ikon: "🧶",
  },
  {
    id: 5,
    nama: "Tulang Karet Gigit",
    kategori: "Mainan",
    harga: 25000,
    ikon: "🦴",
  },
  {
    id: 6,
    nama: "Tempat Tidur Empuk",
    kategori: "Perlengkapan",
    harga: 120000,
    ikon: "🛏️",
  },
  {
    id: 7,
    nama: "Shampo Hewan Lembut",
    kategori: "Perlengkapan",
    harga: 35000,
    ikon: "🧴",
  },
  {
    id: 8,
    nama: "Kalung Nama Hewan",
    kategori: "Perlengkapan",
    harga: 30000,
    ikon: "🏷️",
  },
];

export const rupiah = (angka) => "Rp" + angka.toLocaleString("id-ID");
