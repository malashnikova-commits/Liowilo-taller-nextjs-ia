"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth/AuthProvider";
import { CompartirEnlace } from "@/components/sketch/CompartirEnlace";
import { AvatarIlustrado } from "@/components/sketch/IlustracionesDoodle";
import { SoundControl } from "@/components/sketch/SoundControl";
import { useGameFeedback } from "@/hooks/useGameFeedback";
import { ASSETS_GAMIFICATION } from "@/lib/assetsManifest";
import { obtenerMentor } from "@/lib/economia/mentores";
import { playToggle } from "@/lib/sonidosGlobal";

const NOMBRE_APP = process.env.NEXT_PUBLIC_APP_NAME?.trim() || "~/plataforma-aula";

export function BarraSuperior() {
  const {
    usuario,
    hidratado,
    estadoGuardado,
    hudGamificacion,
    cerrarSesion,
    abrirPantallaAcceso,
  } = useAuth();
  const esExplorador = usuario?.userId === "usr-explorador-52";
  const { hudPulses } = useGameFeedback();
  const xpPct =
    hudGamificacion && hudGamificacion.xpToNextLevel > 0
      ? Math.min(100, Math.round((hudGamificacion.currentXP / hudGamificacion.xpToNextLevel) * 100))
      : 0;
  const mentorActivo = hudGamificacion
    ? obtenerMentor(hudGamificacion.activeAvatarId)
    : null;

  return (
    <header className="sticky top-0 z-20 border-b-2 border-dashed border-[#123850]/30 bg-[#FEFEFA]/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none sm:text-sm"
          >
            {NOMBRE_APP}
          </Link>

          <Link
            href="/supabase"
            className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            Supabase
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {hidratado && usuario && hudGamificacion && (
            <div className="flex flex-wrap items-center gap-1.5">
              {/* Nivel + Barra XP */}
              <div
                id="hud-xp-target"
                key={`xp-${hudPulses.xp}`}
                className={`flex items-center gap-2 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 shadow-[2px_2px_0px_#123850] ${
                  hudPulses.xp > 0 ? "hud-contador-rebote" : ""
                }`}
                title={`${hudGamificacion.currentXP}/${hudGamificacion.xpToNextLevel} XP para el siguiente nivel`}
              >
                <span className="font-mono text-[11px] font-black text-[#123850]">
                  Nv.{hudGamificacion.level}
                </span>
                <div className="h-2.5 w-16 overflow-hidden rounded-full border border-[#123850] bg-[#123850]/10">
                  <div
                    className="barra-rayada-oro h-full transition-all duration-300"
                    style={{ width: `${xpPct}%` }}
                  />
                </div>
                <span className="hidden font-mono text-[10px] font-bold text-[#123850]/75 sm:inline">
                  {hudGamificacion.currentXP}/{hudGamificacion.xpToNextLevel}
                </span>
              </div>

              {/* Puma Pesos */}
              <span
                id="hud-coins-target"
                key={`coins-${hudPulses.coins}`}
                title="Saldo de Puma Pesos"
                className={`inline-flex items-center gap-1 rounded-xl border-2 border-[#123850] bg-[#D69A3F]/25 px-2.5 py-1 font-mono text-xs font-black text-[#123850] ${
                  hudPulses.coins > 0 ? "hud-contador-rebote" : ""
                }`}
              >
                <img
                  src={ASSETS_GAMIFICATION.economia.coinPumaPeso}
                  alt=""
                  className="h-4 w-4 object-contain"
                />
                <span>{hudGamificacion.pumaPesos}</span>
              </span>

              {/* Garritas de Cristal */}
              <span
                id="hud-crystals-target"
                key={`crystals-${hudPulses.crystals}`}
                title="Saldo de Garritas de Cristal"
                className={`inline-flex items-center gap-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 font-mono text-xs font-black text-[#123850] ${
                  hudPulses.crystals > 0 ? "hud-contador-rebote" : ""
                }`}
              >
                <img
                  src={ASSETS_GAMIFICATION.economia.gemGarritaCristal}
                  alt=""
                  className="h-4 w-4 object-contain"
                />
                <span>{hudGamificacion.garritasCristal}</span>
              </span>

              {/* Racha Diaria */}
              <span
                title={hudGamificacion.rachaDias > 0 ? "Racha diaria activa" : "Racha en espera"}
                className="inline-flex items-center gap-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2 py-1 font-mono text-xs font-black text-[#123850]"
              >
                <img
                  src={
                    hudGamificacion.rachaDias > 0
                      ? ASSETS_GAMIFICATION.economia.streakFire
                      : ASSETS_GAMIFICATION.economia.streakFrozen
                  }
                  alt=""
                  className="h-4 w-4 object-contain"
                />
                <span>{hudGamificacion.rachaDias}d</span>
              </span>

              {hudGamificacion.multiplicadorActivo > 1 && (
                <span className="inline-flex items-center gap-1 rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-2 py-1 font-mono text-[10px] font-black text-[#123850]">
                  <img
                    src={ASSETS_GAMIFICATION.economia.xpBooster}
                    alt=""
                    className="h-4 w-4 object-contain"
                  />
                  <span>{hudGamificacion.multiplicadorActivo}x XP</span>
                </span>
              )}
            </div>
          )}

          {hidratado && usuario && (
            <>
              {estadoGuardado !== "inactivo" && (
                <span className="rounded-lg border border-[#123850]/30 bg-[#FEFEFA] px-2 py-0.5 font-mono text-[11px] font-bold text-[#123850]/70">
                  {estadoGuardado === "guardando"
                    ? "Guardando…"
                    : estadoGuardado === "guardado"
                      ? "Guardado ✓"
                      : "Error al guardar"}
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#D69A3F]/20 py-0.5 pl-1 pr-2.5 font-mono text-xs font-black text-[#123850]">
                <AvatarIlustrado
                  avatar={hudGamificacion?.activeAvatarId ?? usuario.avatar}
                  size={24}
                  alt={mentorActivo ? mentorActivo.nombre : usuario.alias}
                />
                <span className="max-w-[110px] truncate">{usuario.alias}</span>
                <span className="rounded bg-[#D69A3F] px-1.5 py-0.2 text-[10px] uppercase text-[#123850]">
                  {usuario.rol === "tutor" ? "Tutor" : "Alumnado"}
                </span>
              </span>

              {esExplorador ? (
                <button
                  type="button"
                  onClick={() => {
                    playToggle(true);
                    abrirPantallaAcceso();
                  }}
                  className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-1 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                  Iniciar sesión (Tutor / Alumno)
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    playToggle(false);
                    void cerrarSesion();
                  }}
                  className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#123850] px-3 py-1 font-mono text-xs font-black text-[#FEFEFA] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                  Cambiar / Salir
                </button>
              )}
            </>
          )}

          <CompartirEnlace />
          <SoundControl />
        </div>
      </nav>
    </header>
  );
}
