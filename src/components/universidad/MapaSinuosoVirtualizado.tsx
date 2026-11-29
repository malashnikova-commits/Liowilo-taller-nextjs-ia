"use client";

import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import { UnitCircleBadge } from "@/components/sketch/UnitCircleBadge";
import {
  construirIdNodo,
  generarSectorNodos,
  type DescriptorNodo,
} from "@/lib/curriculum/generadorNodos";
import type { BloqueCurricular, ConfigCurricularTutor, MateriaId } from "@/lib/curriculum/types";
import { calcularOffsetZigZag } from "@/lib/progreso/dinamicas";
import {
  nodoTieneModoDificilDisponible,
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

      {/* Camino sinuoso zig-zag */}
      <div className="flex flex-col items-center gap-1 py-2">
        {sector.nodosVentana.map((nodo, idx) => {
          const reg = mapaNodos[nodo.id];
          const medallas = reg?.medallas ?? 0;
          const completado = medallas > 0;
          const dificilListo = nodoTieneModoDificilDisponible(reg, bloqueDificilDesbloqueado);

          const previoId =
            nodo.indiceLocalTema > 1
              ? construirIdNodo(
                  materiaId,
                  bloque.id,
                  sector.temaActivo.id,
                  nodo.indiceLocalTema - 2
                )
              : null;
          const previoHecho = previoId ? (mapaNodos[previoId]?.medallas ?? 0) > 0 : true;
          const disponible = completado || previoHecho;
          const offsetX = calcularOffsetZigZag(idx);

          const iconoArco =
            nodo.arco === "boss"
              ? "corona"
              : nodo.arco === "puente"
                ? "puente"
                : nodo.arco === "condicion"
                  ? "reloj"
                  : nodo.arco === "taller"
                    ? "herramienta"
                    : "semilla";

          return (
            <div key={nodo.id} className="flex w-full max-w-md flex-col items-center">
              <div
                className="flex flex-col items-center"
                style={{ transform: `translateX(${offsetX}px)` }}
              >
                <button
                  type="button"
                  disabled={!disponible}
                  onClick={() => {
                    playPop();
                    onAbrirNodo(nodo);
                  }}
                  aria-label={`${nodo.etiquetaCompleta} (${medallas}/3 medallas)`}
                  className={`relative flex h-16 w-16 cursor-pointer flex-col items-center justify-center rounded-full border-[3px] border-[#123850] font-mono text-sm font-black shadow-[0_4px_0_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 ${
                    completado
                      ? "bg-[#D69A3F] text-[#123850]"
                      : disponible
                        ? "bg-[#FEFEFA] text-[#123850] ring-4 ring-[#D69A3F]"
                        : "border-dashed bg-[#FEFEFA] text-[#123850]/70"
                  }`}
                >
                  <IconoDoodle nombre={disponible ? iconoArco : "candado"} size={18} />
                  <span className="mt-0.5 text-[10px] leading-none">#{nodo.indiceGlobalBloque}</span>

                  {dificilListo && (
                    <span
                      title="Modo Difícil habilitado"
                      className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#123850] bg-[#FEFEFA]"
                    >
                      <IconoDoodle nombre={reg?.medallaDificil ? "rayo" : "estrella"} size={11} />
                    </span>
                  )}
                </button>

                {/* Estrellas 0–3 vectoriales */}
                <div className="mt-1 flex items-center gap-0.5">
                  {[1, 2, 3].map((n) => (
                    <span key={n} className={medallas >= n ? "opacity-100" : "opacity-25"}>
                      <IconoDoodle nombre="estrella" size={12} />
                    </span>
                  ))}
                </div>

                {/* Nombre dinámico obligatorio */}
                <p className="mt-0.5 max-w-[240px] text-center text-xs font-black leading-tight text-[#123850]">
                  {nodo.etiquetaCompleta}
                </p>
              </div>

              {idx < sector.nodosVentana.length - 1 && (
                <svg className="my-0.5 h-6 w-8" viewBox="0 0 32 24" fill="none" aria-hidden="true">
                  <line
                    x1="16"
                    y1="0"
                    x2="16"
                    y2="24"
                    stroke={completado ? "#D69A3F" : "#123850"}
                    strokeWidth="2.5"
                    strokeDasharray="4 4"
                  />
                </svg>
              )}
            </div>
          );
        })}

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
