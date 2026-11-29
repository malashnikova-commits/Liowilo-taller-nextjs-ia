import { MATERIAS_1_A_6 } from "./datosMaterias1a6";
import { MATERIAS_7_A_12 } from "./datosMaterias7a12";
import { MATERIAS_13_A_18 } from "./datosMaterias13a18";
import { MATERIAS_IDIOMA_Y_RAZONAMIENTO } from "./datosMateriasIdiomaRazonamiento";
import {
  CONFIG_TUTOR_VACIA,
  type BloqueCurricular,
  type ConfigCurricularTutor,
  type MateriaCurricular,
  type MateriaId,
  type TemaCurricular,
} from "./types";

interface MetaMateria15 {
  orden: number;
  nombre: string;
  lema: string;
}

const ESPECIFICACION_15_MATERIAS: Partial<Record<MateriaId, MetaMateria15>> = {
  aritmetica: {
    orden: 1,
    nombre: "Aritmética",
    lema: "Operaciones fundamentales, fracciones, razones y proporciones",
  },
  "dominio-espanol": {
    orden: 2,
    nombre: "Dominio del Idioma (Español)",
    lema: "Comprensión lectora técnica, sintaxis y precisión semántica",
  },
  "espanol-ingles": {
    orden: 3,
    nombre: "Español a Inglés",
    lema: "Traducción técnica, vocabulario científico y lectura de documentación",
  },
  "razonamiento-matematico": {
    orden: 4,
    nombre: "Razonamiento Matemático",
    lema: "Sucesiones, lógica inductiva, patrones espaciales y conteo",
  },
  algebra: {
    orden: 5,
    nombre: "Álgebra",
    lema: "Expresiones, polinomios, productos notables, factorización y sistemas de ecuaciones",
  },
  geometria: {
    orden: 6,
    nombre: "Geometría",
    lema: "Geometría euclidiana, áreas, volúmenes, semejanza y trigonometría plana básica",
  },
  trigonometria: {
    orden: 7,
    nombre: "Trigonometría",
    lema: "Identidades, círculo unitario, funciones trigonométricas y leyes de senos/cosenos",
  },
  "logaritmos-funciones": {
    orden: 8,
    nombre: "Logaritmos y Funciones",
    lema: "Propiedades logarítmicas, funciones exponenciales, dominio, rango y graficación",
  },
  "probabilidad-estadistica": {
    orden: 9,
    nombre: "Probabilidad y Estadística",
    lema: "Combinatoria, distribuciones, medidas de dispersión e inferencia",
  },
  "derivadas-integrales": {
    orden: 10,
    nombre: "Cálculo Diferencial e Integral",
    lema: "Límites, reglas de derivación, optimización e integración definida/indefinida",
  },
  "cinematica-dinamica": {
    orden: 11,
    nombre: "Física General",
    lema: "Cinemática, leyes de Newton, trabajo, energía y conservación del momento",
  },
  termodinamica: {
    orden: 12,
    nombre: "Mecánica y Termodinámica",
    lema: "Estática, dinámica del cuerpo rígido, fluidos, calor y leyes termodinámicas",
  },
  electromagnetismo: {
    orden: 13,
    nombre: "Electromagnetismo y Circuitos",
    lema: "Electrostática, leyes de Kirchhoff, magnetismo e inducción",
  },
  "sistemas-senales": {
    orden: 14,
    nombre: "Ondas, Óptica y Sistemas/Señales",
    lema: "Movimiento armónico, acústica, óptica física y transformadas básicas",
  },
  "algoritmos-programacion": {
    orden: 15,
    nombre: "Programación y Análisis Matemático Avanzado",
    lema: "Algoritmos, estructuras de datos, lógica formal, cálculo multivariable y ecuaciones diferenciales",
  },
};

const ALIAS_MATERIA_CONSOLIDADA: Partial<Record<MateriaId, MateriaId>> = {
  "analisis-matematico": "algoritmos-programacion",
  "calculo-multivariable": "algoritmos-programacion",
  "ecuaciones-diferenciales": "algoritmos-programacion",
  topologia: "geometria",
  "geometria-diferencial": "geometria",
  "calculo-estocastico": "probabilidad-estadistica",
};

const TODAS_LAS_MATERIAS_RAW: MateriaCurricular[] = [
  ...MATERIAS_1_A_6,
  ...MATERIAS_7_A_12,
  ...MATERIAS_13_A_18,
  ...MATERIAS_IDIOMA_Y_RAZONAMIENTO,
];

export const CATALOGO_15_MATERIAS: MateriaCurricular[] = TODAS_LAS_MATERIAS_RAW.filter(
  (m) => Boolean(ESPECIFICACION_15_MATERIAS[m.id])
)
  .map((materia) => {
    const spec = ESPECIFICACION_15_MATERIAS[materia.id]!;
    return {
      ...materia,
      orden: spec.orden,
      nombre: spec.nombre,
      lema: spec.lema,
    };
  })
  .sort((a, b) => a.orden - b.orden);

export const CATALOGO_MATERIAS: MateriaCurricular[] = CATALOGO_15_MATERIAS;
export const CATALOGO_12_MATERIAS: MateriaCurricular[] = CATALOGO_15_MATERIAS;

// Expansión >= 7x: cada tema se divide en 7 u 8 métodos de resolución (10 a 50 nodos por método)
export const FACTOR_ESCALA_METODOS = 7;
export const MIN_NODOS_TEMA = 70;
export const MAX_NODOS_TEMA = 400;
export const MIN_NODOS_BLOQUE = 700;
export const MAX_NODOS_BLOQUE = 8000;

export function claveTema(materiaId: MateriaId, bloqueId: string, temaId: string): string {
  return `${materiaId}::${bloqueId}::${temaId}`;
}

export function claveBloque(materiaId: MateriaId, bloqueId: string): string {
  return `${materiaId}::${bloqueId}`;
}

export function obtenerMateria(materiaId: MateriaId): MateriaCurricular {
  const resuelto = ALIAS_MATERIA_CONSOLIDADA[materiaId] ?? materiaId;
  return CATALOGO_15_MATERIAS.find((m) => m.id === resuelto) ?? CATALOGO_15_MATERIAS[0];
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

function calcularBaseExpandidaTema(materiaId: MateriaId, tema: TemaCurricular): number {
  const factor =
    materiaId === "trigonometria" && tema.id === "angulos-rad" ? 8 : FACTOR_ESCALA_METODOS;
  return acotarNodosTema(tema.nodosPorTema * factor);
}

/**
 * Resuelve los temas efectivos de un bloque aplicando el factor >= 7x por métodos de resolución,
 * los ajustes configurados por el Tutor y garantizando [70..400] nodos/tema y [700..8,000] nodos/bloque.
 */
export function resolverTemasEfectivosBloque(
  materiaId: MateriaId,
  bloque: BloqueCurricular,
  configTutor: ConfigCurricularTutor = CONFIG_TUTOR_VACIA
): TemaCurricular[] {
  const temasBase: TemaCurricular[] = bloque.temas.map((tema) => {
    const override = configTutor.nodosPorTema[claveTema(materiaId, bloque.id, tema.id)];
    const base = calcularBaseExpandidaTema(materiaId, tema);
    return {
      ...tema,
      nodosPorTema: acotarNodosTema(override ?? base),
    };
  });

  const objetivoRaw = configTutor.objetivoBloque[claveBloque(materiaId, bloque.id)];
  const tieneObjetivo = typeof objetivoRaw === "number" && Number.isFinite(objetivoRaw);
  const objetivo = tieneObjetivo ? acotarObjetivoBloque(objetivoRaw) : 0;

  let sumaActual = temasBase.reduce((acc, t) => acc + t.nodosPorTema, 0);
  const metaMinima = Math.max(MIN_NODOS_BLOQUE, objetivo);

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

  if (sumaActual < metaMinima) {
    let faltante = Math.min(MAX_NODOS_BLOQUE, metaMinima) - sumaActual;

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

    let ciclo = 1;
    while (faltante > 0 && temasBase.length < 35) {
      const plantilla = temasBase[(ciclo - 1) % bloque.temas.length];
      let nodosSub = Math.min(MAX_NODOS_TEMA, Math.max(MIN_NODOS_TEMA, faltante));

      if (faltante > MAX_NODOS_TEMA && faltante - MAX_NODOS_TEMA < MIN_NODOS_TEMA) {
        nodosSub = faltante - MIN_NODOS_TEMA;
      } else if (faltante < MIN_NODOS_TEMA && temasBase.length > 0) {
        const donanteIdx = temasBase.findIndex(
          (x) => x.nodosPorTema >= MIN_NODOS_TEMA + (MIN_NODOS_TEMA - faltante)
        );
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
        lema: `Consolidación por métodos: ${plantilla.lema}`,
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
