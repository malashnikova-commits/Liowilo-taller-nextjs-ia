import { obtenerBloque } from "@/lib/curriculum/catalogo12Materias";
import { construirDescriptorNodo, type DescriptorNodo } from "@/lib/curriculum/generadorNodos";
import { CONFIG_TUTOR_VACIA, type ConfigCurricularTutor, type MateriaId } from "@/lib/curriculum/types";

export interface AvatarMentorConfig {
  id: string;
  nombre: string;
  titulo: string;
  costoGarritas: number;
  materiaDominanteId: MateriaId;
  materiasAfines: MateriaId[];
  bonoPracticaXP: number;
  fraseGuia: string;
  consejoPorEscalon: string[];
}

export const CATALOGO_MENTORES: AvatarMentorConfig[] = [
  {
    id: "puma-ingeniero",
    nombre: "Puma Ingeniero",
    titulo: "Mascota Universitaria Base",
    costoGarritas: 0,
    materiaDominanteId: "aritmetica",
    materiasAfines: ["aritmetica", "razonamiento-matematico"],
    bonoPracticaXP: 0.25,
    fraseGuia: "Cada gran obra empieza dominando las operaciones y el conteo limpio.",
    consejoPorEscalon: [
      "Lee las cantidades y sus unidades antes de tocar la calculadora.",
      "Verifica si las partes se suman ('o') o se multiplican ('y').",
      "Comprueba tu resultado haciendo el camino inverso.",
    ],
  },
  {
    id: "euler",
    nombre: "Leonhard Euler",
    titulo: "Maestro de Cálculo y Funciones",
    costoGarritas: 2,
    materiaDominanteId: "derivadas-integrales",
    materiasAfines: ["derivadas-integrales", "logaritmos-funciones"],
    bonoPracticaXP: 0.35,
    fraseGuia: "Lee la función como un organismo vivo: su derivada mide cómo respira en cada punto.",
    consejoPorEscalon: [
      "Aísla qué variable cambia y qué términos son constantes.",
      "En logaritmos, pregúntate siempre a qué exponente debes elevar la base.",
      "Revisa los signos y límites antes de simplificar Δx.",
    ],
  },
  {
    id: "noether",
    nombre: "Emmy Noether",
    titulo: "Arquitecta del Álgebra y Estructura",
    costoGarritas: 2,
    materiaDominanteId: "algebra",
    materiasAfines: ["algebra", "dominio-espanol"],
    bonoPracticaXP: 0.35,
    fraseGuia: "Detrás de cada ecuación hay una simetría que mantiene equilibrada la balanza.",
    consejoPorEscalon: [
      "Lo que sumes o multipliques en un lado de la igualdad, aplícalo al otro.",
      "Agrupa términos semejantes antes de factorizar.",
      "Lee con precisión los conectores lógicos del enunciado.",
    ],
  },
  {
    id: "gauss",
    nombre: "Carl Friedrich Gauss",
    titulo: "Príncipe de la Estadística y Geometría",
    costoGarritas: 3,
    materiaDominanteId: "probabilidad-estadistica",
    materiasAfines: ["probabilidad-estadistica", "geometria"],
    bonoPracticaXP: 0.4,
    fraseGuia: "Los números ordenados y las simetrías geométricas siempre revelan atajos elegantes.",
    consejoPorEscalon: [
      "Cuenta primero todo el espacio muestral posible sin omitir casos.",
      "Dibuja el triángulo o figura y marca los ángulos rectos.",
      "Comprueba que toda probabilidad quede entre 0 y 1.",
    ],
  },
  {
    id: "newton",
    nombre: "Isaac Newton",
    titulo: "Pionero de Física General y Trigonometría",
    costoGarritas: 3,
    materiaDominanteId: "cinematica-dinamica",
    materiasAfines: ["cinematica-dinamica", "trigonometria"],
    bonoPracticaXP: 0.4,
    fraseGuia: "Sin descomponer las fuerzas y ángulos en ejes claros, el movimiento parece caos.",
    consejoPorEscalon: [
      "Dibuja todas las fuerzas en un diagrama limpio antes de sumar.",
      "Convierte grados a radianes con π/180 cuando midas arcos o giros.",
      "Verifica unidades SI: kg, m, s y Newtons (kg·m/s²).",
    ],
  },
  {
    id: "maxwell",
    nombre: "James Clerk Maxwell",
    titulo: "Unificador de Electromagnetismo y Ondas",
    costoGarritas: 4,
    materiaDominanteId: "electromagnetismo",
    materiasAfines: ["electromagnetismo", "sistemas-senales"],
    bonoPracticaXP: 0.45,
    fraseGuia: "Campos eléctricos, magnéticos y ondas bailan al compás de las mismas ecuaciones.",
    consejoPorEscalon: [
      "Convierte microcoulombs (μC) y milisegundos (ms) a unidades SI base.",
      "Recuerda: si la distancia r se duplica, la fuerza cae a la cuarta parte.",
      "En ondas, conecta frecuencia angular ω = 2πf = 2π/T.",
    ],
  },
  {
    id: "feynman",
    nombre: "Richard Feynman",
    titulo: "Intérprete de Termodinámica y Documentación",
    costoGarritas: 4,
    materiaDominanteId: "termodinamica",
    materiasAfines: ["termodinamica", "espanol-ingles"],
    bonoPracticaXP: 0.45,
    fraseGuia: "Si no puedes explicarlo con partículas chocando en una caja, aún no lo entiendes.",
    consejoPorEscalon: [
      "Pasa siempre las temperaturas a Kelvin (K = °C + 273.15).",
      "Cuida los signos: Q > 0 entra calor; W > 0 el gas se expande.",
      "En manuales en inglés, lee los sustantivos compuestos de derecha a izquierda.",
    ],
  },
  {
    id: "cauchy",
    nombre: "Augustin-Louis Cauchy",
    titulo: "Estratega de Análisis Avanzado y Algoritmos",
    costoGarritas: 5,
    materiaDominanteId: "algoritmos-programacion",
    materiasAfines: ["algoritmos-programacion", "razonamiento-matematico"],
    bonoPracticaXP: 0.5,
    fraseGuia: "Un algoritmo o demostración rigurosa no deja ningún caso borde al azar.",
    consejoPorEscalon: [
      "Traza el primer y último paso del ciclo con índices desde cero.",
      "En derivadas parciales ∂f/∂x, congela las demás variables como números fijos.",
      "Comprueba el caso base antes de generalizar.",
    ],
  },
  {
    id: "einstein",
    nombre: "Albert Einstein",
    titulo: "Maestro de Física Teórica y Energía",
    costoGarritas: 5,
    materiaDominanteId: "cinematica-dinamica",
    materiasAfines: ["cinematica-dinamica", "termodinamica", "electromagnetismo"],
    bonoPracticaXP: 0.5,
    fraseGuia: "La imaginación física guía la fórmula: visualiza el experimento mental primero.",
    consejoPorEscalon: [
      "Conserva la energía total: lo que cambia de forma no desaparece.",
      "Verifica invariantes y simetrías antes de operar.",
      "Revisa la coherencia dimensional de ambos lados de la igualdad.",
    ],
  },
];

export function obtenerMentor(mentorId?: string): AvatarMentorConfig {
  if (!mentorId) return CATALOGO_MENTORES[0];
  const encontrado = CATALOGO_MENTORES.find((m) => m.id === mentorId);
  return encontrado ?? CATALOGO_MENTORES[0];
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
  const esEspecialidadAfin =
    mentor.materiaDominanteId === materiaId || mentor.materiasAfines.includes(materiaId);
  const idx = Math.max(0, (escalon - 1) % mentor.consejoPorEscalon.length);
  const consejoBase = mentor.consejoPorEscalon[idx] ?? mentor.fraseGuia;
  const consejo = esEspecialidadAfin
    ? `[Especialidad de ${mentor.nombre}] ${consejoBase}`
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
