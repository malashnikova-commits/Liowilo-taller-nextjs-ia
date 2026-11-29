"use client";

import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
import { ASSETS_GAMIFICATION } from "@/lib/assetsManifest";
import type { DescriptorNodo } from "@/lib/curriculum/generadorNodos";
import { calcularOffsetZigZag } from "@/lib/progreso/dinamicas";
import {
  nodoTieneModoDificilDisponible,
  type MapaProgresoNodos,
} from "@/lib/progreso/reglasMedallas";
import { SoundManager } from "@/lib/SoundManager";

interface NodeMapCanvasProps {
  nodos: DescriptorNodo[];
  mapaNodos: MapaProgresoNodos;
  bloqueDificilDesbloqueado: boolean;
  primerDisponibleId?: string;
  onAbrirNodo: (nodo: DescriptorNodo) => void;
}

export function NodeMapCanvas({
  nodos,
  mapaNodos,
  bloqueDificilDesbloqueado,
  primerDisponibleId,
  onAbrirNodo,
}: NodeMapCanvasProps) {
  return (
    <div className="relative flex flex-col items-center gap-2 py-3">
      {/* Decoraciones 2.5D laterales del campus en escritorio */}
      <img
        src={ASSETS_GAMIFICATION.nodos.campusDecor}
        alt=""
        aria-hidden="true"
        className="doodle-flotar pointer-events-none absolute left-2 top-8 hidden h-28 w-28 opacity-90 lg:block"
      />
      <img
        src={ASSETS_GAMIFICATION.nodos.campusDecor}
        alt=""
        aria-hidden="true"
        className="doodle-flotar pointer-events-none absolute bottom-10 right-2 hidden h-28 w-28 opacity-90 lg:block"
      />

      {nodos.map((nodo, idx) => {
        const reg = mapaNodos[nodo.id];
        const medallas = reg?.medallas ?? 0;
        const completado = medallas > 0;
        const dificilListo = nodoTieneModoDificilDisponible(reg, bloqueDificilDesbloqueado);
        const previo = idx > 0 ? nodos[idx - 1] : null;
        const previoHecho = previo ? (mapaNodos[previo.id]?.medallas ?? 0) > 0 : true;
        const disponible =
          completado || previoHecho || (primerDisponibleId ? nodo.id === primerDisponibleId : false);
        const esSiguienteActivo = disponible && !completado;
        const offsetX = calcularOffsetZigZag(idx);
        const sigOffsetX = idx + 1 < nodos.length ? calcularOffsetZigZag(idx + 1) : offsetX;

        const spriteSrc = !disponible
          ? ASSETS_GAMIFICATION.nodos.locked
          : nodo.esCofreCierreTema
            ? ASSETS_GAMIFICATION.nodos.chest
            : nodo.arco === "boss"
              ? ASSETS_GAMIFICATION.nodos.boss
              : completado
                ? ASSETS_GAMIFICATION.nodos.completed
                : ASSETS_GAMIFICATION.nodos.active;

        return (
          <div key={nodo.id} className="relative flex w-full max-w-md flex-col items-center">
            <div
              className="relative z-10 flex flex-col items-center"
              style={{ transform: `translateX(${offsetX}px)` }}
            >
              <button
                type="button"
                disabled={!disponible}
                onClick={() => {
                  SoundManager.playPopClick();
                  onAbrirNodo(nodo);
                }}
                aria-label={`${nodo.etiquetaCompleta} (${medallas}/3 medallas)`}
                className={`group relative flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-full border-[3px] border-[#123850] bg-[#FEFEFA] p-1 transition-transform duration-150 hover:-translate-y-1 active:translate-y-[2px] disabled:cursor-not-allowed disabled:opacity-55 ${
                  esSiguienteActivo
                    ? "nodo-activo-latido"
                    : "shadow-[0_4px_0_#123850]"
                }`}
              >
                <img
                  src={spriteSrc}
                  alt=""
                  className="h-14 w-14 object-contain"
                />
                <span className=" -mt-2 rounded-md border border-[#123850] bg-[#FEFEFA] px-1.5 py-0.2 font-mono text-[10px] font-black leading-none text-[#123850]">
                  #{nodo.indiceGlobalBloque}
                </span>

                {dificilListo && (
                  <span
                    title="Modo Difícil habilitado"
                    className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#123850] bg-[#D69A3F]"
                  >
                    <IconoDoodle nombre={reg?.medallaDificil ? "rayo" : "estrella"} size={11} />
                  </span>
                )}
              </button>

              {/* Estrellas doradas de impacto */}
              <div className="mt-1 flex items-center gap-0.5" aria-hidden="true">
                {[1, 2, 3].map((star) => (
                  <span
                    key={star}
                    className={star <= medallas ? "estrella-impacto" : "opacity-25"}
                    style={
                      star <= medallas
                        ? { animationDelay: `${(star - 1) * 90}ms` }
                        : undefined
                    }
                  >
                    <IconoDoodle nombre="estrella" size={13} />
                  </span>
                ))}
              </div>

              <span className="mt-0.5 max-w-[190px] truncate text-center font-mono text-[11px] font-bold text-[#123850]">
                {nodo.tituloDinamico}
              </span>
            </div>

            {/* Conector SVG curvo entre nodos */}
            {idx < nodos.length - 1 && (
              <svg
                aria-hidden="true"
                viewBox="-120 0 240 28"
                className="h-6 w-48 overflow-visible"
                fill="none"
              >
                <path
                  d={`M ${offsetX} 2 Q ${(offsetX + sigOffsetX) / 2} 14, ${sigOffsetX} 26`}
                  stroke="#123850"
                  strokeOpacity="0.35"
                  strokeWidth="3.2"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  );
}
