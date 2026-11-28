import { useState } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { inputClass } from "../styles";

// Daftar anggota Pawzy baru: tambah & hapus nama anabul.
function GuestList() {
  const [guest, setGuest] = useState("");
  const [list, setlist] = useLocalStorage("pawzy-anggota-baru", []); // tersimpan walau pindah halaman

  function tambah() {
    if (guest.trim() === "") return;
    setlist([...list, guest.trim()]);
    setGuest("");
  }

  function hapus(indexYangDihapus) {
    setlist(list.filter((_, index) => index !== indexYangDihapus));
  }

  function tekanTombol(e) {
    if (e.key === "Enter") tambah();
  } //Biar kalo klik enter, langsung bikin input kosong baru

  return (
    <div className="w-full rounded-xl border-2 border-plum bg-white p-5 shadow">
      <h2 className="mb-1 text-xl font-bold">Daftar Anggota Pawzy Baru</h2>
      <p className="mb-3 text-sm text-plum">Jumlah: {list.length}</p>

      <div className="flex gap-2">
        <input
          value={guest}
          onChange={(e) => setGuest(e.target.value)}
          onKeyDown={tekanTombol}
          placeholder="Tulis nama anabul kesayanganmu!"
          aria-label="Nama anabul"
          className={`flex-1 ${inputClass}`}
        />
        <button
          onClick={tambah}
          className="cursor-pointer rounded-lg bg-navy px-4 font-semibold text-white hover:bg-plum"
        >
          Daftarkan
        </button>
      </div>

      {list.length === 0 && (
        <p className="mt-4 text-sm text-plum">
          Belum ada anggota baru. Jadi yang pertama!
        </p>
      )}

      <ul className="mt-4 space-y-2">
        {list.map((item, index) => (
          <li
            key={index}
            className="flex items-center justify-between rounded-lg bg-mint px-3 py-2"
          >
            <span>🐾 {item}</span>
            <button
              onClick={() => hapus(index)}
              className="cursor-pointer font-bold text-red-600 hover:text-red-800"
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GuestList;
