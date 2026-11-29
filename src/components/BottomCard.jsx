import { menu } from "../data/menu";

function BottomCard() {
  return (
    <footer id="contact" className="bg-gray-800 text-gray-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-10 text-center md:flex-row md:items-start md:justify-between md:text-left">
        <div className="flex-1">
          <a
            href="#/beranda"
            className="inline-flex items-center gap-2.5 text-xl font-bold"
          >
            <img
              src="/img/logo.png"
              alt="Logo Pawzitive Care"
              className="size-8 rounded-md"
            />
            <span>Pawzitive Care</span>
          </a>
          <p className="mt-3 text-sm text-white/80">
            Website sederhana untuk mengenalkan layanan perawatan hewan
            peliharaan dari Pawzitive Care.
          </p>
        </div>

        <nav className="flex-1" aria-label="Menu footer">
          <ul className="grid grid-cols-3 gap-x-6 gap-y-1 text-sm">
            {menu.map((item) => (
              <li key={item.path}>
                <a
                  href={`#/${item.path}`}
                  className="hover:text-mint hover:underline"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex-1 text-sm md:text-right">
          <p>halo@Pawzy.id</p>
          <p>Instagram: @Pawzycare</p>
          <p>Jakarta, Indonesia</p>
        </div>
      </div>
      <div className="border-t border-plum py-4 text-center text-sm text-white/70">
        <p>© {new Date().getFullYear()} Pawzitive Care. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default BottomCard;
