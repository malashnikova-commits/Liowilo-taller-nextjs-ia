import type { MateriaId, OverrideNodoTutor } from "./types";

export type TipoPregunta = "opcion_multiple" | "numerico" | "ordenar_pasos";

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
  if (pasosDesordenados.every((p, idx) => p === pasosOrdenCorrecto[idx]) && pasosOrdenCorrecto.length > 1) {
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

export function generarPreguntasPorMateria(params: {
  nodoId: string;
  materiaId: MateriaId;
  nivelBloque: number;
  temaTitulo: string;
  modo: "normal" | "dificil";
  override?: OverrideNodoTutor;
}): PreguntaNodo[] {
  const { nodoId, materiaId, nivelBloque, temaTitulo, modo, override } = params;
  const esDificil = modo === "dificil";
  const rng = crearPRNG(hashSemilla(`${nodoId}::${modo}`));
  const escala = esDificil ? 2 : 1;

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
        `[${temaTitulo}] Evalúa respetando la jerarquía: ${a} + ${b} × ${c}`,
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
        `[${temaTitulo}] Si ${a}x + ${b} = ${rhs}, ¿cuál es el valor de x?`,
        String(x),
        [String(x + 2), String(Math.max(1, x - 1)), String(rhs - b)],
        "Resta el término independiente y divide entre el coeficiente de x.",
        rng
      );
      const k = entero(rng, 2, 7 * escala);
      const m = entero(rng, 1, 5);
      // det([[k, m], [1, k]]) = k^2 - m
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
      const gradosList = esDificil ? [30, 45, 60, 120, 135, 150, 210, 240, 300] : [30, 45, 60, 90, 180, 270];
      const deg = gradosList[entero(rng, 0, gradosList.length - 1)];
      const cosVal = Math.round(Math.cos((deg * Math.PI) / 180) * 1000) / 1000;
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}] En el círculo unitario, ¿cuál es el signo o valor aproximado de cos(${deg}°)?`,
        String(cosVal),
        [String(-cosVal || 0.5), String(Math.round(Math.sin((deg * Math.PI) / 180) * 1000) / 1000), "1.5"],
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
        `[${temaTitulo}] Calcula log_${base}(${arg})`,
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
        `[${temaTitulo}] ¿Cuál es el volumen aproximado de un cilindro con radio r = ${r} y altura h = ${h}?`,
        `${vol}`,
        [`${Math.round(vol / 3 * 100) / 100}`, `${Math.round(2 * Math.PI * r * h * 100) / 100}`, `${r * r * h}`],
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
        `[${temaTitulo}] Para un poliedro esférico (χ = V - A + C = 2) con V = ${vertices} vértices y A = ${aristas} aristas, ¿cuántas caras C tiene?`,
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
      const derivadaEnX0 = coef * pot * (x0 ** (pot - 1));
      p1 = crearOpcionMultiple(
        `${nodoId}-p1`,
        `[${temaTitulo}] Si f(x) = ${coef}x^${pot}, ¿cuánto vale su derivada f'(${x0})?`,
        String(derivadaEnX0),
        [String(coef * (x0 ** pot)), String(coef * pot * x0), String(derivadaEnX0 + coef)],
        "Aplica la regla d/dx(a·xⁿ) = a·n·x^(n-1) y evalúa en x₀.",
        rng
      );
      const b = entero(rng, 2, 4 * escala);
      // Integral de 0 a b de 3x^2 dx = b^3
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
        `[${temaTitulo}] Para f(x) = ${k}x + 1, si queremos |f(x) - f(a)| < ε, ¿qué δ basta elegir en términos de ε?`,
        `δ = ε / ${k}`,
        [`δ = ${k}ε`, `δ = ε / ${k + 1}`, `δ = ε²`],
        `|(${k}x + 1) - (${k}a + 1)| = ${k}|x - a| < ε.`,
        rng
      );
      const pSerie = entero(rng, 2, 4);
      // Suma infinita de 1 / pSerie^n desde n=0 es 1 / (1 - 1/pSerie) = pSerie / (pSerie - 1)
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
        "Ordena los pasos para probar que una serie ∑aₙ converge usando el criterio del cociente:",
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
        `[${temaTitulo}] En una urna hay ${fav} esferas doradas de ${tot} totales. ¿Cuál es P(dorada) en %?`,
        `${pct}%`,
        [`${Math.round((100 - pct) * 10) / 10}%`, `${fav * 10}%`, `${Math.round((fav / (tot + 2)) * 1000) / 10}%`],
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
        `[${temaTitulo}] Una masa de ${m} kg acelera a ${a} m/s². ¿Cuál es la fuerza neta en Newtons?`,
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
        `[${temaTitulo}] Si muestreas una señal a f_s = ${fs} Hz, ¿cuál es la frecuencia máxima sin aliasing (Nyquist)?`,
        `${fNyquist} Hz`,
        [`${fs} Hz`, `${fs * 2} Hz`, `${Math.round(fs / 4)} Hz`],
        "Criterio de Nyquist–Shannon: f_max ≤ f_s / 2.",
        rng
      );
      const a = entero(rng, 2, 5);
      const b = entero(rng, 1, 4);
      // H(s) = 1 / (s + a) -> polo en s = -a -> parte real -a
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
        `[${temaTitulo}] En una resistencia R = ${r} Ω conectada a V = ${v} V, ¿cuánta corriente I circula?`,
        `${i} A`,
        [`${v * r} A`, `${v + r} A`, `${Math.round((r / v) * 100) / 100} A`],
        "Ley de Ohm: I = V / R.",
        rng
      );
      const rOhm = entero(rng, 2, 8) * 10;
      const cMicro = entero(rng, 2, 5);
      // tau = R * C en ms si C está en mF, o usemos R en kOhm y C en uF -> tau = R_k * C_uF ms
      const rK = entero(rng, 2, 6);
      const tauMs = rK * cMicro;
      p2 = {
        id: `${nodoId}-p2`,
        tipo: "numerico",
        enunciado: `Calcula la constante de tiempo τ (en ms) de un circuito RC con R = ${rK} kΩ y C = ${cMicro} μF (ignora ${rOhm * 0}).`,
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
  }

  // Aplicar sobrescritura docente si el Tutor definió pregunta personalizada en el nodo
  if (override?.enunciado?.trim()) {
    if (override.opciones && override.opciones.length >= 2 && typeof override.indiceCorrecto === "number") {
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

  // En bloques superiores o modo difícil rotamos el orden según nivelBloque para mantener variedad
  return nivelBloque % 2 === 0 ? [p1, p3, p2] : [p1, p2, p3];
}
