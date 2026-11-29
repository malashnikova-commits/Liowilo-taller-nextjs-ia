"use client";

import type { LevelUpModalData } from "@/hooks/useGameFeedback";
import { ASSETS_GAMIFICATION } from "@/lib/assetsManifest";
import { SoundManager } from "@/lib/SoundManager";

export function LevelUpModal({
  data,
  onCerrar,
}: {
  data: LevelUpModalData | null;
  onCerrar: () => void;
}) {
  if (!data) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Subiste al nivel ${data.level}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#123850]/65 p-4 backdrop-blur-xs"
    >
      <div className="banner-rebote-superior relative w-full max-w-sm overflow-hidden rounded-3xl border-[3px] border-[#123850] bg-[#FEFEFA] p-6 text-center shadow-[8px_8px_0px_#123850]">
        {/* Sunburst rotatorio */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="rayos-sol-giro pointer-events-none absolute left-1/2 top-1/2 -z-0 h-80 w-80 -translate-x-1/2 -translate-y-1/2 opacity-20"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <polygon
              key={i}
              points="100,100 92,0 108,0"
              fill="#D69A3F"
              transform={`rotate(${i * 30} 100 100)`}
            />
          ))}
        </svg>

        <div className="relative z-10 space-y-4">
          <p className="inline-block rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-1 font-mono text-xs font-black uppercase text-[#123850]">
            Subida de Nivel
          </p>

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-[#123850] bg-[#D69A3F]/25 shadow-[4px_4px_0px_#123850]">
            <span className="font-mono text-3xl font-black text-[#123850]">
              {data.level}
            </span>
          </div>

          <h2 className="text-xl font-black text-[#123850]">
            ¡Nivel {data.level} alcanzado!
          </h2>

          <div className="mx-auto inline-flex items-center gap-2 rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] px-4 py-2 font-mono text-sm font-black text-[#123850] shadow-[3px_3px_0px_#123850]">
            <img
              src={ASSETS_GAMIFICATION.economia.gemGarritaCristal}
              alt=""
              className="h-8 w-8 object-contain"
            />
            <span>+{data.crystals} Garrita de Cristal</span>
          </div>

          <button
            type="button"
            onClick={() => {
              SoundManager.playPopClick();
              onCerrar();
            }}
            className="w-full cursor-pointer rounded-2xl border-2 border-[#123850] border-b-[4px] border-b-[#123850] bg-[#D69A3F] py-2.5 font-mono text-sm font-black text-[#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-[2px]"
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  );
}
