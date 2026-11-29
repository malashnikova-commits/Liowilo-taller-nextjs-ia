"use client";

import { useState } from "react";
import { SketchCard } from "@/components/sketch/SketchCard";
import { UnitCircleBadge } from "@/components/sketch/UnitCircleBadge";
import { obtenerBloque, obtenerMateria, resolverTemasEfectivosBloque } from "@/lib/curriculum/catalogo12Materias";
import { construirIdNodo, type DescriptorNodo } from "@/lib/curriculum/generadorNodos";
import {
  META_NIVELES_BLOQUE,
  type ConfigCurricularTutor,
  type MateriaId,
  type NivelBloque,
} from "@/lib/curriculum/types";
import {
  evaluarTareasSecundarias,
  MAX_VIDAS,
  type EstadoDinamicasUsuario,
  type TareaSecundariaPersonalizada,
} from "@/lib/progreso/dinamicas";
import {
  resumirMedallasBloque,
  type MapaProgresoNodos,
  type ResultadoIntentoNodo,
} from "@/lib/progreso/reglasMedallas";
import { playPop, playToggle } from "@/lib/sonidosGlobal";
import { MapaSinuosoVirtualizado } from "./MapaSinuosoVirtualizado";
import { PanelAdminCurricular } from "./PanelAdminCurricular";
import { ReproductorNodo } from "./ReproductorNodo";

interface VistaBloqueMateriaProps {
  materiaId: MateriaId;
  nivelBloque: NivelBloque;
  esTutor: boolean;
  mapaNodos: MapaProgresoNodos;
  dinamicas: EstadoDinamicasUsuario;
  configTutor: ConfigCurricularTutor;
  tareasPersonalizadas: TareaSecundariaPersonalizada[];
  onVolverHub: () => void;
  onCambiarBloque: (nivel: NivelBloque) => void;
  onCambiarMateria: (materiaId: MateriaId) => void;
  onCompletarIntento: (resultado: ResultadoIntentoNodo, nodo: DescriptorNodo) => void;
  onReclamarCofre: (claveTema: string) => void;
  onTogglePracticaInfinita: () => void;
  onActualizarConfigTutor: (nueva: ConfigCurricularTutor) => void;
  onAgregarTareaPersonalizada: (tarea: TareaSecundariaPersonalizada) => void;
}

export function VistaBloqueMateria({
  materiaId,
  nivelBloque,
  esTutor,
  mapaNodos,
  dinamicas,
  configTutor,
  tareasPersonalizadas,
  onVolverHub,
  onCambiarBloque,
  onCambiarMateria,
  onCompletarIntento,
  onReclamarCofre,
  onTogglePracticaInfinita,
  onActualizarConfigTutor,
  onAgregarTareaPersonalizada,
}: VistaBloqueMateriaProps) {
  const materia = obtenerMateria(materiaId);
  const bloque = obtenerBloque(materiaId, `b${nivelBloque}`);
  const resumenBloque = resumirMedallasBloque(materiaId, bloque, mapaNodos, configTutor);
  const temasEfectivos = resolverTemasEfectivosBloque(materiaId, bloque, configTutor);

  const [indiceTemaActivo, setIndiceTemaActivo] = useState(0);
  const [offsetVentana, setOffsetVentana] = useState(0);
  const [modoBloque, setModoBloque] = useState<"normal" | "dificil">("normal");
  const [nodoAbierto, setNodoAbierto] = useState<DescriptorNodo | null>(null);

  const tareas = evaluarTareasSecundarias({
    materiaId,
    materiaNombre: materia.nombre,
    resumenBloque,
    dinamicas,
    personalizadas: tareasPersonalizadas,
  });

  const irANodoActual = () => {
    for (let tIdx = 0; tIdx < temasEfectivos.length; tIdx++) {
      const tema = temasEfectivos[tIdx];
      for (let i = 0; i < tema.nodosPorTema; i++) {
        const reg = mapaNodos[construirIdNodo(materiaId, bloque.id, tema.id, i)];
        if (!reg || reg.medallas === 0) {
          setIndiceTemaActivo(tIdx);
          setOffsetVentana(Math.floor(i / 30) * 30);
          return;
        }
      }
    }
    setIndiceTemaActivo(0);
    setOffsetVentana(0);
  };

  const pctUmbral = Math.min(
    100,
    Math.round((resumenBloque.medallasObtenidas / Math.max(1, resumenBloque.umbralDificil)) * 100)
  );

  return (
    <div className="space-y-5">
      {/* Cabecera compacta de Materia + Selector 6 Bloques + Umbral 2N */}
      <SketchCard variant="principal" className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                playPop();
                onVolverHub();
              }}
              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850]"
            >
              ← 12 Materias
            </button>
            <div>
              <h2 className="text-lg font-black text-[#123850] sm:text-xl">
                {materia.icono} {materia.nombre}
              </h2>
              <p className="font-mono text-[11px] font-bold text-[#123850]/70">
                {META_NIVELES_BLOQUE[bloque.nivel].etiqueta} · {resumenBloque.totalNodos} nodos
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 font-mono text-xs font-black text-[#123850]">
              🔥 {dinamicas.rachaDias}d
            </span>
            <span className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 font-mono text-xs font-black text-[#123850]">
              ⚡ x{dinamicas.comboActual}
            </span>
            <button
              type="button"
              onClick={() => {
                playToggle(!dinamicas.modoPracticaInfinita);
                onTogglePracticaInfinita();
              }}
              aria-pressed={dinamicas.modoPracticaInfinita}
              className={`cursor-pointer rounded-xl border-2 border-[#123850] px-2.5 py-1 font-mono text-xs font-black ${
                dinamicas.modoPracticaInfinita ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
              }`}
            >
              {dinamicas.modoPracticaInfinita
                ? "∞ Práctica ON"
                : `♥ ${dinamicas.vidas}/${MAX_VIDAS}`}
            </button>
          </div>
        </div>

        {/* Selector de los 6 Bloques (🟢 a 🔴) */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {materia.bloques.map((b) => {
            const meta = META_NIVELES_BLOQUE[b.nivel];
            const activo = b.nivel === nivelBloque;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => {
                  playPop();
                  setNodoAbierto(null);
                  setIndiceTemaActivo(0);
                  setOffsetVentana(0);
                  onCambiarBloque(b.nivel);
                }}
                aria-pressed={activo}
                className={`cursor-pointer rounded-xl border-2 border-[#123850] px-3 py-1 font-mono text-xs font-black ${
                  activo ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
                }`}
              >
                {meta.emoji} B{b.nivel} · {meta.nombreCorto}
              </button>
            );
          })}
        </div>

        {/* Barra de umbral 2/3 (2N) + Círculo Unitario + Selector Normal/Difícil del bloque */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-[#123850]/30 pt-4">
          <div className="min-w-[220px] flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs font-black text-[#123850]">
              <span>
                Modo Difícil del Bloque (2/3): {resumenBloque.medallasObtenidas}/
                {resumenBloque.umbralDificil} ★
              </span>
              <span className="text-[#123850]/70">
                {resumenBloque.bloqueDificilDesbloqueado
                  ? "Desbloqueado ✓"
                  : `Faltan ${resumenBloque.faltanParaDificil} ★`}
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full border-2 border-[#123850] bg-[#123850]/10 p-0.5">
              <div
                className="h-full rounded-full bg-[#D69A3F] transition-all duration-300"
                style={{ width: `${pctUmbral}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <UnitCircleBadge
              grados={resumenBloque.evaluacionCirculo.grados}
              size={44}
              label={`${resumenBloque.evaluacionCirculo.grados}° (${resumenBloque.evaluacionCirculo.fraccionPi}) · ${resumenBloque.evaluacionCirculo.cuadrante}`}
            />

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  playToggle(false);
                  setModoBloque("normal");
                }}
                className={`cursor-pointer rounded-xl border-2 border-[#123850] px-2.5 py-1 font-mono text-xs font-black ${
                  modoBloque === "normal" ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
                }`}
              >
                Normal
              </button>
              <button
                type="button"
                disabled={!resumenBloque.bloqueDificilDesbloqueado}
                onClick={() => {
                  playToggle(true);
                  setModoBloque("dificil");
                }}
                className={`cursor-pointer rounded-xl border-2 border-[#123850] px-2.5 py-1 font-mono text-xs font-black disabled:cursor-not-allowed disabled:opacity-50 ${
                  modoBloque === "dificil" ? "bg-[#123850] text-[#FEFEFA]" : "bg-[#FEFEFA] text-[#123850]"
                }`}
              >
                {resumenBloque.bloqueDificilDesbloqueado ? "⚡ Difícil" : "🔒 Difícil"}
              </button>
            </div>
          </div>
        </div>
      </SketchCard>

      {/* Foco único: Reproductor de Nodo O Mapa Sinuoso Virtualizado */}
      {nodoAbierto ? (
        <ReproductorNodo
          nodo={nodoAbierto}
          progresoNodo={mapaNodos[nodoAbierto.id]}
          bloqueDificilDesbloqueado={resumenBloque.bloqueDificilDesbloqueado}
          modoInicial={modoBloque}
          configTutor={configTutor}
          vidasRestantes={dinamicas.vidas}
          modoPracticaInfinita={dinamicas.modoPracticaInfinita}
          onCerrar={() => setNodoAbierto(null)}
          onCompletarIntento={onCompletarIntento}
          onIrPuenteMateria={(dest) => {
            setNodoAbierto(null);
            onCambiarMateria(dest);
          }}
        />
      ) : (
        <MapaSinuosoVirtualizado
          materiaId={materiaId}
          bloque={bloque}
          indiceTemaActivo={indiceTemaActivo}
          offsetVentana={offsetVentana}
          mapaNodos={mapaNodos}
          configTutor={configTutor}
          bloqueDificilDesbloqueado={resumenBloque.bloqueDificilDesbloqueado}
          cofresReclamados={dinamicas.cofresReclamados}
          onCambiarTema={(idx) => {
            setIndiceTemaActivo(idx);
            setOffsetVentana(0);
          }}
          onCambiarVentana={setOffsetVentana}
          onIrNodoActual={irANodoActual}
          onAbrirNodo={setNodoAbierto}
          onReclamarCofre={onReclamarCofre}
        />
      )}

      {/* Paneles secundarios contraídos por defecto */}
      <SketchCard
        collapsible
        title="🎯 Tareas Secundarias"
        summaryRight={
          <span>
            {tareas.filter((t) => t.completada).length}/{tareas.length}
          </span>
        }
      >
        <div className="space-y-2.5">
          {tareas.map((t) => (
            <div
              key={t.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3.5 py-2"
            >
              <span className="text-xs font-bold text-[#123850]">{t.titulo}</span>
              <span
                className={`rounded-lg border border-[#123850] px-2 py-0.5 font-mono text-[11px] font-black ${
                  t.completada ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]/70"
                }`}
              >
                {t.completada ? `✓ +${t.xpRecompensa} XP` : `${t.actual}/${t.meta}`}
              </span>
            </div>
          ))}
        </div>
      </SketchCard>

      {dinamicas.puentesDesbloqueados.length > 0 && (
        <SketchCard
          collapsible
          title="🌉 Puentes Vivos Desbloqueados"
          summaryRight={<span>{dinamicas.puentesDesbloqueados.length}</span>}
        >
          <div className="flex flex-wrap gap-2">
            {dinamicas.puentesDesbloqueados.map((p) => {
              const dest = obtenerMateria(p.materiaDestinoId);
              return (
                <button
                  key={p.origenNodoId}
                  type="button"
                  onClick={() => {
                    playPop();
                    setNodoAbierto(null);
                    onCambiarMateria(p.materiaDestinoId);
                  }}
                  className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F]/20 px-3 py-1.5 font-mono text-xs font-black text-[#123850]"
                >
                  {dest.icono} {dest.nombre} · {p.titulo} →
                </button>
              );
            })}
          </div>
        </SketchCard>
      )}

      {esTutor && (
        <PanelAdminCurricular
          materiaId={materiaId}
          bloque={bloque}
          configTutor={configTutor}
          onActualizarConfig={onActualizarConfigTutor}
          onAgregarTarea={onAgregarTareaPersonalizada}
        />
      )}
    </div>
  );
}
