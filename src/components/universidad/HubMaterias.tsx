"use client";

import { SketchCard } from "@/components/sketch/SketchCard";
import { UnitCircleBadge } from "@/components/sketch/UnitCircleBadge";
import { CATALOGO_12_MATERIAS } from "@/lib/curriculum/catalogo12Materias";
import {
  META_NIVELES_BLOQUE,
  type ConfigCurricularTutor,
  type MateriaId,
  type NivelBloque,
} from "@/lib/curriculum/types";
import {
  resumirMedallasBloque,
  resumirMedallasMateria,
  type MapaProgresoNodos,
} from "@/lib/progreso/reglasMedallas";
import { playPop } from "@/lib/sonidosGlobal";

interface HubMateriasProps {
  mapaNodos: MapaProgresoNodos;
  configTutor: ConfigCurricularTutor;
  ultimaMateriaId: MateriaId;
  ultimoBloquePorMateria: Partial<Record<MateriaId, NivelBloque>>;
  onSeleccionarMateria: (materiaId: MateriaId, nivelBloque: NivelBloque) => void;
}

export function HubMaterias({
  mapaNodos,
  configTutor,
  ultimaMateriaId,
  ultimoBloquePorMateria,
  onSeleccionarMateria,
}: HubMateriasProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {CATALOGO_12_MATERIAS.map((materia) => {
        const nivelActivo = ultimoBloquePorMateria[materia.id] ?? 1;
        const bloqueActivo =
          materia.bloques.find((b) => b.nivel === nivelActivo) ?? materia.bloques[0];
        const metaBloque = META_NIVELES_BLOQUE[bloqueActivo.nivel];
        const resumenMateria = resumirMedallasMateria(materia, mapaNodos, configTutor);
        const resumenBloque = resumirMedallasBloque(
          materia.id,
          bloqueActivo,
          mapaNodos,
          configTutor
        );
        const pctUmbral = Math.min(
          100,
          Math.round((resumenBloque.medallasObtenidas / Math.max(1, resumenBloque.umbralDificil)) * 100)
        );
        const esReciente = ultimaMateriaId === materia.id;

        return (
          <SketchCard
            key={materia.id}
            variant={esReciente ? "principal" : "subtarjeta"}
            className="flex flex-col justify-between gap-4 p-5"
          >
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-[#123850] bg-[#D69A3F]/20 text-xl">
                    {materia.icono}
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate text-base font-black leading-tight text-[#123850]">
                      {materia.orden}. {materia.nombre}
                    </h2>
                    <p className="font-mono text-[11px] font-bold text-[#123850]/70">
                      {metaBloque.emoji} B{bloqueActivo.nivel} · {metaBloque.nombreCorto}
                    </p>
                  </div>
                </div>

                <UnitCircleBadge
                  grados={resumenMateria.evaluacionCirculo.grados}
                  size={42}
                  label={`${resumenMateria.evaluacionCirculo.fraccionPi}`}
                />
              </div>

              <p className="text-xs font-medium leading-relaxed text-[#123850]/70">
                “{materia.lema}”
              </p>

              <div className="space-y-1">
                <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#123850]/70">
                  <span>
                    Umbral 2/3: {resumenBloque.medallasObtenidas}/{resumenBloque.umbralDificil} ★
                  </span>
                  <span>{resumenBloque.totalNodos} nodos</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full border-2 border-[#123850] bg-[#123850]/10 p-0.5">
                  <div
                    className="h-full rounded-full bg-[#D69A3F] transition-all duration-300"
                    style={{ width: `${pctUmbral}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                playPop();
                onSeleccionarMateria(materia.id, bloqueActivo.nivel);
              }}
              className="w-full cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              {esReciente ? "Continuar →" : "Explorar →"}
            </button>
          </SketchCard>
        );
      })}
    </div>
  );
}
