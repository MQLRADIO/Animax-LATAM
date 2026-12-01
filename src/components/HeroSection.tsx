import { AlertTriangle, Download, MessageCircle, Monitor, Smartphone } from 'lucide-react';
import { ASSETS, PLATFORM_DOWNLOADS, SITE_LINKS } from '../config/links';
import { NetflixCollageBackdrop } from './NetflixCollageBackdrop';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#07090E]"
    >
      {/* Fondo collage de animes con Animax en el medio */}
      <NetflixCollageBackdrop />

      {/* Contenido principal */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="max-w-3xl">
          {/* Logo oficial sin fondo blanco */}
          <div className="mb-6 flex flex-wrap items-center gap-4">
            <img
              src={ASSETS.logo}
              alt="Logo oficial de Animax"
              referrerPolicy="no-referrer"
              className="h-12 w-auto object-contain drop-shadow-[0_4px_18px_rgba(29,155,240,0.45)] sm:h-16"
            />
          </div>

          <h1
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.5rem)' }}
            className="text-balance font-extrabold leading-[1.08] tracking-tight text-white"
          >
            ¡Animax Latinoamérica ya está disponible para PC y Android en fase beta!
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            Queremos que toda la comunidad pruebe la aplicación desde ya, explore el proyecto y nos
            ayude a testear cada función para detectar errores, sugerir mejoras y pulir cada
            detalle.
          </p>

          {/* Aviso importante de fase beta */}
          <div className="mt-6 flex items-start gap-3.5 rounded-xl border border-amber-400/25 bg-[#0D121C]/90 p-4 backdrop-blur-sm">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <p className="text-sm leading-relaxed text-slate-200">
              <strong className="font-semibold text-amber-300">Importante:</strong> Al tratarse de
              una fase beta, pueden surgir fallos o cambios constantes. ¡Tu feedback es clave para
              mejorar!
            </p>
          </div>

          {/* Botones de descarga debajo de PC y Android */}
          <div id="descargas" className="mt-9 scroll-mt-24">
            <h2 className="text-lg font-bold text-white sm:text-xl">Links de descarga</h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PLATFORM_DOWNLOADS.map((platform) => {
                const Icon = platform.id === 'pc' ? Monitor : Smartphone;

                return (
                  <div
                    key={platform.id}
                    className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#0C111B]/92 p-5 backdrop-blur-md transition-colors duration-150 hover:border-[#1D9BF0]/60"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#0076C8]/25 text-[#38BDF8]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{platform.title}</h3>
                        <p className="text-xs text-slate-300">{platform.subtitle}</p>
                      </div>
                    </div>

                    <div className="mt-5">
                      <a
                        href={platform.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0076C8] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0D88DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D9BF0]"
                      >
                        <Download className="h-4 w-4 shrink-0" />
                        <span>{platform.buttonLabel}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Acceso directo al grupo de Telegram */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/12 bg-[#0C111B]/88 px-5 py-3.5 backdrop-blur-md">
              <p className="text-sm font-medium text-slate-200">
                Reporta bugs y sugerencias directamente en nuestro grupo de Telegram:
              </p>
              <a
                href={SITE_LINKS.telegramGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-sky-400/40 bg-[#0076C8]/20 px-4 py-2 text-sm font-semibold text-sky-200 transition-colors duration-150 hover:bg-[#0076C8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D9BF0]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Unirse a Telegram</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
