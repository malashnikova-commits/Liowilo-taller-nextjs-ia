import type { ConceptoDebil } from "@/lib/progreso/dinamicas";
import type { MetodoResolucion } from "./metodosResolucion";
import type { MateriaId, NodeSchema, OverrideNodoTutor } from "./types";

export type TipoPregunta =
  | "opcion_multiple"
  | "completar_hueco"
  | "numerico"
  | "ordenar_pasos";

export type OrigenRepeticion =
  | "nuevo"
  | "refuerzo_reciente"
  | "repaso_historico"
  | "concepto_debil";

export interface PreguntaNodo {
  id: string;
  tipo: TipoPregunta;
  enunciado: string;
  pista: string;
  opciones?: string[];
  indiceCorrecto?: number;
  respuestaNumerica?: number;
  tolerancia?: number;
  unidad?: string;
  pasosOrdenCorrecto?: string[];
  pasosDesordenados?: string[];
  huecoPrefijo?: string;
  huecoSufijo?: string;
  huecoOpciones?: string[];
  huecoIndiceCorrecto?: number;
  origenRepeticion?: OrigenRepeticion;
  andamiajeNivel?: 1 | 2 | 3 | 4;
  conceptoTag?: string;
  explicacionPasoAPaso?: string[];
}

export function hashSemilla(texto: string): number {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function crearPRNG(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function entero(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

function mcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function barajar<T>(lista: T[], rng: () => number): T[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copia[i];
    copia[i] = copia[j];
    copia[j] = tmp;
  }
  return copia;
}

function crearOpcionMultiple(
  id: string,
  enunciado: string,
  correcta: string,
  distractores: string[],
  pista: string,
  rng: () => number
): PreguntaNodo {
  const unicos = Array.from(new Set([correcta, ...distractores])).slice(0, 4);
  while (unicos.length < 4) {
    unicos.push(`${correcta} (${unicos.length + 1})`);
  }
  const opciones = barajar(unicos, rng);
  return {
    id,
    tipo: "opcion_multiple",
    enunciado,
    pista,
    opciones,
    indiceCorrecto: opciones.indexOf(correcta),
  };
}

function crearOrdenarPasos(
  id: string,
  enunciado: string,
  pasosOrdenCorrecto: string[],
  pista: string,
  rng: () => number
): PreguntaNodo {
  let pasosDesordenados = barajar(pasosOrdenCorrecto, rng);
  if (
    pasosDesordenados.every((p, idx) => p === pasosOrdenCorrecto[idx]) &&
    pasosOrdenCorrecto.length > 1
  ) {
    pasosDesordenados = [...pasosOrdenCorrecto.slice(1), pasosOrdenCorrecto[0]];
  }
  return {
    id,
    tipo: "ordenar_pasos",
    enunciado,
    pista,
    pasosOrdenCorrecto,
    pasosDesordenados,
  };
}

function generarPreguntasConversionAngular(
  nodoId: string,
  metodo: MetodoResolucion,
  esDificil: boolean,
  rng: () => number
): PreguntaNodo[] | null {
  const escala = esDificil ? 2 : 1;

  switch (metodo.tipoCalculo) {
    case "dms_desde_decimal": {
      const g = entero(rng, 12, 85 * escala);
      const m = entero(rng, 6, 54);
      const s = entero(rng, 12, 48);
      const decimal = Math.round((g + m / 60 + s / 3600) * 10000) / 10000;
      const dmsStr = `${g}° ${m}' ${s}''`;
      return [
        crearOpcionMultiple(
          `${nodoId}-dms1`,
          `[Método: ${metodo.tituloMetodo}] Convierte ${decimal}° a grados, minutos y segundos:`,
          dmsStr,
          [`${g}° ${m + 1}' ${s}''`, `${g}° ${Math.max(1, m - 2)}' ${s}''`, `${g + 1}° ${m}' ${s}''`],
          "Toma la parte entera G, multiplica el decimal por 60 para M' y el nuevo decimal por 60 para S''.",
          rng
        ),
        {
          id: `${nodoId}-dms2`,
          tipo: "numerico",
          enunciado: `Si tienes ${g}.5°, ¿cuántos minutos enteros (M') tiene su parte fraccionaria?`,
          pista: "0.5° × 60 = 30'.",
          respuestaNumerica: 30,
          tolerancia: 0.01,
        },
        crearOrdenarPasos(
          `${nodoId}-dms3`,
          "Ordena los pasos para convertir un ángulo decimal D° a G° M' S'':",
          [
            "Tomar la parte entera G = ⌊D⌋",
            "Multiplicar la parte decimal (D - G) por 60",
            "Tomar la parte entera del resultado como minutos M'",
            "Multiplicar el resto decimal de minutos por 60 para obtener S''",
          ],
          "Extrae enteros sucesivos multiplicando cada residuo decimal por 60.",
          rng
        ),
      ];
    }

    case "decimal_desde_dms": {
      const g = entero(rng, 15, 70 * escala);
      const m = [15, 30, 45][entero(rng, 0, 2)];
      const s = [0, 18, 36][entero(rng, 0, 2)];
      const dec = Math.round((g + m / 60 + s / 3600) * 10000) / 10000;
      return [
        crearOpcionMultiple(
          `${nodoId}-dec1`,
          `[Método: ${metodo.tituloMetodo}] Convierte ${g}° ${m}' ${s}'' a grados decimales:`,
          `${dec}°`,
          [`${g + m / 100}°`, `${Math.round((dec + 0.25) * 1000) / 1000}°`, `${g + Math.round((m / 60) * 10) / 10 + 0.5}°`],
          "Suma G + M/60 + S/3600.",
          rng
        ),
        {
          id: `${nodoId}-dec2`,
          tipo: "numerico",
          enunciado: `Convierte ${g}° 30' 0'' a grados decimales exactos.`,
          pista: "30 minutos equivalen a 30/60 = 0.5°.",
          respuestaNumerica: g + 0.5,
          tolerancia: 0.01,
        },
        crearOrdenarPasos(
          `${nodoId}-dec3`,
          "Ordena los pasos para convertir G° M' S'' a decimal:",
          [
            "Conservar los grados enteros G",
            "Dividir los minutos M entre 60",
            "Dividir los segundos S entre 3600",
            "Sumar G + M/60 + S/3600",
          ],
          "Cada nivel sexagesimal se divide entre potencias de 60.",
          rng
        ),
      ];
    }

    case "grados_a_radianes_pi": {
      const grados = [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315][entero(rng, 0, 10)];
      const d = mcd(grados, 180);
      const num = grados / d;
      const den = 180 / d;
      const frac = den === 1 ? `${num === 1 ? "" : num}π` : `${num === 1 ? "" : num}π/${den}`;
      const radDec = Math.round(((grados * Math.PI) / 180) * 1000) / 1000;
      return [
        crearOpcionMultiple(
          `${nodoId}-radpi1`,
          `[Método: ${metodo.tituloMetodo}] Convierte ${grados}° a radianes exactos en función de π:`,
          `${frac} rad`,
          [`${num}π/${den + 1} rad`, `${num + 1}π/${den} rad`, `${grados}π/360 rad`],
          "Multiplica por π/180 y simplifica usando el MCD.",
          rng
        ),
        {
          id: `${nodoId}-radpi2`,
          tipo: "numerico",
          enunciado: `Aproxima ${grados}° en radianes numéricos (3 decimales, π ≈ 3.1416).`,
          pista: "Calcula grados × 3.14159 / 180.",
          respuestaNumerica: radDec,
          tolerancia: 0.02,
        },
        crearOrdenarPasos(
          `${nodoId}-radpi3`,
          "Ordena los pasos para pasar grados a fracción exacta de π:",
          [
            "Escribir la razón Grados / 180°",
            "Multiplicar por π formando (Grados·π)/180",
            "Calcular el MCD entre Grados y 180",
            "Dividir numerador y denominador entre el MCD",
          ],
          "Divide ambos entre su máximo común divisor.",
          rng
        ),
      ];
    }

    case "dms_a_radianes": {
      const g = entero(rng, 10, 60 * escala);
      const m = 30;
      const dec = g + m / 60;
      const rad = Math.round(((dec * Math.PI) / 180) * 10000) / 10000;
      return [
        crearOpcionMultiple(
          `${nodoId}-dmsr1`,
          `[Método: ${metodo.tituloMetodo}] Convierte ${g}° ${m}' 0'' a radianes (4 decimales):`,
          `${rad} rad`,
          [
            `${Math.round((rad + 0.12) * 10000) / 10000} rad`,
            `${Math.round(((g * Math.PI) / 180) * 10000) / 10000} rad`,
            `${Math.round((rad * 2) * 10000) / 10000} rad`,
          ],
          "Primero pasa a decimal (G + M/60) y luego multiplica por π/180.",
          rng
        ),
        {
          id: `${nodoId}-dmsr2`,
          tipo: "numerico",
          enunciado: `Calcula en radianes el ángulo ${g}° 30' 0'' (3 decimales).`,
          pista: `(${g}.5) × π / 180.`,
          respuestaNumerica: Math.round(rad * 1000) / 1000,
          tolerancia: 0.02,
        },
        crearOrdenarPasos(
          `${nodoId}-dmsr3`,
          "Ordena los pasos para convertir G° M' S'' a radianes:",
          [
            "Convertir minutos y segundos a fracción de grado (M/60 + S/3600)",
            "Sumar a G para obtener el ángulo decimal D°",
            "Multiplicar D° por π",
            "Dividir el resultado entre 180",
          ],
          "Primero unifica a grados decimales y luego convierte a radianes.",
          rng
        ),
      ];
    }

    case "radianes_pi_a_grados": {
      const pares: [number, number][] = [
        [1, 6],
        [1, 4],
        [1, 3],
        [2, 3],
        [3, 4],
        [5, 6],
        [5, 4],
        [4, 3],
        [7, 6],
      ];
      const [a, b] = pares[entero(rng, 0, pares.length - 1)];
      const deg = Math.round((a / b) * 180);
      return [
        crearOpcionMultiple(
          `${nodoId}-rpid1`,
          `[Método: ${metodo.tituloMetodo}] Convierte ${a === 1 ? "" : a}π/${b} rad a grados:`,
          `${deg}°`,
          [`${deg + 15}°`, `${Math.max(15, deg - 30)}°`, `${Math.round(180 / b)}°`],
          "Sustituye π por 180° y multiplica por el numerador.",
          rng
        ),
        {
          id: `${nodoId}-rpid2`,
          tipo: "numerico",
          enunciado: `¿Cuántos grados son exactamente ${a === 1 ? "" : a}π/${b} radianes?`,
          pista: "Calcula (a × 180) / b.",
          respuestaNumerica: deg,
          tolerancia: 0.01,
        },
        crearOrdenarPasos(
          `${nodoId}-rpid3`,
          "Ordena los pasos para convertir aπ/b radianes a grados:",
          [
            "Escribir la multiplicación (aπ/b) · (180°/π)",
            "Cancelar π en numerador y denominador",
            "Multiplicar a por 180°",
            "Dividir entre b para obtener los grados exactos",
          ],
          "Al multiplicar por 180°/π se cancela π inmediatamente.",
          rng
        ),
      ];
    }

    case "radianes_a_dms": {
      const rad = entero(rng, 1, esDificil ? 3 : 2);
      const degDec = (rad * 180) / Math.PI;
      const g = Math.floor(degDec);
      const minTotal = (degDec - g) * 60;
      const m = Math.floor(minTotal);
      const s = Math.round((minTotal - m) * 60);
      return [
        crearOpcionMultiple(
          `${nodoId}-rdms1`,
          `[Método: ${metodo.tituloMetodo}] ¿A qué ángulo sexagesimal equivale ${rad} rad?`,
          `${g}° ${m}' ${s}''`,
          [`${g + 2}° ${m}' ${s}''`, `${g}° ${Math.max(0, m - 5)}' ${s}''`, `${rad * 60}° 0' 0''`],
          "Multiplica radianes por 180/π y convierte la parte decimal a minutos y segundos.",
          rng
        ),
        {
          id: `${nodoId}-rdms2`,
          tipo: "numerico",
          enunciado: `¿Cuántos grados enteros (G) tiene exactamente ${rad} radián(es)?`,
          pista: "1 rad ≈ 57.2958°.",
          respuestaNumerica: g,
          tolerancia: 0.01,
        },
        crearOrdenarPasos(
          `${nodoId}-rdms3`,
          "Ordena los pasos para convertir radianes numéricos a G° M' S'':",
          [
            "Multiplicar los radianes por 180 / π para obtener D°",
            "Guardar la parte entera G = ⌊D⌋",
            "Multiplicar (D - G) por 60 y extraer minutos enteros M'",
            "Multiplicar la fracción restante de minutos por 60 para S''",
          ],
          "Primero convierte radianes a decimal y luego aplica desglose por 60.",
          rng
        ),
      ];
    }

    case "coterminal": {
      const vueltas = entero(rng, 1, 3 * escala);
      const base = entero(rng, 20, 320);
      const negativo = rng() > 0.5;
      const anguloEntrada = negativo ? base - 360 * vueltas : base + 360 * vueltas;
      return [
        crearOpcionMultiple(
          `${nodoId}-cot1`,
          `[Método: ${metodo.tituloMetodo}] Halla el ángulo coterminal en [0°, 360°) para ${anguloEntrada}°:`,
          `${base}°`,
          [`${(base + 90) % 360}°`, `${360 - base}°`, `${Math.abs(anguloEntrada) % 180}°`],
          "Suma o resta múltiplos enteros de 360° hasta caer entre 0° y 360°.",
          rng
        ),
        {
          id: `${nodoId}-cot2`,
          tipo: "numerico",
          enunciado: `Escribe el ángulo positivo menor a 360° coterminal con ${anguloEntrada}°.`,
          pista: "Aplica ((θ mod 360) + 360) mod 360.",
          respuestaNumerica: base,
          tolerancia: 0.01,
        },
        crearOrdenarPasos(
          `${nodoId}-cot3`,
          "Ordena los pasos para reducir un ángulo negativo o mayor a 360°:",
          [
            "Dividir el ángulo entre 360° para contar vueltas completas",
            "Calcular el residuo respecto a 360°",
            "Si el residuo es negativo, sumar 360°",
            "Confirmar que el ángulo final está en [0°, 360°)",
          ],
          "El residuo positivo módulo 360° siempre da el coterminal principal.",
          rng
        ),
      ];
    }

    case "arco_sector": {
      const r = entero(rng, 3, 9 * escala);
      const num = entero(rng, 1, 3);
      const den = 2; // rad = num/2 => 0.5, 1, 1.5 rad
      const thetaRad = num / den;
      const arco = Math.round(r * thetaRad * 100) / 100;
      return [
        crearOpcionMultiple(
          `${nodoId}-arc1`,
          `[Método: ${metodo.tituloMetodo}] Con radio r = ${r} m y ángulo θ = ${thetaRad} rad, ¿cuál es la longitud de arco s?`,
          `${arco} m`,
          [`${r + thetaRad} m`, `${Math.round(r * r * thetaRad * 100) / 100} m`, `${Math.round((arco / 2) * 100) / 100} m`],
          "Usa s = r · θ (siempre con θ en radianes).",
          rng
        ),
        {
          id: `${nodoId}-arc2`,
          tipo: "numerico",
          enunciado: `Calcula el área del sector circular (½·r²·θ) para r = ${r} y θ = ${thetaRad} rad.`,
          pista: "Multiplica 0.5 × r² × θ.",
          respuestaNumerica: Math.round(0.5 * r * r * thetaRad * 100) / 100,
          tolerancia: 0.05,
        },
        crearOrdenarPasos(
          `${nodoId}-arc3`,
          "Ordena los pasos para calcular un arco cuando el ángulo viene en grados:",
          [
            "Convertir el ángulo de grados a radianes (θ_rad = θ° · π/180)",
            "Verificar que el radio r esté en la unidad de longitud deseada",
            "Multiplicar s = r · θ_rad",
            "Reportar la longitud con sus unidades lineales",
          ],
          "La fórmula s = r·θ exige obligatoriamente que θ esté en radianes.",
          rng
        ),
      ];
    }

    default:
      return null;
  }
}

function crearCompletarHuecoDesdeSchema(
  nodoId: string,
  nodeSchema: NodeSchema | undefined,
  rng: () => number
): PreguntaNodo {
  const formula = nodeSchema?.formulaBreakdown.readableFormula ?? "Δ = final - inicial";
  const simbolos = nodeSchema?.newSymbols ?? [];
  const variable = nodeSchema?.formulaBreakdown.variables[0];
  const sim = simbolos[0];

  if (variable) {
    const correcta = variable.symbol;
    const distractores = ["0", "π", "∞"].filter((d) => d !== correcta);
    const unicos = Array.from(new Set([correcta, ...distractores])).slice(0, 4);
    const huecoOpciones = barajar(unicos, rng);
    return {
      id: `${nodoId}-hueco`,
      tipo: "completar_hueco",
      enunciado: `Completa el hueco con el símbolo que representa "${variable.name}" (${variable.siUnit}) en la fórmula:`,
      pista: variable.relation,
      huecoPrefijo: `${formula}  →  [ `,
      huecoSufijo: ` ] = ${variable.name}`,
      huecoOpciones,
      huecoIndiceCorrecto: huecoOpciones.indexOf(correcta),
      origenRepeticion: "nuevo",
      andamiajeNivel: 2,
      conceptoTag: nodeSchema?.conceptoUnico,
      explicacionPasoAPaso: nodeSchema?.stepByStepSolution ?? [variable.relation],
    };
  }

  const correcta = sim?.symbol ?? "Δ";
  const opciones = barajar([correcta, "?", "0", "1"], rng);
  return {
    id: `${nodoId}-hueco`,
    tipo: "completar_hueco",
    enunciado: "Completa el hueco con el símbolo matemático correcto:",
    pista: sim?.meaning ?? "Identifica el símbolo en el glosario.",
    huecoPrefijo: "Símbolo clave: [ ",
    huecoSufijo: ` ] (${sim?.spokenForm ?? "cambio"})`,
    huecoOpciones: opciones,
    huecoIndiceCorrecto: opciones.indexOf(correcta),
    origenRepeticion: "nuevo",
    andamiajeNivel: 2,
    explicacionPasoAPaso: nodeSchema?.stepByStepSolution ?? [
      sim?.meaning ?? "Revisa el glosario de símbolos del nodo.",
    ],
  };
}

function crearPreguntaRepasoHistorico(
  nodoId: string,
  materiaId: MateriaId,
  rng: () => number
): PreguntaNodo {
  const a = entero(rng, 3, 9);
  const b = entero(rng, 2, 6);
  const prod = a * b;
  return {
    id: `${nodoId}-hist`,
    tipo: "numerico",
    enunciado: `[Repaso Histórico] Base aritmética rápida para ${materiaId}: calcula ${a} × ${b} + 4.`,
    pista: "Multiplica primero y luego suma 4 unidades.",
    respuestaNumerica: prod + 4,
    tolerancia: 0.01,
    unidad: "u",
    origenRepeticion: "repaso_historico",
    andamiajeNivel: 4,
    conceptoTag: "repaso-base-aritmetica",
    explicacionPasoAPaso: [
      `Paso 1: Multiplica ${a} × ${b} = ${prod}.`,
      `Paso 2: Suma 4 al resultado: ${prod} + 4 = ${prod + 4}.`,
    ],
  };
}

function crearPreguntaConceptoDebil(
  nodoId: string,
  debil: ConceptoDebil,
  rng: () => number
): PreguntaNodo {
  const x = entero(rng, 2, 8);
  const y = entero(rng, 3, 7);
  const resp = x * 2 + y;
  return {
    id: `${nodoId}-debil-${debil.conceptoId}`,
    tipo: "numerico",
    enunciado: `[Práctica Debilitada · ${debil.etiqueta}] Evalúa la variante numérica: 2·(${x}) + ${y}.`,
    pista: `Refuerzo automático del concepto previo (${debil.etiqueta}). Multiplica primero 2 × ${x}.`,
    respuestaNumerica: resp,
    tolerancia: 0.01,
    unidad: "u",
    origenRepeticion: "concepto_debil",
    andamiajeNivel: 4,
    conceptoTag: debil.conceptoId,
    explicacionPasoAPaso: [
      `Paso 1: Sustituye el valor dado x = ${x} en 2·x + ${y}.`,
      `Paso 2: Calcula 2 × ${x} = ${2 * x}.`,
      `Paso 3: Suma ${2 * x} + ${y} = ${resp}.`,
    ],
  };
}

function ensamblarSesionAndamiada(params: {
  nodoId: string;
  materiaId: MateriaId;
  p1: PreguntaNodo;
  p2: PreguntaNodo;
  p3: PreguntaNodo;
  nodeSchema?: NodeSchema;
  weakConcepts?: ConceptoDebil[];
  rng: () => number;
}): PreguntaNodo[] {
  const { nodoId, materiaId, p1, p2, p3, nodeSchema, weakConcepts, rng } = params;
  const pasosDefecto = nodeSchema?.stepByStepSolution ?? [p1.pista];

  const q1NuevoReconocimiento: PreguntaNodo = {
    ...p1,
    origenRepeticion: "nuevo",
    andamiajeNivel: 1,
    conceptoTag: nodeSchema?.conceptoUnico ?? p1.id,
    explicacionPasoAPaso: [p1.pista, ...pasosDefecto].slice(0, 4),
  };

  const q2NuevoHueco = crearCompletarHuecoDesdeSchema(nodoId, nodeSchema, rng);

  const q3NuevoOrdenar: PreguntaNodo = {
    ...p3,
    origenRepeticion: "nuevo",
    andamiajeNivel: 3,
    conceptoTag: nodeSchema?.conceptoUnico ?? p3.id,
    explicacionPasoAPaso: p3.pasosOrdenCorrecto ?? pasosDefecto,
  };

  const q4RefuerzoReciente: PreguntaNodo = {
    ...p2,
    origenRepeticion: "refuerzo_reciente",
    andamiajeNivel: 4,
    conceptoTag: nodeSchema?.spacedRepetitionTags[0] ?? `${materiaId}-refuerzo`,
    explicacionPasoAPaso: [p2.pista, ...pasosDefecto].slice(0, 4),
  };

  const q5Repaso =
    weakConcepts && weakConcepts.length > 0
      ? crearPreguntaConceptoDebil(nodoId, weakConcepts[0], rng)
      : crearPreguntaRepasoHistorico(nodoId, materiaId, rng);

  // 60% Nuevo (3), 20-30% Refuerzo Reciente (1), 10-20% Repaso Histórico / WeakConcept (1) = 5 preguntas
  return [q1NuevoReconocimiento, q2NuevoHueco, q3NuevoOrdenar, q4RefuerzoReciente, q5Repaso];
}

export function generarPreguntasPorMateria(params: {
  nodoId: string;
  materiaId: MateriaId;
  nivelBloque: number;
  temaTitulo: string;
  metodo?: MetodoResolucion;
  modo: "normal" | "dificil";
  override?: OverrideNodoTutor;
  nodeSchema?: NodeSchema;
  escalonPedagogico?: number;
  weakConcepts?: ConceptoDebil[];
}): PreguntaNodo[] {
  const {
    nodoId,
    materiaId,
    nivelBloque,
    temaTitulo,
    metodo,
    modo,
    override,
    nodeSchema,
    weakConcepts,
  } = params;
  const esDificil = modo === "dificil";
  const rng = crearPRNG(hashSemilla(`${nodoId}::${modo}`));
  const escala = esDificil ? 2 : 1;
  const etiquetaMetodo = metodo ? ` [${metodo.tituloCorto}]` : "";

  if (metodo && materiaId === "trigonometria") {
    const especificas = generarPreguntasConversionAngular(nodoId, metodo, esDificil, rng);
    if (especificas && especificas.length >= 3) {
      return ensamblarSesionAndamiada({
        nodoId,
        materiaId,
        p1: especificas[0],
        p2: especificas[1],
        p3: especificas[2],
        nodeSchema,
        weakConcepts,
        rng,
      });
    }
  }

  let p1: PreguntaNodo;
  let p2: PreguntaNodo;
  let p3: PreguntaNodo;

  switch (materiaId) {
    case "aritmetica": {
      const a = entero(rng, 4, 15 * escala);
      const b = entero(rng, 3, 11 * escala);
      const c = entero(rng, 2, 7);
      const res = a + b * c;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Evalúa respetando la jerarquía: ${a} + ${b} × ${c}`,
        String(res),
        [String((a + b) * c), String(res + c), String(Math.abs(res - b))],
        "Resuelve primero la multiplicación y después la suma.",
        rng
      );
      const m = entero(rng, 7, 16 * escala);
      const n = entero(rng, 3, 9);
      const valNum = Math.round(((m * (m + 1)) / 2 - n) * 100) / 100;
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Calcula la suma de Gauss 1 + 2 + … + ${m} y réstale ${n}.`,
        pista: "Usa la fórmula m(m + 1) / 2 antes de restar.",
        respuestaNumerica: valNum,
        tolerancia: 0.01,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para hallar el MCD(48, 18) con el algoritmo de Euclides:",
        [
          "Dividir 48 entre 18: cociente 2 y resto 12",
          "Reemplazar el par por (18, 12)",
          "Dividir 18 entre 12: cociente 1 y resto 6",
          "Dividir 12 entre 6: resto 0 → MCD = 6",
        ],
        "Cada paso sustituye (a, b) por (b, a mod b) hasta resto cero.",
        rng
      );
      break;
    }

    case "algebra": {
      const x = entero(rng, 2, 9 * escala);
      const a = entero(rng, 2, 6);
      const b = entero(rng, 3, 14);
      const rhs = a * x + b;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Si ${a}x + ${b} = ${rhs}, ¿cuál es el valor de x?`,
        String(x),
        [String(x + 2), String(Math.max(1, x - 1)), String(rhs - b)],
        "Resta el término independiente y divide entre el coeficiente de x.",
        rng
      );
      const k = entero(rng, 2, 7 * escala);
      const m = entero(rng, 1, 5);
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Calcula el determinante de la matriz 2×2: [[${k}, ${m}], [1, ${k}]].`,
        pista: "Para [[a, b], [c, d]], el determinante es a·d - b·c.",
        respuestaNumerica: k * k - m,
        tolerancia: 0.01,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para resolver x² - 5x + 6 = 0 por factorización:",
        [
          "Buscar dos números que sumen -5 y multipliquen +6",
          "Reescribir como (x - 2)(x - 3) = 0",
          "Igualar cada factor a cero: x - 2 = 0 o x - 3 = 0",
          "Concluir el conjunto solución {2, 3}",
        ],
        "Primero factoriza el trinomio y luego aplica la propiedad del producto cero.",
        rng
      );
      break;
    }

    case "trigonometria": {
      const gradosList = esDificil
        ? [30, 45, 60, 120, 135, 150, 210, 240, 300]
        : [30, 45, 60, 90, 180, 270];
      const deg = gradosList[entero(rng, 0, gradosList.length - 1)];
      const cosVal = Math.round(Math.cos((deg * Math.PI) / 180) * 1000) / 1000;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} En el círculo unitario, ¿cuál es el valor aproximado de cos(${deg}°)?`,
        String(cosVal),
        [
          String(-cosVal || 0.5),
          String(Math.round(Math.sin((deg * Math.PI) / 180) * 1000) / 1000),
          "1.5",
        ],
        "Recuerda que cos(θ) corresponde a la coordenada horizontal X.",
        rng
      );
      const catA = entero(rng, 3, 5 * escala);
      const catB = catA === 3 ? 4 : entero(rng, 4, 8 * escala);
      const hip = Math.round(Math.hypot(catA, catB) * 100) / 100;
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Un triángulo rectángulo tiene catetos ${catA} y ${catB}. Calcula la hipotenusa (2 decimales).`,
        pista: "Aplica √(a² + b²).",
        respuestaNumerica: hip,
        tolerancia: 0.05,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para convertir 135° a radianes simplificados:",
        [
          "Multiplicar 135° por el factor π / 180°",
          "Formar la fracción 135π / 180",
          "Dividir numerador y denominador entre su MCD (45)",
          "Obtener la expresión exacta 3π / 4 rad",
        ],
        "Multiplica por π/180 y simplifica la fracción.",
        rng
      );
      break;
    }

    case "logaritmos-funciones": {
      const base = entero(rng, 2, esDificil ? 5 : 3);
      const exp = entero(rng, 2, esDificil ? 5 : 4);
      const arg = base ** exp;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Calcula log_${base}(${arg})`,
        String(exp),
        [String(exp + 1), String(Math.max(1, exp - 1)), String(base * exp)],
        `Pregúntate: ¿a qué exponente hay que elevar ${base} para obtener ${arg}?`,
        rng
      );
      const m = entero(rng, 2, 6 * escala);
      const b = entero(rng, -4, 7);
      const xIn = entero(rng, 2, 5);
      const yOut = m * (xIn + 1) + b;
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Dadas f(x) = ${m}x ${b >= 0 ? `+ ${b}` : b} y g(x) = x + 1, evalúa (f ∘ g)(${xIn}).`,
        pista: "Calcula primero g(x) y luego sustituye ese resultado en f.",
        respuestaNumerica: yOut,
        tolerancia: 0.01,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para calcular la función inversa de f(x) = 3x - 6:",
        [
          "Escribir y = 3x - 6",
          "Sumar 6 a ambos lados: y + 6 = 3x",
          "Dividir entre 3 para despejar x: x = (y + 6) / 3",
          "Intercambiar variables: f⁻¹(x) = (x + 6) / 3",
        ],
        "Despeja x en términos de y y al final intercambia x por y.",
        rng
      );
      break;
    }

    case "geometria": {
      const r = entero(rng, 2, 7 * escala);
      const h = entero(rng, 3, 9);
      const vol = Math.round(Math.PI * r * r * h * 100) / 100;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} ¿Cuál es el volumen aproximado de un cilindro con radio r = ${r} y altura h = ${h}?`,
        `${vol}`,
        [
          `${Math.round((vol / 3) * 100) / 100}`,
          `${Math.round(2 * Math.PI * r * h * 100) / 100}`,
          `${r * r * h}`,
        ],
        "El volumen del cilindro es π · r² · h.",
        rng
      );
      const x1 = entero(rng, 1, 4);
      const y1 = entero(rng, 1, 4);
      const dx = entero(rng, 3, 6 * escala);
      const dy = entero(rng, 4, 8);
      const dist = Math.round(Math.hypot(dx, dy) * 100) / 100;
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Distancia entre P(${x1}, ${y1}) y Q(${x1 + dx}, ${y1 + dy}) (2 decimales).`,
        pista: "Usa √((x₂ - x₁)² + (y₂ - y₁)²).",
        respuestaNumerica: dist,
        tolerancia: 0.05,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para hallar la normal de un triángulo ABC en ℝ³:",
        [
          "Construir el vector arista u = B - A",
          "Construir el segundo vector arista v = C - A",
          "Calcular el producto cruz n = u × v",
          "Dividir n entre ||n|| para obtener la normal unitaria",
        ],
        "Obtén dos aristas desde un mismo vértice, haz el producto cruz y normaliza.",
        rng
      );
      break;
    }

    case "topologia": {
      const vertices = entero(rng, 4, 8 + escala * 2);
      const aristas = vertices + entero(rng, 2, 5);
      const caras = 2 - vertices + aristas;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Para un poliedro esférico (χ = V - A + C = 2) con V = ${vertices} y A = ${aristas}, ¿cuántas caras C tiene?`,
        String(caras),
        [String(caras + 2), String(Math.max(1, caras - 1)), String(vertices + aristas)],
        "Despeja C = 2 - V + A.",
        rng
      );
      const dx = entero(rng, 2, 7 * escala);
      const dy = entero(rng, 3, 9 * escala);
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Calcula la distancia Manhattan d₁ entre (0, 0) y (${dx}, -${dy}).`,
        pista: "La métrica Manhattan suma |x₁ - x₂| + |y₁ - y₂|.",
        respuestaNumerica: dx + dy,
        tolerancia: 0.01,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para probar que f: X → Y es un homeomorfismo:",
        [
          "Verificar que f es biyectiva (inyectiva y sobreyectiva)",
          "Comprobar que la preimagen f⁻¹(U) de todo abierto en Y es abierta en X",
          "Construir la función inversa f⁻¹: Y → X",
          "Comprobar que f⁻¹ también es continua (f envía abiertos en abiertos)",
        ],
        "Un homeomorfismo requiere biyección continua con inversa continua.",
        rng
      );
      break;
    }

    case "derivadas-integrales": {
      const coef = entero(rng, 2, 6 * escala);
      const pot = entero(rng, 2, esDificil ? 5 : 4);
      const x0 = entero(rng, 1, 3);
      const derivadaEnX0 = coef * pot * x0 ** (pot - 1);
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Si f(x) = ${coef}x^${pot}, ¿cuánto vale f'(${x0})?`,
        String(derivadaEnX0),
        [String(coef * x0 ** pot), String(coef * pot * x0), String(derivadaEnX0 + coef)],
        "Aplica la regla d/dx(a·xⁿ) = a·n·x^(n-1) y evalúa en x₀.",
        rng
      );
      const b = entero(rng, 2, 4 * escala);
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Evalúa la integral definida ∫₀^${b} 3x² dx.`,
        pista: "La antiderivada de 3x² es x³; evalúala de 0 a b.",
        respuestaNumerica: b ** 3,
        tolerancia: 0.01,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para hallar un máximo o mínimo local de f(x):",
        [
          "Calcular la primera derivada f'(x)",
          "Resolver f'(x) = 0 para encontrar puntos críticos",
          "Calcular la segunda derivada f''(x) en cada punto crítico",
          "Determinar mínimo (f'' > 0) o máximo (f'' < 0)",
        ],
        "Encuentra primero donde la pendiente es cero y luego analiza la concavidad.",
        rng
      );
      break;
    }

    case "analisis-matematico": {
      const k = entero(rng, 2, 6 * escala);
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Para f(x) = ${k}x + 1, si |f(x) - f(a)| < ε, ¿qué δ basta elegir?`,
        `δ = ε / ${k}`,
        [`δ = ${k}ε`, `δ = ε / ${k + 1}`, `δ = ε²`],
        `|(${k}x + 1) - (${k}a + 1)| = ${k}|x - a| < ε.`,
        rng
      );
      const pSerie = entero(rng, 2, 4);
      const sumaInf = Math.round((pSerie / (pSerie - 1)) * 1000) / 1000;
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Calcula la suma exacta de la serie geométrica ∑_{n=0}^∞ (1/${pSerie})ⁿ (3 decimales).`,
        pista: "Para |r| < 1, ∑_{n=0}^∞ rⁿ = 1 / (1 - r).",
        respuestaNumerica: sumaInf,
        tolerancia: 0.02,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para probar que ∑aₙ converge usando el criterio del cociente:",
        [
          "Formar el cociente |aₙ₊₁ / aₙ|",
          "Calcular el límite L = lim_{n→∞} |aₙ₊₁ / aₙ|",
          "Verificar si L < 1",
          "Concluir convergencia absoluta de la serie",
        ],
        "Primero arma la razón consecutiva, toma el límite y compara con 1.",
        rng
      );
      break;
    }

    case "probabilidad-estadistica": {
      const fav = entero(rng, 2, 5);
      const tot = fav + entero(rng, 3, 7 * escala);
      const pct = Math.round((fav / tot) * 1000) / 10;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} En una urna hay ${fav} esferas doradas de ${tot} totales. ¿Cuál es P(dorada) en %?`,
        `${pct}%`,
        [
          `${Math.round((100 - pct) * 10) / 10}%`,
          `${fav * 10}%`,
          `${Math.round((fav / (tot + 2)) * 1000) / 10}%`,
        ],
        "Divide casos favorables entre casos totales y multiplica por 100.",
        rng
      );
      const x1 = entero(rng, 4, 8);
      const x2 = x1 + 2;
      const x3 = x1 + 4;
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Calcula la media aritmética de los datos: ${x1}, ${x2}, ${x3}.`,
        pista: "Suma los tres valores y divide entre 3.",
        respuestaNumerica: x2,
        tolerancia: 0.01,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para aplicar el Teorema de Bayes P(H|E):",
        [
          "Definir la probabilidad previa P(H) antes de ver la evidencia",
          "Identificar la verosimilitud P(E|H) de observar el dato",
          "Calcular la evidencia total P(E) por probabilidad total",
          "Evaluar P(H|E) = P(E|H)·P(H) / P(E)",
        ],
        "Multiplica previa por verosimilitud y normaliza entre P(E).",
        rng
      );
      break;
    }

    case "cinematica-dinamica": {
      const m = entero(rng, 2, 8 * escala);
      const a = entero(rng, 2, 6);
      const f = m * a;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Una masa de ${m} kg acelera a ${a} m/s². ¿Cuál es la fuerza neta en Newtons?`,
        `${f} N`,
        [`${m + a} N`, `${Math.round((m / a) * 10) / 10} N`, `${f * 2} N`],
        "Segunda Ley de Newton: F = m · a.",
        rng
      );
      const v0 = entero(rng, 4, 10 * escala);
      const t = entero(rng, 2, 5);
      const acc = entero(rng, 2, 4);
      const xFinal = v0 * t + 0.5 * acc * t * t;
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Un móvil parte con v₀ = ${v0} m/s y a = ${acc} m/s². ¿Qué distancia recorre en t = ${t} s?`,
        pista: "Usa x = v₀·t + ½·a·t².",
        respuestaNumerica: xFinal,
        tolerancia: 0.05,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para resolver un problema dinámico en plano inclinado:",
        [
          "Dibujar el Diagrama de Cuerpo Libre con todas las fuerzas",
          "Rotar los ejes X paralelo al plano e Y perpendicular",
          "Descomponer el peso mg en mg·sin(θ) y mg·cos(θ)",
          "Aplicar ∑F_y = 0 para hallar N y ∑F_x = m·a",
        ],
        "Aísla el cuerpo, alinea los ejes al movimiento y aplica Newton.",
        rng
      );
      break;
    }

    case "sistemas-senales": {
      const fs = entero(rng, 100, 400 * escala);
      const fNyquist = fs / 2;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Si muestreas a f_s = ${fs} Hz, ¿cuál es la frecuencia máxima sin aliasing (Nyquist)?`,
        `${fNyquist} Hz`,
        [`${fs} Hz`, `${fs * 2} Hz`, `${Math.round(fs / 4)} Hz`],
        "Criterio de Nyquist–Shannon: f_max ≤ f_s / 2.",
        rng
      );
      const a = entero(rng, 2, 5);
      const b = entero(rng, 1, 4);
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Para el sistema H(s) = ${b} / (s + ${a}), escribe la parte real de su polo.`,
        pista: "Iguala el denominador s + a = 0.",
        respuestaNumerica: -a,
        tolerancia: 0.01,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para calcular la salida y[n] por convolución discreta:",
        [
          "Tomar la respuesta al impulso h[k]",
          "Reflejar h[k] en el tiempo para obtener h[-k]",
          "Desplazar n muestras para formar h[n - k]",
          "Sumar los productos ∑ x[k]·h[n - k]",
        ],
        "Reflejar, desplazar, multiplicar y sumar.",
        rng
      );
      break;
    }

    case "electromagnetismo": {
      const v = entero(rng, 12, 24 * escala);
      const r = entero(rng, 2, 6);
      const i = Math.round((v / r) * 100) / 100;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} En una resistencia R = ${r} Ω conectada a V = ${v} V, ¿cuánta corriente I circula?`,
        `${i} A`,
        [`${v * r} A`, `${v + r} A`, `${Math.round((r / v) * 100) / 100} A`],
        "Ley de Ohm: I = V / R.",
        rng
      );
      const rK = entero(rng, 2, 6);
      const cMicro = entero(rng, 2, 5);
      const tauMs = rK * cMicro;
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Calcula la constante de tiempo τ (en ms) de un circuito RC con R = ${rK} kΩ y C = ${cMicro} μF.`,
        pista: "1 kΩ · 1 μF = 10³ · 10⁻⁶ s = 1 ms.",
        respuestaNumerica: tauMs,
        tolerancia: 0.01,
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena el flujo causal de la Ley de Faraday–Lenz en una espira:",
        [
          "Cambiar el flujo magnético Φ_B que atraviesa la espira",
          "Generar una fem inducida ε = -dΦ_B / dt",
          "Circular corriente inducida si el circuito está cerrado",
          "Crear un campo magnético propio que se opone al cambio original",
        ],
        "Primero cambia el flujo, luego nace la fem y por Lenz su corriente se opone al cambio.",
        rng
      );
      break;
    }

    case "algoritmos-programacion": {
      const n = entero(rng, 4, 10 * escala);
      const suma = (n * (n + 1)) / 2;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} En un arreglo indexado desde 0 con ${n} elementos, ¿qué índice tiene el último elemento?`,
        String(n - 1),
        [String(n), String(n + 1), "0"],
        "Si empiezas a contar desde 0, el último lugar siempre es n - 1.",
        rng
      );
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Un ciclo suma los enteros del 1 al ${n} uno por uno. ¿Cuál es el valor final del acumulador?`,
        pista: "Puedes sumar en parejas o usar n·(n + 1) / 2.",
        respuestaNumerica: suma,
        tolerancia: 0.01,
        unidad: "pasos",
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para ejecutar una búsqueda binaria en una lista ordenada:",
        [
          "Verificar que la lista esté ordenada de menor a mayor",
          "Comparar el valor buscado con el elemento del centro",
          "Descartar la mitad izquierda o derecha según la comparación",
          "Repetir hasta encontrar el valor o agotar el rango",
        ],
        "Primero orden, luego centro, descarte de la mitad y repetición.",
        rng
      );
      break;
    }

    case "termodinamica": {
      const tempC = entero(rng, 10, 45 * escala);
      const tempK = tempC + 273.15;
      const q = entero(rng, 200, 500) * escala;
      const w = entero(rng, 40, 150) * escala;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Convierte ${tempC} °C a escala absoluta Kelvin (K = °C + 273.15):`,
        `${tempK.toFixed(2)} K`,
        [`${(tempC + 200).toFixed(2)} K`, `${(tempC - 273.15).toFixed(2)} K`, `${tempC} K`],
        "Suma exactamente 273.15 a la temperatura en grados Celsius.",
        rng
      );
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Un gas absorbe Q = ${q} J de calor y realiza W = ${w} J de trabajo al expandirse. Calcula ΔU = Q - W (en J).`,
        pista: "Primera Ley de la Termodinámica: resta el trabajo que sale al calor que entra.",
        respuestaNumerica: q - w,
        tolerancia: 0.1,
        unidad: "J",
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para aplicar la Primera Ley ΔU = Q - W sin errores de signo:",
        [
          "Convertir las temperaturas a Kelvin (K = °C + 273.15)",
          "Identificar si entra calor (Q > 0) o sale calor (Q < 0)",
          "Identificar si el gas se expande (W > 0) o se comprime (W < 0)",
          "Calcular ΔU = Q - W conservando unidades en Joules",
        ],
        "Primero escala absoluta, luego signos de Q y W, y al final la resta.",
        rng
      );
      break;
    }

    case "calculo-multivariable": {
      const a = entero(rng, 2, 6 * escala);
      const b = entero(rng, 2, 5 * escala);
      const x0 = entero(rng, 1, 4);
      const y0 = entero(rng, 1, 4);
      const dfdx = 2 * a * x0;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Dada f(x, y) = ${a}x² + ${b}y, ¿cuál es su derivada parcial respecto a x (∂f/∂x)?`,
        `${2 * a}x`,
        [`${2 * a}x + ${b}`, `${b}`, `${a}x²`],
        "Al derivar respecto a x, el término con y se trata como constante y su derivada es 0.",
        rng
      );
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Evalúa la pendiente ∂f/∂x de f(x, y) = ${a}x² + ${b}y en el punto (${x0}, ${y0}).`,
        pista: `Sustituye x = ${x0} en la derivada parcial ${2 * a}x.`,
        respuestaNumerica: dfdx,
        tolerancia: 0.01,
        unidad: "u",
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para encontrar el vector gradiente ∇f en un punto (x₀, y₀):",
        [
          "Calcular ∂f/∂x tratando a y como una constante fija",
          "Calcular ∂f/∂y tratando a x como una constante fija",
          "Evaluar ambas derivadas parciales en el punto (x₀, y₀)",
          "Escribir el vector gradiente ordenado (∂f/∂x, ∂f/∂y)",
        ],
        "Primero parciales por separado, luego evaluación y armado del vector.",
        rng
      );
      break;
    }

    case "ecuaciones-diferenciales": {
      const k = entero(rng, 2, 6);
      const y0 = entero(rng, 3, 10 * escala);
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Para la EDO dy/dt = ${k}·y con y(0) = ${y0}, ¿cuál es la solución exacta?`,
        `${y0}·e^(${k}t)`,
        [`${y0} + ${k}t`, `${k}·e^(${y0}t)`, `${y0}·e^(-${k}t)`],
        "La derivada de e^(kt) es k·e^(kt), y en t = 0 vale 1 dejando y(0) = y₀.",
        rng
      );
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `En el campo de pendientes dy/dt = ${k}·y - ${y0}, ¿qué pendiente tiene la curva al pasar por y = 2?`,
        pista: "Sustituye y = 2 directamente en la expresión de dy/dt.",
        respuestaNumerica: k * 2 - y0,
        tolerancia: 0.01,
        unidad: "u/s",
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para resolver una EDO separable dy/dt = k·y:",
        [
          "Separar variables dejando y con dy y t con dt: dy/y = k dt",
          "Integrar ambos lados para obtener ln|y| = k·t + C₁",
          "Aplicar exponencial para despejar y(t) = C·e^(kt)",
          "Usar la condición inicial y(0) = y₀ para fijar C",
        ],
        "Separar, integrar, despejar con exponencial y aplicar condición inicial.",
        rng
      );
      break;
    }

    case "dominio-espanol": {
      const conectores = [
        { frase: "La resistencia subió; ___, la corriente disminuyó.", correcta: "por lo tanto", malas: ["sin embargo", "aunque", "además"] },
        { frase: "El algoritmo es exacto; ___, tarda demasiado con datos grandes.", correcta: "sin embargo", malas: ["por consiguiente", "dado que", "así que"] },
        { frase: "___ la temperatura supere 100 °C, el agua hervirá a 1 atm.", correcta: "Siempre que", malas: ["No obstante", "A pesar de que", "En cambio"] },
      ];
      const item = conectores[entero(rng, 0, conectores.length - 1)];
      const nPal = entero(rng, 4, 9);
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Elige el conector lógico que mantiene la relación exacta: "${item.frase}"`,
        item.correcta,
        item.malas,
        "Identifica si la segunda idea es consecuencia directa, contraste o condición.",
        rng
      );
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Un párrafo técnico tiene ${nPal} restricciones obligatorias y añade 2 restricciones de borde al final. ¿Cuántas restricciones totales debe cumplir el código?`,
        pista: "Suma las restricciones iniciales más las condiciones de borde.",
        respuestaNumerica: nPal + 2,
        tolerancia: 0.01,
        unidad: "reglas",
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para analizar un enunciado técnico sin cometer errores de lectura:",
        [
          "Identificar el sujeto real y el verbo principal de la oración",
          "Subrayar conectores lógicos y cuantificadores ('siempre', 'al menos')",
          "Verificar la acepción científica exacta de cada término en contexto",
          "Comprobar que la conclusión no extrapole datos fuera del texto",
        ],
        "Primero estructura gramatical, luego conectores/cuantificadores, semántica y validación.",
        rng
      );
      break;
    }

    case "espanol-ingles": {
      const pares = [
        { en: "Heat transfer rate", es: "Tasa de transferencia de calor", malas: ["Calor de tasa transferida", "Transferencia caliente rápida", "Tasa de calor actual"] },
        { en: "Current voltage limit", es: "Límite de voltaje vigente", malas: ["Límite de voltaje real", "Límite de corriente actual", "Voltaje de librería"] },
        { en: "Out of bounds error", es: "Error fuera de límites", malas: ["Error de salida rápida", "Fallo de memoria actual", "Error sin conexión"] },
      ];
      const item = pares[entero(rng, 0, pares.length - 1)];
      const valor = entero(rng, 12, 45);
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Traduce con precisión técnica la expresión "${item.en}":`,
        item.es,
        item.malas,
        "Lee los grupos nominales de derecha a izquierda y evita falsos cognados como 'actual' o 'current'.",
        rng
      );
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `En un manual en inglés dice: "Set the delay to twice ${valor} milliseconds". ¿Cuántos milisegundos debes configurar?`,
        pista: "'Twice' significa exactamente el doble (× 2).",
        respuestaNumerica: valor * 2,
        tolerancia: 0.01,
        unidad: "ms",
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para traducir un sustantivo compuesto técnico del inglés al español:",
        [
          "Localizar el sustantivo núcleo situado al final de la frase",
          "Identificar los modificadores que aparecen a la izquierda del núcleo",
          "Traducir de derecha a izquierda enlazando con 'de'",
          "Verificar que no exista ningún falso cognado en la frase",
        ],
        "Núcleo al final, modificadores previos, lectura derecha-izquierda y revisión de cognados.",
        rng
      );
      break;
    }

    case "razonamiento-matematico": {
      const a0 = entero(rng, 2, 7);
      const d = entero(rng, 3, 6);
      const t1 = a0;
      const t2 = a0 + d;
      const t3 = a0 + 2 * d;
      const t4 = a0 + 3 * d;
      const t5 = a0 + 4 * d;
      const op1 = entero(rng, 3, 5);
      const op2 = entero(rng, 2, 4);
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} Si un proceso tiene ${op1} rutas de ida y ${op2} rutas de regreso, ¿cuántos viajes distintos de ida y vuelta hay?`,
        String(op1 * op2),
        [String(op1 + op2), String(op1 * op2 + 1), String(Math.max(1, op1 - op2))],
        "Como eliges una ruta de ida Y luego una de regreso, aplica el principio multiplicativo.",
        rng
      );
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Observa la sucesión: ${t1}, ${t2}, ${t3}, ${t4}, ... ¿Qué número sigue en la quinta posición?`,
        pista: "Calcula la diferencia constante entre términos consecutivos.",
        respuestaNumerica: t5,
        tolerancia: 0.01,
        unidad: "u",
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para resolver un problema de conteo o patrón inductivo:",
        [
          "Probar la regla con casos pequeños (n = 1, 2, 3)",
          "Calcular diferencias o razones entre términos consecutivos",
          "Decidir si las opciones se suman ('o') o se multiplican ('y')",
          "Verificar el resultado final comprobando que no haya duplicados",
        ],
        "Casos pequeños, diferencias/razones, principio correcto y verificación.",
        rng
      );
      break;
    }

    case "geometria-diferencial": {
      const r = entero(rng, 2, 10 * escala);
      const kappa = Math.round((1 / r) * 1000) / 1000;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} ¿Cuál es la curvatura κ de una línea recta en el plano?`,
        "0 (no se dobla)",
        ["1", "∞", "-1"],
        "La curvatura mide qué tanto gira el vector tangente; una recta nunca gira.",
        rng
      );
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Calcula la curvatura κ = 1/R (en m⁻¹) de una pista circular de radio R = ${r} m.`,
        pista: `Divide 1 entre el radio R = ${r} (redondea a 3 decimales si es necesario).`,
        respuestaNumerica: kappa,
        tolerancia: 0.01,
        unidad: "m⁻¹",
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        "Ordena los pasos para calcular el vector tangente unitario T(t) de una curva r(t):",
        [
          "Derivar cada componente de r(t) para obtener la velocidad r'(t)",
          "Calcular la rapidez ||r'(t)|| con raíz de suma de cuadrados",
          "Dividir el vector r'(t) entre su norma ||r'(t)||",
          "Comprobar que la magnitud resultante de T(t) sea exactamente 1",
        ],
        "Derivar posición, medir rapidez, dividir y verificar norma unitaria.",
        rng
      );
      break;
    }

    case "calculo-estocastico": {
      const t = entero(rng, 4, 16);
      const dt = 0.01;
      const sqrtDt = 0.1;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}]${etiquetaMetodo} En el cálculo de Itô, ¿a qué equivale el cuadrado del incremento browniano (dW_t)²?`,
        "dt (el paso de tiempo)",
        ["0", "dt²", "dW_t"],
        "Porque la desviación estándar escala como √dt, su cuadrado escala como dt.",
        rng
      );
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Si un movimiento browniano estándar W_t parte de W₀ = 0, ¿cuál es la varianza Var(W_${t}) en t = ${t} s?`,
        pista: "Para W_t ~ Normal(0, t), la varianza es igual al tiempo transcurrido t.",
        respuestaNumerica: t,
        tolerancia: 0.01,
        unidad: "s",
      };
      p3 = crearOrdenarPasos(
        `${nodoId}-p3`,
        `Ordena los pasos para escalar un salto aleatorio en Euler-Maruyama (Δt = ${dt}, √Δt = ${sqrtDt}):`,
        [
          "Generar un número aleatorio estándar Z con media 0 y varianza 1",
          "Calcular la raíz cuadrada del paso de tiempo √Δt",
          "Multiplicar la volatilidad σ por √Δt · Z para el término difusivo",
          "Sumar el término determinista μ·Δt al estado actual Xₙ",
        ],
        "Primero muestrear Z, escalar por √Δt (nunca por Δt) y sumar deriva + difusión.",
        rng
      );
      break;
    }
  }

  if (override?.enunciado?.trim()) {
    if (
      override.opciones &&
      override.opciones.length >= 2 &&
      typeof override.indiceCorrecto === "number"
    ) {
      p1 = {
        id: `${nodoId}-tutor-p1`,
        tipo: "opcion_multiple",
        enunciado: override.enunciado.trim(),
        pista: override.pista?.trim() || "Pregunta configurada por tu Tutor.",
        opciones: override.opciones,
        indiceCorrecto: override.indiceCorrecto,
      };
    } else if (typeof override.respuestaNumerica === "number") {
      p2 = {
        id: `${nodoId}-tutor-p2`,
        tipo: "numerico",
        enunciado: override.enunciado.trim(),
        pista: override.pista?.trim() || "Pregunta numérica configurada por tu Tutor.",
        respuestaNumerica: override.respuestaNumerica,
        tolerancia: override.tolerancia ?? 0.05,
      };
    }
  }

  return ensamblarSesionAndamiada({
    nodoId,
    materiaId,
    p1,
    p2,
    p3,
    nodeSchema,
    weakConcepts,
    rng,
  });
}
