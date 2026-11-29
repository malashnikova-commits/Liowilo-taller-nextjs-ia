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

export const MATERIAS_13_A_18: MateriaCurricular[] = [
  {
    id: "algoritmos-programacion",
    orden: 6,
    nombre: "Algoritmos y Programación",
    icono: "{}",
    lema: "Recetas exactas paso a paso que cualquier computadora entiende",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Pensamiento Secuencial y Variables",
        lema: "Guardar datos en cajitas con nombre y seguir pasos en orden",
        temas: [
          crearTema("algo-pasos", "Instrucciones Ordenadas y Cajas de Memoria", "Qué es una variable y por qué el orden importa", 30, [["Cajitas con etiqueta", "Asignar y leer valores"], ["Paso a paso sin saltos", "Secuencia exacta"]], [["Trazar valor final", "Seguir 3 líneas de código"], ["Intercambiar dos cajas", "Usar variable temporal"]], [["aritmetica", "Operaciones Básicas", "Sumas y restas en variables"]]),
          crearTema("algo-cond", "Decisiones Simples (Si / Si no)", "Elegir un camino según una comparación", 30, [["Verdadero o falso", "Comparar dos números"], ["Bifurcación clara", "Si cumple haz A, si no haz B"]], [["Evaluar condición", "Mayor, menor o igual"], ["Clasificar temperatura", "Frío, templado o calor"]], [["algebra", "Desigualdades", "Comparar expresiones"]]),
          crearTema("algo-ciclos", "Repetir Tareas con Contadores", "Evitar escribir lo mismo cien veces usando un bucle", 30, [["Contar pasos", "Inicio, límite y aumento"], ["Suma acumulada", "Ir guardando el total"]], [["Contar repeticiones", "Cuántas veces gira el ciclo"], ["Sumar del 1 al n", "Acumulador paso a paso"]], [["aritmetica", "Sumas Repetidas", "Base de la multiplicación"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Listas, Búsqueda y Complejidad",
        lema: "Organizar colecciones y medir cuántos pasos cuesta buscar",
        temas: [
          crearTema("algo-listas", "Arreglos y Posiciones por Índice", "Una fila numerada de cajitas empezando en cero", 30, [["Índice cero", "Primera posición en 0"], ["Recorrer la lista", "Visitar elemento por elemento"]], [["Leer elemento k", "Ubicar posición exacta"], ["Buscar el máximo", "Comparar uno a uno"]], [["algebra", "Sucesiones Indexadas", "Subíndices a₀, a₁, a₂"]]),
          crearTema("algo-busq", "Búsqueda Lineal vs Búsqueda Binaria", "Revisar todo vs partir a la mitad como en un diccionario", 30, [["Búsqueda lineal", "Revisar uno por uno"], ["Búsqueda binaria", "Descartar la mitad cada paso"]], [["Contar comparaciones", "Peor caso en lista de 16"], ["Elegir estrategia", "Cuándo ordenar primero"]], [["logaritmos-funciones", "Logaritmo Base 2", "Cuántas veces dividir entre 2"]]),
          crearTema("algo-ord", "Ordenamiento Elemental y Notación O(n)", "Poner números en fila y estimar cuánto tarda al crecer", 30, [["Burbuja e inserción", "Comparar vecinos e insertar"], ["Notación Big-O", "Cómo crecen los pasos con n"]], [["Ordenar 4 elementos", "Paso a paso visual"], ["Comparar O(n) vs O(n²)", "Escala con 1,000 datos"]], [["algebra", "Crecimiento Polinomial", "Comparar n y n²"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Funciones, Recursión y Estructuras Lineales",
        lema: "Dividir problemas grandes en piezas pequeñas reutilizables",
        temas: [
          crearTema("algo-func", "Funciones y Parámetros", "Máquinas pequeñas que reciben datos y devuelven un resultado", 30, [["Entrada y salida", "Parámetros y return"], ["Alcance local", "Variables internas vs externas"]], [["Evaluar función simple", "Seguir llamada y retorno"], ["Reutilizar cálculo", "Evitar código duplicado"]], [["logaritmos-funciones", "Concepto de Función", "Regla f(x) de entrada y salida"]]),
          crearTema("algo-rec", "Recursión con Caso Base", "Una función que se llama a sí misma acercándose al final", 30, [["Caso base obligatorio", "Cuándo detenerse"], ["Paso recursivo", "Reducir el problema en 1"]], [["Calcular factorial", "n × (n-1)! hasta 1"], ["Trazar pila de llamadas", "Subir y regresar"]], [["aritmetica", "Inducción Intuitiva", "Paso base y paso siguiente"]]),
          crearTema("algo-pilas", "Pilas (LIFO) y Colas (FIFO)", "Platos apilados vs fila del supermercado", 30, [["Pila: último en entrar, primero en salir", "Push y pop"], ["Cola: primero en entrar, primero en salir", "Enqueue y dequeue"]], [["Simular pila de operaciones", "Verificar paréntesis"], ["Simular cola de turnos", "Orden de atención"]], [["sistemas-senales", "Buffers y Colas", "Flujo ordenado de paquetes"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Árboles, Tablas Hash y Grafos",
        lema: "Conectar nodos, caminos y búsquedas instantáneas",
        temas: [
          crearTema("algo-hash", "Tablas Hash (Diccionarios O(1))", "Convertir una clave en una posición directa de memoria", 30, [["Función hash", "Módulo % tamaño de tabla"], ["Colisiones", "Qué pasa si dos caen igual"]], [["Calcular índice hash", "Clave mod 7"], ["Ventaja de acceso directo", "Buscar en 1 paso promedio"]], [["aritmetica", "Aritmética Modular", "Residuo de división entera"]]),
          crearTema("algo-arb", "Árboles Binarios de Búsqueda", "Menores a la izquierda, mayores a la derecha", 30, [["Raíz, hojas y altura", "Jerarquía de nodos"], ["Recorridos", "Inorden produce lista ordenada"]], [["Insertar nodo", "Comparar desde la raíz"], ["Leer recorrido inorden", "Obtener orden creciente"]], [["geometria", "Jerarquías y Ramas", "Estructura de árbol"]]),
          crearTema("algo-grafos", "Grafos: BFS y DFS", "Recorrer mapas de ciudades por capas o por profundidad", 30, [["Vértices y aristas", "Nodos y conexiones"], ["BFS con cola vs DFS con pila", "Niveles vs caminos largos"]], [["Encontrar ruta mínima sin peso", "Expansión por niveles BFS"], ["Detectar si hay camino", "Visitar nodos conectados"]], [["topologia", "Conectividad en Grafos", "Componentes conexas"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Programación Dinámica y Cálculo Multivariable",
        lema: "Optimizar subproblemas, gradientes y superficies en varias variables",
        temas: [
          crearTema("algo-greedy", "Estrategia Voraz (Greedy) y Optimización", "Tomar la mejor decisión local paso a paso", 30, [["Elección local óptima", "Dar cambio y selección"], ["Cuándo funciona y cuándo falla", "Verificar contraejemplos"]], [["Calcular mínimo de monedas", "Sistema estándar"], ["Seleccionar intervalos", "Ordenar por hora de fin"]], [["aritmetica", "Optimización Discreta", "Mínimo y máximo por pasos"]]),
          crearTema("algo-dp", "Programación Dinámica y Derivadas Parciales", "Guardar subproblemas y medir pendientes en varias variables", 30, [["Tabla bottom-up", "Llenar de menor a mayor"], ["Gradiente ∇f", "Dirección de máximo ascenso"]], [["Llenar tabla Fibonacci", "De 0 a 6 sin repetir"], ["Calcular ∂f/∂x", "Congelar variables restantes"]], [["derivadas-integrales", "Relaciones y Tasas", "Cambio paso a paso"]]),
          crearTema("algo-dijkstra", "Camino Más Corto (Dijkstra) y Lagrange", "Rutas óptimas en redes y restricciones en curvas de nivel", 30, [["Relajación de aristas", "Mejorar distancia acumulada"], ["Multiplicadores de Lagrange", "Óptimos con restricción"]], [["Actualizar distancias", "Comparar ruta directa vs desvío"], ["Trazar árbol mínimo", "4 nodos con pesos"]], [["geometria", "Geodésicas y Planos", "Distancia mínima en red"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Lógica Formal, Ecuaciones Diferenciales y Complejidad",
        lema: "Simular sistemas dinámicos y demostrar corrección algorítmica",
        temas: [
          crearTema("algo-invariantes", "Invariantes, Lógica Formal y EDOs Separables", "Demostrar ciclos y resolver tasas de cambio dy/dt = k·y", 30, [["Invariante de ciclo", "Propiedad siempre verdadera"], ["Variables separables", "Integrar ambos lados + C"]], [["Detectar invariante", "Suma parcial correcta"], ["Resolver dy/dt = ky", "Solución exponencial y₀e^(kt)"]], [["razonamiento-matematico", "Inducción y Lógica", "Condición necesaria y suficiente"]]),
          crearTema("algo-conc", "Concurrencia, Método de Euler y Sistemas Dinámicos", "Avanzar simulaciones paso a paso con Δt y sincronizar hilos", 30, [["Método numérico de Euler", "yₙ₊₁ = yₙ + h·f(tₙ, yₙ)"], ["Candado (Mutex)", "Evitar condiciones de carrera"]], [["Calcular 2 pasos de Euler", "Tabla ordenada"], ["Evitar deadlock", "Orden fijo de candados"]], [["sistemas-senales", "Procesos Paralelos", "Sincronización y estabilidad"]]),
          crearTema("algo-np", "Problemas Tratables vs Intratables (P y NP)", "Por qué verificar una respuesta es más fácil que hallarla", 30, [["Tiempo polinomial P", "Escala manejable"], ["Verificación en NP", "Comprobar solución rápido"]], [["Clasificar complejidad", "O(n log n) vs O(2ⁿ)"], ["Heurísticas prácticas", "Aproximar cuando n es grande"]], [["probabilidad-estadistica", "Algoritmos Aleatorizados", "Uso de muestreo rápido"]]),
        ],
      },
    ],
  },
  {
    id: "termodinamica",
    orden: 10,
    nombre: "Termodinámica",
    icono: "ΔQ",
    lema: "Cómo fluye la energía, el calor y el orden en la materia",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Temperatura, Calor y Presión Intuitiva",
        lema: "Sentir qué es el calor como movimiento microscópico",
        temas: [
          crearTema("termo-temp", "Temperatura vs Calor: Escalas Kelvin y Celsius", "Por qué temperatura no es lo mismo que energía transferida", 30, [["Agitación molecular", "Más rápido = más temperatura"], ["Cero absoluto (0 K)", "Escala Kelvin sin negativos"]], [["Convertir °C a K", "Sumar 273.15 paso a paso"], ["Distinguir calor y T", "Taza caliente vs alberca tibia"]], [["aritmetica", "Sumas y Escalas", "Desplazamiento de cero"]]),
          crearTema("termo-presion", "Presión, Volumen y Gas en un Recipiente", "Choques de partículas contra las paredes", 30, [["Fuerza sobre área", "P = F / A en Pascales"], ["Volumen en m³ y litros", "1000 litros = 1 m³"]], [["Calcular presión simple", "Dividir fuerza entre área"], ["Convertir litros a m³", "Unidades SI exactas"]], [["geometria", "Área y Volumen", "Superficie de contacto"]]),
          crearTema("termo-ley0", "Ley Cero y Equilibrio Térmico", "Dos cuerpos en contacto terminan a la misma temperatura", 30, [["Flujo espontáneo", "De mayor a menor temperatura"], ["Termómetro como testigo", "Equilibrio transitivo"]], [["Predecir sentido del calor", "Cuál se enfría y cuál se calienta"], ["Temperatura de mezcla", "Equilibrio simple igual masa"]], [["algebra", "Igualdad Transitiva", "Si A=C y B=C entonces A=B"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Gases Ideales y Trabajo Mecánico",
        lema: "Comprimir o expandir un pistón mueve energía",
        temas: [
          crearTema("termo-ideal", "Ecuación del Gas Ideal (PV = nRT)", "Relación directa entre presión, volumen, moles y temperatura", 30, [["Cada letra explicada", "P en Pa, V en m³, n en mol, T en K"], ["Constante R", "8.314 J/(mol·K)"]], [["Despejar P o V", "Sustituir con unidades SI"], ["Efecto de calentar", "A volumen fijo sube la presión"]], [["algebra", "Despeje de Variables", "Aislar una incógnita"]]),
          crearTema("termo-trabajo", "Trabajo de Expansión (W = P·ΔV)", "Empujar un émbolo contra una presión constante", 30, [["Signo del trabajo", "Se expande (+) o se comprime (-)"], ["Unidades en Joules", "Pa × m³ = J"]], [["Calcular W isobárico", "P multiplicado por (V₂ - V₁)"], ["Interpretar área en P-V", "Rectángulo bajo la curva"]], [["derivadas-integrales", "Área Bajo la Curva", "Base de la integral"]]),
          crearTema("termo-calor", "Calor Sensible y Capacidad Calorífica", "Cuánta energía pide 1 kg de material para subir 1 K", 30, [["Q = m·c·ΔT", "Masa, calor específico y cambio ΔT"], ["Calor latente", "Cambiar de fase sin subir T"]], [["Calcular Q para calentar agua", "c = 4184 J/(kg·K)"], ["Identificar cambio de fase", "Meseta de temperatura"]], [["aritmetica", "Proporcionalidad Directa", "Producto de tres factores"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Primera Ley y Procesos Termodinámicos",
        lema: "La energía nunca desaparece: solo se transforma",
        temas: [
          crearTema("termo-ley1", "Primera Ley: ΔU = Q - W", "Balance bancario de energía interna en un sistema", 30, [["Energía interna U", "Energía total guardada dentro"], ["Balance Q - W", "Lo que entra menos lo que gasta"]], [["Calcular ΔU", "Restar trabajo al calor"], ["Proceso adiabático", "Q = 0 entonces ΔU = -W"]], [["algebra", "Balance de Signos", "Entradas positivas, salidas negativas"]]),
          crearTema("termo-procesos", "Isotérmico, Isobárico, Isocórico y Adiabático", "Cuatro formas clásicas de transformar un gas", 30, [["Qué variable queda fija", "T, P, V o Q = 0"], ["Trabajo isotérmico", "W = nRT ln(V₂/V₁)"]], [["Identificar el proceso", "Leer gráfica P-V"], ["Trabajo a V constante", "Si ΔV = 0 entonces W = 0"]], [["logaritmos-funciones", "Logaritmo Natural", "Área bajo 1/V"]]),
          crearTema("termo-entalpia", "Entalpía (H = U + PV) a Presión Constante", "Medir el calor útil en recipientes abiertos a la atmósfera", 30, [["Definición de entalpía", "Incluye energía de desplazamiento"], ["ΔH en reacciones", "Exotérmica (<0) vs endotérmica (>0)"]], [["Calcular ΔH simple", "ΔU + P·ΔV"], ["Clasificar reacción", "Libera o absorbe calor"]], [["derivadas-integrales", "Diferenciales Exactas", "Funciones de estado"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Segunda Ley, Entropía y Ciclos Térmicos",
        lema: "Por qué los procesos tienen una sola dirección natural",
        temas: [
          crearTema("termo-entropia", "Entropía (ΔS = Q_rev / T)", "Medida de dispersión energética y dirección del tiempo", 30, [["Dispersión de energía", "Más estados posibles = mayor S"], ["ΔS del universo ≥ 0", "Irreversibilidad natural"]], [["Calcular ΔS isotérmico", "Dividir Q entre T en Kelvin"], ["Evaluar espontaneidad", "Signo de ΔS total"]], [["probabilidad-estadistica", "Microestados", "Conteo de configuraciones"]]),
          crearTema("termo-maquinas", "Máquinas Térmicas y Eficiencia (η)", "Por qué ningún motor convierte el 100% del calor en trabajo", 30, [["Foco caliente y foco frío", "Q_H entra, W sale, Q_C se rechaza"], ["Eficiencia η = W / Q_H", "Siempre menor que 1"]], [["Calcular eficiencia real", "1 - Q_C / Q_H"], ["Trabajo neto de ciclo", "Diferencia Q_H - Q_C"]], [["aritmetica", "Razones y Porcentajes", "Fracción útil de energía"]]),
          crearTema("termo-carnot", "Ciclo de Carnot (Límite Teórico)", "La eficiencia máxima permitida por las leyes de la física", 30, [["Dos isotermas y dos adiabáticas", "Ciclo reversible ideal"], ["η_Carnot = 1 - T_C / T_H", "Requiere temperaturas en Kelvin"]], [["Calcular techo de Carnot", "Usar T en K obligatoriamente"], ["Comparar motor real", "Detectar afirmación imposible"]], [["algebra", "Cotas y Desigualdades", "η_real ≤ η_Carnot"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Potenciales Termodinámicos y Energía Libre",
        lema: "Predecir equilibrio químico y mecánico con funciones de estado",
        temas: [
          crearTema("termo-gibbs", "Energía Libre de Gibbs (G = H - TS)", "El criterio de espontaneidad a presión y temperatura constantes", 30, [["Competencia entalpía vs entropía", "ΔG = ΔH - T·ΔS"], ["ΔG < 0 espontáneo", "ΔG = 0 en equilibrio"]], [["Calcular ΔG", "Sustituir ΔH, T(K) y ΔS"], ["Predecir temperatura crítica", "Cuando ΔH = T·ΔS"]], [["algebra", "Ecuación Lineal en T", "Cambio de signo en T"]]),
          crearTema("termo-helmholtz", "Energía de Helmholtz (F = U - TS) y Maxwell", "Trabajo máximo disponible a volumen constante", 30, [["Trabajo máximo isotérmico", "W_max = -ΔF"], ["Relaciones de Maxwell", "Igualdad de derivadas cruzadas"]], [["Calcular ΔF", "ΔU - T·ΔS"], ["Conectar variables", "Usar simetría de derivadas"]], [["calculo-multivariable", "Derivadas Parciales Cruzadas", "Igualdad de Clairaut"]]),
          crearTema("termo-fases", "Diagramas de Fase y Ecuación de Clapeyron", "Fronteras entre sólido, líquido y gas", 30, [["Punto triple y punto crítico", "Coexistencia de tres fases"], ["Pendiente dP/dT", "Relaciona ΔH con ΔV"]], [["Leer diagrama P-T", "Identificar fase según P y T"], ["Estimar cambio de ebullición", "A mayor altura menor P"]], [["derivadas-integrales", "Pendiente de Curva", "Razón dP/dT"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Termodinámica Estadística y Transferencia",
        lema: "Unir el mundo cuántico de partículas con el diseño térmico",
        temas: [
          crearTema("termo-boltzmann", "Entropía de Boltzmann (S = k_B · ln Ω)", "Contar microestados conecta probabilidad y calor", 30, [["Constante de Boltzmann k_B", "1.38 × 10⁻²³ J/K"], ["Multiplicidad Ω", "Número de arreglos posibles"]], [["Calcular S con Ω", "Evaluar k_B ln(Ω)"], ["Comparar dos sistemas", "Más volumen = más Ω"]], [["probabilidad-estadistica", "Combinatoria", "Conteo de configuraciones"]]),
          crearTema("termo-conduccion", "Conducción de Calor (Ley de Fourier)", "Cómo viaja el calor a través de una pared sólida", 30, [["Gradiente térmico", "Diferencia de T entre espesor Δx"], ["Conductividad k", "Metales vs aislantes"]], [["Calcular flujo de calor", "q = -k·A·(ΔT/Δx)"], ["Elegir aislante", "Menor k reduce pérdidas"]], [["calculo-multivariable", "Gradiente ∇T", "Dirección de mayor cambio"]]),
          crearTema("termo-ciclos-ing", "Ciclos Otto, Rankine y Refrigeración (COP)", "Motores reales, turbinas y bombas de calor", 30, [["Coeficiente de desempeño COP", "Calor movido / trabajo invertido"], ["Razón de compresión", "Impacto en eficiencia Otto"]], [["Calcular COP refrigerador", "Q_C / W"], ["Balance energético de turbina", "Flujo másico y entalpías"]], [["ecuaciones-diferenciales", "Balances Dinámicos", "Tasas de cambio dE/dt"]]),
        ],
      },
    ],
  },
  {
    id: "calculo-multivariable",
    orden: 11,
    nombre: "Cálculo Multivariable",
    icono: "∇f",
    lema: "Superficies, colinas y flujos en el espacio 3D",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Funciones de Varias Variables y Mapas de Altura",
        lema: "Imaginar z = f(x, y) como una montaña con curvas de nivel",
        temas: [
          crearTema("multi-dom", "Funciones f(x, y) y Evaluación en 2D/3D", "Dar dos coordenadas de entrada para obtener una altura", 30, [["Dos entradas independientes", "Par ordenado (x, y)"], ["Altura z = f(x, y)", "Superficie en el espacio"]], [["Evaluar f(x, y)", "Sustituir x e y con cuidado"], ["Hallar dominio natural", "Evitar raíces negativas y /0"]], [["algebra", "Sustitución Múltiple", "Evaluar dos variables"]]),
          crearTema("multi-nivel", "Curvas de Nivel (Mapas Topográficos)", "Cortar la montaña con pisos horizontales z = c", 30, [["Líneas de igual altura", "f(x, y) = c"], ["Líneas juntas = pendiente fuerte", "Separadas = terreno plano"]], [["Identificar curva de nivel", "x² + y² = c son círculos"], ["Leer inclinación", "Comparar separación de curvas"]], [["geometria", "Círculos y Elipses", "Secciones cónicas en el plano"]]),
          crearTema("multi-lim", "Límites y Continuidad en Varias Variables", "Acercarse a un punto por diferentes caminos", 30, [["Infinitos caminos en el plano", "Rectas y parábolas"], ["Si dos rutas dan distinto", "El límite no existe"]], [["Probar camino y = mx", "Evaluar si depende de m"], ["Límite continuo directo", "Polinomios en (x, y)"]], [["derivadas-integrales", "Límites en 1 Variable", "Base del acercamiento"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Derivadas Parciales y Plano Tangente",
        lema: "Medir la pendiente caminando solo hacia el este o solo hacia el norte",
        temas: [
          crearTema("multi-parcial", "Derivadas Parciales (∂f/∂x y ∂f/∂y)", "Derivar respecto a una variable congelando las demás", 30, [["Símbolo ∂ (del parcial)", "Cambia una, las otras son constantes"], ["Pendiente en dirección x o y", "Cortes verticales"]], [["Calcular ∂f/∂x", "Tratar y como número fijo"], ["Evaluar pendiente en punto", "Sustituir (x₀, y₀)"]], [["derivadas-integrales", "Reglas de Derivación 1D", "Potencia, producto y cadena"]]),
          crearTema("multi-tangente", "Plano Tangente y Aproximación Lineal", "Apoyar una hoja plana sobre una superficie curva", 30, [["Ecuación del plano tangente", "z₀ + fx·Δx + fy·Δy"], ["Diferencial total dz", "Estimar error pequeño"]], [["Construir plano tangente", "Calcular z₀, fx y fy"], ["Aproximar f(1.02, 2.01)", "Usar diferenciales Δx, Δy"]], [["algebra", "Ecuación del Plano", "Combinación lineal en 3D"]]),
          crearTema("multi-cadena", "Regla de la Cadena Multivariable", "Cuando x(t) e y(t) se mueven con el tiempo", 30, [["Diagrama de árbol", "Sumar rutas ∂f/∂x·dx/dt + ∂f/∂y·dy/dt"], ["Derivación implícita", "dy/dx = -Fx / Fy"]], [["Aplicar regla de la cadena", "Sustituir t al final"], ["Hallar pendiente implícita", "Usar cociente de parciales"]], [["derivadas-integrales", "Regla de la Cadena 1D", "Composición de funciones"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Gradiente, Derivada Direccional y Optimización",
        lema: "La brújula matemática que apunta cuesta arriba",
        temas: [
          crearTema("multi-grad", "Vector Gradiente (∇f)", "El vector formado por las derivadas parciales", 30, [["Operador nabla ∇", "(∂f/∂x, ∂f/∂y)"], ["Dirección de máximo ascenso", "Perpendicular a curvas de nivel"]], [["Calcular ∇f(x, y)", "Formar vector de parciales"], ["Hallar razón máxima", "Magnitud ||∇f||"]], [["geometria", "Vectores y Norma", "Dirección y tamaño"]]),
          crearTema("multi-dir", "Derivada Direccional (D_u f)", "Medir la pendiente si caminas en cualquier ángulo u", 30, [["Vector unitario obligatorio", "Normalizar u dividido entre ||u||"], ["Producto punto ∇f · u", "Proyección del gradiente"]], [["Normalizar dirección", "Dividir por √(a² + b²)"], ["Calcular D_u f", "Producto escalar ∇f · u"]], [["trigonometria", "Proyección Escalar", "Producto punto y coseno"]]),
          crearTema("multi-opt", "Máximos, Mínimos y Multiplicadores de Lagrange", "Encontrar cimas, valles, sillas y óptimos con restricción", 30, [["Puntos críticos ∇f = 0", "Matriz Hessiana H"], ["Lagrange ∇f = λ∇g", "Tangencia con la restricción"]], [["Clasificar punto crítico", "Determinante D = fxx·fyy - fxy²"], ["Optimizar con restricción", "Resolver sistema con λ"]], [["algebra", "Sistemas de Ecuaciones", "Despejar λ, x, y"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Integrales Múltiples y Cambio de Coordenadas",
        lema: "Sumar volúmenes y masas sobre regiones curvas",
        temas: [
          crearTema("multi-doble", "Integrales Dobles Iteradas", "Integrar primero en una dirección y luego barrer la otra", 30, [["Fubini en rectángulos", "dx dy o dy dx"], ["Volumen bajo z = f(x, y)", "Suma de prismas finos"]], [["Evaluar integral iterada", "De adentro hacia afuera"], ["Invertir orden de integración", "Dibujar la región 2D"]], [["derivadas-integrales", "Integral Definida 1D", "Antiderivada en límites"]]),
          crearTema("multi-polares", "Coordenadas Polares, Cilíndricas y Esféricas", "Adaptar la malla a círculos, tubos y esferas", 30, [["Factor Jacobiano r", "dA = r dr dθ en polares"], ["Esféricas ρ² sin(φ)", "Elemento de volumen 3D"]], [["Integrar sobre disco", "Usar r dr dθ"], ["Convertir x² + y²", "Simplificar a r²"]], [["trigonometria", "Coordenadas Polares", "x = r cos θ, y = r sin θ"]]),
          crearTema("multi-centro", "Masa, Centro de Masa y Jacobiano General", "Calcular el punto de equilibrio de una placa no uniforme", 30, [["Densidad variable ρ(x, y)", "Masa = ∫∫ ρ dA"], ["Jacobiano ∂(x,y)/∂(u,v)", "Factor de estiramiento de área"]], [["Calcular masa total", "Integrar densidad en región"], ["Calcular Jacobiano 2×2", "Determinante de derivadas"]], [["algebra", "Determinantes 2×2", "ad - bc como área"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Campos Vectoriales, Divergencia y Rotacional",
        lema: "Describir vientos, corrientes de agua y campos de fuerza",
        temas: [
          crearTema("multi-campos", "Campos Vectoriales y Campos Conservativos", "Cada punto del espacio tiene una flecha asignada", 30, [["Campo F(x, y)", "Flecha en cada punto"], ["Potencial escalar φ", "F = ∇φ si es conservativo"]], [["Verificar si es conservativo", "Comprobar ∂Q/∂x = ∂P/∂y"], ["Hallar función potencial", "Integrar componente a componente"]], [["cinematica-dinamica", "Trabajo y Energía Potencial", "Fuerza conservativa"]]),
          crearTema("multi-div-rot", "Divergencia (∇·F) y Rotacional (∇×F)", "Medir si un fluido se expande o si hace remolinos", 30, [["Divergencia: fuentes y sumideros", "∂P/∂x + ∂Q/∂y + ∂R/∂z"], ["Rotacional: giro local", "Producto cruz simbólico con ∇"]], [["Calcular divergencia", "Sumar parciales directas"], ["Calcular rotacional 2D/3D", "Detectar giro del campo"]], [["electromagnetismo", "Ecuaciones de Maxwell", "Uso directo de div y rot"]]),
          crearTema("multi-linea", "Integrales de Línea y Superficie", "Sumar trabajo a lo largo de un camino o flujo por una red", 30, [["Parametrizar curva r(t)", "∫ F(r(t)) · r'(t) dt"], ["Flujo por superficie", "∫∫ F · n dS"]], [["Calcular integral de línea", "Sustituir r(t) y dr"], ["Usar potencial en extremos", "φ(B) - φ(A) si es conservativo"]], [["derivadas-integrales", "Curvas Paramétricas", "Vector velocidad r'(t)"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Teoremas Integrales de Green, Stokes y Gauss",
        lema: "Unificar fronteras e interiores en el espacio 3D",
        temas: [
          crearTema("multi-green", "Teorema de Green en el Plano", "Cambiar una integral por el borde cerrado en una integral doble", 30, [["Curva cerrada simple", "Orientación antihoraria"], ["∮ P dx + Q dy = ∫∫ (∂Q/∂x - ∂P/∂y) dA", "Relación borde-interior"]], [["Aplicar Green", "Simplificar integral cerrada"], ["Calcular área con borde", "Elegir P y Q con ∂Q/∂x - ∂P/∂y = 1"]], [["geometria", "Área de Polígonos y Curvas", "Medición por contorno"]]),
          crearTema("multi-stokes", "Teorema de Stokes", "Generalizar Green a superficies curvas en 3D", 30, [["Circulación en borde C", "Igual al flujo del rotacional"], ["Regla de la mano derecha", "Orientar borde y normal n"]], [["Convertir línea a superficie", "Evaluar ∫∫ (∇×F) · n dS"], ["Elegir superficie más simple", "Tapa plana con mismo borde"]], [["geometria-diferencial", "Superficies Orientables", "Normal unitaria continua"]]),
          crearTema("multi-gauss", "Teorema de la Divergencia (Gauss)", "El flujo total que sale de una caja es la suma de fuentes dentro", 30, [["Superficie cerrada S", "Encierra volumen V"], ["∯ F · n dS = ∫∫∫ (∇·F) dV", "Ahorra parametrizar caras"]], [["Evaluar flujo cerrado", "Calcular ∇·F e integrar en V"], ["Flujo en esfera o cubo", "Aplicar volumen conocido"]], [["electromagnetismo", "Ley de Gauss Eléctrica", "Flujo proporcional a carga"]]),
        ],
      },
    ],
  },
  {
    id: "ecuaciones-diferenciales",
    orden: 12,
    nombre: "Ecuaciones Diferenciales",
    icono: "y'",
    lema: "Predecir el futuro de un sistema a partir de cómo cambia hoy",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Modelado con Tasas de Cambio y Campos de Pendientes",
        lema: "Traducir frases de cambio a ecuaciones con derivadas",
        temas: [
          crearTema("edo-que", "Qué es una EDO y Verificar Soluciones", "Una ecuación cuya incógnita es una función completa", 30, [["Orden de una EDO", "La derivada más alta que aparece"], ["Verificar solución", "Derivar y sustituir para comprobar"]], [["Identificar orden y linealidad", "Clasificar ecuación dada"], ["Comprobar si y(t) cumple", "Sustituir y e y'"]], [["derivadas-integrales", "Derivadas Elementales", "Exponencial, seno y potencia"]]),
          crearTema("edo-campos", "Campos de Pendientes y Condición Inicial", "Dibujar pequeñas flechas de dirección para ver la curva", 30, [["Sin resolver con fórmulas", "Evaluar dy/dx en puntos (x, y)"], ["Condición inicial y(x₀) = y₀", "Elegir una única curva entre muchas"]], [["Leer pendiente en punto", "Sustituir (x, y) en y'"], ["Hallar constante C", "Aplicar y(0) = y₀"]], [["geometria", "Rectas Tangentes", "Inclinación local"]]),
          crearTema("edo-euler", "Método Numérico de Euler", "Avanzar paso a paso con pequeños saltos Δt", 30, [["Fórmula yₙ₊₁ = yₙ + h·f(tₙ, yₙ)", "Paso h pequeño"], ["Aproximación computacional", "Cuando no hay fórmula cerrada"]], [["Calcular 2 pasos de Euler", "Tabla ordenada paso a paso"], ["Efecto de reducir h", "Mayor precisión"]], [["algoritmos-programacion", "Ciclos Iterativos", "Actualizar estado en bucle"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "EDOs de Primer Orden Exactas y Separables",
        lema: "Separar variables y resolver crecimientos naturales",
        temas: [
          crearTema("edo-sep", "Variables Separables", "Juntar todo lo de y de un lado y todo lo de x del otro", 30, [["Forma dy/dx = g(x)·h(y)", "Separar dy/h(y) = g(x)dx"], ["Integrar ambos lados", "Agregar +C una sola vez"]], [["Resolver crecimiento y' = ky", "Solución y = C·e^(kt)"], ["Enfriamiento de Newton", "Separar T - T_amb"]], [["derivadas-integrales", "Integrales Inmediatas", "Logaritmo y exponencial"]]),
          crearTema("edo-lin1", "Lineales de Primer Orden y Factor Integrante", "Resolver y' + P(x)y = Q(x) convirtiendo el lado izquierdo en producto", 30, [["Factor integrante μ(x) = e^(∫P dx)", "Multiplica toda la ecuación"], ["Regla del producto inversa", "(μ·y)' = μ·Q"]], [["Calcular μ(x)", "Integrar P(x) primero"], ["Resolver circuito RC / mezcla", "Hallar solución general"]], [["logaritmos-funciones", "Propiedad e^(ln u) = u", "Simplificar factor integrante"]]),
          crearTema("edo-exactas", "EDOs Exactas y Sustituciones", "Reconocer la diferencial total de una función M dx + N dy = 0", 30, [["Condición ∂M/∂y = ∂N/∂x", "Mismo criterio que campo conservativo"], ["Ecuación de Bernoulli", "Sustitución v = y^(1-n)"]], [["Verificar exactitud", "Comparar derivadas parciales"], ["Hallar familia implícita", "F(x, y) = C"]], [["calculo-multivariable", "Diferencial Total dF", "Integración parcial"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "EDOs Lineales de Segundo Orden y Oscilaciones",
        lema: "Resortes, péndulos y circuitos RLC con coeficientes constantes",
        temas: [
          crearTema("edo-hom2", "Ecuación Característica (ay'' + by' + cy = 0)", "Probar y = e^(rt) convierte derivadas en un polinomio", 30, [["Polinomio ar² + br + c = 0", "Tres casos del discriminante"], ["Raíces reales, repetidas o complejas", "Exponenciales vs senos y cosenos"]], [["Resolver raíces reales distintas", "C₁e^(r₁t) + C₂e^(r₂t)"], ["Raíces complejas α ± iβ", "e^(αt)(C₁cos βt + C₂sin βt)"]], [["algebra", "Fórmula General Cuadrática", "Discriminante b² - 4ac"]]),
          crearTema("edo-nohom", "Coeficientes Indeterminados y Resonancia", "Añadir una fuerza externa f(t) al sistema", 30, [["Solución = homogénea + particular", "y = y_h + y_p"], ["Resonancia", "Cuando la frecuencia externa iguala la natural"]], [["Proponer y_p adecuada", "Polinomio, exponencial o trigonométrica"], ["Detectar resonancia", "Multiplicar por t si ya está en y_h"]], [["trigonometria", "Frecuencia y Amplitud", "Oscilación forzada"]]),
          crearTema("edo-resortes", "Movimiento Armónico Simple y Amortiguado", "Interpretar masa, fricción y rigidez en física", 30, [["m x'' + c x' + k x = 0", "Fricción c decide amortiguamiento"], ["Subamortiguado, crítico y sobreamortiguado", "Oscila o regresa lento"]], [["Calcular frecuencia natural ω₀", "√(k / m)"], ["Clasificar amortiguamiento", "Signo de c² - 4mk"]], [["cinematica-dinamica", "Segunda Ley de Newton", "F = ma con resorte"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Transformada de Laplace",
        lema: "Convertir ecuaciones diferenciales en álgebra de fracciones",
        temas: [
          crearTema("edo-lap-def", "Definición y Tabla Básica de Laplace", "Pasar del tiempo t al dominio de frecuencia s", 30, [["Operador L{f(t)} = ∫₀^∞ e^(-st) f(t) dt", "Linealidad"], ["Transformadas clave", "1/s, n!/s^(n+1), 1/(s-a)"]], [["Transformar polinomios y e^(at)", "Usar tabla directamente"], ["Usar linealidad", "Separar suma de términos"]], [["derivadas-integrales", "Integrales Impropias", "Límite en infinito"]]),
          crearTema("edo-lap-edo", "Resolver EDOs con Condiciones Iniciales", "L{y'} = sY(s) - y(0) absorbe el estado inicial", 30, [["Derivadas a multiplicación por s", "Despejar Y(s) algebraicamente"], ["Fracciones parciales", "Preparar para transformada inversa"]], [["Transformar EDO completa", "Incluir y(0) y y'(0)"], ["Aplicar Laplace inversa", "Recuperar y(t)"]], [["algebra", "Fracciones Parciales", "Descomponer denominadores"]]),
          crearTema("edo-lap-imp", "Escalón Unitario y Delta de Dirac (Impulsos)", "Encender un interruptor o dar un golpe instantáneo", 30, [["Escalón u(t - a)", "Enciende en t = a"], ["Delta δ(t - a)", "Impulso unitario en un instante"]], [["Modelar fuerza por tramos", "Escribir con escalones"], ["Transformar impulso", "L{δ(t-a)} = e^(-as)"]], [["sistemas-senales", "Respuesta al Impulso", "Convolución en sistemas"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Sistemas de EDOs y Plano de Fase",
        lema: "Múltiples variables interactuando: presa-depredador y estabilidad",
        temas: [
          crearTema("edo-sist", "Sistemas Lineales x' = Ax y Valores Propios", "Resolver varias ecuaciones acopladas con matrices", 30, [["Forma matricial", "Vector x' = A·x"], ["Eigenvalores λ y eigenvectores v", "Soluciones e^(λt)·v"]], [["Calcular eigenvalores 2×2", "det(A - λI) = 0"], ["Escribir solución general", "Combinación de modos propios"]], [["algebra", "Valores y Vectores Propios", "Polinomio característico"]]),
          crearTema("edo-fase", "Plano de Fase y Estabilidad (Nodos, Sillas, Focos)", "Ver si las trayectorias caen al equilibrio o escapan", 30, [["Parte real de λ", "Negativa = estable; positiva = inestable"], ["Retrato de fase", "Trayectorias en (x, y)"]], [["Clasificar punto de equilibrio", "Estable, silla o centro"], ["Interpretar foco espiral", "Eigenvalores complejos"]], [["geometria", "Direcciones Propias", "Ejes de contracción/expansión"]]),
          crearTema("edo-nolin", "Linealización de Sistemas No Lineales", "Aproximar cerca de un equilibrio con la matriz Jacobiana", 30, [["Puntos de equilibrio f(x, y) = 0", "Donde nada cambia"], ["Matriz Jacobiana J", "Derivadas parciales en el equilibrio"]], [["Hallar puntos de equilibrio", "Igualar derivadas a cero"], ["Calcular Jacobiana 2×2", "Evaluar estabilidad local"]], [["calculo-multivariable", "Matriz Jacobiana", "Aproximación lineal local"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Series de Potencias y Ecuaciones en Derivadas Parciales",
        lema: "Ondas, calor y funciones especiales en la frontera de la física",
        temas: [
          crearTema("edo-series", "Soluciones en Series de Potencias", "Construir la función término a término Σ aₙ xⁿ", 30, [["Sustituir serie en EDO", "Alinear índices de potencias"], ["Relación de recurrencia", "Cada aₙ sale de los anteriores"]], [["Hallar primeros 4 términos", "Igualar coeficientes a cero"], ["Identificar punto ordinario", "Donde coeficientes no se anulan"]], [["analisis-matematico", "Series de Potencias", "Radio de convergencia"]]),
          crearTema("edo-edp", "Introducción a EDPs: Calor, Onda y Laplace", "Cuando la función depende del espacio x y del tiempo t", 30, [["Separación de variables", "Proponer u(x, t) = X(x)·T(t)"], ["Condiciones de frontera", "Extremos fijos o aislados"]], [["Separar ecuación del calor", "Obtener dos EDOs ligadas por -λ"], ["Interpretar difusión", "Suavizado de temperatura"]], [["termodinamica", "Ecuación del Calor", "Difusión térmica en barra"]]),
          crearTema("edo-fourier", "Series de Fourier en Condiciones de Frontera", "Sumar ondas seno y coseno para ajustar la forma inicial", 30, [["Ortogonalidad de senos", "Aislar cada coeficiente bₙ"], ["Superposición modal", "Cada frecuencia decae distinto"]], [["Calcular coeficiente modal", "Proyectar condición inicial"], ["Predecir estado a largo plazo", "Sobrevive el modo fundamental"]], [["sistemas-senales", "Espectro de Fourier", "Descomposición en armónicos"]]),
        ],
      },
    ],
  },
  {
    id: "geometria-diferencial",
    orden: 17,
    nombre: "Geometría Diferencial",
    icono: "κ",
    lema: "Medir qué tanto se dobla una curva o un espacio curvo",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Curvas Paramétricas y Longitud de Arco",
        lema: "Describir caminos suaves y medir su distancia exacta",
        temas: [
          crearTema("gdiff-param", "Curvas en 2D y 3D: Vector Posición r(t)", "Seguir una partícula con el tiempo t", 30, [["Curva parametrizada r(t)", "(x(t), y(t), z(t))"], ["Vector tangente r'(t)", "Velocidad instantánea del trazo"]], [["Evaluar r(t) y r'(t)", "Derivar componente a componente"], ["Curva regular r'(t) ≠ 0", "Sin picos ni paradas"]], [["derivadas-integrales", "Derivadas Vectoriales", "Velocidad tangente"]]),
          crearTema("gdiff-arco", "Longitud de Arco y Rapidez Unitaria", "Medir metros reales recorridos sobre el alambre curvo", 30, [["Elemento ds = ||r'(t)|| dt", "Teorema de Pitágoras infinitesimal"], ["Parámetro natural s", "Recorrer a rapidez constante 1"]], [["Calcular longitud de curva", "Integrar ||r'(t)||"], ["Reparametrizar por arco", "Expresar t en función de s"]], [["geometria", "Distancia Euclidiana", "Base de la métrica"]]),
          crearTema("gdiff-tang", "Vector Tangente Unitario T(s)", "La flecha de dirección pura de tamaño 1", 30, [["Normalización T = r'/||r'||", "Solo dirección sin rapidez"], ["Ortogonalidad T · T' = 0", "Si ||T||=1, su derivada es perpendicular"]], [["Calcular T(t)", "Dividir r'(t) entre su norma"], ["Comprobar perpendicularidad", "Producto punto igual a cero"]], [["trigonometria", "Vectores Unitarios", "Dirección en el círculo unitario"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Curvatura, Torsión y Marco de Frenet-Serret",
        lema: "Cómo gira el volante y cómo se tuerce una montaña rusa en 3D",
        temas: [
          crearTema("gdiff-curv", "Curvatura κ y Radio de Osculación", "Qué tan cerrada es una vuelta en el camino", 30, [["κ = ||dT/ds||", "Cero en una recta, 1/R en un círculo"], ["Círculo osculador", "El círculo que mejor abraza la curva"]], [["Calcular κ de un círculo", "Resultado constante 1/R"], ["Evaluar κ(t)", "Usar ||r' × r''|| / ||r'||³"]], [["cinematica-dinamica", "Aceleración Centrípeta", "v² / R = κ v²"]]),
          crearTema("gdiff-frenet", "Triedro de Frenet-Serret (T, N, B)", "Tres ejes ortogonales que viajan pegados a la curva", 30, [["Normal principal N", "Apunta al centro de curvatura"], ["Binormal B = T × N", "Perpendicular al plano del giro"]], [["Construir N y B", "Producto cruz unitario"], ["Identificar plano osculador", "Generado por T y N"]], [["algebra", "Producto Cruz en 3D", "Base ortonormal derecha"]]),
          crearTema("gdiff-torsion", "Torsión τ: Salirse del Plano", "Medir qué tanto se levanta una hélice de su plano", 30, [["Torsión τ = 0 en curvas planas", "Solo curvas 3D tienen τ ≠ 0"], ["Fórmulas de Frenet", "T' = κN, N' = -κT + τB, B' = -τN"]], [["Detectar curva plana", "Comprobar τ = 0"], ["Torsión de hélice circular", "Constante no nula"]], [["calculo-multivariable", "Determinante Triple", "Producto mixto (r', r'', r''')"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Superficies Paramétricas y Primera Forma Fundamental",
        lema: "Medir distancias y ángulos directamente sobre una tela curva",
        temas: [
          crearTema("gdiff-sup", "Superficies r(u, v) y Plano Tangente", "Dos coordenadas (u, v) dibujan una sábana en 3D", 30, [["Vectores tangentes r_u y r_v", "Derivadas parciales de r"], ["Normal unitaria n", "(r_u × r_v) / ||r_u × r_v||"]], [["Calcular r_u y r_v", "Base del plano tangente"], ["Hallar normal n", "Producto cruz normalizado"]], [["calculo-multivariable", "Derivadas Parciales", "Tangentes coordenados"]]),
          crearTema("gdiff-1ff", "Primera Forma Fundamental (E, F, G)", "La regla métrica para medir longitudes sin salir de la superficie", 30, [["E = r_u·r_u, F = r_u·r_v, G = r_v·r_v", "Productos internos locales"], ["ds² = E du² + 2F dudv + G dv²", "Métrica de Riemann en 2D"]], [["Calcular E, F, G", "Tres productos punto"], ["Medir ángulo entre curvas", "Usar F y √(EG)"]], [["geometria", "Teorema de Pitágoras Generalizado", "Métrica con término cruzado F"]]),
          crearTema("gdiff-area", "Elemento de Área y Mapeos Conformes", "Calcular área curva con √(EG - F²)", 30, [["dA = √(EG - F²) du dv", "Norma del producto cruz"], ["Isometrías vs conformes", "Preservan distancia vs preservan ángulos"]], [["Calcular área de parche", "Integrar √(EG - F²)"], ["Reconocer isometría", "Cilindro y plano tienen igual métrica"]], [["calculo-multivariable", "Integrales de Superficie", "Área sobre variedades"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Segunda Forma Fundamental y Curvatura de Gauss",
        lema: "Distinguir una hoja doblada de una cáscara de huevo o silla de montar",
        temas: [
          crearTema("gdiff-2ff", "Segunda Forma Fundamental (e, f, g) y Operador de Forma", "Cuánto se despega la superficie de su plano tangente", 30, [["Coeficientes e = r_uu·n, f = r_uv·n, g = r_vv·n", "Proyección sobre normal n"], ["Curvatura normal", "Depende de la dirección elegida"]], [["Calcular e, f, g", "Proyectar segundas derivadas en n"], ["Evaluar curvatura normal", "(e u'² + 2f u'v' + g v'²) / I"]], [["calculo-multivariable", "Matriz Hessiana", "Curvatura en varias direcciones"]]),
          crearTema("gdiff-k", "Curvaturas Principales (k₁, k₂), Media H y Gaussiana K", "El producto y promedio de las curvaturas máxima y mínima", 30, [["K = k₁ · k₂", "Elíptico (>0), hiperbólico (<0), parabólico (=0)"], ["H = (k₁ + k₂)/2", "Superficies mínimas tienen H = 0 (pompas de jabón)"]], [["Clasificar punto en superficie", "Esfera (+), silla (-), cilindro (0)"], ["Calcular K con (eg - f²)/(EG - F²)", "Fórmula directa"]], [["algebra", "Valores Propios de 2×2", "k₁ y k₂ son eigenvalores"]]),
          crearTema("gdiff-egregium", "Teorema Egregium de Gauss", "Por qué no puedes envolver una naranja con papel sin arrugarlo", 30, [["K depende solo de E, F, G", "Es una propiedad intrínseca"], ["No hay mapa plano perfecto", "Tierra (K>0) vs plano (K=0)"]], [["Verificar invariancia isométrica", "Misma métrica implica misma K"], ["Explicar distorsión de mapas", "Consecuencia de K ≠ 0"]], [["topologia", "Invariantes Geométricos", "Propiedades que sobreviven"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Geodésicas y Transporte Paralelo",
        lema: "El camino más recto posible para una hormiga que vive en la superficie",
        temas: [
          crearTema("gdiff-geod", "Ecuación de las Geodésicas", "Curvas cuya aceleración solo apunta perpendicular a la superficie", 30, [["Cero curvatura geodésica κ_g = 0", "No dobla ni a izquierda ni a derecha"], ["Círculos máximos en esfera", "Rutas de avión más cortas"]], [["Identificar geodésicas en cilindro", "Rectas, círculos y hélices"], ["Distinguir paralelo vs ecuador", "Solo el ecuador es geodésica"]], [["ecuaciones-diferenciales", "Ecuaciones de Euler-Lagrange", "Minimizar longitud"]]),
          crearTema("gdiff-chris", "Símbolos de Christoffel y Derivada Covariante", "Corregir derivadas porque los ejes coordenados giran al moverse", 30, [["Símbolos Γ^k_ij", "Nacen de derivar la métrica"], ["Transporte paralelo", "Mover flecha sin rotarla intrínsecamente"]], [["Interpretar Γ^k_ij", "Corrección por coordenadas curvas"], ["Ángulo de holonomía", "Giro al dar vuelta en triángulo esférico"]], [["calculo-multivariable", "Coordenadas Curvilíneas", "Base móvil en el espacio"]]),
          crearTema("gdiff-gb", "Teorema de Gauss-Bonnet", "La suma total de curvatura conecta geometría con agujeros topológicos", 30, [["∫∫ K dA + ∫ κ_g ds = 2π χ(S)", "Característica de Euler χ"], ["Suma de ángulos en triángulo curvo", "π + exceso esférico"]], [["Calcular exceso en esfera", "Área × K = suma ángulos - π"], ["Relacionar con género g", "χ = 2 - 2g"]], [["topologia", "Característica de Euler", "V - E + F = χ"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Variedades Diferenciables y Tensores",
        lema: "Espacios curvos de cualquier dimensión para robótica y relatividad",
        temas: [
          crearTema("gdiff-var", "Cartas, Atlas y Variedades Diferenciables", "Cubrir un mundo curvo con mapas planos que coinciden en bordes", 30, [["Carta local φ: U → ℝⁿ", "Coordenadas suaves locales"], ["Cambio de carta suave", "Transición diferenciable"]], [["Construir atlas de círculo S¹", "Mínimo dos cartas abiertas"], ["Espacio tangente T_p M", "Vectores velocidad en punto p"]], [["topologia", "Espacios Hausdorff", "Base topológica de variedades"]]),
          crearTema("gdiff-tens", "Tensores, Formas Diferenciales y Métrica de Riemann", "Objetos geométricos independientes del sistema de coordenadas", 30, [["Tensor métrico g_ij", "Generaliza E, F, G a n dimensiones"], ["Producto exterior ∧", "Formas diferenciales antisimétricas"]], [["Contraer índices con métrica", "Subir y bajar índices"], ["Calcular 2-forma dx ∧ dy", "Área orientada"]], [["algebra", "Álgebra Multilineal", "Transformación covariante"]]),
          crearTema("gdiff-curv-riem", "Tensor de Curvatura de Riemann y Ricci", "Medir la curvatura del espacio-tiempo sin imaginarlo desde afuera", 30, [["Conmutador de derivadas covariantes", "Mide falla de paralelismo"], ["Curvatura de Ricci y escalar R", "Base de relatividad y flujos"]], [["Interpretar tensor de Riemann", "Desviación de geodésicas cercanas"], ["Métrica plana vs curva", "R = 0 no siempre implica plano en 4D"]], [["cinematica-dinamica", "Mecánica en Variedades", "Espacio de configuración"]]),
        ],
      },
    ],
  },
  {
    id: "calculo-estocastico",
    orden: 18,
    nombre: "Cálculo Estocástico",
    icono: "dW",
    lema: "Modelar sistemas que cambian con azar continuo en el tiempo",
    bloques: [
      {
        id: "b1",
        nivel: 1,
        titulo: "Caminatas Aleatorias y Ruido Paso a Paso",
        lema: "Empezar lanzando una moneda para entender trayectorias inciertas",
        temas: [
          crearTema("estoc-cam", "Caminata Aleatoria Simple en Tiempo Discreto", "Dar un paso +1 o -1 en cada segundo según una moneda", 30, [["Suma de pasos independientes", "Sₙ = X₁ + ... + Xₙ"], ["Media 0 y varianza creciente", "Var(Sₙ) = n"]], [["Calcular esperanza y varianza", "La incertidumbre crece como √n"], ["Simular 4 pasos", "Árbol de posibles trayectorias"]], [["probabilidad-estadistica", "Distribución Binomial", "Suma de ensayos Bernoulli"]]),
          crearTema("estoc-esc", "Escalamiento Difusivo (√Δt)", "Por qué el paso espacial debe encoger como √Δt y no como Δt", 30, [["Paso espacial Δx = √Δt", "Mantiene varianza finita al límite"], ["Trayectoria continua pero rugosa", "Nunca es suave ni diferenciable"]], [["Comparar √Δt vs Δt", "Cuando Δt = 0.01, √Δt = 0.1"], ["Estimar desviación típica", "σ(t) = √t"]], [["aritmetica", "Raíces Cuadradas", "Escalamiento con √t"]]),
          crearTema("estoc-esp-cond", "Esperanza Condicional y Filtración (Información al tiempo t)", "Predecir el futuro usando solo lo que sabemos hoy", 30, [["Filtración ℱ_t", "Historia acumulada hasta hoy"], ["Esperanza condicional E[X | ℱ_t]", "Mejor predicción con datos actuales"]], [["Calcular E[S₅ | S₃]", "S₃ es conocido, pasos futuros promedian 0"], ["Propiedad de torre", "E[E[X|ℱ_t]] = E[X]"]], [["probabilidad-estadistica", "Probabilidad Condicional", "Actualizar con nueva información"]]),
        ],
      },
      {
        id: "b2",
        nivel: 2,
        titulo: "Movimiento Browniano (Proceso de Wiener)",
        lema: "El límite continuo del polen bailando bajo el microscopio",
        temas: [
          crearTema("estoc-wiener", "Definición del Movimiento Browniano W_t", "Cuatro reglas exactas de un proceso aleatorio continuo", 30, [["W₀ = 0 e incrementos independientes", "El futuro no depende del pasado"], ["W_t - W_s ~ Normal(0, t - s)", "Varianza igual al tiempo transcurrido"]], [["Calcular P(W₄ > 2)", "Estandarizar dividiendo entre √4"], ["Covarianza Cov(W_s, W_t)", "Igual a min(s, t)"]], [["probabilidad-estadistica", "Distribución Normal", "Uso de tabla Z"]]),
          crearTema("estoc-varquad", "Variación Cuadrática: (dW_t)² = dt", "La regla más famosa que diferencia el azar del cálculo clásico", 30, [["Variación total infinita", "La curva sube y baja demasiado"], ["Variación cuadrática finita [W]_t = t", "Suma de (ΔW)² converge a t"]], [["Evaluar regla (dW)² = dt", "dt² = 0, dt·dW = 0, dW² = dt"], ["Calcular E[(ΔW)²]", "Igual a Δt"]], [["analisis-matematico", "Convergencia en L²", "Error cuadrático medio a cero"]]),
          crearTema("estoc-mart", "Martingalas: Juegos Justos en el Tiempo", "Un proceso cuya mejor predicción futura es su valor actual", 30, [["E[M_t | ℱ_s] = M_s", "Sin ventaja esperada"], ["Ejemplos: W_t y W_t² - t", "Restar la varianza restaura el juego justo"]], [["Comprobar si es martingala", "Calcular E[M_t | ℱ_s]"], ["Verificar W_t² - t", "Usar E[(W_t - W_s)²] = t - s"]], [["probabilidad-estadistica", "Valor Esperado", "Juego equitativo"]]),
        ],
      },
      {
        id: "b3",
        nivel: 3,
        titulo: "Integral Estocástica de Itô",
        lema: "Sumar ganancias cuando el precio cambia de forma rugosa",
        temas: [
          crearTema("estoc-ito-int", "Construcción de ∫ H_t dW_t (Evaluar al Inicio)", "Por qué en finanzas hay que apostar antes de ver el salto", 30, [["Suma en punto izquierdo tᵢ", "H_{tᵢ} · (W_{tᵢ₊₁} - W_{tᵢ})"], ["Proceso adaptado", "No mirar el futuro"]], [["Diferencia izquierda vs media", "Itô vs Stratonovich"], ["Evaluar integral simple ∫ W_s dW_s", "Resultado ½(W_t² - t)"]], [["derivadas-integrales", "Sumas de Riemann", "Comparar punto de evaluación"]]),
          crearTema("estoc-isom", "Isometría de Itô y Propiedad de Martingala", "Calcular la varianza de una integral aleatoria fácilmente", 30, [["E[∫ H dW] = 0", "Promedio nulo"], ["E[(∫ H dW)²] = E[∫ H² dt]", "Isometría de Itô"]], [["Calcular varianza con isometría", "Convertir dW en dt"], ["Evaluar ∫ t dW_t", "Varianza ∫ t² dt = t³/3"]], [["derivadas-integrales", "Integrales Definidas", "Evaluar ∫₀^t H² ds"]]),
          crearTema("estoc-dife", "Diferencial Estocástica y Regla de Producto", "Sumar una tendencia determinista más un ruido difusivo", 30, [["dX_t = μ dt + σ dW_t", "Drift (deriva) + difusión"], ["Producto d(X·Y) = XdY + YdX + dX·dY", "Incluye covariación"]], [["Identificar drift y difusión", "Leer coeficientes μ y σ"], ["Calcular d(t·W_t)", "t dW_t + W_t dt"]], [["calculo-multivariable", "Diferenciales", "Términos de segundo orden"]]),
        ],
      },
      {
        id: "b4",
        nivel: 4,
        titulo: "Lema de Itô y Ecuaciones Diferenciales Estocásticas",
        lema: "La regla de la cadena cuando aparece un término extra ½σ²f''",
        temas: [
          crearTema("estoc-ito-lema", "Lema de Itô (La Regla de la Cadena Aleatoria)", "Taylor hasta segundo orden porque (dW)² = dt sobrevive", 30, [["df = f_t dt + f_x dX + ½ f_xx (dX)²", "El término extra ½σ²f_xx"], ["Diferencia con cálculo normal", "El ruido empuja la curvatura"]], [["Aplicar Lema de Itô a W_t²", "d(W²) = 2W dW + dt"], ["Aplicar a e^(W_t)", "Aparece +½ e^(W_t) dt"]], [["derivadas-integrales", "Serie de Taylor", "Conservar orden 2 en x"]]),
          crearTema("estoc-gbm", "Movimiento Browniano Geométrico (Finanzas)", "Modelar precios positivos que crecen en porcentaje", 30, [["dS_t = μ S_t dt + σ S_t dW_t", "Logaritmo ln(S_t) por Lema de Itô"], ["Corrección -½σ²", "El drift del logaritmo baja ½σ²"]], [["Resolver GBM con ln(S)", "S_t = S₀ exp((μ - ½σ²)t + σW_t)"], ["Calcular media esperada", "S₀ e^(μt)"]], [["logaritmos-funciones", "Exponencial y Logaritmo", "Transformación lognormal"]]),
          crearTema("estoc-ou", "Proceso de Ornstein-Uhlenbeck (Reversión a la Media)", "Una liga elástica que jala el proceso hacia un equilibrio", 30, [["dX_t = θ(μ - X_t)dt + σ dW_t", "Fuerza restauradora θ"], ["Distribución estacionaria", "Normal con varianza σ²/(2θ)"]], [["Identificar velocidad de retorno θ", "Mayor θ vuelve más rápido"], ["Aplicar factor e^(θt)", "Resolver por Lema de Itô"]], [["ecuaciones-diferenciales", "EDOs Lineales con Factor", "Integración de tendencia"]]),
        ],
      },
      {
        id: "b5",
        nivel: 5,
        titulo: "Cambio de Medida, Feynman-Kac y Fokker-Planck",
        lema: "Conectar trayectorias aleatorias con ecuaciones de difusión",
        temas: [
          crearTema("estoc-girsanov", "Teorema de Girsanov (Cambio de Probabilidad)", "Ajustar las probabilidades para quitarle la tendencia a un proceso", 30, [["Medida física P vs neutral Q", "Mismos eventos posibles, distinto peso"], ["Nuevo Browniano W̃_t = W_t + λt", "Transformar drift en martingala"]], [["Calcular prima de riesgo λ", "(μ - r) / σ"], ["Verificar martingala bajo Q", "Descuento de precios"]], [["probabilidad-estadistica", "Densidad de Probabilidad", "Reponderar eventos"]]),
          crearTema("estoc-fk", "Teorema de Feynman-Kac", "Resolver una EDP promediando miles de caminos aleatorios", 30, [["Esperanza condicional = solución de EDP", "Puente estocástico-determinista"], ["Base de Monte Carlo", "Simular rutas para valorar"]], [["Relacionar EDP con SDE", "Identificar coeficientes μ y σ²/2"], ["Aproximar con promedio muestral", "Simulación numérica"]], [["ecuaciones-diferenciales", "Ecuación del Calor", "Difusión parabólica"]]),
          crearTema("estoc-fp", "Ecuación de Fokker-Planck", "Cómo evoluciona en el tiempo la nube de probabilidad p(x, t)", 30, [["∂p/∂t = -∂(μp)/∂x + ½∂²(σ²p)/∂x²", "Conservación de probabilidad"], ["Estado estacionario ∂p/∂t = 0", "Nube estable a largo plazo"]], [["Leer flujo de deriva y difusión", "Dos términos de Fokker-Planck"], ["Verificar normalización", "∫ p(x, t) dx = 1"]], [["termodinamica", "Difusión de Partículas", "Movimiento browniano físico"]]),
        ],
      },
      {
        id: "b6",
        nivel: 6,
        titulo: "Black-Scholes, Simulación Euler-Maruyama y Control",
        lema: "Aplicaciones reales en ingeniería, filtrado y finanzas cuantitativas",
        temas: [
          crearTema("estoc-bs", "Ecuación y Fórmula de Black-Scholes", "Valorar opciones eliminando el riesgo con cobertura dinámica", 30, [["Portafolio libre de riesgo", "Cancelar término dW_t"], ["EDP de Black-Scholes", "Depende de S, t, r y volatilidad σ"]], [["Identificar parámetros d₁, d₂", "Volatilidad σ√T"], ["Interpretar Delta Δ", "Sensibilidad al precio subyacente"]], [["derivadas-integrales", "Derivadas Parciales", "Griegos Theta, Delta, Gamma"]]),
          crearTema("estoc-em", "Simulación Numérica: Euler-Maruyama y Milstein", "Simular EDOs con ruido en computadora paso a paso", 30, [["ΔW ~ √Δt · Z", "Z es normal estándar N(0, 1)"], ["Milstein agrega término ½σσ'(ΔW² - Δt)", "Mayor orden de precisión"]], [["Escribir paso Euler-Maruyama", "Xₙ₊₁ = Xₙ + μΔt + σ√Δt Z"], ["Escalar ruido correctamente", "Nunca multiplicar por Δt"]], [["algoritmos-programacion", "Simulación Monte Carlo", "Generación de trayectorias"]]),
          crearTema("estoc-kalman", "Filtrado Estocástico (Filtro de Kalman-Bucy)", "Estimar la posición real de un dron con sensores ruidosos", 30, [["Estado oculto + medición ruidosa", "Dos fuentes de azar"], ["Ganancia de Kalman", "Equilibra modelo vs sensor"]], [["Actualizar estimación", "Media ponderada por varianzas"], ["Reducir incertidumbre", "Aprender con cada medición"]], [["sistemas-senales", "Estimación de Estado", "Señal más ruido blanco"]]),
        ],
      },
    ],
  },
];
