import type {
  FormulaBreakdown,
  MateriaId,
  NivelBloque,
  NodeSchema,
  SimboloNuevoNodo,
} from "./types";

export interface EscalonPedagogicoMeta {
  escalon: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  nombre: string;
  objetivo: string;
}

export const ESCALONES_PEDAGOGICOS: EscalonPedagogicoMeta[] = [
  {
    escalon: 1,
    nombre: "Intuición Física y Cotidiana",
    objetivo: "Entender la idea sin tecnicismos ni fórmulas memorizadas",
  },
  {
    escalon: 2,
    nombre: "Glosario de Símbolos",
    objetivo: "Reconocer qué representa cada símbolo nuevo antes de operar",
  },
  {
    escalon: 3,
    nombre: "Lectura Hablada",
    objetivo: "Traducir la expresión matemática a español cotidiano exacto",
  },
  {
    escalon: 4,
    nombre: "Anatomía de la Fórmula",
    objetivo: "Identificar qué papel cumple cada variable y su unidad SI",
  },
  {
    escalon: 5,
    nombre: "Completar el Hueco Guiado",
    objetivo: "Rellenar la pieza faltante de la relación paso a paso",
  },
  {
    escalon: 6,
    nombre: "Ordenar los Pasos",
    objetivo: "Secuenciar el procedimiento sin saltos algebraicos",
  },
  {
    escalon: 7,
    nombre: "Cálculo Numérico con Unidades",
    objetivo: "Resolver un caso concreto verificando unidades y resultado",
  },
];

interface PlantillaAnatomiaMateria {
  conceptoBase: string;
  simbolos: SimboloNuevoNodo[];
  formula: FormulaBreakdown;
  pasosBase: string[];
  tagsHistoricos: string[];
}

const BANCO_ANATOMIA_POR_MATERIA: Record<MateriaId, PlantillaAnatomiaMateria> = {
  "dominio-espanol": {
    conceptoBase: "Estructura sintáctica, conectores lógicos y precisión semántica técnica",
    simbolos: [
      { symbol: "S→V→O", name: "Orden sintáctico", spokenForm: "sujeto seguido de verbo y objeto", unit: "sintaxis", meaning: "Identifica quién realiza la acción, qué acción ocurre y sobre qué recae." },
      { symbol: "P⇒Q", name: "Relación causal o condicional", spokenForm: "si ocurre P entonces se sigue Q", unit: "lógica", meaning: "Marca conectores como 'por lo tanto', 'dado que' o 'siempre que'." },
    ],
    formula: {
      latex: "\\text{Sentido} = \\text{Término} + \\text{Conector} + \\text{Contexto}",
      readableFormula: "Sentido = Término + Conector + Contexto",
      spokenTranslation: "El sentido exacto de un enunciado técnico depende del término elegido, su conector lógico y el contexto.",
      variables: [
        { symbol: "Término", name: "Palabra clave precisa", siUnit: "léxico", relation: "Evita ambigüedades entre magnitudes distintas." },
        { symbol: "Conector", name: "Nexo lógico", siUnit: "relación", relation: "Define causa, contraste o condición." },
        { symbol: "Contexto", name: "Marco disciplinar", siUnit: "semántica", relation: "Resuelve la polisemia científica." },
      ],
    },
    pasosBase: [
      "Paso 1: Localizar el verbo principal y el sujeto real ignorando incisos entre comas.",
      "Paso 2: Identificar conectores lógicos (causa, contraste, condición) y restricciones.",
      "Paso 3: Verificar el significado técnico de cada término dentro de su disciplina.",
      "Paso 4: Confirmar que la conclusión no extrapole datos ausentes en el texto.",
    ],
    tagsHistoricos: ["idea-principal", "conectores-logicos", "precision-semantica"],
  },
  "espanol-ingles": {
    conceptoBase: "Traducción técnica español-inglés y lectura de documentación STEM",
    simbolos: [
      { symbol: "S+V+O", name: "Cláusula inglesa fija", spokenForm: "sujeto explícito más verbo más objeto", unit: "gramática", meaning: "En inglés técnico el sujeto (como 'it') siempre aparece explícito." },
      { symbol: "Adj→N", name: "Modificador previo", spokenForm: "modificador antes del sustantivo núcleo", unit: "orden", meaning: "Las cadenas de sustantivos en inglés se leen de derecha a izquierda." },
    ],
    formula: {
      latex: "\\text{EN: } [\\text{Mod}_1\\ \\text{Mod}_2\\ \\text{Núcleo}] \\equiv \\text{ES: } [\\text{Núcleo de Mod}_2\\ \\text{de Mod}_1]",
      readableFormula: "EN: [Mod₁ Mod₂ Núcleo] <=> ES: [Núcleo de Mod₂ de Mod₁]",
      spokenTranslation: "En frases nominales técnicas del inglés, el núcleo va al final y se traduce hacia la izquierda.",
      variables: [
        { symbol: "Núcleo", name: "Sustantivo principal", siUnit: "término", relation: "Define qué objeto o magnitud se describe." },
        { symbol: "Mod₁,₂", name: "Adjetivos o sustantivos previos", siUnit: "atributo", relation: "Califican al núcleo desde la izquierda." },
        { symbol: "Sujeto", name: "Entidad explícita", siUnit: "rol", relation: "Obligatorio en oraciones declarativas en inglés." },
      ],
    },
    pasosBase: [
      "Paso 1: Detectar falsos cognados ('actual' = real, 'library' = biblioteca de código).",
      "Paso 2: Identificar el núcleo del grupo nominal al final de la frase.",
      "Paso 3: Traducir conectores y comparativos manteniendo el sentido de desigualdad.",
      "Paso 4: Verificar unidades y notación numérica anglosajona (punto decimal).",
    ],
    tagsHistoricos: ["cognados-stem", "voz-pasiva", "documentacion-en"],
  },
  "razonamiento-matematico": {
    conceptoBase: "Patrones inductivos, conteo sistemático y búsqueda de invariantes",
    simbolos: [
      { symbol: "Δaₙ", name: "Diferencia finita", spokenForm: "diferencia entre términos consecutivos", unit: "pasos", meaning: "Resta aₙ₊₁ - aₙ para descubrir la regla oculta de una sucesión." },
      { symbol: "∴", name: "Por lo tanto", spokenForm: "se concluye necesariamente que", unit: "deducción", meaning: "Indica una conclusión lógica válida a partir de las premisas." },
    ],
    formula: {
      latex: "N_{\\text{total}} = n_1 \\times n_2 \\quad ; \\quad \\Delta a_n = a_{n+1} - a_n",
      readableFormula: "N_total = n₁ × n₂  y  Δaₙ = aₙ₊₁ - aₙ",
      spokenTranslation: "El total de combinaciones independientes es el producto de opciones por etapa, y la diferencia finita mide el salto entre términos.",
      variables: [
        { symbol: "n₁, n₂", name: "Opciones por etapa", siUnit: "casos", relation: "Se multiplican cuando las elecciones son sucesivas." },
        { symbol: "Δaₙ", name: "Salto sucesivo", siUnit: "diferencia", relation: "Si es constante, la sucesión crece linealmente." },
        { symbol: "N_total", name: "Casos posibles", siUnit: "casos", relation: "Cubre todo el espacio de conteo sin repetir." },
      ],
    },
    pasosBase: [
      "Paso 1: Calcular las diferencias entre términos vecinos para ver si hay patrón constante.",
      "Paso 2: En conteo, distinguir si las opciones se suman ('o') o se multiplican ('y').",
      "Paso 3: Buscar una cantidad invariante o paridad que nunca cambie en el proceso.",
      "Paso 4: Comprobar la respuesta con un caso pequeño (n = 1, 2, 3).",
    ],
    tagsHistoricos: ["sucesiones-finitas", "principio-producto", "invariantes"],
  },
  aritmetica: {
    conceptoBase: "Suma acumulada y razones proporcionales entre cantidades",
    simbolos: [
      { symbol: "Σ", name: "Sigma mayúscula", spokenForm: "suma acumulada de", unit: "adimensional", meaning: "Indica sumar varios términos consecutivos uno tras otro." },
      { symbol: "÷", name: "Razón o cociente", spokenForm: "dividido entre", unit: "razón", meaning: "Reparte una cantidad total en partes iguales." },
    ],
    formula: {
      latex: "R = \\frac{a}{b}",
      readableFormula: "R = a / b",
      spokenTranslation: "La razón R es igual a la cantidad a repartida entre b partes iguales.",
      variables: [
        { symbol: "a", name: "Cantidad total (numerador)", siUnit: "unidad", relation: "Aumenta R de forma directa si a crece." },
        { symbol: "b", name: "Número de partes (divisor ≠ 0)", siUnit: "unidad", relation: "Reduce R cuando se divide en más partes." },
        { symbol: "R", name: "Razón unitaria", siUnit: "unidad/parte", relation: "Mide cuánto corresponde a cada parte." },
      ],
    },
    pasosBase: [
      "Paso 1: Identificar la cantidad total a y verificar que b sea distinto de cero.",
      "Paso 2: Expresar el reparto como fracción a / b sin omitir unidades.",
      "Paso 3: Simplificar dividiendo numerador y denominador por su máximo común divisor.",
      "Paso 4: Comprobar multiplicando R × b para confirmar que se recupera a.",
    ],
    tagsHistoricos: ["conteo-basico", "proporcionalidad", "fracciones-equivalentes"],
  },
  algebra: {
    conceptoBase: "Equilibrio de una ecuación lineal al despejar una incógnita",
    simbolos: [
      { symbol: "x", name: "Incógnita", spokenForm: "el número desconocido x", unit: "adimensional", meaning: "Representa el valor que hace verdadera la igualdad." },
      { symbol: "=", name: "Igualdad (balanza)", spokenForm: "es exactamente igual a", unit: "relación", meaning: "Ambos lados pesan lo mismo; lo que hagas a un lado se hace al otro." },
    ],
    formula: {
      latex: "a x + b = c \\Rightarrow x = \\frac{c - b}{a}",
      readableFormula: "a·x + b = c  =>  x = (c - b) / a",
      spokenTranslation: "Un coeficiente a por x más b es igual a c; para despejar x se resta b y se divide entre a.",
      variables: [
        { symbol: "a", name: "Coeficiente de x (a ≠ 0)", siUnit: "adimensional", relation: "Escala cuántas veces aparece la incógnita x." },
        { symbol: "b", name: "Término independiente", siUnit: "adimensional", relation: "Desplaza la suma y pasa restando al otro lado." },
        { symbol: "c", name: "Resultado objetivo", siUnit: "adimensional", relation: "Valor total al que debe igualar la expresión." },
      ],
    },
    pasosBase: [
      "Paso 1: Leer la ecuación como una balanza equilibrada: a·x + b = c.",
      "Paso 2: Restar b en ambos lados para aislar el término con x: a·x = c - b.",
      "Paso 3: Dividir ambos lados entre a (con a ≠ 0): x = (c - b) / a.",
      "Paso 4: Sustituir el valor hallado de x en la ecuación original para verificar.",
    ],
    tagsHistoricos: ["balanza-lineal", "operaciones-inversas", "sustitucion-directa"],
  },
  geometria: {
    conceptoBase: "Distancia plana y relación entre lados de un triángulo rectángulo",
    simbolos: [
      { symbol: "⊥", name: "Perpendicular", spokenForm: "forma ángulo recto de 90 grados con", unit: "90°", meaning: "Dos segmentos se cruzan formando una esquina exacta." },
      { symbol: "√", name: "Raíz cuadrada", spokenForm: "raíz cuadrada positiva de", unit: "m", meaning: "Busca el número positivo que multiplicado por sí mismo da el interior." },
    ],
    formula: {
      latex: "c = \\sqrt{a^2 + b^2}",
      readableFormula: "c = √(a² + b²)",
      spokenTranslation: "La hipotenusa c es igual a la raíz cuadrada de la suma de los cuadrados de los catetos a y b.",
      variables: [
        { symbol: "a", name: "Cateto horizontal", siUnit: "m", relation: "Lado corto que forma el ángulo recto de 90°." },
        { symbol: "b", name: "Cateto vertical", siUnit: "m", relation: "Segundo lado perpendicular al cateto a." },
        { symbol: "c", name: "Hipotenusa", siUnit: "m", relation: "Siempre es el lado más largo opuesto al ángulo recto." },
      ],
    },
    pasosBase: [
      "Paso 1: Verificar que el triángulo tenga un ángulo recto de 90°.",
      "Paso 2: Elevar al cuadrado cada cateto por separado: a² y b².",
      "Paso 3: Sumar ambos cuadrados para obtener c² = a² + b².",
      "Paso 4: Sacar la raíz cuadrada positiva y conservar la unidad de longitud (m).",
    ],
    tagsHistoricos: ["areas-rectangulos", "angulo-recto", "pitagoras-plano"],
  },
  trigonometria: {
    conceptoBase: "Conversión angular y coordenadas sobre el círculo unitario",
    simbolos: [
      { symbol: "θ", name: "Theta (ángulo)", spokenForm: "el ángulo de giro theta", unit: "rad o °", meaning: "Mide qué tanto gira un rayo desde el eje horizontal positivo." },
      { symbol: "π", name: "Pi", spokenForm: "pi radianes (media vuelta)", unit: "rad", meaning: "Equivale exactamente a 180 grados sexagesimales." },
    ],
    formula: {
      latex: "\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\cdot \\frac{\\pi}{180}",
      readableFormula: "θ(rad) = θ(°) × (π / 180)",
      spokenTranslation: "El ángulo en radianes es igual al ángulo en grados multiplicado por pi dividido entre ciento ochenta.",
      variables: [
        { symbol: "θ(°)", name: "Ángulo en grados", siUnit: "°", relation: "Una vuelta completa equivale a 360°." },
        { symbol: "π/180", name: "Factor de conversión", siUnit: "rad/°", relation: "Convierte grados en longitud de arco unitaria." },
        { symbol: "θ(rad)", name: "Ángulo en radianes", siUnit: "rad", relation: "Unidad natural del SI para ángulos y cálculo." },
      ],
    },
    pasosBase: [
      "Paso 1: Recordar la equivalencia base: 180° corresponden exactamente a π radianes.",
      "Paso 2: Multiplicar el ángulo en grados por la fracción π / 180.",
      "Paso 3: Simplificar la fracción numérica antes de aproximar decimales.",
      "Paso 4: Expresar el resultado en radianes (rad) o en fracción de π.",
    ],
    tagsHistoricos: ["razones-fracciones", "circulo-unitario", "conversion-angular"],
  },
  "logaritmos-funciones": {
    conceptoBase: "El logaritmo como pregunta inversa de la potencia",
    simbolos: [
      { symbol: "log_b", name: "Logaritmo en base b", spokenForm: "el exponente al que se eleva b para obtener", unit: "adimensional", meaning: "Pregunta: ¿cuántas veces debo multiplicar la base b por sí misma?" },
      { symbol: "e", name: "Número de Euler", spokenForm: "la base natural e (≈ 2.718)", unit: "adimensional", meaning: "Base del crecimiento continuo natural." },
    ],
    formula: {
      latex: "\\log_b(y) = x \\iff b^x = y",
      readableFormula: "log_b(y) = x  <=>  b^x = y",
      spokenTranslation: "El logaritmo en base b de y es x si y solo si la base b elevada al exponente x da y.",
      variables: [
        { symbol: "b", name: "Base positiva (b > 0, b ≠ 1)", siUnit: "adimensional", relation: "Factor que se repite multiplicándose." },
        { symbol: "x", name: "Exponente (resultado del log)", siUnit: "adimensional", relation: "Número de veces que actúa la base." },
        { symbol: "y", name: "Argumento positivo (y > 0)", siUnit: "adimensional", relation: "Resultado de la potencia b^x." },
      ],
    },
    pasosBase: [
      "Paso 1: Identificar la base b y el argumento y en log_b(y).",
      "Paso 2: Reescribir la pregunta como potencia: b elevado a qué número x da y.",
      "Paso 3: Probar potencias enteras de b (b¹, b², b³...) hasta alcanzar y.",
      "Paso 4: Verificar que y > 0 y b > 0, b ≠ 1.",
    ],
    tagsHistoricos: ["potencias-enteras", "funcion-inversa", "crecimiento-exponencial"],
  },
  "algoritmos-programacion": {
    conceptoBase: "Variables como cajas de memoria y conteo de pasos en ciclos",
    simbolos: [
      { symbol: "←", name: "Asignación en memoria", spokenForm: "guarda el nuevo valor en", unit: "estado", meaning: "Toma el valor de la derecha y lo almacena dentro de la variable izquierda." },
      { symbol: "O(n)", name: "Notación Big-O", spokenForm: "crece proporcionalmente a n pasos", unit: "operaciones", meaning: "Describe cuántos pasos toma un algoritmo cuando la entrada n crece." },
    ],
    formula: {
      latex: "T(n) = c \\cdot n + k \\in O(n)",
      readableFormula: "T(n) = c·n + k  =>  O(n)",
      spokenTranslation: "El tiempo de ejecución T de n es igual a c pasos por cada elemento más k pasos fijos, orden lineal n.",
      variables: [
        { symbol: "n", name: "Tamaño de la entrada", siUnit: "elementos", relation: "Cantidad de datos que procesa el algoritmo." },
        { symbol: "c", name: "Costo por iteración", siUnit: "ops/elem", relation: "Pasos fijos dentro de cada vuelta del ciclo." },
        { symbol: "k", name: "Costo inicial fijo", siUnit: "ops", relation: "Despreciable cuando n se vuelve muy grande." },
      ],
    },
    pasosBase: [
      "Paso 1: Identificar qué variable actúa como contador y cuál como acumulador.",
      "Paso 2: Trazar la primera y última iteración del ciclo línea por línea.",
      "Paso 3: Contar cuántas veces se repite el cuerpo del ciclo en función de n.",
      "Paso 4: Conservar el término dominante cuando n crece para expresar Big-O.",
    ],
    tagsHistoricos: ["variables-secuencia", "condicionales", "busqueda-lineal"],
  },
  "probabilidad-estadistica": {
    conceptoBase: "Probabilidad clásica como proporción entre casos favorables y totales",
    simbolos: [
      { symbol: "P(A)", name: "Probabilidad del evento A", spokenForm: "la probabilidad de que ocurra A", unit: "[0, 1]", meaning: "Número entre 0 (imposible) y 1 (seguro) que mide la posibilidad." },
      { symbol: "μ", name: "Media poblacional", spokenForm: "el promedio esperado mu", unit: "unidad de dato", meaning: "Centro de equilibrio de todos los valores." },
    ],
    formula: {
      latex: "P(A) = \\frac{n(A)}{n(\\Omega)}",
      readableFormula: "P(A) = n(A) / n(Ω)",
      spokenTranslation: "La probabilidad de A es el número de resultados favorables dividido entre el total de resultados posibles.",
      variables: [
        { symbol: "n(A)", name: "Casos favorables a A", siUnit: "eventos", relation: "Cuantos resultados cumplen la condición pedida." },
        { symbol: "n(Ω)", name: "Espacio muestral total", siUnit: "eventos", relation: "Todos los resultados equiprobables posibles." },
        { symbol: "P(A)", name: "Probabilidad", siUnit: "adimensional", relation: "Siempre cumple 0 ≤ P(A) ≤ 1." },
      ],
    },
    pasosBase: [
      "Paso 1: Listar o contar todos los resultados posibles n(Ω) sin omitir ninguno.",
      "Paso 2: Contar únicamente los resultados que cumplen el evento A: n(A).",
      "Paso 3: Dividir n(A) / n(Ω) y simplificar la fracción.",
      "Paso 4: Verificar que el resultado esté entre 0 y 1 (o entre 0% y 100%).",
    ],
    tagsHistoricos: ["razones-porcentajes", "conteo-eventos", "promedio-aritmetico"],
  },
  "derivadas-integrales": {
    conceptoBase: "Tasa de cambio instantánea como pendiente límite de una secante",
    simbolos: [
      { symbol: "Δ", name: "Delta (cambio)", spokenForm: "el cambio o diferencia en", unit: "misma unidad", meaning: "Resta exacta entre valor final menos valor inicial: x₂ - x₁." },
      { symbol: "dy/dx", name: "Derivada de y respecto a x", spokenForm: "la razón de cambio instantánea de y respecto a x", unit: "[y]/[x]", meaning: "Mide qué tan rápido cambia y cuando x avanza un paso diminuto." },
    ],
    formula: {
      latex: "\\frac{dy}{dx} = \\lim_{\\Delta x \\to 0} \\frac{f(x + \\Delta x) - f(x)}{\\Delta x}",
      readableFormula: "dy/dx = lim(Δx → 0) [f(x + Δx) - f(x)] / Δx",
      spokenTranslation: "La derivada de y respecto a x es el límite cuando delta x tiende a cero del cambio en f dividido entre delta x.",
      variables: [
        { symbol: "Δx", name: "Incremento en la entrada", siUnit: "unidad de x", relation: "Ancho del intervalo que se encoge hacia cero." },
        { symbol: "Δy", name: "Cambio resultante en salida", siUnit: "unidad de y", relation: "Diferencia f(x + Δx) - f(x)." },
        { symbol: "dy/dx", name: "Pendiente tangente", siUnit: "[y]/[x]", relation: "Velocidad o inclinación exacta en el punto x." },
      ],
    },
    pasosBase: [
      "Paso 1: Calcular el cambio promedio Δy / Δx entre dos puntos cercanos.",
      "Paso 2: Factorizar o simplificar Δx del denominador para evitar 0 / 0.",
      "Paso 3: Evaluar qué ocurre cuando Δx se acerca a 0.",
      "Paso 4: Interpretar el signo: positivo sube, negativo baja, cero es plano.",
    ],
    tagsHistoricos: ["pendiente-recta", "limites-laterales", "regla-potencia"],
  },
  "cinematica-dinamica": {
    conceptoBase: "Relación entre fuerza neta, masa e inercia de un cuerpo",
    simbolos: [
      { symbol: "F⃗", name: "Fuerza neta", spokenForm: "la fuerza resultante aplicada", unit: "N (kg·m/s²)", meaning: "Empuje o jalón total que actúa sobre el objeto." },
      { symbol: "a⃗", name: "Aceleración", spokenForm: "el cambio de velocidad por segundo", unit: "m/s²", meaning: "Qué tan rápido cambia la velocidad en magnitud o dirección." },
    ],
    formula: {
      latex: "\\sum F = m \\cdot a",
      readableFormula: "ΣF = m · a",
      spokenTranslation: "La suma de todas las fuerzas sobre un cuerpo es igual a su masa por la aceleración que adquiere.",
      variables: [
        { symbol: "ΣF", name: "Fuerza neta resultante", siUnit: "N", relation: "Mayor fuerza neta produce mayor aceleración." },
        { symbol: "m", name: "Masa inercial", siUnit: "kg", relation: "Mayor masa resiste más el cambio de movimiento." },
        { symbol: "a", name: "Aceleración", siUnit: "m/s²", relation: "Apunta en la misma dirección que ΣF." },
      ],
    },
    pasosBase: [
      "Paso 1: Dibujar todas las fuerzas que empujan o frenan al cuerpo en el eje de interés.",
      "Paso 2: Sumar las fuerzas a favor y restar las opuestas para obtener ΣF.",
      "Paso 3: Convertir la masa a kilogramos (kg) y dividir a = ΣF / m.",
      "Paso 4: Comprobar unidades: N / kg = (kg·m/s²) / kg = m/s².",
    ],
    tagsHistoricos: ["velocidad-promedio", "vectores-plano", "leyes-newton"],
  },
  termodinamica: {
    conceptoBase: "Conservación de la energía interna entre calor y trabajo",
    simbolos: [
      { symbol: "ΔU", name: "Cambio de energía interna", spokenForm: "el cambio de energía guardada dentro del sistema", unit: "J (Joules)", meaning: "Mide si las moléculas ganaron o perdieron agitación total." },
      { symbol: "Q", name: "Calor transferido", spokenForm: "la energía térmica que entra o sale", unit: "J", meaning: "Energía que cruza la frontera solo por diferencia de temperatura." },
    ],
    formula: {
      latex: "\\Delta U = Q - W",
      readableFormula: "ΔU = Q - W",
      spokenTranslation: "El cambio en la energía interna es igual al calor que entra menos el trabajo que realiza el sistema.",
      variables: [
        { symbol: "ΔU", name: "Variación de energía interna", siUnit: "J", relation: "Depende solo de los estados inicial y final." },
        { symbol: "Q", name: "Calor absorbido (+ entra)", siUnit: "J", relation: "Aumenta la energía interna si entra calor." },
        { symbol: "W", name: "Trabajo hecho por el gas (+ sale)", siUnit: "J", relation: "Gasta energía interna al empujar un pistón." },
      ],
    },
    pasosBase: [
      "Paso 1: Verificar si las temperaturas están en Kelvin (K = °C + 273.15).",
      "Paso 2: Asignar signos: Q > 0 si entra calor; W > 0 si el gas se expande.",
      "Paso 3: Restar el trabajo W al calor Q para hallar ΔU = Q - W.",
      "Paso 4: Verificar unidades en Joules (1 Pa·m³ = 1 J).",
    ],
    tagsHistoricos: ["escala-kelvin", "presion-volumen", "primera-ley"],
  },
  "calculo-multivariable": {
    conceptoBase: "Gradiente como vector de máximo ascenso en una superficie 3D",
    simbolos: [
      { symbol: "∂", name: "Derivada parcial", spokenForm: "la derivada parcial respecto a una sola variable", unit: "[f]/[x]", meaning: "Deriva respecto a x manteniendo congelada la variable y como constante." },
      { symbol: "∇f", name: "Operador Nabla (Gradiente)", spokenForm: "el vector gradiente de f", unit: "[f]/m", meaning: "Flecha que apunta en la dirección donde la función sube más rápido." },
    ],
    formula: {
      latex: "\\nabla f(x, y) = \\left( \\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y} \\right)",
      readableFormula: "∇f(x, y) = (∂f/∂x, ∂f/∂y)",
      spokenTranslation: "El gradiente de f es el vector cuya primera componente es la parcial en x y la segunda la parcial en y.",
      variables: [
        { symbol: "∂f/∂x", name: "Pendiente en dirección x", siUnit: "[f]/m", relation: "Cambio al moverse solo hacia el este." },
        { symbol: "∂f/∂y", name: "Pendiente en dirección y", siUnit: "[f]/m", relation: "Cambio al moverse solo hacia el norte." },
        { symbol: "∇f", name: "Vector gradiente", siUnit: "[f]/m", relation: "Perpendicular a las curvas de nivel f(x, y) = c." },
      ],
    },
    pasosBase: [
      "Paso 1: Calcular ∂f/∂x tratando la letra y como un número constante.",
      "Paso 2: Calcular ∂f/∂y tratando la letra x como un número constante.",
      "Paso 3: Evaluar ambas parciales en el punto (x₀, y₀) pedido.",
      "Paso 4: Escribir el vector ordenado (∂f/∂x, ∂f/∂y) y, si piden rapidez máxima, hallar su norma.",
    ],
    tagsHistoricos: ["derivada-1d", "curvas-de-nivel", "vectores-2d"],
  },
  "ecuaciones-diferenciales": {
    conceptoBase: "Relacionar una función desconocida con su propia tasa de cambio",
    simbolos: [
      { symbol: "y'", name: "Primera derivada", spokenForm: "la rapidez de cambio de y respecto al tiempo", unit: "[y]/s", meaning: "Equivale a dy/dt e indica hacia dónde apunta la curva." },
      { symbol: "C", name: "Constante de integración", spokenForm: "la constante fijada por la condición inicial", unit: "[y]", meaning: "Se determina con el valor de arranque y(0) = y₀." },
    ],
    formula: {
      latex: "\\frac{dy}{dt} = k \\cdot y \\Rightarrow y(t) = y_0 e^{kt}",
      readableFormula: "dy/dt = k·y  =>  y(t) = y₀ · e^(k·t)",
      spokenTranslation: "Si la tasa de cambio de y es proporcional a y, la solución es el valor inicial por e elevado a k por t.",
      variables: [
        { symbol: "y(t)", name: "Cantidad en el tiempo t", siUnit: "unidad", relation: "Función incógnita que evoluciona con t." },
        { symbol: "k", name: "Tasa relativa de cambio", siUnit: "s⁻¹", relation: "Si k > 0 crece; si k < 0 decae." },
        { symbol: "y₀", name: "Condición inicial en t = 0", siUnit: "unidad", relation: "Punto de partida único de la trayectoria." },
      ],
    },
    pasosBase: [
      "Paso 1: Separar variables dejando y en el lado izquierdo y dt en el derecho: dy / y = k dt.",
      "Paso 2: Integrar ambos lados para obtener ln|y| = k·t + C₁.",
      "Paso 3: Aplicar la exponencial e^(...) a ambos lados para despejar y(t) = C·e^(kt).",
      "Paso 4: Sustituir t = 0 y y(0) = y₀ para encontrar C = y₀.",
    ],
    tagsHistoricos: ["pendiente-local", "integracion-directa", "exponencial-natural"],
  },
  electromagnetismo: {
    conceptoBase: "Fuerza eléctrica entre cargas en reposo según la distancia",
    simbolos: [
      { symbol: "q", name: "Carga eléctrica", spokenForm: "la cantidad de carga q", unit: "C (Coulombs)", meaning: "Propiedad de la materia que genera atracción o repulsión eléctrica." },
      { symbol: "E⃗", name: "Campo eléctrico", spokenForm: "el campo eléctrico por unidad de carga", unit: "N/C", meaning: "Fuerza que sentiría una carga positiva de +1 C colocada en ese punto." },
    ],
    formula: {
      latex: "F = k_e \\frac{|q_1 q_2|}{r^2}",
      readableFormula: "F = k_e · |q₁ · q₂| / r²",
      spokenTranslation: "La magnitud de la fuerza eléctrica es la constante de Coulomb por el producto de cargas entre la distancia al cuadrado.",
      variables: [
        { symbol: "k_e", name: "Constante de Coulomb", siUnit: "N·m²/C²", relation: "Factor de escala ≈ 8.99 × 10⁹ en el vacío." },
        { symbol: "q₁, q₂", name: "Cargas puntuales", siUnit: "C", relation: "Signos iguales se repelen; opuestos se atraen." },
        { symbol: "r", name: "Distancia entre centros", siUnit: "m", relation: "Si r se duplica, la fuerza cae a la cuarta parte." },
      ],
    },
    pasosBase: [
      "Paso 1: Convertir cargas a Coulombs (C) y distancias a metros (m).",
      "Paso 2: Elevar al cuadrado la distancia r en el denominador.",
      "Paso 3: Multiplicar k_e · |q₁ · q₂| y dividir entre r².",
      "Paso 4: Determinar si la fuerza es de repulsión (mismo signo) o atracción (opuestos).",
    ],
    tagsHistoricos: ["ley-inverso-cuadrado", "vectores-fuerza", "notacion-cientifica"],
  },
  "sistemas-senales": {
    conceptoBase: "Relación entre periodo, frecuencia y superposición de ondas",
    simbolos: [
      { symbol: "ω", name: "Frecuencia angular", spokenForm: "la velocidad angular omega", unit: "rad/s", meaning: "Mide cuántos radianes completa una onda cada segundo." },
      { symbol: "h(t)", name: "Respuesta al impulso", spokenForm: "la huella natural del sistema h de t", unit: "sistema", meaning: "Cómo reacciona el sistema tras recibir un golpe instantáneo unitario." },
    ],
    formula: {
      latex: "\\omega = 2\\pi f = \\frac{2\\pi}{T}",
      readableFormula: "ω = 2·π·f = 2·π / T",
      spokenTranslation: "La frecuencia angular omega es igual a dos pi por la frecuencia en Hertz, o dos pi entre el periodo T.",
      variables: [
        { symbol: "f", name: "Frecuencia lineal", siUnit: "Hz (s⁻¹)", relation: "Número de ciclos completos por segundo." },
        { symbol: "T", name: "Periodo", siUnit: "s", relation: "Duración exacta de un ciclo completo (T = 1/f)." },
        { symbol: "ω", name: "Frecuencia angular", siUnit: "rad/s", relation: "Velocidad de giro en el plano complejo." },
      ],
    },
    pasosBase: [
      "Paso 1: Identificar el periodo T en segundos o la frecuencia f en Hertz.",
      "Paso 2: Usar f = 1 / T si se requiere convertir entre periodo y frecuencia.",
      "Paso 3: Multiplicar f por 2π para obtener radianes por segundo (ω).",
      "Paso 4: Verificar unidades: 2π rad × (ciclos/s) = rad/s.",
    ],
    tagsHistoricos: ["ondas-senoidales", "radianes-por-segundo", "linealidad"],
  },
  "analisis-matematico": {
    conceptoBase: "Cercanía arbitraria ε-δ y acotación de sucesiones reales",
    simbolos: [
      { symbol: "∈", name: "Pertenencia", spokenForm: "pertenece al conjunto", unit: "lógica", meaning: "Indica que un elemento forma parte de un conjunto dado." },
      { symbol: "ε", name: "Épsilon (tolerancia)", spokenForm: "un margen positivo tan pequeño como se quiera", unit: "real > 0", meaning: "Representa el error máximo permitido alrededor del límite." },
    ],
    formula: {
      latex: "|x_n - L| < \\varepsilon \\quad \\forall n \\ge N",
      readableFormula: "|x_n - L| < ε  para todo n ≥ N",
      spokenTranslation: "La distancia entre el término x_n y el límite L es menor que épsilon para todo índice n mayor o igual que N.",
      variables: [
        { symbol: "x_n", name: "Término n-ésimo", siUnit: "real", relation: "Valor de la sucesión en el paso n." },
        { symbol: "L", name: "Límite candidato", siUnit: "real", relation: "Valor al cual se estabiliza la sucesión." },
        { symbol: "ε", name: "Margen de error", siUnit: "real > 0", relation: "Siempre estrictamente positivo; dicta cuán grande debe ser N." },
      ],
    },
    pasosBase: [
      "Paso 1: Escribir la distancia usando valor absoluto: |x_n - L|.",
      "Paso 2: Simplificar algebraicamente la expresión dentro del valor absoluto.",
      "Paso 3: Plantear la desigualdad |x_n - L| < ε y despejar n.",
      "Paso 4: Elegir un entero N mayor que la cota obtenida para garantizar convergencia.",
    ],
    tagsHistoricos: ["valor-absoluto", "desigualdades", "sucesiones-monotonas"],
  },
  topologia: {
    conceptoBase: "Propiedades que se conservan al estirar o doblar sin romper",
    simbolos: [
      { symbol: "∪", name: "Unión de conjuntos", spokenForm: "unido con", unit: "conjuntos", meaning: "Reúne los elementos que están en al menos uno de los conjuntos." },
      { symbol: "χ", name: "Característica de Euler", spokenForm: "el invariante topológico ji", unit: "entero", meaning: "Número entero V - E + F que no cambia al deformar suavemente la superficie." },
    ],
    formula: {
      latex: "\\chi = V - E + F",
      readableFormula: "χ = V - E + F",
      spokenTranslation: "La característica de Euler es igual al número de vértices menos aristas más caras.",
      variables: [
        { symbol: "V", name: "Vértices", siUnit: "conteo", relation: "Puntos o esquinas de la malla." },
        { symbol: "E", name: "Aristas", siUnit: "conteo", relation: "Líneas que conectan dos vértices." },
        { symbol: "F", name: "Caras", siUnit: "conteo", relation: "Regiones planas o parches cerrados." },
      ],
    },
    pasosBase: [
      "Paso 1: Contar con cuidado todos los vértices V sin repetir esquinas.",
      "Paso 2: Contar las aristas E y las caras F (incluyendo caras ocultas si es 3D).",
      "Paso 3: Calcular χ = V - E + F respetando el signo negativo de E.",
      "Paso 4: Comparar χ con valores conocidos: esfera = 2, toro = 0.",
    ],
    tagsHistoricos: ["conjuntos-abiertos", "conectividad", "poliedros-euler"],
  },
  "geometria-diferencial": {
    conceptoBase: "Curvatura de una trayectoria como rapidez de giro de su tangente",
    simbolos: [
      { symbol: "κ", name: "Kappa (curvatura)", spokenForm: "la curvatura kappa", unit: "m⁻¹", meaning: "Mide qué tan rápido gira la dirección de la curva por cada metro recorrido." },
      { symbol: "ds", name: "Elemento de longitud de arco", spokenForm: "un pasito de distancia real sobre la curva", unit: "m", meaning: "Distancia infinitesimal medida a lo largo de la trayectoria curva." },
    ],
    formula: {
      latex: "\\kappa = \\frac{1}{R} = \\left\\| \\frac{d\\mathbf{T}}{ds} \\right\\|",
      readableFormula: "κ = 1 / R = ||dT / ds||",
      spokenTranslation: "La curvatura kappa es igual al inverso del radio de curvatura R, o la norma de cómo cambia el vector tangente por metro.",
      variables: [
        { symbol: "κ", name: "Curvatura", siUnit: "m⁻¹", relation: "Vale 0 en una línea recta; crece en vueltas cerradas." },
        { symbol: "R", name: "Radio osculador", siUnit: "m", relation: "Radio del círculo que mejor abraza la curva en ese punto." },
        { symbol: "T", name: "Vector tangente unitario", siUnit: "adimensional", relation: "Tiene magnitud fija 1; solo cambia su ángulo." },
      ],
    },
    pasosBase: [
      "Paso 1: Obtener el vector velocidad r'(t) derivando cada coordenada.",
      "Paso 2: Normalizar r'(t) entre su magnitud ||r'(t)|| para hallar T(t).",
      "Paso 3: Medir cuánto cambia T por unidad de longitud de arco ds.",
      "Paso 4: Para un círculo de radio R, verificar que κ = 1 / R en m⁻¹.",
    ],
    tagsHistoricos: ["vectores-tangentes", "longitud-de-arco", "circulo-osculador"],
  },
  "calculo-estocastico": {
    conceptoBase: "Escalamiento del ruido browniano donde el cuadrado del salto vale dt",
    simbolos: [
      { symbol: "W_t", name: "Proceso de Wiener", spokenForm: "el movimiento browniano en el tiempo t", unit: "√s", meaning: "Trayectoria aleatoria continua cuyos incrementos siguen una distribución Normal." },
      { symbol: "dW_t", name: "Incremento browniano", spokenForm: "un salto aleatorio infinitesimal", unit: "√s", meaning: "Tiene media 0 y varianza igual al paso de tiempo dt." },
    ],
    formula: {
      latex: "(dW_t)^2 = dt \\quad , \\quad \\operatorname{Var}(W_t - W_s) = t - s",
      readableFormula: "(dW_t)² = dt  y  Var(W_t - W_s) = t - s",
      spokenTranslation: "El cuadrado del incremento browniano equivale al paso de tiempo dt, y la varianza crece linealmente con el tiempo.",
      variables: [
        { symbol: "W_t", name: "Posición aleatoria en t", siUnit: "√s", relation: "Comienza en W₀ = 0 con trayectoria continua." },
        { symbol: "dt", name: "Paso de tiempo", siUnit: "s", relation: "La desviación estándar del salto escala como √dt." },
        { symbol: "Var", name: "Varianza acumulada", siUnit: "s", relation: "Mide la dispersión cuadrática esperada del proceso." },
      ],
    },
    pasosBase: [
      "Paso 1: Recordar que un salto aleatorio ΔW tiene media 0 y desviación estándar √Δt.",
      "Paso 2: Al expandir hasta orden 2, aplicar la tabla de Itô: dt² = 0, dt·dW = 0, dW² = dt.",
      "Paso 3: Conservar el término de segunda derivada ½·f''·dt del Lema de Itô.",
      "Paso 4: Verificar que la esperanza de ∫ H_t dW_t sea 0 si H_t es adaptado.",
    ],
    tagsHistoricos: ["caminata-aleatoria", "distribucion-normal", "regla-de-ito"],
  },
};

export function obtenerEscalonPedagogico(indiceEnTema: number): EscalonPedagogicoMeta {
  const idx = Math.abs(indiceEnTema) % ESCALONES_PEDAGOGICOS.length;
  return ESCALONES_PEDAGOGICOS[idx];
}

export function construirNodeSchemaAtomico(params: {
  materiaId: MateriaId;
  nivelBloque: NivelBloque;
  temaTitulo: string;
  temaLema: string;
  subtemaTitulo: string;
  subtemaLema: string;
  actividadTitulo: string;
  indiceEnTema: number;
}): {
  nodeSchema: NodeSchema;
  escalonPedagogico: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  etiquetaEscalon: string;
} {
  const {
    materiaId,
    nivelBloque,
    temaTitulo,
    subtemaTitulo,
    subtemaLema,
    actividadTitulo,
    indiceEnTema,
  } = params;

  const plantilla = BANCO_ANATOMIA_POR_MATERIA[materiaId] ?? BANCO_ANATOMIA_POR_MATERIA.aritmetica;
  const metaEscalon = obtenerEscalonPedagogico(indiceEnTema);

  const conceptoUnico = `${subtemaTitulo} (${actividadTitulo}): ${subtemaLema}`;
  const pasoContextual = `Aplicación en Bloque ${nivelBloque} (${temaTitulo}): ${subtemaLema}.`;

  const nodeSchema: NodeSchema = {
    conceptoUnico,
    newSymbols: plantilla.simbolos,
    formulaBreakdown: plantilla.formula,
    stepByStepSolution: [pasoContextual, ...plantilla.pasosBase],
    spacedRepetitionTags: [...plantilla.tagsHistoricos, `${materiaId}-b${nivelBloque}`],
  };

  return {
    nodeSchema,
    escalonPedagogico: metaEscalon.escalon,
    etiquetaEscalon: `${metaEscalon.escalon}/7 · ${metaEscalon.nombre}`,
  };
}
