"use client";

import {
  AvatarIlustrado,
  EmblemaMateria,
  EscenaApartado,
  IconoDoodle,
  InsigniaBloque,
} from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import { UnitCircleBadge } from "@/components/sketch/UnitCircleBadge";
import { CATALOGO_15_MATERIAS, obtenerMateria } from "@/lib/curriculum/catalogo12Materias";
import { obtenerSiguienteNodoPendiente } from "@/lib/curriculum/generadorNodos";
import {
  META_NIVELES_BLOQUE,
  type ConfigCurricularTutor,
  type MateriaId,
  type NivelBloque,
} from "@/lib/curriculum/types";
import { obtenerCompaneroFundamentalMateria } from "@/lib/economia/mentores";
import type { SubjectProgressResumen } from "@/lib/economia/motorEconomia";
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
  subjectsProgress?: Partial<Record<MateriaId, SubjectProgressResumen>>;
  onAbrirMapa: (materiaId: MateriaId, nivelBloque: NivelBloque) => void;
  onPracticarDirecto: (materiaId: MateriaId, nivelBloque: NivelBloque) => void;
}

export function HubMaterias({
  mapaNodos,
  configTutor,
  ultimaMateriaId,
  ultimoBloquePorMateria,
  subjectsProgress = {},
  onAbrirMapa,
  onPracticarDirecto,
}: HubMateriasProps) {
  const materiaReciente = obtenerMateria(ultimaMateriaId);
  const nivelReciente = ultimoBloquePorMateria[materiaReciente.id] ?? 1;
  const bloqueReciente =
    materiaReciente.bloques.find((b) => b.nivel === nivelReciente) ?? materiaReciente.bloques[0];
  const siguiente = obtenerSiguienteNodoPendiente({
    materiaId: materiaReciente.id,
    bloque: bloqueReciente,
    completadosIds: mapaNodos,
    configTutor,
  });

  return (
    <div className="space-y-6">
      {/* Banner sintetizado de 1 clic hacia el siguiente reto */}
      <SketchCard variant="principal" className="nota-cinta p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <EscenaApartado tipo="campus" />
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-black uppercase text-[#123850]/70">
                Continuar en 1 clic · {materiaReciente.nombre}
              </p>
              <h2 className="text-base font-black text-[#123850] sm:text-lg">
                {siguiente.nodo.etiquetaCompleta}
              </h2>
              <p className="font-mono text-xs font-bold text-[#123850]/70">
                {siguiente.nodo.metodo.tituloMetodo}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                playPop();
                onPracticarDirecto(materiaReciente.id, bloqueReciente.nivel);
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-4 py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              <IconoDoodle nombre="play" size={13} />
              <span>Practicar ahora</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playPop();
                onAbrirMapa(materiaReciente.id, bloqueReciente.nivel);
              }}
              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3.5 py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850]"
            >
              Ver mapa
            </button>
          </div>
        </div>
      </SketchCard>

      {/* Cuadrícula de las 15 Materias ordenadas por dificultad */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CATALOGO_15_MATERIAS.map((materia) => {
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
          const subProg = subjectsProgress[materia.id];
          const pctMateria =
            subProg?.progressPercent ??
            (resumenMateria.totalNodos > 0
              ? Math.min(100, Math.round((resumenMateria.nodosCompletados / resumenMateria.totalNodos) * 100))
              : 0);
          const estadoMateria =
            subProg?.status ??
            (resumenMateria.totalNodos > 0 && resumenMateria.nodosCompletados >= resumenMateria.totalNodos
              ? "Completado"
              : resumenMateria.nodosCompletados > 0
                ? "En curso"
                : "Desbloqueado");
          const esReciente = ultimaMateriaId === materia.id;

          return (
            <SketchCard
              key={materia.id}
              variant={esReciente ? "principal" : "subtarjeta"}
              className="flex flex-col justify-between gap-3.5 p-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg border border-[#123850] bg-[#FEFEFA] px-2 py-0.5 font-mono text-[10px] font-black text-[#123850]">
                    Dificultad {materia.orden}/15
                  </span>
                  <span
                    className={`rounded-lg border border-[#123850] px-2 py-0.5 font-mono text-[10px] font-black text-[#123850] ${
                      estadoMateria === "Completado"
                        ? "bg-[#D69A3F]"
                        : estadoMateria === "En curso"
                          ? "bg-[#D69A3F]/30"
                          : "bg-[#FEFEFA]"
                    }`}
                  >
                    {estadoMateria}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <EmblemaMateria materiaId={materia.id} size={42} />
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-black leading-tight text-[#123850]">
                        {materia.orden}. {materia.nombre}
                      </h3>
                      <p className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#123850]/70">
                        <InsigniaBloque nivel={bloqueActivo.nivel} size={13} />
                        <span>
                          B{bloqueActivo.nivel} · {metaBloque.nombreCorto}
                        </span>
                      </p>
                    </div>
                  </div>

                  <UnitCircleBadge
                    grados={resumenMateria.evaluacionCirculo.grados}
                    size={40}
                    label={`${resumenMateria.evaluacionCirculo.fraccionPi}`}
                  />
                </div>

                <p className="text-xs font-medium leading-relaxed text-[#123850]/70">
                  “{materia.lema}”
                </p>

                {(() => {
                  const companero = obtenerCompaneroFundamentalMateria(materia.id);
                  return (
                    <div className="flex items-center gap-2 rounded-xl border border-[#123850]/30 bg-[#D69A3F]/10 px-2.5 py-1.5">
                      <AvatarIlustrado avatar={companero.id} size={24} alt={companero.nombre} />
                      <span className="truncate font-mono text-[11px] font-black text-[#123850]">
                        Guía: {companero.nombre}
                      </span>
                    </div>
                  );
                })()}

                {/* Salto directo a cualquiera de los 6 bloques en 1 clic */}
                <div className="flex flex-wrap gap-1">
                  {materia.bloques.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        playPop();
                        onAbrirMapa(materia.id, b.nivel);
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#123850] px-1.5 py-0.5 font-mono text-[10px] font-black ${
                        b.nivel === bloqueActivo.nivel
                          ? "bg-[#D69A3F] text-[#123850]"
                          : "bg-[#FEFEFA] text-[#123850]/70 hover:bg-[#D69A3F]/20"
                      }`}
                    >
                      <InsigniaBloque nivel={b.nivel} size={10} />
                      <span>B{b.nivel}</span>
                    </button>
                  ))}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#123850]/75">
                    <span className="inline-flex items-center gap-1">
                      <IconoDoodle nombre="estrella" size={12} />
                      <span>
                        {resumenMateria.medallasObtenidas}/{resumenMateria.maxMedallas}
                      </span>
                    </span>
                    <span>
                      {pctMateria}% · {resumenBloque.totalNodos} nodos/bloque
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full border-2 border-[#123850] bg-[#123850]/10 p-0.5">
                    <div
                      className="barra-rayada-oro h-full rounded-full transition-all duration-300"
                      style={{ width: `${pctMateria}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    onPracticarDirecto(materia.id, bloqueActivo.nivel);
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#D69A3F] py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                  <IconoDoodle nombre="play" size={12} />
                  <span>Practicar</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    onAbrirMapa(materia.id, bloqueActivo.nivel);
                  }}
                  className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                  Mapa
                </button>
              </div>
            </SketchCard>
          );
        })}
      </div>
    </div>
  );
}
