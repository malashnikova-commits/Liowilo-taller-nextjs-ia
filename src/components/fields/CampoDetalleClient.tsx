"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { APBExerciseModule } from "@/components/fields/APBExerciseModule";
import { FieldInteractiveLab } from "@/components/fields/FieldInteractiveLab";
import { MathFormula, MathText } from "@/components/math/MathTex";
import { FondoTematico } from "@/components/sketch/FondoTematico";
import { IconoDoodle, RetratoMentorSVG } from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import { getAdjacentFields, getFieldById } from "@/data/fields";
import { getAPBExercisesForField } from "@/data/fieldsAPBExercises";
import type { CurriculumField, NivelTemarioKey } from "@/data/fieldsTypes";
import { useGameFeedback } from "@/hooks/useGameFeedback";
import {
  asegurarProgresoUniversitario,
  crearProgresoDesdeCero,
  SESION_EXPLORADOR_DEFAULT,
  type ProgresoUsuario,
} from "@/lib/auth";
import { obtenerMentor } from "@/lib/economia/mentores";
import { aplicarProgresionNivel, limpiarBoostersExpirados } from "@/lib/economia/motorEconomia";
import {
  crearFieldProgressVacio,
  homologarProgresoA52Campos,
  registrarAvanceEnCampo,
} from "@/lib/fields/homologacion";
import { obtenerPaletaCampo } from "@/lib/fields/paletaCampos";
import { SoundManager } from "@/lib/SoundManager";
import {
  cargarProgresoLocal,
  cargarProgresoLocalSincrono,
  guardarProgresoLocal,
} from "@/lib/storage/localDB";

type TabCampo =
  | "temario"
  | "metodos"
  | "entornos"
  | "aplicaciones"
  | "estandar"
  | "laboratorio";

const NIVELES_META: {
  key: NivelTemarioKey;
  titulo: string;
  subtitulo: string;
  borde: string;
  fondoPastel: string;
}[] = [
  {
    key: "basico",
    titulo: "Nivel 1 · Básico",
    subtitulo: "Fundamentos e intuición operativa",
    borde: "border-[#1B9E5A]",
    fondoPastel: "#F2FBF5",
  },
  {
    key: "intermedio",
    titulo: "Nivel 2 · Intermedio",
    subtitulo: "Técnicas estándar y modelado",
    borde: "border-[#2DC5F4]",
    fondoPastel: "#F1F8FE",
  },
  {
    key: "avanzado",
    titulo: "Nivel 3 · Avanzado",
    subtitulo: "Rigor universitario y teoremas centrales",
    borde: "border-[#D69A3F]",
    fondoPastel: "#FFF8E6",
  },
  {
    key: "frontera",
    titulo: "Nivel 4 · Frontera",
    subtitulo: "Investigación contemporánea y síntesis",
    borde: "border-[#6C4FB3]",
    fondoPastel: "#F7F4FE",
  },
];

const CICLO_UNIVERSITARIO_PASOS = [
  {
    paso: "1. Intuición y Modelo",
    detalle: "Identifica variables, invariantes y el fenómeno geométrico o físico.",
  },
  {
    paso: "2. Deducción Formal",
    detalle: "Deriva la relación desde axiomas y leyes sin saltar pasos algebraicos.",
  },
  {
    paso: "3. Simulación y Código",
    detalle: "Contrasta la solución analítica con experimentos numéricos reproducibles.",
  },
  {
    paso: "4. Transferencia APB",
    detalle: "Aplica el principio a un reto nuevo de ingeniería o ciencia.",
  },
];

function hidratarBaseSincrono(userId: string): ProgresoUsuario {
  const local = cargarProgresoLocalSincrono(userId);
  const base = asegurarProgresoUniversitario(local ?? crearProgresoDesdeCero(userId));
  const fieldsProgress = homologarProgresoA52Campos(base);
  return {
    ...base,
    fieldsProgress,
  };
}

export function CampoDetalleClient({ field }: { field: CurriculumField }) {
  const { usuario, setHudGamificacion } = useAuth();
  const { triggerReward, triggerLevelUp } = useGameFeedback();

  const userIdActivo = usuario?.userId ?? SESION_EXPLORADOR_DEFAULT.userId;

  const [tab, setTab] = useState<TabCampo>("temario");
  const [progreso, setProgreso] = useState<ProgresoUsuario | null>(null);
  const [mensajeFeedback, setMensajeFeedback] = useState<string | null>(null);

  const progresoActivo = useMemo(
    () => progreso ?? hidratarBaseSincrono(userIdActivo),
    [progreso, userIdActivo]
  );

  useEffect(() => {
    let cancelado = false;
    const baseSync = hidratarBaseSincrono(userIdActivo);
    setProgreso(baseSync);

    const sincronizarIDB = async () => {
      const desdeIDB = await cargarProgresoLocal(userIdActivo);
      if (cancelado || !desdeIDB) return;
      const norm = asegurarProgresoUniversitario(desdeIDB);
      const fieldsProgress = homologarProgresoA52Campos(norm);
      setProgreso({
        ...norm,
        fieldsProgress,
      });
    };

    void sincronizarIDB();
    return () => {
      cancelado = true;
    };
  }, [userIdActivo]);

  useEffect(() => {
    const norm = asegurarProgresoUniversitario(progresoActivo);
    const vigentes = limpiarBoostersExpirados(norm.activeBoosters ?? [], Date.now());
    const mult = vigentes.reduce((max, b) => Math.max(max, b.multiplicador), 1);
    setHudGamificacion({
      level: norm.level ?? 1,
      currentXP: norm.currentXP ?? 0,
      xpToNextLevel: norm.xpToNextLevel ?? 110,
      pumaPesos: norm.pumaPesos ?? 0,
      garritasCristal: norm.garritasCristal ?? 0,
      rachaDias: norm.dinamicas?.rachaDias ?? 0,
      activeAvatarId: norm.activeAvatarId ?? "puma-ingeniero",
      multiplicadorActivo: mult,
    });
  }, [progresoActivo, setHudGamificacion]);

  const fieldsProgress = useMemo(
    () => homologarProgresoA52Campos(progresoActivo),
    [progresoActivo]
  );
  const estadoCampo = fieldsProgress[field.id] ?? crearFieldProgressVacio(field.id);

  const exercises = useMemo(() => getAPBExercisesForField(field), [field]);
  const paleta = useMemo(() => obtenerPaletaCampo(field.id), [field.id]);
  const mentor = useMemo(() => obtenerMentor(field.mentorId), [field.mentorId]);
  const { anterior: campoAnterior, siguiente: campoSiguiente } = useMemo(
    () => getAdjacentFields(field.id),
    [field.id]
  );

  const prerrequisitos = useMemo(() => {
    const ids = [...field.prerrequisitosMath, ...(field.prerrequisitosFis ?? [])];
    return ids
      .map((id) => getFieldById(id))
      .filter((item): item is CurriculumField => Boolean(item));
  }, [field.prerrequisitosMath, field.prerrequisitosFis]);

  const desbloqueados = useMemo(() => {
    return field.desbloquea
      .map((id) => getFieldById(id))
      .filter((item): item is CurriculumField => Boolean(item));
  }, [field.desbloquea]);

  const persistirActualizacion = (
    params: Parameters<typeof registrarAvanceEnCampo>[1],
    recompensa: { xp: number; coins: number; crystals: number; etiqueta: string }
  ) => {
    const actual = asegurarProgresoUniversitario(progresoActivo);
    const mapaActual = homologarProgresoA52Campos(actual);
    const res = registrarAvanceEnCampo(mapaActual, params);

    const progNivel = aplicarProgresionNivel({
      level: actual.level ?? 1,
      currentXP: actual.currentXP ?? 0,
      deltaXP: recompensa.xp,
      garritasCristal: (actual.garritasCristal ?? 0) + recompensa.crystals,
    });

    const actualizado: ProgresoUsuario = {
      ...actual,
      xp: actual.xp + recompensa.xp,
      level: progNivel.level,
      currentXP: progNivel.currentXP,
      xpToNextLevel: progNivel.xpToNextLevel,
      pumaPesos: (actual.pumaPesos ?? 0) + recompensa.coins,
      garritasCristal: progNivel.nuevoSaldoGarritas,
      fieldsProgress: res.fieldsProgress,
      ultimoCampoId: field.id,
      updatedAt: new Date().toISOString(),
    };

    setProgreso(actualizado);
    void guardarProgresoLocal(actualizado);

    if (recompensa.xp > 0 || recompensa.coins > 0 || recompensa.crystals > 0) {
      triggerReward({
        xp: recompensa.xp,
        coins: recompensa.coins,
        crystals: recompensa.crystals,
      });
    }

    if (res.subioTresMedallas) {
      SoundManager.playLevelUpFanfare();
      setMensajeFeedback(`Maestría alcanzada en ${field.nombreEs}: 3/3 medallas.`);
    } else if (recompensa.xp > 0) {
      SoundManager.playCorrectArpeggio(estadoCampo.ejerciciosAPBCompletados.length);
      setMensajeFeedback(recompensa.etiqueta);
    } else {
      SoundManager.playPopClick();
    }

    if (progNivel.nivelesSubidos > 0) {
      triggerLevelUp({
        level: progNivel.level,
        crystals: progNivel.garritasGanadasPorNivel,
      });
    }
  };

  const manejarToggleNivel = (nivel: NivelTemarioKey) => {
    const yaEstaba = estadoCampo.nivelesCompletados.includes(nivel);
    persistirActualizacion(
      {
        fieldId: field.id,
        toggleNivel: nivel,
        xpDelta: yaEstaba ? 0 : 20,
      },
      yaEstaba
        ? { xp: 0, coins: 0, crystals: 0, etiqueta: "Nivel desmarcado." }
        : {
            xp: 20,
            coins: 10,
            crystals: 0,
            etiqueta: `Nivel ${nivel} dominado (+20 XP, +10 Puma Pesos).`,
          }
    );
  };

  const manejarCompletarAPB = (apbId: string, nivel: NivelTemarioKey) => {
    const yaCompletado = estadoCampo.ejerciciosAPBCompletados.includes(apbId);
    persistirActualizacion(
      {
        fieldId: field.id,
        apbCompletadoId: apbId,
        apbNivel: nivel,
        xpDelta: yaCompletado ? 5 : 45,
      },
      yaCompletado
        ? {
            xp: 5,
            coins: 5,
            crystals: 0,
            etiqueta: `Repaso APB (${nivel}) completado (+5 XP).`,
          }
        : {
            xp: 45,
            coins: 25,
            crystals: 1,
            etiqueta: `Reto APB (${nivel}) superado (+45 XP, +25 Puma Pesos, +1 Garrita).`,
          }
    );
  };

  const manejarMarcarLaboratorio = () => {
    if (estadoCampo.laboratorioExplorado) {
      SoundManager.playPopClick();
      setMensajeFeedback("Laboratorio ya registrado como explorado.");
      return;
    }
    persistirActualizacion(
      {
        fieldId: field.id,
        marcarLaboratorio: true,
        xpDelta: 30,
      },
      {
        xp: 30,
        coins: 15,
        crystals: 0,
        etiqueta: "Laboratorio interactivo explorado (+30 XP, +15 Puma Pesos).",
      }
    );
  };

  const pctDominio = Math.min(
    100,
    Math.round(
      ((estadoCampo.nivelesCompletados.length +
        estadoCampo.ejerciciosAPBCompletados.length +
        (estadoCampo.laboratorioExplorado ? 1 : 0)) /
        9) *
        100
    )
  );

  return (
    <div className="relative mx-auto max-w-6xl space-y-6 px-4 py-6 sm:py-8">
      <FondoTematico apartado="materia" accentHex={paleta.accent} tintHex={paleta.surfaceTint} />

      {/* Migas de pan y enlace directo al Mapa Maestro */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3.5 py-1.5 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5"
        >
          ← Volver al Mapa de 52 Campos
        </Link>

        <div className="flex flex-wrap items-center gap-2">
          <span
            style={{ backgroundColor: paleta.badgeBg }}
            className="rounded-lg border-2 border-[#123850] px-2.5 py-1 font-mono text-[11px] font-black text-[#123850]"
          >
            {field.disciplina === "matematica" ? "Matemática" : "Física"} · {field.id}
          </span>
          <span
            style={{ backgroundColor: paleta.surfaceTint }}
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#123850] px-2.5 py-1 font-mono text-[11px] font-black text-[#123850]"
          >
            <span
              className="inline-block h-2.5 w-2.5 rounded-full border border-[#123850]"
              style={{ backgroundColor: paleta.accent }}
            />
            {paleta.tonoNombre}
          </span>
          <span className="rounded-lg border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 font-mono text-[11px] font-black text-[#123850]">
            Etapa {field.etapa}: {field.etapaTitulo}
          </span>
          <span className="rounded-lg border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 font-mono text-[11px] font-black text-[#123850]">
            Ruta #{field.idRuta}
          </span>
          {typeof field.idVideo === "number" && (
            <span
              style={{ backgroundColor: paleta.surfaceTint }}
              className="rounded-lg border-2 border-[#123850] px-2.5 py-1 font-mono text-[11px] font-black text-[#123850]"
            >
              Video #{field.idVideo}
            </span>
          )}
        </div>
      </div>

      {/* Cabecera del Campo y Mentor Histórico */}
      <div
        style={
          {
            backgroundColor: paleta.cardBg,
            "--campo-cinta": paleta.badgeBg,
            "--campo-acento": paleta.accent,
            "--campo-pastel": paleta.surfaceTint,
          } as React.CSSProperties
        }
        className="cinta-pastel relative z-10 space-y-5 rounded-3xl border-[3px] border-[#123850] p-5 text-[#123850] shadow-[6px_6px_0px_#123850] sm:p-6"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <h1 className="text-2xl font-black text-[#123850] sm:text-3xl">{field.nombreEs}</h1>
            <p className="font-mono text-xs font-bold text-[#355870]">
              {field.nombreEn} · {paleta.familiaNombre}
            </p>

            {/* Barra de dominio del campo */}
            <div className="max-w-md space-y-1.5 pt-2">
              <div className="flex items-center justify-between font-mono text-xs font-black text-[#123850]">
                <span>Dominio del Campo: {pctDominio}%</span>
                <span>
                  Medallas: {estadoCampo.medallas}/3 · {estadoCampo.xpAcumulado} XP
                </span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={pctDominio}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-3.5 overflow-hidden rounded-full border-2 border-[#123850] bg-[#FEFEFA] p-0.5"
              >
                <div
                  className="barra-rayada-pastel h-full rounded-full transition-all duration-300"
                  style={{ width: `${pctDominio}%` }}
                />
              </div>
            </div>
          </div>

          {/* Mentor histórico asignado */}
          <div
            style={{ backgroundColor: paleta.surfaceTint }}
            className="flex items-center gap-3 rounded-2xl border-2 border-[#123850] p-3.5 shadow-[3px_3px_0px_#123850] lg:max-w-sm"
          >
            <div className="shrink-0 rounded-full border-2 border-[#123850] bg-[#FEFEFA] p-0.5">
              <RetratoMentorSVG mentorId={mentor.id} size={48} />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-black uppercase text-[#355870]">
                Mentor del Campo
              </p>
              <p className="truncate text-sm font-black text-[#123850]">{mentor.nombre}</p>
              <p className="text-[11px] font-medium text-[#355870]">{mentor.fraseGuia}</p>
            </div>
          </div>
        </div>

        {/* Píldoras de Prerrequisitos y Desbloqueados */}
        <div className="grid grid-cols-1 gap-3 border-t-2 border-dashed border-[#123850]/25 pt-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] font-black uppercase text-[#355870]">
              Prerrequisitos en el DAG ({prerrequisitos.length})
            </p>
            {prerrequisitos.length === 0 ? (
              <p className="font-mono text-xs font-bold text-[#1B9E5A]">
                Campo raíz: sin prerrequisitos previos ✓
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {prerrequisitos.map((pre) => {
                  const prePal = obtenerPaletaCampo(pre.id);
                  return (
                    <Link
                      key={pre.id}
                      href={`/campo/${pre.slug}`}
                      style={{ backgroundColor: prePal.surfaceTint }}
                      className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#123850] px-2.5 py-1 font-mono text-[11px] font-black text-[#123850] transition-transform hover:-translate-y-0.5"
                    >
                      <span
                        className="inline-block h-2 w-2 rounded-full border border-[#123850]"
                        style={{ backgroundColor: prePal.accent }}
                      />
                      <span>{pre.id}</span>
                      <span>·</span>
                      <span>{pre.nombreEs}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="space-y-1.5">
            <p className="font-mono text-[11px] font-black uppercase text-[#355870]">
              Campos que desbloquea ({desbloqueados.length})
            </p>
            {desbloqueados.length === 0 ? (
              <p className="font-mono text-xs font-bold text-[#355870]">
                Campo terminal de síntesis y frontera.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {desbloqueados.map((des) => {
                  const desPal = obtenerPaletaCampo(des.id);
                  return (
                    <Link
                      key={des.id}
                      href={`/campo/${des.slug}`}
                      style={{ backgroundColor: desPal.surfaceTint }}
                      className="inline-flex items-center gap-1.5 rounded-lg border-2 border-[#123850] px-2.5 py-1 font-mono text-[11px] font-black text-[#123850] transition-transform hover:-translate-y-0.5"
                    >
                      <span
                        className="inline-block h-2 w-2 rounded-full border border-[#123850]"
                        style={{ backgroundColor: desPal.accent }}
                      />
                      <span>{des.id}</span>
                      <span>·</span>
                      <span>{des.nombreEs}</span>
                      <span>→</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {mensajeFeedback && (
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#123850] bg-[#D69A3F] px-4 py-2.5 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850]">
          <span>{mensajeFeedback}</span>
          <button
            type="button"
            onClick={() => setMensajeFeedback(null)}
            className="cursor-pointer rounded-lg border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-0.5 text-[11px] font-black text-[#123850]"
          >
            ×
          </button>
        </div>
      )}

      {/* 6 Pestañas Modulares */}
      <nav
        aria-label="Secciones del campo"
        className="relative z-10 flex flex-wrap gap-2"
      >
        {(
          [
            { id: "temario", label: "1. Temario 4 Niveles", icono: "mision" },
            { id: "metodos", label: "2. Métodos y Demostraciones", icono: "idea" },
            { id: "entornos", label: "3. Entornos de Resolución", icono: "herramienta" },
            { id: "aplicaciones", label: "4. Aplicaciones", icono: "rayo" },
            { id: "estandar", label: "5. Estándar y Bibliografía", icono: "enlace" },
            { id: "laboratorio", label: "6. Laboratorio Interactivo", icono: "play" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              SoundManager.playPopClick();
              setTab(item.id);
            }}
            aria-pressed={tab === item.id}
            style={{ backgroundColor: tab === item.id ? paleta.badgeBg : "#FEFEFA" }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] px-3.5 py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5"
          >
            <IconoDoodle nombre={item.icono} size={14} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* PESTAÑA 1: TEMARIO 4 NIVELES + CICLO UNIVERSITARIO + APB */}
      {tab === "temario" && (
        <div className="relative z-10 space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {NIVELES_META.map((niv) => {
              const items = field.temario[niv.key];
              const dominado = estadoCampo.nivelesCompletados.includes(niv.key);

              return (
                <div
                  key={niv.key}
                  style={{ backgroundColor: niv.fondoPastel }}
                  className={`flex flex-col justify-between gap-4 rounded-2xl border-[2.5px] border-[#123850] border-l-8 ${niv.borde} p-5 text-[#123850] shadow-[4px_4px_0px_#123850]`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="text-base font-black text-[#123850]">{niv.titulo}</h2>
                        <p className="font-mono text-[11px] font-bold text-[#355870]">
                          {niv.subtitulo}
                        </p>
                      </div>
                      <span
                        className={`rounded-lg border-2 border-[#123850] px-2 py-0.5 font-mono text-[10px] font-black ${
                          dominado
                            ? "bg-[#1B9E5A] text-[#FEFEFA]"
                            : "bg-[#FEFEFA] text-[#123850]"
                        }`}
                      >
                        {dominado ? "Dominado ✓" : "Pendiente"}
                      </span>
                    </div>

                    <ul className="space-y-1.5 text-sm text-[#123850]">
                      {items.map((tema, i) => (
                        <li key={`${niv.key}-${i}`} className="flex items-start gap-2">
                          <span className="mt-1 font-mono text-xs font-black text-[#D69A3F]">
                            →
                          </span>
                          <span>
                            <MathText text={tema} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => manejarToggleNivel(niv.key)}
                    aria-pressed={dominado}
                    className={`w-full cursor-pointer rounded-xl border-2 border-[#123850] py-2 font-mono text-xs font-black shadow-[2px_2px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 ${
                      dominado
                        ? "bg-[#1B9E5A] text-[#FEFEFA]"
                        : "bg-[#D69A3F] text-[#123850]"
                    }`}
                  >
                    {dominado ? "Nivel marcado como dominado ✓" : "Marcar nivel como dominado"}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Ciclo Universitario en 4 Pasos */}
          <SketchCard variant="principal" className="space-y-3 p-5">
            <h2 className="inline-flex items-center gap-2 text-base font-black text-[#123850]">
              <IconoDoodle nombre="estrella" size={16} />
              <span>Ciclo Universitario de Estudio en 4 Pasos</span>
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CICLO_UNIVERSITARIO_PASOS.map((c) => (
                <div
                  key={c.paso}
                  className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] p-3"
                >
                  <p className="font-mono text-xs font-black text-[#123850]">{c.paso}</p>
                  <p className="mt-1 text-xs font-medium text-[#355870]">{c.detalle}</p>
                </div>
              ))}
            </div>
          </SketchCard>

          {/* Módulos APB */}
          <APBExerciseModule
            field={field}
            exercises={exercises}
            completedIds={estadoCampo.ejerciciosAPBCompletados}
            onCompleteExercise={manejarCompletarAPB}
          />
        </div>
      )}

      {/* PESTAÑA 2: MÉTODOS Y DEMOSTRACIONES */}
      {tab === "metodos" && (
        <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {field.metodosClave.map((metodo, idx) => (
            <SketchCard key={`${metodo.nombre}-${idx}`} variant="principal" className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-black text-[#123850]">{metodo.nombre}</h2>
                <span className="rounded-lg border-2 border-[#123850] bg-[#D69A3F] px-2 py-0.5 font-mono text-[10px] font-black text-[#123850]">
                  Método #{idx + 1}
                </span>
              </div>
              <div className="overflow-x-auto rounded-xl border-2 border-dashed border-[#123850]/35 bg-[#FEFEFA] p-3 text-center">
                <MathFormula tex={metodo.ecuacionLatex} display />
              </div>
              <p className="text-sm leading-relaxed text-[#123850]">
                <MathText text={metodo.descripcion} />
              </p>
            </SketchCard>
          ))}
        </div>
      )}

      {/* PESTAÑA 3: ENTORNOS DE RESOLUCIÓN */}
      {tab === "entornos" && (
        <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {(
            [
              {
                key: "analitico",
                titulo: "Entorno Analítico",
                texto: field.entornos.analitico,
                acento: "bg-[#D69A3F]/20",
              },
              {
                key: "computacional",
                titulo: "Entorno Computacional",
                texto: field.entornos.computacional,
                acento: "bg-[#2DC5F4]/20",
              },
              {
                key: "visual",
                titulo: "Entorno Visual y Geométrico",
                texto: field.entornos.visual,
                acento: "bg-[#1B9E5A]/15",
              },
              ...(field.entornos.formal
                ? [
                    {
                      key: "formal",
                      titulo: "Entorno Axiomático / Formal",
                      texto: field.entornos.formal,
                      acento: "bg-[#123850]/10",
                    },
                  ]
                : []),
            ] as const
          ).map((ent) => (
            <SketchCard key={ent.key} variant="subtarjeta" className={`space-y-2 p-5 ${ent.acento}`}>
              <h2 className="text-base font-black text-[#123850]">{ent.titulo}</h2>
              <p className="text-sm leading-relaxed text-[#123850]">
                <MathText text={ent.texto} />
              </p>
            </SketchCard>
          ))}
        </div>
      )}

      {/* PESTAÑA 4: APLICACIONES */}
      {tab === "aplicaciones" && (
        <SketchCard variant="principal" className="relative z-10 space-y-4 p-5 sm:p-6">
          <h2 className="inline-flex items-center gap-2 text-lg font-black text-[#123850]">
            <IconoDoodle nombre="rayo" size={18} />
            <span>Aplicaciones en Ciencia, Ingeniería y Frontera</span>
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {field.aplicaciones.map((app, i) => (
              <div
                key={`app-${i}`}
                className="flex items-start gap-2.5 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] p-3.5 shadow-[2px_2px_0px_#123850]"
              >
                <span className="rounded border border-[#123850] bg-[#D69A3F] px-1.5 py-0.5 font-mono text-[10px] font-black text-[#123850]">
                  {i + 1}
                </span>
                <p className="text-sm font-medium text-[#123850]">
                  <MathText text={app} />
                </p>
              </div>
            ))}
          </div>
        </SketchCard>
      )}

      {/* PESTAÑA 5: ESTÁNDAR UNIVERSITARIO Y BIBLIOGRAFÍA */}
      {tab === "estandar" && (
        <div className="relative z-10 space-y-4">
          <SketchCard variant="principal" className="space-y-4 p-5 sm:p-6">
            <h2 className="text-lg font-black text-[#123850]">
              Estándar Universitario Internacional
            </h2>
            <div className="flex flex-wrap gap-2">
              {field.referentesUniversitarios.map((ref, i) => (
                <span
                  key={`ref-${i}`}
                  className="rounded-lg border-2 border-[#123850] bg-[#D69A3F]/20 px-3 py-1 font-mono text-xs font-black text-[#123850]"
                >
                  {ref}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {field.enlacesUniversitarios.map((enlace, i) => (
                <a
                  key={`link-${i}`}
                  href={enlace.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col justify-between gap-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] p-3.5 shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5"
                >
                  <span className="font-mono text-[11px] font-black uppercase text-[#355870]">
                    {enlace.institucion}
                  </span>
                  <span className="text-sm font-black text-[#123850]">
                    {enlace.curso} →
                  </span>
                </a>
              ))}
            </div>
          </SketchCard>

          <SketchCard variant="subtarjeta" className="space-y-3 p-5">
            <h3 className="text-base font-black text-[#123850]">Bibliografía de Referencia</h3>
            <ul className="space-y-2 text-sm text-[#123850]">
              {field.bibliografia.map((libro, i) => (
                <li
                  key={`bib-${i}`}
                  className="flex items-start gap-2 rounded-lg border border-[#123850]/25 bg-[#FEFEFA] px-3 py-2"
                >
                  <span className="font-mono text-xs font-black text-[#355870]">[{i + 1}]</span>
                  <span>{libro}</span>
                </li>
              ))}
            </ul>
          </SketchCard>
        </div>
      )}

      {/* PESTAÑA 6: LABORATORIO INTERACTIVO + APB */}
      {tab === "laboratorio" && (
        <div className="relative z-10 space-y-6">
          <FieldInteractiveLab
            field={field}
            explorado={estadoCampo.laboratorioExplorado}
            onMarcarExplorado={manejarMarcarLaboratorio}
          />
          <APBExerciseModule
            field={field}
            exercises={exercises}
            completedIds={estadoCampo.ejerciciosAPBCompletados}
            onCompleteExercise={manejarCompletarAPB}
          />
        </div>
      )}

      {/* Navegación entre campos adyacentes en la ruta */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t-2 border-dashed border-[#123850]/30 pt-5">
        {campoAnterior ? (
          <Link
            href={`/campo/${campoAnterior.slug}`}
            style={{ backgroundColor: obtenerPaletaCampo(campoAnterior.id).cardBg }}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#123850] px-4 py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5"
          >
            ← Campo Anterior en la Ruta ({campoAnterior.id}: {campoAnterior.nombreEs})
          </Link>
        ) : (
          <span className="font-mono text-xs font-bold text-[#355870]">
            Inicio de la ruta de {field.disciplina === "matematica" ? "Matemática" : "Física"}
          </span>
        )}

        {campoSiguiente ? (
          <Link
            href={`/campo/${campoSiguiente.slug}`}
            style={{ backgroundColor: obtenerPaletaCampo(campoSiguiente.id).badgeBg }}
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#123850] px-4 py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5"
          >
            Siguiente Campo en la Ruta ({campoSiguiente.id}: {campoSiguiente.nombreEs}) →
          </Link>
        ) : (
          <span className="font-mono text-xs font-bold text-[#1B9E5A]">
            Final de la ruta de {field.disciplina === "matematica" ? "Matemática" : "Física"} ✓
          </span>
        )}
      </div>
    </div>
  );
}
