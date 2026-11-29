import { evaluarDesdePorcentaje, type EvaluacionTrigonometrica } from "@/lib/circuloUnitario";
import { obtenerMateria, resolverTemasEfectivosBloque } from "@/lib/curriculum/catalogo12Materias";
import {
  CONFIG_TUTOR_VACIA,
  type BloqueCurricular,
  type ConfigCurricularTutor,
  type MateriaCurricular,
  type MateriaId,
  type TemaCurricular,
} from "@/lib/curriculum/types";

export interface ProgresoNodo {
  medallas: 0 | 1 | 2 | 3;
  medallaDificil: boolean;
  mejorPrecision: number;
  intentos: number;
  updatedAt: string;
}

export type MapaProgresoNodos = Record<string, ProgresoNodo>;

export interface ResultadoIntentoNodo {
  aprobado: boolean;
  modo: "normal" | "dificil";
  precisionPct: number;
  cumplioCondicionEspecial: boolean;
  medallasGanadas: 0 | 1 | 2 | 3;
  medallaDificilGanada: boolean;
  xpGanado: number;
  desbloqueoDificilNodo: boolean;
  nuevoRegistro: ProgresoNodo;
}

export interface ResumenMedallasTema {
  temaId: string;
  totalNodos: number;
  maxMedallas: number;
  medallasObtenidas: number;
  nodosCompletados: number;
  medallasDificiles: number;
  evaluacionCirculo: EvaluacionTrigonometrica;
}

export interface ResumenMedallasBloque {
  bloqueId: string;
  totalNodos: number;
  maxMedallas: number;
  umbralDificil: number;
  medallasObtenidas: number;
  nodosCompletados: number;
  medallasDificiles: number;
  bloqueDificilDesbloqueado: boolean;
  faltanParaDificil: number;
  evaluacionCirculo: EvaluacionTrigonometrica;
}

export interface ResumenMedallasMateria {
  materiaId: MateriaId;
  totalNodos: number;
  maxMedallas: number;
  medallasObtenidas: number;
  nodosCompletados: number;
  medallasDificiles: number;
  bloquesDificilesDesbloqueados: number;
  evaluacionCirculo: EvaluacionTrigonometrica;
}

export function calcularUmbralDificilBloque(totalNodosBloque: number): number {
  const n = Math.max(0, Math.round(totalNodosBloque));
  return Math.ceil((2 / 3) * (3 * n));
}

export function nodoTieneModoDificilDisponible(
  progresoNodo: ProgresoNodo | undefined,
  bloqueDificilDesbloqueado: boolean
): boolean {
  return Boolean(bloqueDificilDesbloqueado || (progresoNodo && progresoNodo.medallas >= 3));
}

export function evaluarIntentoNodo(params: {
  previo?: ProgresoNodo;
  modo: "normal" | "dificil";
  aciertos: number;
  totalPreguntas: number;
  errores: number;
  usoPista: boolean;
  dentroDeTiempo: boolean;
  arco?: "semilla" | "taller" | "condicion" | "puente" | "boss";
  esCofreCierreTema?: boolean;
}): ResultadoIntentoNodo {
  const {
    previo,
    modo,
    aciertos,
    totalPreguntas,
    errores,
    usoPista,
    dentroDeTiempo,
    arco,
    esCofreCierreTema,
  } = params;
  const total = Math.max(1, totalPreguntas);
  const precisionPct = Math.round((Math.max(0, Math.min(total, aciertos)) / total) * 100);
  const cumplioCondicionEspecial = !usoPista && dentroDeTiempo && errores <= 1;
  const ahora = new Date().toISOString();

  if (modo === "dificil") {
    const aprobado = precisionPct >= 80 && !usoPista && dentroDeTiempo;
    const medallaDificilGanada = aprobado;
    const xpGanado = aprobado ? 100 : 0;

    const nuevoRegistro: ProgresoNodo = {
      medallas: previo?.medallas ?? 0,
      medallaDificil: Boolean(previo?.medallaDificil || medallaDificilGanada),
      mejorPrecision: Math.max(previo?.mejorPrecision ?? 0, precisionPct),
      intentos: (previo?.intentos ?? 0) + 1,
      updatedAt: ahora,
    };

    return {
      aprobado,
      modo,
      precisionPct,
      cumplioCondicionEspecial: !usoPista && dentroDeTiempo,
      medallasGanadas: previo?.medallas ?? 0,
      medallaDificilGanada,
      xpGanado,
      desbloqueoDificilNodo: false,
      nuevoRegistro,
    };
  }

  let medallasGanadas: 0 | 1 | 2 | 3 = 0;
  if (precisionPct >= 70) {
    medallasGanadas = 1;
    if (cumplioCondicionEspecial) {
      medallasGanadas = 2;
      if (precisionPct === 100 && errores === 0) {
        medallasGanadas = 3;
      }
    }
  }

  const prevMedallas = previo?.medallas ?? 0;
  const medallasFinales = Math.max(prevMedallas, medallasGanadas) as 0 | 1 | 2 | 3;
  const xpBaseDiscreta =
    esCofreCierreTema
      ? 100
      : arco === "condicion" || arco === "boss"
        ? 50
        : arco === "semilla"
          ? 10
          : 20;
  const xpGanado = medallasGanadas === 0 ? 0 : xpBaseDiscreta;

  const nuevoRegistro: ProgresoNodo = {
    medallas: medallasFinales,
    medallaDificil: Boolean(previo?.medallaDificil),
    mejorPrecision: Math.max(previo?.mejorPrecision ?? 0, precisionPct),
    intentos: (previo?.intentos ?? 0) + 1,
    updatedAt: ahora,
  };

  return {
    aprobado: medallasGanadas >= 1,
    modo,
    precisionPct,
    cumplioCondicionEspecial,
    medallasGanadas,
    medallaDificilGanada: false,
    xpGanado,
    desbloqueoDificilNodo: prevMedallas < 3 && medallasFinales === 3,
    nuevoRegistro,
  };
}

/**
 * Parsea claves dispersas `${materiaId}__${bloqueId}__${temaId}__n${idx}` en O(|S|).
 */
function parsearClaveNodo(clave: string): {
  materiaId: string;
  bloqueId: string;
  temaId: string;
  indice: number;
} | null {
  const partes = clave.split("__");
  if (partes.length !== 4 || !partes[3].startsWith("n")) return null;
  const indice = Number(partes[3].slice(1));
  if (!Number.isInteger(indice) || indice < 0) return null;
  return {
    materiaId: partes[0],
    bloqueId: partes[1],
    temaId: partes[2],
    indice,
  };
}

export function resumirMedallasTema(
  materiaId: MateriaId,
  bloqueId: string,
  tema: TemaCurricular,
  mapaNodos: MapaProgresoNodos
): ResumenMedallasTema {
  let medallasObtenidas = 0;
  let nodosCompletados = 0;
  let medallasDificiles = 0;
  const prefijo = `${materiaId}__${bloqueId}__${tema.id}__n`;

  for (const [clave, reg] of Object.entries(mapaNodos)) {
    if (!clave.startsWith(prefijo)) continue;
    const idx = Number(clave.slice(prefijo.length));
    if (!Number.isInteger(idx) || idx < 0 || idx >= tema.nodosPorTema) continue;
    if (reg.medallas > 0) {
      medallasObtenidas += reg.medallas;
      nodosCompletados++;
    }
    if (reg.medallaDificil) medallasDificiles++;
  }

  const maxMedallas = tema.nodosPorTema * 3;
  const pct = maxMedallas > 0 ? (medallasObtenidas / maxMedallas) * 100 : 0;

  return {
    temaId: tema.id,
    totalNodos: tema.nodosPorTema,
    maxMedallas,
    medallasObtenidas,
    nodosCompletados,
    medallasDificiles,
    evaluacionCirculo: evaluarDesdePorcentaje(pct),
  };
}

export function resumirMedallasBloque(
  materiaId: MateriaId,
  bloque: BloqueCurricular,
  mapaNodos: MapaProgresoNodos,
  configTutor: ConfigCurricularTutor = CONFIG_TUTOR_VACIA
): ResumenMedallasBloque {
  const temas = resolverTemasEfectivosBloque(materiaId, bloque, configTutor);
  const limitePorTema = new Map<string, number>();
  let totalNodos = 0;
  for (const tema of temas) {
    totalNodos += tema.nodosPorTema;
    limitePorTema.set(tema.id, tema.nodosPorTema);
  }

  let medallasObtenidas = 0;
  let nodosCompletados = 0;
  let medallasDificiles = 0;

  for (const [clave, reg] of Object.entries(mapaNodos)) {
    const parsed = parsearClaveNodo(clave);
    if (!parsed || parsed.materiaId !== materiaId || parsed.bloqueId !== bloque.id) continue;
    const maxTema = limitePorTema.get(parsed.temaId);
    if (maxTema === undefined || parsed.indice >= maxTema) continue;
    if (reg.medallas > 0) {
      medallasObtenidas += reg.medallas;
      nodosCompletados++;
    }
    if (reg.medallaDificil) medallasDificiles++;
  }

  const maxMedallas = totalNodos * 3;
  const umbralDificil = calcularUmbralDificilBloque(totalNodos);
  const bloqueDificilDesbloqueado = totalNodos > 0 && medallasObtenidas >= umbralDificil;
  const faltanParaDificil = Math.max(0, umbralDificil - medallasObtenidas);
  const pct = maxMedallas > 0 ? (medallasObtenidas / maxMedallas) * 100 : 0;

  return {
    bloqueId: bloque.id,
    totalNodos,
    maxMedallas,
    umbralDificil,
    medallasObtenidas,
    nodosCompletados,
    medallasDificiles,
    bloqueDificilDesbloqueado,
    faltanParaDificil,
    evaluacionCirculo: evaluarDesdePorcentaje(pct),
  };
}

export function resumirMedallasMateria(
  materia: MateriaCurricular | MateriaId,
  mapaNodos: MapaProgresoNodos,
  configTutor: ConfigCurricularTutor = CONFIG_TUTOR_VACIA
): ResumenMedallasMateria {
  const mat = typeof materia === "string" ? obtenerMateria(materia) : materia;
  let totalNodos = 0;
  let medallasObtenidas = 0;
  let nodosCompletados = 0;
  let medallasDificiles = 0;
  let bloquesDificilesDesbloqueados = 0;

  for (const bloque of mat.bloques) {
    const res = resumirMedallasBloque(mat.id, bloque, mapaNodos, configTutor);
    totalNodos += res.totalNodos;
    medallasObtenidas += res.medallasObtenidas;
    nodosCompletados += res.nodosCompletados;
    medallasDificiles += res.medallasDificiles;
    if (res.bloqueDificilDesbloqueado) bloquesDificilesDesbloqueados++;
  }

  const maxMedallas = totalNodos * 3;
  const pct = maxMedallas > 0 ? (medallasObtenidas / maxMedallas) * 100 : 0;

  return {
    materiaId: mat.id,
    totalNodos,
    maxMedallas,
    medallasObtenidas,
    nodosCompletados,
    medallasDificiles,
    bloquesDificilesDesbloqueados,
    evaluacionCirculo: evaluarDesdePorcentaje(pct),
  };
}
