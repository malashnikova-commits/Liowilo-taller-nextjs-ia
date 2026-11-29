export type NivelBloque = 1 | 2 | 3 | 4 | 5 | 6;

export type MateriaId =
  | "aritmetica"
  | "dominio-espanol"
  | "espanol-ingles"
  | "razonamiento-matematico"
  | "algebra"
  | "trigonometria"
  | "logaritmos-funciones"
  | "geometria"
  | "topologia"
  | "derivadas-integrales"
  | "analisis-matematico"
  | "probabilidad-estadistica"
  | "cinematica-dinamica"
  | "sistemas-senales"
  | "electromagnetismo"
  | "calculo-multivariable"
  | "ecuaciones-diferenciales"
  | "geometria-diferencial"
  | "algoritmos-programacion"
  | "calculo-estocastico"
  | "termodinamica";

export interface MetaNivelBloque {
  nivel: NivelBloque;
  emoji: string;
  nombreCorto: string;
  etiqueta: string;
}

export const META_NIVELES_BLOQUE: Record<NivelBloque, MetaNivelBloque> = {
  1: {
    nivel: 1,
    emoji: "🟢",
    nombreCorto: "Fundamental",
    etiqueta: "🟢 Bloque 1 — Fundamental",
  },
  2: {
    nivel: 2,
    emoji: "🟡",
    nombreCorto: "Operativo",
    etiqueta: "🟡 Bloque 2 — Operativo",
  },
  3: {
    nivel: 3,
    emoji: "🟠",
    nombreCorto: "Estructural",
    etiqueta: "🟠 Bloque 3 — Estructural",
  },
  4: {
    nivel: 4,
    emoji: "🔵",
    nombreCorto: "Avanzado",
    etiqueta: "🔵 Bloque 4 — Avanzado",
  },
  5: {
    nivel: 5,
    emoji: "🟣",
    nombreCorto: "Aplicado",
    etiqueta: "🟣 Bloque 5 — Aplicado",
  },
  6: {
    nivel: 6,
    emoji: "🔴",
    nombreCorto: "Ingeniería / Computacional",
    etiqueta: "🔴 Bloque 6 — Ingeniería / Computacional",
  },
};

export interface SubtemaCurricular {
  titulo: string;
  lema: string;
}

export interface ActividadClaveCurricular {
  titulo: string;
  lema: string;
}

export interface PuenteCurricular {
  materiaDestinoId: MateriaId;
  titulo: string;
  lema: string;
}

export interface TemaCurricular {
  id: string;
  titulo: string;
  lema: string;
  nodosPorTema: number;
  subtemas: SubtemaCurricular[];
  actividadesClave: ActividadClaveCurricular[];
  puentes: PuenteCurricular[];
  esSubmoduloPractica?: boolean;
}

export interface BloqueCurricular {
  id: string;
  nivel: NivelBloque;
  titulo: string;
  lema: string;
  temas: TemaCurricular[];
}

export interface MateriaCurricular {
  id: MateriaId;
  orden: number;
  nombre: string;
  icono: string;
  lema: string;
  bloques: BloqueCurricular[];
}

export interface OverrideNodoTutor {
  titulo?: string;
  lema?: string;
  enunciado?: string;
  opciones?: string[];
  indiceCorrecto?: number;
  respuestaNumerica?: number;
  tolerancia?: number;
  pista?: string;
}

export interface ConfigCurricularTutor {
  nodosPorTema: Record<string, number>;
  objetivoBloque: Record<string, number>;
  overridesNodo: Record<string, OverrideNodoTutor>;
}

export interface SimboloNuevoNodo {
  symbol: string;
  name: string;
  spokenForm: string;
  unit: string;
  meaning: string;
}

export interface VariableFormulaDesglose {
  symbol: string;
  name: string;
  siUnit: string;
  relation: string;
}

export interface FormulaBreakdown {
  latex: string;
  readableFormula: string;
  spokenTranslation: string;
  variables: VariableFormulaDesglose[];
}

export interface NodeSchema {
  conceptoUnico: string;
  newSymbols: SimboloNuevoNodo[];
  formulaBreakdown: FormulaBreakdown;
  stepByStepSolution: string[];
  spacedRepetitionTags: string[];
}

export const CONFIG_TUTOR_VACIA: ConfigCurricularTutor = {
  nodosPorTema: {},
  objetivoBloque: {},
  overridesNodo: {},
};
