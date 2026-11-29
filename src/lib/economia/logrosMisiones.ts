import type { EstadisticasGamificacion, SubjectProgressResumen } from "./motorEconomia";
import type { MateriaId } from "@/lib/curriculum/types";

export type CategoriaLogro = "prueba_nodo" | "diaria_semanal" | "progresion_global";

export interface DefinicionLogroMision {
  id: string;
  categoria: CategoriaLogro;
  titulo: string;
  descripcion: string;
  meta: number;
  recompensaPumaPesos: number;
  recompensaGarritas: number;
  medallaInsignia?: string;
}

export interface AchievementProgressState {
  id: string;
  progress: number;
  target: number;
  completed: boolean;
  claimed: boolean;
  periodKey?: string;
}

export const CATALOGO_LOGROS_MISIONES: DefinicionLogroMision[] = [
  // 1. Logros por Prueba y Nodo
  {
    id: "primera-sangre-exacta",
    categoria: "prueba_nodo",
    titulo: "Primera Sangre Exacta",
    descripcion: "Completa tu primer nodo sin errores.",
    meta: 1,
    recompensaPumaPesos: 25,
    recompensaGarritas: 0,
  },
  {
    id: "perfeccionista-bloque",
    categoria: "prueba_nodo",
    titulo: "Perfeccionista de Bloque",
    descripcion: "Obtén 3/3 medallas en todos los nodos de un bloque.",
    meta: 1,
    recompensaPumaPesos: 100,
    recompensaGarritas: 1,
  },
  {
    id: "velocista-analitico",
    categoria: "prueba_nodo",
    titulo: "Velocista Analítico",
    descripcion: "Resuelve una prueba en menos de 60 segundos con 100% de precisión.",
    meta: 1,
    recompensaPumaPesos: 40,
    recompensaGarritas: 0,
  },
  {
    id: "conquistador-materia",
    categoria: "prueba_nodo",
    titulo: "Conquistador de Materia",
    descripcion: "Completa el 100% de una materia completa.",
    meta: 1,
    recompensaPumaPesos: 0,
    recompensaGarritas: 5,
    medallaInsignia: "Insignia de Maestría Curricular",
  },

  // 2. Tareas Diarias y Semanales
  {
    id: "diaria-3-nodos",
    categoria: "diaria_semanal",
    titulo: "Meta Diaria: 3 Nodos",
    descripcion: "Completa 3 nodos aprobados hoy.",
    meta: 3,
    recompensaPumaPesos: 30,
    recompensaGarritas: 0,
  },
  {
    id: "diaria-150-xp",
    categoria: "diaria_semanal",
    titulo: "Impulso Diario: 150 XP",
    descripcion: "Gana 150 XP acumulados en un mismo día.",
    meta: 150,
    recompensaPumaPesos: 50,
    recompensaGarritas: 0,
  },
  {
    id: "semanal-practica-mentor",
    categoria: "diaria_semanal",
    titulo: "Reto Semanal con Mentor",
    descripcion: "Completa 1 práctica especial con tu Avatar Mentor.",
    meta: 1,
    recompensaPumaPesos: 0,
    recompensaGarritas: 1,
  },

  // 3. Logros de Progresión Global (Hitos de Nivel)
  {
    id: "nivel-10",
    categoria: "progresion_global",
    titulo: "Hito Nivel 10",
    descripcion: "Alcanza el nivel 10 en la plataforma.",
    meta: 10,
    recompensaPumaPesos: 80,
    recompensaGarritas: 1,
  },
  {
    id: "nivel-50",
    categoria: "progresion_global",
    titulo: "Hito Nivel 50",
    descripcion: "Alcanza el nivel 50 en la plataforma.",
    meta: 50,
    recompensaPumaPesos: 150,
    recompensaGarritas: 2,
  },
  {
    id: "nivel-100",
    categoria: "progresion_global",
    titulo: "Centenario de Ingeniería (Nv. 100)",
    descripcion: "Alcanza el nivel 100.",
    meta: 100,
    recompensaPumaPesos: 250,
    recompensaGarritas: 3,
  },
  {
    id: "nivel-500",
    categoria: "progresion_global",
    titulo: "Arquitecto de Sistemas (Nv. 500)",
    descripcion: "Alcanza el nivel 500.",
    meta: 500,
    recompensaPumaPesos: 500,
    recompensaGarritas: 5,
  },
  {
    id: "nivel-1000",
    categoria: "progresion_global",
    titulo: "Milenio Analítico (Nv. 1,000)",
    descripcion: "Alcanza el nivel 1,000.",
    meta: 1000,
    recompensaPumaPesos: 1000,
    recompensaGarritas: 10,
  },
  {
    id: "nivel-5000",
    categoria: "progresion_global",
    titulo: "Sabio Politécnico (Nv. 5,000)",
    descripcion: "Alcanza el nivel 5,000.",
    meta: 5000,
    recompensaPumaPesos: 2500,
    recompensaGarritas: 25,
  },
  {
    id: "nivel-9999",
    categoria: "progresion_global",
    titulo: "Cúspide Suprema (Nv. 9,999)",
    descripcion: "Alcanza el nivel máximo 9,999.",
    meta: 9999,
    recompensaPumaPesos: 5000,
    recompensaGarritas: 50,
  },
];

export function obtenerClaveSemanaISO(fechaYYYYMMDD: string): string {
  if (!fechaYYYYMMDD) return "";
  const d = new Date(`${fechaYYYYMMDD}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return fechaYYYYMMDD;
  const dia = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dia);
  const inicioAnio = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const numSemana = Math.ceil(((d.getTime() - inicioAnio.getTime()) / 86400000 + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(numSemana).padStart(2, "0")}`;
}

export function evaluarYActualizarLogros(params: {
  actuales: AchievementProgressState[];
  level: number;
  stats: EstadisticasGamificacion;
  subjectsProgress: Partial<Record<MateriaId, SubjectProgressResumen>>;
  hoyISO: string;
}): AchievementProgressState[] {
  const { actuales, level, stats, subjectsProgress, hoyISO } = params;
  const semanaISO = stats.semanaActividadISO || obtenerClaveSemanaISO(hoyISO);
  const previosMap = new Map<string, AchievementProgressState>(
    actuales.map((a) => [a.id, a])
  );

  const bloquesPerfectosCount = Object.values(stats.bloquesPerfectosPremiados || {}).filter(Boolean).length;
  const materiasCompletasCount = Object.values(subjectsProgress).filter(
    (s) => s && s.status === "Completado"
  ).length;

  return CATALOGO_LOGROS_MISIONES.map((def) => {
    const prev = previosMap.get(def.id);
    const periodKey =
      def.id === "diaria-3-nodos" || def.id === "diaria-150-xp"
        ? hoyISO
        : def.id === "semanal-practica-mentor"
          ? semanaISO
          : undefined;

    // Reiniciar tareas periódicas si cambió el día o la semana
    const mismoPeriodo = !periodKey || prev?.periodKey === periodKey;
    const claimedPrevio = mismoPeriodo ? Boolean(prev?.claimed) : false;

    let rawProgress = 0;
    if (def.id === "primera-sangre-exacta") rawProgress = stats.nodosSinErroresTotal;
    else if (def.id === "perfeccionista-bloque") rawProgress = bloquesPerfectosCount;
    else if (def.id === "velocista-analitico") rawProgress = stats.nodosVelocistaTotal;
    else if (def.id === "conquistador-materia") rawProgress = materiasCompletasCount;
    else if (def.id === "diaria-3-nodos") {
      rawProgress = stats.fechaActividadDiariaISO === hoyISO ? stats.nodosCompletadosHoy : 0;
    } else if (def.id === "diaria-150-xp") {
      rawProgress = stats.fechaActividadDiariaISO === hoyISO ? stats.xpGanadoHoy : 0;
    } else if (def.id === "semanal-practica-mentor") {
      rawProgress = stats.semanaActividadISO === semanaISO ? stats.practicasMentorSemana : 0;
    } else if (def.id.startsWith("nivel-")) {
      rawProgress = level;
    }

    const progress = Math.min(def.meta, Math.max(0, Math.floor(rawProgress)));
    const completed = progress >= def.meta;

    return {
      id: def.id,
      progress,
      target: def.meta,
      completed,
      claimed: claimedPrevio,
      ...(periodKey ? { periodKey } : {}),
    };
  });
}

export function reclamarLogro(params: {
  achievementId: string;
  achievements: AchievementProgressState[];
  pumaPesos: number;
  garritasCristal: number;
}): {
  ok: boolean;
  mensaje: string;
  achievements: AchievementProgressState[];
  pumaPesos: number;
  garritasCristal: number;
  recompensaPumaPesos: number;
  recompensaGarritas: number;
} {
  const def = CATALOGO_LOGROS_MISIONES.find((d) => d.id === params.achievementId);
  const estado = params.achievements.find((a) => a.id === params.achievementId);

  if (!def || !estado) {
    return {
      ok: false,
      mensaje: "Logro no encontrado.",
      achievements: params.achievements,
      pumaPesos: params.pumaPesos,
      garritasCristal: params.garritasCristal,
      recompensaPumaPesos: 0,
      recompensaGarritas: 0,
    };
  }

  if (!estado.completed) {
    return {
      ok: false,
      mensaje: "Aún no completas la meta de este logro.",
      achievements: params.achievements,
      pumaPesos: params.pumaPesos,
      garritasCristal: params.garritasCristal,
      recompensaPumaPesos: 0,
      recompensaGarritas: 0,
    };
  }

  if (estado.claimed) {
    return {
      ok: false,
      mensaje: "Esta recompensa ya fue reclamada.",
      achievements: params.achievements,
      pumaPesos: params.pumaPesos,
      garritasCristal: params.garritasCristal,
      recompensaPumaPesos: 0,
      recompensaGarritas: 0,
    };
  }

  const achievements = params.achievements.map((a) =>
    a.id === params.achievementId ? { ...a, claimed: true } : a
  );

  return {
    ok: true,
    mensaje: `Recompensa reclamada: ${def.titulo}`,
    achievements,
    pumaPesos: params.pumaPesos + def.recompensaPumaPesos,
    garritasCristal: params.garritasCristal + def.recompensaGarritas,
    recompensaPumaPesos: def.recompensaPumaPesos,
    recompensaGarritas: def.recompensaGarritas,
  };
}
