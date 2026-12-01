import { useState } from 'react';
import { ASSETS } from '../config/links';

export function NetflixCollageBackdrop() {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {!imageError ? (
        <img
          src={ASSETS.collageBackground}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full scale-[1.08] object-cover object-center opacity-50 saturate-110"
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-[#07090E] via-[#0B1628] to-[#07090E]" />
      )}

      {/* Velo cinematográfico equilibrado para mantener legibilidad sobre el collage */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#07090E]/92 via-[#07090E]/75 to-[#07090E]/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07090E] via-[#07090E]/25 to-[#07090E]/80" />
    </div>
  );
}
