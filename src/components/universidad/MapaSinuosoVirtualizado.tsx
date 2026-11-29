"use client";

import { NodeMapCanvas } from "@/components/gamification/NodeMapCanvas";
import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import { UnitCircleBadge } from "@/components/sketch/UnitCircleBadge";
import {
  generarSectorNodos,
  type DescriptorNodo,
} from "@/lib/curriculum/generadorNodos";
import type { BloqueCurricular, ConfigCurricularTutor, MateriaId } from "@/lib/curriculum/types";
import {
  resumirMedallasTema,
  type MapaProgresoNodos,
} from "@/lib/progreso/reglasMedallas";
import { playPop } from "@/lib/sonidosGlobal";

interface MapaSinuosoVirtualizadoProps {
  materiaId: MateriaId;
  bloque: BloqueCurricular;
  indiceTemaActivo: number;
  offsetVentana: number;
  mapaNodos: MapaProgresoNodos;
  configTutor: ConfigCurricularTutor;
  bloqueDificilDesbloqueado: boolean;
  cofresReclamados: Record<string, boolean>;
  onCambiarTema: (nuevoIndice: number) => void;
  onCambiarVentana: (nuevoOffset: number) => void;
  onIrNodoActual: () => void;
  onAbrirNodo: (nodo: DescriptorNodo) => void;
  onReclamarCofre: (claveTema: string) => void;
}

const TAMANO_VENTANA = 24;

export function MapaSinuosoVirtualizado({
  materiaId,
  bloque,
  indiceTemaActivo,
  offsetVentana,
  mapaNodos,
  configTutor,
  bloqueDificilDesbloqueado,
  cofresReclamados,
  onCambiarTema,
  onCambiarVentana,
  onIrNodoActual,
  onAbrirNodo,
  onReclamarCofre,
}: MapaSinuosoVirtualizadoProps) {
  const sector = generarSectorNodos({
    materiaId,
    bloque,
    indiceTemaActivo,
    offsetVentana,
    limiteVentana: TAMANO_VENTANA,
    configTutor,
  });

  const resumenTema = resumirMedallasTema(materiaId, bloque.id, sector.temaActivo, mapaNodos);
  const claveCofre = `${materiaId}::${bloque.id}::${sector.temaActivo.id}`;
  const temaCompleto = resumenTema.nodosCompletados >= sector.temaActivo.nodosPorTema;
  const cofreYaReclamado = Boolean(cofresReclamados[claveCofre]);

  const totalVentanas = Math.max(1, Math.ceil(sector.totalNodosTema / TAMANO_VENTANA));
  const ventanaActual = Math.floor(sector.offsetVentana / TAMANO_VENTANA);

  return (
    <SketchCard variant="principal" className="p-5 sm:p-6">
      {/* Barra de salto rápido virtualizado (Tema + Ventana) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
          <select
            aria-label="Seleccionar tema del bloque"
            value={sector.indiceTemaActivo}
            onChange={(e) => {
              playPop();
              onCambiarTema(Number(e.target.value));
            }}
            className="min-w-0 max-w-full flex-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 font-mono text-xs font-black text-[#123850]"
          >
            {sector.temasEfectivos.map((tema, idx) => {
              const r = resumirMedallasTema(materiaId, bloque.id, tema, mapaNodos);
              return (
                <option key={tema.id} value={idx}>
                  {idx + 1}/{sector.temasEfectivos.length} · {tema.titulo} ({r.nodosCompletados}/
                  {tema.nodosPorTema})
                </option>
              );
            })}
          </select>

          {totalVentanas > 1 && (
            <div className="flex flex-wrap items-center gap-1">
              {Array.from({ length: totalVentanas }, (_, vIdx) => {
                const inicio = vIdx * TAMANO_VENTANA + 1;
                const fin = Math.min(sector.totalNodosTema, (vIdx + 1) * TAMANO_VENTANA);
                const activa = vIdx === ventanaActual;
                return (
                  <button
                    key={vIdx}
                    type="button"
                    onClick={() => {
                      playPop();
                      onCambiarVentana(vIdx * TAMANO_VENTANA);
                    }}
                    className={`cursor-pointer rounded-xl border-2 border-[#123850] px-2 py-1 font-mono text-[11px] font-black ${
                      activa ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
                    }`}
                  >
                    {inicio}–{fin}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            playPop();
            onIrNodoActual();
          }}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          <IconoDoodle nombre="pin" size={14} />
          <span>Ir a mi nodo actual</span>
        </button>
      </div>

      {/* Selector directo de Métodos de Resolución (M1..M7/M8) en 1 clic */}
      <div className="mb-5 flex flex-wrap gap-1.5 border-b-2 border-dashed border-[#123850]/30 pb-4">
        {sector.rangosMetodos.map((r) => {
          const finRango = r.inicioIndiceLocal + r.cantidadNodos;
          const activo =
            sector.offsetVentana >= r.inicioIndiceLocal && sector.offsetVentana < finRango;
          return (
            <button
              key={r.metodo.id}
              type="button"
              onClick={() => {
                playPop();
                onCambiarVentana(r.inicioIndiceLocal);
              }}
              title={r.metodo.tituloMetodo}
              className={`cursor-pointer rounded-xl border-2 border-[#123850] px-2.5 py-1 font-mono text-[11px] font-black transition-transform hover:-translate-y-0.5 ${
                activo ? "bg-[#123850] text-[#FEFEFA]" : "bg-[#FEFEFA] text-[#123850]"
              }`}
            >
              {r.metodo.tituloCorto} ({r.cantidadNodos})
            </button>
          );
        })}
      </div>

      {/* Cabecera del Tema activo */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#123850] bg-[#D69A3F]/20 p-4">
        <div>
          <h3 className="text-base font-black text-[#123850] sm:text-lg">
            {sector.temaActivo.titulo}
          </h3>
          <p className="text-xs font-medium text-[#123850]/70">“{sector.temaActivo.lema}”</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-mono text-xs font-black text-[#123850]">
            <span>
              {resumenTema.medallasObtenidas}/{resumenTema.maxMedallas}
            </span>
            <IconoDoodle nombre="estrella" size={14} />
          </span>
          <UnitCircleBadge
            grados={resumenTema.evaluacionCirculo.grados}
            size={40}
            label={`${resumenTema.evaluacionCirculo.fraccionPi}`}
          />
        </div>
      </div>

      {/* Camino sinuoso zig-zag 2.5D */}
      <div className="flex flex-col items-center gap-1 py-2">
        <NodeMapCanvas
          nodos={sector.nodosVentana}
          mapaNodos={mapaNodos}
          bloqueDificilDesbloqueado={bloqueDificilDesbloqueado}
          onAbrirNodo={onAbrirNodo}
        />

        {/* Cofre de hito al cerrar el tema */}
        {sector.offsetVentana + sector.nodosVentana.length >= sector.totalNodosTema && (
          <div className="mt-4 flex flex-col items-center">
            <button
              type="button"
              disabled={!temaCompleto || cofreYaReclamado}
              onClick={() => onReclamarCofre(claveCofre)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#123850] px-4 py-2 font-mono text-xs font-black shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 ${
                cofreYaReclamado
                  ? "bg-[#FEFEFA] text-[#123850]/70"
                  : temaCompleto
                    ? "bg-[#D69A3F] text-[#123850]"
                    : "bg-[#FEFEFA] text-[#123850]"
              }`}
            >
              <IconoDoodle nombre="cofre" size={15} />
              <span>
                {cofreYaReclamado
                  ? "Cofre del tema reclamado (+50 XP)"
                  : temaCompleto
                    ? "Reclamar cofre del tema (+50 XP)"
                    : `Cofre de cierre (${resumenTema.nodosCompletados}/${sector.totalNodosTema})`}
              </span>
            </button>
          </div>
        )}
      </div>
    </SketchCard>
  );
}
