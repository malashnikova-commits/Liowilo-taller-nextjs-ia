"use client";

import type { MentorToastData } from "@/hooks/useGameFeedback";
import {
  ASSETS_GAMIFICATION,
  obtenerSpriteMascotaPorEmocion,
  obtenerSpriteMentor25D,
} from "@/lib/assetsManifest";
import { SoundManager } from "@/lib/SoundManager";
import { RetratoMentorSVG } from "@/components/sketch/IlustracionesDoodle";

const ETIQUETA_EMOCION = {
  neutral: "Explicando",
  happy: "Celebrando",
  thinking: "Pista",
  surprised: "Ánimo",
} as const;

export function MentorDialogToast({
  toast,
  onCerrar,
}: {
  toast: MentorToastData | null;
  onCerrar: () => void;
}) {
  if (!toast) return null;

  const spriteMascota =
    toast.mentorId === "puma-ingeniero" || toast.mentorId === "puma-ingeniera"
      ? obtenerSpriteMascotaPorEmocion(toast.emocion, toast.mentorId)
      : obtenerSpriteMentor25D(toast.mentorId);

  return (
    <div
      role="status"
      aria-live="polite"
      className="transicion-materia-elastica fixed bottom-4 left-4 z-40 flex max-w-sm items-end gap-2.5"
    >
      <div className="shrink-0 overflow-hidden rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-1 shadow-[4px_4px_0px_#123850]">
        {spriteMascota ? (
          <img
            src={spriteMascota}
            alt={toast.nombre}
            className="h-16 w-16 rounded-xl object-contain"
          />
        ) : (
          <RetratoMentorSVG mentorId={toast.mentorId} size={64} />
        )}
      </div>

      <div className="relative rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-3 shadow-[4px_4px_0px_#123850]">
        {/* Cola del bocadillo apuntando al personaje */}
        <span
          aria-hidden="true"
          className="absolute -left-2 bottom-4 h-3.5 w-3.5 rotate-45 border-b-2 border-l-2 border-[#123850] bg-[#FEFEFA]"
        />
        <div className="mb-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[11px] font-black text-[#123850]">
              {toast.nombre}
            </span>
            <span className="rounded border border-[#123850] bg-[#D69A3F]/30 px-1.5 py-0.2 font-mono text-[9px] font-black uppercase text-[#123850]">
              {ETIQUETA_EMOCION[toast.emocion]}
            </span>
          </div>
          <button
            type="button"
            aria-label="Cerrar consejo del mentor"
            onClick={() => {
              SoundManager.playPopClick();
              onCerrar();
            }}
            className="cursor-pointer font-mono text-xs font-black text-[#123850]/70 hover:text-[#123850]"
          >
            ×
          </button>
        </div>
        <p className="text-xs font-bold leading-snug text-[#123850]">{toast.mensaje}</p>
      </div>
    </div>
  );
}

export function DailyMissionFloatingPill({
  nodosHoy,
  multiplicadorActivo,
  rachaDias,
  onIrLogros,
}: {
  nodosHoy: number;
  multiplicadorActivo: number;
  rachaDias: number;
  onIrLogros: () => void;
}) {
  const faltaUno = nodosHoy === 2;
  if (!faltaUno && multiplicadorActivo <= 1) return null;

  return (
    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#123850] bg-[#D69A3F]/20 px-4 py-2.5 shadow-[3px_3px_0px_#123850]">
      <div className="flex items-center gap-2.5">
        <img
          src={
            multiplicadorActivo > 1
              ? ASSETS_GAMIFICATION.economia.xpBooster
              : ASSETS_GAMIFICATION.economia.streakFire
          }
          alt=""
          className="h-8 w-8 shrink-0 object-contain"
        />
        <p className="font-mono text-xs font-black text-[#123850]">
          {faltaUno
            ? `¡Estás a 1 nodo de completar tu meta diaria (2/3) · Racha ${rachaDias}d!`
            : `Impulso activo: ${multiplicadorActivo}x XP en tus siguientes retos`}
        </p>
      </div>

      {faltaUno && (
        <button
          type="button"
          onClick={() => {
            SoundManager.playPopClick();
            onIrLogros();
          }}
          className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-1 font-mono text-[11px] font-black text-[#123850] shadow-[2px_2px_0px_#123850]"
        >
          Ver misiones
        </button>
      )}
    </div>
  );
}
