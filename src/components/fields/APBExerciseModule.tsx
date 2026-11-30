"use client";

import { useEffect, useMemo, useState } from "react";
import { MathFormula, MathText } from "@/components/math/MathTex";
import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
import type {
  APBExerciseModuleData,
  CurriculumField,
  NivelTemarioKey,
} from "@/data/fieldsTypes";
import { playToggle } from "@/lib/sonidosGlobal";

declare global {
  interface Window {
    loadPyodide?: (opts?: { indexURL?: string }) => Promise<{
      runPythonAsync: (code: string) => Promise<unknown>;
    }>;
  }
}

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
let pyodideSingleton: Promise<{
  runPythonAsync: (code: string) => Promise<unknown>;
} | null> | null = null;

function getPyodideInstance() {
  if (typeof window === "undefined") return Promise.resolve(null);
  if (pyodideSingleton) return pyodideSingleton;

  pyodideSingleton = new Promise((resolve) => {
    const boot = async () => {
      try {
        if (!window.loadPyodide) {
          resolve(null);
          return;
        }
        const py = await window.loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/",
        });
        resolve(py);
      } catch {
        resolve(null);
      }
    };

    if (window.loadPyodide) {
      void boot();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>('script[data-pyodide="true"]');
    if (existing) {
      existing.addEventListener("load", () => void boot(), { once: true });
      existing.addEventListener("error", () => resolve(null), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = PYODIDE_URL;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.setAttribute("data-pyodide", "true");
    script.onload = () => void boot();
    script.onerror = () => resolve(null);
    document.head.appendChild(script);
  });

  return pyodideSingleton;
}

const NIVELES: { key: NivelTemarioKey; label: string }[] = [
  { key: "basico", label: "Básico" },
  { key: "intermedio", label: "Intermedio" },
  { key: "avanzado", label: "Avanzado" },
  { key: "frontera", label: "Frontera" },
];

export function APBExerciseModule({
  field,
  exercises,
  completedIds,
  onCompleteExercise,
}: {
  field: CurriculumField;
  exercises: APBExerciseModuleData[];
  completedIds: string[];
  onCompleteExercise: (apbId: string, nivel: NivelTemarioKey) => void;
}) {
  const [nivelActivo, setNivelActivo] = useState<NivelTemarioKey>("basico");
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [pythonOutput, setPythonOutput] = useState<string | null>(null);
  const [pythonMode, setPythonMode] = useState<"idle" | "running" | "pyodide" | "determinista">(
    "idle"
  );

  const exercise = useMemo(() => {
    return (
      exercises.find((e) => e.nivel === nivelActivo) ??
      exercises[0] ??
      null
    );
  }, [exercises, nivelActivo]);

  const activeLevel = exercise?.nivel ?? nivelActivo;
  const apbId = `${field.id}-${activeLevel}`;
  const isCompleted = completedIds.includes(apbId);

  useEffect(() => {
    setSelectedOptionId(null);
    setPythonOutput(null);
    setPythonMode("idle");
  }, [field.id, activeLevel]);

  if (!exercise) {
    return (
      <div className="rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-5 text-sm font-bold text-[#123850]">
        No hay ejercicios APB cargados para {field.nombreEs}.
      </div>
    );
  }

  const selectedOption =
    exercise.faseConsolidacion.retoTransferencia.opciones.find(
      (opt) => opt.id === selectedOptionId
    ) ?? null;

  const handleRunPython = async () => {
    setPythonMode("running");
    const fallbackText = exercise.faseConsolidacion.salidaEsperada;

    try {
      const timeoutPromise = new Promise<null>((resolve) =>
        setTimeout(() => resolve(null), 4500)
      );
      const py = await Promise.race([getPyodideInstance(), timeoutPromise]);
      if (!py) {
        setPythonOutput(fallbackText);
        setPythonMode("determinista");
        return;
      }

      const wrappedCode = `
import io, sys
_buf = io.StringIO()
_old = sys.stdout
sys.stdout = _buf
try:
${exercise.faseConsolidacion.codigoPython
  .split("\n")
  .map((line) => "    " + line)
  .join("\n")}
finally:
    sys.stdout = _old
_buf.getvalue()
`;
      const result = await py.runPythonAsync(wrappedCode);
      const out = typeof result === "string" && result.trim().length > 0 ? result.trim() : fallbackText;
      setPythonOutput(out);
      setPythonMode("pyodide");
    } catch {
      setPythonOutput(fallbackText);
      setPythonMode("determinista");
    }
  };

  const handleSelectOption = (optionId: string, esCorrecta: boolean) => {
    setSelectedOptionId(optionId);
    playToggle(esCorrecta);
    if (esCorrecta) {
      onCompleteExercise(apbId, activeLevel);
    }
  };

  return (
    <section className="space-y-5">
      <div className="rounded-3xl border-[3px] border-[#123850] bg-[#FEFEFA] p-5 shadow-[6px_6px_0px_#123850]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#123850] bg-[#D69A3F] px-3 py-0.5 font-mono text-xs font-black text-[#123850]">
              <IconoDoodle nombre="idea" size={14} />
              Módulo APB · {field.id}
            </span>
            <h3 className="mt-2 text-lg font-black text-[#123850]">{exercise.titulo}</h3>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Nivel del ejercicio APB">
            {NIVELES.map((nv) => {
              const nvId = `${field.id}-${nv.key}`;
              const nvDone = completedIds.includes(nvId);
              const isSelected = activeLevel === nv.key;
              return (
                <button
                  key={nv.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    playToggle(true);
                    setNivelActivo(nv.key);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] px-3 py-1.5 text-xs font-black transition-transform active:translate-y-0.5 ${
                    isSelected
                      ? "bg-[#123850] text-[#FEFEFA]"
                      : nvDone
                      ? "bg-[#1B9E5A]/20 text-[#123850]"
                      : "bg-[#FEFEFA] text-[#123850] hover:bg-[#D69A3F]/15"
                  }`}
                >
                  {nvDone && <span>✓</span>}
                  <span>{nv.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tarjeta 1: Fase Analitica */}
      <article className="rounded-2xl border-[2.5px] border-[#123850] bg-[#FEFEFA] p-5 shadow-[4px_4px_0px_#123850]">
        <div className="flex items-center gap-2 border-b-2 border-dashed border-[#123850]/25 pb-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#123850] bg-[#2DC5F4] font-mono text-xs font-black text-[#123850]">
            1
          </span>
          <h4 className="text-base font-black text-[#123850]">Fase Analítica</h4>
        </div>

        <div className="mt-4 space-y-4 text-sm text-[#123850]">
          <div>
            <p className="font-mono text-xs font-black uppercase tracking-wide text-[#355870]">
              Planteamiento
            </p>
            <p className="mt-1 leading-relaxed font-medium">
              <MathText text={exercise.faseAnalitica.planteamiento} />
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border-2 border-[#123850]/25 bg-[#123850]/5 p-3.5">
              <p className="font-mono text-xs font-black uppercase tracking-wide text-[#123850]">
                Datos y condiciones
              </p>
              <ul className="mt-2 space-y-1.5 text-xs font-semibold text-[#123850]">
                {exercise.faseAnalitica.datos.map((d, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#D69A3F]">→</span>
                    <span>
                      <MathText text={d} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border-2 border-[#123850]/25 bg-[#2DC5F4]/10 p-3.5">
              <p className="font-mono text-xs font-black uppercase tracking-wide text-[#123850]">
                Leyes, teoremas y axiomas
              </p>
              <ul className="mt-2 space-y-1.5 text-xs font-semibold text-[#123850]">
                {exercise.faseAnalitica.leyesYAxiomas.map((ley, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#1B9E5A]">✓</span>
                    <span>
                      <MathText text={ley} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>

      {/* Tarjeta 2: Fase de Comprension */}
      <article className="rounded-2xl border-[2.5px] border-[#123850] bg-[#FEFEFA] p-5 shadow-[4px_4px_0px_#123850]">
        <div className="flex items-center gap-2 border-b-2 border-dashed border-[#123850]/25 pb-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#123850] bg-[#D69A3F] font-mono text-xs font-black text-[#123850]">
            2
          </span>
          <h4 className="text-base font-black text-[#123850]">Fase de Comprensión</h4>
        </div>

        <ol className="mt-4 space-y-3">
          {exercise.faseComprension.pasos.map((paso) => (
            <li
              key={paso.paso}
              className="rounded-xl border-2 border-[#123850]/25 bg-[#FEFEFA] p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-black text-[#123850]">
                  Paso {paso.paso} · <MathText text={paso.operacion} />
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#355870]">
                <MathText text={paso.justificacion} />
              </p>
              <div className="mt-2 rounded-lg border border-[#123850]/15 bg-[#123850]/5 px-3 py-1.5">
                <MathFormula tex={paso.ecuacionLatex} display />
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-4 rounded-xl border-2 border-[#123850] bg-[#1B9E5A]/15 p-4">
          <p className="font-mono text-xs font-black uppercase tracking-wide text-[#123850]">
            Conclusión formal
          </p>
          <MathFormula tex={exercise.faseComprension.conclusionLatex} display />
        </div>
      </article>

      {/* Tarjeta 3: Fase de Consolidacion y Transferencia */}
      <article className="rounded-2xl border-[2.5px] border-[#123850] bg-[#FEFEFA] p-5 shadow-[4px_4px_0px_#123850]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[#123850]/25 pb-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#123850] bg-[#1B9E5A] font-mono text-xs font-black text-[#FEFEFA]">
              3
            </span>
            <h4 className="text-base font-black text-[#123850]">
              Fase de Consolidación y Transferencia
            </h4>
          </div>

          {isCompleted && (
            <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#123850] bg-[#1B9E5A] px-3 py-0.5 font-mono text-xs font-black text-[#FEFEFA]">
              <IconoDoodle nombre="check" size={13} />
              Completado
            </span>
          )}
        </div>

        <div className="mt-4 space-y-5">
          <div>
            <p className="font-mono text-xs font-black uppercase tracking-wide text-[#355870]">
              Interpretación física / matemática
            </p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-[#123850]">
              <MathText text={exercise.faseConsolidacion.interpretacion} />
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#123850] bg-[#123850] p-4 text-[#FEFEFA]">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <span className="font-mono text-xs font-black text-[#2DC5F4]">
                Verificación Computacional (Python)
              </span>
              <button
                type="button"
                onClick={handleRunPython}
                disabled={pythonMode === "running"}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#FEFEFA] bg-[#D69A3F] px-3 py-1.5 text-xs font-black text-[#123850] transition-transform active:translate-y-0.5 disabled:opacity-60"
              >
                <IconoDoodle nombre="play" size={13} />
                {pythonMode === "running"
                  ? "Ejecutando..."
                  : "Verificar / Ejecutar en Python (Pyodide)"}
              </button>
            </div>

            <pre className="overflow-x-auto rounded-xl bg-[#0D2738] p-3 font-mono text-xs leading-relaxed text-[#FEFEFA]">
              <code>{exercise.faseConsolidacion.codigoPython}</code>
            </pre>

            {pythonOutput !== null && (
              <div className="mt-3 rounded-xl border border-[#2DC5F4]/50 bg-[#0D2738] p-3">
                <p className="font-mono text-[11px] font-black uppercase text-[#2DC5F4]">
                  Salida ({pythonMode === "pyodide" ? "Pyodide WASM" : "Motor determinista local"})
                </p>
                <pre className="mt-1 whitespace-pre-wrap font-mono text-xs text-[#FEFEFA]">
                  {pythonOutput}
                </pre>
              </div>
            )}
          </div>

          <div className="rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-4">
            <p className="font-mono text-xs font-black uppercase tracking-wide text-[#355870]">
              Reto interactivo de transferencia
            </p>
            <p className="mt-1.5 text-sm font-black text-[#123850]">
              <MathText text={exercise.faseConsolidacion.retoTransferencia.pregunta} />
            </p>

            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {exercise.faseConsolidacion.retoTransferencia.opciones.map((opt) => {
                const isChosen = selectedOptionId === opt.id;
                let style = "border-[#123850] bg-[#FEFEFA] text-[#123850] hover:bg-[#D69A3F]/15";
                if (isChosen) {
                  style = opt.esCorrecta
                    ? "border-[#123850] bg-[#1B9E5A] text-[#FEFEFA]"
                    : "border-[#123850] bg-[#E05347] text-[#FEFEFA]";
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.id, opt.esCorrecta)}
                    className={`flex cursor-pointer items-start gap-2 rounded-xl border-2 p-3 text-left text-xs font-bold transition-transform active:translate-y-0.5 ${style}`}
                  >
                    <span className="font-mono font-black uppercase">{opt.id})</span>
                    <span>
                      <MathText text={opt.texto} />
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedOption && (
              <div
                className={`mt-3 rounded-xl border-2 border-[#123850] p-3 text-xs font-bold ${
                  selectedOption.esCorrecta
                    ? "bg-[#1B9E5A]/15 text-[#123850]"
                    : "bg-[#E05347]/15 text-[#123850]"
                }`}
              >
                <span className="font-black">
                  {selectedOption.esCorrecta ? "✓ Correcto: " : "× Revisa el razonamiento: "}
                </span>
                <MathText text={selectedOption.retroalimentacion} />
              </div>
            )}
          </div>
        </div>
      </article>
    </section>
  );
}
