import { useState, useEffect } from "react";

// Tombol tambah ke keranjang + counter jumlah (+ / -).
// State jumlah disimpan di sini, sedangkan keranjangnya ada di App (lewat props onTambah).
function AddToCart({ produk, onTambah }) {
  const [jumlah, setJumlah] = useState(1);
  const [berhasil, setBerhasil] = useState(false);

  // pesan "Ditambahkan" hilang sendiri setelah 1,5 detik
  useEffect(() => {
    if (!berhasil) return;
    const timer = setTimeout(() => setBerhasil(false), 1500);
    return () => clearTimeout(timer);
  }, [berhasil]);

  function tambah() {
    onTambah(produk, jumlah);
    setJumlah(1);
    setBerhasil(true);
  }

  return (
    <div className="mt-4 space-y-3">
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={() => setJumlah(jumlah - 1)}
          disabled={jumlah <= 1}
          aria-label={`Kurangi jumlah ${produk.nama}`}
          className="size-8 cursor-pointer rounded-full border-2 border-plum font-bold hover:bg-plum hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          -
        </button>
        <span className="w-6 text-center font-semibold">{jumlah}</span>
        <button
          onClick={() => setJumlah(jumlah + 1)}
          aria-label={`Tambah jumlah ${produk.nama}`}
          className="size-8 cursor-pointer rounded-full border-2 border-plum font-bold hover:bg-plum hover:text-white"
        >
          +
        </button>
      </div>
      <button
        onClick={tambah}
        className="w-full cursor-pointer rounded-full bg-navy px-4 py-2 text-sm font-bold text-white hover:bg-plum"
      >
        {berhasil ? "✓ Ditambahkan" : "Tambah ke Keranjang"}
      </button>
    </div>
  );
}

export default AddToCart;
