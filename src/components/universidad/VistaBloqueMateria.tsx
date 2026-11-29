"use client";

import { useEffect, useState } from "react";
import { PageTransitionWrapper } from "@/components/gamification/PageTransitionWrapper";
import {
  AvatarIlustrado,
  EmblemaMateria,
  IconoDoodle,
  InsigniaBloque,
} from "@/components/sketch/IlustracionesDoodle";
import { ASSETS_GAMIFICATION } from "@/lib/assetsManifest";
import { obtenerCompaneroFundamentalMateria } from "@/lib/economia/mentores";
import { SketchCard } from "@/components/sketch/SketchCard";
import { UnitCircleBadge } from "@/components/sketch/UnitCircleBadge";
import {
  CATALOGO_15_MATERIAS,
  obtenerBloque,
  obtenerMateria,
  resolverTemasEfectivosBloque,
} from "@/lib/curriculum/catalogo12Materias";
import {
  construirIdNodo,
  obtenerSiguienteNodoPendiente,
  type DescriptorNodo,
} from "@/lib/curriculum/generadorNodos";
import {
  META_NIVELES_BLOQUE,
  type ConfigCurricularTutor,
  type MateriaId,
  type NivelBloque,
} from "@/lib/curriculum/types";
import {
  evaluarTareasSecundarias,
  MAX_VIDAS,
  type ConceptoDebil,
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
  abrirDirectoPrimerPendiente?: boolean;
  esTutor: boolean;
  avatarId?: string;
  pistasGratis?: number;
  mapaNodos: MapaProgresoNodos;
  dinamicas: EstadoDinamicasUsuario;
  configTutor: ConfigCurricularTutor;
  tareasPersonalizadas: TareaSecundariaPersonalizada[];
  onVolverHub: () => void;
  onCambiarBloque: (nivel: NivelBloque) => void;
  onCambiarMateria: (materiaId: MateriaId) => void;
  onUsarValePista?: () => void;
  onAciertoInmediato?: () => void;
  onCompletarIntento: (
    resultado: ResultadoIntentoNodo,
    nodo: DescriptorNodo,
    conceptosFallados?: ConceptoDebil[],
    conceptosDominados?: string[],
    duracionSegundos?: number
  ) => void;
  onReclamarCofre: (claveTema: string) => void;
  onTogglePracticaInfinita: () => void;
  onActualizarConfigTutor: (nueva: ConfigCurricularTutor) => void;
  onAgregarTareaPersonalizada: (tarea: TareaSecundariaPersonalizada) => void;
}

export function VistaBloqueMateria({
  materiaId,
  nivelBloque,
  abrirDirectoPrimerPendiente = false,
  esTutor,
  avatarId = "puma-ingeniero",
  pistasGratis = 0,
  mapaNodos,
  dinamicas,
  configTutor,
  tareasPersonalizadas,
  onVolverHub,
  onCambiarBloque,
  onCambiarMateria,
  onUsarValePista,
  onAciertoInmediato,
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
  const [fichaCompaneroAbierta, setFichaCompaneroAbierta] = useState(false);
  const companeroMateria = obtenerCompaneroFundamentalMateria(materia.id);
  const [nodoAbierto, setNodoAbierto] = useState<DescriptorNodo | null>(() => {
    if (!abrirDirectoPrimerPendiente) return null;
    return obtenerSiguienteNodoPendiente({
      materiaId,
      bloque,
      completadosIds: mapaNodos,
      configTutor,
    }).nodo;
  });

  useEffect(() => {
    if (abrirDirectoPrimerPendiente) {
      const sig = obtenerSiguienteNodoPendiente({
        materiaId,
        bloque,
        completadosIds: mapaNodos,
        configTutor,
      });
      setIndiceTemaActivo(sig.indiceTema);
      setOffsetVentana(sig.offsetVentana);
      setNodoAbierto(sig.nodo);
    }
    // Solo al activar entrada directa o cambiar de materia/bloque desde Hub
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abrirDirectoPrimerPendiente, materiaId, nivelBloque]);

  const tareas = evaluarTareasSecundarias({
    materiaId,
    materiaNombre: materia.nombre,
    resumenBloque,
    dinamicas,
    personalizadas: tareasPersonalizadas,
  });

  const irANodoActual = (abrirAlLlegar = false) => {
    const sig = obtenerSiguienteNodoPendiente({
      materiaId,
      bloque,
      completadosIds: mapaNodos,
      configTutor,
    });
    setIndiceTemaActivo(sig.indiceTema);
    setOffsetVentana(sig.offsetVentana);
    if (abrirAlLlegar) setNodoAbierto(sig.nodo);
  };

  const abrirSiguienteDesdeReproductor = () => {
    if (!nodoAbierto) {
      irANodoActual(true);
      return;
    }
    const idxTema = temasEfectivos.findIndex((t) => t.id === nodoAbierto.temaId);
    const temaActual = temasEfectivos[idxTema];
    if (!temaActual) {
      irANodoActual(true);
      return;
    }
    const siguienteIdxEnTema = nodoAbierto.indiceLocalTema; // zero-based del siguiente
    if (siguienteIdxEnTema < temaActual.nodosPorTema) {
      const sig = obtenerSiguienteNodoPendiente({
        materiaId,
        bloque,
        completadosIds: { ...mapaNodos, [nodoAbierto.id]: { medallas: 1 } },
        configTutor,
      });
      setIndiceTemaActivo(sig.indiceTema);
      setOffsetVentana(sig.offsetVentana);
      setNodoAbierto(sig.nodo);
      return;
    }
    const idFallback = construirIdNodo(materiaId, bloque.id, temaActual.id, 0);
    if (idFallback) irANodoActual(true);
  };

  const pctUmbral = Math.min(
    100,
    Math.round((resumenBloque.medallasObtenidas / Math.max(1, resumenBloque.umbralDificil)) * 100)
  );

  return (
    <div className="space-y-5">
      {/* Barra rápida de cambio de materia en 1 clic */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => {
            playPop();
            onVolverHub();
          }}
          className="shrink-0 cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1 font-mono text-xs font-black text-[#123850] shadow-[2px_2px_0px_#123850]"
        >
          ← 15 Materias
        </button>

        {CATALOGO_15_MATERIAS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              playPop();
              setNodoAbierto(null);
              onCambiarMateria(m.id);
            }}
            className={`shrink-0 cursor-pointer rounded-xl border-2 border-[#123850] px-2.5 py-1 font-mono text-[11px] font-black ${
              m.id === materiaId ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            {m.orden}. {m.nombre}
          </button>
        ))}
      </div>

      {/* Cabecera compacta de Materia + Selector 6 Bloques + Umbral 2N */}
      <SketchCard variant="principal" className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <EmblemaMateria materiaId={materia.id} size={44} />
            <div>
              <h2 className="text-lg font-black text-[#123850] sm:text-xl">{materia.nombre}</h2>
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#123850]/70">
                <InsigniaBloque nivel={bloque.nivel} size={13} />
                <span>
                  Bloque {bloque.nivel} ({META_NIVELES_BLOQUE[bloque.nivel].nombreCorto}) ·{" "}
                  {resumenBloque.totalNodos} nodos
                </span>
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#123850]/35 bg-[#D69A3F]/15 px-2 py-0.5 font-mono text-[11px] font-black text-[#123850]">
                  <AvatarIlustrado
                    avatar={companeroMateria.id}
                    size={20}
                    alt={companeroMateria.nombre}
                  />
                  <span>
                    Guía fundamental: {companeroMateria.nombre} ({companeroMateria.epoca})
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playPop();
                    setFichaCompaneroAbierta((v) => !v);
                  }}
                  aria-expanded={fichaCompaneroAbierta}
                  className="cursor-pointer rounded-lg border border-[#123850]/40 bg-[#FEFEFA] px-2 py-0.5 font-mono text-[10px] font-black text-[#123850] hover:bg-[#D69A3F]/20"
                >
                  {fichaCompaneroAbierta ? "Ocultar ficha" : "Ficha histórica"}
                </button>
              </div>
              {fichaCompaneroAbierta && (
                <div className="mt-2 rounded-xl border-2 border-dashed border-[#123850]/40 bg-[#FEFEFA] p-2.5 text-xs text-[#123850]">
                  <p className="font-mono text-[11px] font-black">
                    #{companeroMateria.numero} · {companeroMateria.eraNombre}
                  </p>
                  <p className="mt-0.5 font-medium">{companeroMateria.aportacion}</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!nodoAbierto && (
              <button
                type="button"
                onClick={() => {
                  playPop();
                  irANodoActual(true);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-1 font-mono text-xs font-black text-[#123850] shadow-[2px_2px_0px_#123850]"
              >
                <IconoDoodle nombre="play" size={12} />
                <span>Siguiente reto</span>
              </button>
            )}

            <span className="inline-flex items-center gap-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 font-mono text-xs font-black text-[#123850]">
              <IconoDoodle nombre="flama" size={13} />
              <span>{dinamicas.rachaDias}d</span>
            </span>

            <span className="inline-flex items-center gap-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 font-mono text-xs font-black text-[#123850]">
              <IconoDoodle nombre="rayo" size={13} />
              <span>x{dinamicas.comboActual}</span>
            </span>

            <button
              type="button"
              onClick={() => {
                playToggle(!dinamicas.modoPracticaInfinita);
                onTogglePracticaInfinita();
              }}
              aria-pressed={dinamicas.modoPracticaInfinita}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border-2 border-[#123850] px-2.5 py-1 font-mono text-xs font-black ${
                dinamicas.modoPracticaInfinita
                  ? "bg-[#D69A3F] text-[#123850]"
                  : "bg-[#FEFEFA] text-[#123850]"
              }`}
            >
              <img
                src={
                  dinamicas.modoPracticaInfinita
                    ? ASSETS_GAMIFICATION.economia.heartInfinite
                    : ASSETS_GAMIFICATION.economia.heartEnergy
                }
                alt=""
                className="h-4 w-4 object-contain"
              />
              <span>
                {dinamicas.modoPracticaInfinita
                  ? "Práctica ON"
                  : `${dinamicas.vidas}/${MAX_VIDAS}`}
              </span>
            </button>
          </div>
        </div>

        {/* Selector de los 6 Bloques */}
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
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] px-3 py-1 font-mono text-xs font-black ${
                  activo ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
                }`}
              >
                <InsigniaBloque nivel={b.nivel} size={13} />
                <span>
                  B{b.nivel} · {meta.nombreCorto}
                </span>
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
                {resumenBloque.umbralDificil}
              </span>
              <span className="text-[#123850]/70">
                {resumenBloque.bloqueDificilDesbloqueado
                  ? "Desbloqueado ✓"
                  : `Faltan ${resumenBloque.faltanParaDificil}`}
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full border-2 border-[#123850] bg-[#123850]/10 p-0.5">
              <div
                className="barra-rayada-oro h-full rounded-full transition-all duration-300"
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
                  modoBloque === "normal"
                    ? "bg-[#D69A3F] text-[#123850]"
                    : "bg-[#FEFEFA] text-[#123850]"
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
                className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border-2 border-[#123850] px-2.5 py-1 font-mono text-xs font-black disabled:cursor-not-allowed disabled:opacity-50 ${
                  modoBloque === "dificil"
                    ? "bg-[#123850] text-[#FEFEFA]"
                    : "bg-[#FEFEFA] text-[#123850]"
                }`}
              >
                <IconoDoodle
                  nombre={resumenBloque.bloqueDificilDesbloqueado ? "rayo" : "candado"}
                  size={12}
                />
                <span>Difícil</span>
              </button>
            </div>
          </div>
        </div>
      </SketchCard>

      {/* Foco único: Reproductor de Nodo O Mapa Sinuoso Virtualizado */}
      {nodoAbierto ? (
        <PageTransitionWrapper transitionKey={nodoAbierto.id} mode="iris">
          <ReproductorNodo
            nodo={nodoAbierto}
            progresoNodo={mapaNodos[nodoAbierto.id]}
            bloqueDificilDesbloqueado={resumenBloque.bloqueDificilDesbloqueado}
            modoInicial={modoBloque}
            configTutor={configTutor}
            vidasRestantes={dinamicas.vidas}
            modoPracticaInfinita={dinamicas.modoPracticaInfinita}
            weakConcepts={dinamicas.weakConcepts ?? []}
            avatarId={avatarId}
            pistasGratis={pistasGratis}
            onUsarValePista={onUsarValePista}
            onAciertoInmediato={onAciertoInmediato}
            onCerrar={() => setNodoAbierto(null)}
            onCompletarIntento={onCompletarIntento}
            onIrPuenteMateria={(dest) => {
              setNodoAbierto(null);
              onCambiarMateria(dest);
            }}
            onIrSiguienteNodo={abrirSiguienteDesdeReproductor}
          />
        </PageTransitionWrapper>
      ) : (
        <PageTransitionWrapper transitionKey={`${materiaId}-${nivelBloque}`} mode="slide">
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
            onIrNodoActual={() => irANodoActual(false)}
            onAbrirNodo={setNodoAbierto}
            onReclamarCofre={onReclamarCofre}
          />
        </PageTransitionWrapper>
      )}

      {/* Paneles secundarios contraídos por defecto */}
      <SketchCard
        collapsible
        title="Tareas Secundarias"
        summaryRight={
          <span className="inline-flex items-center gap-1.5">
            <IconoDoodle nombre="mision" size={14} />
            <span>
              {tareas.filter((t) => t.completada).length}/{tareas.length}
            </span>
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
          title="Puentes Vivos Desbloqueados"
          summaryRight={
            <span className="inline-flex items-center gap-1.5">
              <IconoDoodle nombre="puente" size={14} />
              <span>{dinamicas.puentesDesbloqueados.length}</span>
            </span>
          }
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
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#D69A3F]/20 px-3 py-1.5 font-mono text-xs font-black text-[#123850]"
                >
                  <EmblemaMateria materiaId={p.materiaDestinoId} size={18} />
                  <span>
                    {dest.nombre} · {p.titulo} →
                  </span>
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
