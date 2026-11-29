"use client";

import { useEffect, useMemo, useState } from "react";
import { SketchCard } from "@/components/sketch/SketchCard";
import {
  generarSesionPreguntasNodo,
  type DescriptorNodo,
} from "@/lib/curriculum/generadorNodos";
import type { ConfigCurricularTutor, MateriaId } from "@/lib/curriculum/types";
import {
  evaluarIntentoNodo,
  nodoTieneModoDificilDisponible,
  type ProgresoNodo,
  type ResultadoIntentoNodo,
} from "@/lib/progreso/reglasMedallas";
import { playChime, playPop, playToggle } from "@/lib/sonidosGlobal";

interface ReproductorNodoProps {
  nodo: DescriptorNodo;
  progresoNodo?: ProgresoNodo;
  bloqueDificilDesbloqueado: boolean;
  modoInicial: "normal" | "dificil";
  configTutor: ConfigCurricularTutor;
  vidasRestantes: number;
  modoPracticaInfinita: boolean;
  onCerrar: () => void;
  onCompletarIntento: (resultado: ResultadoIntentoNodo, nodo: DescriptorNodo) => void;
  onIrPuenteMateria: (materiaId: MateriaId) => void;
}

export function ReproductorNodo({
  nodo,
  progresoNodo,
  bloqueDificilDesbloqueado,
  modoInicial,
  configTutor,
  vidasRestantes,
  modoPracticaInfinita,
  onCerrar,
  onCompletarIntento,
  onIrPuenteMateria,
}: ReproductorNodoProps) {
  const dificilDisponible = nodoTieneModoDificilDisponible(
    progresoNodo,
    bloqueDificilDesbloqueado
  );

  const [modo, setModo] = useState<"normal" | "dificil">(
    modoInicial === "dificil" && dificilDisponible ? "dificil" : "normal"
  );
  const preguntas = useMemo(
    () => generarSesionPreguntasNodo(nodo, modo, configTutor),
    [nodo, modo, configTutor]
  );

  const limiteSegundos =
    modo === "dificil" ? nodo.segundosLimiteDificil : nodo.segundosLimiteNormal;

  const [pasoIdx, setPasoIdx] = useState(0);
  const [aciertos, setAciertos] = useState(0);
  const [errores, setErrores] = useState(0);
  const [usoPista, setUsoPista] = useState(false);
  const [mostrarPista, setMostrarPista] = useState(false);
  const [segundosRestantes, setSegundosRestantes] = useState(limiteSegundos);
  const [respuestaInput, setRespuestaInput] = useState("");
  const [ordenSeleccionado, setOrdenSeleccionado] = useState<string[]>([]);
  const [feedbackPaso, setFeedbackPaso] = useState<string | null>(null);
  const [resultadoFinal, setResultadoFinal] = useState<ResultadoIntentoNodo | null>(null);

  // Reiniciar estado al cambiar de nodo o modo
  useEffect(() => {
    setPasoIdx(0);
    setAciertos(0);
    setErrores(0);
    setUsoPista(false);
    setMostrarPista(false);
    setSegundosRestantes(limiteSegundos);
    setRespuestaInput("");
    setOrdenSeleccionado([]);
    setFeedbackPaso(null);
    setResultadoFinal(null);
  }, [nodo.id, modo, limiteSegundos]);

  // Cronómetro en vivo
  useEffect(() => {
    if (resultadoFinal) return;
    const id = window.setInterval(() => {
      setSegundosRestantes((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [resultadoFinal]);

  const preguntaActual = preguntas[pasoIdx];
  const sinVidas = !modoPracticaInfinita && vidasRestantes <= 0 && !resultadoFinal;

  const registrarRespuesta = (esCorrecta: boolean) => {
    const sigAciertos = aciertos + (esCorrecta ? 1 : 0);
    const sigErrores = errores + (esCorrecta ? 0 : 1);

    if (esCorrecta) {
      playPop();
      setFeedbackPaso("✓ Correcto");
    } else {
      playToggle(false);
      setFeedbackPaso("✕ Revisa el planteamiento");
    }

    setAciertos(sigAciertos);
    setErrores(sigErrores);

    window.setTimeout(() => {
      setFeedbackPaso(null);
      setRespuestaInput("");
      setOrdenSeleccionado([]);
      setMostrarPista(false);

      if (pasoIdx + 1 < preguntas.length) {
        setPasoIdx((i) => i + 1);
      } else {
        const res = evaluarIntentoNodo({
          previo: progresoNodo,
          modo,
          aciertos: sigAciertos,
          totalPreguntas: preguntas.length,
          errores: sigErrores,
          usoPista,
          dentroDeTiempo: segundosRestantes > 0,
        });
        if (res.aprobado) playChime();
        else playToggle(false);
        setResultadoFinal(res);
        onCompletarIntento(res, nodo);
      }
    }, 500);
  };

  const verificarNumerico = (e: React.FormEvent) => {
    e.preventDefault();
    if (!preguntaActual || typeof preguntaActual.respuestaNumerica !== "number") return;
    const val = Number(respuestaInput.replace(",", ".").trim());
    const tol = preguntaActual.tolerancia ?? 0.05;
    const ok = Number.isFinite(val) && Math.abs(val - preguntaActual.respuestaNumerica) <= tol;
    registrarRespuesta(ok);
  };

  const verificarOrden = () => {
    if (!preguntaActual?.pasosOrdenCorrecto) return;
    const correcto =
      ordenSeleccionado.length === preguntaActual.pasosOrdenCorrecto.length &&
      ordenSeleccionado.every((p, i) => p === preguntaActual.pasosOrdenCorrecto![i]);
    registrarRespuesta(correcto);
  };

  return (
    <SketchCard variant="principal" className="p-5 sm:p-6">
      {/* Barra superior del reproductor */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 border-b-2 border-dashed border-[#123850]/30 pb-4">
        <button
          type="button"
          onClick={() => {
            playPop();
            onCerrar();
          }}
          className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850]"
        >
          ← Mapa
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playToggle(false);
              setModo("normal");
            }}
            className={`cursor-pointer rounded-xl border-2 border-[#123850] px-3 py-1 font-mono text-xs font-black ${
              modo === "normal" ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            Normal
          </button>
          <button
            type="button"
            disabled={!dificilDisponible}
            onClick={() => {
              playToggle(true);
              setModo("dificil");
            }}
            title={
              dificilDisponible
                ? "Modo Difícil habilitado"
                : "Consigue 3★ en este nodo o 2/3 del bloque para desbloquear"
            }
            className={`cursor-pointer rounded-xl border-2 border-[#123850] px-3 py-1 font-mono text-xs font-black disabled:cursor-not-allowed disabled:opacity-50 ${
              modo === "dificil" ? "bg-[#123850] text-[#FEFEFA]" : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            {dificilDisponible ? "⚡ Difícil" : "🔒 Difícil"}
          </button>
        </div>
      </div>

      {/* Identidad dinámica del nodo */}
      <div className="mb-4 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-lg border border-[#123850] bg-[#D69A3F]/20 px-2 py-0.5 font-mono text-[11px] font-black uppercase text-[#123850]">
            {nodo.arco} · {nodo.temaTitulo}
          </span>
          <span className="font-mono text-xs font-black text-[#123850]">
            ⏱️ {segundosRestantes}s · Reto {Math.min(pasoIdx + 1, preguntas.length)}/{preguntas.length}
          </span>
        </div>

        <h2 className="text-lg font-black text-[#123850] sm:text-xl">{nodo.etiquetaCompleta}</h2>
        <p className="text-xs font-medium text-[#123850]/70">“{nodo.lema}”</p>
        <p className="font-mono text-[11px] font-bold text-[#123850]/70">
          1★ ≥70% · 2★ {nodo.descripcionCondicion} · 3★ 100% + condición
        </p>
      </div>

      {sinVidas ? (
        <div className="rounded-2xl border-2 border-[#123850] bg-[#D69A3F]/20 p-5 text-center space-y-3">
          <p className="font-mono text-sm font-black text-[#123850]">
            Te quedaste sin vidas en este intento.
          </p>
          <p className="text-xs font-medium text-[#123850]/70">
            Activa <strong>∞ Práctica</strong> arriba para continuar sin límite de vidas.
          </p>
        </div>
      ) : resultadoFinal ? (
        <div className="space-y-4 rounded-2xl border-2 border-[#123850] bg-[#D69A3F]/20 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-lg font-black text-[#123850]">
                {resultadoFinal.aprobado ? "¡Nodo completado!" : "Inténtalo de nuevo"}
              </p>
              <p className="font-mono text-xs font-bold text-[#123850]/70">
                Precisión: {resultadoFinal.precisionPct}% · +{resultadoFinal.xpGanado} XP
              </p>
            </div>
            <div className="font-mono text-2xl font-black text-[#123850]">
              {resultadoFinal.modo === "dificil"
                ? resultadoFinal.medallaDificilGanada
                  ? "⚡ Difícil ✓"
                  : "✕"
                : [1, 2, 3].map((n) => (
                    <span
                      key={n}
                      className={
                        resultadoFinal.medallasGanadas >= n ? "text-[#D69A3F]" : "text-[#123850]/30"
                      }
                    >
                      ★
                    </span>
                  ))}
            </div>
          </div>

          {resultadoFinal.desbloqueoDificilNodo && (
            <p className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 font-mono text-xs font-black text-[#123850]">
              ⚡ 3/3 medallas logradas: ¡Modo Difícil del nodo desbloqueado!
            </p>
          )}

          {resultadoFinal.aprobado && nodo.puente && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] p-3">
              <span className="font-mono text-xs font-black text-[#123850]">
                🌉 Puente vivo hacia {nodo.puente.materiaDestinoNombre}
              </span>
              <button
                type="button"
                onClick={() => {
                  playPop();
                  onIrPuenteMateria(nodo.puente!.materiaDestinoId);
                }}
                className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-1 font-mono text-xs font-black text-[#123850]"
              >
                Ir a {nodo.puente.materiaDestinoNombre} →
              </button>
            </div>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                playPop();
                setPasoIdx(0);
                setAciertos(0);
                setErrores(0);
                setUsoPista(false);
                setSegundosRestantes(limiteSegundos);
                setResultadoFinal(null);
              }}
              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-4 py-1.5 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850]"
            >
              Reintentar
            </button>
            <button
              type="button"
              onClick={() => {
                playPop();
                onCerrar();
              }}
              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-4 py-1.5 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850]"
            >
              Volver al mapa
            </button>
          </div>
        </div>
      ) : preguntaActual ? (
        <div className="space-y-4">
          <div className="rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-4">
            <p className="text-sm font-black text-[#123850] sm:text-base">
              {preguntaActual.enunciado}
            </p>
          </div>

          {preguntaActual.tipo === "opcion_multiple" && preguntaActual.opciones && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {preguntaActual.opciones.map((op, idx) => (
                <button
                  key={`${preguntaActual.id}-${idx}`}
                  type="button"
                  disabled={Boolean(feedbackPaso)}
                  onClick={() => registrarRespuesta(idx === preguntaActual.indiceCorrecto)}
                  className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-4 py-3 text-left font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#D69A3F]/20 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
                >
                  {op}
                </button>
              ))}
            </div>
          )}

          {preguntaActual.tipo === "numerico" && (
            <form onSubmit={verificarNumerico} className="flex flex-wrap gap-2">
              <input
                type="text"
                inputMode="decimal"
                required
                value={respuestaInput}
                onChange={(e) => setRespuestaInput(e.target.value)}
                placeholder="Escribe el resultado numérico…"
                className="min-w-0 flex-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 font-mono text-sm font-black text-[#123850]"
              />
              <button
                type="submit"
                disabled={Boolean(feedbackPaso)}
                className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-5 py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850]"
              >
                Comprobar
              </button>
            </form>
          )}

          {preguntaActual.tipo === "ordenar_pasos" && preguntaActual.pasosDesordenados && (
            <div className="space-y-3">
              <div className="space-y-1.5">
                {preguntaActual.pasosDesordenados.map((paso) => {
                  const pos = ordenSeleccionado.indexOf(paso);
                  const elegido = pos >= 0;
                  return (
                    <button
                      key={paso}
                      type="button"
                      disabled={Boolean(feedbackPaso)}
                      onClick={() => {
                        playPop();
                        setOrdenSeleccionado((prev) =>
                          prev.includes(paso) ? prev.filter((x) => x !== paso) : [...prev, paso]
                        );
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border-2 border-[#123850] px-3.5 py-2 text-left text-xs font-bold ${
                        elegido ? "bg-[#D69A3F]/20 text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
                      }`}
                    >
                      <span>{paso}</span>
                      <span className="shrink-0 rounded bg-[#123850] px-1.5 py-0.5 font-mono text-[10px] font-black text-[#FEFEFA]">
                        {elegido ? `#${pos + 1}` : "+"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={
                  Boolean(feedbackPaso) ||
                  ordenSeleccionado.length !== preguntaActual.pasosDesordenados.length
                }
                onClick={verificarOrden}
                className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-5 py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] disabled:opacity-50"
              >
                Confirmar orden ({ordenSeleccionado.length}/
                {preguntaActual.pasosDesordenados.length})
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            {modo === "normal" ? (
              <button
                type="button"
                onClick={() => {
                  playToggle(!mostrarPista);
                  setUsoPista(true);
                  setMostrarPista((s) => !s);
                }}
                className="cursor-pointer rounded-xl border border-[#123850]/30 bg-[#FEFEFA] px-3 py-1 font-mono text-[11px] font-bold text-[#123850]/70"
              >
                {mostrarPista ? "Ocultar pista" : "💡 Pista (anula 2★/3★)"}
              </button>
            ) : (
              <span className="font-mono text-[11px] font-bold text-[#123850]/70">
                ⚡ Modo Difícil: sin pistas
              </span>
            )}

            {feedbackPaso && (
              <span className="font-mono text-xs font-black text-[#123850]">{feedbackPaso}</span>
            )}
          </div>

          {mostrarPista && modo === "normal" && (
            <p className="rounded-xl border-2 border-dashed border-[#123850]/30 bg-[#FEFEFA] p-3 font-mono text-xs font-bold text-[#123850]/70">
              {preguntaActual.pista}
            </p>
          )}
        </div>
      ) : null}
    </SketchCard>
  );
}
