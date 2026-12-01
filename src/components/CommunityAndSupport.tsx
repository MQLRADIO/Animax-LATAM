import { useState } from 'react';
import {
  Check,
  Coffee,
  Copy,
  ExternalLink,
  HeartHandshake,
  MessageCircle,
  MessageSquarePlus,
  Share2,
} from 'lucide-react';
import { OFFICIAL_ANNOUNCEMENT_TEXT, SITE_LINKS } from '../config/links';

export function CommunityAndSupport() {
  const [copiedField, setCopiedField] = useState<'paypal' | 'binance' | 'announcement' | null>(null);

  const handleCopy = async (text: string, field: 'paypal' | 'binance' | 'announcement') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section className="border-b border-white/10 bg-[#07090E] py-14 sm:py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Columna izquierda: Telegram para reportar bugs y sugerencias */}
        <div
          id="comunidad"
          className="scroll-mt-24 flex flex-col justify-between rounded-xl border border-white/10 bg-[#0E131D] p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              <MessageSquarePlus className="h-4 w-4" />
              <span>Comunidad Beta</span>
            </div>

            <h2 className="mt-2 text-2xl font-bold text-white">Reportar bugs y sugerencias</h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              ¿Encontraste algún fallo en PC o Android, o quieres sugerir una mejora? Escríbenos
              directamente en nuestro grupo oficial de Telegram para que el equipo revise tu
              reporte al instante.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={SITE_LINKS.telegramGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0076C8] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0D88DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D9BF0]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Escribir al grupo de Telegram</span>
                <ExternalLink className="h-4 w-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => handleCopy(OFFICIAL_ANNOUNCEMENT_TEXT, 'announcement')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D9BF0]"
              >
                {copiedField === 'announcement' ? (
                  <>
                    <Check className="h-4 w-4 text-sky-400" />
                    <span>Anuncio copiado</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" />
                    <span>Copiar anuncio oficial</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-slate-400">
            Al reportar un fallo en Telegram, indica si estás usando Windows (PC) o Android y qué
            estabas haciendo cuando ocurrió para solucionarlo más rápido.
          </p>
        </div>

        {/* Columna derecha: Apoya el proyecto (PayPal y Binance) */}
        <div
          id="donaciones"
          className="scroll-mt-24 flex flex-col justify-between rounded-xl border border-white/10 bg-[#0E131D] p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              <HeartHandshake className="h-4 w-4" />
              <span>Apoya el proyecto</span>
            </div>

            <h2 className="mt-2 text-2xl font-bold text-white">
              Haz tu donación y ayuda a crecer Animax
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Mantener y hacer crecer este proyecto requiere tiempo y recursos. Si te gusta lo que
              estamos construyendo y quieres darle un empujón, necesitamos donaciones. Cualquier
              aporte ayuda muchísimo a seguir adelante.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-white">
              <Coffee className="h-4 w-4 text-sky-400" />
              <span>Haz tu donación aquí:</span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Tarjeta PayPal */}
              <div className="rounded-xl border border-white/12 bg-[#080B11] p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-white">PayPal</h3>
                    <p className="mt-0.5 text-xs text-slate-400">Correo electrónico</p>
                  </div>
                  <a
                    href={`mailto:${SITE_LINKS.paypalEmail}?subject=Donaci%C3%B3n%20Animax%20Latinoam%C3%A9rica`}
                    className="inline-flex min-h-[34px] shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-white/15 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors duration-150 hover:bg-white/10"
                  >
                    <span>Contactar</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                <div className="mt-3.5 truncate rounded-lg border border-white/10 bg-[#0E131D] px-3 py-2 font-mono text-xs text-sky-300 select-all sm:text-sm">
                  {SITE_LINKS.paypalEmail}
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(SITE_LINKS.paypalEmail, 'paypal')}
                  className="mt-3 inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0076C8] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0D88DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D9BF0]"
                >
                  {copiedField === 'paypal' ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copiar PayPal</span>
                    </>
                  )}
                </button>
              </div>

              {/* Tarjeta Binance */}
              <div className="rounded-xl border border-white/12 bg-[#080B11] p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-white">Binance</h3>
                    <p className="mt-0.5 text-xs text-slate-400">Binance Pay · Correo</p>
                  </div>
                  <span className="text-xs font-medium text-amber-300">Sin comisiones</span>
                </div>

                <div className="mt-3.5 truncate rounded-lg border border-white/10 bg-[#0E131D] px-3 py-2 font-mono text-xs text-amber-300 select-all sm:text-sm">
                  {SITE_LINKS.binanceEmail}
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(SITE_LINKS.binanceEmail, 'binance')}
                  className="mt-3 inline-flex min-h-[40px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0076C8] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0D88DE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D9BF0]"
                >
                  {copiedField === 'binance' ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copiar Binance</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <p className="mt-6 border-t border-white/10 pt-5 text-sm font-medium text-slate-300">
            ¡Gracias por ser parte desde el inicio! Cada descarga, prueba y aporte mantiene vivo el
            proyecto para toda Latinoamérica.
          </p>
        </div>
      </div>
    </section>
  );
}
