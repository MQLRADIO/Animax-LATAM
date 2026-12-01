import { ASSETS } from '../config/links';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07090E]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          aria-label="Animax Latinoamérica Inicio"
          className="inline-flex shrink-0 items-center whitespace-nowrap transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D9BF0]"
        >
          <img
            src={ASSETS.logo}
            alt="Animax Latinoamérica"
            referrerPolicy="no-referrer"
            className="h-7 w-auto object-contain drop-shadow-[0_2px_10px_rgba(29,155,240,0.45)] sm:h-8"
          />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex"
        >
          <a
            href="#inicio"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D9BF0]"
          >
            Inicio
          </a>
          <a
            href="#descargas"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D9BF0]"
          >
            Descargas
          </a>
          <a
            href="#comunidad"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D9BF0]"
          >
            Telegram
          </a>
          <a
            href="#donaciones"
            className="shrink-0 whitespace-nowrap transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D9BF0]"
          >
            Donaciones
          </a>
        </nav>

        <div className="flex shrink-0 items-center">
          <a
            href="#descargas"
            className="inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap rounded-lg bg-[#0076C8] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0D88DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D9BF0]"
          >
            Descargar Beta
          </a>
        </div>
      </div>
    </header>
  );
}
