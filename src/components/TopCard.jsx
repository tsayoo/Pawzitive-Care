import { useState } from "react";
import { menu } from "../data/menu";

// Header / navbar. Link pakai hash (#/layanan) supaya tanpa library router.
function TopCard({ route, jumlahKeranjang }) {
  const [buka, setBuka] = useState(false); // menu mobile

  function kelasLink(path) {
    const aktif = route === path ? "text-mint underline" : "";
    return `hover:text-mint hover:underline ${aktif}`;
  }

  function isiLink(item) {
    return (
      <>
        {item.label}
        {item.path === "pesan" && jumlahKeranjang > 0 && (
          <span className="ml-1.5 rounded-full bg-mint px-1.5 py-0.5 text-xs font-bold text-ink">
            {jumlahKeranjang}
          </span>
        )}
      </>
    );
  }

  return (
    <header className="sticky top-0 z-20 bg-navy text-white shadow">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a
          href="#/beranda"
          className="flex items-center gap-2.5 text-xl font-bold"
        >
          <img
            src="/img/logo.png"
            alt="Logo Pawzitive Care"
            className="size-8 rounded-md"
          />
          <span>Pawzitive Care</span>
        </a>

        {/* menu desktop */}
        <nav className="hidden lg:block" aria-label="Menu utama">
          <ul className="flex items-center gap-5 text-sm font-medium">
            {menu.map((item) => (
              <li key={item.path}>
                <a
                  href={`#/${item.path}`}
                  aria-current={route === item.path ? "page" : undefined}
                  className={kelasLink(item.path)}
                >
                  {isiLink(item)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* tombol hamburger (mobile) */}
        <button
          onClick={() => setBuka(!buka)}
          aria-label="Buka menu"
          aria-expanded={buka}
          className="cursor-pointer rounded-md border border-white/40 px-3 py-1 text-xl lg:hidden"
        >
          {buka ? "✕" : "☰"}
        </button>
      </div>

      {/* menu mobile */}
      {buka && (
        <nav
          className="border-t border-plum bg-navy lg:hidden"
          aria-label="Menu mobile"
        >
          <ul className="mx-auto max-w-6xl px-6 py-2">
            {menu.map((item) => (
              <li key={item.path}>
                <a
                  href={`#/${item.path}`}
                  onClick={() => setBuka(false)}
                  aria-current={route === item.path ? "page" : undefined}
                  className={`block py-2 ${kelasLink(item.path)}`}
                >
                  {isiLink(item)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export default TopCard;
