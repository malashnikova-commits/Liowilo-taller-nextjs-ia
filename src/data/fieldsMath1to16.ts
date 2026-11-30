import type { CurriculumField } from "./fieldsTypes";

export const RAW_MATH_FIELDS_1_TO_16: Omit<CurriculumField, "desbloquea">[] = [
  {
    "id": "M01",
    "disciplina": "matematica",
    "idRuta": 1,
    "idVideo": 1,
    "slug": "geometry",
    "nombreEs": "Geometría",
    "nombreEn": "Geometry",
    "etapa": "1",
    "etapaTitulo": "Fundamentos y Lenguaje Matemático",
    "prerrequisitosMath": [],
    "mentorId": "euclides",
    "temario": {
      "basico": [
        "Conceptos primitivos (punto, recta, plano)",
        "segmentos",
        "ángulos",
        "paralelismo y perpendicularidad",
        "triángulos (congruencia LAL/ALA/LLL, semejanza, teorema de Pitágoras, teorema de Tales)",
        "polígonos regulares",
        "circunferencia (arcos, cuerdas, ángulos inscritos)",
        "perímetros",
        "áreas y volúmenes de sólidos euclidianos"
      ],
      "intermedio": [
        "Geometría analítica en $\\mathbb{R}^2$ y $\\mathbb{R}^3$ (distancia, pendiente, ecuación de la recta, secciones cónicas: parábola, elipse, hipérbola, rotación y traslación de ejes)",
        "transformaciones rígidas (isometrías: traslaciones, rotaciones, reflexiones)",
        "homotecias",
        "lugares geométricos y geometría del triángulo avanzada (recta de Euler, circunferencia de los nueve puntos, teoremas de Ceva y Menelao)"
      ],
      "avanzado": [
        "Sistema axiomático de Hilbert (incidencia, orden, congruencia, paralelismo, continuidad)",
        "geometría inversiva (inversión respecto a una circunferencia)",
        "construcciones con regla y compás y su imposibilidad algebraica (trisección del ángulo, duplicación del cubo)",
        "politopos en $\\mathbb{R}^n$ y grupos de simetría (frisos, grupos cristalográficos)"
      ],
      "frontera": [
        "Geometría computacional (diagramas de Voronoi, triangulación de Delaunay, envolvente convexa en $\\mathbb{R}^d$)",
        "geometría discreta y combinatoria (empaquetamiento de esferas, problema de Kepler, conjetura de Borsuk) y geometría sintética moderna"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Demostración sintética directa y por reducción al absurdo",
        "ecuacionLatex": "\\triangle ABC \\cong \\triangle DEF \\implies \\overline{AB} = \\overline{DE}",
        "descripcion": "Construcción deductiva a partir de los postulados de Euclides y criterios de congruencia y semejanza."
      },
      {
        "nombre": "Método analítico de coordenadas",
        "ecuacionLatex": "d(P, Q) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}",
        "descripcion": "Traducción de lugares geométricos y cónicas a ecuaciones algebraicas en R^2 y R^3."
      },
      {
        "nombre": "Método vectorial",
        "ecuacionLatex": "\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cos\\theta",
        "descripcion": "Uso de producto escalar y vectorial para demostrar ortogonalidad, colinealidad y áreas."
      },
      {
        "nombre": "Inversión circular y transformaciones de simetría",
        "ecuacionLatex": "OP \\cdot OP' = r^2",
        "descripcion": "Mapeo conforme que transforma rectas y circunferencias preservando ángulos."
      }
    ],
    "entornos": {
      "analitico": "construcciones euclidianas y demostraciones paso a paso",
      "computacional": "Python (SymPy.geometry, Shapely, SciPy.spatial para Voronoi/Delaunay)",
      "visual": "GeoGebra, Desmos Geometry y Blender para sólidos 3D",
      "formal": "Axiomatización sintética en Lean 4 (geometría euclidiana de Hilbert y Tarski)."
    },
    "aplicaciones": [
      "Arquitectura e ingeniería estructural",
      "gráficos por computadora y motores de videojuegos (colisiones, ray tracing)",
      "robótica (cinemática directa/inversa)",
      "sistemas de información geográfica (GIS) y cristalografía"
    ],
    "referentesUniversitarios": [
      "Cambridge Part IA/IB Geometry"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "University of Cambridge",
        "curso": "Mathematical Tripos (Part IA–III)",
        "url": "https://www.maths.cam.ac.uk/undergrad/course"
      },
      {
        "institucion": "MIT Course 18",
        "curso": "Undergraduate Mathematics Roadmaps",
        "url": "https://math.mit.edu/academics/undergrad/roadmaps.html"
      },
      {
        "institucion": "Legacy R.L. Moore",
        "curso": "Inquiry-Based Learning (Método Moore)",
        "url": "https://legacyrlmoore.org/reference/quick_start.pdf"
      }
    ],
    "bibliografia": [
      "Euclides (Elementos)",
      "Coxeter (Introduction to Geometry)",
      "Hartshorne (Geometry: Euclid and Beyond)",
      "Hilbert (Foundations of Geometry)"
    ],
    "widgetInteractivo": "Lienzo interactivo tipo GeoGebra en SVG/Canvas con arrastre de vértices en tiempo real, cálculo dinámico de incentro/circuncentro/ortocentro (recta de Euler) e inversión circular interactiva."
  },
  {
    "id": "M02",
    "disciplina": "matematica",
    "idRuta": 2,
    "idVideo": 4,
    "slug": "trigonometry",
    "nombreEs": "Trigonometría",
    "nombreEn": "Trigonometry",
    "etapa": "1",
    "etapaTitulo": "Fundamentos y Lenguaje Matemático",
    "prerrequisitosMath": [
      "M01"
    ],
    "mentorId": "hiparco",
    "temario": {
      "basico": [
        "Razones trigonométricas en el triángulo rectángulo ($\\sin, \\cos, \\tan, \\csc, \\sec, \\cot$)",
        "medición angular en grados y radianes",
        "círculo unitario",
        "ángulos notables ($0, \\pi/6, \\pi/4, \\pi/3, \\pi/2$)",
        "signos por cuadrante y resolución de triángulos rectángulos"
      ],
      "intermedio": [
        "Gráficas de funciones trigonométricas (amplitud, periodo, desfase, desplazamiento vertical)",
        "identidades pitagóricas",
        "suma/diferencia de ángulos",
        "ángulo doble y medio",
        "fórmulas de producto a suma (prostaferesis)",
        "leyes de senos y cosenos",
        "funciones trigonométricas inversas ($\\arcsin, \\arccos, \\arctan$) y ecuaciones trigonométricas"
      ],
      "avanzado": [
        "Representación polar y forma trigonométrica de números complejos",
        "fórmula de De Moivre ($(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$)",
        "fórmula de Euler ($e^{i\\theta} = \\cos\\theta + i\\sin\\theta$)",
        "funciones hiperbólicas ($\\sinh, \\cosh, \\tanh$) y su relación con las circulares",
        "polinomios de Chebyshev ($T_n(\\cos\\theta) = \\cos n\\theta$)"
      ],
      "frontera": [
        "Trigonometría esférica e hiperbólica",
        "series trigonométricas generalizadas",
        "sumas exponenciales en teoría analítica de números y análisis armónico discreto"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Identidad pitagórica y reducción al primer cuadrante",
        "ecuacionLatex": "\\sin^2\\theta + \\cos^2\\theta = 1",
        "descripcion": "Relación fundamental en el círculo unitario para simplificar y verificar identidades trigonométricas."
      },
      {
        "nombre": "Fórmula de Euler y De Moivre",
        "ecuacionLatex": "e^{i\\theta} = \\cos\\theta + i\\sin\\theta",
        "descripcion": "Conexión entre funciones circulares, potencias complejas y rotaciones en el plano."
      },
      {
        "nombre": "Sustitución universal de Weierstrass",
        "ecuacionLatex": "t = \\tan\\left(\\frac{\\theta}{2}\\right), \\quad \\sin\\theta = \\frac{2t}{1+t^2}",
        "descripcion": "Transformación de expresiones trigonométricas en funciones racionales algebraicas."
      },
      {
        "nombre": "Método fasorial para superposición armónica",
        "ecuacionLatex": "A\\cos(\\omega t + \\phi) = \\mathrm{Re}\\left(A e^{i\\phi} e^{i\\omega t}\\right)",
        "descripcion": "Suma de ondas sinusoidales mediante representación vectorial compleja."
      }
    ],
    "entornos": {
      "analitico": "manipulación exacta con identidades y círculo unitario",
      "computacional": "Python (NumPy, SymPy.trigsimp), MATLAB/Octave para señales y fasores",
      "visual": "Desmos y animaciones del círculo unitario proyectado a ondas sinusoidales",
      "formal": "Verificación de identidades analíticas y exponencial compleja en Lean 4 (Mathlib)."
    },
    "aplicaciones": [
      "Procesamiento de señales y acústica",
      "ingeniería eléctrica (corriente alterna y fasores)",
      "óptica ondulatoria",
      "astronomía y navegación",
      "geodesia",
      "topografía y animaciones por interpolación angular"
    ],
    "referentesUniversitarios": [
      "Cursos propedéuticos MIT 18.01 y Stanford"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.01–18.499)",
        "url": "https://student.mit.edu/catalog/m18a.html"
      },
      {
        "institucion": "ETH Zürich D-MATH",
        "curso": "Bachelor in Mathematics Curriculum",
        "url": "https://ethz.ch/en/studies/bachelor/bachelors-degree-programmes/natural-sciences-and-mathematics/mathematics.html"
      }
    ],
    "bibliografia": [
      "Gelfand & Saul (Trigonometry)",
      "Stewart (Precalculus)",
      "Loney (Plane Trigonometry)"
    ],
    "widgetInteractivo": "Círculo unitario interactivo sincronizado con las curvas $\\sin(x), \\cos(x), \\tan(x)$, controles deslizantes de frecuencia/fase/amplitud y sintetizador de audio WebAudio API para escuchar armónicos."
  },
  {
    "id": "M03",
    "disciplina": "matematica",
    "idRuta": 3,
    "idVideo": 2,
    "slug": "algebra",
    "nombreEs": "Álgebra",
    "nombreEn": "Algebra",
    "etapa": "1",
    "etapaTitulo": "Fundamentos y Lenguaje Matemático",
    "prerrequisitosMath": [],
    "mentorId": "al-juarismi",
    "temario": {
      "basico": [
        "Propiedades de los números reales (axiomas de campo y orden)",
        "leyes de exponentes y radicales",
        "polinomios (operaciones, productos notables, factorización completa)",
        "fracciones algebraicas",
        "ecuaciones e inecuaciones lineales y cuadráticas",
        "valor absoluto y sistemas $2\\times 2$ y $3\\times 3$"
      ],
      "intermedio": [
        "Funciones (dominio, rango, composición, inversa, paridad)",
        "funciones polinomiales y racionales (división sintética, teorema del residuo y del factor, raíces racionales, descomposición en fracciones parciales)",
        "funciones exponenciales y logarítmicas",
        "sucesiones aritméticas/geométricas",
        "teorema del binomio e inducción matemática"
      ],
      "avanzado": [
        "Álgebra abstracta introductoria: anillos",
        "ideales",
        "dominios de integridad",
        "dominios de factorización única (UFD)",
        "anillos de polinomios $F[x]$",
        "criterios de irreducibilidad (Eisenstein)",
        "extensiones de cuerpos",
        "cuerpos finitos $\\mathbb{F}_{p^n}$ y teoría de Galois (solubilidad por radicales de ecuaciones polinomiales, teorema de Abel-Ruffini)"
      ],
      "frontera": [
        "Álgebra conmutativa (anillos noetherianos, localización, dimensión de Krull, teorema de los ceros de Hilbert)",
        "álgebra homológica (complejos de cadenas, funtores $\\mathrm{Ext}$ y $\\mathrm{Tor}$)",
        "bases de Gröbner y álgebra no conmutativa"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Factorización estructural y completación de cuadrados",
        "ecuacionLatex": "ax^2 + bx + c = a\\left(x + \\frac{b}{2a}\\right)^2 + c - \\frac{b^2}{4a}",
        "descripcion": "Reducción canónica de expresiones cuadráticas y polinomiales para hallar raíces y vértices."
      },
      {
        "nombre": "Algoritmo de Euclides para polinomios",
        "ecuacionLatex": "P(x) = Q(x)D(x) + R(x), \\quad \\deg R < \\deg D",
        "descripcion": "Cálculo del máximo común divisor en F[x] y simplificación de fracciones racionales."
      },
      {
        "nombre": "Criterio de Eisenstein e irreducibilidad",
        "ecuacionLatex": "p \\nmid a_n, \\quad p \\mid a_i \\; (i < n), \\quad p^2 \\nmid a_0",
        "descripcion": "Criterio suficiente para garantizar que un polinomio en Z[x] es irreducible sobre Q."
      },
      {
        "nombre": "Correspondencia de Galois",
        "ecuacionLatex": "\\mathrm{Gal}(L/K) \\leftrightarrow \\{E : K \\subseteq E \\subseteq L\\}",
        "descripcion": "Biyección anti-monótona entre subgrupos del grupo de Galois y subextensiones de cuerpos."
      }
    ],
    "entornos": {
      "analitico": "manipulación simbólica exacta justificando cada axioma",
      "computacional": "SymPy, SageMath, Singular y Macaulay2 para ideales y bases de Gröbner",
      "visual": "Diagramas estructurales, gráficas interactivas en Desmos/GeoGebra y visualización en SVG/Canvas",
      "formal": "formalización de estructuras algebraicas en Lean 4 (Mathlib)"
    },
    "aplicaciones": [
      "Modelado económico y financiero",
      "teoría de códigos correctores de errores (Reed-Solomon sobre $\\mathbb{F}_{2^m}$)",
      "criptografía de clave pública",
      "robótica (resolución de cinemática mediante bases de Gröbner) y diseño de compiladores"
    ],
    "referentesUniversitarios": [
      "MIT 18.701/18.702/18.705",
      "Harvard Math 122/123"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.500–18.999)",
        "url": "https://student.mit.edu/catalog/m18b.html"
      },
      {
        "institucion": "Harvard University",
        "curso": "Math 55 Honors Sequence",
        "url": "https://www.math.harvard.edu/demystifying-math-55/"
      },
      {
        "institucion": "ETH Zürich D-MATH",
        "curso": "Compulsory Mathematics Courses",
        "url": "https://math.ethz.ch/library/collection/crc/compulsory.html"
      }
    ],
    "bibliografia": [
      "Artin (Algebra)",
      "Dummit & Foote (Abstract Algebra)",
      "Atiyah & Macdonald (Introduction to Commutative Algebra)"
    ],
    "widgetInteractivo": "Árbol interactivo de factorización paso a paso y visualizador de raíces polinomiales en el plano complejo con exploración de simetrías de Galois."
  },
  {
    "id": "M04",
    "disciplina": "matematica",
    "idRuta": 4,
    "idVideo": 18,
    "slug": "set-theory",
    "nombreEs": "Teoría de Conjuntos",
    "nombreEn": "Set Theory",
    "etapa": "1",
    "etapaTitulo": "Fundamentos y Lenguaje Matemático",
    "prerrequisitosMath": [],
    "mentorId": "bertrand-russell",
    "temario": {
      "basico": [
        "Lógica proposicional y de predicados (cuantificadores $\\forall, \\exists$, negación, implicación, contrapositiva)",
        "teoría intuitiva de conjuntos (pertenencia, inclusión, unión, intersección, diferencia, complemento, leyes de De Morgan, conjunto potencia $\\mathcal{P}(A)$, producto cartesiano)"
      ],
      "intermedio": [
        "Relaciones binarias (equivalencia, clases de equivalencia, particiones, orden parcial y total, diagramas de Hasse)",
        "funciones (inyectiva, sobreyectiva, biyectiva, imagen directa e inversa)",
        "construcción formal de $\\mathbb{N}, \\mathbb{Z}, \\mathbb{Q}$ y $\\mathbb{R}$",
        "cardinalidad y numerabilidad (argumento diagonal de Cantor, teorema de Cantor-Schröder-Bernstein)"
      ],
      "avanzado": [
        "Teoría axiomática de Zermelo-Fraenkel con Axioma de Elección (ZFC)",
        "paradoja de Russell",
        "equivalentes del Axioma de Elección (Lema de Zorn, Teorema del Buen Orden)",
        "aritmética ordinal e inducción/recursión transfinita",
        "aritmética cardinal ($\\aleph_\\alpha$, cofinalidad, hipótesis del continuo CH)"
      ],
      "frontera": [
        "Teoría de modelos de ZFC",
        "universo constructible $L$ de Gödel",
        "técnica de forcing de Paul Cohen (independencia de CH y AC)",
        "grandes cardinales (inaccesibles, medibles, supercompactos) y teoría descriptiva de conjuntos (conjuntos de Borel y proyectivos)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Demostración por doble inclusión y leyes de De Morgan",
        "ecuacionLatex": "(A \\cup B)^c = A^c \\cap B^c",
        "descripcion": "Prueba de igualdad de conjuntos mediante pertenencia mutua y equivalencias lógicas."
      },
      {
        "nombre": "Teorema de Cantor-Schröder-Bernstein",
        "ecuacionLatex": "|A| \\le |B| \\land |B| \\le |A| \\implies |A| = |B|",
        "descripcion": "Construcción de biyecciones entre conjuntos infinitos a partir de dos funciones inyectivas."
      },
      {
        "nombre": "Argumento diagonal de Cantor",
        "ecuacionLatex": "|A| < |\\mathcal{P}(A)|",
        "descripcion": "Técnica de contradicción para demostrar la no numerabilidad de R y la jerarquía de cardinales."
      },
      {
        "nombre": "Lema de Zorn e inducción transfinita",
        "ecuacionLatex": "\\forall C \\text{ cadena en } P,\\; \\exists u \\in P \\implies \\exists m \\text{ maximal}",
        "descripcion": "Uso del Axioma de Elección para garantizar existencia de bases, ideales maximales y buenos órdenes."
      }
    ],
    "entornos": {
      "analitico": "demostraciones axiomáticas formales",
      "computacional": "Python (set, frozenset) y SQL (álgebra relacional)",
      "visual": "Diagramas estructurales, gráficas interactivas en Desmos/GeoGebra y visualización en SVG/Canvas",
      "formal": "asistentes de demostración Lean 4, Coq e Isabelle/ZF"
    },
    "aplicaciones": [
      "Fundamentos de toda la matemática moderna",
      "bases de datos relacionales (álgebra de conjuntos y consultas SQL)",
      "teoría de la computabilidad y complejidad",
      "verificación formal de software y semántica de lenguajes de programación"
    ],
    "referentesUniversitarios": [
      "MIT 18.510",
      "Cambridge Part II Logic and Set Theory"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.500–18.999)",
        "url": "https://student.mit.edu/catalog/m18b.html"
      },
      {
        "institucion": "University of Cambridge",
        "curso": "Mathematical Tripos (Part IA–III)",
        "url": "https://www.maths.cam.ac.uk/undergrad/course"
      },
      {
        "institucion": "Legacy R.L. Moore",
        "curso": "Inquiry-Based Learning (Método Moore)",
        "url": "https://legacyrlmoore.org/reference/quick_start.pdf"
      }
    ],
    "bibliografia": [
      "Halmos (Naive Set Theory)",
      "Enderton (Elements of Set Theory)",
      "Kunen (Set Theory)",
      "Jech (Set Theory)"
    ],
    "widgetInteractivo": "Constructor interactivo de diagramas de Venn/Euler y diagramas de Hasse con evaluador de expresiones lógicas en tiempo real y simulador del Hotel de Hilbert para cardinales infinitos."
  },
  {
    "id": "M05",
    "disciplina": "matematica",
    "idRuta": 5,
    "idVideo": 29,
    "slug": "modular-arithmetic",
    "nombreEs": "Aritmética Modular",
    "nombreEn": "Modular Arithmetic",
    "etapa": "1",
    "etapaTitulo": "Fundamentos y Lenguaje Matemático",
    "prerrequisitosMath": [
      "M03",
      "M04"
    ],
    "mentorId": "gauss",
    "temario": {
      "basico": [
        "Divisibilidad",
        "algoritmo de la división ($a = bq + r$)",
        "máximo común divisor (MCD)",
        "algoritmo de Euclides",
        "relación de congruencia $a \\equiv b \\pmod n$",
        "propiedades aritméticas de las congruencias y reglas de divisibilidad"
      ],
      "intermedio": [
        "Algoritmo extendido de Euclides (identidad de Bézout $ax + by = \\gcd(a,b)$)",
        "inverso multiplicativo módulo $n$",
        "congruencias lineales",
        "Teorema Chino del Resto (CRT)",
        "función $\\varphi$ de Euler",
        "Pequeño Teorema de Fermat ($a^{p-1}\\equiv 1 \\pmod p$) y Teorema de Euler ($a^{\\varphi(n)}\\equiv 1 \\pmod n$)"
      ],
      "avanzado": [
        "Estructura del grupo multiplicativo $(\\mathbb{Z}/n\\mathbb{Z})^\\times$",
        "orden multiplicativo y raíces primitivas",
        "logaritmo discreto",
        "residuos cuadráticos",
        "símbolo de Legendre y Jacobi",
        "Ley de Reciprocidad Cuadrática de Gauss",
        "algoritmo de Tonelli-Shanks y lema de Hensel (levantamiento de soluciones módulo $p^k$)"
      ],
      "frontera": [
        "Aritmética de Montgomery y reducción de Barrett para cómputo de alta velocidad",
        "aritmética modular sobre curvas elípticas $E(\\mathbb{F}_p)$",
        "pruebas de primalidad (Miller-Rabin, AKS) y criptografía post-cuántica basada en retículos (LWE, Kyber/ML-KEM sobre anillos cociente $\\mathbb{Z}_q[x]/(x^n+1)$)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Identidad de Bézout y algoritmo extendido de Euclides",
        "ecuacionLatex": "ax + by = \\gcd(a, b)",
        "descripcion": "Cálculo de inversos multiplicativos módulo n en tiempo logarítmico."
      },
      {
        "nombre": "Teorema de Euler y Pequeño Teorema de Fermat",
        "ecuacionLatex": "a^{\\varphi(n)} \\equiv 1 \\pmod{n}, \\quad \\gcd(a,n) = 1",
        "descripcion": "Reducción de exponentes enormes mediante exponenciación binaria modular."
      },
      {
        "nombre": "Teorema Chino del Resto (CRT)",
        "ecuacionLatex": "x \\equiv a_i \\pmod{m_i} \\implies x \\equiv \\sum a_i M_i y_i \\pmod{\\prod m_i}",
        "descripcion": "Reconstrucción única de enteros a partir de sus residuos módulo factores coprimos."
      },
      {
        "nombre": "Ley de Reciprocidad Cuadrática",
        "ecuacionLatex": "\\left(\\frac{p}{q}\\right)\\left(\\frac{q}{p}\\right) = (-1)^{\\frac{p-1}{2}\\frac{q-1}{2}}",
        "descripcion": "Criterio de solubilidad de congruencias cuadráticas mediante símbolos de Legendre."
      }
    ],
    "entornos": {
      "analitico": "cálculo de residuos, inversos y congruencias polinomiales",
      "computacional": "Python (pow(a, e, n), SymPy.ntheory, GMPY2) y SageMath",
      "visual": "tablas de multiplicación en relojes modulares y curvas cardioides/nefroides generadas por cuerdas $k \\mapsto ak \\bmod n$",
      "formal": "Verificación de congruencias, aritmética Z/nZ y pruebas de primalidad en Lean 4 / Coq."
    },
    "aplicaciones": [
      "Criptografía RSA",
      "intercambio de claves Diffie-Hellman",
      "criptografía de curva elíptica (ECC)",
      "funciones hash",
      "dígitos verificadores (ISBN, IBAN, tarjetas de crédito)",
      "generación de números pseudoaleatorios y criptografía post-cuántica"
    ],
    "referentesUniversitarios": [
      "MIT 18.781 y 18.425J"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.500–18.999)",
        "url": "https://student.mit.edu/catalog/m18b.html"
      },
      {
        "institucion": "MIT Course 18",
        "curso": "Undergraduate Mathematics Roadmaps",
        "url": "https://math.mit.edu/academics/undergrad/roadmaps.html"
      }
    ],
    "bibliografia": [
      "Burton (Elementary Number Theory)",
      "Niven, Zuckerman & Montgomery (An Introduction to the Theory of Numbers)",
      "Hoffstein, Pipher & Silverman (An Introduction to Mathematical Cryptography)"
    ],
    "widgetInteractivo": "Reloj modular interactivo con generador de tablas de multiplicación en círculo (patrones de cuerdas $x \\mapsto mx \\bmod N$) y simulador paso a paso de cifrado RSA y Diffie-Hellman."
  },
  {
    "id": "M06",
    "disciplina": "matematica",
    "idRuta": 6,
    "idVideo": 3,
    "slug": "calculus",
    "nombreEs": "Cálculo",
    "nombreEn": "Calculus",
    "etapa": "2",
    "etapaTitulo": "Núcleo Universitario: Cálculo, Linealidad y Discreta",
    "prerrequisitosMath": [
      "M01",
      "M02",
      "M03"
    ],
    "mentorId": "newton",
    "temario": {
      "basico": [
        "Límites de funciones (intuitivo y lateral)",
        "continuidad y teorema del valor intermedio",
        "definición de derivada como razón de cambio y pendiente tangente",
        "reglas de derivación (producto, cociente, regla de la cadena)",
        "derivación implícita y logarítmica",
        "extremos locales y globales",
        "trazado de curvas y problemas de tasas relacionadas"
      ],
      "intermedio": [
        "Sumas de Riemann e integral definida",
        "Teorema Fundamental del Cálculo ($\\int_a^b f(x)\\,dx = F(b)-F(a)$)",
        "técnicas de integración (sustitución, integración por partes, sustitución trigonométrica, fracciones parciales)",
        "integrales impropias",
        "áreas",
        "volúmenes de revolución",
        "longitud de arco y coordenadas polares/paramétricas"
      ],
      "avanzado": [
        "Sucesiones y series infinitas",
        "criterios de convergencia (razón, raíz, integral, comparación, Leibniz)",
        "series de potencias",
        "series de Taylor y Maclaurin con residuo de Lagrange",
        "cálculo multivariable (derivadas parciales, gradiente, diferenciabilidad total, regla de la cadena multivariable, multiplicadores de Lagrange e integrales múltiples con jacobiano)"
      ],
      "frontera": [
        "Cálculo fraccionario (derivadas e integrales de orden no entero de Riemann-Liouville y Caputo)",
        "cálculo de variaciones (ecuación de Euler-Lagrange y principio de mínima acción)",
        "cálculo estocástico (integral y lema de Itô) y diferenciación automática en aprendizaje profundo"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Teorema Fundamental del Cálculo",
        "ecuacionLatex": "\\int_a^b f(x)\\,dx = F(b) - F(a), \\quad F'(x) = f(x)",
        "descripcion": "Unificación de la derivación y la integración definida mediante antiderivadas."
      },
      {
        "nombre": "Polinomios de Taylor y desarrollo asintótico",
        "ecuacionLatex": "f(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(a)}{k!}(x-a)^k + R_n(x)",
        "descripcion": "Aproximación local de funciones suaves y evaluación de límites indeterminados."
      },
      {
        "nombre": "Integración por partes y regla de la cadena",
        "ecuacionLatex": "\\int u\\,dv = uv - \\int v\\,du",
        "descripcion": "Descomposición de integrales de productos y derivación de funciones compuestas."
      },
      {
        "nombre": "Cambio de variables con Jacobiano",
        "ecuacionLatex": "\\iint_D f(x,y)\\,dx\\,dy = \\iint_{D^*} f(x(u,v),y(u,v))\\left|\\det J\\right|\\,du\\,dv",
        "descripcion": "Transformación de dominios en integrales múltiples preservando el elemento de volumen."
      }
    ],
    "entornos": {
      "analitico": "cálculo exacto de límites, derivadas, integrales y series justificando cada propiedad",
      "computacional": "Python (SymPy simbólico, SciPy.integrate numérico, JAX/PyTorch para autodiferenciación), WolframAlpha y MATLAB",
      "visual": "Desmos y GeoGebra 3D para sumas de Riemann, rectas tangentes y superficies $z=f(x,y)$",
      "formal": "Derivación e integración rigurosa en Lean 4 (Mathlib.Analysis.Calculus)."
    },
    "aplicaciones": [
      "Mecánica clásica y cinemática",
      "termodinámica",
      "electromagnetismo",
      "optimización económica (costos marginales y elasticidad)",
      "entrenamiento de redes neuronales (backpropagation) y modelado de crecimiento poblacional"
    ],
    "referentesUniversitarios": [
      "MIT 18.01/18.02",
      "ETH Zürich Analysis I/II"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.01–18.499)",
        "url": "https://student.mit.edu/catalog/m18a.html"
      },
      {
        "institucion": "ETH Zürich D-MATH",
        "curso": "Bachelor in Mathematics Curriculum",
        "url": "https://ethz.ch/en/studies/bachelor/bachelors-degree-programmes/natural-sciences-and-mathematics/mathematics.html"
      },
      {
        "institucion": "ETH Zürich D-MATH",
        "curso": "Compulsory Mathematics Courses",
        "url": "https://math.ethz.ch/library/collection/crc/compulsory.html"
      }
    ],
    "bibliografia": [
      "Spivak (Calculus)",
      "Apostol (Calculus, Vol. 1 y 2)",
      "Stewart (Calculus: Early Transcendentals)",
      "Thomas (Calculus)"
    ],
    "widgetInteractivo": "Visualizador interactivo de Sumas de Riemann (izquierda, derecha, punto medio, trapecios), comparador de aproximación de polinomios de Taylor de grado $n$ ajustable y explorador de tangentes dinámicas."
  },
  {
    "id": "M07",
    "disciplina": "matematica",
    "idRuta": 7,
    "idVideo": 8,
    "slug": "linear-algebra",
    "nombreEs": "Álgebra Lineal",
    "nombreEn": "Linear Algebra",
    "etapa": "2",
    "etapaTitulo": "Núcleo Universitario: Cálculo, Linealidad y Discreta",
    "prerrequisitosMath": [
      "M01",
      "M03"
    ],
    "mentorId": "cayley",
    "temario": {
      "basico": [
        "Vectores en $\\mathbb{R}^2$ y $\\mathbb{R}^3$",
        "producto punto y producto cruz",
        "operaciones con matrices",
        "sistemas de ecuaciones lineales",
        "eliminación gaussiana y Gauss-Jordan",
        "forma escalonada reducida",
        "rango",
        "determinante e inversa de una matriz"
      ],
      "intermedio": [
        "Espacios vectoriales abstractos sobre $\\mathbb{R}$ o $\\mathbb{C}$",
        "subespacios",
        "independencia lineal",
        "bases y dimensión",
        "los cuatro subespacios fundamentales de una matriz (espacio columna, nulo, fila y nulo izquierdo)",
        "transformaciones lineales",
        "núcleo e imagen",
        "teorema del rango-nulidad",
        "cambio de base",
        "valores y vectores propios (eigenvalores/eigenvectores) y diagonalización"
      ],
      "avanzado": [
        "Espacios con producto interno",
        "ortogonalidad y proceso de Gram-Schmidt",
        "proyecciones ortogonales y mínimos cuadrados",
        "teorema espectral para matrices simétricas/hermitianas",
        "formas cuadráticas y matrices definidas positivas",
        "Descomposición en Valores Singulares (SVD: $A = U\\Sigma V^T$)",
        "pseudoinversa de Moore-Penrose y forma canónica de Jordan"
      ],
      "frontera": [
        "Álgebra multilineal y tensores (producto tensorial, contracción, descomposición CP y Tucker)",
        "álgebra lineal numérica a gran escala (matrices dispersas, métodos de Krylov, SVD aleatorizada) y operadores lineales en espacios de Hilbert de dimensión infinita"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Teorema del rango-nulidad",
        "ecuacionLatex": "\\dim(\\mathrm{im}\\,T) + \\dim(\\ker T) = \\dim V",
        "descripcion": "Relación fundamental entre los cuatro subespacios de una transformación lineal."
      },
      {
        "nombre": "Diagonalización y exponencial matricial",
        "ecuacionLatex": "A = P\\Lambda P^{-1} \\implies A^k = P\\Lambda^k P^{-1}",
        "descripcion": "Desacoplamiento de sistemas lineales mediante eigenvalores y eigenvectores."
      },
      {
        "nombre": "Proyección ortogonal y mínimos cuadrados",
        "ecuacionLatex": "\\hat{x} = (A^T A)^{-1} A^T b",
        "descripcion": "Resolución óptima de sistemas sobredeterminados proyectando sobre el espacio columna."
      },
      {
        "nombre": "Descomposición en Valores Singulares (SVD)",
        "ecuacionLatex": "A = U\\Sigma V^T",
        "descripcion": "Factorización universal de cualquier matriz rectangular en rotaciones y escalamientos ortogonales."
      }
    ],
    "entornos": {
      "analitico": "demostraciones sin coordenadas (estilo Axler) y cálculos matriciales exactos",
      "computacional": "Python (NumPy.linalg, SciPy.linalg, SymPy.Matrix), Julia (LinearAlgebra), MATLAB y BLAS/LAPACK",
      "visual": "animaciones de transformación de rejillas 2D/3D (estilo Gilbert Strang / 3Blue1Brown)",
      "formal": "Teoría de espacios vectoriales, módulos y álgebra lineal en Lean 4 (Mathlib.LinearAlgebra)."
    },
    "aplicaciones": [
      "Machine Learning y Deep Learning (capas densas, PCA, atención en Transformers)",
      "gráficos 3D y videojuegos (matrices de vista/proyección/cuaterniones)",
      "mecánica cuántica (operadores hermitianos)",
      "compresión de imágenes (SVD) y PageRank"
    ],
    "referentesUniversitarios": [
      "MIT 18.06 y 18.065 (Gilbert Strang)",
      "Princeton MAT 217",
      "Harvard Math 25a"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.01–18.499)",
        "url": "https://student.mit.edu/catalog/m18a.html"
      },
      {
        "institucion": "Harvard University",
        "curso": "Math 55 Honors Sequence",
        "url": "https://www.math.harvard.edu/demystifying-math-55/"
      },
      {
        "institucion": "ETH Zürich D-MATH",
        "curso": "Compulsory Mathematics Courses",
        "url": "https://math.ethz.ch/library/collection/crc/compulsory.html"
      }
    ],
    "bibliografia": [
      "Strang (Introduction to Linear Algebra)",
      "Axler (Linear Algebra Done Right)",
      "Hoffman & Kunze (Linear Algebra)"
    ],
    "widgetInteractivo": "Simulador interactivo de transformaciones lineales en 2D/3D: el usuario edita las entradas de una matriz $2\\times 2$ o $3\\times 3$ y observa en tiempo real la deformación de la rejilla, el determinante (área/volumen), los eigenvectores invariantes y la descomposición SVD."
  },
  {
    "id": "M08",
    "disciplina": "matematica",
    "idRuta": 8,
    "idVideo": 26,
    "slug": "vector-calculus",
    "nombreEs": "Cálculo Vectorial",
    "nombreEn": "Vector Calculus",
    "etapa": "2",
    "etapaTitulo": "Núcleo Universitario: Cálculo, Linealidad y Discreta",
    "prerrequisitosMath": [
      "M06",
      "M07"
    ],
    "mentorId": "stokes",
    "temario": {
      "basico": [
        "Funciones vectoriales de una variable $\\vec{r}(t)$",
        "curvas parametrizadas en $\\mathbb{R}^2$ y $\\mathbb{R}^3$",
        "velocidad",
        "aceleración",
        "longitud de arco",
        "triedro de Frenet-Serret (vectores tangente $\\mathbf{T}$, normal $\\mathbf{N}$, binormal $\\mathbf{B}$, curvatura $\\kappa$ y torsión $\\tau$)"
      ],
      "intermedio": [
        "Campos escalares y campos vectoriales $\\mathbf{F}: \\mathbb{R}^3 \\to \\mathbb{R}^3$",
        "derivadas direccionales",
        "operadores diferenciales vectoriales: gradiente ($\\nabla f$)",
        "divergencia ($\\nabla \\cdot \\mathbf{F}$)",
        "rotacional ($\\nabla \\times \\mathbf{F}$) y laplaciano ($\\nabla^2 f$)",
        "campos conservativos y funciones potenciales",
        "coordenadas cilíndricas y esféricas"
      ],
      "avanzado": [
        "Integrales de línea escalares y vectoriales (trabajo y circulación)",
        "Teorema Fundamental para integrales de línea",
        "parametrización de superficies e integrales de superficie (flujo)",
        "Teorema de Green en el plano",
        "Teorema de Stokes ($\\iint_S (\\nabla\\times\\mathbf{F})\\cdot d\\mathbf{S} = \\oint_{\\partial S}\\mathbf{F}\\cdot d\\mathbf{r}$) y Teorema de la Divergencia de Gauss ($\\iiint_E (\\nabla\\cdot\\mathbf{F})\\,dV = \\iint_{\\partial E}\\mathbf{F}\\cdot d\\mathbf{S}$)"
      ],
      "frontera": [
        "Formas diferenciales $k$-formas",
        "derivada exterior $d$",
        "Teorema Generalizado de Stokes en variedades ($\\int_M d\\omega = \\int_{\\partial M}\\omega$)",
        "descomposición de Helmholtz-Hodge y cálculo exterior discreto (DEC) para mallas computacionales"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Operadores diferenciales en campos",
        "ecuacionLatex": "\\nabla \\cdot (\\nabla \\times \\mathbf{F}) = 0, \\quad \\nabla \\times (\\nabla f) = \\mathbf{0}",
        "descripcion": "Identidades fundamentales de divergencia, rotacional y gradiente en campos suaves."
      },
      {
        "nombre": "Teorema de Stokes",
        "ecuacionLatex": "\\iint_S (\\nabla \\times \\mathbf{F}) \\cdot d\\mathbf{S} = \\oint_{\\partial S} \\mathbf{F} \\cdot d\\mathbf{r}",
        "descripcion": "Equivalencia entre la circulación en la frontera y el flujo del rotacional sobre la superficie."
      },
      {
        "nombre": "Teorema de la Divergencia de Gauss",
        "ecuacionLatex": "\\iiint_E (\\nabla \\cdot \\mathbf{F})\\,dV = \\iint_{\\partial E} \\mathbf{F} \\cdot d\\mathbf{S}",
        "descripcion": "Conservación de flujo total respecto a las fuentes y sumideros dentro de un volumen."
      },
      {
        "nombre": "Teorema Generalizado de Stokes en formas diferenciales",
        "ecuacionLatex": "\\int_M d\\omega = \\int_{\\partial M} \\omega",
        "descripcion": "Síntesis unificada de Green, Stokes y Gauss mediante derivada exterior en variedades."
      }
    ],
    "entornos": {
      "analitico": "parametrización paso a paso con gráficas 2D/3D exactas y verificación por dos caminos (integral directa vs. teorema integral)",
      "computacional": "Python (SymPy.vector, Matplotlib 3D, Plotly, Mayavi)",
      "visual": "campos de flechas 3D, líneas de flujo y visualización de divergencia/rotacional local",
      "formal": "Cálculo exterior y variedades diferenciables formalizadas en Lean 4 / Isabelle."
    },
    "aplicaciones": [
      "Ecuaciones de Maxwell del electromagnetismo",
      "dinámica de fluidos (ecuaciones de Navier-Stokes, vorticidad y flujo)",
      "transferencia de calor",
      "mecánica de medios continuos",
      "meteorología y aerodinámica"
    ],
    "referentesUniversitarios": [
      "MIT 18.02 y 18.101",
      "Cambridge Part IA Vector Calculus"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.01–18.499)",
        "url": "https://student.mit.edu/catalog/m18a.html"
      },
      {
        "institucion": "University of Cambridge",
        "curso": "Mathematical Tripos (Part IA–III)",
        "url": "https://www.maths.cam.ac.uk/undergrad/course"
      }
    ],
    "bibliografia": [
      "Marsden & Tromba (Vector Calculus)",
      "Schey (Div, Grad, Curl, and All That)",
      "Spivak (Calculus on Manifolds)"
    ],
    "widgetInteractivo": "Visor WebGL/Three.js de campos vectoriales 3D con partículas animadas siguiendo líneas de flujo, sonda interactiva de divergencia (fuente/sumidero) y rotacional (rueda de paletas virtual) y selección de superficies para calcular flujo."
  },
  {
    "id": "M09",
    "disciplina": "matematica",
    "idRuta": 9,
    "idVideo": 12,
    "slug": "combinatorics",
    "nombreEs": "Combinatoria",
    "nombreEn": "Combinatorics",
    "etapa": "2",
    "etapaTitulo": "Núcleo Universitario: Cálculo, Linealidad y Discreta",
    "prerrequisitosMath": [
      "M03",
      "M04"
    ],
    "mentorId": "fibonacci",
    "temario": {
      "basico": [
        "Principios fundamentales de conteo (regla de la suma y del producto)",
        "permutaciones y combinaciones con y sin repetición",
        "coeficientes binomiales y triángulo de Pascal",
        "principio del palomar (Dirichlet) y principio de inclusión-exclusión"
      ],
      "intermedio": [
        "Relaciones de recurrencia lineales homogéneas y no homogéneas",
        "números de Fibonacci",
        "Catalan y Stirling (primera y segunda especie)",
        "particiones de enteros",
        "funciones generadoras ordinarias ($A(x) = \\sum a_n x^n$) y exponenciales ($E(x) = \\sum a_n x^n/n!$)"
      ],
      "avanzado": [
        "Teoría de Pólya (lema de Burnside y conteo bajo simetrías de grupo)",
        "diseños combinatorios (cuadrados latinos, sistemas de Steiner, planos proyectivos finitos)",
        "conjuntos parcialmente ordenados (posets)",
        "inversión de Möbius",
        "teorema de Dilworth",
        "teoría de Ramsey ($R(r,s)$) y método probabilístico de Erdős"
      ],
      "frontera": [
        "Combinatoria algebraica (funciones simétricas, polinomios de Schur, correspondencia de Robinson-Schensted-Knuth, cuadros de Young)",
        "combinatoria analítica (método simbólico y análisis de singularidades de Flajolet-Sedgewick)",
        "teoría de matroides y combinatoria aditiva (teorema de Szemerédi)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Funciones generadoras ordinarias y exponenciales",
        "ecuacionLatex": "A(x) = \\sum_{n=0}^{\\infty} a_n x^n",
        "descripcion": "Codificación de sucesiones en series formales de potencias para extraer coeficientes."
      },
      {
        "nombre": "Principio de inclusión-exclusión",
        "ecuacionLatex": "\\left|\\bigcup_{i=1}^n A_i\\right| = \\sum_{\\emptyset \\neq J \\subseteq [n]} (-1)^{|J|-1} \\left|\\bigcap_{j \\in J} A_j\\right|",
        "descripcion": "Conteo exacto eliminando solapamientos múltiples entre conjuntos finitos."
      },
      {
        "nombre": "Inversión de Möbius en posets",
        "ecuacionLatex": "g(x) = \\sum_{y \\le x} f(y) \\iff f(x) = \\sum_{y \\le x} \\mu(y,x)g(y)",
        "descripcion": "Generalización combinatoria del teorema fundamental para retículos parcialmente ordenados."
      },
      {
        "nombre": "Método probabilístico de Erdős",
        "ecuacionLatex": "\\mathbb{P}(\\text{fallo}) < 1 \\implies \\exists \\text{ objeto válido}",
        "descripcion": "Demostración no constructiva de existencia garantizando probabilidad positiva."
      }
    ],
    "entornos": {
      "analitico": "argumentos biyectivos y manipulación formal de series de potencias",
      "computacional": "Python (itertools, SymPy.combinatorics), SageMath (combinatoria algebraica) y OEIS para verificación de sucesiones",
      "visual": "árboles de decisión, retículos de Young y coloraciones de grafos de Ramsey",
      "formal": "Verificación formal de identidades enumerativas y combinatoria finita en Lean 4 / Coq."
    },
    "aplicaciones": [
      "Análisis de algoritmos y estructuras de datos",
      "criptografía y seguridad informática",
      "bioinformática (combinatoria de secuencias de ADN/ARN)",
      "teoría de códigos",
      "logística y teoría de juegos"
    ],
    "referentesUniversitarios": [
      "MIT 18.211/18.217 (Richard Stanley)",
      "Cambridge Part II/III Combinatorics"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.01–18.499)",
        "url": "https://student.mit.edu/catalog/m18a.html"
      },
      {
        "institucion": "University of Cambridge",
        "curso": "Mathematical Tripos (Part IA–III)",
        "url": "https://www.maths.cam.ac.uk/undergrad/course"
      }
    ],
    "bibliografia": [
      "Stanley (Enumerative Combinatorics, Vol. 1 y 2)",
      "Bona (A Walk Through Combinatorics)",
      "Flajolet & Sedgewick (Analytic Combinatorics)"
    ],
    "widgetInteractivo": "Explorador interactivo del Triángulo de Pascal (con filtros modulares que revelan el triángulo de Sierpiński), generador visual de caminos de Dyck para números de Catalan y calculadora paso a paso de funciones generadoras."
  },
  {
    "id": "M10",
    "disciplina": "matematica",
    "idRuta": 10,
    "idVideo": 11,
    "slug": "graph-theory",
    "nombreEs": "Teoría de Grafos",
    "nombreEn": "Graph Theory",
    "etapa": "2",
    "etapaTitulo": "Núcleo Universitario: Cálculo, Linealidad y Discreta",
    "prerrequisitosMath": [
      "M04",
      "M07",
      "M09"
    ],
    "mentorId": "euler",
    "temario": {
      "basico": [
        "Definición de grafo $G=(V,E)$",
        "grafos dirigidos",
        "ponderados y multigrafos",
        "grado de un vértice y lema del apretón de manos ($\\sum \\deg(v) = 2|E|$)",
        "caminos",
        "ciclos",
        "conectividad",
        "componentes conexas",
        "representación mediante matriz de adyacencia y lista de adyacencia",
        "árboles y bosques"
      ],
      "intermedio": [
        "Grafos eulerianos y hamiltonianos",
        "algoritmos de recorrido (BFS, DFS)",
        "árboles generadores mínimos (Kruskal, Prim)",
        "caminos más cortos (Dijkstra, Bellman-Ford, Floyd-Warshall)",
        "grafos bipartitos y emparejamientos (teorema del matrimonio de Hall, teorema de König)",
        "flujo máximo y corte mínimo (Ford-Fulkerson, Edmonds-Karp)"
      ],
      "avanzado": [
        "Planaridad (fórmula de Euler $V - E + F = 2$, teoremas de Kuratowski y Wagner)",
        "coloración de vértices y aristas (número cromático, teorema de los cuatro colores, teorema de Vizing, polinomio cromático)",
        "conectividad superior (teorema de Menger)",
        "teoría espectral de grafos (matriz laplaciana $L = D - A$, conectividad algebraica de Fiedler y grafos expansores)"
      ],
      "frontera": [
        "Grafos aleatorios (modelo de Erdős-Rényi $G(n,p)$, transiciones de fase y componente gigante)",
        "teoría extremal de grafos (teorema de Turán, lema de regularidad de Szemerédi)",
        "teoría de menores de grafos (teorema de Robertson-Seymour)",
        "hipergrafos y redes neuronales de grafos (GNNs)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Fórmula de Euler para grafos planares",
        "ecuacionLatex": "V - E + F = 2",
        "descripcion": "Invariante topológico que restringe aristas y demuestra la existencia de K_5 y K_{3,3} no planares."
      },
      {
        "nombre": "Dualidad flujo máximo / corte mínimo",
        "ecuacionLatex": "\\max |f| = \\min c(S, T)",
        "descripcion": "Teorema de Ford-Fulkerson para optimización en redes de capacidad."
      },
      {
        "nombre": "Análisis espectral con matriz Laplaciana",
        "ecuacionLatex": "L = D - A, \\quad \\lambda_2(L) > 0 \\iff G \\text{ conexo}",
        "descripcion": "Uso de eigenvalores de la matriz de adyacencia y laplaciana para medir conectividad y expansión."
      },
      {
        "nombre": "Teorema de Turán en grafos extremales",
        "ecuacionLatex": "\\mathrm{ex}(n, K_{r+1}) \\le \\left(1 - \\frac{1}{r}\\right)\\frac{n^2}{2}",
        "descripcion": "Cota máxima de aristas en un grafo libre de cliques de tamaño r+1."
      }
    ],
    "entornos": {
      "analitico": "demostraciones estructurales y reducción de problemas",
      "computacional": "Python (NetworkX, igraph, PyTorch Geometric), Graphviz y Neo4j para bases de datos de grafos",
      "visual": "editor interactivo de nodos/aristas con animación paso a paso de algoritmos",
      "formal": "Formalización de grafos simples, coloración y teorema de los cuatro colores en Coq / Lean 4."
    },
    "aplicaciones": [
      "Enrutamiento de redes e internet",
      "sistemas GPS y logística",
      "análisis de redes sociales y epidemiología",
      "diseño de circuitos integrados (VLSI)",
      "química computacional (grafos moleculares) y Graph Neural Networks en IA"
    ],
    "referentesUniversitarios": [
      "MIT 18.204/18.217",
      "Cambridge Part II Graph Theory"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.01–18.499)",
        "url": "https://student.mit.edu/catalog/m18a.html"
      },
      {
        "institucion": "University of Cambridge",
        "curso": "Mathematical Tripos (Part IA–III)",
        "url": "https://www.maths.cam.ac.uk/undergrad/course"
      }
    ],
    "bibliografia": [
      "Diestel (Graph Theory)",
      "Bondy & Murty (Graph Theory)",
      "West (Introduction to Graph Theory)"
    ],
    "widgetInteractivo": "Editor interactivo de grafos (arrastrar nodos, crear aristas con peso) que anima paso a paso BFS, DFS, Dijkstra, Kruskal, flujo máximo y coloración voraz, mostrando en paralelo la matriz de adyacencia y el espectro del Laplaciano."
  },
  {
    "id": "M11",
    "disciplina": "matematica",
    "idRuta": 11,
    "idVideo": 5,
    "slug": "number-theory",
    "nombreEs": "Teoría de Números",
    "nombreEn": "Number Theory",
    "etapa": "2",
    "etapaTitulo": "Núcleo Universitario: Cálculo, Linealidad y Discreta",
    "prerrequisitosMath": [
      "M03",
      "M05",
      "M06"
    ],
    "mentorId": "ramanujan",
    "temario": {
      "basico": [
        "Números primos",
        "Teorema Fundamental de la Aritmética",
        "infinitud de los primos (Euclides)",
        "criba de Eratóstenes",
        "ecuaciones diofánticas lineales",
        "ternas pitagóricas y funciones aritméticas básicas ($d(n)$, $\\sigma(n)$, $\\varphi(n)$)"
      ],
      "intermedio": [
        "Convolución de Dirichlet",
        "función de Möbius $\\mu(n)$ y fórmula de inversión de Möbius",
        "fracciones continuas",
        "aproximación diofántica (teorema de Dirichlet)",
        "ecuación de Pell ($x^2 - Dy^2 = 1$)",
        "suma de dos y cuatro cuadrados (Fermat y Lagrange) y distribución elemental de primos (postulado de Bertrand)"
      ],
      "avanzado": [
        "Teoría Analítica de Números: función zeta de Riemann $\\zeta(s) = \\sum n^{-s} = \\prod_p (1-p^{-s})^{-1}$",
        "Teorema de los Números Primos ($\\pi(x) \\sim x/\\ln x$)",
        "series $L$ de Dirichlet y teorema de primos en progresiones aritméticas. Teoría Algebraica de Números: campos numéricos",
        "anillos de enteros $\\mathcal{O}_K$",
        "factorización única de ideales en dominios de Dedekind",
        "grupo de clases de ideales y teorema de unidades de Dirichlet"
      ],
      "frontera": [
        "Curvas elípticas (teorema de Mordell-Weil, conjetura de Birch y Swinnerton-Dyer)",
        "formas modulares",
        "teorema de modularidad (demostración de Wiles del Último Teorema de Fermat)",
        "números $p$-ádicos $\\mathbb{Q}_p$",
        "Hipótesis de Riemann y Programa de Langlands"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Producto de Euler y función zeta de Riemann",
        "ecuacionLatex": "\\zeta(s) = \\sum_{n=1}^{\\infty} \\frac{1}{n^s} = \\prod_{p \\text{ primo}} \\left(1 - p^{-s}\\right)^{-1}",
        "descripcion": "Puente analítico entre la suma sobre enteros y la distribución multiplicativa de los primos."
      },
      {
        "nombre": "Teorema de los Números Primos",
        "ecuacionLatex": "\\pi(x) \\sim \\frac{x}{\\ln x}",
        "descripcion": "Estimación asintótica de la densidad de números primos menores o iguales a x."
      },
      {
        "nombre": "Descenso infinito de Fermat",
        "ecuacionLatex": "x^4 + y^4 = z^2 \\implies \\text{sin soluciones en } \\mathbb{Z}^+",
        "descripcion": "Inducción inversa sobre enteros positivos para probar imposibilidad de ecuaciones diofánticas."
      },
      {
        "nombre": "Ley de grupo en curvas elípticas",
        "ecuacionLatex": "y^2 = x^3 + ax + b, \\quad \\Delta = -16(4a^3 + 27b^2) \\neq 0",
        "descripcion": "Estructura abeliana de puntos racionales mediante la regla de la secante y la tangente."
      }
    ],
    "entornos": {
      "analitico": "demostraciones diofánticas, algebraicas y asintóticas",
      "computacional": "PARI/GP, SageMath, SymPy.ntheory y FLINT para factorización y curvas elípticas",
      "visual": "espiral de Ulam, espiral de Sacks y ceros no triviales de $\\zeta(s)$ en la recta crítica $\\mathrm{Re}(s)=1/2$",
      "formal": "Formalización de teoría de números algebraica y analítica en Lean 4 (Mathlib.NumberTheory)."
    },
    "aplicaciones": [
      "Criptografía moderna (RSA, ECC, criptografía basada en isogenias)",
      "códigos correctores de errores",
      "generación de secuencias pseudoaleatorias",
      "física cuántica (espectros de matrices aleatorias y ceros de $\\zeta(s)$) y acústica (difusores de residuos cuadráticos)"
    ],
    "referentesUniversitarios": [
      "MIT 18.781/18.783/18.785",
      "Cambridge Part II Number Theory"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.500–18.999)",
        "url": "https://student.mit.edu/catalog/m18b.html"
      },
      {
        "institucion": "University of Cambridge",
        "curso": "Mathematical Tripos (Part IA–III)",
        "url": "https://www.maths.cam.ac.uk/undergrad/course"
      }
    ],
    "bibliografia": [
      "Hardy & Wright (An Introduction to the Theory of Numbers)",
      "Apostol (Introduction to Analytic Number Theory)",
      "Neukirch (Algebraic Number Theory)",
      "Silverman (The Arithmetic of Elliptic Curves)"
    ],
    "widgetInteractivo": "Visualizador interactivo de la Espiral de Ulam y Espiral de Sacks con resaltado de polinomios generadores de primos, además de un graficador interactivo de $\\pi(x)$ vs. $\\mathrm{Li}(x)$ y $x/\\ln x$."
  },
  {
    "id": "M12",
    "disciplina": "matematica",
    "idRuta": 12,
    "idVideo": 6,
    "slug": "probability",
    "nombreEs": "Probabilidad",
    "nombreEn": "Probability",
    "etapa": "2",
    "etapaTitulo": "Núcleo Universitario: Cálculo, Linealidad y Discreta",
    "prerrequisitosMath": [
      "M04",
      "M06",
      "M09"
    ],
    "mentorId": "kolmogorov",
    "temario": {
      "basico": [
        "Espacios muestrales",
        "eventos",
        "axiomas de Kolmogorov ($P(\\Omega)=1$, aditividad contable)",
        "probabilidad condicional",
        "independencia",
        "teorema de la probabilidad total y Teorema de Bayes ($P(A|B) = P(B|A)P(A)/P(B)$)"
      ],
      "intermedio": [
        "Variables aleatorias discretas y continuas",
        "funciones de masa (PMF)",
        "densidad (PDF) y distribución acumulada (CDF)",
        "distribuciones clásicas (Bernoulli, Binomial, Poisson, Geométrica, Uniforme, Exponencial, Normal, Gamma, Beta)",
        "esperanza",
        "varianza",
        "covarianza",
        "correlación",
        "distribuciones conjuntas/marginales/condicionales y funciones generadoras de momentos"
      ],
      "avanzado": [
        "Desigualdades de concentración (Markov, Chebyshev, Chernoff, Hoeffding)",
        "modos de convergencia (casi segura, en probabilidad, en $L^p$, en distribución)",
        "Ley Fuerte y Débil de los Grandes Números",
        "Teorema Central del Límite (vía funciones características $\\varphi_X(t)=\\mathbb{E}[e^{itX}]$)",
        "cadenas de Markov en tiempo discreto y continuo",
        "procesos de Poisson y colas"
      ],
      "frontera": [
        "Probabilidad basada en teoría de la medida (espacios $(\\Omega, \\mathcal{F}, \\mathbb{P})$, esperanza condicional $\\mathbb{E}[X|\\mathcal{G}]$)",
        "martingalas (teorema de parada opcional, convergencia de Doob)",
        "movimiento browniano",
        "cálculo estocástico (ecuaciones diferenciales estocásticas SDE)",
        "teoría de grandes desviaciones y matrices aleatorias"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Teorema de Bayes y condicionamiento iterado",
        "ecuacionLatex": "\\mathbb{P}(A|B) = \\frac{\\mathbb{P}(B|A)\\mathbb{P}(A)}{\\mathbb{P}(B)}, \\quad \\mathbb{E}[X] = \\mathbb{E}[\\mathbb{E}[X|Y]]",
        "descripcion": "Actualización de creencias y cálculo de esperanzas mediante partición de eventos."
      },
      {
        "nombre": "Desigualdad de Chebyshev y concentración",
        "ecuacionLatex": "\\mathbb{P}(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}",
        "descripcion": "Acotación universal de colas de distribución a partir de la varianza."
      },
      {
        "nombre": "Teorema Central del Límite",
        "ecuacionLatex": "\\frac{\\sum_{i=1}^n X_i - n\\mu}{\\sigma\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1)",
        "descripcion": "Convergencia en distribución de sumas estandarizadas i.i.d. hacia la campana gaussiana."
      },
      {
        "nombre": "Lema de Itô en cálculo estocástico",
        "ecuacionLatex": "df(X_t) = f'(X_t)\\,dX_t + \\frac{1}{2}f''(X_t)\\,d\\langle X \\rangle_t",
        "descripcion": "Regla de la cadena para procesos de difusión impulsados por movimiento browniano."
      }
    ],
    "entornos": {
      "analitico": "cálculo exacto de densidades, momentos y límites asintóticos",
      "computacional": "Python (SciPy.stats, NumPy.random, PyMC), R y Julia (Distributions.jl)",
      "visual": "simulaciones de Tablero de Galton, caminatas aleatorias y convergencia al Teorema Central del Límite",
      "formal": "Espacios de medida de probabilidad y martingalas formalizados en Lean 4 (Mathlib.Probability)."
    },
    "aplicaciones": [
      "Finanzas cuantitativas (valoración de opciones Black-Scholes)",
      "IA probabilística y modelos generativos (modelos de difusión)",
      "seguros y actuaría",
      "confiabilidad de sistemas",
      "física estadística y telecomunicaciones"
    ],
    "referentesUniversitarios": [
      "MIT 18.05/18.600/18.615/18.675",
      "Cambridge Part IA/II Probability"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.500–18.999)",
        "url": "https://student.mit.edu/catalog/m18b.html"
      },
      {
        "institucion": "University of Cambridge",
        "curso": "Mathematical Tripos (Part IA–III)",
        "url": "https://www.maths.cam.ac.uk/undergrad/course"
      },
      {
        "institucion": "ETH Zürich D-MATH",
        "curso": "Compulsory Mathematics Courses",
        "url": "https://math.ethz.ch/library/collection/crc/compulsory.html"
      }
    ],
    "bibliografia": [
      "Blitzstein & Hwang (Introduction to Probability)",
      "Ross (A First Course in Probability)",
      "Durrett (Probability: Theory and Examples)",
      "Williams (Probability with Martingales)"
    ],
    "widgetInteractivo": "Simulador interactivo del Teorema Central del Límite (el usuario dibuja cualquier distribución base arbitraria y lanza $N$ muestras para ver emerger la campana gaussiana) + visualizador de cadenas de Markov con distribución estacionaria."
  },
  {
    "id": "M13",
    "disciplina": "matematica",
    "idRuta": 13,
    "idVideo": 7,
    "slug": "statistics",
    "nombreEs": "Estadística",
    "nombreEn": "Statistics",
    "etapa": "3",
    "etapaTitulo": "Modelado, Inferencia y Computación Aplicada",
    "prerrequisitosMath": [
      "M07",
      "M12"
    ],
    "mentorId": "laplace",
    "temario": {
      "basico": [
        "Estadística descriptiva (media, mediana, moda, varianza, desviación estándar, cuantiles, rango intercuartílico, asimetría y curtosis)",
        "visualización exploratoria (histogramas, diagramas de caja, dispersión, Q-Q plots)",
        "muestreo aleatorio y distribuciones muestrales ($t$ de Student, $\\chi^2$, $F$ de Fisher)"
      ],
      "intermedio": [
        "Estimación puntual (método de momentos, Máxima Verosimilitud MLE)",
        "propiedades de estimadores (insesgadez, consistencia, eficiencia, cota de Cramér-Rao)",
        "intervalos de confianza",
        "pruebas de hipótesis (Neyman-Pearson, error tipo I/II, potencia, $p$-valor, pruebas $t$, $\\chi^2$, ANOVA)",
        "regresión lineal simple y múltiple (OLS) y diagnóstico de residuos"
      ],
      "avanzado": [
        "Modelos Lineales Generalizados (GLM: regresión logística, Poisson)",
        "estadística bayesiana (distribuciones a priori/posteriori, conjugadas, estimación MAP, inferencia MCMC)",
        "estadística no paramétrica (bootstrap, pruebas de permutación, estimación de densidad por núcleos KDE)",
        "análisis multivariado (PCA, LDA, análisis factorial) y series de tiempo (ARIMA, GARCH)"
      ],
      "frontera": [
        "Teoría del aprendizaje estadístico (dimensión VC, complejidad de Rademacher, regularización Lasso/Ridge/Elastic Net, alta dimensionalidad $p \\gg n$)",
        "inferencia causal (gráficos acíclicos dirigidos DAGs de Pearl, cálculo-$do$, resultados potenciales de Rubin, variables instrumentales) y predicción conforme (conformal prediction)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Estimación por Máxima Verosimilitud (MLE)",
        "ecuacionLatex": "\\hat{\\theta}_{\\mathrm{MLE}} = \\arg\\max_{\\theta} \\sum_{i=1}^n \\ln f(x_i \\mid \\theta)",
        "descripcion": "Obtención de parámetros que maximizan la probabilidad de observar la muestra dada."
      },
      {
        "nombre": "Cota de Cramér-Rao e información de Fisher",
        "ecuacionLatex": "\\mathrm{Var}(\\hat{\\theta}) \\ge \\frac{1}{\\mathcal{I}(\\theta)}",
        "descripcion": "Límite inferior teórico para la varianza de cualquier estimador insesgado."
      },
      {
        "nombre": "Regresión lineal y regularización Ridge/Lasso",
        "ecuacionLatex": "\\hat{\\beta} = \\arg\\min_{\\beta} \\left(\\|y - X\\beta\\|_2^2 + \\lambda \\|\\beta\\|_1\\right)",
        "descripcion": "Ajuste de modelos lineales con penalización para evitar sobreajuste y seleccionar variables."
      },
      {
        "nombre": "Inferencia Bayesiana a posteriori",
        "ecuacionLatex": "p(\\theta \\mid D) = \\frac{p(D \\mid \\theta) p(\\theta)}{\\int p(D \\mid \\theta') p(\\theta')\\,d\\theta'}",
        "descripcion": "Actualización secuencial de la distribución de parámetros condicionada a los datos."
      }
    ],
    "entornos": {
      "analitico": "derivación de estimadores, suficiencia (teorema de factorización de Fisher-Neyman) e información de Fisher",
      "computacional": "Python (statsmodels, scikit-learn, PyMC, SciPy.stats), R (tidyverse, Stan)",
      "visual": "gráficos de residuos, bandas de confianza y evolución de distribuciones a posteriori",
      "formal": "Verificación de desigualdades estadísticas y modelos paramétricos en Lean 4 / R / Stan."
    },
    "aplicaciones": [
      "Ensayos clínicos y bioestadística",
      "econometría",
      "pruebas A/B en tecnología",
      "aprendizaje automático",
      "control de calidad industrial (Six Sigma)",
      "ciencias sociales cuantitativas y análisis de riesgo"
    ],
    "referentesUniversitarios": [
      "MIT 18.650/18.657",
      "Stanford STATS 200/300"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.500–18.999)",
        "url": "https://student.mit.edu/catalog/m18b.html"
      },
      {
        "institucion": "MIT Course 18",
        "curso": "Undergraduate Mathematics Roadmaps",
        "url": "https://math.mit.edu/academics/undergrad/roadmaps.html"
      }
    ],
    "bibliografia": [
      "Wasserman (All of Statistics)",
      "Casella & Berger (Statistical Inference)",
      "Hastie, Tibshirani & Friedman (The Elements of Statistical Learning)",
      "Gelman et al. (Bayesian Data Analysis)"
    ],
    "widgetInteractivo": "Laboratorio interactivo de Regresión y Actualización Bayesiana: el usuario arrastra puntos de datos para ver cómo cambian en vivo OLS vs. Ridge vs. Lasso, o ajusta la densidad a priori y agrega observaciones para ver la convergencia de la distribución a posteriori."
  },
  {
    "id": "M14",
    "disciplina": "matematica",
    "idRuta": 14,
    "idVideo": 16,
    "slug": "differential-equations",
    "nombreEs": "Ecuaciones Diferenciales",
    "nombreEn": "Differential Equations",
    "etapa": "3",
    "etapaTitulo": "Modelado, Inferencia y Computación Aplicada",
    "prerrequisitosMath": [
      "M06",
      "M07",
      "M08"
    ],
    "mentorId": "lagrange",
    "temario": {
      "basico": [
        "Clasificación de EDO (orden, linealidad, homogeneidad)",
        "campos de direcciones e isoclinas",
        "EDO de primer orden (variables separables, lineales con factor integrante, exactas, Bernoulli)",
        "teorema de existencia y unicidad de Picard-Lindelöf y modelos básicos (crecimiento logístico, enfriamiento de Newton, circuitos RC)"
      ],
      "intermedio": [
        "EDO lineales de orden superior con coeficientes constantes (ecuación característica, coeficientes indeterminados, variación de parámetros)",
        "osciladores armónicos (amortiguados, forzados y resonancia)",
        "transformada de Laplace (funciones escalón e impulso $\\delta$ de Dirac, convolución)",
        "soluciones en series de potencias (método de Frobenius, ecuaciones de Bessel y Legendre)"
      ],
      "avanzado": [
        "Sistemas lineales de EDO ($\\mathbf{x}' = A\\mathbf{x}$, exponencial matricial $e^{At}$, plano fase y clasificación de nodos/focos/sillas/centros)",
        "teoría de Sturm-Liouville",
        "Ecuaciones en Derivadas Parciales (EDP) clásicas: ecuación del calor ($u_t = \\alpha u_{xx}$)",
        "ecuación de onda ($u_{tt} = c^2 u_{xx}$) y ecuación de Laplace ($\\nabla^2 u = 0$)",
        "método de separación de variables y funciones de Green"
      ],
      "frontera": [
        "Teoría moderna de EDP en espacios de Sobolev $W^{k,p}$ (soluciones débiles, lema de Lax-Milgram, principio del máximo, regularidad elíptica)",
        "leyes de conservación hiperbólicas y ondas de choque",
        "ecuaciones dispersivas no lineales (KdV, Schrödinger no lineal, solitones) y ecuaciones de Navier-Stokes"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Factor integrante para EDO lineales",
        "ecuacionLatex": "\\mu(t) = \\exp\\left(\\int p(t)\\,dt\\right)",
        "descripcion": "Conversión de ecuaciones lineales de primer orden en derivadas exactas de un producto."
      },
      {
        "nombre": "Solución exponencial matricial de sistemas",
        "ecuacionLatex": "\\mathbf{x}' = A\\mathbf{x} \\implies \\mathbf{x}(t) = e^{At}\\mathbf{x}_0",
        "descripcion": "Resolución cerrada de sistemas lineales acoplados y clasificación de retratos de fase."
      },
      {
        "nombre": "Separación de variables y Sturm-Liouville",
        "ecuacionLatex": "u(x,t) = \\sum_{n=1}^{\\infty} c_n \\phi_n(x) T_n(t)",
        "descripcion": "Descomposición espectral de ecuaciones en derivadas parciales en autofunciones ortogonales."
      },
      {
        "nombre": "Transformada de Laplace",
        "ecuacionLatex": "\\mathcal{L}\\{f'(t)\\} = sF(s) - f(0)",
        "descripcion": "Conversión de ecuaciones diferenciales con condiciones iniciales en ecuaciones algebraicas."
      }
    ],
    "entornos": {
      "analitico": "resolución cerrada exacta con verificación por sustitución",
      "computacional": "Python (SciPy.integrate.solve_ivp, SymPy.dsolve, FEniCSx para elementos finitos), Julia (DifferentialEquations.jl) y MATLAB",
      "visual": "campos de pendientes, retratos de fase 2D y simulaciones de ondas/calor 2D",
      "formal": "Existencia de soluciones (Picard-Lindelöf) y teoría de EDO en Lean 4 / Isabelle."
    },
    "aplicaciones": [
      "Dinámica estructural y vibraciones",
      "circuitos RLC y control automático",
      "mecánica de fluidos y transferencia de calor",
      "epidemiología (modelos SIR/SEIR)",
      "cinética química",
      "mecánica cuántica (Schrödinger) y relatividad general"
    ],
    "referentesUniversitarios": [
      "MIT 18.03/18.152/18.303",
      "Cambridge Part IA Differential Equations y Part IB Methods"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.01–18.499)",
        "url": "https://student.mit.edu/catalog/m18a.html"
      },
      {
        "institucion": "University of Cambridge",
        "curso": "Mathematical Tripos (Part IA–III)",
        "url": "https://www.maths.cam.ac.uk/undergrad/course"
      },
      {
        "institucion": "ETH Zürich D-MATH",
        "curso": "Compulsory Mathematics Courses",
        "url": "https://math.ethz.ch/library/collection/crc/compulsory.html"
      }
    ],
    "bibliografia": [
      "Boyce & DiPrima (Elementary Differential Equations)",
      "Tenenbaum & Pollard (Ordinary Differential Equations)",
      "Evans (Partial Differential Equations)"
    ],
    "widgetInteractivo": "Simulador de campo de pendientes y retrato de fase interactivo: el usuario escribe un sistema $\\dot{x}=f(x,y), \\dot{y}=g(x,y)$ y hace clic para lanzar trayectorias integradas con RK4, más un simulador 2D de la ecuación del calor y de onda."
  },
  {
    "id": "M15",
    "disciplina": "matematica",
    "idRuta": 15,
    "idVideo": 24,
    "slug": "numerical-analysis",
    "nombreEs": "Análisis Numérico",
    "nombreEn": "Numerical Analysis",
    "etapa": "3",
    "etapaTitulo": "Modelado, Inferencia y Computación Aplicada",
    "prerrequisitosMath": [
      "M06",
      "M07",
      "M14"
    ],
    "mentorId": "chebyshov",
    "temario": {
      "basico": [
        "Aritmética de punto flotante (estándar IEEE 754)",
        "errores de redondeo y truncamiento",
        "estabilidad numérica y número de condición $\\kappa(A) = \\|A\\|\\|A^{-1}\\|$",
        "búsqueda de raíces de ecuaciones no lineales (bisección, punto fijo, Newton-Raphson con convergencia cuadrática, método de la secante)"
      ],
      "intermedio": [
        "Interpolación polinomial (Lagrange, Newton en diferencias divididas, fenómeno de Runge y nodos de Chebyshev)",
        "splines cúbicos",
        "diferenciación numérica",
        "cuadratura numérica (regla del trapecio, Simpson, extrapolación de Richardson, Romberg y cuadratura gaussiana)"
      ],
      "avanzado": [
        "Álgebra lineal numérica (pivoteo parcial/completo en $LU$, Cholesky, reflexiones de Householder y rotaciones de Givens para $QR$, algoritmo $QR$ para eigenvalores, métodos iterativos Jacobi/Gauss-Seidel/Gradiente Conjugado/GMRES)",
        "resolución numérica de EDO (Euler explícito/implícito, Runge-Kutta RK4, métodos multipaso de Adams, estabilidad A y sistemas rígidos stiff)"
      ],
      "frontera": [
        "Métodos numéricos para EDP: Diferencias Finitas (FDM, condición CFL de Courant-Friedrichs-Lewy, análisis de estabilidad de von Neumann)",
        "Volúmenes Finitos (FVM)",
        "Elementos Finitos (FEM, formulación variacional de Galerkin)",
        "métodos espectrales",
        "métodos sin malla y redes neuronales informadas por la física (PINNs)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Número de condición y estabilidad numérica",
        "ecuacionLatex": "\\kappa(A) = \\|A\\|\\|A^{-1}\\|",
        "descripcion": "Medida de sensibilidad de un problema lineal ante perturbaciones y errores de redondeo."
      },
      {
        "nombre": "Método de Newton-Raphson",
        "ecuacionLatex": "x_{k+1} = x_k - \\frac{f(x_k)}{f'(x_k)}",
        "descripcion": "Búsqueda iterativa de raíces con convergencia cuadrática local."
      },
      {
        "nombre": "Integración Runge-Kutta de orden 4 (RK4)",
        "ecuacionLatex": "y_{n+1} = y_n + \\frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)",
        "descripcion": "Esquema numérico de alta precisión para integrar sistemas de ecuaciones diferenciales ordinarias."
      },
      {
        "nombre": "Condición de estabilidad CFL",
        "ecuacionLatex": "C = \\frac{u\\,\\Delta t}{\\Delta x} \\le C_{\\max}",
        "descripcion": "Restricción entre paso temporal y espacial para garantizar convergencia en EDP explícitas."
      }
    ],
    "entornos": {
      "analitico": "demostración de órdenes de convergencia $O(h^p)$ y regiones de estabilidad absoluta",
      "computacional": "Python (NumPy, SciPy, Numba, FEniCSx), Julia, C++ (Eigen, PETSc) y MATLAB",
      "visual": "visualización de convergencia de Newton, mallas FEM y mapas de error",
      "formal": "Verificación de aritmética de punto flotante IEEE 754 y cotas de error en Coq (Flocq)."
    },
    "aplicaciones": [
      "Simulación aeronáutica y automotriz (CFD y FEA)",
      "pronóstico meteorológico y climático",
      "renderizado físico",
      "física de plasmas",
      "ingeniería sísmica",
      "diseño de fármacos y simulación financiera"
    ],
    "referentesUniversitarios": [
      "MIT 18.330/18.335J/18.085",
      "ETH Zürich Numerical Analysis"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.01–18.499)",
        "url": "https://student.mit.edu/catalog/m18a.html"
      },
      {
        "institucion": "ETH Zürich D-MATH",
        "curso": "Bachelor in Mathematics Curriculum",
        "url": "https://ethz.ch/en/studies/bachelor/bachelors-degree-programmes/natural-sciences-and-mathematics/mathematics.html"
      },
      {
        "institucion": "ETH Zürich D-MATH",
        "curso": "Compulsory Mathematics Courses",
        "url": "https://math.ethz.ch/library/collection/crc/compulsory.html"
      }
    ],
    "bibliografia": [
      "Burden & Faires (Numerical Analysis)",
      "Trefethen & Bau (Numerical Linear Algebra)",
      "LeVeque (Finite Difference Methods for ODEs and PDEs)"
    ],
    "widgetInteractivo": "Banco de pruebas numérico interactivo: compara en vivo Euler vs. RK4 (mostrando inestabilidad al subir el paso $h$), el fenómeno de Runge con nodos equiespaciados vs. Chebyshev y la convergencia paso a paso de Newton-Raphson."
  },
  {
    "id": "M16",
    "disciplina": "matematica",
    "idRuta": 16,
    "idVideo": 23,
    "slug": "optimization",
    "nombreEs": "Optimización",
    "nombreEn": "Optimization",
    "etapa": "3",
    "etapaTitulo": "Modelado, Inferencia y Computación Aplicada",
    "prerrequisitosMath": [
      "M06",
      "M07",
      "M08",
      "M15"
    ],
    "mentorId": "katherine-johnson",
    "temario": {
      "basico": [
        "Formulación de problemas de optimización ($\\min f(x)$ sujeto a $g_i(x)\\le 0, h_j(x)=0$)",
        "regiones factibles",
        "óptimos locales vs. globales",
        "condiciones de primer y segundo orden sin restricciones ($\\nabla f(x^*)=0$, Hessiano semidefinido positivo) y multiplicadores de Lagrange para restricciones de igualdad"
      ],
      "intermedio": [
        "Programación Lineal (LP): geometría de politopos",
        "método Simplex",
        "dualidad fuerte/débil y análisis de sensibilidad; análisis convexo (conjuntos y funciones convexas, desigualdad de Jensen, proyección sobre conjuntos convexos)",
        "condiciones de Karush-Kuhn-Tucker (KKT) y dualidad lagrangiana"
      ],
      "avanzado": [
        "Métodos iterativos de primer orden (descenso por gradiente, búsqueda de línea de Armijo-Wolfe, momento de Nesterov acelerado, gradiente proximal, ADMM) y de segundo orden (Newton, cuasi-Newton BFGS/L-BFGS, regiones de confianza)",
        "métodos de punto interior",
        "programación cuadrática (QP)",
        "cónica de segundo orden (SOCP) y semidefinida (SDP)"
      ],
      "frontera": [
        "Optimización estocástica (SGD, Adam, reducción de varianza SVRG/SAGA)",
        "optimización no convexa (puntos silla, paisajes de pérdida en Deep Learning)",
        "programación entera mixta (MIP: branch-and-bound, planos de corte)",
        "optimización robusta/estocástica",
        "control óptimo (Principio del Máximo de Pontryagin, ecuación de Hamilton-Jacobi-Bellman) y optimización en variedades riemannianas"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Condiciones de Karush-Kuhn-Tucker (KKT)",
        "ecuacionLatex": "\\nabla f(x^*) + \\sum_{i} \\mu_i \\nabla g_i(x^*) + \\sum_{j} \\lambda_j \\nabla h_j(x^*) = 0",
        "descripcion": "Condiciones necesarias de primer orden (y suficientes bajo convexidad) con restricciones."
      },
      {
        "nombre": "Descenso por gradiente acelerado de Nesterov",
        "ecuacionLatex": "x_{k+1} = y_k - \\eta \\nabla f(y_k), \\quad y_{k+1} = x_{k+1} + \\beta_k(x_{k+1} - x_k)",
        "descripcion": "Optimización de primer orden que alcanza tasa óptima O(1/k^2) en funciones convexas suaves."
      },
      {
        "nombre": "Dualidad Lagrangiana y condición de Slater",
        "ecuacionLatex": "d^* = \\max_{\\mu \\ge 0, \\lambda} \\inf_x \\mathcal{L}(x, \\mu, \\lambda) \\le p^*",
        "descripcion": "Acotación inferior del óptimo primal y dualidad fuerte en problemas convexos."
      },
      {
        "nombre": "Método de Newton y cuasi-Newton (BFGS)",
        "ecuacionLatex": "x_{k+1} = x_k - \\alpha_k H_k^{-1} \\nabla f(x_k)",
        "descripcion": "Uso de información de curvatura de segundo orden para convergencia superlineal o cuadrática."
      }
    ],
    "entornos": {
      "analitico": "derivación de condiciones KKT, problema dual y tasas de convergencia $O(1/k), O(1/k^2), O(\\rho^k)$",
      "computacional": "Python (CVXPY, SciPy.optimize, PyTorch, OR-Tools), Julia (JuMP.jl) y solucionadores Gurobi/HiGHS",
      "visual": "curvas de nivel con trayectorias de optimizadores (GD vs. Momentum vs. Adam vs. Newton)",
      "formal": "Verificación de certificados de dualidad convexa y optimalidad KKT en Lean 4 / Coq."
    },
    "aplicaciones": [
      "Entrenamiento de modelos de IA y LLMs",
      "logística y cadenas de suministro",
      "asignación de portafolios financieros (Markowitz)",
      "diseño estructural y topológico",
      "control de trayectorias aeroespaciales y redes eléctricas inteligentes"
    ],
    "referentesUniversitarios": [
      "Stanford EE364A/B (Stephen Boyd)",
      "MIT 18.409/6.7210"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "MIT Course 18",
        "curso": "Course 18 Catalog (18.01–18.499)",
        "url": "https://student.mit.edu/catalog/m18a.html"
      },
      {
        "institucion": "MIT Course 18",
        "curso": "Undergraduate Mathematics Roadmaps",
        "url": "https://math.mit.edu/academics/undergrad/roadmaps.html"
      }
    ],
    "bibliografia": [
      "Boyd & Vandenberghe (Convex Optimization)",
      "Nocedal & Wright (Numerical Optimization)",
      "Bertsekas (Nonlinear Programming)"
    ],
    "widgetInteractivo": "Carrera interactiva de optimizadores sobre paisajes 2D/3D (valle de Rosenbrock, función de Himmelblau, punto silla): compara en tiempo real Descenso por Gradiente, Nesterov, Adam y Newton con tasa de aprendizaje ajustable."
  }
];
