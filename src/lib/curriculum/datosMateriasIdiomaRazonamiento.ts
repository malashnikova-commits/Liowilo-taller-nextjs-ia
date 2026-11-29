import type { MateriaCurricular, MateriaId, TemaCurricular } from "./types";

function crearTema(
  id: string,
  titulo: string,
  lema: string,
  nodosPorTema: number,
  subtemas: [string, string][],
  actividades: [string, string][],
  puentes: [MateriaId, string, string][]
): TemaCurricular {
  return {
    id,
    titulo,
    lema,
    nodosPorTema,
    subtemas: subtemas.map(([t, l]) => ({ titulo: t, lema: l })),
    actividadesClave: actividades.map(([t, l]) => ({ titulo: t, lema: l })),
    puentes: puentes.map(([m, t, l]) => ({
      materiaDestinoId: m,
      titulo: t,
      lema: l,
    })),
  };
}

export const MATERIAS_IDIOMA_Y_RAZONAMIENTO: MateriaCurricular[] = [
  {
    id: "dominio-espanol",
    orden: 2,
    nombre: "Dominio del Idioma (Español)",
    icono: "Ñ",
    lema: "Comprensión lectora técnica, sintaxis y precisión semántica",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Lectura Literal e Idea Principal en Textos Técnicos",
        lema: "Distinguir qué dice exactamente un enunciado sin adivinar",
        temas: [
          crearTema("esp-idea", "Idea Principal vs Detalles de Apoyo", "Separar el mensaje central de los ejemplos", 25, [["Oración temática", "El núcleo de cada párrafo"], ["Datos de respaldo", "Cifras y casos concretos"]], [["Identificar idea central", "Subrayar sujeto y verbo"], ["Descartar detalles accesorios", "Elegir síntesis exacta"]], [["razonamiento-matematico", "Extracción de Datos", "Leer problemas sin perder condiciones"]]),
          crearTema("esp-clave", "Palabras Clave y Restricciones de Enunciado", "Notar palabras como 'siempre', 'nunca', 'al menos' o 'excepto'", 25, [["Cuantificadores", "Todos, algunos, ninguno"], ["Condiciones límite", "Mínimo, máximo y exclusivo"]], [["Detectar negación doble", "Reescribir en afirmativo"], ["Leer restricciones", "Evitar errores por prisa"]], [["aritmetica", "Enunciados Verbales", "Traducir texto a operaciones"]]),
          crearTema("esp-instruccion", "Lectura Secuencial de Instrucciones", "Seguir pasos ordenados en prácticas y protocolos", 25, [["Verbos en imperativo", "Qué acción ejecutar primero"], ["Dependencia temporal", "Antes de, después de, mientras"]], [["Ordenar procedimiento", "Secuencia de laboratorio"], ["Detectar paso faltante", "Completar protocolo"]], [["algoritmos-programacion", "Algoritmos en Lenguaje Natural", "Pasos ordenados"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Categorías Gramaticales, Sintaxis y Conectores Lógicos",
        lema: "Entender cómo los nexos cambian el sentido de una causa o condición",
        temas: [
          crearTema("esp-sintaxis", "Sujeto, Verbo y Concordancia en Oraciones Largas", "Saber quién realiza la acción aunque haya incisos", 25, [["Núcleo del sujeto", "Ignorar frases entre comas"], ["Concordancia número-persona", "Singular vs plural"]], [["Corregir concordancia", "Sujeto compuesto"], ["Identificar sujeto tácito", "Seguir el referente"]], [["espanol-ingles", "Estructura S-V-O", "Comparar orden en inglés"]]),
          crearTema("esp-conectores", "Conectores Causales, Adversativos y Condicionales", "Diferenciar 'porque', 'sin embargo' y 'siempre que'", 25, [["Causa y efecto", "Dado que, por lo tanto"], ["Contraste", "No obstante, aunque"]], [["Elegir conector exacto", "Completar párrafo técnico"], ["Invertir relación", "De causa a consecuencia"]], [["razonamiento-matematico", "Condicional P → Q", "Implicación lógica"]]),
          crearTema("esp-puntuacion", "Coma, Punto y Coma en Definiciones", "Evitar que una coma mal puesta cambie la fórmula", 25, [["Coma explicativa", "Aislar aclaraciones"], ["Punto y coma", "Separar cláusulas complejas"]], [["Colocar coma vocativa", "Evitar ambigüedad"], ["Separar enumeraciones", "Listas con incisos"]], [["dominio-espanol", "Redacción Clara", "Base de puntuación"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Precisión Semántica, Sinonimia Contextual y Polisemia Científica",
        lema: "Usar la palabra exacta según el contexto físico o matemático",
        temas: [
          crearTema("esp-precision", "Precisión Léxica en Ciencias e Ingeniería", "Diferenciar masa de peso, rapidez de velocidad, calor de temperatura", 25, [["Términos coloquiales vs técnicos", "Evitar imprecisiones"], ["Sustitución precisa", "Verbos específicos"]], [["Elegir término exacto", "Contexto de laboratorio"], ["Corregir vaguedad", "Reemplazar 'cosa' o 'hacer'"]], [["cinematica-dinamica", "Magnitudes Físicas", "Definición precisa"]]),
          crearTema("esp-polisemia", "Polisemia Científica y Contexto", "Una misma palabra cambia de sentido entre materias", 25, [["Ejemplos: 'raíz', 'campo', 'momento'", "Álgebra vs física"], ["Desambiguación", "Leer el entorno de la frase"]], [["Identificar acepción", "Según disciplina"], ["Evitar falso amigo conceptual", "Distinguir potencia y energía"]], [["algebra", "Lenguaje Algebraico", "Términos y factores"]]),
          crearTema("esp-definicion", "Estructura de una Definición Formal", "Género próximo y diferencia específica", 25, [["Qué es y qué lo distingue", "Definición sin circularidad"], ["Evitar 'es cuando'", "Redacción académica"]], [["Evaluar definición", "Detectar circularidad"], ["Completar definición", "Agregar propiedad única"]], [["geometria", "Definiciones Euclidianas", "Punto, recta y plano"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Coherencia, Cohesión y Estructura Argumentativa",
        lema: "Conectar párrafos para sostener una hipótesis con evidencia",
        temas: [
          crearTema("esp-coherencia", "Coherencia Global y Progresión Temática", "Mantener el hilo conductor sin saltos ni contradicciones", 25, [["Tema y rema", "Información conocida + nueva"], ["Unidad temática", "Eliminar oraciones fuera de lugar"]], [["Detectar oración intrusa", "Rompe la cohesión"], ["Ordenar párrafos", "De lo general a lo particular"]], [["espanol-ingles", "Cohesión en Abstracts", "Estructura IMRaD"]]),
          crearTema("esp-tesis", "Tesis, Premisas y Evidencia Empírica", "Separar la afirmación principal de las razones que la prueban", 25, [["Premisa vs conclusión", "Marcadores argumentativos"], ["Evidencia medible", "Hechos vs opiniones"]], [["Localizar la tesis", "Párrafo argumentativo"], ["Distinguir hecho y opinión", "Lectura crítica"]], [["razonamiento-matematico", "Deducción Válida", "De premisas a conclusión"]]),
          crearTema("esp-inferencia", "Inferencias Lógicas Implícitas", "Concluir lo que se sigue necesariamente sin inventar", 25, [["Inferencia válida", "Respaldada por el texto"], ["Extrapolación indebida", "Ir más allá de los datos"]], [["Validar conclusión", "Verdadera, falsa o indeterminada"], ["Completar deducción", "Leer entre líneas"]], [["probabilidad-estadistica", "Inferencia de Datos", "No sobreinterpretar muestras"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Redacción Técnica, Informes y Detección de Ambigüedades",
        lema: "Escribir especificaciones que dos ingenieros interpreten igual",
        temas: [
          crearTema("esp-ambiguedad", "Ambigüedad Sintáctica y Referentes Claros", "Evitar pronombres confusos ('su', 'lo cual') en manuales", 25, [["Anáfora clara", "A quién apunta el pronombre"], ["Orden de modificadores", "Dónde va 'solamente'"]], [["Desambiguar frase", "Reescribir sin doble sentido"], ["Corregir referente", "Sustituir pronombre ambiguo"]], [["algoritmos-programacion", "Especificaciones Claras", "Cero ambigüedad en requisitos"]]),
          crearTema("esp-falacias", "Detección de Falacias en Argumentos Técnicos", "Reconocer falsa causalidad, hombre de paja y apelación errónea", 25, [["Correlación vs causalidad", "Cum hoc ergo propter hoc"], ["Generalización apresurada", "Muestra insuficiente"]], [["Identificar falacia", "Caso de reporte técnico"], ["Reformular argumento", "Con base en evidencia"]], [["probabilidad-estadistica", "Correlación Espuria", "Datos sin causalidad"]]),
          crearTema("esp-norma", "Ortografía Acentual Diacrítica y Técnica", "Diferenciar 'sí/si', 'más/mas', 'aún/aun', 'porqué/porque'", 25, [["Tilde diacrítica", "Cambia categoría y sentido"], ["Acentuación en tecnicismos", "Esdrújulas y hiatos"]], [["Elegir forma correcta", "Oración técnica"], ["Corregir por qué / porque", "Pregunta vs causa"]], [["espanol-ingles", "Puntuación Comparada", "Diferencias entre idiomas"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Análisis Crítico de Documentación de Ingeniería y Síntesis",
        lema: "Resumir reportes complejos conservando cifras y restricciones",
        temas: [
          crearTema("esp-articulos", "Lectura Estructural de Artículos Científicos", "Navegar Resumen, Metodología, Resultados y Discusión", 25, [["Secciones clave", "Dónde buscar qué dato"], ["Limitaciones del estudio", "Qué advierten los autores"]], [["Ubicar dato en sección", "Método vs discusión"], ["Identificar alcance", "Condiciones experimentales"]], [["termodinamica", "Reportes Experimentales", "Variables controladas"]]),
          crearTema("esp-resumen", "Síntesis Técnica sin Pérdida de Precisión", "Comprimir un párrafo manteniendo variables y condiciones", 25, [["Eliminar redundancias", "Mantener verbos fuertes"], ["Preservar unidades", "No omitir condiciones límite"]], [["Elegir mejor resumen", "Sin distorsión de cifras"], ["Condensar protocolo", "3 líneas exactas"]], [["algoritmos-programacion", "Documentación Técnica", "README y especificaciones"]]),
          crearTema("esp-rigor", "Rigor Semántico en Especificaciones Formales", "Redactar criterios de aceptación verificables", 25, [["Requisitos medibles", "Evitar 'rápido' o 'bueno'"], ["Condiciones de borde", "Qué pasa si entrada = 0"]], [["Convertir requisito vago", "A métrica medible"], ["Auditar especificación", "Detectar huecos lógicos"]], [["algoritmos-programacion", "Casos de Prueba", "Criterios verificables"]]),
        ],
      },
    ],
  },
  {
    id: "espanol-ingles",
    orden: 3,
    nombre: "Español a Inglés",
    icono: "EN",
    lema: "Traducción técnica, vocabulario científico y lectura de documentación",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Vocabulario Base STEM, Cognados y Falsos Cognados",
        lema: "Reconocer palabras transparentes y evitar trampas comunes",
        temas: [
          crearTema("eng-cognados", "Cognados Técnicos Español–Inglés", "Palabras con raíz latina compartida en ciencia", 25, [["Terminaciones -tion / -ción", "Equivalencias directas"], ["Términos de laboratorio", "Energy, mass, system"]], [["Emparejar cognado", "Traducir término base"], ["Leer frase corta", "Identificar significado"]], [["dominio-espanol", "Raíces Grecolatinas", "Base léxica común"]]),
          crearTema("eng-falsos", "Falsos Cognados Críticos en Ingeniería", "'Actual' no es actual; 'library' no es librería; 'eventually' no es eventualmente", 25, [["Actual vs Current", "Real vs vigente"], ["Sensible vs Sensitive", "Sensato vs sensible"]], [["Corregir traducción", "Evitar falso amigo"], ["Elegir palabra exacta", "Contexto técnico"]], [["algoritmos-programacion", "Librerías y Bibliotecas", "Uso correcto de 'library'"]]),
          crearTema("eng-unidades", "Números, Decimales y Unidades en Inglés Técnico", "Punto decimal vs coma de miles y lectura de magnitudes", 25, [["Notación numérica", "1,000.50 en inglés"], ["Unidades y prefijos", "Meters, seconds, watts"]], [["Traducir cifra y unidad", "Formato anglosajón"], ["Leer potencia de diez", "Ten to the power of..."]], [["aritmetica", "Notación Decimal", "Lectura de cifras"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Estructura S-V-O e Imperativos en Manuales Técnicos",
        lema: "Leer instrucciones de equipos y guías paso a paso en inglés",
        temas: [
          crearTema("eng-svo", "Orden Sujeto-Verbo-Objeto y Sujeto Obligatorio", "En inglés el sujeto 'it' o 'they' nunca se omite", 25, [["Uso de 'it' impersonal", "It is necessary to..."], ["Orden fijo S-V-O", "Quién hace qué"]], [["Traducir oración simple", "Conservar sujeto 'it'"], ["Ordenar palabras", "Sintaxis inglesa correcta"]], [["dominio-espanol", "Sujeto Tácito vs Explícito", "Contraste español-inglés"]]),
          crearTema("eng-imperativos", "Imperativos y Advertencias de Seguridad", "Verbos de acción en manuales: Press, Connect, Do not exceed", 25, [["Imperativo afirmativo", "Verbo base al inicio"], ["Prohibiciones", "Do not / Never + verbo"]], [["Traducir advertencia", "Manual de laboratorio"], ["Completar instrucción", "Elegir verbo preciso"]], [["electromagnetismo", "Manuales de Circuitos", "Seguridad eléctrica"]]),
          crearTema("eng-modificadores", "Sustantivos Compuestos (Noun Adjuncts)", "Leer de derecha a izquierda: 'heat transfer rate' = tasa de transferencia de calor", 25, [["Adjetivo antes del sustantivo", "Orden inverso al español"], ["Cadenas de sustantivos", "El último es el núcleo"]], [["Traducir frase nominal", "De derecha a izquierda"], ["Identificar núcleo", "Qué objeto se describe"]], [["termodinamica", "Términos Térmicos", "Heat capacity, phase change"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Voz Pasiva Científica y Tiempos de Laboratorio",
        lema: "Comprender reportes donde importa el experimento más que quién lo hizo",
        temas: [
          crearTema("eng-pasiva", "Voz Pasiva: 'is measured', 'was heated', 'are calculated'", "Traducir pasiva inglesa al español natural con 'se'", 25, [["Be + participio pasado", "Acción sobre el objeto"], ["Agente con 'by'", "Opcional cuando importa el método"]], [["Traducir pasiva científica", "Using 'se + verbo'"], ["Identificar objeto medido", "Qué sufrió la acción"]], [["termodinamica", "Métodos Experimentales", "Descripción de ensayos"]]),
          crearTema("eng-condicional0", "Condicionales Tipo 0 y Tipo 1 en Leyes Físicas", "'If temperature increases, pressure rises'", 25, [["Condicional 0 (hecho universal)", "Presente + presente"], ["Condicional 1 (predicción)", "Presente + will"]], [["Traducir ley condicional", "Causa y efecto físico"], ["Completar cláusula 'if'", "Tiempo verbal correcto"]], [["razonamiento-matematico", "Implicación Lógica", "If P, then Q"]]),
          crearTema("eng-comparativos", "Comparativos y Proporciones ('greater than', 'twice as fast')", "Expresar desigualdades y escalas sin invertir el sentido", 25, [["Greater than / Less than", "Mayor que / menor que"], ["At least / At most", "Al menos / como máximo"]], [["Traducir desigualdad", "A símbolo matemático"], ["Comparar magnitudes", "Twice as large as"]], [["algebra", "Desigualdades", "Traducir a <, >, ≤, ≥"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Lectura de Documentación de Software, Logs y Errores",
        lema: "Diagnosticar mensajes de compilador y guías técnicas en inglés",
        temas: [
          crearTema("eng-docs", "Lectura de Documentación de Funciones y Parámetros", "Entender 'returns', 'throws', 'deprecated', 'required'", 25, [["Firma y descripción", "Input, output, side effects"], ["Estado del API", "Deprecated vs supported"]], [["Interpretar docstring", "Qué recibe y qué devuelve"], ["Identificar parámetro opcional", "Default value"]], [["algoritmos-programacion", "Funciones y Parámetros", "Uso en código"]]),
          crearTema("eng-errores", "Mensajes de Error y Stack Traces", "Traducir 'Cannot read property', 'Out of bounds', 'Timeout'", 25, [["Tipo de fallo", "Syntax vs Runtime vs TypeError"], ["Causa y ubicación", "Line, expected, found"]], [["Diagnosticar mensaje", "Qué salió mal"], ["Elegir solución", "Según mensaje inglés"]], [["algoritmos-programacion", "Depuración", "Corregir errores de índice"]]),
          crearTema("eng-glosario-api", "Verbos Técnicos de Sistemas: Fetch, Parse, Merge, Deploy", "Dominar el vocabulario diario de ingeniería de software", 25, [["Ciclo de datos", "Fetch, parse, validate, store"], ["Control de versiones", "Branch, commit, merge, push"]], [["Traducir flujo técnico", "En orden lógico"], ["Distinguir verbos", "Parse vs compile"]], [["algoritmos-programacion", "Flujo de Datos", "Entrada, proceso, salida"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Traducción Exacta de Enunciados Matemáticos y Físicos",
        lema: "Pasar de palabras en inglés a ecuaciones exactas sin errores",
        temas: [
          crearTema("eng-math-terms", "Vocabulario Matemático: 'squared', 'derivative', 'dot product'", "Leer fórmulas y operaciones en inglés", 25, [["Operaciones", "Sum, difference, product, quotient"], ["Cálculo", "Rate of change, slope, area under"]], [["Traducir expresión", "De inglés a notación"], ["Leer exponentes", "Cubed, to the n-th power"]], [["derivadas-integrales", "Tasa de Cambio", "Rate of change = derivada"]]),
          crearTema("eng-tasas", "Expresiones de Tasa y Variación ('with respect to', 'per unit')", "Identificar la variable independiente en problemas físicos", 25, [["With respect to t", "Derivada respecto al tiempo"], ["Inversely proportional to", "Dividido entre la variable"]], [["Plantear ecuación", "Desde enunciado en inglés"], ["Identificar denominador", "Qué va abajo en la razón"]], [["cinematica-dinamica", "Cinemática en Inglés", "Velocity, acceleration, net force"]]),
          crearTema("eng-hipotesis", "Conectores Académicos: 'Therefore', 'However', 'Whereas'", "Seguir demostraciones y contrastes en textos bilingües", 25, [["Conclusión", "Therefore, hence, thus"], ["Contraste", "Whereas, however, nevertheless"]], [["Elegir conector inglés", "Según lógica del texto"], ["Traducir transición", "Sin perder el matiz"]], [["dominio-espanol", "Conectores Lógicos", "Equivalencia bilingüe"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Comprensión de Abstracts, Papers y Especificaciones",
        lema: "Extraer hipótesis, método y resultado clave de un resumen científico",
        temas: [
          crearTema("eng-abstracts", "Anatomía de un Abstract Científico", "Contexto, brecha, propuesta, método y hallazgo en 150 palabras", 25, [["Frases señal", "'We propose...', 'Results show...'"], ["Tiempo verbal por parte", "Presente vs pasado"]], [["Localizar hallazgo", "En abstract real simulado"], ["Identificar brecha", "Qué problema resuelve"]], [["probabilidad-estadistica", "Resultados Estadísticos", "Significance, confidence interval"]]),
          crearTema("eng-metodologia", "Especificaciones y Restricciones de Diseño ('Must', 'Should', 'Shall')", "Normas RFC: requisito obligatorio vs recomendación", 25, [["Shall / Must", "Obligatorio (100%)"], ["Should / May", "Recomendado u opcional"]], [["Clasificar requisito", "Obligatorio vs opcional"], ["Validar cumplimiento", "Caso cumple o falla"]], [["algoritmos-programacion", "Estándares Técnicos", "Cumplimiento de interfaz"]]),
          crearTema("eng-conclusiones", "Síntesis Bilingüe de Resultados Experimentales", "Redactar conclusiones técnicas precisas del inglés al español", 25, [["Evitar falsos cognados finales", "Conclusion vs assumption"], ["Mantener precisión cuantitativa", "Porcentajes y cotas"]], [["Traducir conclusión", "Conservar cifras y unidades"], ["Detectar suposición", "'Assume that...'"]], [["sistemas-senales", "Papers de Señales", "Bandwidth, noise, filter"]]),
        ],
      },
    ],
  },
  {
    id: "razonamiento-matematico",
    orden: 4,
    nombre: "Razonamiento Matemático",
    icono: "∴",
    lema: "Sucesiones, lógica inductiva, patrones espaciales y conteo",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Sucesiones Numéricas y Diferencias Finitas",
        lema: "Descubrir la regla oculta detrás de una lista ordenada de números",
        temas: [
          crearTema("raz-sucesiones", "Patrones por Suma o Resta Constante", "Medir el salto entre términos vecinos", 25, [["Diferencia constante d", "Progresión aritmética intuitiva"], ["Salto creciente", "Diferencias de segundo nivel"]], [["Hallar término siguiente", "Calcular diferencias"], ["Detectar regla", "Sumar o multiplicar"]], [["aritmetica", "Sumas y Diferencias", "Operaciones básicas"]]),
          crearTema("raz-alternantes", "Sucesiones Alternantes y Por Razón", "Dos reglas intercaladas o multiplicación por factor constante", 25, [["Posiciones pares e impares", "Separar en dos listas"], ["Razón constante r", "Cada término se multiplica"]], [["Encontrar término faltante", "Separar pares/impares"], ["Predecir paso 6", "Multiplicar por r"]], [["algebra", "Término General aₙ", "Fórmula de la sucesión"]]),
          crearTema("raz-figuras-num", "Números Figurados: Triangulares y Cuadrados", "Contar puntos que forman triángulos o cuadrados crecientes", 25, [["Números cuadrados", "1, 4, 9, 16..."], ["Números triangulares", "1, 3, 6, 10..."]], [["Calcular 5.º triangular", "Sumar 1+2+3+4+5"], ["Relación visual", "Dos triangulares hacen rectángulo"]], [["geometria", "Áreas Cuadradas", "Lado × lado"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Lógica Inductiva, Deducción y Tablas de Verdad Simples",
        lema: "Razonar sin contradicciones con 'y', 'o', 'no' y 'si... entonces'",
        temas: [
          crearTema("raz-deduccion", "Deducción Directa y Eliminación de Opciones", "Usar pistas dadas para descartar imposibles", 25, [["Tabla de descarte", "Marcar ✓ y ✗ en cuadrícula"], ["Pistas negativas", "Quién NO tiene qué"]], [["Resolver acertijo de 3 personas", "Asignar objetos"], ["Verificar consistencia", "Todas las pistas cumplen"]], [["dominio-espanol", "Comprensión de Pistas", "Leer restricciones exactas"]]),
          crearTema("raz-negacion", "Conectores Lógicos (Y, O, NO) y Leyes de De Morgan", "Qué significa negar 'todos' o negar 'A y B'", 25, [["Negar 'todos'", "Al menos uno NO cumple"], ["Negar 'A y B'", "No A, o no B"]], [["Negar afirmación", "Sin cambiar el sentido lógico"], ["Evaluar compuesto", "Verdadero o falso"]], [["algoritmos-programacion", "Condicionales Booleanos", "AND, OR, NOT"]]),
          crearTema("raz-silogismos", "Silogismos y Condicionales (Si P entonces Q)", "Distinguir entre la afirmación directa y el error recíproco", 25, [["Modus Ponens", "Si P→Q y P, entonces Q"], ["Contrapositiva", "Si no Q, entonces no P"]], [["Elegir conclusión válida", "Evitar falacia recíproca"], ["Equivalencia lógica", "P→Q equivale a ¬Q→¬P"]], [["algebra", "Demostración Directa", "Encadenar igualdades"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Conteo Sistemático, Regla de la Suma y del Producto",
        lema: "Contar todas las combinaciones posibles sin repetir ni olvidar ninguna",
        temas: [
          crearTema("raz-conteo", "Principio Aditivo vs Multiplicativo", "Sumar opciones excluyentes vs multiplicar elecciones sucesivas", 25, [["Regla de la suma ('o')", "Opciones independientes entre sí"], ["Regla del producto ('y')", "Elegir paso 1 y luego paso 2"]], [["Contar combinaciones de menú", "Multiplicar opciones"], ["Contar placas o claves", "Con o sin repetición"]], [["probabilidad-estadistica", "Espacio Muestral", "Contar casos totales"]]),
          crearTema("raz-permuta-intuitiva", "Ordenamientos en Fila y Selección Sin Orden", "Cuando importa quién va primero vs cuando solo importa el grupo", 25, [["Permutación simple n!", "Ordenar n objetos distintos"], ["Parejas sin orden", "n·(n-1)/2 saludos"]], [["Contar filas de 4", "4×3×2×1 = 24"], ["Contar apretones de mano", "Dividir entre 2 por simetría"]], [["probabilidad-estadistica", "Permutaciones y Combinaciones", "Fórmulas nPr y nCr"]]),
          crearTema("raz-palomar", "Principio del Palomar (Casillas)", "Si hay más palomas que nidos, al menos un nido tendrá dos", 25, [["Peor caso garantizado", "Repartir parejo antes de repetir"], ["Certeza mínima", "Cuantos sacar a ciegas"]], [["Garantizar pareja de calcetines", "Peor caso + 1"], ["Meses de nacimiento", "13 personas → 2 en mismo mes"]], [["algoritmos-programacion", "Colisiones Hash", "Más claves que cubetas"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Patrones Espaciales, Rotaciones, Simetrías y Vistas 3D",
        lema: "Imaginar objetos girando o doblándose en el espacio",
        temas: [
          crearTema("raz-giros", "Rotaciones 90°/180° y Reflexiones en Espejo", "Predecir dónde queda una marca tras girar una figura", 25, [["Giro horario vs antihorario", "90°, 180°, 270°"], ["Simetría axial", "Reflejo invierte izquierda-derecha"]], [["Predecir figura rotada", "Seguir un vértice testigo"], ["Contar ejes de simetría", "Polígonos regulares"]], [["geometria", "Transformaciones Rígidas", "Rotación y simetría"]]),
          crearTema("raz-despliegue-cubos", "Redes Planas y Caras Opuestas de un Cubo", "Saber qué cara queda frente a cuál al doblar una cruz de papel", 25, [["Caras opuestas en red", "Saltar una casilla en línea"], ["Vértices que coinciden", "Al cerrar la caja"]], [["Hallar cara opuesta", "Dado estándar suma 7"], ["Descartar cubo imposible", "Dos opuestas no se tocan"]], [["geometria", "Poliedros y Desarrollo", "Caras, aristas, vértices"]]),
          crearTema("raz-cortes", "Conteo de Cubos Apilados y Vistas Ortogonales", "Calcular cubos visibles y ocultos desde frente, lado y arriba", 25, [["Vista superior (planta)", "Columnas y alturas"], ["Conteo por capas", "Piso por piso sin olvidar ocultos"]], [["Contar cubos totales", "Sumar alturas por columna"], ["Completar cubo mayor", "Restar cubos actuales"]], [["calculo-multivariable", "Proyecciones 3D", "Vistas en planos coordenados"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Estrategias de Resolución: Hacia Atrás, Extremos e Invariantes",
        lema: "Resolver problemas aparentemente difíciles buscando qué nunca cambia",
        temas: [
          crearTema("raz-atras", "Método del Cangrejo (Trabajar Hacia Atrás)", "Invertir cada operación desde el resultado final hasta el inicio", 25, [["Operaciones inversas", "Sumar ↔ restar, × ↔ ÷"], ["Orden inverso", "Deshacer la última acción primero"]], [["Hallar número inicial", "3 operaciones encadenadas"], ["Problema de mitades", "Duplicar hacia atrás"]], [["algebra", "Despeje Inverso", "Misma lógica de ecuación"]]),
          crearTema("raz-invariantes", "Invariantes y Monovariantes en Procesos", "Encontrar una cantidad que permanece fija o siempre disminuye", 25, [["Qué no cambia tras un paso", "Suma total o diferencia"], ["Demostrar imposibilidad", "Si el invariante no coincide"]], [["Verificar si meta es posible", "Comparar invariante inicial y final"], ["Terminación de proceso", "Cantidad entera que siempre baja"]], [["algoritmos-programacion", "Invariantes de Ciclo", "Garantía de corrección"]]),
          crearTema("raz-paridad", "Razonamiento por Paridad (Par e Impar)", "Usar par + par = par y par + impar = impar para resolver tableros", 25, [["Coloración alternada", "Tablero de ajedrez blanco/negro"], ["Suma de pares/impares", "Controlar cambio de signo"]], [["Cubrir tablero mutilado", "Contar casillas blancas vs negras"], ["Estado de interruptores", "Número par vs impar de clics"]], [["aritmetica", "Divisibilidad por 2", "Propiedades de paridad"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Optimización Discreta, Acertijos de Flujo y Modelado Rápido",
        lema: "Encontrar el mínimo de pasos, pesadas o cruces posibles",
        temas: [
          crearTema("raz-pesadas", "Pesadas en Balanza y Búsqueda Ternaria", "Dividir en 3 grupos para hallar una moneda falsa en mínimos pasos", 25, [["Tres salidas por pesada", "Izquierda, derecha o equilibrio"], ["Potencias de 3", "3ᵏ objetos en k pesadas"]], [["Hallar falsa entre 9", "En solo 2 pesadas"], ["Mínimo de mediciones", "Logaritmo base 3"]], [["algoritmos-programacion", "Árboles de Decisión", "Cota inferior de pasos"]]),
          crearTema("raz-rutas", "Conteo de Caminos Mínimos en Cuadrícula", "Contar rutas por cuadrícula sumando caminos de arriba e izquierda", 25, [["Solo derecha y abajo", "Suma de vecinos (Pascal)"], ["Nodos bloqueados", "Poner 0 en obstáculos"]], [["Calcular rutas en 3×3", "Triángulo de Pascal en malla"], ["Ruta con punto obligatorio", "Multiplicar dos tramos"]], [["probabilidad-estadistica", "Coeficientes Binomiales", "Caminos en grilla"]]),
          crearTema("raz-induccion", "Inducción Matemática Intuitiva (Efecto Dominó)", "Si cae la primera ficha y cada una tumba a la siguiente, caen todas", 25, [["Caso base n = 1", "Empujar primera ficha"], ["Paso inductivo k → k+1", "Suponer k y probar k+1"]], [["Verificar caso base", "Comprobar n = 1 en fórmula"], ["Conectar k con k+1", "Sumar el término siguiente"]], [["derivadas-integrales", "Sumatorias Finitas", "Fórmulas cerradas de sumas"]]),
        ],
      },
    ],
  },
];
