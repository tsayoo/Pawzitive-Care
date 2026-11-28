import { useState, useEffect } from "react";

// useState biasa, tapi nyimpen data di localStorage.
// Jadi data (keranjang, review, dll) nggak ilang waktu pindah halaman / refresh.
export default function useLocalStorage(key, nilaiAwal) {
  const [nilai, setNilai] = useState(() => {
    try {
      const tersimpan = localStorage.getItem(key);
      return tersimpan !== null ? JSON.parse(tersimpan) : nilaiAwal;
    } catch {
      return nilaiAwal;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(nilai));
    } catch {
      // buat ngabaikan kalo localStorage penuh / diblokir
    }
  }, [key, nilai]);

  return [nilai, setNilai];
}
