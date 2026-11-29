"use client";

import { useState } from "react";
import { IconoDoodle, RetratoMentorSVG } from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import { obtenerMateria } from "@/lib/curriculum/catalogo12Materias";
import { CATALOGO_MENTORES } from "@/lib/economia/mentores";
import {
  CATALOGO_TIENDA,
  TASA_PUMA_POR_GARRITA,
  type ActiveBooster,
  type ItemTiendaId,
} from "@/lib/economia/motorEconomia";
import { playChime, playPop, playToggle } from "@/lib/sonidosGlobal";

interface PanelMentoresTiendaProps {
  pumaPesos: number;
  garritasCristal: number;
  unlockedAvatars: string[];
  activeAvatarId: string;
  activeBoosters: ActiveBooster[];
  pistasGratis: number;
  onComprarItem: (itemId: ItemTiendaId) => { ok: boolean; mensaje: string };
  onDesbloquearMentor: (mentorId: string) => { ok: boolean; mensaje: string };
  onEquiparMentor: (mentorId: string) => void;
  onIniciarPracticaMentor: (mentorId: string) => void;
}

export function PanelMentoresTienda({
  pumaPesos,
  garritasCristal,
  unlockedAvatars,
  activeAvatarId,
  activeBoosters,
  pistasGratis,
  onComprarItem,
  onDesbloquearMentor,
  onEquiparMentor,
  onIniciarPracticaMentor,
}: PanelMentoresTiendaProps) {
  const [mensajeEstado, setMensajeEstado] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Bóveda y Tienda Dual */}
      <SketchCard variant="principal" className="nota-cinta space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="inline-flex items-center gap-2 text-lg font-black text-[#123850]">
              <IconoDoodle nombre="tienda" size={18} />
              <span>Tienda y Bóveda Dual</span>
            </h2>
            <p className="font-mono text-xs font-bold text-[#123850]/70">
              Referencia oficial: 1 Garrita de Cristal = {TASA_PUMA_POR_GARRITA} Puma Pesos · Vales de pista: {pistasGratis}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#D69A3F]/25 px-3 py-1 font-mono text-xs font-black text-[#123850]">
              <IconoDoodle nombre="puma-peso" size={15} />
              <span>{pumaPesos} Puma Pesos</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1 font-mono text-xs font-black text-[#123850]">
              <IconoDoodle nombre="garrita-cristal" size={15} />
              <span>{garritasCristal} Garritas</span>
            </span>
          </div>
        </div>

        {activeBoosters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-[#123850]/40 bg-[#D69A3F]/15 px-3 py-2">
            <span className="font-mono text-xs font-black text-[#123850]">Impulsos activos:</span>
            {activeBoosters.map((b) => (
              <span
                key={b.id}
                className="inline-flex items-center gap-1 rounded-lg border border-[#123850] bg-[#FEFEFA] px-2 py-0.5 font-mono text-[11px] font-black text-[#123850]"
              >
                <IconoDoodle nombre="rayo" size={12} />
                <span>{b.etiqueta}</span>
              </span>
            ))}
          </div>
        )}

        {mensajeEstado && (
          <div className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 font-mono text-xs font-black text-[#123850]">
            {mensajeEstado}
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATALOGO_TIENDA.map((item) => {
            const esGarrita = item.moneda === "garritas";
            const puedePagar = esGarrita ? garritasCristal >= item.costo : pumaPesos >= item.costo;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-4 shadow-[3px_3px_0px_#123850]"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-[#123850]">{item.nombre}</h3>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#123850] bg-[#D69A3F]/20 px-2 py-0.5 font-mono text-[11px] font-black text-[#123850]">
                      <IconoDoodle
                        nombre={esGarrita ? "garrita-cristal" : "puma-peso"}
                        size={12}
                      />
                      <span>{item.costo}</span>
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#123850]/75">{item.descripcion}</p>
                </div>

                <button
                  type="button"
                  disabled={!puedePagar}
                  onClick={() => {
                    const res = onComprarItem(item.id);
                    if (res.ok) playChime();
                    else playToggle(false);
                    setMensajeEstado(res.mensaje);
                  }}
                  className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-1.5 font-mono text-xs font-black text-[#123850] shadow-[2px_2px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {esGarrita ? "Activar con Garritas" : "Comprar"}
                </button>
              </div>
            );
          })}
        </div>
      </SketchCard>

      {/* Avatares Mentores y Prácticas Especiales */}
      <SketchCard variant="principal" className="space-y-4 p-5 sm:p-6">
        <div>
          <h2 className="inline-flex items-center gap-2 text-lg font-black text-[#123850]">
            <IconoDoodle nombre="mentor" size={18} />
            <span>Avatares Mentores y Prácticas Especiales</span>
          </h2>
          <p className="font-mono text-xs font-bold text-[#123850]/70">
            Desbloquea científicos históricos con Garritas de Cristal para recibir consejos tácticos y misiones con +25% a +50% XP.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATALOGO_MENTORES.map((mentor) => {
            const desbloqueado = unlockedAvatars.includes(mentor.id);
            const equipado = activeAvatarId === mentor.id;
            const materia = obtenerMateria(mentor.materiaDominanteId);
            const bonoPct = Math.round(mentor.bonoPracticaXP * 100);

            return (
              <SketchCard
                key={mentor.id}
                variant={equipado ? "principal" : "subtarjeta"}
                className="flex flex-col justify-between gap-3 p-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 rounded-full border-2 border-[#123850] bg-[#FEFEFA] p-0.5 shadow-[2px_2px_0px_#123850]">
                      <RetratoMentorSVG mentorId={mentor.id} size={46} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-black text-[#123850]">{mentor.nombre}</h3>
                      <p className="font-mono text-[11px] font-bold text-[#123850]/75">
                        {mentor.titulo}
                      </p>
                      <span className="mt-1 inline-block rounded border border-[#123850] bg-[#D69A3F]/25 px-1.5 py-0.5 font-mono text-[10px] font-black text-[#123850]">
                        +{bonoPct}% XP en {materia.nombre}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-[#123850]/80">“{mentor.fraseGuia}”</p>
                </div>

                {desbloqueado ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={equipado}
                      onClick={() => {
                        playPop();
                        onEquiparMentor(mentor.id);
                        setMensajeEstado(`Mentor activo: ${mentor.nombre}.`);
                      }}
                      className={`cursor-pointer rounded-xl border-2 border-[#123850] px-2.5 py-1.5 font-mono text-[11px] font-black ${
                        equipado
                          ? "bg-[#123850] text-[#FEFEFA]"
                          : "bg-[#FEFEFA] text-[#123850] hover:bg-[#D69A3F]/20"
                      }`}
                    >
                      {equipado ? "Equipado ✓" : "Equipar"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playPop();
                        onIniciarPracticaMentor(mentor.id);
                      }}
                      className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-2.5 py-1.5 font-mono text-[11px] font-black text-[#123850] shadow-[2px_2px_0px_#123850]"
                    >
                      Práctica +{bonoPct}%
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={garritasCristal < mentor.costoGarritas}
                    onClick={() => {
                      const res = onDesbloquearMentor(mentor.id);
                      if (res.ok) playChime();
                      else playToggle(false);
                      setMensajeEstado(res.mensaje);
                    }}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-2 font-mono text-xs font-black text-[#123850] shadow-[2px_2px_0px_#123850] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <IconoDoodle nombre="garrita-cristal" size={13} />
                    <span>Desbloquear ({mentor.costoGarritas} Garritas)</span>
                  </button>
                )}
              </SketchCard>
            );
          })}
        </div>
      </SketchCard>
    </div>
  );
}
