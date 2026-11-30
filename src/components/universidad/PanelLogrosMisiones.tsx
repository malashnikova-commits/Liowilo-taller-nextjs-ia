"use client";

import Link from "next/link";
import { useState } from "react";
import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import {
  CATALOGO_LOGROS_MISIONES,
  type AchievementProgressState,
  type CategoriaLogro,
} from "@/lib/economia/logrosMisiones";
import { obtenerCampoHomologadoPorMateria } from "@/lib/fields/homologacion";
import { playChime, playToggle } from "@/lib/sonidosGlobal";

interface PanelLogrosMisionesProps {
  achievements: AchievementProgressState[];
  onReclamarLogro: (achievementId: string) => { ok: boolean; mensaje: string };
}

const ETIQUETAS_CATEGORIA: Record<CategoriaLogro, string> = {
  prueba_nodo: "Logros por Campo y Retos APB",
  diaria_semanal: "Tareas Diarias y Semanales",
  progresion_global: "Logros de Progresión Global (Niveles)",
};

const CAMPO_SUGERIDO_POR_LOGRO: Record<string, string> = {
  "primera-sangre-exacta": "geometria",
  "perfeccionista-bloque": "algebra",
  "velocista-analitico": "derivadas-integrales",
  "conquistador-materia": "cinematica-dinamica",
  "diaria-3-nodos": "trigonometria",
  "diaria-150-xp": "probabilidad-estadistica",
  "semanal-practica-mentor": "electromagnetismo",
};

export function PanelLogrosMisiones({
  achievements,
  onReclamarLogro,
}: PanelLogrosMisionesProps) {
  const [mensaje, setMensaje] = useState<string | null>(null);
  const mapa = new Map(achievements.map((a) => [a.id, a]));
  const listos = achievements.filter((a) => a.completed && !a.claimed).length;

  const categorias: CategoriaLogro[] = [
    "diaria_semanal",
    "prueba_nodo",
    "progresion_global",
  ];

  return (
    <div className="space-y-6">
      <SketchCard variant="principal" className="nota-cinta flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h2 className="inline-flex items-center gap-2 text-lg font-black text-[#123850]">
            <IconoDoodle nombre="trofeo" size={18} />
            <span>Registro de Logros y Misiones</span>
          </h2>
          <p className="font-mono text-xs font-bold text-[#123850]/70">
            Completa metas diarias, semanales y de nivel para reclamar Puma Pesos y Garritas de Cristal.
          </p>
        </div>

        <span className="rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-1 font-mono text-xs font-black text-[#123850]">
          {listos} por reclamar
        </span>
      </SketchCard>

      {mensaje && (
        <div className="rounded-xl border-2 border-[#123850] bg-[#D69A3F]/25 px-4 py-2 font-mono text-xs font-black text-[#123850]">
          {mensaje}
        </div>
      )}

      {categorias.map((cat) => {
        const defs = CATALOGO_LOGROS_MISIONES.filter((d) => d.categoria === cat);
        return (
          <SketchCard key={cat} variant="principal" className="space-y-3 p-5">
            <h3 className="border-b-2 border-dashed border-[#123850]/25 pb-2 font-mono text-sm font-black uppercase text-[#123850]">
              {ETIQUETAS_CATEGORIA[cat]}
            </h3>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {defs.map((def) => {
                const st = mapa.get(def.id) ?? {
                  id: def.id,
                  progress: 0,
                  target: def.meta,
                  completed: false,
                  claimed: false,
                };
                const pct = Math.min(100, Math.round((st.progress / Math.max(1, st.target)) * 100));
                const materiaSug = CAMPO_SUGERIDO_POR_LOGRO[def.id];
                const campoSug = materiaSug
                  ? obtenerCampoHomologadoPorMateria(materiaSug)
                  : null;

                return (
                  <div
                    key={def.id}
                    className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-4 shadow-[3px_3px_0px_#123850]"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-sm font-black text-[#123850]">{def.titulo}</h4>
                        <div className="flex shrink-0 items-center gap-1">
                          {def.recompensaPumaPesos > 0 && (
                            <span className="inline-flex items-center gap-0.5 rounded border border-[#123850] bg-[#D69A3F]/25 px-1.5 py-0.5 font-mono text-[10px] font-black text-[#123850]">
                              <IconoDoodle nombre="puma-peso" size={11} />
                              <span>+{def.recompensaPumaPesos}</span>
                            </span>
                          )}
                          {def.recompensaGarritas > 0 && (
                            <span className="inline-flex items-center gap-0.5 rounded border border-[#123850] bg-[#FEFEFA] px-1.5 py-0.5 font-mono text-[10px] font-black text-[#123850]">
                              <IconoDoodle nombre="garrita-cristal" size={11} />
                              <span>+{def.recompensaGarritas}</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-xs font-medium text-[#123850]/75">{def.descripcion}</p>
                      {def.medallaInsignia && (
                        <p className="font-mono text-[10px] font-black text-[#123850]">
                          Incluye: {def.medallaInsignia}
                        </p>
                      )}
                      {campoSug && (
                        <div className="pt-1">
                          <Link
                            href={`/campo/${campoSug.slug}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#123850] bg-[#2DC5F4]/20 px-2 py-0.5 font-mono text-[10px] font-black text-[#123850] hover:bg-[#2DC5F4]/35"
                          >
                            <span>
                              Ir a {campoSug.fieldId} · {campoSug.etiqueta}
                            </span>
                            <span>→</span>
                          </Link>
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between font-mono text-[11px] font-bold text-[#123850]/75">
                        <span>
                          Progreso: {st.progress} / {st.target}
                        </span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full border-2 border-[#123850] bg-[#123850]/10 p-0.5">
                        <div
                          className="barra-rayada-oro h-full rounded-full transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>

                      <button
                        type="button"
                        disabled={!st.completed || st.claimed}
                        onClick={() => {
                          const res = onReclamarLogro(def.id);
                          if (res.ok) playChime();
                          else playToggle(false);
                          setMensaje(res.mensaje);
                        }}
                        className={`w-full cursor-pointer rounded-xl border-2 border-[#123850] py-1.5 font-mono text-xs font-black transition-transform duration-150 ${
                          st.claimed
                            ? "bg-[#123850]/10 text-[#123850]/60"
                            : st.completed
                              ? "bg-[#D69A3F] text-[#123850] shadow-[2px_2px_0px_#123850] hover:-translate-y-0.5"
                              : "bg-[#FEFEFA] text-[#123850]/50"
                        } disabled:cursor-not-allowed`}
                      >
                        {st.claimed ? "Reclamado ✓" : st.completed ? "Reclamar Recompensa" : "En progreso"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </SketchCard>
        );
      })}
    </div>
  );
}
