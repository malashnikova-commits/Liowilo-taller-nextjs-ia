import { obtenerPaletaCampo } from "@/lib/fields/paletaCampos";

export type StemDynamicType =
  | "multiple-choice"
  | "open-input"
  | "tinder-swipe"
  | "forced-binary"
  | "fill-blanks";

export interface StemSubjectItem {
  id: string;
  order: number;
  name: string;
  shortName: string;
  subtitle: string;
  difficultyLabel: string;
  campoId: string;
  campoSlug: string;
  pastelBg: string;
  pastelTint: string;
  badgeBg: string;
  accent: string;
  gifPath: string;
  nodeTitles: [string, string, string, string, string];
}

export interface StemMentorItem {
  id: string;
  name: string;
  era: string;
  specialty: string;
  quote: string;
  xpBonusPct: number;
  clawCost: number;
  accent: string;
  gifPath: string;
}

export interface StemShopItem {
  id: string;
  name: string;
  description: string;
  category: "Impulso" | "Coleccionable" | "Herramienta";
  costPP: number;
  costClaws: number;
  accent: string;
  gifPath: string;
}

export type StemMetricKey =
  | "nodesCompleted"
  | "threeStarNodes"
  | "streak"
  | "level"
  | "unlockedMentors"
  | "inventoryCount"
  | "pumaPesos"
  | "xp"
  | "subjectsStarted";

export interface StemAchievementItem {
  id: string;
  title: string;
  description: string;
  metricKey: StemMetricKey;
  target: number;
  rewardPP: number;
  rewardClaws: number;
  accent: string;
  gifPath: string;
}

export interface StemMissionItem {
  id: string;
  title: string;
  description: string;
  cadence: "Diaria" | "Semanal" | "Hito";
  metricKey: StemMetricKey;
  target: number;
  rewardXP: number;
  rewardPP: number;
  rewardClaws: number;
  accent: string;
  gifPath: string;
}

export type ReferentCategory =
  | "Materias"
  | "Mentores"
  | "Tienda"
  | "Logros"
  | "Misiones"
  | "Lobby"
  | "Stickers";

export interface StemReferentItem {
  id: string;
  category: ReferentCategory;
  title: string;
  subtitle: string;
  accent: string;
  gifPath: string;
}

export interface GlossarySymbol {
  symbol: string;
  reading: string;
  meaning: string;
  unit: string;
}

export interface FormulaPart {
  token: string;
  label: string;
  explanation: string;
  accent: string;
}

export interface FormulaAnatomy {
  title: string;
  formulaText: string;
  summary: string;
  parts: FormulaPart[];
}

export interface MultipleChoiceQuestion {
  id: string;
  type: "multiple-choice";
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface OpenInputQuestion {
  id: string;
  type: "open-input";
  prompt: string;
  acceptedAnswers: string[];
  placeholder: string;
  hint: string;
  explanation: string;
}

export interface TinderSwipeQuestion {
  id: string;
  type: "tinder-swipe";
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface ForcedBinaryQuestion {
  id: string;
  type: "forced-binary";
  prompt: string;
  leftOption: string;
  rightOption: string;
  correctSide: "left" | "right";
  timeLimitSec: number;
  explanation: string;
}

export interface FillBlanksQuestion {
  id: string;
  type: "fill-blanks";
  prompt: string;
  segments: string[];
  blanksCount: number;
  bank: string[];
  correctTokens: string[];
  explanation: string;
}

export type StemQuestion =
  | MultipleChoiceQuestion
  | OpenInputQuestion
  | TinderSwipeQuestion
  | ForcedBinaryQuestion
  | FillBlanksQuestion;

export interface StemNodeSession {
  subject: StemSubjectItem;
  nodeIndex: number;
  nodeTitle: string;
  glossary: GlossarySymbol[];
  formulaAnatomy: FormulaAnatomy;
  questions: StemQuestion[];
}

interface RawSubjectSeed {
  id: string;
  order: number;
  name: string;
  shortName: string;
  subtitle: string;
  difficultyLabel: string;
  campoId: string;
  campoSlug: string;
  nodeTitles: [string, string, string, string, string];
}

const RAW_SUBJECTS: RawSubjectSeed[] = [
  {
    id: "mat_01",
    order: 1,
    name: "Aritmética Modular y Números",
    shortName: "Aritmética",
    subtitle: "Divisibilidad, congruencias y restos",
    difficultyLabel: "Nivel 1 · Base",
    campoId: "M05",
    campoSlug: "modular-arithmetic",
    nodeTitles: [
      "Divisibilidad y Primos",
      "Congruencia Módulo n",
      "Aritmética del Reloj",
      "Pequeño Teorema de Fermat",
      "Desafío Criptográfico",
    ],
  },
  {
    id: "mat_02",
    order: 2,
    name: "Geometría Euclidiana",
    shortName: "Geometría",
    subtitle: "Ángulos, triángulos, áreas y cónicas",
    difficultyLabel: "Nivel 2 · Base",
    campoId: "M01",
    campoSlug: "geometry",
    nodeTitles: [
      "Ángulos y Paralelas",
      "Teorema de Pitágoras",
      "Semejanza de Triángulos",
      "Circunferencia y Cuerdas",
      "Áreas y Cónicas",
    ],
  },
  {
    id: "mat_03",
    order: 3,
    name: "Álgebra y Estructuras",
    shortName: "Álgebra",
    subtitle: "Ecuaciones, polinomios y factorización",
    difficultyLabel: "Nivel 3 · Base",
    campoId: "M03",
    campoSlug: "algebra",
    nodeTitles: [
      "Despejes Lineales",
      "Productos Notables",
      "Fórmula Cuadrática",
      "Sistemas 2x2",
      "Polinomios y Raíces",
    ],
  },
  {
    id: "mat_04",
    order: 4,
    name: "Trigonometría y Armónicos",
    shortName: "Trigonometría",
    subtitle: "Círculo unitario, senos y cosenos",
    difficultyLabel: "Nivel 4 · Intermedio",
    campoId: "M02",
    campoSlug: "trigonometry",
    nodeTitles: [
      "Radianes y Círculo",
      "Razones Trigonométricas",
      "Identidad Pitagórica",
      "Ley de Senos y Cosenos",
      "Ondas Armónicas",
    ],
  },
  {
    id: "mat_05",
    order: 5,
    name: "Conjuntos y Lógica Formal",
    shortName: "Conjuntos",
    subtitle: "Tablas de verdad, unión e intersección",
    difficultyLabel: "Nivel 5 · Intermedio",
    campoId: "M04",
    campoSlug: "set-theory",
    nodeTitles: [
      "Pertenencia e Inclusión",
      "Unión e Intersección",
      "Leyes de De Morgan",
      "Cuantificadores Lógicos",
      "Relaciones y Funciones",
    ],
  },
  {
    id: "mat_06",
    order: 6,
    name: "Probabilidad y Azar",
    shortName: "Probabilidad",
    subtitle: "Eventos, Bayes y distribuciones",
    difficultyLabel: "Nivel 6 · Intermedio",
    campoId: "M12",
    campoSlug: "probability",
    nodeTitles: [
      "Espacio Muestral",
      "Probabilidad Condicional",
      "Teorema de Bayes",
      "Distribución Binomial",
      "Esperanza y Varianza",
    ],
  },
  {
    id: "mat_07",
    order: 7,
    name: "Cálculo Diferencial e Integral",
    shortName: "Cálculo",
    subtitle: "Límites, derivadas e integrales definidas",
    difficultyLabel: "Nivel 7 · Intermedio",
    campoId: "M06",
    campoSlug: "calculus",
    nodeTitles: [
      "Límites y Continuidad",
      "Regla de la Potencia",
      "Regla de la Cadena",
      "Integral Indefinida",
      "Teorema Fundamental",
    ],
  },
  {
    id: "mat_08",
    order: 8,
    name: "Álgebra Lineal y Matrices",
    shortName: "Álg. Lineal",
    subtitle: "Vectores, determinantes y eigenvalores",
    difficultyLabel: "Nivel 8 · Avanzado",
    campoId: "M07",
    campoSlug: "linear-algebra",
    nodeTitles: [
      "Producto Punto",
      "Multiplicación Matricial",
      "Determinante e Inversa",
      "Espacios Vectoriales",
      "Eigenvalores y Eigenvectores",
    ],
  },
  {
    id: "mat_09",
    order: 9,
    name: "Cálculo Vectorial",
    shortName: "Vectorial",
    subtitle: "Gradiente, divergencia, rotacional y Stokes",
    difficultyLabel: "Nivel 9 · Avanzado",
    campoId: "M08",
    campoSlug: "vector-calculus",
    nodeTitles: [
      "Derivadas Parciales",
      "Vector Gradiente",
      "Divergencia de Campo",
      "Rotacional Nabla x F",
      "Teorema de Stokes",
    ],
  },
  {
    id: "mat_10",
    order: 10,
    name: "Ecuaciones Diferenciales",
    shortName: "EDO",
    subtitle: "Separación de variables y osciladores",
    difficultyLabel: "Nivel 10 · Avanzado",
    campoId: "M14",
    campoSlug: "differential-equations",
    nodeTitles: [
      "Variables Separables",
      "Factor Integrante",
      "EDO Segundo Orden",
      "Oscilador Armónico",
      "Transformada de Laplace",
    ],
  },
  {
    id: "mat_11",
    order: 11,
    name: "Análisis de Fourier y Señales",
    shortName: "Fourier",
    subtitle: "Espectro, frecuencias y convolución",
    difficultyLabel: "Nivel 11 · Avanzado",
    campoId: "M20",
    campoSlug: "fourier-analysis",
    nodeTitles: [
      "Ortogonalidad Seno-Coseno",
      "Series de Fourier",
      "Transformada Continua",
      "Espectro de Frecuencias",
      "Identidad de Parseval",
    ],
  },
  {
    id: "mat_12",
    order: 12,
    name: "Física: Mecánica Clásica",
    shortName: "Mecánica",
    subtitle: "Leyes de Newton, energía y Lagrangiano",
    difficultyLabel: "Nivel 12 · Física",
    campoId: "F01",
    campoSlug: "classical-mechanics",
    nodeTitles: [
      "Cinemática y Aceleración",
      "Segunda Ley de Newton",
      "Trabajo y Energía Cinética",
      "Momento Angular",
      "Ecuaciones de Euler-Lagrange",
    ],
  },
  {
    id: "mat_13",
    order: 13,
    name: "Física: Termodinámica",
    shortName: "Termo",
    subtitle: "Entropía, gases ideales y ciclo de Carnot",
    difficultyLabel: "Nivel 13 · Física",
    campoId: "F03",
    campoSlug: "thermodynamics",
    nodeTitles: [
      "Ley de los Gases Ideales",
      "Primera Ley Termodinámica",
      "Ciclo de Carnot",
      "Entropía y Segunda Ley",
      "Energía Libre de Helmholtz",
    ],
  },
  {
    id: "mat_14",
    order: 14,
    name: "Física: Electromagnetismo",
    shortName: "Electro",
    subtitle: "Ley de Gauss, Faraday y Maxwell",
    difficultyLabel: "Nivel 14 · Física",
    campoId: "F04",
    campoSlug: "classical-electromagnetism",
    nodeTitles: [
      "Ley de Coulomb",
      "Ley de Gauss Eléctrica",
      "Fuerza de Lorentz",
      "Inducción de Faraday",
      "Ecuaciones de Maxwell",
    ],
  },
  {
    id: "mat_15",
    order: 15,
    name: "Física: Mecánica Cuántica",
    shortName: "Cuántica",
    subtitle: "Función de onda, operadores y Schrödinger",
    difficultyLabel: "Nivel 15 · Frontera",
    campoId: "F09",
    campoSlug: "quantum-mechanics",
    nodeTitles: [
      "Cuanto de Planck",
      "Dualidad Onda-Partícula",
      "Principio de Incertidumbre",
      "Ecuación de Schrödinger",
      "Conmutador Canónico",
    ],
  },
];

export const STEM_SUBJECTS_15: StemSubjectItem[] = RAW_SUBJECTS.map((s) => {
  const pal = obtenerPaletaCampo(s.campoId);
  return {
    ...s,
    pastelBg: pal.cardBg,
    pastelTint: pal.surfaceTint,
    badgeBg: pal.badgeBg,
    accent: pal.accent,
    gifPath: `/assets/gifs-110/${s.id}.gif`,
  };
});

export const STEM_MENTORS_20: StemMentorItem[] = [
  {
    id: "men_01",
    name: "Ing. Goyo",
    era: "UNAM · Presente",
    specialty: "Ingeniería y Cálculo Aplicado",
    quote: "Cada problema difícil se parte en tres pasos claros.",
    xpBonusPct: 10,
    clawCost: 0,
    accent: "#D69A3F",
    gifPath: "/assets/gifs-110/men_01.gif",
  },
  {
    id: "men_02",
    name: "Ing. Goya",
    era: "UNAM · Presente",
    specialty: "Física Matemática y Diseño",
    quote: "Dibuja el diagrama primero; la ecuación aparece sola.",
    xpBonusPct: 10,
    clawCost: 0,
    accent: "#1E6BFF",
    gifPath: "/assets/gifs-110/men_02.gif",
  },
  {
    id: "men_03",
    name: "Leonhard Euler",
    era: "Siglo XVIII",
    specialty: "Análisis, Grafos e Identidades",
    quote: "Lee a los maestros y observa cómo conectan las ideas.",
    xpBonusPct: 15,
    clawCost: 2,
    accent: "#2B7CB3",
    gifPath: "/assets/gifs-110/men_03.gif",
  },
  {
    id: "men_04",
    name: "Isaac Newton",
    era: "Siglo XVII",
    specialty: "Cálculo y Mecánica Clásica",
    quote: "Si he visto más lejos es sobre hombros de gigantes.",
    xpBonusPct: 15,
    clawCost: 2,
    accent: "#C96B33",
    gifPath: "/assets/gifs-110/men_04.gif",
  },
  {
    id: "men_05",
    name: "Emmy Noether",
    era: "Siglo XX",
    specialty: "Álgebra Abstracta y Simetrías",
    quote: "Detrás de cada simetría continua vive una ley de conservación.",
    xpBonusPct: 20,
    clawCost: 3,
    accent: "#2D8A56",
    gifPath: "/assets/gifs-110/men_05.gif",
  },
  {
    id: "men_06",
    name: "Carl F. Gauss",
    era: "Siglo XIX",
    specialty: "Teoría de Números y Estadística",
    quote: "La matemática es la reina de las ciencias.",
    xpBonusPct: 20,
    clawCost: 3,
    accent: "#B38024",
    gifPath: "/assets/gifs-110/men_06.gif",
  },
  {
    id: "men_07",
    name: "James C. Maxwell",
    era: "Siglo XIX",
    specialty: "Electromagnetismo Unificado",
    quote: "La luz misma es una onda electromagnética.",
    xpBonusPct: 20,
    clawCost: 3,
    accent: "#1F7BAA",
    gifPath: "/assets/gifs-110/men_07.gif",
  },
  {
    id: "men_08",
    name: "Marie Curie",
    era: "Siglo XX",
    specialty: "Radiactividad y Física Nuclear",
    quote: "Nada en la vida debe ser temido, solo comprendido.",
    xpBonusPct: 22,
    clawCost: 4,
    accent: "#9C27B0",
    gifPath: "/assets/gifs-110/men_08.gif",
  },
  {
    id: "men_09",
    name: "Alan Turing",
    era: "Siglo XX",
    specialty: "Computabilidad y Criptografía",
    quote: "Solo podemos ver un poco del futuro, pero hay mucho por hacer.",
    xpBonusPct: 22,
    clawCost: 4,
    accent: "#1E6BFF",
    gifPath: "/assets/gifs-110/men_09.gif",
  },
  {
    id: "men_10",
    name: "Ada Lovelace",
    era: "Siglo XIX",
    specialty: "Algoritmos y Ciencia Poética",
    quote: "La máquina analítica teje patrones algebraicos como un telar.",
    xpBonusPct: 22,
    clawCost: 4,
    accent: "#B04166",
    gifPath: "/assets/gifs-110/men_10.gif",
  },
  {
    id: "men_11",
    name: "Hipatia de Alejandría",
    era: "Antigüedad",
    specialty: "Geometría y Cónicas",
    quote: "Defiende tu derecho a pensar con rigor y claridad.",
    xpBonusPct: 18,
    clawCost: 3,
    accent: "#2B7CB3",
    gifPath: "/assets/gifs-110/men_11.gif",
  },
  {
    id: "men_12",
    name: "Srinivasa Ramanujan",
    era: "Siglo XX",
    specialty: "Series Infinitas y Particiones",
    quote: "Una ecuación adquiere sentido cuando expresa un patrón profundo.",
    xpBonusPct: 25,
    clawCost: 5,
    accent: "#D99B26",
    gifPath: "/assets/gifs-110/men_12.gif",
  },
  {
    id: "men_13",
    name: "Richard Feynman",
    era: "Siglo XX",
    specialty: "Electrodinámica Cuántica",
    quote: "Si no puedes explicarlo de forma sencilla, aún no lo dominas.",
    xpBonusPct: 25,
    clawCost: 5,
    accent: "#FF3366",
    gifPath: "/assets/gifs-110/men_13.gif",
  },
  {
    id: "men_14",
    name: "Albert Einstein",
    era: "Siglo XX",
    specialty: "Relatividad y Cuantos",
    quote: "La imaginación es el laboratorio previo al cálculo exacto.",
    xpBonusPct: 25,
    clawCost: 5,
    accent: "#6C4FB3",
    gifPath: "/assets/gifs-110/men_14.gif",
  },
  {
    id: "men_15",
    name: "Joseph Fourier",
    era: "Siglo XIX",
    specialty: "Calor y Análisis Armónico",
    quote: "El estudio profundo de la naturaleza es fuente fecunda de descubrimientos.",
    xpBonusPct: 24,
    clawCost: 4,
    accent: "#C88A1E",
    gifPath: "/assets/gifs-110/men_15.gif",
  },
  {
    id: "men_16",
    name: "Sophie Germain",
    era: "Siglo XIX",
    specialty: "Elasticidad y Teoría de Números",
    quote: "El álgebra es solo geometría escrita con símbolos pacientes.",
    xpBonusPct: 24,
    clawCost: 4,
    accent: "#2D8A56",
    gifPath: "/assets/gifs-110/men_16.gif",
  },
  {
    id: "men_17",
    name: "Nikola Tesla",
    era: "Siglo XX",
    specialty: "Corriente Alterna y Resonancia",
    quote: "Piensa en términos de energía, frecuencia y vibración.",
    xpBonusPct: 26,
    clawCost: 6,
    accent: "#1E6BFF",
    gifPath: "/assets/gifs-110/men_17.gif",
  },
  {
    id: "men_18",
    name: "Évariste Galois",
    era: "Siglo XIX",
    specialty: "Teoría de Grupos y Simetría",
    quote: "Salta sobre los cálculos rutinarios para ver la estructura global.",
    xpBonusPct: 26,
    clawCost: 6,
    accent: "#6C4FB3",
    gifPath: "/assets/gifs-110/men_18.gif",
  },
  {
    id: "men_19",
    name: "Katherine Johnson",
    era: "Siglo XX",
    specialty: "Mecánica Orbital y Trayectorias",
    quote: "Verifica cada órbita con tus propios números antes del despegue.",
    xpBonusPct: 28,
    clawCost: 7,
    accent: "#1F7BAA",
    gifPath: "/assets/gifs-110/men_19.gif",
  },
  {
    id: "men_20",
    name: "Euclides de Alejandría",
    era: "Antigüedad",
    specialty: "Axiomática y Elementos",
    quote: "No existe un camino real hacia la geometría, solo práctica constante.",
    xpBonusPct: 28,
    clawCost: 7,
    accent: "#2B7CB3",
    gifPath: "/assets/gifs-110/men_20.gif",
  },
];

export const STEM_SHOP_18: StemShopItem[] = [
  { id: "shop_01", name: "Cuaderno Sketch Dorado", description: "Libreta cuadriculada oficial para tus apuntes STEM.", category: "Herramienta", costPP: 40, costClaws: 0, accent: "#D69A3F", gifPath: "/assets/gifs-110/shop_01.gif" },
  { id: "shop_02", name: "Poción Doble XP", description: "Duplica el espíritu de estudio en tus siguientes sesiones.", category: "Impulso", costPP: 75, costClaws: 0, accent: "#9C27B0", gifPath: "/assets/gifs-110/shop_02.gif" },
  { id: "shop_03", name: "Escudo de Racha", description: "Protege tu racha diaria ante un día sin conexión.", category: "Impulso", costPP: 90, costClaws: 0, accent: "#1E6BFF", gifPath: "/assets/gifs-110/shop_03.gif" },
  { id: "shop_04", name: "Pluma Tinta Gibraltar", description: "Trazo firme azul profundo para demostraciones limpias.", category: "Herramienta", costPP: 55, costClaws: 0, accent: "#123850", gifPath: "/assets/gifs-110/shop_04.gif" },
  { id: "shop_05", name: "Compás de Euler", description: "Trazos circulares exactos para geometría y complejos.", category: "Herramienta", costPP: 110, costClaws: 0, accent: "#2B7CB3", gifPath: "/assets/gifs-110/shop_05.gif" },
  { id: "shop_06", name: "Calculadora Graficadora", description: "Visualiza derivadas, raíces y polos al instante.", category: "Herramienta", costPP: 140, costClaws: 0, accent: "#00C853", gifPath: "/assets/gifs-110/shop_06.gif" },
  { id: "shop_07", name: "Gafas Cuánticas", description: "Detecta estados propios y conmutadores ocultos.", category: "Coleccionable", costPP: 0, costClaws: 2, accent: "#6C4FB3", gifPath: "/assets/gifs-110/shop_07.gif" },
  { id: "shop_08", name: "Regla de Cálculo Vintage", description: "Reliquia de ingeniería para logaritmos rápidos.", category: "Coleccionable", costPP: 120, costClaws: 0, accent: "#B38024", gifPath: "/assets/gifs-110/shop_08.gif" },
  { id: "shop_09", name: "Taza Café de Laboratorio", description: "Combustible clásico para madrugadas de series.", category: "Coleccionable", costPP: 65, costClaws: 0, accent: "#C96B33", gifPath: "/assets/gifs-110/shop_09.gif" },
  { id: "shop_10", name: "Pizarra Portátil Kidcore", description: "Espacio infinito para bosquejar diagramas de cuerpo libre.", category: "Herramienta", costPP: 130, costClaws: 0, accent: "#FF3366", gifPath: "/assets/gifs-110/shop_10.gif" },
  { id: "shop_11", name: "Imán de Flujo Maxwell", description: "Insignia de bolsillo para dominar leyes de campo.", category: "Coleccionable", costPP: 0, costClaws: 2, accent: "#1F7BAA", gifPath: "/assets/gifs-110/shop_11.gif" },
  { id: "shop_12", name: "Péndulo de Foucault Mini", description: "Demostración portátil de rotación y marcos no inerciales.", category: "Coleccionable", costPP: 0, costClaws: 3, accent: "#D99B26", gifPath: "/assets/gifs-110/shop_12.gif" },
  { id: "shop_13", name: "Prisma Espectral", description: "Descompone señales y ondas en armónicos puros.", category: "Herramienta", costPP: 160, costClaws: 0, accent: "#9C27B0", gifPath: "/assets/gifs-110/shop_13.gif" },
  { id: "shop_14", name: "Cronómetro de Precisión", description: "Entrena tu velocidad en retos de decisión binaria.", category: "Impulso", costPP: 95, costClaws: 0, accent: "#FF3366", gifPath: "/assets/gifs-110/shop_14.gif" },
  { id: "shop_15", name: "Modelo Molecular 3D", description: "Simetrías espaciales y enlaces en tu escritorio.", category: "Coleccionable", costPP: 150, costClaws: 0, accent: "#2D8A56", gifPath: "/assets/gifs-110/shop_15.gif" },
  { id: "shop_16", name: "Batería Voltaica Dorada", description: "Recarga tu energía de estudio sin límites.", category: "Impulso", costPP: 0, costClaws: 3, accent: "#FFD500", gifPath: "/assets/gifs-110/shop_16.gif" },
  { id: "shop_17", name: "Telescopio Orbital UNAM", description: "Observa cónicas y trayectorias keplerianas.", category: "Coleccionable", costPP: 0, costClaws: 4, accent: "#123850", gifPath: "/assets/gifs-110/shop_17.gif" },
  { id: "shop_18", name: "Cofre de Garritas Legendario", description: "Reliquia ceremonial de la Facultad de Ingeniería.", category: "Coleccionable", costPP: 0, costClaws: 5, accent: "#D69A3F", gifPath: "/assets/gifs-110/shop_18.gif" },
];

export const STEM_ACHIEVEMENTS_18: StemAchievementItem[] = [
  { id: "ach_01", title: "Primer Trazo", description: "Completa tu primer nodo STEM en la ruta.", metricKey: "nodesCompleted", target: 1, rewardPP: 25, rewardClaws: 0, accent: "#2D8A56", gifPath: "/assets/gifs-110/ach_01.gif" },
  { id: "ach_02", title: "Estrella Perfecta", description: "Obtén 3 estrellas en al menos 1 nodo.", metricKey: "threeStarNodes", target: 1, rewardPP: 35, rewardClaws: 0, accent: "#D69A3F", gifPath: "/assets/gifs-110/ach_02.gif" },
  { id: "ach_03", title: "Explorador de 3 Materias", description: "Inicia nodos en 3 materias diferentes.", metricKey: "subjectsStarted", target: 3, rewardPP: 50, rewardClaws: 1, accent: "#1E6BFF", gifPath: "/assets/gifs-110/ach_03.gif" },
  { id: "ach_04", title: "Racha de 5 Días", description: "Mantén una racha activa de 5 días.", metricKey: "streak", target: 5, rewardPP: 45, rewardClaws: 1, accent: "#FF3366", gifPath: "/assets/gifs-110/ach_04.gif" },
  { id: "ach_05", title: "Cinco Nodos Dominados", description: "Completa 5 nodos en el mapa Candy Crush.", metricKey: "nodesCompleted", target: 5, rewardPP: 60, rewardClaws: 1, accent: "#00C853", gifPath: "/assets/gifs-110/ach_05.gif" },
  { id: "ach_06", title: "Coleccionista de Mentores", description: "Desbloquea 3 mentores históricos.", metricKey: "unlockedMentors", target: 3, rewardPP: 55, rewardClaws: 1, accent: "#6C4FB3", gifPath: "/assets/gifs-110/ach_06.gif" },
  { id: "ach_07", title: "Ahorrador Puma", description: "Acumula 250 Puma Pesos en tu cuenta.", metricKey: "pumaPesos", target: 250, rewardPP: 40, rewardClaws: 1, accent: "#D99B26", gifPath: "/assets/gifs-110/ach_07.gif" },
  { id: "ach_08", title: "Diez Nodos Completados", description: "Supera 10 nodos de práctica multimodal.", metricKey: "nodesCompleted", target: 10, rewardPP: 80, rewardClaws: 2, accent: "#2B7CB3", gifPath: "/assets/gifs-110/ach_08.gif" },
  { id: "ach_09", title: "Mochila Equipada", description: "Consigue 3 artículos en la Tienda STEM.", metricKey: "inventoryCount", target: 3, rewardPP: 60, rewardClaws: 1, accent: "#C96B33", gifPath: "/assets/gifs-110/ach_09.gif" },
  { id: "ach_10", title: "Nivel 5 de Ingeniería", description: "Alcanza el Nivel 5 en tu perfil.", metricKey: "level", target: 5, rewardPP: 90, rewardClaws: 2, accent: "#9C27B0", gifPath: "/assets/gifs-110/ach_10.gif" },
  { id: "ach_11", title: "Maestro de 5 Estrellas", description: "Logra 3 estrellas en 5 nodos distintos.", metricKey: "threeStarNodes", target: 5, rewardPP: 100, rewardClaws: 2, accent: "#D69A3F", gifPath: "/assets/gifs-110/ach_11.gif" },
  { id: "ach_12", title: "Ruta Intermedia", description: "Inicia al menos 6 materias STEM.", metricKey: "subjectsStarted", target: 6, rewardPP: 110, rewardClaws: 2, accent: "#1F7BAA", gifPath: "/assets/gifs-110/ach_12.gif" },
  { id: "ach_13", title: "Consejo de Sabios", description: "Desbloquea 6 mentores en tu galería.", metricKey: "unlockedMentors", target: 6, rewardPP: 120, rewardClaws: 2, accent: "#2D8A56", gifPath: "/assets/gifs-110/ach_13.gif" },
  { id: "ach_14", title: "Veinte Nodos Superados", description: "Completa 20 nodos en la ruta serpentina.", metricKey: "nodesCompleted", target: 20, rewardPP: 150, rewardClaws: 3, accent: "#1E6BFF", gifPath: "/assets/gifs-110/ach_14.gif" },
  { id: "ach_15", title: "Nivel 10 Universitario", description: "Alcanza el Nivel 10 acumulado.", metricKey: "level", target: 10, rewardPP: 180, rewardClaws: 3, accent: "#6C4FB3", gifPath: "/assets/gifs-110/ach_15.gif" },
  { id: "ach_16", title: "Arsenal Completo", description: "Posee 6 artículos en tu inventario.", metricKey: "inventoryCount", target: 6, rewardPP: 130, rewardClaws: 2, accent: "#B04166", gifPath: "/assets/gifs-110/ach_16.gif" },
  { id: "ach_17", title: "Diez Nodos Perfectos", description: "Obtén 3 estrellas en 10 nodos.", metricKey: "threeStarNodes", target: 10, rewardPP: 200, rewardClaws: 4, accent: "#D69A3F", gifPath: "/assets/gifs-110/ach_17.gif" },
  { id: "ach_18", title: "Leyenda Puma STEM", description: "Inicia 12 materias distintas de ingeniería.", metricKey: "subjectsStarted", target: 12, rewardPP: 300, rewardClaws: 5, accent: "#123850", gifPath: "/assets/gifs-110/ach_18.gif" },
];

export const STEM_MISSIONS_15: StemMissionItem[] = [
  { id: "mis_01", title: "Calentamiento Matemático", description: "Completa 3 nodos en cualquier materia.", cadence: "Diaria", metricKey: "nodesCompleted", target: 3, rewardXP: 35, rewardPP: 30, rewardClaws: 0, accent: "#00C853", gifPath: "/assets/gifs-110/mis_01.gif" },
  { id: "mis_02", title: "Precisión Quirúrgica", description: "Consigue 2 nodos con 3 estrellas.", cadence: "Diaria", metricKey: "threeStarNodes", target: 2, rewardXP: 45, rewardPP: 40, rewardClaws: 0, accent: "#D69A3F", gifPath: "/assets/gifs-110/mis_02.gif" },
  { id: "mis_03", title: "Racha Encendida", description: "Mantén una racha de 3 días o más.", cadence: "Diaria", metricKey: "streak", target: 3, rewardXP: 30, rewardPP: 25, rewardClaws: 0, accent: "#FF3366", gifPath: "/assets/gifs-110/mis_03.gif" },
  { id: "mis_04", title: "Turismo Curricular", description: "Explora al menos 3 materias distintas.", cadence: "Diaria", metricKey: "subjectsStarted", target: 3, rewardXP: 40, rewardPP: 35, rewardClaws: 1, accent: "#1E6BFF", gifPath: "/assets/gifs-110/mis_04.gif" },
  { id: "mis_05", title: "Equipamiento Inicial", description: "Ten al menos 2 artículos en tu inventario.", cadence: "Diaria", metricKey: "inventoryCount", target: 2, rewardXP: 35, rewardPP: 30, rewardClaws: 0, accent: "#9C27B0", gifPath: "/assets/gifs-110/mis_05.gif" },
  { id: "mis_06", title: "Maratón Semanal (6 Nodos)", description: "Completa 6 nodos acumulados.", cadence: "Semanal", metricKey: "nodesCompleted", target: 6, rewardXP: 70, rewardPP: 65, rewardClaws: 1, accent: "#2B7CB3", gifPath: "/assets/gifs-110/mis_06.gif" },
  { id: "mis_07", title: "Círculo de Mentores", description: "Cuenta con 3 mentores desbloqueados.", cadence: "Semanal", metricKey: "unlockedMentors", target: 3, rewardXP: 60, rewardPP: 55, rewardClaws: 1, accent: "#6C4FB3", gifPath: "/assets/gifs-110/mis_07.gif" },
  { id: "mis_08", title: "Subiendo de Nivel", description: "Alcanza al menos el Nivel 4.", cadence: "Semanal", metricKey: "level", target: 4, rewardXP: 80, rewardPP: 70, rewardClaws: 1, accent: "#2D8A56", gifPath: "/assets/gifs-110/mis_08.gif" },
  { id: "mis_09", title: "Perfección en Serie", description: "Acumula 4 nodos con 3 estrellas.", cadence: "Semanal", metricKey: "threeStarNodes", target: 4, rewardXP: 90, rewardPP: 80, rewardClaws: 1, accent: "#D99B26", gifPath: "/assets/gifs-110/mis_09.gif" },
  { id: "mis_10", title: "Tesoro Puma", description: "Reúne 200 Puma Pesos en tu cartera.", cadence: "Semanal", metricKey: "pumaPesos", target: 200, rewardXP: 55, rewardPP: 50, rewardClaws: 1, accent: "#D69A3F", gifPath: "/assets/gifs-110/mis_10.gif" },
  { id: "mis_11", title: "Ruta de 12 Nodos", description: "Completa 12 nodos de la ruta STEM.", cadence: "Hito", metricKey: "nodesCompleted", target: 12, rewardXP: 120, rewardPP: 100, rewardClaws: 2, accent: "#1F7BAA", gifPath: "/assets/gifs-110/mis_11.gif" },
  { id: "mis_12", title: "Polímata en Formación", description: "Inicia 7 materias diferentes.", cadence: "Hito", metricKey: "subjectsStarted", target: 7, rewardXP: 130, rewardPP: 110, rewardClaws: 2, accent: "#B04166", gifPath: "/assets/gifs-110/mis_12.gif" },
  { id: "mis_13", title: "Nivel 7 de Ingeniería", description: "Alcanza el Nivel 7 en tu perfil.", cadence: "Hito", metricKey: "level", target: 7, rewardXP: 140, rewardPP: 120, rewardClaws: 2, accent: "#9C27B0", gifPath: "/assets/gifs-110/mis_13.gif" },
  { id: "mis_14", title: "Coleccionista Avanzado", description: "Desbloquea 5 mentores históricos.", cadence: "Hito", metricKey: "unlockedMentors", target: 5, rewardXP: 150, rewardPP: 130, rewardClaws: 2, accent: "#1E6BFF", gifPath: "/assets/gifs-110/mis_14.gif" },
  { id: "mis_15", title: "Gran Maestro de Nodos", description: "Completa 25 nodos STEM totales.", cadence: "Hito", metricKey: "nodesCompleted", target: 25, rewardXP: 220, rewardPP: 200, rewardClaws: 4, accent: "#123850", gifPath: "/assets/gifs-110/mis_15.gif" },
];

const LOBBY_REFERENTS: StemReferentItem[] = Array.from({ length: 12 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  const id = `lob_${num}`;
  const titles = [
    "Bienvenida Puma Meta",
    "Torneo Vectorial 2026",
    "Dúo Ing. Goyo & Goya",
    "Mapa Serpentino STEM",
    "Laboratorio de Ondas",
    "Compendio 52 Campos",
    "Reto Relámpago Binario",
    "Club de Geometría",
    "Galería Kidcore 110",
    "Taller de Ecuaciones",
    "Noche de Astronomía",
    "Graduación Ingeniería",
  ];
  const accents = ["#1E6BFF", "#D69A3F", "#00C853", "#FF3366", "#9C27B0", "#2B7CB3"];
  return {
    id,
    category: "Lobby",
    title: titles[idx] ?? `Escena Lobby ${num}`,
    subtitle: "Ilustración editorial del Lobby",
    accent: accents[idx % accents.length],
    gifPath: `/assets/gifs-110/${id}.gif`,
  };
});

const STICKER_REFERENTS: StemReferentItem[] = Array.from({ length: 12 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, "0");
  const id = `stk_${num}`;
  const titles = [
    "Sticker Pi Dorado",
    "Sticker Átomo Sketch",
    "Sticker Cohete UNAM",
    "Sticker Integral Feliz",
    "Sticker Garrita Cristal",
    "Sticker Rayo Maxwell",
    "Sticker Cubo 3D",
    "Sticker Brújula Euler",
    "Sticker Estrella 100%",
    "Sticker Llama Racha",
    "Sticker Matriz Mágica",
    "Sticker Corona STEM",
  ];
  const accents = ["#FFD500", "#FF3366", "#1E6BFF", "#00C853", "#9C27B0", "#D69A3F"];
  return {
    id,
    category: "Stickers",
    title: titles[idx] ?? `Sticker ${num}`,
    subtitle: "Sticker Kidcore coleccionable",
    accent: accents[idx % accents.length],
    gifPath: `/assets/gifs-110/${id}.gif`,
  };
});

export const STEM_REFERENTS_110: StemReferentItem[] = [
  ...STEM_SUBJECTS_15.map((m) => ({
    id: m.id,
    category: "Materias" as const,
    title: m.name,
    subtitle: m.difficultyLabel,
    accent: m.accent,
    gifPath: m.gifPath,
  })),
  ...STEM_MENTORS_20.map((m) => ({
    id: m.id,
    category: "Mentores" as const,
    title: m.name,
    subtitle: m.specialty,
    accent: m.accent,
    gifPath: m.gifPath,
  })),
  ...STEM_SHOP_18.map((s) => ({
    id: s.id,
    category: "Tienda" as const,
    title: s.name,
    subtitle: s.category,
    accent: s.accent,
    gifPath: s.gifPath,
  })),
  ...STEM_ACHIEVEMENTS_18.map((a) => ({
    id: a.id,
    category: "Logros" as const,
    title: a.title,
    subtitle: a.description,
    accent: a.accent,
    gifPath: a.gifPath,
  })),
  ...STEM_MISSIONS_15.map((m) => ({
    id: m.id,
    category: "Misiones" as const,
    title: m.title,
    subtitle: `Misión ${m.cadence}`,
    accent: m.accent,
    gifPath: m.gifPath,
  })),
  ...LOBBY_REFERENTS,
  ...STICKER_REFERENTS,
];

interface SubjectDidacticBank {
  glossary: GlossarySymbol[];
  formulaAnatomy: FormulaAnatomy;
  mcPool: Omit<MultipleChoiceQuestion, "id" | "type">[];
  openPool: Omit<OpenInputQuestion, "id" | "type">[];
  swipePool: Omit<TinderSwipeQuestion, "id" | "type">[];
  binaryPool: Omit<ForcedBinaryQuestion, "id" | "type">[];
  blanksPool: Omit<FillBlanksQuestion, "id" | "type">[];
}

const DIDACTIC_BANK: Record<string, SubjectDidacticBank> = {
  mat_01: {
    glossary: [
      { symbol: "≡", reading: "Es congruente con", meaning: "Mismo residuo al dividir entre n", unit: "Enteros Z" },
      { symbol: "mod n", reading: "Módulo ene", meaning: "Divisor de referencia para el residuo", unit: "n > 0" },
      { symbol: "mcd(a,b)", reading: "Máximo común divisor", meaning: "Mayor entero que divide a ambos", unit: "Enteros" },
      { symbol: "φ(n)", reading: "Función phi de Euler", meaning: "Cantidad de coprimos menores que n", unit: "Conteo" },
    ],
    formulaAnatomy: {
      title: "Relación de Congruencia Modular",
      formulaText: "a ≡ b (mod n)",
      summary: "Significa que n divide exactamente a la diferencia (a - b).",
      parts: [
        { token: "a", label: "Dividendo", explanation: "Número inicial que evaluamos en el reloj modular.", accent: "#1E6BFF" },
        { token: "≡", label: "Congruencia", explanation: "Indica equivalencia de residuos módulo n.", accent: "#D69A3F" },
        { token: "b", label: "Residuo", explanation: "Representante canónico entre 0 y n-1.", accent: "#00C853" },
        { token: "(mod n)", label: "Módulo", explanation: "Tamaño del ciclo o base modular.", accent: "#9C27B0" },
      ],
    },
    mcPool: [
      { prompt: "¿Cuál es el valor de 17 mod 5?", options: ["1", "2", "3", "4"], correctIndex: 1, explanation: "17 = 3×5 + 2, por lo tanto el residuo es 2." },
      { prompt: "¿Cuál es el mcd(24, 36)?", options: ["6", "8", "12", "18"], correctIndex: 2, explanation: "12 es el mayor entero que divide a 24 y a 36." },
    ],
    openPool: [
      { prompt: "Calcula el residuo de 29 mod 6:", acceptedAnswers: ["5"], placeholder: "Ej. 5", hint: "6 × 4 = 24", explanation: "29 - 24 = 5." },
      { prompt: "¿Cuánto vale 100 mod 7?", acceptedAnswers: ["2"], placeholder: "Ej. 2", hint: "7 × 14 = 98", explanation: "100 - 98 = 2." },
    ],
    swipePool: [
      { statement: "15 ≡ 3 (mod 4) es verdadero porque 15 - 3 = 12 es múltiplo de 4.", isTrue: true, explanation: "12 / 4 = 3 exacto." },
      { statement: "Todo número par mayor que 2 es primo.", isTrue: false, explanation: "Ningún par mayor que 2 es primo porque es divisible entre 2." },
    ],
    binaryPool: [
      { prompt: "¿Cuál es primo?", leftOption: "29", rightOption: "27", correctSide: "left", timeLimitSec: 12, explanation: "27 = 3×9, mientras 29 solo se divide entre 1 y 29." },
      { prompt: "¿Resultado de 14 mod 5?", leftOption: "4", rightOption: "3", correctSide: "left", timeLimitSec: 12, explanation: "14 = 2×5 + 4." },
    ],
    blanksPool: [
      { prompt: "Completa la división euclidiana:", segments: ["a = q · ", " + ", ""], blanksCount: 2, bank: ["n", "r", "0", "a"], correctTokens: ["n", "r"], explanation: "Todo entero a se escribe como cociente q por divisor n más residuo r." },
    ],
  },
  mat_02: {
    glossary: [
      { symbol: "⊥", reading: "Perpendicular a", meaning: "Forma un ángulo recto de 90 grados", unit: "Grados" },
      { symbol: "∥", reading: "Paralela a", meaning: "Rectas coplanares que nunca se cruzan", unit: "Plano" },
      { symbol: "π", reading: "Pi", meaning: "Razón entre circunferencia y diámetro", unit: "Adimensional" },
      { symbol: "△", reading: "Triángulo", meaning: "Polígono de tres lados y ángulos internos 180°", unit: "Figura" },
    ],
    formulaAnatomy: {
      title: "Teorema de Pitágoras",
      formulaText: "a^2 + b^2 = c^2",
      summary: "En todo triángulo rectángulo, la suma de cuadrados de los catetos iguala al cuadrado de la hipotenusa.",
      parts: [
        { token: "a^2", label: "Cateto a", explanation: "Área del cuadrado construido sobre el primer cateto.", accent: "#1E6BFF" },
        { token: "b^2", label: "Cateto b", explanation: "Área del cuadrado sobre el segundo cateto.", accent: "#00C853" },
        { token: "=", label: "Igualdad", explanation: "Conservación de áreas en triángulo rectángulo.", accent: "#D69A3F" },
        { token: "c^2", label: "Hipotenusa", explanation: "Lado opuesto al ángulo de 90° al cuadrado.", accent: "#FF3366" },
      ],
    },
    mcPool: [
      { prompt: "Si los catetos miden 3 y 4, ¿cuánto mide la hipotenusa?", options: ["5", "6", "7", "25"], correctIndex: 0, explanation: "√(3² + 4²) = √(9 + 16) = √25 = 5." },
      { prompt: "¿Cuánto suman los ángulos internos de cualquier triángulo euclidiano?", options: ["90°", "180°", "270°", "360°"], correctIndex: 1, explanation: "La suma siempre es 180° (π rad)." },
    ],
    openPool: [
      { prompt: "Hipotenusa de un triángulo con catetos 6 y 8:", acceptedAnswers: ["10"], placeholder: "Ej. 10", hint: "6² + 8² = 100", explanation: "√100 = 10." },
      { prompt: "Área de un círculo de radio r = 3 (en términos de π, ej: 9π):", acceptedAnswers: ["9π", "9pi"], placeholder: "9π", hint: "A = π · r²", explanation: "π · 3² = 9π." },
    ],
    swipePool: [
      { statement: "Un triángulo equilátero tiene sus tres ángulos iguales a 60°.", isTrue: true, explanation: "180° / 3 = 60°." },
      { statement: "El perímetro de un círculo se calcula como π·r².", isTrue: false, explanation: "π·r² es el área; el perímetro es 2πr." },
    ],
    binaryPool: [
      { prompt: "Terna pitagórica válida:", leftOption: "(5, 12, 13)", rightOption: "(5, 10, 12)", correctSide: "left", timeLimitSec: 12, explanation: "5² + 12² = 25 + 144 = 169 = 13²." },
      { prompt: "Ángulo recto equivale a:", leftOption: "90°", rightOption: "180°", correctSide: "left", timeLimitSec: 12, explanation: "Un ángulo recto mide 90°." },
    ],
    blanksPool: [
      { prompt: "Completa el área del triángulo:", segments: ["A = (", " × ", ") / 2"], blanksCount: 2, bank: ["base", "altura", "radio", "π"], correctTokens: ["base", "altura"], explanation: "El área es base por altura dividido entre 2." },
    ],
  },
  mat_03: {
    glossary: [
      { symbol: "x", reading: "Incógnita", meaning: "Variable cuyo valor satisface la igualdad", unit: "Real" },
      { symbol: "Δ", reading: "Discriminante", meaning: "b² - 4ac, define cuántas raíces reales existen", unit: "Real" },
      { symbol: "±", reading: "Más menos", meaning: "Indica dos ramas posibles de solución", unit: "Operador" },
      { symbol: "√", reading: "Raíz cuadrada", meaning: "Operación inversa a elevar al cuadrado", unit: "Radical" },
    ],
    formulaAnatomy: {
      title: "Fórmula General Cuadrática",
      formulaText: "x = (-b ± √(b^2 - 4ac)) / 2a",
      summary: "Resuelve ax² + bx + c = 0 para cualquier a ≠ 0.",
      parts: [
        { token: "-b", label: "Eje de simetría", explanation: "Desplaza el vértice de la parábola.", accent: "#1E6BFF" },
        { token: "± √(b^2 - 4ac)", label: "Discriminante", explanation: "Si Δ > 0 hay 2 raíces reales; si Δ = 0 hay 1.", accent: "#FF3366" },
        { token: "/ 2a", label: "Escala", explanation: "Normaliza por el doble del coeficiente cuadrático.", accent: "#00C853" },
      ],
    },
    mcPool: [
      { prompt: "Resuelve 3x - 9 = 12:", options: ["x = 1", "x = 5", "x = 7", "x = 21"], correctIndex: 2, explanation: "3x = 21 ⇒ x = 7." },
      { prompt: "Factoriza x² - 9:", options: ["(x-3)²", "(x+3)(x-3)", "(x+9)(x-1)", "x(x-9)"], correctIndex: 1, explanation: "Diferencia de cuadrados: (x+3)(x-3)." },
    ],
    openPool: [
      { prompt: "Valor positivo de x en x² - 16 = 0:", acceptedAnswers: ["4"], placeholder: "Ej. 4", hint: "x² = 16", explanation: "√16 = 4." },
      { prompt: "Si 2x + 5 = 19, ¿cuánto vale x?", acceptedAnswers: ["7"], placeholder: "Ej. 7", hint: "2x = 14", explanation: "14 / 2 = 7." },
    ],
    swipePool: [
      { statement: "(a + b)² es igual a a² + 2ab + b².", isTrue: true, explanation: "Binomio al cuadrado incluye el doble producto 2ab." },
      { statement: "(a + b)² es igual a a² + b² para todo a, b.", isTrue: false, explanation: "Falta el término cruzado 2ab." },
    ],
    binaryPool: [
      { prompt: "Solución de 5x = 35:", leftOption: "x = 7", rightOption: "x = 6", correctSide: "left", timeLimitSec: 12, explanation: "35 / 5 = 7." },
      { prompt: "Si Δ < 0 en ax²+bx+c=0:", leftOption: "Raíces complejas", rightOption: "Dos raíces reales", correctSide: "left", timeLimitSec: 12, explanation: "Raíz de negativo produce raíces complejas conjugadas." },
    ],
    blanksPool: [
      { prompt: "Completa el binomio al cuadrado:", segments: ["(x + 3)^2 = x^2 + ", " + ", ""], blanksCount: 2, bank: ["6x", "9", "3x", "6"], correctTokens: ["6x", "9"], explanation: "2(3)x = 6x y 3² = 9." },
    ],
  },
  mat_04: {
    glossary: [
      { symbol: "θ", reading: "Theta", meaning: "Ángulo medido en radianes o grados", unit: "rad / °" },
      { symbol: "sin(θ)", reading: "Seno de theta", meaning: "Coordenada vertical y en el círculo unitario", unit: "[-1, 1]" },
      { symbol: "cos(θ)", reading: "Coseno de theta", meaning: "Coordenada horizontal x en el círculo unitario", unit: "[-1, 1]" },
      { symbol: "rad", reading: "Radián", meaning: "Ángulo cuyo arco mide igual que el radio", unit: "2π = 360°" },
    ],
    formulaAnatomy: {
      title: "Identidad Pitagórica Fundamental",
      formulaText: "sin^2(θ) + cos^2(θ) = 1",
      summary: "Todo punto (cos θ, sin θ) pertenece a la circunferencia de radio 1.",
      parts: [
        { token: "sin^2(θ)", label: "Altura²", explanation: "Cuadrado de la proyección vertical.", accent: "#FF3366" },
        { token: "cos^2(θ)", label: "Base²", explanation: "Cuadrado de la proyección horizontal.", accent: "#1E6BFF" },
        { token: "= 1", label: "Radio²", explanation: "El radio del círculo unitario siempre vale 1.", accent: "#D69A3F" },
      ],
    },
    mcPool: [
      { prompt: "¿Cuánto vale sin(π/2)?", options: ["0", "1/2", "1", "-1"], correctIndex: 2, explanation: "En π/2 rad (90°), el punto es (0, 1), así que sin(π/2) = 1." },
      { prompt: "¿A cuántos grados equivale π/3 radianes?", options: ["30°", "45°", "60°", "90°"], correctIndex: 2, explanation: "180° / 3 = 60°." },
    ],
    openPool: [
      { prompt: "Valor exacto de cos(0):", acceptedAnswers: ["1"], placeholder: "Ej. 1", hint: "En θ=0 el punto es (1,0)", explanation: "cos(0) = 1." },
      { prompt: "Convierte π/4 rad a grados (solo número):", acceptedAnswers: ["45", "45°"], placeholder: "45", hint: "180 / 4", explanation: "π/4 rad = 45°." },
    ],
    swipePool: [
      { statement: "tan(θ) se define como sin(θ) / cos(θ) siempre que cos(θ) ≠ 0.", isTrue: true, explanation: "Cociente entre cateto opuesto y adyacente." },
      { statement: "sin(0) es igual a 1.", isTrue: false, explanation: "sin(0) = 0; cos(0) = 1." },
    ],
    binaryPool: [
      { prompt: "¿Cuál vale 1/2?", leftOption: "sin(30°)", rightOption: "cos(30°)", correctSide: "left", timeLimitSec: 12, explanation: "sin(30°) = 1/2 y cos(30°) = √3/2." },
      { prompt: "¿Período de sin(θ)?", leftOption: "2π", rightOption: "π", correctSide: "left", timeLimitSec: 12, explanation: "Una vuelta completa al círculo unitario es 2π." },
    ],
    blanksPool: [
      { prompt: "Completa la identidad trigonométrica:", segments: ["sin^2(θ) + ", " = ", ""], blanksCount: 2, bank: ["cos^2(θ)", "1", "tan(θ)", "0"], correctTokens: ["cos^2(θ)", "1"], explanation: "sin²θ + cos²θ = 1." },
    ],
  },
  mat_05: {
    glossary: [
      { symbol: "∪", reading: "Unión", meaning: "Elementos en A o en B (o ambos)", unit: "Conjuntos" },
      { symbol: "∩", reading: "Intersección", meaning: "Elementos comunes a A y B", unit: "Conjuntos" },
      { symbol: "∈", reading: "Pertenece a", meaning: "Indica que un elemento está dentro del conjunto", unit: "Relación" },
      { symbol: "∅", reading: "Conjunto vacío", meaning: "Conjunto sin ningún elemento", unit: "|∅| = 0" },
    ],
    formulaAnatomy: {
      title: "Ley de De Morgan para Conjuntos",
      formulaText: "(A ∪ B)^c = A^c ∩ B^c",
      summary: "El complemento de la unión es la intersección de los complementos.",
      parts: [
        { token: "(A ∪ B)^c", label: "Negación de unión", explanation: "Elementos que no están ni en A ni en B.", accent: "#6C4FB3" },
        { token: "A^c ∩ B^c", label: "Intersección externa", explanation: "Elementos fuera de A y fuera de B simultáneamente.", accent: "#1E6BFF" },
      ],
    },
    mcPool: [
      { prompt: "Si A = {1,2,3} y B = {3,4}, ¿qué es A ∩ B?", options: ["{1,2}", "{3}", "{1,2,3,4}", "∅"], correctIndex: 1, explanation: "El único elemento común es 3." },
      { prompt: "¿Cuántos subconjuntos tiene un conjunto de 3 elementos?", options: ["3", "6", "8", "9"], correctIndex: 2, explanation: "2³ = 8 subconjuntos en el conjunto potencia." },
    ],
    openPool: [
      { prompt: "Cardinalidad de A ∪ B si A={1,2} y B={2,3,4}:", acceptedAnswers: ["4"], placeholder: "Ej. 4", hint: "Cuenta sin repetir el 2", explanation: "{1,2,3,4} tiene 4 elementos." },
    ],
    swipePool: [
      { statement: "El conjunto vacío ∅ es subconjunto de cualquier conjunto A.", isTrue: true, explanation: "Por vacuidad lógica, todo conjunto contiene al vacío." },
      { statement: "A ∩ ∅ es igual a A.", isTrue: false, explanation: "La intersección con el vacío siempre es ∅." },
    ],
    binaryPool: [
      { prompt: "Negación de 'P ∧ Q' (P y Q):", leftOption: "¬P ∨ ¬Q", rightOption: "¬P ∧ ¬Q", correctSide: "left", timeLimitSec: 12, explanation: "Por De Morgan, negar 'y' produce 'o'." },
    ],
    blanksPool: [
      { prompt: "Completa el principio de inclusión-exclusión:", segments: ["|A ∪ B| = |A| + |B| - ", ""], blanksCount: 1, bank: ["|A ∩ B|", "|∅|", "|A|"], correctTokens: ["|A ∩ B|"], explanation: "Se resta la intersección para no contarla dos veces." },
    ],
  },
  mat_06: {
    glossary: [
      { symbol: "P(A)", reading: "Probabilidad de A", meaning: "Medida entre 0 y 1 de ocurrencia del evento", unit: "[0, 1]" },
      { symbol: "P(A|B)", reading: "Probabilidad condicional", meaning: "Probabilidad de A sabiendo que ocurrió B", unit: "[0, 1]" },
      { symbol: "μ", reading: "Media o esperanza", meaning: "Valor esperado promedio de la variable", unit: "E[X]" },
      { symbol: "σ²", reading: "Varianza", meaning: "Dispersión cuadrática respecto a la media", unit: "Var(X)" },
    ],
    formulaAnatomy: {
      title: "Teorema de Bayes",
      formulaText: "P(A|B) = P(B|A) · P(A) / P(B)",
      summary: "Actualiza la probabilidad previa P(A) tras observar la evidencia B.",
      parts: [
        { token: "P(A|B)", label: "Posterior", explanation: "Creencia actualizada después de ver B.", accent: "#1E6BFF" },
        { token: "P(B|A)", label: "Verosimilitud", explanation: "Qué tan probable es B si A es cierto.", accent: "#00C853" },
        { token: "P(A)", label: "Prior", explanation: "Probabilidad inicial antes de la evidencia.", accent: "#D69A3F" },
      ],
    },
    mcPool: [
      { prompt: "Al lanzar un dado justo de 6 caras, ¿probabilidad de sacar un número par?", options: ["1/6", "1/3", "1/2", "2/3"], correctIndex: 2, explanation: "Hay 3 pares {2,4,6} de 6 posibles: 3/6 = 1/2." },
    ],
    openPool: [
      { prompt: "Si P(A) = 0.35, ¿cuánto vale P(A^c)?", acceptedAnswers: ["0.65", ".65"], placeholder: "0.65", hint: "1 - P(A)", explanation: "1 - 0.35 = 0.65." },
    ],
    swipePool: [
      { statement: "La suma de las probabilidades de todos los eventos elementales de Ω es 1.", isTrue: true, explanation: "Axioma fundamental de Kolmogorov." },
      { statement: "Una probabilidad puede valer 1.25 en eventos muy seguros.", isTrue: false, explanation: "Toda probabilidad está acotada entre 0 y 1." },
    ],
    binaryPool: [
      { prompt: "Si A y B son independientes:", leftOption: "P(A∩B)=P(A)P(B)", rightOption: "P(A∩B)=0", correctSide: "left", timeLimitSec: 12, explanation: "Independencia multiplica probabilidades." },
    ],
    blanksPool: [
      { prompt: "Completa la regla condicional:", segments: ["P(A|B) = P(A ∩ B) / ", ""], blanksCount: 1, bank: ["P(B)", "P(A)", "1"], correctTokens: ["P(B)"], explanation: "Se divide entre la probabilidad del evento condicionante B." },
    ],
  },
  mat_07: {
    glossary: [
      { symbol: "d/dx", reading: "Derivada respecto a x", meaning: "Tasa instantánea de cambio o pendiente tangente", unit: "Razón" },
      { symbol: "∫", reading: "Integral", meaning: "Suma continua o área bajo la curva", unit: "Área" },
      { symbol: "lim", reading: "Límite", meaning: "Valor al que se acerca la función", unit: "Análisis" },
      { symbol: "∞", reading: "Infinito", meaning: "Crecimiento sin cota superior", unit: "Extendido" },
    ],
    formulaAnatomy: {
      title: "Regla de la Potencia y Derivada",
      formulaText: "d/dx (x^n) = n · x^(n-1)",
      summary: "El exponente baja multiplicando y se reduce en una unidad.",
      parts: [
        { token: "d/dx", label: "Operador diferencial", explanation: "Calcula la razón de cambio respecto a x.", accent: "#C96B33" },
        { token: "n", label: "Factor exponente", explanation: "El exponente original pasa a multiplicar.", accent: "#1E6BFF" },
        { token: "x^(n-1)", label: "Nuevo grado", explanation: "El grado polinomial disminuye en 1.", accent: "#00C853" },
      ],
    },
    mcPool: [
      { prompt: "¿Cuál es la derivada de f(x) = x³?", options: ["x²", "3x²", "3x³", "x⁴/4"], correctIndex: 1, explanation: "Baja el 3 y el exponente queda 3-1 = 2: 3x²." },
      { prompt: "¿Cuál es ∫ 2x dx?", options: ["2", "x² + C", "2x² + C", "x + C"], correctIndex: 1, explanation: "La derivada de x² es 2x." },
    ],
    openPool: [
      { prompt: "Evalúa la derivada de f(x) = 5x² en x = 2:", acceptedAnswers: ["20"], placeholder: "Ej. 20", hint: "f'(x) = 10x", explanation: "10(2) = 20." },
      { prompt: "Calcula ∫₀² 3x² dx:", acceptedAnswers: ["8"], placeholder: "Ej. 8", hint: "[x³] de 0 a 2", explanation: "2³ - 0³ = 8." },
    ],
    swipePool: [
      { statement: "La derivada de una constante c respecto a x siempre es 0.", isTrue: true, explanation: "Una constante no cambia al variar x." },
      { statement: "La derivada de e^x es x·e^(x-1).", isTrue: false, explanation: "e^x es su propia derivada: d/dx(e^x) = e^x." },
    ],
    binaryPool: [
      { prompt: "Derivada de sin(x):", leftOption: "cos(x)", rightOption: "-cos(x)", correctSide: "left", timeLimitSec: 12, explanation: "d/dx sin(x) = cos(x)." },
      { prompt: "Derivada de ln(x):", leftOption: "1/x", rightOption: "e^x", correctSide: "left", timeLimitSec: 12, explanation: "Para x > 0, d/dx ln(x) = 1/x." },
    ],
    blanksPool: [
      { prompt: "Completa el Teorema Fundamental del Cálculo:", segments: ["∫_a^b f'(x) dx = ", " - ", ""], blanksCount: 2, bank: ["f(b)", "f(a)", "0", "f'(b)"], correctTokens: ["f(b)", "f(a)"], explanation: "La integral de la derivada evalúa la primitiva en los extremos." },
    ],
  },
  mat_08: {
    glossary: [
      { symbol: "det(A)", reading: "Determinante de A", meaning: "Factor de escala de volumen; 0 si es singular", unit: "Escalar" },
      { symbol: "A⁻¹", reading: "Matriz inversa", meaning: "Cumple A · A⁻¹ = I", unit: "Matriz" },
      { symbol: "λ", reading: "Eigenvalor", meaning: "Factor de estiramiento en dirección propia", unit: "Escalar" },
      { symbol: "Aᵀ", reading: "Transpuesta", meaning: "Intercambia filas por columnas", unit: "Matriz" },
    ],
    formulaAnatomy: {
      title: "Ecuación de Eigenvalores",
      formulaText: "A v = λ v",
      summary: "Un eigenvector v no cambia de dirección al aplicar la transformación A, solo escala por λ.",
      parts: [
        { token: "A", label: "Operador lineal", explanation: "Matriz cuadrada que transforma el espacio.", accent: "#247A4B" },
        { token: "v", label: "Eigenvector", explanation: "Dirección invariante distinta del vector cero.", accent: "#1E6BFF" },
        { token: "λ", label: "Eigenvalor", explanation: "Escalar que estira, encoge o invierte a v.", accent: "#D69A3F" },
      ],
    },
    mcPool: [
      { prompt: "Determinante de [[3, 1], [2, 4]]:", options: ["10", "12", "14", "8"], correctIndex: 0, explanation: "3×4 - 1×2 = 12 - 2 = 10." },
    ],
    openPool: [
      { prompt: "Producto punto de (2, 3) · (4, 1):", acceptedAnswers: ["11"], placeholder: "Ej. 11", hint: "2×4 + 3×1", explanation: "8 + 3 = 11." },
    ],
    swipePool: [
      { statement: "Si det(A) = 0, la matriz A no tiene inversa.", isTrue: true, explanation: "Una matriz singular colapsa el volumen y no es invertible." },
      { statement: "La multiplicación de matrices siempre es conmutativa (AB = BA).", isTrue: false, explanation: "En general AB ≠ BA." },
    ],
    binaryPool: [
      { prompt: "Traza de [[5, 2], [1, 3]]:", leftOption: "8", rightOption: "13", correctSide: "left", timeLimitSec: 12, explanation: "Suma de diagonal: 5 + 3 = 8." },
    ],
    blanksPool: [
      { prompt: "Completa la condición de ortogonalidad:", segments: ["u · v = ", " ⇒ u ", " v"], blanksCount: 2, bank: ["0", "⊥", "1", "∥"], correctTokens: ["0", "⊥"], explanation: "Producto punto cero implica vectores perpendiculares." },
    ],
  },
  mat_09: {
    glossary: [
      { symbol: "∇", reading: "Nabla", meaning: "Operador diferencial vectorial (∂/∂x, ∂/∂y, ∂/∂z)", unit: "Operador" },
      { symbol: "∇f", reading: "Gradiente de f", meaning: "Dirección de máximo crecimiento de un campo escalar", unit: "Vector" },
      { symbol: "∇·F", reading: "Divergencia", meaning: "Densidad de flujo saliente en un punto", unit: "Escalar" },
      { symbol: "∇×F", reading: "Rotacional", meaning: "Tendencia de giro local del campo vectorial", unit: "Vector" },
    ],
    formulaAnatomy: {
      title: "Teorema de Stokes",
      formulaText: "∮_∂S F · dr = ∬_S (∇ × F) · dS",
      summary: "La circulación en la frontera ∂S iguala el flujo del rotacional sobre la superficie S.",
      parts: [
        { token: "∮_∂S F · dr", label: "Circulación", explanation: "Integral de línea cerrada en el borde.", accent: "#1E6BFF" },
        { token: "∇ × F", label: "Rotacional", explanation: "Vorticidad microscópica del campo.", accent: "#FF3366" },
        { token: "dS", label: "Elemento de área", explanation: "Vector normal multiplicado por dA.", accent: "#00C853" },
      ],
    },
    mcPool: [
      { prompt: "Si f(x,y) = x² + y², ¿cuál es ∇f?", options: ["(2x, 2y)", "(x, y)", "2x + 2y", "(2, 2)"], correctIndex: 0, explanation: "∇f = (∂f/∂x, ∂f/∂y) = (2x, 2y)." },
    ],
    openPool: [
      { prompt: "Divergencia ∇·F de F(x,y,z) = (2x, 3y, 4z):", acceptedAnswers: ["9"], placeholder: "Ej. 9", hint: "∂Fx/∂x + ∂Fy/∂y + ∂Fz/∂z", explanation: "2 + 3 + 4 = 9." },
    ],
    swipePool: [
      { statement: "El rotacional de cualquier campo gradiente (∇ × ∇f) es idénticamente cero.", isTrue: true, explanation: "Todo campo conservativo es irrotacional." },
      { statement: "El gradiente ∇f de un campo escalar devuelve otro escalar.", isTrue: false, explanation: "El gradiente devuelve un vector." },
    ],
    binaryPool: [
      { prompt: "Dirección de máximo ascenso:", leftOption: "∇f", rightOption: "-∇f", correctSide: "left", timeLimitSec: 12, explanation: "+∇f apunta al ascenso máximo." },
    ],
    blanksPool: [
      { prompt: "Completa la identidad vectorial:", segments: ["∇ · (∇ × F) = ", ""], blanksCount: 1, bank: ["0", "1", "∇f"], correctTokens: ["0"], explanation: "La divergencia de un rotacional siempre es cero." },
    ],
  },
  mat_10: {
    glossary: [
      { symbol: "dy/dx", reading: "Primera derivada", meaning: "Tasa de cambio de y respecto a x", unit: "EDO 1er orden" },
      { symbol: "y''", reading: "Segunda derivada", meaning: "Aceleración o curvatura de y", unit: "EDO 2do orden" },
      { symbol: "ω₀", reading: "Frecuencia natural", meaning: "√(k/m) en el oscilador armónico", unit: "rad/s" },
      { symbol: "ℒ{f}", reading: "Transformada de Laplace", meaning: "Convierte derivadas en polinomios en s", unit: "Dominio s" },
    ],
    formulaAnatomy: {
      title: "Oscilador Armónico Simple",
      formulaText: "x'' + ω₀^2 x = 0",
      summary: "Describe vibraciones sin amortiguamiento cuya solución es combinación de senos y cosenos.",
      parts: [
        { token: "x''", label: "Aceleración", explanation: "Segunda derivada temporal de la posición.", accent: "#FF3366" },
        { token: "ω₀^2", label: "Rigidez normalizada", explanation: "Cuadrado de la frecuencia angular natural.", accent: "#C96B33" },
        { token: "x", label: "Desplazamiento", explanation: "Fuerza restauradora proporcional y opuesta.", accent: "#1E6BFF" },
      ],
    },
    mcPool: [
      { prompt: "Solución general de dy/dx = 3y:", options: ["y = C·e^(3x)", "y = 3x + C", "y = C·x³", "y = sin(3x)"], correctIndex: 0, explanation: "Separando variables: dy/y = 3dx ⇒ y = C·e^(3x)." },
    ],
    openPool: [
      { prompt: "Si x'' + 9x = 0, ¿cuánto vale ω₀?", acceptedAnswers: ["3"], placeholder: "Ej. 3", hint: "ω₀² = 9", explanation: "√9 = 3." },
    ],
    swipePool: [
      { statement: "Una EDO de primer orden separable puede integrarse agrupando y con dy y x con dx.", isTrue: true, explanation: "Es el método de separación de variables." },
      { statement: "La ecuación y'' + y = 0 solo tiene la solución trivial y = 0.", isTrue: false, explanation: "Tiene soluciones oscilatorias A cos(x) + B sin(x)." },
    ],
    binaryPool: [
      { prompt: "Orden de y''' + 2y' = x:", leftOption: "Orden 3", rightOption: "Orden 2", correctSide: "left", timeLimitSec: 12, explanation: "El orden es la derivada más alta presente." },
    ],
    blanksPool: [
      { prompt: "Completa la ecuación característica:", segments: ["r^2 + ", " = 0 ⇒ r = ±i", ""], blanksCount: 2, bank: ["ω₀^2", "ω₀", "1", "0"], correctTokens: ["ω₀^2", "ω₀"], explanation: "Raíces imaginarias puras ±iω₀ generan oscilación." },
    ],
  },
  mat_11: {
    glossary: [
      { symbol: "ℱ{f}", reading: "Transformada de Fourier", meaning: "Descompone una señal temporal en frecuencias", unit: "Dominio ω" },
      { symbol: "ω", reading: "Frecuencia angular", meaning: "2πf, rapidez de oscilación", unit: "rad/s" },
      { symbol: "e^(-iωt)", reading: "Núcleo complejo", meaning: "Base armónica compleja de Euler", unit: "Complejo" },
      { symbol: "*", reading: "Convolución", meaning: "Fusión integral de dos señales o filtros", unit: "Operación" },
    ],
    formulaAnatomy: {
      title: "Fórmula de Euler Armónica",
      formulaText: "e^(iθ) = cos(θ) + i sin(θ)",
      summary: "Conecta exponenciales complejas con oscilaciones trigonométricas.",
      parts: [
        { token: "e^(iθ)", label: "Fasor unitario", explanation: "Rotación pura en el plano complejo.", accent: "#C88A1E" },
        { token: "cos(θ)", label: "Parte real", explanation: "Componente en fase.", accent: "#1E6BFF" },
        { token: "i sin(θ)", label: "Parte imaginaria", explanation: "Componente en cuadratura.", accent: "#9C27B0" },
      ],
    },
    mcPool: [
      { prompt: "¿Cuánto vale e^(iπ) + 1?", options: ["-1", "0", "1", "2"], correctIndex: 1, explanation: "Identidad de Euler: e^(iπ) = -1, por lo que -1 + 1 = 0." },
    ],
    openPool: [
      { prompt: "Si f = 50 Hz, ¿cuánto vale ω/π? (ω = 2πf):", acceptedAnswers: ["100"], placeholder: "100", hint: "2 × 50", explanation: "ω = 100π rad/s." },
    ],
    swipePool: [
      { statement: "La convolución en el tiempo equivale a multiplicación en el dominio de la frecuencia.", isTrue: true, explanation: "Propiedad central del Teorema de Convolución." },
      { statement: "Un pulso muy angosto en el tiempo tiene un espectro muy angosto en frecuencia.", isTrue: false, explanation: "Principio de incertidumbre tiempo-frecuencia: si uno es angosto, el otro es ancho." },
    ],
    binaryPool: [
      { prompt: "Frecuencia angular ω:", leftOption: "2πf", rightOption: "f / 2π", correctSide: "left", timeLimitSec: 12, explanation: "ω = 2πf rad/s." },
    ],
    blanksPool: [
      { prompt: "Completa el teorema de Parseval (energía):", segments: ["∫ |f(t)|^2 dt = ", " ∫ |F(ω)|^2 dω"], blanksCount: 1, bank: ["1/(2π)", "2π", "0"], correctTokens: ["1/(2π)"], explanation: "La energía total se conserva entre tiempo y frecuencia." },
    ],
  },
  mat_12: {
    glossary: [
      { symbol: "F", reading: "Fuerza neta", meaning: "Interacción que cambia el momento lineal", unit: "Newtons (N)" },
      { symbol: "L = T - V", reading: "Lagrangiano", meaning: "Energía cinética menos energía potencial", unit: "Joules (J)" },
      { symbol: "p", reading: "Momento lineal", meaning: "Masa por velocidad (m·v)", unit: "kg·m/s" },
      { symbol: "τ", reading: "Torque", meaning: "Momento de fuerza r × F", unit: "N·m" },
    ],
    formulaAnatomy: {
      title: "Ecuación de Euler-Lagrange",
      formulaText: "d/dt (∂L/∂q̇) - ∂L/∂q = 0",
      summary: "Obtiene las ecuaciones de movimiento desde el principio de mínima acción.",
      parts: [
        { token: "L", label: "Lagrangiano", explanation: "Diferencia entre energía cinética T y potencial V.", accent: "#D69A3F" },
        { token: "∂L/∂q̇", label: "Momento generalizado", explanation: "Derivada respecto a la velocidad generalizada.", accent: "#1E6BFF" },
        { token: "∂L/∂q", label: "Fuerza generalizada", explanation: "Gradiente respecto a la coordenada q.", accent: "#00C853" },
      ],
    },
    mcPool: [
      { prompt: "Energía cinética de una masa de 2 kg moviéndose a 3 m/s:", options: ["3 J", "6 J", "9 J", "18 J"], correctIndex: 2, explanation: "T = ½ m v² = ½ (2)(9) = 9 J." },
    ],
    openPool: [
      { prompt: "Fuerza F = m·a para m = 4 kg y a = 5 m/s² (en N):", acceptedAnswers: ["20", "20N"], placeholder: "20", hint: "4 × 5", explanation: "F = 20 N." },
    ],
    swipePool: [
      { statement: "Si el torque neto sobre un sistema es cero, el momento angular se conserva.", isTrue: true, explanation: "τ = dL/dt = 0 ⇒ L constante." },
      { statement: "El Lagrangiano se define como T + V.", isTrue: false, explanation: "L = T - V; T + V es el Hamiltoniano (energía total)." },
    ],
    binaryPool: [
      { prompt: "Unidad SI de energía:", leftOption: "Joule", rightOption: "Watt", correctSide: "left", timeLimitSec: 12, explanation: "Joule mide energía; Watt mide potencia (J/s)." },
    ],
    blanksPool: [
      { prompt: "Completa la conservación de energía mecánica:", segments: ["T₁ + V₁ = ", " + ", ""], blanksCount: 2, bank: ["T₂", "V₂", "0", "F"], correctTokens: ["T₂", "V₂"], explanation: "En fuerzas conservativas, T + V permanece constante." },
    ],
  },
  mat_13: {
    glossary: [
      { symbol: "S", reading: "Entropía", meaning: "Medida de desorden o microestados accesibles", unit: "J/K" },
      { symbol: "T", reading: "Temperatura absoluta", meaning: "Energía cinética media molecular", unit: "Kelvin (K)" },
      { symbol: "Q", reading: "Calor", meaning: "Transferencia térmica por diferencia de T", unit: "Joules (J)" },
      { symbol: "η", reading: "Eficiencia", meaning: "Trabajo neto dividido entre calor absorbido", unit: "[0, 1)" },
    ],
    formulaAnatomy: {
      title: "Eficiencia Máxima de Carnot",
      formulaText: "η_max = 1 - T_c / T_h",
      summary: "Cota superior teórica para cualquier máquina térmica entre dos focos.",
      parts: [
        { token: "η_max", label: "Eficiencia ideal", explanation: "Nunca puede alcanzar 100% si T_c > 0.", accent: "#FF3366" },
        { token: "T_c", label: "Foco frío", explanation: "Temperatura absoluta en Kelvin del sumidero.", accent: "#1E6BFF" },
        { token: "T_h", label: "Foco caliente", explanation: "Temperatura absoluta de la fuente térmica.", accent: "#D69A3F" },
      ],
    },
    mcPool: [
      { prompt: "Eficiencia de Carnot con T_h = 600 K y T_c = 300 K:", options: ["25%", "50%", "75%", "100%"], correctIndex: 1, explanation: "1 - 300/600 = 0.5 = 50%." },
    ],
    openPool: [
      { prompt: "En PV = nRT, si P=2, V=10, nR=4, ¿cuánto vale T?", acceptedAnswers: ["5"], placeholder: "5", hint: "T = PV / (nR)", explanation: "20 / 4 = 5." },
    ],
    swipePool: [
      { statement: "La Segunda Ley establece que la entropía de un sistema aislado nunca disminuye.", isTrue: true, explanation: "ΔS_universo ≥ 0." },
      { statement: "En la fórmula de Carnot se pueden usar grados Celsius directamente.", isTrue: false, explanation: "Debe usarse escala absoluta Kelvin." },
    ],
    binaryPool: [
      { prompt: "Primera Ley (ΔU):", leftOption: "Q - W", rightOption: "Q · W", correctSide: "left", timeLimitSec: 12, explanation: "Conservación de la energía: ΔU = Q - W." },
    ],
    blanksPool: [
      { prompt: "Completa la entropía estadística de Boltzmann:", segments: ["S = ", " · ln(", ")"], blanksCount: 2, bank: ["k_B", "Ω", "R", "0"], correctTokens: ["k_B", "Ω"], explanation: "S = k_B ln(Ω), donde Ω es el número de microestados." },
    ],
  },
  mat_14: {
    glossary: [
      { symbol: "E", reading: "Campo eléctrico", meaning: "Fuerza por unidad de carga eléctrica", unit: "N/C o V/m" },
      { symbol: "B", reading: "Campo magnético", meaning: "Campo generado por cargas en movimiento", unit: "Tesla (T)" },
      { symbol: "Φ_B", reading: "Flujo magnético", meaning: "Integral de B sobre una superficie", unit: "Weber (Wb)" },
      { symbol: "ε₀", reading: "Permitividad del vacío", meaning: "Constante eléctrica fundamental", unit: "F/m" },
    ],
    formulaAnatomy: {
      title: "Ley de Faraday-Lenz",
      formulaText: "∇ × E = - ∂B / ∂t",
      summary: "Un campo magnético variable en el tiempo induce un campo eléctrico rotacional.",
      parts: [
        { token: "∇ × E", label: "Rotacional de E", explanation: "Campo eléctrico inducido no conservativo.", accent: "#1E6BFF" },
        { token: "-", label: "Ley de Lenz", explanation: "Se opone al cambio de flujo que lo origina.", accent: "#FF3366" },
        { token: "∂B / ∂t", label: "Variación magnética", explanation: "Rapidez de cambio del campo B.", accent: "#00C853" },
      ],
    },
    mcPool: [
      { prompt: "¿Cuál ecuación de Maxwell prohíbe los monopolos magnéticos?", options: ["∇·E = ρ/ε₀", "∇·B = 0", "∇×E = -∂B/∂t", "F = qE"], correctIndex: 1, explanation: "∇·B = 0 indica que las líneas de campo magnético siempre son cerradas." },
    ],
    openPool: [
      { prompt: "Si F = qE con q = 2 C y E = 15 N/C, ¿fuerza F en N?", acceptedAnswers: ["30"], placeholder: "30", hint: "2 × 15", explanation: "F = 30 N." },
    ],
    swipePool: [
      { statement: "La fuerza magnética sobre una carga en reposo siempre es cero.", isTrue: true, explanation: "F_mag = q(v × B); si v = 0, F_mag = 0." },
      { statement: "La divergencia del campo eléctrico en el vacío con carga es siempre cero.", isTrue: false, explanation: "∇·E = ρ/ε₀, proporcional a la densidad de carga ρ." },
    ],
    binaryPool: [
      { prompt: "Unidad del campo magnético B:", leftOption: "Tesla", rightOption: "Farad", correctSide: "left", timeLimitSec: 12, explanation: "B se mide en Teslas (T)." },
    ],
    blanksPool: [
      { prompt: "Completa la fuerza de Lorentz:", segments: ["F = q(", " + v × ", ")"], blanksCount: 2, bank: ["E", "B", "I", "V"], correctTokens: ["E", "B"], explanation: "F = q(E + v × B)." },
    ],
  },
  mat_15: {
    glossary: [
      { symbol: "ψ", reading: "Función de onda", meaning: "Amplitud de probabilidad cuántica", unit: "Compleja" },
      { symbol: "ℏ", reading: "h barra", meaning: "Constante reducida de Planck (h / 2π)", unit: "J·s" },
      { symbol: "Ĥ", reading: "Hamiltoniano", meaning: "Operador de energía total del sistema", unit: "Operador" },
      { symbol: "[x̂, p̂]", reading: "Conmutador", meaning: "Mide si dos observables son compatibles", unit: "iℏ" },
    ],
    formulaAnatomy: {
      title: "Ecuación de Schrödinger",
      formulaText: "iℏ ∂ψ/∂t = Ĥ ψ",
      summary: "Gobierna la evolución temporal determinista de la función de onda cuántica.",
      parts: [
        { token: "iℏ", label: "Escala cuántica", explanation: "Unidad imaginaria por constante reducida de Planck.", accent: "#9C27B0" },
        { token: "∂ψ/∂t", label: "Evolución", explanation: "Cambio temporal del estado cuántico ψ.", accent: "#1E6BFF" },
        { token: "Ĥ ψ", label: "Energía aplicada", explanation: "Operador Hamiltoniano actuando sobre el estado.", accent: "#D69A3F" },
      ],
    },
    mcPool: [
      { prompt: "Según la regla de Born, ¿qué representa |ψ(x)|²?", options: ["La velocidad", "Densidad de probabilidad", "La masa", "La carga"], correctIndex: 1, explanation: "|ψ|² es la densidad de probabilidad de hallar la partícula en x." },
    ],
    openPool: [
      { prompt: "En [x̂, p̂] = iℏ, ¿qué constante acompaña a i? (escribe hbar):", acceptedAnswers: ["hbar", "ℏ"], placeholder: "hbar", hint: "h / 2π", explanation: "El conmutador canónico vale iℏ." },
    ],
    swipePool: [
      { statement: "El principio de incertidumbre de Heisenberg dice Δx·Δp ≥ ℏ/2.", isTrue: true, explanation: "No se pueden precisar posición y momento arbitrariamente a la vez." },
      { statement: "La función de onda ψ siempre debe ser un número real positivo.", isTrue: false, explanation: "ψ es en general una función compleja." },
    ],
    binaryPool: [
      { prompt: "Energía de un fotón:", leftOption: "E = hf", rightOption: "E = h / f", correctSide: "left", timeLimitSec: 12, explanation: "Relación de Planck-Einstein: E = hf." },
    ],
    blanksPool: [
      { prompt: "Completa la normalización de Born:", segments: ["∫ |", "|^2 dx = ", ""], blanksCount: 2, bank: ["ψ(x)", "1", "0", "ℏ"], correctTokens: ["ψ(x)", "1"], explanation: "La probabilidad total en todo el espacio debe ser 1." },
    ],
  },
};

function seededPick<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length];
}

export function buildStemNodeSession(subjectId: string, nodeIndex: number): StemNodeSession {
  const subject =
    STEM_SUBJECTS_15.find((s) => s.id === subjectId) ?? STEM_SUBJECTS_15[0];
  const safeNode = Math.max(1, Math.min(5, Math.floor(nodeIndex || 1)));
  const nodeTitle = subject.nodeTitles[safeNode - 1] ?? `Nodo ${safeNode}`;
  const bank = DIDACTIC_BANK[subject.id] ?? DIDACTIC_BANK.mat_01;
  const seed = safeNode + subject.order * 7 + Math.floor(Math.random() * 100);

  const q1: MultipleChoiceQuestion = {
    id: `${subject.id}_n${safeNode}_mc`,
    type: "multiple-choice",
    ...seededPick(bank.mcPool, seed),
  };
  const q2: OpenInputQuestion = {
    id: `${subject.id}_n${safeNode}_open`,
    type: "open-input",
    ...seededPick(bank.openPool, seed + 1),
  };
  const q3: TinderSwipeQuestion = {
    id: `${subject.id}_n${safeNode}_swipe`,
    type: "tinder-swipe",
    ...seededPick(bank.swipePool, seed + 2),
  };
  const q4: ForcedBinaryQuestion = {
    id: `${subject.id}_n${safeNode}_binary`,
    type: "forced-binary",
    ...seededPick(bank.binaryPool, seed + 3),
  };
  const q5: FillBlanksQuestion = {
    id: `${subject.id}_n${safeNode}_blanks`,
    type: "fill-blanks",
    ...seededPick(bank.blanksPool, seed + 4),
  };

  return {
    subject,
    nodeIndex: safeNode,
    nodeTitle,
    glossary: bank.glossary,
    formulaAnatomy: bank.formulaAnatomy,
    questions: [q1, q2, q3, q4, q5],
  };
}
