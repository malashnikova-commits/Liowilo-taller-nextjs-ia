import type { FieldProgressState, NivelTemarioKey } from "@/data/fieldsTypes";
import type { ProgresoUsuario } from "@/lib/auth";
import type { MateriaId } from "@/lib/curriculum/types";

export interface CampoHomologadoRef {
  fieldId: string;
  slug: string;
  etiqueta: string;
}

const MAPA_MATERIA_A_CAMPO: Record<MateriaId, CampoHomologadoRef> = {
  aritmetica: {
    fieldId: "M05",
    slug: "modular-arithmetic",
    etiqueta: "Aritmética Modular y Estructuras Numéricas",
  },
  "dominio-espanol": {
    fieldId: "M04",
    slug: "set-theory",
    etiqueta: "Teoría de Conjuntos y Lógica Formal",
  },
  "espanol-ingles": {
    fieldId: "M17",
    slug: "information-theory",
    etiqueta: "Teoría de la Información y Codificación",
  },
  "razonamiento-matematico": {
    fieldId: "M04",
    slug: "set-theory",
    etiqueta: "Teoría de Conjuntos y Razonamiento",
  },
  algebra: {
    fieldId: "M03",
    slug: "algebra",
    etiqueta: "Álgebra",
  },
  trigonometria: {
    fieldId: "M02",
    slug: "trigonometry",
    etiqueta: "Trigonometría",
  },
  "logaritmos-funciones": {
    fieldId: "M06",
    slug: "calculus",
    etiqueta: "Cálculo y Funciones Trascendentes",
  },
  geometria: {
    fieldId: "M01",
    slug: "geometry",
    etiqueta: "Geometría",
  },
  topologia: {
    fieldId: "M22",
    slug: "topology",
    etiqueta: "Topología",
  },
  "derivadas-integrales": {
    fieldId: "M06",
    slug: "calculus",
    etiqueta: "Cálculo Diferencial e Integral",
  },
  "analisis-matematico": {
    fieldId: "M18",
    slug: "real-analysis",
    etiqueta: "Análisis Real",
  },
  "probabilidad-estadistica": {
    fieldId: "M12",
    slug: "probability",
    etiqueta: "Probabilidad",
  },
  "cinematica-dinamica": {
    fieldId: "F01",
    slug: "classical-mechanics",
    etiqueta: "Mecánica Clásica",
  },
  "sistemas-senales": {
    fieldId: "M20",
    slug: "fourier-analysis",
    etiqueta: "Análisis de Fourier y Señales",
  },
  electromagnetismo: {
    fieldId: "F04",
    slug: "classical-electromagnetism",
    etiqueta: "Electromagnetismo Clásico",
  },
  "calculo-multivariable": {
    fieldId: "M08",
    slug: "vector-calculus",
    etiqueta: "Cálculo Vectorial y Multivariable",
  },
  "ecuaciones-diferenciales": {
    fieldId: "M14",
    slug: "differential-equations",
    etiqueta: "Ecuaciones Diferenciales",
  },
  "geometria-diferencial": {
    fieldId: "M26",
    slug: "differential-geometry",
    etiqueta: "Geometría Diferencial",
  },
  "algoritmos-programacion": {
    fieldId: "M15",
    slug: "numerical-analysis",
    etiqueta: "Análisis Numérico y Algoritmos",
  },
  "calculo-estocastico": {
    fieldId: "M13",
    slug: "statistics",
    etiqueta: "Estadística y Procesos Estocásticos",
  },
  termodinamica: {
    fieldId: "F03",
    slug: "thermodynamics",
    etiqueta: "Termodinámica",
  },
};

const MATERIA_IDS_ORDENADOS = (Object.keys(MAPA_MATERIA_A_CAMPO) as MateriaId[]).sort(
  (a, b) => b.length - a.length
);

export function crearFieldProgressVacio(fieldId: string): FieldProgressState {
  return {
    fieldId,
    nivelesCompletados: [],
    ejerciciosAPBCompletados: [],
    laboratorioExplorado: false,
    medallas: 0,
    xpAcumulado: 0,
    updatedAt: new Date().toISOString(),
  };
}

export function obtenerCampoHomologadoPorMateria(materiaId: string): CampoHomologadoRef {
  const normalizado = materiaId.trim().toLowerCase() as MateriaId;
  if (normalizado in MAPA_MATERIA_A_CAMPO) {
    return MAPA_MATERIA_A_CAMPO[normalizado];
  }
  return {
    fieldId: "M01",
    slug: "geometry",
    etiqueta: "Geometría",
  };
}

function extraerMateriaDesdeNodoLegacy(nodoId: string): MateriaId | null {
  const limpio = nodoId.trim().toLowerCase();
  for (const id of MATERIA_IDS_ORDENADOS) {
    if (limpio === id || limpio.startsWith(`${id}-`) || limpio.startsWith(`${id}_`)) {
      return id;
    }
  }
  return null;
}

function calcularMedallasCampo(
  niveles: NivelTemarioKey[],
  apbs: string[],
  laboratorio: boolean
): 0 | 1 | 2 | 3 {
  if (
    niveles.length >= 4 ||
    apbs.length >= 4 ||
    (niveles.length >= 3 && laboratorio)
  ) {
    return 3;
  }
  const puntos = niveles.length + apbs.length + (laboratorio ? 1 : 0);
  if (niveles.length >= 2 || apbs.length >= 2 || (puntos >= 2 && laboratorio)) {
    return 2;
  }
  if (puntos >= 1) {
    return 1;
  }
  return 0;
}

export function homologarProgresoA52Campos(
  progreso: ProgresoUsuario
): Record<string, FieldProgressState> {
  const resultado: Record<string, FieldProgressState> = {};

  if (progreso.fieldsProgress) {
    for (const [fieldId, estado] of Object.entries(progreso.fieldsProgress)) {
      if (!estado || typeof estado !== "object") continue;
      resultado[fieldId] = {
        fieldId,
        nivelesCompletados: Array.isArray(estado.nivelesCompletados)
          ? [...new Set(estado.nivelesCompletados)]
          : [],
        ejerciciosAPBCompletados: Array.isArray(estado.ejerciciosAPBCompletados)
          ? [...new Set(estado.ejerciciosAPBCompletados)]
          : [],
        laboratorioExplorado: Boolean(estado.laboratorioExplorado),
        medallas: estado.medallas ?? 0,
        xpAcumulado: typeof estado.xpAcumulado === "number" ? estado.xpAcumulado : 0,
        updatedAt: estado.updatedAt || new Date().toISOString(),
      };
    }
  }

  const asegurarCampo = (fieldId: string): FieldProgressState => {
    if (!resultado[fieldId]) {
      resultado[fieldId] = crearFieldProgressVacio(fieldId);
    }
    return resultado[fieldId];
  };

  if (progreso.nodosUniversitarios) {
    for (const [nodoId, registro] of Object.entries(progreso.nodosUniversitarios)) {
      if (!registro || registro.medallas <= 0) continue;
      const materiaId = extraerMateriaDesdeNodoLegacy(nodoId);
      if (!materiaId) continue;
      const { fieldId } = obtenerCampoHomologadoPorMateria(materiaId);
      const actual = asegurarCampo(fieldId);

      const niveles = new Set<NivelTemarioKey>(actual.nivelesCompletados);
      if (registro.medallas >= 1) niveles.add("basico");
      if (registro.medallas >= 2) niveles.add("intermedio");
      if (registro.medallas >= 3) niveles.add("avanzado");

      actual.nivelesCompletados = Array.from(niveles);
      actual.medallas = Math.max(
        actual.medallas,
        Math.min(3, registro.medallas) as 0 | 1 | 2 | 3
      ) as 0 | 1 | 2 | 3;
      actual.xpAcumulado = Math.max(actual.xpAcumulado, registro.medallas * 25);
    }
  }

  if (Array.isArray(progreso.nodosCompletados)) {
    for (const nodoId of progreso.nodosCompletados) {
      const materiaId = extraerMateriaDesdeNodoLegacy(nodoId);
      if (!materiaId) continue;
      const { fieldId } = obtenerCampoHomologadoPorMateria(materiaId);
      const actual = asegurarCampo(fieldId);
      if (!actual.nivelesCompletados.includes("basico")) {
        actual.nivelesCompletados = [...actual.nivelesCompletados, "basico"];
      }
      if (actual.medallas < 1) {
        actual.medallas = 1;
      }
      if (actual.xpAcumulado < 25) {
        actual.xpAcumulado = 25;
      }
    }
  }

  return resultado;
}

export function registrarAvanceEnCampo(
  actual: Record<string, FieldProgressState>,
  params: {
    fieldId: string;
    toggleNivel?: NivelTemarioKey;
    apbCompletadoId?: string;
    apbNivel?: NivelTemarioKey;
    marcarLaboratorio?: boolean;
    xpDelta?: number;
  }
): {
  fieldsProgress: Record<string, FieldProgressState>;
  nuevasMedallas: 0 | 1 | 2 | 3;
  subioTresMedallas: boolean;
} {
  const prev = actual[params.fieldId] ?? crearFieldProgressVacio(params.fieldId);

  let niveles = [...prev.nivelesCompletados];
  if (params.toggleNivel) {
    if (niveles.includes(params.toggleNivel)) {
      niveles = niveles.filter((n) => n !== params.toggleNivel);
    } else {
      niveles = [...niveles, params.toggleNivel];
    }
  }

  const apbs = new Set(prev.ejerciciosAPBCompletados);
  if (params.apbCompletadoId) {
    apbs.add(params.apbCompletadoId);
  }
  if (params.apbNivel && !niveles.includes(params.apbNivel)) {
    niveles = [...niveles, params.apbNivel];
  }

  const laboratorio = prev.laboratorioExplorado || Boolean(params.marcarLaboratorio);
  const apbsArr = Array.from(apbs);
  const medallas = calcularMedallasCampo(niveles, apbsArr, laboratorio);
  const subioTresMedallas = prev.medallas < 3 && medallas === 3;

  const nuevoEstado: FieldProgressState = {
    fieldId: params.fieldId,
    nivelesCompletados: niveles,
    ejerciciosAPBCompletados: apbsArr,
    laboratorioExplorado: laboratorio,
    medallas,
    xpAcumulado: Math.max(0, prev.xpAcumulado + (params.xpDelta ?? 0)),
    updatedAt: new Date().toISOString(),
  };

  return {
    fieldsProgress: {
      ...actual,
      [params.fieldId]: nuevoEstado,
    },
    nuevasMedallas: medallas,
    subioTresMedallas,
  };
}
