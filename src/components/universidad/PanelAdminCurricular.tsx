"use client";

import { useState } from "react";
import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import {
  acotarNodosTema,
  claveBloque,
  claveTema,
  contarNodosBloque,
  FACTOR_ESCALA_METODOS,
  MAX_NODOS_TEMA,
  MIN_NODOS_TEMA,
} from "@/lib/curriculum/catalogo12Materias";
import { construirIdNodo, resolverTemasEfectivosBloqueHelper } from "@/lib/curriculum/helpersAdmin";
import type {
  BloqueCurricular,
  ConfigCurricularTutor,
  MateriaId,
} from "@/lib/curriculum/types";
import type { TareaSecundariaPersonalizada } from "@/lib/progreso/dinamicas";
import { playChime, playPop } from "@/lib/sonidosGlobal";

interface PanelAdminCurricularProps {
  materiaId: MateriaId;
  bloque: BloqueCurricular;
  configTutor: ConfigCurricularTutor;
  onActualizarConfig: (nueva: ConfigCurricularTutor) => void;
  onAgregarTarea: (tarea: TareaSecundariaPersonalizada) => void;
}

export function PanelAdminCurricular({
  materiaId,
  bloque,
  configTutor,
  onActualizarConfig,
  onAgregarTarea,
}: PanelAdminCurricularProps) {
  const totalActual = contarNodosBloque(materiaId, bloque, configTutor);
  const umbralDificil = 2 * totalActual;
  const temasEfectivos = resolverTemasEfectivosBloqueHelper(materiaId, bloque, configTutor);

  const [temaOverrideIdx, setTemaOverrideIdx] = useState(0);
  const [nodoLocalNum, setNodoLocalNum] = useState(1);
  const [tituloOverride, setTituloOverride] = useState("");
  const [lemaOverride, setLemaOverride] = useState("");
  const [enunciadoOverride, setEnunciadoOverride] = useState("");
  const [respuestaOverride, setRespuestaOverride] = useState("");

  const [tituloTarea, setTituloTarea] = useState("");
  const [metaTarea, setMetaTarea] = useState(30);
  const [xpTarea, setXpTarea] = useState(50);

  const fijarObjetivoBloque = (objetivo: number | null) => {
    playPop();
    const copiaObjetivo = { ...configTutor.objetivoBloque };
    const k = claveBloque(materiaId, bloque.id);
    if (objetivo === null) delete copiaObjetivo[k];
    else copiaObjetivo[k] = objetivo;

    onActualizarConfig({
      ...configTutor,
      objetivoBloque: copiaObjetivo,
    });
  };

  const cambiarNodosTema = (temaId: string, valor: number) => {
    const k = claveTema(materiaId, bloque.id, temaId);
    onActualizarConfig({
      ...configTutor,
      nodosPorTema: {
        ...configTutor.nodosPorTema,
        [k]: acotarNodosTema(valor),
      },
    });
  };

  const guardarOverride = (e: React.FormEvent) => {
    e.preventDefault();
    const tema = temasEfectivos[Math.max(0, Math.min(temasEfectivos.length - 1, temaOverrideIdx))];
    if (!tema) return;
    const idxZero = Math.max(0, Math.min(tema.nodosPorTema - 1, nodoLocalNum - 1));
    const nodoId = construirIdNodo(materiaId, bloque.id, tema.id, idxZero);
    const numVal = respuestaOverride.trim() ? Number(respuestaOverride.trim()) : undefined;

    onActualizarConfig({
      ...configTutor,
      overridesNodo: {
        ...configTutor.overridesNodo,
        [nodoId]: {
          titulo: tituloOverride.trim() || undefined,
          lema: lemaOverride.trim() || undefined,
          enunciado: enunciadoOverride.trim() || undefined,
          respuestaNumerica:
            typeof numVal === "number" && Number.isFinite(numVal) ? numVal : undefined,
        },
      },
    });
    setTituloOverride("");
    setLemaOverride("");
    setEnunciadoOverride("");
    setRespuestaOverride("");
    playChime();
  };

  const crearTarea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tituloTarea.trim()) return;
    onAgregarTarea({
      id: `tarea-${Date.now()}`,
      materiaId,
      bloqueId: bloque.id,
      titulo: tituloTarea.trim(),
      meta: Math.max(1, metaTarea),
      xpRecompensa: Math.max(10, xpTarea),
      tipoMetrica: "medallas_bloque",
    });
    setTituloTarea("");
    playChime();
  };

  return (
    <SketchCard
      collapsible
      title="Panel Tutor · Escala por Métodos y Overrides"
      summaryRight={
        <span className="inline-flex items-center gap-1.5">
          <IconoDoodle nombre="herramienta" size={14} />
          <span>
            {totalActual} nodos · 2N={umbralDificil}
          </span>
        </span>
      }
    >
      <div className="space-y-5">
        {/* Escala rápida del bloque 700–8,000 */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-black text-[#123850]">
              Escala del bloque (700–8,000 nodos): {totalActual}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "Base", val: null },
                { label: "700", val: 700 },
                { label: "1,500", val: 1500 },
                { label: "4,000", val: 4000 },
                { label: "8,000", val: 8000 },
              ].map((b) => (
                <button
                  key={b.label}
                  type="button"
                  onClick={() => fijarObjetivoBloque(b.val)}
                  className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 font-mono text-[11px] font-black text-[#123850] hover:bg-[#D69A3F]/20"
                >
                  {b.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            {bloque.temas.map((tema) => {
              const k = claveTema(materiaId, bloque.id, tema.id);
              const val =
                configTutor.nodosPorTema[k] ??
                Math.min(MAX_NODOS_TEMA, tema.nodosPorTema * FACTOR_ESCALA_METODOS);
              return (
                <div
                  key={tema.id}
                  className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5"
                >
                  <span className="truncate text-xs font-bold text-[#123850]">{tema.titulo}</span>
                  <input
                    type="number"
                    min={MIN_NODOS_TEMA}
                    max={MAX_NODOS_TEMA}
                    value={val}
                    aria-label={`Nodos en ${tema.titulo}`}
                    onChange={(e) => cambiarNodosTema(tema.id, Number(e.target.value))}
                    className="w-16 rounded-lg border-2 border-[#123850] bg-[#FEFEFA] px-2 py-0.5 font-mono text-xs font-black text-[#123850]"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Sobrescribir nodo específico */}
        <form
          onSubmit={guardarOverride}
          className="space-y-2.5 rounded-2xl border-2 border-dashed border-[#123850]/30 p-3.5"
        >
          <p className="font-mono text-xs font-black text-[#123850]">
            Sobrescribir contenido de nodo
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            <select
              value={temaOverrideIdx}
              onChange={(e) => setTemaOverrideIdx(Number(e.target.value))}
              className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1.5 font-mono text-xs font-bold sm:col-span-2"
            >
              {temasEfectivos.map((t, idx) => (
                <option key={t.id} value={idx}>
                  {t.titulo} ({t.nodosPorTema} nodos)
                </option>
              ))}
            </select>
            <input
              type="number"
              min={1}
              max={MAX_NODOS_TEMA}
              value={nodoLocalNum}
              onChange={(e) => setNodoLocalNum(Number(e.target.value) || 1)}
              placeholder="# en tema"
              className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1.5 font-mono text-xs font-bold"
            />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              type="text"
              value={tituloOverride}
              onChange={(e) => setTituloOverride(e.target.value)}
              placeholder="Nuevo título dinámico (opcional)…"
              className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 text-xs font-bold"
            />
            <input
              type="text"
              value={lemaOverride}
              onChange={(e) => setLemaOverride(e.target.value)}
              placeholder="Nuevo lema (opcional)…"
              className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 text-xs font-bold"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={enunciadoOverride}
              onChange={(e) => setEnunciadoOverride(e.target.value)}
              placeholder="Enunciado numérico personalizado…"
              className="min-w-0 flex-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 text-xs font-bold"
            />
            <input
              type="text"
              value={respuestaOverride}
              onChange={(e) => setRespuestaOverride(e.target.value)}
              placeholder="Resp. numérica"
              className="w-28 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 font-mono text-xs font-bold"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-4 py-1.5 font-mono text-xs font-black text-[#123850]"
            >
              Guardar nodo
            </button>
          </div>
        </form>

        {/* Agregar tarea secundaria */}
        <form
          onSubmit={crearTarea}
          className="flex flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-[#123850]/30 p-3.5"
        >
          <input
            type="text"
            required
            value={tituloTarea}
            onChange={(e) => setTituloTarea(e.target.value)}
            placeholder="Nueva tarea secundaria (ej. Junta 60 medallas)…"
            className="min-w-0 flex-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 text-xs font-bold"
          />
          <input
            type="number"
            min={1}
            value={metaTarea}
            onChange={(e) => setMetaTarea(Number(e.target.value) || 10)}
            className="w-20 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1.5 font-mono text-xs font-bold"
            title="Meta en medallas"
          />
          <input
            type="number"
            min={10}
            value={xpTarea}
            onChange={(e) => setXpTarea(Number(e.target.value) || 50)}
            className="w-20 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1.5 font-mono text-xs font-bold"
            title="XP de recompensa"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#123850] px-4 py-1.5 font-mono text-xs font-black text-[#FEFEFA]"
          >
            + Misión
          </button>
        </form>
      </div>
    </SketchCard>
  );
}
