import { CATALOGO_15_MATERIAS } from "@/lib/curriculum/catalogo12Materias";
import type { ArcoNarrativo } from "@/lib/curriculum/generadorNodos";
import {
  CONFIG_TUTOR_VACIA,
  type ConfigCurricularTutor,
  type MateriaId,
} from "@/lib/curriculum/types";
import { resumirMedallasMateria, type MapaProgresoNodos } from "@/lib/progreso/reglasMedallas";

export const MIN_NIVEL_JUGADOR = 1;
export const MAX_NIVEL_JUGADOR = 9999;
export const TASA_PUMA_POR_GARRITA = 50;
export const MAX_CONVERSIONES_GARRITA_DIA = 2;

export interface ActiveBooster {
  id: string;
  tipo: "doble_xp_15m" | "sesion_50_pct";
  etiqueta: string;
  multiplicador: number;
  expiresAt?: string;
  remainingUses?: number;
}

export interface SubjectProgressResumen {
  materiaId: MateriaId;
  ordenDificultad: number;
  unlocked: boolean;
  status: "Desbloqueado" | "En curso" | "Completado";
  completedNodes: number;
  totalNodes: number;
  medalsObtained: number;
  maxMedals: number;
  progressPercent: number;
}

export interface EstadisticasGamificacion {
  nodosSinErroresTotal: number;
  nodosVelocistaTotal: number;
  xpGanadoHoy: number;
  nodosCompletadosHoy: number;
  fechaActividadDiariaISO: string;
  practicasMentorSemana: number;
  semanaActividadISO: string;
  conversionesGarritaHoy: number;
  bloquesPerfectosPremiados: Record<string, boolean>;
  pistasGratis: number;
  cosmeticosDesbloqueados: string[];
}

export function crearEstadisticasDesdeCero(hoyISO = ""): EstadisticasGamificacion {
  return {
    nodosSinErroresTotal: 0,
    nodosVelocistaTotal: 0,
    xpGanadoHoy: 0,
    nodosCompletadosHoy: 0,
    fechaActividadDiariaISO: hoyISO,
    practicasMentorSemana: 0,
    semanaActividadISO: "",
    conversionesGarritaHoy: 0,
    bloquesPerfectosPremiados: {},
    pistasGratis: 0,
    cosmeticosDesbloqueados: [],
  };
}

export function xpRequeridoNivel(nivel: number): number {
  const n = Math.max(MIN_NIVEL_JUGADOR, Math.min(MAX_NIVEL_JUGADOR, Math.floor(nivel)));
  return 100 + 10 * n;
}

export function calcularNivelDesdeXPInicial(xpTotal: number): {
  level: number;
  currentXP: number;
  xpToNextLevel: number;
} {
  let level = MIN_NIVEL_JUGADOR;
  let restante = Math.max(0, Math.floor(xpTotal));
  while (level < MAX_NIVEL_JUGADOR) {
    const req = xpRequeridoNivel(level);
    if (restante < req) {
      return { level, currentXP: restante, xpToNextLevel: req };
    }
    restante -= req;
    level += 1;
  }
  return {
    level: MAX_NIVEL_JUGADOR,
    currentXP: restante,
    xpToNextLevel: xpRequeridoNivel(MAX_NIVEL_JUGADOR),
  };
}

export function calcularXPBaseNodo(params: {
  aprobado: boolean;
  modo: "normal" | "dificil";
  arco?: ArcoNarrativo;
  esCofreCierreTema?: boolean;
  esRepaso?: boolean;
}): number {
  const { aprobado, modo, arco, esCofreCierreTema, esRepaso } = params;
  if (!aprobado) return 0;
  if (modo === "dificil" || esCofreCierreTema) return 100;
  if (esRepaso || arco === "semilla") return 10;
  if (arco === "condicion" || arco === "boss") return 50;
  return 20;
}

export function calcularPumaPesosNodo(params: {
  aprobado: boolean;
  medallasGanadas: number;
  modo: "normal" | "dificil";
  esCofreCierreTema?: boolean;
  nuevaRachaHoy?: boolean;
}): number {
  const { aprobado, medallasGanadas, modo, esCofreCierreTema, nuevaRachaHoy } = params;
  if (!aprobado) return 0;
  const base =
    modo === "dificil" || esCofreCierreTema
      ? 60
      : medallasGanadas >= 3
        ? 40
        : medallasGanadas === 2
          ? 25
          : 15;
  return base + (nuevaRachaHoy ? 20 : 0);
}

export function limpiarBoostersExpirados(
  boosters: ActiveBooster[] = [],
  ahoraMs: number
): ActiveBooster[] {
  return boosters.filter((b) => {
    if (b.expiresAt) {
      const exp = new Date(b.expiresAt).getTime();
      if (!Number.isFinite(exp) || exp <= ahoraMs) return false;
    }
    if (typeof b.remainingUses === "number" && b.remainingUses <= 0) {
      return false;
    }
    return true;
  });
}

export function consumirMultiplicadorXP(
  boosters: ActiveBooster[] = [],
  ahoraMs: number,
  bonoMentorExtra = 0
): { multiplicadorTotal: number; boostersActualizados: ActiveBooster[] } {
  const vigentes = limpiarBoostersExpirados(boosters, ahoraMs);
  let mejorBooster = 1;
  let usoConsumido = false;

  const boostersActualizados: ActiveBooster[] = [];
  for (const b of vigentes) {
    if (b.multiplicador > mejorBooster) {
      mejorBooster = b.multiplicador;
    }
    if (!usoConsumido && b.tipo === "sesion_50_pct" && typeof b.remainingUses === "number") {
      usoConsumido = true;
      const sigUsos = b.remainingUses - 1;
      if (sigUsos > 0) {
        boostersActualizados.push({ ...b, remainingUses: sigUsos });
      }
    } else {
      boostersActualizados.push(b);
    }
  }

  const multiplicadorTotal = Number((mejorBooster * (1 + Math.max(0, bonoMentorExtra))).toFixed(2));
  return { multiplicadorTotal, boostersActualizados };
}

export function aplicarProgresionNivel(params: {
  level: number;
  currentXP: number;
  deltaXP: number;
  garritasCristal: number;
}): {
  level: number;
  currentXP: number;
  xpToNextLevel: number;
  nivelesSubidos: number;
  garritasGanadasPorNivel: number;
  nuevoSaldoGarritas: number;
} {
  let level = Math.max(MIN_NIVEL_JUGADOR, Math.min(MAX_NIVEL_JUGADOR, Math.floor(params.level || 1)));
  let currentXP = Math.max(0, Math.floor(params.currentXP || 0)) + Math.max(0, Math.floor(params.deltaXP || 0));
  let nivelesSubidos = 0;

  while (level < MAX_NIVEL_JUGADOR) {
    const req = xpRequeridoNivel(level);
    if (currentXP < req) break;
    currentXP -= req;
    level += 1;
    nivelesSubidos += 1;
  }

  if (level >= MAX_NIVEL_JUGADOR) {
    level = MAX_NIVEL_JUGADOR;
  }

  const garritasGanadasPorNivel = nivelesSubidos;
  const nuevoSaldoGarritas = Math.max(0, Math.floor(params.garritasCristal || 0)) + garritasGanadasPorNivel;

  return {
    level,
    currentXP,
    xpToNextLevel: xpRequeridoNivel(level),
    nivelesSubidos,
    garritasGanadasPorNivel,
    nuevoSaldoGarritas,
  };
}

export function calcularSubjectsProgress(
  mapaNodos: MapaProgresoNodos,
  configTutor: ConfigCurricularTutor = CONFIG_TUTOR_VACIA
): Partial<Record<MateriaId, SubjectProgressResumen>> {
  const resultado: Partial<Record<MateriaId, SubjectProgressResumen>> = {};

  for (const materia of CATALOGO_15_MATERIAS) {
    const r = resumirMedallasMateria(materia, mapaNodos, configTutor);
    const pct =
      r.totalNodos > 0 ? Math.min(100, Math.round((r.nodosCompletados / r.totalNodos) * 100)) : 0;
    const status: SubjectProgressResumen["status"] =
      r.totalNodos > 0 && r.nodosCompletados >= r.totalNodos
        ? "Completado"
        : r.nodosCompletados > 0
          ? "En curso"
          : "Desbloqueado";

    resultado[materia.id] = {
      materiaId: materia.id,
      ordenDificultad: materia.orden,
      unlocked: true,
      status,
      completedNodes: r.nodosCompletados,
      totalNodes: r.totalNodos,
      medalsObtained: r.medallasObtenidas,
      maxMedals: r.maxMedallas,
      progressPercent: pct,
    };
  }

  return resultado;
}

export type ItemTiendaId =
  | "recargar_vidas"
  | "asegurar_racha"
  | "vale_pista"
  | "sello_dorado"
  | "convertir_garrita"
  | "booster_doble_xp_15m"
  | "booster_sesion_50";

export interface ItemTiendaConfig {
  id: ItemTiendaId;
  nombre: string;
  descripcion: string;
  moneda: "puma_pesos" | "garritas";
  costo: number;
}

export const CATALOGO_TIENDA: ItemTiendaConfig[] = [
  {
    id: "recargar_vidas",
    nombre: "Recargar 5 Vidas",
    descripcion: "Restaura tu barra completa de 5 vidas para seguir avanzando.",
    moneda: "puma_pesos",
    costo: 30,
  },
  {
    id: "asegurar_racha",
    nombre: "Restaurar / Asegurar Racha",
    descripcion: "Protege o reactiva +1 día en tu racha de estudio.",
    moneda: "puma_pesos",
    costo: 45,
  },
  {
    id: "vale_pista",
    nombre: "Vale de Pista Táctica",
    descripcion: "Permite abrir pistas en un nodo sin perder medallas.",
    moneda: "puma_pesos",
    costo: 20,
  },
  {
    id: "sello_dorado",
    nombre: "Sello Dorado de Cuaderno",
    descripcion: "Cosmético distintivo para tu perfil de ingeniería.",
    moneda: "puma_pesos",
    costo: 80,
  },
  {
    id: "convertir_garrita",
    nombre: "Canjear 1 Garrita de Cristal",
    descripcion: "Equivalencia oficial: 50 Puma Pesos = 1 Garrita (máx. 2 por día).",
    moneda: "puma_pesos",
    costo: TASA_PUMA_POR_GARRITA,
  },
  {
    id: "booster_doble_xp_15m",
    nombre: "Doble XP (15 minutos)",
    descripcion: "Multiplica por 2x toda la XP obtenida durante 15 minutos.",
    moneda: "garritas",
    costo: 2,
  },
  {
    id: "booster_sesion_50",
    nombre: "+50% XP (Siguiente Sesión)",
    descripcion: "Aumenta +50% la XP al completar tu próximo nodo.",
    moneda: "garritas",
    costo: 1,
  },
];

export function ejecutarCompraTienda(params: {
  itemId: ItemTiendaId;
  pumaPesos: number;
  garritasCristal: number;
  vidas: number;
  rachaDias: number;
  activeBoosters: ActiveBooster[];
  stats: EstadisticasGamificacion;
  ahoraMs: number;
}): {
  ok: boolean;
  mensaje: string;
  pumaPesos: number;
  garritasCristal: number;
  vidas: number;
  rachaDias: number;
  activeBoosters: ActiveBooster[];
  stats: EstadisticasGamificacion;
} {
  const item = CATALOGO_TIENDA.find((i) => i.id === params.itemId);
  if (!item) {
    return {
      ok: false,
      mensaje: "Artículo no encontrado en la tienda.",
      pumaPesos: params.pumaPesos,
      garritasCristal: params.garritasCristal,
      vidas: params.vidas,
      rachaDias: params.rachaDias,
      activeBoosters: params.activeBoosters,
      stats: params.stats,
    };
  }

  let { pumaPesos, garritasCristal, vidas, rachaDias } = params;
  const activeBoosters = limpiarBoostersExpirados(params.activeBoosters, params.ahoraMs);
  const stats = { ...params.stats };

  if (item.moneda === "puma_pesos") {
    if (pumaPesos < item.costo) {
      return {
        ok: false,
        mensaje: `Necesitas ${item.costo} Puma Pesos para comprar "${item.nombre}".`,
        pumaPesos,
        garritasCristal,
        vidas,
        rachaDias,
        activeBoosters,
        stats,
      };
    }
    if (item.id === "convertir_garrita" && stats.conversionesGarritaHoy >= MAX_CONVERSIONES_GARRITA_DIA) {
      return {
        ok: false,
        mensaje: `Alcanzaste el límite diario de ${MAX_CONVERSIONES_GARRITA_DIA} conversiones a Garritas.`,
        pumaPesos,
        garritasCristal,
        vidas,
        rachaDias,
        activeBoosters,
        stats,
      };
    }
    if (item.id === "sello_dorado" && stats.cosmeticosDesbloqueados.includes("sello_dorado")) {
      return {
        ok: false,
        mensaje: "Ya desbloqueaste el Sello Dorado de Cuaderno.",
        pumaPesos,
        garritasCristal,
        vidas,
        rachaDias,
        activeBoosters,
        stats,
      };
    }

    pumaPesos -= item.costo;
    if (item.id === "recargar_vidas") vidas = 5;
    else if (item.id === "asegurar_racha") rachaDias = Math.max(1, rachaDias + 1);
    else if (item.id === "vale_pista") stats.pistasGratis = (stats.pistasGratis || 0) + 1;
    else if (item.id === "sello_dorado") {
      stats.cosmeticosDesbloqueados = [...stats.cosmeticosDesbloqueados, "sello_dorado"];
    } else if (item.id === "convertir_garrita") {
      garritasCristal += 1;
      stats.conversionesGarritaHoy = (stats.conversionesGarritaHoy || 0) + 1;
    }

    return {
      ok: true,
      mensaje: `Compra completada: ${item.nombre}.`,
      pumaPesos,
      garritasCristal,
      vidas,
      rachaDias,
      activeBoosters,
      stats,
    };
  }

  // Moneda: Garritas de Cristal
  if (garritasCristal < item.costo) {
    return {
      ok: false,
      mensaje: `Necesitas ${item.costo} Garrita(s) de Cristal para activar "${item.nombre}".`,
      pumaPesos,
      garritasCristal,
      vidas,
      rachaDias,
      activeBoosters,
      stats,
    };
  }

  garritasCristal -= item.costo;
  if (item.id === "booster_doble_xp_15m") {
    activeBoosters.push({
      id: `b2x-${params.ahoraMs}`,
      tipo: "doble_xp_15m",
      etiqueta: "2x XP (15m)",
      multiplicador: 2,
      expiresAt: new Date(params.ahoraMs + 15 * 60 * 1000).toISOString(),
    });
  } else if (item.id === "booster_sesion_50") {
    activeBoosters.push({
      id: `b50-${params.ahoraMs}`,
      tipo: "sesion_50_pct",
      etiqueta: "+50% XP (Sesión)",
      multiplicador: 1.5,
      remainingUses: 1,
    });
  }

  return {
    ok: true,
    mensaje: `Impulso activado: ${item.nombre}.`,
    pumaPesos,
    garritasCristal,
    vidas,
    rachaDias,
    activeBoosters,
    stats,
  };
}
