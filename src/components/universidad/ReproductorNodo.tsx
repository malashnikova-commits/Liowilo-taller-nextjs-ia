"use client";

import { useEffect, useMemo, useState } from "react";
import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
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
  onIrSiguienteNodo: () => void;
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
  onIrSiguienteNodo,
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
      setFeedbackPaso("Correcto ✓");
    } else {
      playToggle(false);
      setFeedbackPaso("Revisa el planteamiento");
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
    }, 450);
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
                : "Consigue 3 estrellas en este nodo o 2/3 del bloque para desbloquear"
            }
            className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border-2 border-[#123850] px-3 py-1 font-mono text-xs font-black disabled:cursor-not-allowed disabled:opacity-50 ${
              modo === "dificil" ? "bg-[#123850] text-[#FEFEFA]" : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            <IconoDoodle nombre={dificilDisponible ? "rayo" : "candado"} size={13} />
            <span>Difícil</span>
          </button>
        </div>
      </div>

      {/* Identidad dinámica + Método de resolución */}
      <div className="mb-4 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-lg border border-[#123850] bg-[#D69A3F]/20 px-2 py-0.5 font-mono text-[11px] font-black uppercase text-[#123850]">
            {nodo.arco} · {nodo.temaTitulo}
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-black text-[#123850]">
            <IconoDoodle nombre="reloj" size={14} />
            <span>
              {segundosRestantes}s · Reto {Math.min(pasoIdx + 1, preguntas.length)}/{preguntas.length}
            </span>
          </span>
        </div>

        <h2 className="text-lg font-black text-[#123850] sm:text-xl">{nodo.etiquetaCompleta}</h2>

        <div className="rounded-xl border-2 border-dashed border-[#123850]/30 bg-[#D69A3F]/10 px-3 py-2">
          <p className="font-mono text-xs font-black text-[#123850]">
            Método {nodo.metodo.indiceMetodo}: {nodo.metodo.tituloMetodo}
          </p>
          <p className="font-mono text-[11px] font-bold text-[#123850]/70">
            {nodo.metodo.formulaResumen}
          </p>
        </div>

        <p className="font-mono text-[11px] font-bold text-[#123850]/70">
          1★ ≥70% · 2★ {nodo.descripcionCondicion} · 3★ 100% + condición
        </p>
      </div>

      {sinVidas ? (
        <div className="space-y-3 rounded-2xl border-2 border-[#123850] bg-[#D69A3F]/20 p-5 text-center">
          <p className="font-mono text-sm font-black text-[#123850]">
            Te quedaste sin vidas en este intento.
          </p>
          <p className="text-xs font-medium text-[#123850]/70">
            Activa <strong>Práctica infinita</strong> arriba para continuar sin límite.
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
            <div className="flex items-center gap-1 font-mono text-xl font-black text-[#123850]">
              {resultadoFinal.modo === "dificil" ? (
                resultadoFinal.medallaDificilGanada ? (
                  <span className="inline-flex items-center gap-1">
                    <IconoDoodle nombre="rayo" size={18} />
                    <span>Difícil ✓</span>
                  </span>
                ) : (
                  <span>✕</span>
                )
              ) : (
                [1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={resultadoFinal.medallasGanadas >= n ? "opacity-100" : "opacity-25"}
                  >
                    <IconoDoodle nombre="estrella" size={20} />
                  </span>
                ))
              )}
            </div>
          </div>

          {resultadoFinal.desbloqueoDificilNodo && (
            <p className="inline-flex items-center gap-2 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 font-mono text-xs font-black text-[#123850]">
              <IconoDoodle nombre="rayo" size={14} />
              <span>3/3 medallas logradas: ¡Modo Difícil del nodo desbloqueado!</span>
            </p>
          )}

          {resultadoFinal.aprobado && nodo.puente && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] p-3">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-black text-[#123850]">
                <IconoDoodle nombre="puente" size={14} />
                <span>Puente vivo hacia {nodo.puente.materiaDestinoNombre}</span>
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
                onIrSiguienteNodo();
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-4 py-1.5 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850]"
            >
              <IconoDoodle nombre="play" size={12} />
              <span>Siguiente nodo →</span>
            </button>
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
              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-4 py-1.5 font-mono text-xs font-black text-[#123850]"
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
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#123850]/30 bg-[#FEFEFA] px-3 py-1 font-mono text-[11px] font-bold text-[#123850]/70"
              >
                <IconoDoodle nombre="idea" size={13} />
                <span>{mostrarPista ? "Ocultar pista" : "Pista (anula 2★/3★)"}</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#123850]/70">
                <IconoDoodle nombre="rayo" size={13} />
                <span>Modo Difícil: sin pistas</span>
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
