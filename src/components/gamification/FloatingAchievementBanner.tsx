"use client";

import type { LogroBannerData } from "@/hooks/useGameFeedback";
import { ASSETS_GAMIFICATION } from "@/lib/assetsManifest";
import { SoundManager } from "@/lib/SoundManager";

export function FloatingAchievementBanner({
  logro,
  onReclamar,
  onCerrar,
}: {
  logro: LogroBannerData | null;
  onReclamar: () => void;
  onCerrar: () => void;
}) {
  if (!logro) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="banner-rebote-superior fixed left-1/2 top-16 z-40 w-[92%] max-w-lg -translate-x-1/2 rounded-2xl border-[3px] border-[#D69A3F] bg-[#FEFEFA] p-3.5 shadow-[6px_6px_0px_#123850]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={ASSETS_GAMIFICATION.nodos.completed}
            alt=""
            className="h-12 w-12 shrink-0 object-contain"
          />
          <div className="min-w-0">
            <p className="font-mono text-[10px] font-black uppercase text-[#123850]/75">
              Logro Completado
            </p>
            <h3 className="truncate text-sm font-black text-[#123850]">{logro.titulo}</h3>
            <div className="mt-0.5 flex flex-wrap items-center gap-2 font-mono text-[11px] font-black text-[#123850]">
              {logro.recompensaPumaPesos > 0 && (
                <span className="inline-flex items-center gap-1">
                  <img
                    src={ASSETS_GAMIFICATION.economia.coinPumaPeso}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>+{logro.recompensaPumaPesos} Puma Pesos</span>
                </span>
              )}
              {logro.recompensaGarritas > 0 && (
                <span className="inline-flex items-center gap-1">
                  <img
                    src={ASSETS_GAMIFICATION.economia.gemGarritaCristal}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>+{logro.recompensaGarritas} Garrita</span>
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              SoundManager.playPopClick();
              onReclamar();
            }}
            className="cursor-pointer rounded-xl border-2 border-[#123850] border-b-[4px] border-b-[#0F6336] bg-[#1B9E5A] px-4 py-1.5 font-mono text-xs font-black uppercase text-[#FEFEFA] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-[2px]"
          >
            RECLAMAR
          </button>
          <button
            type="button"
            aria-label="Cerrar aviso de logro"
            onClick={() => {
              SoundManager.playPopClick();
              onCerrar();
            }}
            className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1.5 font-mono text-xs font-black text-[#123850]"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
