import { MATERIAS_1_A_6 } from "./datosMaterias1a6";
import { MATERIAS_7_A_12 } from "./datosMaterias7a12";
import {
  CONFIG_TUTOR_VACIA,
  type BloqueCurricular,
  type ConfigCurricularTutor,
  type MateriaCurricular,
  type MateriaId,
  type TemaCurricular,
} from "./types";

export const CATALOGO_12_MATERIAS: MateriaCurricular[] = [
  ...MATERIAS_1_A_6,
  ...MATERIAS_7_A_12,
];

export const MIN_NODOS_TEMA = 10;
export const MAX_NODOS_TEMA = 50;
export const MIN_NODOS_BLOQUE = 100;
export const MAX_NODOS_BLOQUE = 1000;

export function claveTema(materiaId: MateriaId, bloqueId: string, temaId: string): string {
  return `${materiaId}::${bloqueId}::${temaId}`;
}

export function claveBloque(materiaId: MateriaId, bloqueId: string): string {
  return `${materiaId}::${bloqueId}`;
}

export function obtenerMateria(materiaId: MateriaId): MateriaCurricular {
  return CATALOGO_12_MATERIAS.find((m) => m.id === materiaId) ?? CATALOGO_12_MATERIAS[0];
}

export function obtenerBloque(materiaId: MateriaId, bloqueId: string): BloqueCurricular {
  const materia = obtenerMateria(materiaId);
  return materia.bloques.find((b) => b.id === bloqueId) ?? materia.bloques[0];
}

export function acotarNodosTema(valor: number): number {
  if (!Number.isFinite(valor)) return MIN_NODOS_TEMA;
  return Math.max(MIN_NODOS_TEMA, Math.min(MAX_NODOS_TEMA, Math.round(valor)));
}

export function acotarObjetivoBloque(valor: number): number {
  if (!Number.isFinite(valor)) return MIN_NODOS_BLOQUE;
  return Math.max(MIN_NODOS_BLOQUE, Math.min(MAX_NODOS_BLOQUE, Math.round(valor)));
}

/**
 * Resuelve los temas efectivos de un bloque aplicando los valores configurados por el Tutor
 * y garantizando siempre:
 * - cada tema tiene entre 10 y 50 nodos
 * - la suma total del bloque está entre 100 y 1,000 nodos
 */
export function resolverTemasEfectivosBloque(
  materiaId: MateriaId,
  bloque: BloqueCurricular,
  configTutor: ConfigCurricularTutor = CONFIG_TUTOR_VACIA
): TemaCurricular[] {
  const temasBase: TemaCurricular[] = bloque.temas.map((tema) => {
    const override = configTutor.nodosPorTema[claveTema(materiaId, bloque.id, tema.id)];
    return {
      ...tema,
      nodosPorTema: acotarNodosTema(override ?? tema.nodosPorTema),
    };
  });

  const objetivoRaw = configTutor.objetivoBloque[claveBloque(materiaId, bloque.id)];
  const tieneObjetivo = typeof objetivoRaw === "number" && Number.isFinite(objetivoRaw);
  const objetivo = tieneObjetivo ? acotarObjetivoBloque(objetivoRaw) : 0;

  let sumaActual = temasBase.reduce((acc, t) => acc + t.nodosPorTema, 0);
  const metaMinima = Math.max(MIN_NODOS_BLOQUE, objetivo);

  // Si se fijó un objetivo explícito menor a la suma actual (y >= 100), ajustamos hacia abajo sin bajar de 10/tema
  if (tieneObjetivo && sumaActual > objetivo) {
    let excedente = sumaActual - objetivo;
    for (let i = temasBase.length - 1; i >= 0 && excedente > 0; i--) {
      const reducible = temasBase[i].nodosPorTema - MIN_NODOS_TEMA;
      if (reducible > 0) {
        const quitar = Math.min(reducible, excedente);
        temasBase[i] = { ...temasBase[i], nodosPorTema: temasBase[i].nodosPorTema - quitar };
        excedente -= quitar;
      }
    }
    sumaActual = temasBase.reduce((acc, t) => acc + t.nodosPorTema, 0);
  }

  // Si supera 1,000 nodos en cualquier caso, recortamos hasta 1,000
  if (sumaActual > MAX_NODOS_BLOQUE) {
    let excedente = sumaActual - MAX_NODOS_BLOQUE;
    for (let i = temasBase.length - 1; i >= 0 && excedente > 0; i--) {
      const reducible = temasBase[i].nodosPorTema - MIN_NODOS_TEMA;
      if (reducible > 0) {
        const quitar = Math.min(reducible, excedente);
        temasBase[i] = { ...temasBase[i], nodosPorTema: temasBase[i].nodosPorTema - quitar };
        excedente -= quitar;
      }
    }
    return temasBase;
  }

  // Si falta para llegar al mínimo (100 o el objetivo del Tutor <= 1000)
  if (sumaActual < metaMinima) {
    let faltante = Math.min(MAX_NODOS_BLOQUE, metaMinima) - sumaActual;

    // 1) Si el Tutor fijó objetivo, primero escalamos temas base hasta 50 cuando haga falta
    if (tieneObjetivo) {
      let idx = 0;
      while (faltante > 0 && idx < temasBase.length * 40) {
        const t = temasBase[idx % temasBase.length];
        if (t.nodosPorTema < MAX_NODOS_TEMA) {
          const paso = Math.min(MAX_NODOS_TEMA - t.nodosPorTema, faltante);
          temasBase[idx % temasBase.length] = { ...t, nodosPorTema: t.nodosPorTema + paso };
          faltante -= paso;
        } else if (temasBase.every((x) => x.nodosPorTema >= MAX_NODOS_TEMA)) {
          break;
        }
        idx++;
      }
    }

    // 2) Si aún falta (p.ej. para alcanzar 100 con temas en 10, o para escalar a 1,000 nodos),
    // agregamos Sub-módulos de Práctica en Espiral con [10..50] nodos cada uno
    let ciclo = 1;
    while (faltante > 0 && temasBase.length < 35) {
      const plantilla = temasBase[(ciclo - 1) % bloque.temas.length];
      let nodosSub = Math.min(MAX_NODOS_TEMA, Math.max(MIN_NODOS_TEMA, faltante));

      // Evitar que el último residuo quede < 10 ajustando el sub-módulo anterior
      if (faltante > MAX_NODOS_TEMA && faltante - MAX_NODOS_TEMA < MIN_NODOS_TEMA) {
        nodosSub = faltante - MIN_NODOS_TEMA;
      } else if (faltante < MIN_NODOS_TEMA && temasBase.length > 0) {
        // Rebalancear tomando prestado de un tema que tenga > 10
        const donanteIdx = temasBase.findIndex((x) => x.nodosPorTema >= MIN_NODOS_TEMA + (MIN_NODOS_TEMA - faltante));
        if (donanteIdx >= 0) {
          const prestamo = MIN_NODOS_TEMA - faltante;
          temasBase[donanteIdx] = {
            ...temasBase[donanteIdx],
            nodosPorTema: temasBase[donanteIdx].nodosPorTema - prestamo,
          };
          nodosSub = MIN_NODOS_TEMA;
          faltante = MIN_NODOS_TEMA;
        }
      }

      temasBase.push({
        ...plantilla,
        id: `${plantilla.id}-espiral-${ciclo}`,
        titulo: `Espiral Práctica ${ciclo} · ${plantilla.titulo}`,
        lema: `Consolidación intensiva: ${plantilla.lema}`,
        nodosPorTema: acotarNodosTema(nodosSub),
        esSubmoduloPractica: true,
      });

      faltante = Math.max(0, faltante - acotarNodosTema(nodosSub));
      ciclo++;
    }
  }

  return temasBase;
}

export function contarNodosBloque(
  materiaId: MateriaId,
  bloque: BloqueCurricular,
  configTutor: ConfigCurricularTutor = CONFIG_TUTOR_VACIA
): number {
  return resolverTemasEfectivosBloque(materiaId, bloque, configTutor).reduce(
    (acc, t) => acc + t.nodosPorTema,
    0
  );
}
