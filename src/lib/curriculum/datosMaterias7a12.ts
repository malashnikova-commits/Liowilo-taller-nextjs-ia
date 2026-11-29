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

export const MATERIAS_7_A_12: MateriaCurricular[] = [
  {
    id: "derivadas-integrales",
    orden: 7,
    nombre: "Derivadas e Integrales",
    icono: "∫",
    lema: "El arte de medir el cambio y acumular lo infinito",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Cálculo Fundamental (Límites)",
        lema: "Acercarse infinitamente sin necesidad de tocar",
        temas: [
          crearTema("lim-nocion", "Noción Intuitiva y Formal de Límite", "Hacia dónde apunta la función cerca de x₀", 30, [["Acercamiento numérico", "Tablas por izquierda y derecha"], ["Propiedades de límites", "Suma, producto y cociente"]], [["Evaluar límite directo", "Sustitución continua"], ["Leer límite en gráfica", "Incluso con hueco"]], [["aritmetica", "Sucesiones", "Límites cuando n → ∞"]]),
          crearTema("lim-lat", "Límites Laterales e Indeterminaciones", "Desarmar formas 0/0 y ∞/∞", 35, [["Límites por izquierda y derecha", "Existencia si coinciden"], ["Factorizar y racionalizar", "Eliminar ceros ocultos"]], [["Resolver 0/0", "Factorización y conjugado"], ["Límite trigonométrico", "sin(x)/x → 1"]], [["algebra", "Factorización Total", "Cancelar factor (x - a)"]]),
          crearTema("continuidad", "Continuidad y Discontinuidades", "Trazar sin levantar el lápiz del papel", 35, [["Las 3 condiciones", "Existe f(a), límite e igualdad"], ["Tipos de discontinuidad", "Removible, salto e infinita"]], [["Empalmar por tramos", "Ajustar constante k"], ["Clasificar ruptura", "Diagnosticar curva"]], [["topologia", "Continuidad Topológica", "Preimagen de abiertos"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Cálculo Operativo (Derivación)",
        lema: "Capturar la velocidad instantánea en una pendiente",
        temas: [
          crearTema("def-derivada", "Derivada como Límite y Tangente", "La secante se vuelve tangente cuando h → 0", 30, [["Cociente incremental", "(f(x+h)-f(x))/h"], ["Recta tangente", "Pendiente instantánea f'(x₀)"]], [["Derivar por definición", "Para x² y √x"], ["Ecuación de tangente", "En punto dado"]], [["geometria", "La Recta", "Punto-pendiente en acción"]]),
          crearTema("reglas-der", "Reglas de Derivación y Cadena", "Derivar cualquier composición con fluidez", 45, [["Potencia, producto y cociente", "Reglas algebraicas"], ["Regla de la cadena", "Derivar de afuera hacia adentro"]], [["Derivar compuestos", "sin(3x²), e^(-2x)"], ["Combinar producto y cadena", "x²·ln(x)"]], [["logaritmos-funciones", "Composición", "Identificar función externa e interna"]]),
          crearTema("imp-log", "Derivación Implícita y Logarítmica", "Derivar curvas cerradas y exponentes variables", 30, [["Derivar y(x) con y'", "Curvas como x²+y²=25"], ["Aplicar ln antes de derivar", "Para x^x"]], [["Pendiente en círculo", "Hallar dy/dx"], ["Derivar xˣ", "Método logarítmico"]], [["geometria", "Cónicas", "Tangentes a elipses"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Cálculo Estructural (Aplicaciones)",
        lema: "Encontrar el mejor diseño y predecir cambios acoplados",
        temas: [
          crearTema("extremos", "Máximos, Mínimos y Concavidad", "Cimas, valles y puntos de inflexión", 35, [["Criterio de f'(x) = 0", "Puntos críticos"], ["Criterio de f''(x)", "Concavidad e inflexión"]], [["Clasificar críticos", "Máximo o mínimo local"], ["Intervalos crecientes", "Signo de f'"]], [["analisis-matematico", "Teorema del Valor Medio", "Pendiente promedio = instantánea"]]),
          crearTema("optimizacion", "Optimización y Razones de Cambio", "Minimizar material y medir tasas en movimiento", 40, [["Función objetivo y restricción", "Reducir a 1 variable"], ["Tasas relacionadas", "Derivar respecto al tiempo t"]], [["Caja de volumen máximo", "Recortar esquinas"], ["Escalera que resbala", "Relación dx/dt y dy/dt"]], [["cinematica-dinamica", "Velocidad y Aceleración", "ds/dt y dv/dt"]]),
          crearTema("lhopital", "L'Hôpital y Aproximación Lineal", "Resolver indeterminaciones comparando pendientes", 30, [["Regla de L'Hôpital", "Derivar numerador y denominador"], ["Linealización L(x)", "f(a) + f'(a)(x - a)"]], [["Resolver (eˣ - 1)/x", "Aplicar L'Hôpital"], ["Estimar √4.1", "Usar diferencial dy"]], [["aritmetica", "Cómputo Simbólico", "Aproximaciones locales"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Cálculo Avanzado (Integración)",
        lema: "Sumar infinitas rebanadas diminutas en un total exacto",
        temas: [
          crearTema("riemann", "Antiderivadas y Sumas de Riemann", "Reconstruir la función original desde su cambio", 30, [["Primitiva F'(x) = f(x)", "Constante + C"], ["Suma ∑ f(xᵢ)Δx", "Área bajo la curva"]], [["Hallar antiderivada", "Invertir potencia"], ["Suma de 4 rectángulos", "Aproximación izquierda/derecha"]], [["aritmetica", "Suma de Gauss", "Evaluar límites de ∑i"]]),
          crearTema("tfc", "Teorema Fundamental del Cálculo", "Derivación e integración son caras opuestas", 30, [["Parte 1: d/dx ∫ f(t)dt = f(x)", "Derivar acumuladores"], ["Parte 2: ∫ₐᵇ f(x)dx = F(b)-F(a)", "Regla de Barrow"]], [["Evaluar integral definida", "De a hasta b"], ["Derivar ∫ₐˣ² cos(t)dt", "TFC + cadena"]], [["cinematica-dinamica", "Trabajo y Desplazamiento", "Integrar velocidad y fuerza"]]),
          crearTema("tecnicas-int", "Técnicas de Integración", "Sustitución, por partes y fracciones parciales", 45, [["Cambio de variable u", "Invertir regla de la cadena"], ["Por partes ∫u dv = uv - ∫v du", "ILATE"]], [["Elegir técnica", "u-sub vs partes"], ["Fracciones parciales", "Separar raíces lineales"]], [["probabilidad-estadistica", "Esperanza Continua", "Integrar x·f(x) por partes"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Cálculo Aplicado",
        lema: "Geometría integral y cálculo en varias variables",
        temas: [
          crearTema("areas-vol", "Áreas, Volúmenes y Longitud de Arco", "Medir regiones curvas y sólidos de revolución", 35, [["Área entre curvas", "∫(f - g)dx"], ["Discos y arandelas", "π∫R²dx"]], [["Área entre parábola y recta", "Hallar intersecciones"], ["Longitud ∫√(1+(f')²)dx", "Medir cable curvo"]], [["geometria", "Sólidos 3D", "Verificar volumen del cono"]]),
          crearTema("impropias", "Integrales Impropias", "Integrar hasta el infinito o cerca de asíntotas", 30, [["Límites al infinito ∫₁^∞", "Converge o diverge"], ["Singularidades", "Discontinuidad en extremo"]], [["Evaluar ∫₁^∞ x⁻² dx", "Converge a 1"], ["Criterio p", "Cuándo converge x⁻ᵖ"]], [["probabilidad-estadistica", "Normalización", "∫_{-∞}^{∞} f(x)dx = 1"]]),
          crearTema("multivariable", "Parciales, Gradiente e Integrales Dobles", "Subir por la dirección de máxima pendiente en 3D", 40, [["Derivadas parciales ∂f/∂x, ∂f/∂y", "Fijar otras variables"], ["Gradiente ∇f y ∫∫ dA", "Volumen bajo superficie"]], [["Calcular ∇f(x,y)", "Dirección de máximo ascenso"], ["Integral iterada", "Sobre rectángulo"]], [["electromagnetismo", "Campo y Potencial", "E = -∇V"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Cálculo e Ingeniería Numérica",
        lema: "Resolver ecuaciones e integrales que no tienen fórmula cerrada",
        temas: [
          crearTema("newton-raphson", "Newton–Raphson y Diferenciación Numérica", "Encontrar raíces siguiendo la recta tangente", 35, [["xₙ₊₁ = xₙ - f(xₙ)/f'(xₙ)", "Convergencia cuadrática"], ["Diferencia centrada", "(f(x+h)-f(x-h))/(2h)"]], [["Iterar 2 pasos", "Aproximar √2"], ["Error de truncamiento", "O(h²) en centrada"]], [["aritmetica", "Épsilon y Error", "Criterio de paro |Δx| < tol"]]),
          crearTema("cuadratura", "Cuadratura (Trapecio, Simpson, Gauss)", "Integrar con polinomios de alto orden", 35, [["Regla de Simpson 1/3", "Arcos parabólicos"], ["Puntos de Gauss", "Máxima exactitud con pocos nodos"]], [["Aplicar Simpson", "Pesos 1-4-2-4-1"], ["Comparar error", "Trapecio vs Simpson"]], [["aritmetica", "Integración Numérica", "De trapecios a Simpson"]]),
          crearTema("edo-ing", "EDO en Ingeniería", "Modelar circuitos, tanques y vibraciones", 35, [["Variables separables", "Integrar cada lado"], ["Lineales 1er orden y 2do orden", "Respuesta natural y forzada"]], [["Resolver dy/dt = -ky", "Decaimiento"], ["Ecuación característica", "Raíces reales o complejas"]], [["sistemas-senales", "Ecuaciones Diferenciales LTI", "Modelado dinámico"]]),
        ],
      },
    ],
  },
  {
    id: "analisis-matematico",
    orden: 8,
    nombre: "Análisis Matemático",
    icono: "🔬",
    lema: "El rigor que sostiene todo el edificio del cálculo",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Análisis Fundamental",
        lema: "Completar los reales y dominar el infinito discreto",
        temas: [
          crearTema("supremo", "Axioma del Supremo en ℝ", "Todo conjunto acotado superiormente tiene mínima cota superior", 30, [["Cotas superiores, supremo e ínfimo", "Distinguir de máximo"], ["Propiedad arquimediana", "1/n tan pequeño como se quiera"]], [["Hallar sup(0,1)", "1 aunque no pertenezca"], ["Probar no acotado", "Usar arquimediana"]], [["topologia", "Frontera y Clausura", "El supremo vive en la clausura"]]),
          crearTema("sucesiones-an", "Sucesiones y Subsucesiones", "Definición formal ε-N de convergencia", 35, [["∀ε>0 ∃N: |xₙ - L| < ε", "Rigor en límites"], ["Monótona acotada", "Teorema de convergencia"]], [["Hallar N(ε)", "Para 1/n < ε"], ["Extraer subsucesión", "Pares e impares"]], [["aritmetica", "Sucesiones", "De ejemplos a teoremas"]]),
          crearTema("cauchy-bw", "Cauchy y Bolzano–Weierstrass", "Convergencia sin conocer el límite de antemano", 35, [["Sucesión de Cauchy", "|xₙ - xₘ| < ε"], ["Bolzano–Weierstrass", "Toda acotada tiene subsucesión convergente"]], [["Probar Cauchy", "Acotar serie geométrica"], ["Aplicar B–W", "En [-1, 1]"]], [["topologia", "Completitud", "Espacios métricos completos"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Análisis Operativo",
        lema: "Controlar la continuidad con precisión milimétrica ε–δ",
        temas: [
          crearTema("eps-delta", "Rigor ε–δ", "Garantizar cercanía de salida controlando la entrada", 35, [["|x - a| < δ ⇒ |f(x) - L| < ε", "Juego entre ε y δ"], ["Negación de límite", "Construir sucesiones"]], [["Elegir δ(ε)", "Para f(x) = 3x - 1"], ["Probar discontinuidad", "Límites distintos"]], [["topologia", "Bolas Abiertas", "Imágenes entre bolas"]]),
          crearTema("cont-unif", "Continuidad Uniforme y Lipschitz", "Un solo δ sirve para todo el dominio a la vez", 35, [["δ independiente de x", "Uniforme vs puntual"], ["|f(x)-f(y)| ≤ K|x-y|", "Condición Lipschitz"]], [["Probar Lipschitz", "Acotar derivada |f'| ≤ K"], ["Fallo en 1/x sobre (0,1)", "No uniforme"]], [["derivadas-integrales", "Teorema de Heine–Cantor", "Continua en [a,b] es uniforme"]]),
          crearTema("tvi-weier", "Valor Intermedio y Weierstrass", "Ceros garantizados y extremos alcanzados", 30, [["Bolzano (TVI)", "Cambio de signo garantiza raíz"], ["Weierstrass", "Máximo y mínimo en [a,b]"]], [["Ubicar raíz", "f(a)·f(b) < 0"], ["Método de bisección", "Garantía de convergencia"]], [["topologia", "Conexidad y Compacidad", "Versión topológica"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Análisis Estructural (Series)",
        lema: "Sumar infinitas funciones sin perder continuidad",
        temas: [
          crearTema("crit-series", "Criterios de Convergencia de Series", "Comparación, razón de D'Alembert, raíz y Leibniz", 35, [["Criterio del cociente y raíz", "Comparar con geométrica"], ["Convergencia absoluta vs condicional", "Series alternantes"]], [["Aplicar D'Alembert", "Series con n!"], ["Serie alternante", "Criterio de Leibniz"]], [["aritmetica", "Series Especiales", "Armónica y p-series"]]),
          crearTema("conv-unif", "Convergencia Puntual vs Uniforme", "Cuándo el límite de funciones continuas sigue siendo continuo", 35, [["Norma supremo ||fₙ - f||∞", "Distancia máxima"], ["Criterio M de Weierstrass", "Acotar por ∑Mₙ"]], [["Detectar fallo puntual", "xⁿ en [0,1]"], ["Probar uniforme", "Integrar término a término"]], [["derivadas-integrales", "Intercambio límite-integral", "Solo bajo convergencia uniforme"]]),
          crearTema("taylor", "Series de Potencias y Taylor con Resto", "Convertir funciones suaves en polinomios infinitos", 35, [["Radio de convergencia R", "Intervalo de validez"], ["Polinomio y resto de Lagrange", "Acotar error de truncamiento"]], [["Serie de eˣ, sin(x), cos(x)", "Términos clave"], ["Acotar error Taylor", "Hasta grado n"]], [["trigonometria", "Fórmula de Euler", "Demostración vía series"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Análisis Avanzado (Vectorial)",
        lema: "Diferenciales en ℝⁿ y teoremas integrales clásicos",
        temas: [
          crearTema("jacobiano", "Diferenciabilidad en ℝⁿ y Jacobiano", "La mejor aproximación lineal multidimensional", 35, [["Matriz Jacobiana J_f", "Todas las derivadas parciales"], ["Regla de la cadena matricial", "Producto de Jacobianos"]], [["Calcular Jacobiano 2×2", "Cambio a polares"], ["Determinante Jacobiano", "r dr dθ"]], [["algebra", "Transformaciones Lineales", "Aproximación local"]]),
          crearTema("campos-cons", "Integrales de Línea/Superficie y Campos Conservativos", "Trabajo a lo largo de trayectorias y flujo por superficies", 35, [["∫_C F · dr", "Parametrizar curva"], ["F = ∇φ", "Independencia del camino"]], [["Probar rotacional cero", "∂Q/∂x = ∂P/∂y"], ["Hallar potencial φ", "Evaluar φ(B) - φ(A)"]], [["cinematica-dinamica", "Conservación de Energía", "Fuerzas conservativas"]]),
          crearTema("green-stokes", "Teoremas de Green, Gauss y Stokes", "Conectar lo que pasa dentro con lo que pasa en la frontera", 35, [["Green en 2D", "Circulación = doble integral del rotacional"], ["Gauss (Divergencia) y Stokes", "Flujo = integral de ∇·F"]], [["Aplicar Green", "Convertir línea cerrada en área"], ["Flujo con Gauss", "Integral triple de ∇·F"]], [["electromagnetismo", "Ecuaciones de Maxwell", "Forma integral ↔ diferencial"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Análisis Aplicado (Fourier y Complejo)",
        lema: "Descomponer señales y navegar el plano complejo",
        temas: [
          crearTema("fourier", "Series de Fourier y Ortogonalidad", "Cualquier función periódica como suma de senos y cosenos", 35, [["Producto interno ∫ f·g dx", "Ortogonalidad de armónicos"], ["Coeficientes aₙ, bₙ", "Identidad de Parseval"]], [["Calcular a₀", "Valor promedio"], ["Simetría par/impar", "Anular senos o cosenos"]], [["sistemas-senales", "Transformada de Fourier", "Paso al dominio continuo"]]),
          crearTema("cauchy-riemann", "Funciones Analíticas y Cauchy–Riemann", "La derivada compleja exige rigidez geométrica total", 35, [["u_x = v_y, u_y = -v_x", "Ecuaciones de Cauchy–Riemann"], ["Funciones armónicas", "Laplaciano cero"]], [["Verificar analiticidad", "Comprobar C–R"], ["Construir conjugada armónica", "Desde u(x,y)"]], [["electromagnetismo", "Potenciales 2D", "Campos electrostáticos"]]),
          crearTema("residuos", "Teorema de los Residuos", "Integrar en el plano complejo contando polos interiores", 30, [["Singularidades y polos", "Residuo en z₀"], ["∮ f(z)dz = 2πi ∑ Res", "Cálculo exacto"]], [["Hallar polo simple", "Residuo por límite"], ["Evaluar integral cerrada", "Identificar polos dentro"]], [["sistemas-senales", "Transformada Z Inversa", "Inversión por residuos"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Análisis para Ingeniería",
        lema: "Espacios de funciones, EDP y estabilidad de simuladores",
        temas: [
          crearTema("hilbert", "Espacios de Hilbert y Normas L²", "Medir energía y distancia entre señales continuas", 35, [["Norma ||f||₂ = √∫|f|²dx", "Energía finita"], ["Desigualdad de Cauchy–Schwarz", "|⟨f,g⟩| ≤ ||f||||g||"]], [["Calcular norma L²", "Sobre [0, 1]"], ["Proyección ortogonal", "Mejor aproximación"]], [["algebra", "Mínimos Cuadrados", "Misma geometría en funciones"]]),
          crearTema("edp", "Ecuación del Calor y de la Onda (EDP)", "Cómo se difunde la temperatura y viaja una vibración", 35, [["u_t = α u_xx vs u_tt = c² u_xx", "Difusión vs onda"], ["Separación de variables", "Modos propios espaciales"]], [["Identificar tipo de EDP", "Parabólica vs hiperbólica"], ["Modos en cuerda fija", "sin(nπx/L)"]], [["electromagnetismo", "Ecuación de Onda EM", "Propagación en el espacio"]]),
          crearTema("estab-num", "Estabilidad y Convergencia Numérica", "Por qué un integrador numérico puede explotar", 30, [["Condición CFL", "Paso temporal vs espacial"], ["Teorema de Lax", "Consistencia + Estabilidad ⇒ Convergencia"]], [["Verificar condición CFL", "c·Δt / Δx ≤ 1"], ["Estabilidad de Euler", "|1 + hλ| ≤ 1"]], [["cinematica-dinamica", "Integradores RK4/Verlet", "Simulación estable"]]),
        ],
      },
    ],
  },
  {
    id: "probabilidad-estadistica",
    orden: 9,
    nombre: "Probabilidad y Estadística",
    icono: "🎲",
    lema: "Decidir con inteligencia frente a la incertidumbre",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Estadística y Probabilidad Fundamental",
        lema: "Organizar los datos y contar las posibilidades",
        temas: [
          crearTema("visualizacion", "Datos y Visualización", "Histogramas, diagramas de caja y tipos de variables", 25, [["Cualitativas vs cuantitativas", "Discretas y continuas"], ["Histogramas y boxplots", "Leer cuartiles y sesgos"]], [["Leer cuartiles", "Mediana y rango intercuartil"], ["Elegir gráfico", "Según tipo de dato"]], [["aritmetica", "Porcentajes", "Frecuencias relativas"]]),
          crearTema("tendencia", "Tendencia Central y Dispersión", "Media, mediana, moda, varianza y desviación estándar", 30, [["Media vs mediana", "Sensibilidad a extremos"], ["Varianza s² y σ", "Medir variabilidad"]], [["Calcular desviación", "Conjunto pequeño"], ["Detectar sesgo", "Media > mediana"]], [["aritmetica", "Dispersión", "De desviación media a s²"]]),
          crearTema("combinatoria", "Combinatoria", "Permutaciones, variaciones y combinaciones", 30, [["Orden importa vs no importa", "P(n,k) vs C(n,k)"], ["Con y sin reemplazo", "Multiplicación de opciones"]], [["Contar comités", "C(n,k)"], ["Contar podios", "P(n,k)"]], [["aritmetica", "Coeficientes Binomiales", "Uso del triángulo de Pascal"]]),
          crearTema("kolmogorov", "Axiomas de Kolmogórov", "Las 3 leyes matemáticas de toda probabilidad", 25, [["0 ≤ P(A) ≤ 1 y P(Ω) = 1", "Base axiomática"], ["Regla de adición", "P(A∪B) = P(A)+P(B)-P(A∩B)"]], [["Calcular complemento", "1 - P(A)"], ["Unión no disjunta", "Restar intersección"]], [["aritmetica", "Álgebra de Boole", "Operaciones entre eventos"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Probabilidad Operativa",
        lema: "Actualizar nuestras creencias cuando llega nueva evidencia",
        temas: [
          crearTema("condicional", "Probabilidad Condicional e Independencia", "Cómo cambia el azar al saber que B ocurrió", 35, [["P(A|B) = P(A∩B) / P(B)", "Reducir espacio muestral"], ["Independencia", "P(A∩B) = P(A)·P(B)"]], [["Calcular P(A|B)", "Tabla de contingencia"], ["Probar independencia", "Comparar producto"]], [["logaritmos-funciones", "Incertidumbre", "Base para entropía"]]),
          crearTema("bayes", "Probabilidad Total y Teorema de Bayes", "Invertir causas y efectos con rigor matemático", 40, [["Partición del espacio", "Probabilidad total"], ["Teorema de Bayes", "A posteriori ∝ verosimilitud × a priori"]], [["Aplicar Bayes", "Diagnóstico de pruebas"], ["Actualizar probabilidad", "Dos evidencias"]], [["probabilidad-estadistica", "Inferencia Bayesiana", "De eventos a parámetros"]]),
          crearTema("arboles", "Árboles de Decisión y Falsos Positivos", "Por qué un test del 99% puede fallar en población sana", 30, [["Paradoja de tasa base", "Prevalencia baja"], ["Valor esperado en árboles", "Elegir decisión óptima"]], [["Trazar ramas", "Multiplicar probabilidades"], ["Valor esperado", "Costo vs beneficio"]], [["aritmetica", "Razones", "Comparar frecuencias naturales"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Variables Aleatorias (Estructural)",
        lema: "Modelar fenómenos aleatorios con distribuciones exactas",
        temas: [
          crearTema("discretas", "Discretas (Binomial y Poisson)", "Contar éxitos repetidos y llegadas raras en el tiempo", 35, [["Binomial B(n, p)", "n ensayos independientes"], ["Poisson(λ)", "Eventos por unidad de tiempo"]], [["Calcular P(X=k)", "Binomial pequeña"], ["Elegir Poisson", "Tasa promedio λ"]], [["derivadas-integrales", "Serie de e^λ", "Suma de probabilidades Poisson"]]),
          crearTema("continuas", "Continuas (Uniforme, Exponencial, Normal)", "Densidades de probabilidad y campana de Gauss", 40, [["f(x) ≥ 0 e ∫f = 1", "Probabilidad como área"], ["Normal N(μ, σ²) y regla 68-95-99.7", "Estandarizar Z = (X-μ)/σ"]], [["Calcular puntaje Z", "Ubicar percentiles"], ["Exponencial", "Tiempos de espera"]], [["derivadas-integrales", "Integrales Impropias", "Integrar densidades"]]),
          crearTema("esperanza", "Esperanza, Varianza y Covarianza", "Centro de gravedad y relación conjunta de variables", 30, [["E[X] y Var(X) = E[X²] - (E[X])²", "Linealidad de la esperanza"], ["Covarianza y correlación ρ", "Relación lineal"]], [["Calcular E[aX+b]", "Linealidad"], ["Varianza de suma", "Var(X+Y) con independencia"]], [["geometria", "Centroides", "E[X] como centro de masa"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Inferencia Avanzada",
        lema: "Pasar de una pequeña muestra a conclusiones confiables",
        temas: [
          crearTema("tlc", "Teorema del Límite Central", "Por qué el promedio de casi todo se vuelve Normal", 35, [["Distribución de X̄", "Media μ y error estándar σ/√n"], ["Aproximación Normal", "Para n suficientemente grande"]], [["Calcular σ/√n", "Efecto de cuadruplicar n"], ["Probabilidad de promedio", "Estandarizar X̄"]], [["analisis-matematico", "Convergencia", "Convergencia en distribución"]]),
          crearTema("intervalos-conf", "Estimadores e Intervalos de Confianza", "Dar un rango honesto con nivel de confianza", 35, [["Sesgo y eficiencia", "Propiedades del estimador"], ["IC = X̄ ± z·(σ/√n)", "Margen de error"]], [["Construir IC 95%", "Con z = 1.96"], ["Tamaño de muestra n", "Para margen deseado"]], [["aritmetica", "Cifras y Tolerancia", "Reportar márgenes"]]),
          crearTema("hipotesis", "Pruebas de Hipótesis y Valor p", "Decidir si un efecto es real o fruto del azar", 35, [["H₀ vs H₁", "Errores Tipo I (α) y Tipo II (β)"], ["Interpretación del valor p", "Rechazar H₀ si p < α"]], [["Calcular estadístico Z", "Decidir rechazo"], ["Detectar error Tipo I", "Falso positivo"]], [["logaritmos-funciones", "Umbrales", "Región crítica"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Estadística Aplicada",
        lema: "Modelos predictivos, experimentos y confiabilidad industrial",
        temas: [
          crearTema("regresion", "Regresión Lineal y Múltiple", "Explicar una variable desde múltiples factores", 35, [["ŷ = β₀ + β₁x", "Coeficiente R²"], ["Interpretación de residuos", "Homocedasticidad"]], [["Predecir con recta", "Evaluar R²"], ["Analizar pendiente", "Efecto marginal"]], [["algebra", "Mínimos Cuadrados", "Solución matricial"]]),
          crearTema("anova", "ANOVA y Diseño de Experimentos", "Comparar múltiples tratamientos sin inflar errores", 35, [["Varianza entre grupos vs dentro", "Estadístico F"], ["Factores e interacción", "Diseño factorial"]], [["Interpretar razón F", "Mayor a 1 indica diferencia"], ["Grados de libertad", "k - 1 y N - k"]], [["algebra", "Descomposición Ortogonal", "Suma de cuadrados total"]]),
          crearTema("confiabilidad", "Confiabilidad, MTBF y Weibull", "Predecir cuándo fallará un componente de ingeniería", 35, [["R(t) = e^(-λt) y MTBF = 1/λ", "Tasa de fallo constante"], ["Distribución Weibull", "Mortalidad infantil y desgaste"]], [["Confiabilidad en serie", "R₁·R₂"], ["Confiabilidad en paralelo", "1 - (1-R₁)(1-R₂)"]], [["derivadas-integrales", "EDO de Fallo", "Tasa de riesgo h(t)"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Estadística Computacional",
        lema: "Simulación estocástica e inteligencia bayesiana",
        temas: [
          crearTema("monte-carlo", "Simulaciones de Monte Carlo", "Resolver integrales y riesgos complejos con muestras", 35, [["Error ~ 1/√N", "Independiente de la dimensión"], ["Muestreo por importancia", "Reducir varianza"]], [["Estimar integral", "Promedio en [a,b]"], ["Reducir error a la mitad", "4× más muestras"]], [["aritmetica", "PRNG y Monte Carlo", "Generadores pseudoaleatorios"]]),
          crearTema("procesos", "Procesos Aleatorios y Ruido Blanco", "Señales aleatorias y autocorrelación en el tiempo", 35, [["Ruido blanco", "Media 0 y sin correlación"], ["Caminata aleatoria", "Suma de pasos IID"]], [["Varianza en paso n", "Crece como n·σ²"], ["Media móvil", "Suavizar ruido"]], [["sistemas-senales", "Filtros FIR", "Reducir ruido blanco"]]),
          crearTema("bayes-ml", "Inferencia Bayesiana y Clasificadores", "Naive Bayes y actualización continua de creencias", 30, [["Naive Bayes", "Independencia condicional de rasgos"], ["MAP vs MLE", "Máximo a posteriori"]], [["Clasificar correo", "Producto de verosimilitudes"], ["Evitar cero con Laplace", "Suavizado +1"]], [["logaritmos-funciones", "Softmax y Logits", "Sumar log-probabilidades"]]),
        ],
      },
    ],
  },
  {
    id: "cinematica-dinamica",
    orden: 10,
    nombre: "Cinemática y Dinámica",
    icono: "⚙️",
    lema: "Describir cómo y por qué se mueve el universo",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Cinemática Fundamental",
        lema: "Describir el movimiento en línea recta paso a paso",
        temas: [
          crearTema("pos-vel", "Posición, Desplazamiento y Velocidad", "Distinguir distancia recorrida de desplazamiento neto", 30, [["Δx = x_f - x_i", "Vector vs escalar"], ["Velocidad media v = Δx/Δt", "MRU: x = x₀ + vt"]], [["Calcular velocidad media", "Ida y vuelta"], ["Tiempo de encuentro", "Igualar posiciones"]], [["aritmetica", "Sistemas de Referencia", "Elegir origen y sentido"]]),
          crearTema("mrua", "Aceleración Constante (MRUA)", "Cambiar de velocidad de manera uniforme", 35, [["v = v₀ + at", "Velocidad en el tiempo"], ["x = x₀ + v₀t + ½at²", "Ecuación cuadrática de posición"]], [["Distancia de frenado", "v² = v₀² + 2aΔx"], ["Hallar aceleración", "Desde reposo"]], [["algebra", "Ecuaciones Cuadráticas", "Despejar tiempo t"]]),
          crearTema("caida-libre", "Caída Libre y Gráficas", "La gravedad g = 9.81 m/s² y la lectura de curvas", 35, [["Pendiente en x(t) = v", "Área bajo v(t) = Δx"], ["Tiro vertical", "v = 0 en altura máxima"]], [["Altura máxima", "v₀² / (2g)"], ["Leer gráfica v-t", "Calcular desplazamiento"]], [["derivadas-integrales", "Derivada e Integral", "x → v → a"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Cinemática Operativa (2D)",
        lema: "Descomponer trayectorias curvas y giros uniformes",
        temas: [
          crearTema("parabolico", "Tiro Parabólico", "Independencia entre avance horizontal y caída vertical", 35, [["v_x = v₀cosθ, v_y = v₀sinθ - gt", "Dos movimientos simultáneos"], ["Alcance máximo a 45°", "Sin resistencia del aire"]], [["Calcular alcance", "Tiempo de vuelo × v_x"], ["Altura del proyectil", "En instante t"]], [["trigonometria", "Descomposición", "Componentes cos y sin"]]),
          crearTema("circular", "Movimiento Circular y Centrípeta", "Girar cambia la dirección de la velocidad en cada instante", 35, [["ω = 2πf y v = ωr", "Velocidad angular vs tangencial"], ["a_c = v²/r = ω²r", "Siempre apunta al centro"]], [["Convertir RPM a rad/s", "2π/60"], ["Calcular aceleración centrípeta", "Curva a velocidad v"]], [["geometria", "Curvatura", "Radio osculador R"]]),
          crearTema("relativo", "Movimiento Relativo", "Sumar velocidades entre marcos en movimiento", 30, [["v_A/C = v_A/B + v_B/C", "Composición vectorial"], ["Cruzar un río con corriente", "Resultante 2D"]], [["Avión con viento cruzado", "Magnitud resultante"], ["Ángulo de corrección", "Anular deriva"]], [["geometria", "Vectores", "Suma gráfica y analítica"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Dinámica Estructural (Leyes de Newton)",
        lema: "Las causas físicas que aceleran o equilibran los cuerpos",
        temas: [
          crearTema("dcl", "Diagramas de Cuerpo Libre", "Aislar el objeto y dibujar cada fuerza real", 35, [["Peso, normal, tensión, fricción", "Fuerzas de contacto y campo"], ["Primera y Tercera Ley", "Inercia y pares acción-reacción"]], [["Identificar fuerzas", "En plano inclinado"], ["Calcular normal", "N = mg cosθ"]], [["trigonometria", "Proyección de Fuerzas", "Ejes rotados"]]),
          crearTema("newton2", "Segunda Ley de Newton y Fricción", "∑F = ma gobernando el movimiento real", 40, [["F_neta = m·a", "Relación causa-efecto"], ["Fricción estática vs cinética", "f ≤ μ_s N y f_k = μ_k N"]], [["Aceleración con roce", "Restar fricción"], ["Ángulo límite de deslizamiento", "tanθ = μ_s"]], [["algebra", "Sistemas Lineales", "Resolver N y a"]]),
          crearTema("din-circular", "Dinámica Circular y Poleas", "Fuerza centrípeta real y sistemas acoplados", 30, [["∑F_radial = m v²/r", "Péndulo cónico y peralte"], ["Máquina de Atwood", "Aceleración común"]], [["Velocidad máxima en curva", "√(μgr)"], ["Tensión en cuerda", "Bloques conectados"]], [["geometria", "Restricciones", "Longitud constante de cuerda"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Dinámica Avanzada (Energía y Momento)",
        lema: "Leyes de conservación que simplifican trayectorias complejas",
        temas: [
          crearTema("trabajo-en", "Trabajo y Energía", "Cuando la fuerza actúa a lo largo de un desplazamiento", 35, [["W = F · d = Fd cosθ", "Solo la componente paralela"], ["Energía cinética K = ½mv²", "Teorema trabajo-energía"]], [["Trabajo neto", "Igual a ΔK"], ["Trabajo de resorte", "½kx²"]], [["derivadas-integrales", "Integral de Línea", "W = ∫ F · dr"]]),
          crearTema("conservacion-e", "Conservación de Energía y Potencia", "Transformar altura, resorte y rapidez sin pérdidas", 35, [["E = K + U_g + U_e", "Conservativas vs disipativas"], ["Potencia P = W/t = F·v", "Rapidez de transferencia"]], [["Rapidez en montaña rusa", "De altura h a v"], ["Eficiencia mecánica", "Potencia útil / entrada"]], [["analisis-matematico", "Campos Conservativos", "F = -∇U"]]),
          crearTema("momento", "Cantidad de Movimiento y Choques", "Lo que se conserva incluso en explosiones e impactos", 35, [["p = m·v e Impulso J = Δp", "Área bajo F(t)"], ["Elásticos vs inelásticos", "Se conserva p; K solo en elásticos"]], [["Choque completamente inelástico", "Masa unida (m₁+m₂)v_f"], ["Fuerza media de impacto", "Δp / Δt"]], [["probabilidad-estadistica", "Distribución de Velocidades", "Colisiones en gases"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Dinámica Aplicada (Rotación y Oscilaciones)",
        lema: "Cuerpos rígidos girando y sistemas que vibran",
        temas: [
          crearTema("torque", "Torque, Inercia y Rodadura", "La versión rotacional de F = ma", 35, [["τ = r × F = I α", "Momento de fuerza e inercia"], ["Rodadura sin deslizamiento", "v = ωR y K_rot = ½Iω²"]], [["Comparar aro vs esfera", "Quién baja más rápido"], ["Equilibrio de viga", "∑τ = 0"]], [["geometria", "Momento de Inercia", "I = ∑mᵢrᵢ²"]]),
          crearTema("mas", "Movimiento Armónico Simple", "Resortes y péndulos oscilando en seno y coseno", 35, [["F = -kx ⇒ ω = √(k/m)", "Frecuencia natural"], ["Energía en MAS", "Intercambio entre K y ½kx²"]], [["Periodo de resorte", "T = 2π√(m/k)"], ["Rapidez máxima", "ω·A"]], [["trigonometria", "Sinusoides", "x(t) = A cos(ωt + φ)"]]),
          crearTema("amortiguadas", "Oscilaciones Amortiguadas y Resonancia", "Cuando la fricción frena o una fuerza externa amplifica", 35, [["Subamortiguado, crítico, sobreamortiguado", "Decaimiento e^(-γt)"], ["Resonancia", "Frecuencia externa = ω₀"]], [["Identificar régimen", "Según discriminante"], ["Evitar resonancia", "Diseño de puentes"]], [["sistemas-senales", "Polos de 2do Orden", "Amortiguamiento ζ"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Mecánica Computacional e Ingeniería",
        lema: "Simular el movimiento físico en tiempo real",
        temas: [
          crearTema("lagrange", "Mecánica Lagrangiana Inicial", "Obtener ecuaciones de movimiento solo con energías L = K - U", 35, [["Coordenadas generalizadas qᵢ", "Olvidar fuerzas de ligadura"], ["Ecuación de Euler–Lagrange", "d/dt(∂L/∂q̇) - ∂L/∂q = 0"]], [["Construir Lagrangiano", "Péndulo o carro-péndulo"], ["Deducir ecuación", "Aplicar Euler–Lagrange"]], [["derivadas-integrales", "Derivadas Parciales", "Cálculo variacional"]]),
          crearTema("integradores", "Integradores Numéricos (Euler, Verlet, RK4)", "Avanzar el tiempo Δt sin que la energía explote", 35, [["Euler explícito", "Deriva energética"], ["Velocity Verlet y RK4", "Simpéctico y 4to orden"]], [["Un paso de Euler", "x + vΔt, v + aΔt"], ["Ventaja de Verlet", "Conserva energía orbital"]], [["analisis-matematico", "Estabilidad Numérica", "Error local vs global"]]),
          crearTema("mecanismos", "Dinámica de Mecanismos y Vehículos", "Suspensión, engranajes y estabilidad de robots móviles", 30, [["Relación de transmisión", "Torque vs velocidad angular"], ["Modelo cuarto de vehículo", "Resorte + amortiguador"]], [["Calcular torque en rueda", "Multiplicar por relación"], ["Transferencia de carga", "Frenado"]], [["trigonometria", "Cinemática Inversa", "Actuadores robóticos"]]),
        ],
      },
    ],
  },
  {
    id: "sistemas-senales",
    orden: 11,
    nombre: "Sistemas y Señales",
    icono: "📡",
    lema: "Escuchar, filtrar y controlar información en el tiempo",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Señales Fundamentales",
        lema: "Representar información continua y discreta en el tiempo",
        temas: [
          crearTema("cont-disc", "Señales Continuas y Discretas", "Funciones del tiempo real x(t) frente a secuencias x[n]", 30, [["Tiempo continuo vs discreto", "Energía y potencia"], ["Señales pares e impares", "Descomposición simétrica"]], [["Clasificar señal", "Energía vs potencia"], ["Parte par", "½(x(t)+x(-t))"]], [["logaritmos-funciones", "Funciones por Tramos", "Definir pulsos"]]),
          crearTema("op-tiempo", "Operaciones en el Tiempo", "Desplazar, reflejar y escalar señales", 35, [["x(t - t₀)", "Retardo vs adelanto"], ["x(at)", "Compresión y expansión"]], [["Aplicar retardo y escala", "Cuidar el orden de operación"], ["Invertir señal", "x(-t)"]], [["logaritmos-funciones", "Transformaciones Gráficas", "Corrimientos en el eje"]]),
          crearTema("elementales", "Señales Elementales (δ, u, Exponencial)", "Los átomos con los que se construye toda señal", 35, [["Impulso de Dirac δ(t) y δ[n]", "Propiedad de muestreo"], ["Escalón u(t) y e^(st)", "Encendido y decaimiento"]], [["Integrar con δ(t-t₀)", "Extraer f(t₀)"], ["Pulso rectangular", "u(t) - u(t-T)"]], [["trigonometria", "Fórmula de Euler", "Exponenciales complejas"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Sistemas Operativos (LTI)",
        lema: "Linealidad e invarianza en el tiempo: la convolución",
        temas: [
          crearTema("lti", "Propiedades de Sistemas LTI", "Memoria, causalidad, estabilidad BIBO, linealidad", 35, [["Superposición", "Linealidad exacta"], ["Invarianza temporal", "Misma respuesta mañana"]], [["Probar linealidad", "y = x² no es lineal"], ["Verificar causalidad", "No depende del futuro"]], [["algebra", "Transformaciones Lineales", "Sistemas como operadores"]]),
          crearTema("convolucion", "Respuesta al Impulso y Convolución", "Conocer h(t) basta para predecir cualquier salida", 40, [["y(t) = (x * h)(t)", "Integral y suma de convolución"], ["Estabilidad BIBO", "∫|h(t)|dt < ∞"]], [["Convolución discreta", "[1,2] * [1,1]"], ["Probar estabilidad", "Integrar |h(t)|"]], [["derivadas-integrales", "Integrales", "Área de traslape móvil"]]),
          crearTema("ec-dif", "Ecuaciones Diferenciales y de Diferencias", "Describir sistemas físicos y filtros recursivos", 30, [["EDO con coeficientes constantes", "Respuesta a entrada cero y estado cero"], ["Ecuaciones en diferencias", "y[n] = a·y[n-1] + x[n]"]], [["Iterar y[n]", "Primeros 4 valores"], ["Condición estable |a|<1", "Decaimiento discreto"]], [["derivadas-integrales", "EDO en Ingeniería", "Resolver dinámicas"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Dominio de la Frecuencia (Fourier)",
        lema: "Mirar una señal como mezcla de frecuencias puras",
        temas: [
          crearTema("transf-fourier", "Serie y Transformada de Fourier", "Del tiempo continuo al espectro continuo X(jω)", 40, [["X(jω) = ∫ x(t)e^(-jωt)dt", "Análisis y síntesis"], ["Espectro de magnitud y fase", "Ancho de banda"]], [["Transformada de e^(-at)u(t)", "1/(a + jω)"], ["Dualidad", "Pulso ↔ sinc"]], [["analisis-matematico", "Series de Fourier", "Ortogonalidad"]]),
          crearTema("prop-fourier", "Propiedades y Respuesta en Frecuencia", "La convolución en tiempo se vuelve multiplicación en frecuencia", 35, [["Y(jω) = H(jω)·X(jω)", "Convolución → producto"], ["Teorema de Parseval", "Conservación de energía"]], [["Desplazar en frecuencia", "Multiplicar por e^(jω₀t)"], ["Calcular |H(jω)|", "Ganancia sinusoidal"]], [["trigonometria", "Sinusoides", "Respuesta en estado estacionario"]]),
          crearTema("filtros-id", "Filtros Ideales", "Dejar pasar graves, agudos o una banda exacta", 30, [["Pasa-bajos, pasa-altos, pasa-banda", "Frecuencia de corte ω_c"], ["Por qué el ideal es no causal", "Respuesta sinc infinita"]], [["Clasificar filtro", "Según |H(jω)|"], ["Ancho de banda a -3 dB", "0.707 del máximo"]], [["logaritmos-funciones", "Decibeles", "Escala en dB"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Control y Plano s (Laplace)",
        lema: "Diseñar sistemas estables mediante polos, ceros y lazos",
        temas: [
          crearTema("laplace", "Transformada de Laplace y ROC", "Generalizar Fourier incluyendo exponenciales crecientes/decrecientes", 35, [["X(s) = ∫ x(t)e^(-st)dt", "Plano complejo s = σ + jω"], ["Región de Convergencia (ROC)", "Re(s) > σ₀ para causales"]], [["Transformada de u(t) y e^(-at)u(t)", "1/s y 1/(s+a)"], ["Teorema del valor final", "lim s·X(s)"]], [["analisis-matematico", "Funciones Analíticas", "Polos en el plano complejo"]]),
          crearTema("polos-ceros", "Función de Transferencia, Polos y Ceros", "La ubicación de los polos dicta si el sistema es estable", 40, [["H(s) = N(s)/D(s)", "Polos = raíces de D(s)"], ["Estabilidad causal", "Todos los polos en Re(s) < 0"]], [["Diagnosticar estabilidad", "Signo de parte real"], ["Frecuencia natural y ζ", "Polos complejos conjugados"]], [["algebra", "Valores Propios", "Polos = eigenvalores del sistema"]]),
          crearTema("pid", "Diagramas de Bloques y Control PID", "Cerrar el lazo para corregir errores automáticamente", 30, [["Lazo cerrado G/(1+GH)", "Álgebra de bloques"], ["Acción P, I y D", "Proporcional, integral y derivativa"]], [["Reducir lazo simple", "Función de transferencia cerrada"], ["Efecto de K_i", "Eliminar error estacionario"]], [["cinematica-dinamica", "Control de Mecanismos", "Seguir referencia"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Procesamiento Digital (Aplicado)",
        lema: "Pasar el mundo continuo al dominio discreto y el círculo unitario",
        temas: [
          crearTema("nyquist", "Muestreo Nyquist–Shannon y Aliasing", "Cuán rápido muestrear para reconstruir sin distorsión", 35, [["f_s ≥ 2 f_max", "Criterio de Nyquist"], ["Aliasing", "Frecuencias altas disfrazadas de bajas"]], [["Frecuencia mínima f_s", "Doble de banda"], ["Calcular frecuencia alias", "|f - k·f_s|"]], [["aritmetica", "Frecuencia y Período", "f_s = 1/T_s"]]),
          crearTema("transformada-z", "Transformada Z y Estabilidad en el Círculo Unitario", "Todo sistema digital es estable si sus polos viven dentro de |z| < 1", 40, [["X(z) = ∑ x[n]z^(-n)", "Retardo z⁻¹"], ["Círculo unitario |z| = 1", "Frontera de estabilidad"]], [["Polos dentro de |z|<1", "Verificar módulo"], ["Evaluar en z = e^(jω)", "Respuesta en frecuencia"]], [["trigonometria", "El Círculo Unitario", "Misma circunferencia r = 1"]]),
          crearTema("fir-iir", "Filtros Digitales FIR e IIR", "Promedio móvil sin polos frente a retroalimentación eficiente", 30, [["FIR (solo ceros)", "Siempre estable y fase lineal"], ["IIR (con polos)", "Menor orden pero vigilar |z|<1"]], [["Ecuación de promedio móvil", "Calcular coeficientes FIR"], ["Comparar FIR vs IIR", "Fase vs costo"]], [["probabilidad-estadistica", "Suavizado de Ruido", "Filtrar ruido blanco"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "DSP e Ingeniería en Tiempo Real",
        lema: "Transformada rápida, comunicaciones y análisis espectrográfico",
        temas: [
          crearTema("dft-fft", "DFT y FFT", "Calcular el espectro de N muestras en O(N log N)", 35, [["DFT", "Multiplicación por raíces de la unidad"], ["FFT Cooley–Tukey", "Divide y vencerás"]], [["Resolución Δf = f_s / N", "Aumentar N para distinguir tonos"], ["Ahorro FFT vs DFT", "N² vs N log₂N"]], [["aritmetica", "Complejos y Potencias de 2", "Mariposas de la FFT"]]),
          crearTema("modulacion", "Modulación AM/FM y Digital", "Subir información a portadoras de alta frecuencia", 35, [["AM: (1 + m(t))cos(ω_c t)", "Bandas laterales"], ["ASK, FSK, PSK / QAM", "Constelaciones digitales"]], [["Ancho de banda AM", "2·f_m"], ["Bits por símbolo", "log₂(M) en M-QAM"]], [["electromagnetismo", "Ondas EM y Antenas", "Transmitir portadoras"]]),
          crearTema("espectrogramas", "Espectrogramas y Tiempo Real", "Ver cómo cambia la frecuencia segundo a segundo (STFT)", 30, [["Ventana deslizante (Hann/Hamming)", "Compromiso tiempo-frecuencia"], ["Buffers DMA sin bloqueos", "Latencia en audio/control"]], [["Calcular latencia de buffer", "N / f_s"], ["Ventaneo", "Reducir fuga espectral"]], [["probabilidad-estadistica", "Análisis de Audio", "Detectar tonos en ruido"]]),
        ],
      },
    ],
  },
  {
    id: "electromagnetismo",
    orden: 12,
    nombre: "Electromagnetismo",
    icono: "⚡",
    lema: "Los campos invisibles que mueven la tecnología moderna",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Electrostática Fundamental",
        lema: "Cargas, fuerzas a distancia y simetría de flujo",
        temas: [
          crearTema("coulomb", "Carga y Ley de Coulomb", "Atracción y repulsión inversas al cuadrado de la distancia", 30, [["Cuantización de carga e", "Conservación de la carga"], ["F = k q₁q₂ / r²", "Superposición vectorial"]], [["Duplicar distancia", "Fuerza cae a 1/4"], ["Fuerza resultante", "Cargas colineales"]], [["aritmetica", "Notación Científica", "Cargas en μC y nC"]]),
          crearTema("campo-e", "Campo Eléctrico", "El espacio modificado alrededor de cada carga", 35, [["E = F / q₀", "Líneas de campo"], ["Dipolo eléctrico", "Campo a distancia grande"]], [["Campo de carga puntual", "Dirección radial"], ["Anular campo neto", "Punto entre dos cargas"]], [["geometria", "Vectores en ℝ³", "Sumar campos vectoriales"]]),
          crearTema("gauss", "Ley de Gauss y Simetría", "El flujo eléctrico depende solo de la carga encerrada", 35, [["Φ = ∮ E · dA = Q_enc / ε₀", "Superficies gaussianas"], ["Esfera, cilindro y plano", "Simetrías clásicas"]], [["Campo de plano infinito", "σ / (2ε₀)"], ["Campo dentro de conductor", "E = 0 en equilibrio"]], [["analisis-matematico", "Teorema de Gauss", "Flujo y divergencia"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Potencial y Capacitancia (Operativo)",
        lema: "Energía por unidad de carga y almacenamiento eléctrico",
        temas: [
          crearTema("potencial", "Potencial y Equipotenciales", "El paisaje escalar del campo eléctrico", 35, [["V = kq/r y ΔV = -∫ E · dr", "Voltaje en Joules/Coulomb"], ["Superficies equipotenciales", "Siempre perpendiculares a E"]], [["Trabajo para mover carga", "q·ΔV"], ["Calcular E desde V", "E = -dV/dx"]], [["derivadas-integrales", "Gradiente", "E = -∇V"]]),
          crearTema("capacitores", "Capacitores y Energía", "Guardar energía directamente en un campo eléctrico", 35, [["C = Q / V = ε₀A/d", "Placas paralelas"], ["Serie y paralelo", "Inverso de resistencias"]], [["Capacitancia equivalente", "Combinar serie/paralelo"], ["Energía U = ½CV²", "Calcular Joules"]], [["algebra", "Fracciones", "Sumar 1/C₁ + 1/C₂"]]),
          crearTema("dielectricos", "Dieléctricos y Polarización", "Aumentar la capacidad con materiales aislantes", 30, [["Constante κ", "C = κ C₀"], ["Campo interno reducido", "E = E₀ / κ"]], [["Efecto de insertar κ", "Con batería vs desconectado"], ["Ruptura dieléctrica", "Voltaje máximo"]], [["geometria", "Volumen entre Placas", "Densidad de energía ½εE²"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Circuitos (Estructural)",
        lema: "Corrientes, conservación y respuesta transitoria",
        temas: [
          crearTema("ohm", "Corriente, Resistencia y Ley de Ohm", "El flujo ordenado de cargas frente a la oposición del material", 30, [["V = I·R y P = V·I = I²R", "Potencia disipada"], ["Resistividad ρL/A", "Geometría del conductor"]], [["Resistencia equivalente", "Serie y paralelo"], ["Potencia en resistor", "Calcular Watts"]], [["aritmetica", "Proporcionalidad", "I inversamente proporcional a R"]]),
          crearTema("kirchhoff", "Kirchhoff (Nodos y Mallas)", "Conservación de carga y energía en cualquier red", 40, [["LCK: ∑I_entran = ∑I_salen", "Nodos"], ["LVK: ∑ΔV = 0", "Lazos cerrados"]], [["Resolver malla 2×2", "Hallar corrientes"], ["Divisor de voltaje", "R₂/(R₁+R₂)"]], [["algebra", "Sistemas Lineales", "Matrices de mallas"]]),
          crearTema("rc-rl", "Circuitos Transitorios RC y RL", "Carga y descarga exponencial con constante τ", 35, [["τ = RC y τ = L/R", "Constante de tiempo"], ["v_C(t) = V_f(1 - e^(-t/τ))", "Respuesta natural y forzada"]], [["Calcular τ", "En milisegundos"], ["Valor tras 1τ", "63.2% del final"]], [["logaritmos-funciones", "Exponencial", "Despejar tiempo con ln"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Magnetismo e Inducción (Avanzado)",
        lema: "Cargas en movimiento y campos que nacen del cambio",
        temas: [
          crearTema("lorentz", "Fuerza de Lorentz y Campos Magnéticos", "Desviar cargas sin cambiar su rapidez", 35, [["F = q(E + v × B)", "Regla de la mano derecha"], ["Movimiento ciclotrón", "r = mv / (qB)"]], [["Dirección de v × B", "Perpendicular a ambos"], ["Radio de giro", "Espectrómetro de masas"]], [["geometria", "Producto Cruz", "Ortogonalidad en 3D"]]),
          crearTema("biot-ampere", "Biot–Savart y Ley de Ampère", "Las corrientes eléctricas generan campos magnéticos circulares", 35, [["B = μ₀I / (2πr)", "Cable recto infinito"], ["∮ B · dl = μ₀ I_enc", "Solenoide ideal B = μ₀nI"]], [["Campo de 2 cables", "Atracción si mismo sentido"], ["Campo en solenoide", "n = N/L"]], [["analisis-matematico", "Teorema de Stokes", "Rotacional y circulación"]]),
          crearTema("faraday", "Faraday–Lenz e Inductancia", "Un flujo magnético cambiante induce voltaje opuesto al cambio", 35, [["ε = -dΦ_B / dt", "Ley de Faraday"], ["Ley de Lenz y L", "V_L = L dI/dt"]], [["Dirección de corriente inducida", "Oponerse al cambio"], ["Calcular fem", "Espira rotando"]], [["derivadas-integrales", "Derivada Temporal", "Tasa dΦ/dt"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Electrodinámica Aplicada (Maxwell)",
        lema: "La gran unificación de la electricidad, el magnetismo y la luz",
        temas: [
          crearTema("maxwell", "Corriente de Desplazamiento y 4 Ecuaciones de Maxwell", "La simetría completa que predijo las ondas de radio", 40, [["∇·E=ρ/ε₀, ∇·B=0", "Fuentes de campo"], ["∇×E=-∂B/∂t, ∇×B=μ₀J+μ₀ε₀∂E/∂t", "Acoplamiento mutuo"]], [["Identificar cada ecuación", "Nombre y significado"], ["Corriente de desplazamiento", "ε₀ dΦ_E/dt en capacitor"]], [["analisis-matematico", "Green, Gauss y Stokes", "Cálculo vectorial completo"]]),
          crearTema("ondas-em", "Ondas EM y Vector de Poynting", "Campos autopropagándose a la velocidad de la luz c", 35, [["c = 1/√(μ₀ε₀)", "Velocidad de la luz"], ["S = (1/μ₀)(E × B)", "Flujo de energía"]], [["Relación E/B = c", "En el vacío"], ["Longitud de onda λ = c/f", "Espectro EM"]], [["analisis-matematico", "Ecuación de Onda", "∂²E/∂x² = μ₀ε₀ ∂²E/∂t²"]]),
          crearTema("reflexion-em", "Reflexión, Refracción y Polarización", "Interacción de ondas con materiales y fronteras", 30, [["Ley de Snell n₁sinθ₁ = n₂sinθ₂", "Ángulo crítico"], ["Ley de Malus I = I₀cos²θ", "Polarizadores"]], [["Ángulo de refracción", "Agua y vidrio"], ["Atenuación con 2 polarizadores", "cos²θ"]], [["trigonometria", "Razones e Identidades", "Ley de Snell"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Ingeniería Electromagnética y RF",
        lema: "Líneas de transmisión, antenas y máquinas eléctricas",
        temas: [
          crearTema("lineas-tx", "Líneas de Transmisión e Impedancia", "Cuando el cable es tan largo como la longitud de onda", 35, [["Impedancia característica Z₀", "50 Ω estándar RF"], ["Coeficiente de reflexión Γ", "(Z_L - Z₀)/(Z_L + Z₀)"]], [["Calcular Γ y ROE", "Carga acoplada Γ = 0"], ["Pérdida por desadaptación", "1 - |Γ|²"]], [["sistemas-senales", "Reflexión de Pulsos", "Retardo de propagación"]]),
          crearTema("antenas", "Guías de Onda y Antenas", "Irradiar energía eficientemente al espacio libre", 35, [["Dipolo λ/2", "Resonancia física"], ["Frecuencia de corte en guía", "Modo TE₁₀"]], [["Longitud de antena λ/2", "Para 2.4 GHz"], ["Ganancia direccional", "dBi"]], [["trigonometria", "Interferencia", "Arreglos de antenas"]]),
          crearTema("emc-maquinas", "EMC y Máquinas Eléctricas", "Motores, transformadores y compatibilidad electromagnética", 30, [["Transformador V₁/V₂ = N₁/N₂", "Aislamiento y relación"], ["Acoplamiento y blindaje", "Reducir interferencia EMI"]], [["Calcular relación de vueltas", "Reducir 120V a 12V"], ["Pérdida por corrientes parásitas", "Núcleo laminado"]], [["cinematica-dinamica", "Torque en Motores", "Convertir potencia eléctrica en mecánica"]]),
        ],
      },
    ],
  },
];
