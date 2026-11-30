import type { CurriculumField } from "./fieldsTypes";
import { RAW_MATH_FIELDS_1_TO_16 } from "./fieldsMath1to16";
import { RAW_MATH_FIELDS_17_TO_32 } from "./fieldsMath17to32";
import { RAW_PHYSICS_FIELDS_1_TO_20 } from "./fieldsPhysics1to20";

export interface EtapaCurricular {
  id: string;
  titulo: string;
  subtitulo: string;
  rangoIds: string;
  disciplina: "matematica" | "fisica";
}

export interface EstandarUniversitarioGlobal {
  id: string;
  institucion: string;
  programa: string;
  url: string;
  arquitectura: string;
  metodologia: string;
  disciplina: "matematica" | "fisica" | "ambas";
}

export const ETAPAS_MATEMATICA: EtapaCurricular[] = [
  {
    id: "1",
    titulo: "Etapa 1: Fundamentos y Lenguaje Matemático",
    subtitulo: "Intuición espacial, manipulación simbólica, lenguaje axiomático y aritmética discreta.",
    rangoIds: "M01–M05",
    disciplina: "matematica",
  },
  {
    id: "2",
    titulo: "Etapa 2: Núcleo Universitario: Cálculo, Linealidad y Discreta",
    subtitulo: "Tronco común de ciencias e ingeniería: cálculo, álgebra lineal, discreta y probabilidad.",
    rangoIds: "M06–M12",
    disciplina: "matematica",
  },
  {
    id: "3",
    titulo: "Etapa 3: Modelado, Inferencia y Computación Aplicada",
    subtitulo: "Conexión de la teoría con datos, simulación numérica, optimización y teoría de información.",
    rangoIds: "M13–M17",
    disciplina: "matematica",
  },
  {
    id: "4",
    titulo: "Etapa 4: Rigor Analítico y Estructuras Abstractas",
    subtitulo: "Salto hacia demostraciones formales, análisis complejo/armónico, grupos y topología.",
    rangoIds: "M18–M22",
    disciplina: "matematica",
  },
  {
    id: "5",
    titulo: "Etapa 5: Geometrías No Euclidianas, Variedades y Dinámica",
    subtitulo: "Geometría esférica, proyectiva, hiperbólica, diferencial, sistemas dinámicos y caos.",
    rangoIds: "M23–M28",
    disciplina: "matematica",
  },
  {
    id: "6",
    titulo: "Etapa 6: Fronteras de la Abstracción y Síntesis",
    subtitulo: "Geometría fractal, teoría de nudos, geometría algebraica y teoría de categorías.",
    rangoIds: "M29–M32",
    disciplina: "matematica",
  },
];

export const ETAPAS_FISICA: EtapaCurricular[] = [
  {
    id: "F1",
    titulo: "Etapa F1: Física Clásica Fundamental",
    subtitulo: "Mecánica analítica, ondas/óptica, termodinámica y electromagnetismo clásico.",
    rangoIds: "F01–F04",
    disciplina: "fisica",
  },
  {
    id: "F2",
    titulo: "Etapa F2: Medios Continuos, Estadística y Relatividad",
    subtitulo: "Fluidos y continuos, mecánica estadística y relatividad especial y general.",
    rangoIds: "F05–F08",
    disciplina: "fisica",
  },
  {
    id: "F3",
    titulo: "Etapa F3: Mundo Cuántico y Estructura de la Materia",
    subtitulo: "Mecánica cuántica, física atómica/molecular/óptica, materia condensada, nuclear y plasmas.",
    rangoIds: "F09–F13",
    disciplina: "fisica",
  },
  {
    id: "F4",
    titulo: "Etapa F4: Altas Energías, Cosmos y Universo",
    subtitulo: "Teoría cuántica de campos, física de partículas (Modelo Estándar) y astrofísica/cosmología.",
    rangoIds: "F14–F16",
    disciplina: "fisica",
  },
  {
    id: "F5",
    titulo: "Etapa F5: Fronteras Interdisciplinarias y Computacionales",
    subtitulo: "Física computacional, información cuántica, biofísica/sistemas complejos y gravedad cuántica.",
    rangoIds: "F17–F20",
    disciplina: "fisica",
  },
];

export const ESTANDARES_UNIVERSITARIOS_GLOBALES: EstandarUniversitarioGlobal[] = [
  {
    id: "mit-course-18-8",
    institucion: "MIT",
    programa: "Course 18 (Matemática) & Course 8 (Física) / TEAL",
    url: "https://math.mit.edu/academics/undergrad/roadmaps.html",
    arquitectura: "Tronco común 18.01–18.06 y 8.01–8.08 con puente riguroso hacia rutas Pura, Aplicada y Física Teórica.",
    metodologia: "Clases magistrales, aprendizaje activo TEAL, Problem Sets exigentes e integración temprana de cómputo científico.",
    disciplina: "ambas",
  },
  {
    id: "cambridge-tripos",
    institucion: "University of Cambridge",
    programa: "Mathematical Tripos (Part IA–III) & Natural Sciences",
    url: "https://www.maths.cam.ac.uk/undergrad/course",
    arquitectura: "Progresión intensiva en 4 partes desde fundamentos fijos hasta frontera de maestría (Part III).",
    metodologia: "Example Sheets cada 6 clases, Supervisions (tutorías 1-a-2) y Computational Projects (CATAM).",
    disciplina: "ambas",
  },
  {
    id: "harvard-math-55",
    institucion: "Harvard University",
    programa: "Math 25 / Math 55 Honors Sequence",
    url: "https://www.math.harvard.edu/demystifying-math-55/",
    arquitectura: "Secuencias aceleradas de Álgebra Abstracta, Análisis Real y Análisis Complejo desde el primer año.",
    metodologia: "Aprendizaje basado en demostración rigurosa desde el día uno y resolución colaborativa en cohorte.",
    disciplina: "matematica",
  },
  {
    id: "eth-zurich",
    institucion: "ETH Zürich",
    programa: "D-MATH & D-PHYS (Escuela Landau-Lifshitz)",
    url: "https://ethz.ch/en/studies/bachelor/bachelors-degree-programmes/natural-sciences-and-mathematics/mathematics.html",
    arquitectura: "Primer año conjunto Física–Matemática seguido de especialización axiomática profunda.",
    metodologia: "Enfoque teoría-primero: construcción axiomática rigurosa respaldada por sesiones semanales intensivas.",
    disciplina: "ambas",
  },
  {
    id: "caltech-ph",
    institucion: "Caltech",
    programa: "Option Ph (Ph 1abc, Ph 2abc, Ph 106, Ph 125abc, Ph 219)",
    url: "https://physics.caltech.edu/academics/course-catalog",
    arquitectura: "Secuencia analítica intensiva desde mecánica y relatividad temprana hasta cuántica avanzada e información cuántica.",
    metodologia: "Resolución intensiva de problemas teóricos y experimentales de alta exigencia matemática.",
    disciplina: "fisica",
  },
  {
    id: "moore-ibl",
    institucion: "Método Moore / IBL",
    programa: "Inquiry-Based Learning (Princeton, Chicago, UT Austin)",
    url: "http://legacyrlmoore.org/reference/quick_start.pdf",
    arquitectura: "Transversal a cursos de transición axiomática (Conjuntos, Topología, Análisis Real y Álgebra).",
    metodologia: "Aprendizaje por Descubrimiento (APB): el estudiante reconstruye teoremas y demostraciones antes de leer la solución.",
    disciplina: "matematica",
  },
];

function buildCurriculumFields(): CurriculumField[] {
  const rawFields: Omit<CurriculumField, "desbloquea">[] = [
    ...RAW_MATH_FIELDS_1_TO_16,
    ...RAW_MATH_FIELDS_17_TO_32,
    ...RAW_PHYSICS_FIELDS_1_TO_20,
  ];

  const inverseAdj = new Map<string, string[]>();
  for (const field of rawFields) {
    inverseAdj.set(field.id, []);
  }

  for (const field of rawFields) {
    const prereqs = [...field.prerrequisitosMath, ...(field.prerrequisitosFis ?? [])];
    for (const prereqId of prereqs) {
      const list = inverseAdj.get(prereqId);
      if (list && !list.includes(field.id)) {
        list.push(field.id);
      }
    }
  }

  return rawFields.map((field) => ({
    ...field,
    desbloquea: inverseAdj.get(field.id) ?? [],
  }));
}

export const CURRICULUM_FIELDS: CurriculumField[] = buildCurriculumFields();

const FIELD_BY_ID = new Map<string, CurriculumField>(
  CURRICULUM_FIELDS.map((f) => [f.id, f])
);

const FIELD_BY_SLUG = new Map<string, CurriculumField>(
  CURRICULUM_FIELDS.map((f) => [f.slug, f])
);

export const MATH_FIELDS: CurriculumField[] = CURRICULUM_FIELDS
  .filter((f) => f.disciplina === "matematica")
  .sort((a, b) => a.idRuta - b.idRuta);

export const MATH_FIELDS_BY_VIDEO: CurriculumField[] = CURRICULUM_FIELDS
  .filter((f) => f.disciplina === "matematica" && typeof f.idVideo === "number")
  .sort((a, b) => (a.idVideo ?? 0) - (b.idVideo ?? 0));

export const PHYSICS_FIELDS: CurriculumField[] = CURRICULUM_FIELDS
  .filter((f) => f.disciplina === "fisica")
  .sort((a, b) => a.idRuta - b.idRuta);

export function getFieldById(id: string): CurriculumField | undefined {
  return FIELD_BY_ID.get(id);
}

export function getFieldBySlug(slug: string): CurriculumField | undefined {
  return FIELD_BY_SLUG.get(slug);
}

export function getAdjacentFields(fieldId: string): {
  anterior: CurriculumField | null;
  siguiente: CurriculumField | null;
} {
  const current = FIELD_BY_ID.get(fieldId);
  if (!current) {
    return { anterior: null, siguiente: null };
  }
  const list = current.disciplina === "matematica" ? MATH_FIELDS : PHYSICS_FIELDS;
  const idx = list.findIndex((f) => f.id === fieldId);
  if (idx === -1) {
    return { anterior: null, siguiente: null };
  }
  return {
    anterior: idx > 0 ? list[idx - 1] : null,
    siguiente: idx < list.length - 1 ? list[idx + 1] : null,
  };
}

export function getPrerequisiteGraphChain(fieldId: string): {
  directos: CurriculumField[];
  transitivos: CurriculumField[];
  desbloqueaDirectos: CurriculumField[];
} {
  const current = FIELD_BY_ID.get(fieldId);
  if (!current) {
    return { directos: [], transitivos: [], desbloqueaDirectos: [] };
  }

  const directIds = [...current.prerrequisitosMath, ...(current.prerrequisitosFis ?? [])];
  const directos = directIds
    .map((id) => FIELD_BY_ID.get(id))
    .filter((f): f is CurriculumField => Boolean(f));

  const visited = new Set<string>();
  const ordered: CurriculumField[] = [];

  function dfs(id: string) {
    const node = FIELD_BY_ID.get(id);
    if (!node) return;
    const deps = [...node.prerrequisitosMath, ...(node.prerrequisitosFis ?? [])];
    for (const depId of deps) {
      if (!visited.has(depId)) {
        visited.add(depId);
        dfs(depId);
        const depNode = FIELD_BY_ID.get(depId);
        if (depNode) ordered.push(depNode);
      }
    }
  }

  dfs(fieldId);

  const desbloqueaDirectos = current.desbloquea
    .map((id) => FIELD_BY_ID.get(id))
    .filter((f): f is CurriculumField => Boolean(f));

  return {
    directos,
    transitivos: ordered,
    desbloqueaDirectos,
  };
}

export function verifyCurriculumDAG(): {
  isDAG: boolean;
  totalNodes: number;
  mathCount: number;
  physicsCount: number;
  missingIds: string[];
  cycles: string[][];
} {
  const missingIds: string[] = [];
  const state = new Map<string, 0 | 1 | 2>(); // 0=unvisited, 1=visiting, 2=visited
  const cycles: string[][] = [];

  for (const f of CURRICULUM_FIELDS) {
    state.set(f.id, 0);
  }

  const stack: string[] = [];

  function dfs(id: string) {
    state.set(id, 1);
    stack.push(id);

    const node = FIELD_BY_ID.get(id);
    if (node) {
      const deps = [...node.prerrequisitosMath, ...(node.prerrequisitosFis ?? [])];
      for (const depId of deps) {
        if (!FIELD_BY_ID.has(depId)) {
          if (!missingIds.includes(depId)) missingIds.push(depId);
          continue;
        }
        const depState = state.get(depId) ?? 0;
        if (depState === 1) {
          const idx = stack.indexOf(depId);
          cycles.push([...stack.slice(idx), depId]);
        } else if (depState === 0) {
          dfs(depId);
        }
      }
    }

    stack.pop();
    state.set(id, 2);
  }

  for (const f of CURRICULUM_FIELDS) {
    if (state.get(f.id) === 0) {
      dfs(f.id);
    }
  }

  return {
    isDAG: cycles.length === 0 && missingIds.length === 0,
    totalNodes: CURRICULUM_FIELDS.length,
    mathCount: MATH_FIELDS.length,
    physicsCount: PHYSICS_FIELDS.length,
    missingIds,
    cycles,
  };
}
