import { ASSETS, SITE_LINKS } from '../config/links';

const HASHTAGS = [
  '#AnimaxLatinoamérica',
  '#Animax',
  '#AndroidBeta',
  '#PC',
  '#Anime',
  '#Comunidad',
];

export function Footer() {
  return (
    <footer className="bg-[#05070B] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
        <div className="flex flex-col gap-3">
          <img
            src={ASSETS.logo}
            alt="Animax Latinoamérica"
            referrerPolicy="no-referrer"
            className="h-7 w-auto self-start object-contain drop-shadow-[0_2px_10px_rgba(29,155,240,0.4)]"
          />
          <p className="text-sm font-medium text-slate-300">
            ¡Gracias por ser parte desde el inicio!
          </p>
        </div>

        <div className="flex flex-col gap-3 md:items-end">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
            {HASHTAGS.map((tag, index) => (
              <span key={tag} className="inline-flex items-center gap-2">
                <span>{tag}</span>
                {index < HASHTAGS.length - 1 && (
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
            <a href="#descargas" className="transition-colors hover:text-white">
              Descargas
            </a>
            <a
              href={SITE_LINKS.telegramGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Telegram
            </a>
            <a href="#comunidad" className="transition-colors hover:text-white">
              Reportar bugs
            </a>
            <a href="#donaciones" className="transition-colors hover:text-white">
              Donaciones
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
