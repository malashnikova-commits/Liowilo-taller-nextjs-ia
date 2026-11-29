import { obtenerBloque, obtenerMateria } from "@/lib/curriculum/catalogo12Materias";
import { construirDescriptorNodo, type DescriptorNodo } from "@/lib/curriculum/generadorNodos";
import { CONFIG_TUTOR_VACIA, type ConfigCurricularTutor, type MateriaId } from "@/lib/curriculum/types";
import { PERSONAJES_1_A_72, type TuplaPersonajeRaw } from "./datosPersonajes1a72";
import { PERSONAJES_73_A_138 } from "./datosPersonajes73a138";

export type EraId = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface FichaReferenciaPersonaje {
  numeroCatalogo: number;
  periodoHistorico: string;
  eraHistorica: string;
  aportacionClave: string;
  rolEnPlataforma: string;
}

export interface AvatarMentorConfig {
  id: string;
  numero: number;
  nombre: string;
  epoca: string;
  eraId: EraId;
  eraNombre: string;
  titulo: string;
  aportacion: string;
  costoGarritas: number;
  materiaDominanteId: MateriaId;
  materiasAfines: MateriaId[];
  esFundamentalMateria: boolean;
  femenino?: boolean;
  bonoPracticaXP: number;
  fraseGuia: string;
  consejoPorEscalon: string[];
  fichaReferencia: FichaReferenciaPersonaje;
}

export const ERAS_HISTORICAS: Record<Exclude<EraId, 0>, string> = {
  1: "1. Antigüedad y Era Clásica",
  2: "2. Edad Media, Mundo Islámico y Tradición Asiática",
  3: "3. Renacimiento y Revolución Científica",
  4: "4. Siglo XVIII: Ilustración y Mecánica Analítica",
  5: "5. Siglo XIX: Rigor Matemático, Electromagnetismo y Termodinámica",
  6: "6. Siglo XX y Contemporáneos",
};

export const COMPANERO_FUNDAMENTAL_POR_MATERIA: Partial<Record<MateriaId, string>> = {
  aritmetica: "brahmagupta",
  "dominio-espanol": "aristoteles",
  "espanol-ingles": "emilie-du-chatelet",
  "razonamiento-matematico": "fibonacci",
  algebra: "al-juarismi",
  geometria: "euclides",
  trigonometria: "hiparco",
  "logaritmos-funciones": "john-napier",
  "probabilidad-estadistica": "gauss",
  "derivadas-integrales": "leibniz",
  "cinematica-dinamica": "newton",
  termodinamica: "sadi-carnot",
  electromagnetismo: "maxwell",
  "sistemas-senales": "joseph-fourier",
  "algoritmos-programacion": "alan-turing",
};

const IDS_FUNDAMENTALES = new Set(Object.values(COMPANERO_FUNDAMENTAL_POR_MATERIA));

const CONSEJOS_POR_MATERIA: Partial<Record<MateriaId, string[]>> = {
  aritmetica: [
    "Lee las cantidades y sus signos antes de operar.",
    "Simplifica razones y fracciones antes de multiplicar.",
    "Comprueba el resultado haciendo la operación inversa.",
  ],
  "dominio-espanol": [
    "Localiza el sujeto real y el verbo principal ignorando incisos.",
    "Subraya conectores lógicos: causa, contraste o condición.",
    "Verifica que la conclusión no extrapole datos fuera del texto.",
  ],
  "espanol-ingles": [
    "Identifica el sustantivo núcleo al final del grupo nominal en inglés.",
    "Evita falsos cognados técnicos como 'actual' (real) o 'current' (vigente).",
    "Conserva las unidades y el sentido de desigualdad al traducir.",
  ],
  "razonamiento-matematico": [
    "Calcula las diferencias entre términos consecutivos para hallar el patrón.",
    "Distingue cuándo sumar opciones ('o') y cuándo multiplicar ('y').",
    "Prueba casos pequeños (n = 1, 2, 3) antes de generalizar.",
  ],
  algebra: [
    "Mantén equilibrada la igualdad aplicando la misma operación en ambos lados.",
    "Agrupa términos semejantes y factoriza antes de despejar.",
    "Sustituye tu solución en la ecuación original para comprobar.",
  ],
  geometria: [
    "Dibuja la figura y marca ángulos rectos y lados conocidos.",
    "Verifica si el problema pide perímetro, área o volumen y sus unidades.",
    "Usa semejanza de triángulos o Pitágoras para hallar medidas ocultas.",
  ],
  trigonometria: [
    "Convierte grados a radianes con π/180 cuando midas arcos o giros.",
    "Ubica el cuadrante en el círculo unitario para no errar el signo.",
    "Simplifica identidades usando sin²θ + cos²θ = 1.",
  ],
  "logaritmos-funciones": [
    "Lee log_b(y) como: ¿a qué exponente elevo b para obtener y?",
    "Revisa restricciones de dominio: argumento > 0 y divisor ≠ 0.",
    "Recuerda que exponencial y logaritmo son funciones inversas.",
  ],
  "probabilidad-estadistica": [
    "Cuenta primero el espacio muestral completo sin omitir casos.",
    "Verifica que toda probabilidad quede acotada entre 0 y 1.",
    "Distingue media, dispersión y eventos independientes.",
  ],
  "derivadas-integrales": [
    "Identifica qué variable cambia y qué términos actúan como constante.",
    "La derivada mide pendiente instantánea; la integral mide acumulación.",
    "Simplifica Δx antes de evaluar el límite cuando tiende a cero.",
  ],
  "cinematica-dinamica": [
    "Dibuja todas las fuerzas en un diagrama limpio antes de sumar.",
    "Asegura unidades SI base: kg, m, s y Newtons (kg·m/s²).",
    "Comprueba conservación de energía o momento en el sistema.",
  ],
  termodinamica: [
    "Convierte temperaturas a escala absoluta Kelvin (K = °C + 273.15).",
    "Cuida signos de Primera Ley: Q > 0 entra calor, W > 0 el gas se expande.",
    "Verifica eficiencia térmica siempre menor al límite de Carnot.",
  ],
  electromagnetismo: [
    "Convierte microcoulombs (μC) y milisegundos (ms) a unidades SI base.",
    "Recuerda la ley del inverso cuadrado: al duplicar r, F cae a 1/4.",
    "Aplica conservación de corriente en nodos y voltaje en mallas.",
  ],
  "sistemas-senales": [
    "Conecta periodo y frecuencia con ω = 2πf = 2π/T.",
    "Separa amplitud, frecuencia y fase al analizar ondas.",
    "Aprovecha linealidad y superposición para descomponer señales.",
  ],
  "algoritmos-programacion": [
    "Traza el primer y último paso del ciclo con índices desde cero.",
    "En derivadas parciales ∂f/∂x, congela las demás variables como fijas.",
    "Verifica casos borde (lista vacía, n = 0 o condición inicial).",
  ],
};

function construirMentorDesdeTupla(tupla: TuplaPersonajeRaw): AvatarMentorConfig {
  const [numero, id, nombre, epoca, eraId, materiaId, aportacion, femenino] = tupla;
  const eraNombre = ERAS_HISTORICAS[eraId];
  const esFundamentalMateria =
    IDS_FUNDAMENTALES.has(id) && COMPANERO_FUNDAMENTAL_POR_MATERIA[materiaId] === id;
  const costoGarritas = esFundamentalMateria ? 2 : eraId <= 2 ? 2 : eraId <= 4 ? 3 : 4;
  const bonoPracticaXP = esFundamentalMateria
    ? 0.45
    : Number((0.25 + (eraId - 1) * 0.04).toFixed(2));
  const materiaObj = obtenerMateria(materiaId);

  return {
    id,
    numero,
    nombre,
    epoca,
    eraId,
    eraNombre,
    titulo: esFundamentalMateria
      ? `Acompañante Fundamental · ${materiaObj.nombre}`
      : `${materiaObj.nombre} · ${epoca}`,
    aportacion,
    costoGarritas,
    materiaDominanteId: materiaId,
    materiasAfines: [materiaId],
    esFundamentalMateria,
    femenino,
    bonoPracticaXP,
    fraseGuia: aportacion,
    consejoPorEscalon: CONSEJOS_POR_MATERIA[materiaId] ?? CONSEJOS_POR_MATERIA.aritmetica!,
    fichaReferencia: {
      numeroCatalogo: numero,
      periodoHistorico: epoca,
      eraHistorica: eraNombre,
      aportacionClave: aportacion,
      rolEnPlataforma: esFundamentalMateria
        ? `Acompañante fundamental único asignado a ${materiaObj.nombre} (+${Math.round(
            bonoPracticaXP * 100
          )}% XP en práctica especial).`
        : `Avatar histórico desbloqueable vinculado a ${materiaObj.nombre} (+${Math.round(
            bonoPracticaXP * 100
          )}% XP en práctica especial).`,
    },
  };
}

export const PUMA_INGENIERO_BASE: AvatarMentorConfig = {
  id: "puma-ingeniero",
  numero: 0,
  nombre: "Puma Ingeniero",
  epoca: "Mascota Universitaria",
  eraId: 0,
  eraNombre: "Mascota Base del Campus",
  titulo: "Mascota Universitaria Base",
  aportacion: "Acompaña tu arranque inicial en la plataforma con energía y orden paso a paso.",
  costoGarritas: 0,
  materiaDominanteId: "aritmetica",
  materiasAfines: ["aritmetica", "razonamiento-matematico"],
  esFundamentalMateria: false,
  bonoPracticaXP: 0.25,
  fraseGuia: "Cada gran obra empieza dominando las operaciones y el conteo limpio.",
  consejoPorEscalon: CONSEJOS_POR_MATERIA.aritmetica!,
  fichaReferencia: {
    numeroCatalogo: 0,
    periodoHistorico: "Presente Universitario",
    eraHistorica: "Mascota Base del Campus",
    aportacionClave: "Guía inicial gratuito para desbloquear tus primeras Garritas de Cristal.",
    rolEnPlataforma: "Avatar inicial gratuito (+25% XP en práctica especial de Aritmética).",
  },
};

export const PUMA_INGENIERA_BASE: AvatarMentorConfig = {
  ...PUMA_INGENIERO_BASE,
  id: "puma-ingeniera",
  nombre: "Puma Ingeniera",
  femenino: true,
  materiaDominanteId: "razonamiento-matematico",
  materiasAfines: ["razonamiento-matematico", "aritmetica"],
  fichaReferencia: {
    ...PUMA_INGENIERO_BASE.fichaReferencia,
    rolEnPlataforma: "Avatar inicial gratuito (+25% XP en práctica especial de Razonamiento).",
  },
};

const MENTORES_ESPECIALES_25D: AvatarMentorConfig[] = [
  construirMentorDesdeTupla([139, "noether", "Emmy Noether", "1882–1935", 6, "algebra", "Teorema de Noether conectando simetrías continuas con leyes de conservación y álgebra abstracta.", true]),
  construirMentorDesdeTupla([140, "einstein", "Albert Einstein", "1879–1955", 6, "cinematica-dinamica", "Teoría de la relatividad especial y general, efecto fotoeléctrico y equivalencia masa-energía."]),
  construirMentorDesdeTupla([141, "nikola-tesla", "Nikola Tesla", "1856–1943", 5, "electromagnetismo", "Corriente alterna polifásica, motor de inducción y bobinas resonantes de alta frecuencia."]),
  construirMentorDesdeTupla([142, "feynman", "Richard Feynman", "1918–1988", 6, "termodinamica", "Electrodinámica cuántica, integrales de camino y diagramas de Feynman."]),
].map((m) => ({ ...m, numero: 0 }));

export const CATALOGO_138_PERSONAJES: AvatarMentorConfig[] = [
  ...PERSONAJES_1_A_72,
  ...PERSONAJES_73_A_138,
].map(construirMentorDesdeTupla);

export const CATALOGO_MENTORES: AvatarMentorConfig[] = [
  PUMA_INGENIERO_BASE,
  PUMA_INGENIERA_BASE,
  ...CATALOGO_138_PERSONAJES,
  ...MENTORES_ESPECIALES_25D,
];

const MAPA_MENTORES_POR_ID = new Map<string, AvatarMentorConfig>(
  CATALOGO_MENTORES.map((m) => [m.id, m])
);

const ALIAS_MENTOR_LEGACY: Record<string, string> = {
  noether: "al-juarismi",
  feynman: "sadi-carnot",
  einstein: "newton",
  tutor: "puma-ingeniero",
  cohete: "puma-ingeniero",
  zorro: "puma-ingeniero",
  flor: "puma-ingeniero",
  oso: "puma-ingeniero",
  robot: "puma-ingeniero",
};

export function esIdMentorRegistrado(id?: string): boolean {
  if (!id) return false;
  return MAPA_MENTORES_POR_ID.has(id);
}

export function obtenerMentor(mentorId?: string): AvatarMentorConfig {
  if (!mentorId) return PUMA_INGENIERO_BASE;
  const directo = MAPA_MENTORES_POR_ID.get(mentorId);
  if (directo) return directo;
  const alias = ALIAS_MENTOR_LEGACY[mentorId];
  if (alias && MAPA_MENTORES_POR_ID.has(alias)) {
    return MAPA_MENTORES_POR_ID.get(alias)!;
  }
  return PUMA_INGENIERO_BASE;
}

export function obtenerCompaneroFundamentalMateria(materiaId: MateriaId): AvatarMentorConfig {
  const materia = obtenerMateria(materiaId);
  const mentorId = COMPANERO_FUNDAMENTAL_POR_MATERIA[materia.id] ?? "brahmagupta";
  return obtenerMentor(mentorId);
}

export function obtenerConsejoContextualMentor(
  mentorId: string | undefined,
  materiaId: MateriaId,
  escalon = 1
): {
  mentor: AvatarMentorConfig;
  esEspecialidadAfin: boolean;
  consejo: string;
} {
  const mentor = obtenerMentor(mentorId);
  const materiaCanon = obtenerMateria(materiaId).id;
  const esEspecialidadAfin =
    mentor.materiaDominanteId === materiaCanon || mentor.materiasAfines.includes(materiaCanon);
  const idx = Math.max(0, (escalon - 1) % mentor.consejoPorEscalon.length);
  const consejoBase = mentor.consejoPorEscalon[idx] ?? mentor.fraseGuia;
  const consejo = esEspecialidadAfin
    ? `[Especialidad · ${mentor.nombre}] ${consejoBase}`
    : `${mentor.fraseGuia} Consejo: ${consejoBase}`;

  return { mentor, esEspecialidadAfin, consejo };
}

export function construirPracticaEspecialMentor(
  mentorId: string,
  configTutor: ConfigCurricularTutor = CONFIG_TUTOR_VACIA
): DescriptorNodo {
  const mentor = obtenerMentor(mentorId);
  const bloque = obtenerBloque(mentor.materiaDominanteId, "b2");
  const tema = bloque.temas[0];
  const base = construirDescriptorNodo({
    materiaId: mentor.materiaDominanteId,
    bloque,
    tema,
    indiceLocalZeroBased: 2,
    offsetGlobalTema: 0,
    configTutor,
  });

  const bonoPct = Math.round(mentor.bonoPracticaXP * 100);
  return {
    ...base,
    id: `mentor-${mentor.id}__${base.id}`,
    tituloDinamico: `Práctica Especial · ${mentor.nombre} (+${bonoPct}% XP)`,
    etiquetaCompleta: `Misión de Mentor · ${mentor.nombre} (+${bonoPct}% XP)`,
    lema: `Reto cronometrado de especialidad con ${mentor.nombre}`,
    arco: "condicion",
    condicionEspecial: "contrarreloj",
    descripcionCondicion: "Reto cronometrado de 60s con bono de mentor",
    segundosLimiteNormal: 60,
    segundosLimiteDificil: 45,
    esPracticaMentor: true,
    mentorId: mentor.id,
    bonoExtraXP: mentor.bonoPracticaXP,
  };
}
