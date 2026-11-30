import type { CurriculumField } from "./fieldsTypes";

export const RAW_MATH_FIELDS_17_TO_32: Omit<CurriculumField, "desbloquea">[] = [
  {
    "id": "M17",
    "disciplina": "matematica",
    "idRuta": 17,
    "idVideo": 27,
    "slug": "information-theory",
    "nombreEs": "Teoría de la Información",
    "nombreEn": "Information Theory",
    "etapa": "3",
    "etapaTitulo": "Modelado, Inferencia y Computación Aplicada",
    "prerrequisitosMath": [
      "M12",
      "M13",
      "M16"
    ],
    "mentorId": "claude-shannon",
    "temario": {
      "basico": [
        "Autoinformación $I(x) = -\\log_2 p(x)$",
        "entropía de Shannon $H(X) = -\\sum p(x)\\log_2 p(x)$",
        "entropía conjunta $H(X,Y)$",
        "entropía condicional $H(Y|X)$",
        "información mutua $I(X;Y) = H(X) - H(X|Y)$ y diagramas de información"
      ],
      "intermedio": [
        "Divergencia de Kullback-Leibler $D_{\\mathrm{KL}}(P\\|Q) = \\sum P(x)\\log(P(x)/Q(x))$",
        "desigualdad de Gibbs",
        "propiedad de equipartición asintótica (AEP) y conjuntos típicos",
        "compresión de datos sin pérdida (desigualdad de Kraft, códigos prefijo óptimos de Huffman, codificación aritmética y Lempel-Ziv LZ77/LZW) y Primer Teorema de Shannon (codificación de fuente)"
      ],
      "avanzado": [
        "Capacidad de canal $C = \\max_{p(x)} I(X;Y)$",
        "Segundo Teorema de Shannon (codificación de canal ruidoso)",
        "entropía diferencial $h(X)$",
        "canal gaussiano aditivo (teorema de Shannon-Hartley $C = B\\log_2(1 + \\mathrm{SNR})$)",
        "teoría tasa-distorsión (compresión con pérdida) y códigos correctores de errores (Hamming, Reed-Solomon, LDPC, Turbo y Códigos Polares)"
      ],
      "frontera": [
        "Teoría de la información en red (canales de acceso múltiple y difusión)",
        "teoría de la información cuántica (entropía de von Neumann $S(\\rho) = -\\mathrm{Tr}(\\rho\\log\\rho)$, límite de Holevo, entrelazamiento y corrección de errores cuánticos)",
        "principio del cuello de botella de la información en Deep Learning y complejidad algorítmica de Kolmogorov"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Entropía de Shannon e información mutua",
        "ecuacionLatex": "H(X) = -\\sum_{x} p(x)\\log_2 p(x), \\quad I(X;Y) = H(X) - H(X|Y)",
        "descripcion": "Cuantificación de incertidumbre promedio y dependencia informacional entre variables."
      },
      {
        "nombre": "Divergencia de Kullback-Leibler",
        "ecuacionLatex": "D_{\\mathrm{KL}}(P\\|Q) = \\sum_{x} P(x)\\log\\frac{P(x)}{Q(x)} \\ge 0",
        "descripcion": "Medida asimétrica de discrepancia entre distribuciones y base de la entropía cruzada."
      },
      {
        "nombre": "Capacidad de canal de Shannon-Hartley",
        "ecuacionLatex": "C = B\\log_2\\left(1 + \\mathrm{SNR}\\right)",
        "descripcion": "Tasa máxima teórica de transmisión libre de errores sobre un canal gaussiano ruidoso."
      },
      {
        "nombre": "Desigualdad de procesamiento de datos",
        "ecuacionLatex": "X \\to Y \\to Z \\implies I(X;Z) \\le I(X;Y)",
        "descripcion": "Principio fundamental que garantiza que ningún posprocesamiento crea nueva información."
      }
    ],
    "entornos": {
      "analitico": "demostraciones con desigualdad de Jensen y cadenas de entropía",
      "computacional": "Python (SciPy.stats.entropy, dit, Sionna/CommPy para canales y códigos)",
      "visual": "árboles interactivos de Huffman y curvas de capacidad vs. SNR",
      "formal": "Formalización de entropía de Shannon, códigos prefijo y desigualdad de Kraft en Coq (Infotheo)."
    },
    "aplicaciones": [
      "Compresión de archivos y multimedia (ZIP, PNG, MP3, H.265/AV1)",
      "comunicaciones 5G/6G y satelitales",
      "funciones de pérdida en IA (entropía cruzada, divergencia KL en VAEs y RLHF)",
      "criptografía (secreto perfecto de Shannon) y neurociencia computacional"
    ],
    "referentesUniversitarios": [
      "MIT 18.424/6.441",
      "Stanford EE376A"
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
      "Cover & Thomas (Elements of Information Theory)",
      "MacKay (Information Theory, Inference, and Learning Algorithms)",
      "Shannon (A Mathematical Theory of Communication, 1948)"
    ],
    "widgetInteractivo": "Constructor interactivo de códigos de Huffman a partir de cualquier texto introducido por el usuario (calculando entropía de Shannon, longitud media y tasa de compresión) + simulador de canal binario simétrico con ruido ajustable."
  },
  {
    "id": "M18",
    "disciplina": "matematica",
    "idRuta": 18,
    "idVideo": 31,
    "slug": "real-analysis",
    "nombreEs": "Análisis Real",
    "nombreEn": "Real Analysis",
    "etapa": "4",
    "etapaTitulo": "Rigor Analítico y Estructuras Abstractas",
    "prerrequisitosMath": [
      "M04",
      "M06",
      "M07"
    ],
    "mentorId": "weierstrass",
    "temario": {
      "basico": [
        "Construcción rigurosa de $\\mathbb{R}$ (cortaduras de Dedekind y sucesiones de Cauchy)",
        "axioma del supremo",
        "sucesiones reales (límites $\\varepsilon$-$N$, teorema de Bolzano-Weierstrass, criterio de Cauchy, $\\limsup$ y $\\liminf$)",
        "series infinitas y reordenamiento de Riemann"
      ],
      "intermedio": [
        "Topología de espacios métricos (abiertos, cerrados, compacidad, teorema de Heine-Borel, completitud, conexidad)",
        "continuidad ($\\varepsilon$-$\\delta$)",
        "continuidad uniforme",
        "diferenciación rigurosa (teoremas de Rolle, Valor Medio y Taylor)",
        "integral de Riemann-Darboux y criterio de integrabilidad de Lebesgue"
      ],
      "avanzado": [
        "Sucesiones y series de funciones (convergencia puntual vs. uniforme, prueba M de Weierstrass, teorema de Arzelà-Ascoli, teorema de Stone-Weierstrass, función continua en todo punto y diferenciable en ninguno de Weierstrass)",
        "teorema de la función inversa e implícita en $\\mathbb{R}^n$",
        "teoría de la medida e integral de Lebesgue ($\\sigma$-álgebras, medida exterior, teoremas de convergencia monótona, Fatou y convergencia dominada)"
      ],
      "frontera": [
        "Espacios $L^p$ (desigualdades de Hölder y Minkowski, completitud)",
        "teoría de la diferenciación (teorema de Radon-Nikodym, teorema de diferenciación de Lebesgue)",
        "análisis funcional (espacios de Banach y Hilbert, teoremas de Hahn-Banach, Banach-Steinhaus y aplicación abierta) y teoría de distribuciones de Schwartz"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Definición épsilon-delta y criterio de Cauchy",
        "ecuacionLatex": "\\forall \\varepsilon > 0,\\; \\exists N : \\forall m,n \\ge N,\\; |x_m - x_n| < \\varepsilon",
        "descripcion": "Caracterización intrínseca de convergencia sin conocer el límite de antemano."
      },
      {
        "nombre": "Teorema del punto fijo de Banach",
        "ecuacionLatex": "d(T(x), T(y)) \\le c\\,d(x,y),\\; c < 1 \\implies \\exists! x^* : T(x^*) = x^*",
        "descripcion": "Garantía de existencia y unicidad mediante contracciones en espacios métricos completos."
      },
      {
        "nombre": "Teorema de Convergencia Dominada de Lebesgue",
        "ecuacionLatex": "|f_n| \\le g \\in L^1 \\implies \\lim_{n\\to\\infty}\\int f_n\\,d\\mu = \\int \\lim_{n\\to\\infty} f_n\\,d\\mu",
        "descripcion": "Condición óptima para intercambiar límites e integrales en teoría de la medida."
      },
      {
        "nombre": "Desigualdades de Hölder y Minkowski en L^p",
        "ecuacionLatex": "\\|fg\\|_1 \\le \\|f\\|_p \\|g\\|_q, \\quad \\frac{1}{p} + \\frac{1}{q} = 1",
        "descripcion": "Dualidad y estructura normada completa en espacios funcionales de Lebesgue."
      }
    ],
    "entornos": {
      "analitico": "demostraciones formales rigurosas (el corazón de la madurez matemática)",
      "computacional": "Python (mpmath aritmética de precisión arbitraria) para experimentar con funciones patológicas (Weierstrass, Cantor, Thomae)",
      "visual": "Diagramas estructurales, gráficas interactivas en Desmos/GeoGebra y visualización en SVG/Canvas",
      "formal": "Lean 4 (Mathlib.Analysis) para verificación mecánica de teoremas de convergencia y medida"
    },
    "aplicaciones": [
      "Fundamento riguroso de la teoría moderna de la probabilidad",
      "ecuaciones en derivadas parciales",
      "mecánica cuántica (operadores en espacios de Hilbert)",
      "teoría de aproximación en redes neuronales (teorema de aproximación universal) y procesamiento de señales"
    ],
    "referentesUniversitarios": [
      "MIT 18.100A/B",
      "Harvard Math 55b",
      "Princeton MAT 215",
      "ETH Zürich Analysis III"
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
      },
      {
        "institucion": "Legacy R.L. Moore",
        "curso": "Inquiry-Based Learning (Método Moore)",
        "url": "https://legacyrlmoore.org/reference/quick_start.pdf"
      }
    ],
    "bibliografia": [
      "Rudin (Principles of Mathematical Analysis y Real and Complex Analysis)",
      "Abbott (Understanding Analysis)",
      "Tao (Analysis I & II)",
      "Folland (Real Analysis)"
    ],
    "widgetInteractivo": "Explorador interactivo $\\varepsilon$-$\\delta$ (el usuario reduce $\\varepsilon$ y busca visualmente un $\\delta$ válido) + laboratorio de funciones patológicas (función de Weierstrass con zoom fractal, escalera de Cantor y convergencia uniforme vs. puntual)."
  },
  {
    "id": "M19",
    "disciplina": "matematica",
    "idRuta": 19,
    "idVideo": 14,
    "slug": "complex-analysis",
    "nombreEs": "Análisis Complejo",
    "nombreEn": "Complex Analysis",
    "etapa": "4",
    "etapaTitulo": "Rigor Analítico y Estructuras Abstractas",
    "prerrequisitosMath": [
      "M08",
      "M18"
    ],
    "mentorId": "cauchy",
    "temario": {
      "basico": [
        "Cuerpo de los números complejos $\\mathbb{C}$",
        "geometría del plano complejo (forma polar, raíces $n$-ésimas de la unidad, proyección estereográfica y esfera de Riemann $\\widehat{\\mathbb{C}}$)",
        "funciones elementales complejas ($\\exp, \\log$ multivaluada, ramas y cortes de rama, potencias complejas y funciones trigonométricas/hiperbólicas)"
      ],
      "intermedio": [
        "Diferenciabilidad compleja y holomorfía",
        "ecuaciones de Cauchy-Riemann ($u_x = v_y, u_y = -v_x$)",
        "funciones armónicas",
        "integración de contorno",
        "Teorema Integral de Cauchy ($\\oint_\\gamma f(z)\\,dz = 0$)",
        "Fórmula Integral de Cauchy ($f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint \\frac{f(z)}{(z-z_0)^{n+1}}\\,dz$)",
        "teorema de Liouville y Teorema Fundamental del Álgebra"
      ],
      "avanzado": [
        "Series de Laurent",
        "clasificación de singularidades aisladas (evitables, polos, esenciales, teorema de Casorati-Weierstrass)",
        "Teorema de los Residuos y evaluación de integrales reales impropias",
        "principio del argumento",
        "teorema de Rouché",
        "principio del módulo máximo",
        "transformaciones conformes (transformaciones de Möbius) y Teorema de la Aplicación de Riemann"
      ],
      "frontera": [
        "Continuación analítica y superficies de Riemann",
        "funciones elípticas de Weierstrass ($\\wp$) y Jacobi",
        "formas modulares",
        "análisis complejo en varias variables ($\\mathbb{C}^n$, teorema de extensión de Hartogs) y dinámica holomorfa (conjuntos de Julia y Mandelbrot)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Ecuaciones de Cauchy-Riemann",
        "ecuacionLatex": "\\frac{\\partial u}{\\partial x} = \\frac{\\partial v}{\\partial y}, \\quad \\frac{\\partial u}{\\partial y} = -\\frac{\\partial v}{\\partial x}",
        "descripcion": "Condición diferencial necesaria y suficiente para la diferenciabilidad compleja."
      },
      {
        "nombre": "Fórmula Integral de Cauchy",
        "ecuacionLatex": "f^{(n)}(z_0) = \\frac{n!}{2\\pi i} \\oint_{\\gamma} \\frac{f(z)}{(z-z_0)^{n+1}}\\,dz",
        "descripcion": "Determinación de una función holomorfa y todas sus derivadas por sus valores en la frontera."
      },
      {
        "nombre": "Teorema de los Residuos",
        "ecuacionLatex": "\\oint_{\\gamma} f(z)\\,dz = 2\\pi i \\sum_{k} \\mathrm{Res}(f, z_k)",
        "descripcion": "Evaluación exacta de integrales reales impropias y sumas mediante singularidades aisladas."
      },
      {
        "nombre": "Transformaciones conformes de Möbius",
        "ecuacionLatex": "T(z) = \\frac{az + b}{cz + d}, \\quad ad - bc \\neq 0",
        "descripcion": "Automorfismos de la esfera de Riemann que preservan ángulos y circunferencias generalizadas."
      }
    ],
    "entornos": {
      "analitico": "evaluación de residuos, mapeos conformes y series de Laurent",
      "computacional": "Python (SymPy.residue, mpmath, NumPy complejo)",
      "visual": "coloreado de dominio (domain coloring: fase como tono y magnitud como brillo) y deformación de rejillas conformes",
      "formal": "Teorema de Cauchy, integrales de contorno y holomorfía en Lean 4 (Mathlib.Analysis.Complex)."
    },
    "aplicaciones": [
      "Aerodinámica y flujo potencial 2D (transformación de Joukowsky para perfiles alares)",
      "ingeniería eléctrica y control (estabilidad de Nyquist, polos y ceros en el plano $s$)",
      "electrostática 2D",
      "teoría cuántica de campos (teoría conforme CFT) y teoría analítica de números"
    ],
    "referentesUniversitarios": [
      "MIT 18.04/18.112",
      "Cambridge Part IB Complex Analysis"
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
        "institucion": "Harvard University",
        "curso": "Math 55 Honors Sequence",
        "url": "https://www.math.harvard.edu/demystifying-math-55/"
      }
    ],
    "bibliografia": [
      "Ahlfors (Complex Analysis)",
      "Stein & Shakarchi (Complex Analysis)",
      "Needham (Visual Complex Analysis)",
      "Conway (Functions of One Complex Variable)"
    ],
    "widgetInteractivo": "Visualizador de Domain Coloring en WebGL: el usuario escribe cualquier función $f(z)$ (ej. $(z^2-1)/(z-i)^2$ o $\\zeta(z)$) y observa en vivo polos, ceros, cortes de rama y deformación conforme de mallas ortogonales."
  },
  {
    "id": "M20",
    "disciplina": "matematica",
    "idRuta": 20,
    "idVideo": 15,
    "slug": "fourier-analysis",
    "nombreEs": "Análisis de Fourier",
    "nombreEn": "Fourier Analysis",
    "etapa": "4",
    "etapaTitulo": "Rigor Analítico y Estructuras Abstractas",
    "prerrequisitosMath": [
      "M02",
      "M08",
      "M14",
      "M18",
      "M19"
    ],
    "mentorId": "joseph-fourier",
    "temario": {
      "basico": [
        "Funciones periódicas",
        "ortogonalidad de senos y cosenos",
        "coeficientes y Series de Fourier reales y complejas ($f(x) \\sim \\sum_{n=-\\infty}^\\infty \\hat{f}(n)e^{inx}$)",
        "fenómeno de Gibbs en discontinuidades y teorema de convergencia puntual de Dirichlet"
      ],
      "intermedio": [
        "Transformada de Fourier continua ($\\hat{f}(\\xi) = \\int_{-\\infty}^\\infty f(x)e^{-2\\pi i x\\xi}\\,dx$)",
        "fórmula de inversión",
        "teorema de convolución ($\\widehat{f*g} = \\hat{f}\\cdot\\hat{g}$)",
        "identidad de Parseval y teorema de Plancherel",
        "teorema de muestreo de Nyquist-Shannon y principio de incertidumbre de Heisenberg ($\\Delta x\\,\\Delta \\xi \\ge 1/(4\\pi)$)"
      ],
      "avanzado": [
        "Transformada Discreta de Fourier (DFT) y algoritmo de Transformada Rápida de Fourier (FFT de Cooley-Tukey en $O(N\\log N)$)",
        "análisis de Fourier en el espacio de Schwartz $\\mathcal{S}(\\mathbb{R}^n)$ y distribuciones temperadas",
        "fórmula de sumación de Poisson",
        "núcleo de Dirichlet/Fejér y resolución espectral de EDP"
      ],
      "frontera": [
        "Análisis tiempo-frecuencia (Transformada de Fourier de Tiempo Corto STFT, transformada de Gabor y Wavelets / ondículas de Haar y Daubechies)",
        "análisis armónico en grupos localmente compactos (dualidad de Pontryagin, teorema de Peter-Weyl)",
        "operadores integrales singulares (transformada de Hilbert, Calderón-Zygmund) y muestreo comprimido (compressed sensing)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Series de Fourier y ortogonalidad",
        "ecuacionLatex": "f(x) \\sim \\sum_{n=-\\infty}^{\\infty} \\hat{f}(n) e^{inx}",
        "descripcion": "Descomposición de señales periódicas en armónicos complejos ortogonales."
      },
      {
        "nombre": "Transformada de Fourier y convolución",
        "ecuacionLatex": "\\hat{f}(\\xi) = \\int_{-\\infty}^{\\infty} f(x)e^{-2\\pi i x\\xi}\\,dx, \\quad \\widehat{f * g} = \\hat{f}\\cdot\\hat{g}",
        "descripcion": "Conversión de ecuaciones diferenciales y convoluciones en multiplicaciones algebraicas."
      },
      {
        "nombre": "Identidad de Plancherel y Parseval",
        "ecuacionLatex": "\\int_{-\\infty}^{\\infty} |f(x)|^2\\,dx = \\int_{-\\infty}^{\\infty} |\\hat{f}(\\xi)|^2\\,d\\xi",
        "descripcion": "Conservación de la energía total entre el dominio temporal y el dominio frecuencial."
      },
      {
        "nombre": "Principio de incertidumbre de Heisenberg",
        "ecuacionLatex": "\\Delta x \\, \\Delta \\xi \\ge \\frac{1}{4\\pi}",
        "descripcion": "Límite fundamental de localización simultánea en tiempo/espacio y frecuencia."
      }
    ],
    "entornos": {
      "analitico": "cálculo de transformadas, identidades de Parseval y resolución espectral de EDP",
      "computacional": "Python (NumPy.fft, SciPy.signal, PyWavelets), MATLAB y FFTW",
      "visual": "epiciclos de Fourier dibujando contornos cerrados, espectrogramas y filtros paso-bajo/paso-alto en vivo",
      "formal": "Transformada de Fourier en L^1/L^2 y teorema de Plancherel en Lean 4 (Mathlib.Analysis.Fourier)."
    },
    "aplicaciones": [
      "Compresión de audio e imagen (MP3, JPEG/DCT, JPEG2000/Wavelets)",
      "resonancia magnética nuclear (MRI) y tomografía",
      "telecomunicaciones OFDM (Wi-Fi, 4G/5G)",
      "cristalografía de rayos X",
      "sismología y astronomía interferométrica"
    ],
    "referentesUniversitarios": [
      "MIT 18.103/18.155",
      "Princeton MAT 325"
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
      "Stein & Shakarchi (Fourier Analysis: An Introduction)",
      "Folland (Fourier Analysis and Its Applications)",
      "Mallat (A Wavelet Tour of Signal Processing)"
    ],
    "widgetInteractivo": "Sintetizador y dibujante de epiciclos de Fourier: el usuario dibuja cualquier curva cerrada a mano alzada o carga una señal de audio y ajusta el número de armónicos $N$ para ver la reconstrucción y el espectro de frecuencias en tiempo real."
  },
  {
    "id": "M21",
    "disciplina": "matematica",
    "idRuta": 21,
    "idVideo": 17,
    "slug": "group-theory",
    "nombreEs": "Teoría de Grupos",
    "nombreEn": "Group Theory",
    "etapa": "4",
    "etapaTitulo": "Rigor Analítico y Estructuras Abstractas",
    "prerrequisitosMath": [
      "M03",
      "M04",
      "M05",
      "M07"
    ],
    "mentorId": "galois",
    "temario": {
      "basico": [
        "Definición axiomática de grupo $(G,*)$ (clausura, asociatividad, identidad, inverso)",
        "grupos abelianos y no abelianos",
        "ejemplos canónicos ($\\mathbb{Z}_n$, grupos simétricos $S_n$, grupos diedrales $D_n$, grupos lineales $GL_n(F), SL_n(F), O(n), SO(n)$)",
        "subgrupos",
        "orden de un elemento",
        "grupos cíclicos y tablas de Cayley"
      ],
      "intermedio": [
        "Clases laterales (cosets)",
        "Teorema de Lagrange ($|H|$ divide a $|G|$)",
        "subgrupos normales",
        "grupos cociente $G/N$",
        "homomorfismos e isomorfismos",
        "los Tres Teoremas de Isomorfía",
        "teorema de Cayley",
        "productos directos y semidirectos",
        "y acciones de grupos sobre conjuntos (teorema órbita-estabilizador, ecuación de clases)"
      ],
      "avanzado": [
        "Teorema de estructura de grupos abelianos finitamente generados",
        "los Teoremas de Sylow (existencia, conjugación y conteo de $p$-subgrupos)",
        "grupos solubles y nilpotentes",
        "series de composición (teorema de Jordan-Hölder)",
        "grupos simples (simplicidad de $A_n$ para $n\\ge 5$)",
        "grupos libres y presentaciones $\\langle S \\mid R \\rangle$"
      ],
      "frontera": [
        "Teoría de representaciones de grupos finitos (caracteres, lema de Schur, teorema de Maschke, tablas de caracteres)",
        "Grupos de Lie y Álgebras de Lie ($SU(2), SU(3), SO(3,1)$)",
        "clasificación de grupos finitos simples (incluyendo el Grupo Monstruo)",
        "teoría geométrica de grupos (grafos de Cayley, grupos hiperbólicos de Gromov) y cohomología de grupos"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Teorema de Lagrange y clases laterales",
        "ecuacionLatex": "|G| = [G : H] \\cdot |H|",
        "descripcion": "Divisibilidad del orden de cualquier subgrupo respecto al orden de un grupo finito."
      },
      {
        "nombre": "Primer Teorema de Isomorfía",
        "ecuacionLatex": "G / \\ker\\phi \\cong \\mathrm{im}\\,\\phi",
        "descripcion": "Identificación estructural entre cocientes por subgrupos normales e imágenes homomórficas."
      },
      {
        "nombre": "Teorema órbita-estabilizador",
        "ecuacionLatex": "|\\mathcal{O}_x| = [G : G_x]",
        "descripcion": "Conteo de simetrías mediante acciones de grupos sobre conjuntos y geometrías."
      },
      {
        "nombre": "Teoremas de Sylow",
        "ecuacionLatex": "n_p \\equiv 1 \\pmod{p}, \\quad n_p \\mid m \\; (|G| = p^k m)",
        "descripcion": "Clasificación de p-subgrupos maximales y criterio para descartar simplicidad de grupos."
      }
    ],
    "entornos": {
      "analitico": "demostraciones estructurales y cálculo de subgrupos/caracteres",
      "computacional": "GAP (Groups, Algorithms, Programming), SageMath y Python (SymPy.combinatorics.named_groups)",
      "visual": "grafos de Cayley interactivos, retículos de subgrupos y simetrías de poliedros/Cubo de Rubik",
      "formal": "Grupos finitos, Teoremas de Sylow y representaciones en Lean 4 / Coq (MathComp)."
    },
    "aplicaciones": [
      "Física de partículas y Modelo Estándar (simetrías gauge $U(1)\\times SU(2)\\times SU(3)$)",
      "química cuántica y espectroscopia (grupos puntuales moleculares)",
      "cristalografía (230 grupos espaciales)",
      "criptografía y robótica (grupos de Lie $SE(3)$)"
    ],
    "referentesUniversitarios": [
      "MIT 18.701/18.715/18.745",
      "Harvard Math 55a",
      "Cambridge Part IA Groups y Part II Representation Theory"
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
      "Artin (Algebra)",
      "Dummit & Foote (Abstract Algebra)",
      "Carter (Visual Group Theory)",
      "Fulton & Harris (Representation Theory)"
    ],
    "widgetInteractivo": "Explorador visual de grafos de Cayley y simetrías poligonales/poliédricas ($D_n, A_4, S_4, A_5$): muestra multiplicación de permutaciones, subgrupos normales, clases laterales coloreadas y un simulador interactivo de generadores del Cubo de Rubik."
  },
  {
    "id": "M22",
    "disciplina": "matematica",
    "idRuta": 22,
    "idVideo": 9,
    "slug": "topology",
    "nombreEs": "Topología",
    "nombreEn": "Topology",
    "etapa": "4",
    "etapaTitulo": "Rigor Analítico y Estructuras Abstractas",
    "prerrequisitosMath": [
      "M04",
      "M18",
      "M21"
    ],
    "mentorId": "poincare",
    "temario": {
      "basico": [
        "Espacios topológicos $(X, \\tau)$",
        "bases y subbases",
        "topología del orden",
        "producto y subespacio",
        "interior",
        "clausura",
        "frontera y puntos de acumulación",
        "funciones continuas",
        "homeomorfismos e invariantes topológicos intuitivos (número de agujeros, orientabilidad: banda de Möbius y botella de Klein)"
      ],
      "intermedio": [
        "Conexidad y conexidad por caminos",
        "compacidad (teorema de Tychonoff, compactificación por un punto)",
        "axiomas de separación ($T_0, T_1, T_2$/Hausdorff, regular, normal)",
        "lema de Urysohn y teorema de extensión de Tietze",
        "topología cociente (construcción de toro, plano proyectivo $\\mathbb{RP}^2$ y superficies compactas) y clasificación de superficies cerradas"
      ],
      "avanzado": [
        "Topología Algebraica: homotopía de caminos",
        "grupo fundamental $\\pi_1(X,x_0)$",
        "espacios recubridores y correspondencia de Galois topológica",
        "teorema de Seifert-van Kampen",
        "teorema del punto fijo de Brouwer",
        "complejos CW",
        "homología simplicial y singular ($H_n(X)$)",
        "sucesión de Mayer-Vietoris",
        "cohomología ($H^n(X)$) y dualidad de Poincaré"
      ],
      "frontera": [
        "Grupos de homotopía superiores $\\pi_n(X)$",
        "fibrados vectoriales y clases características (Chern, Pontryagin, Stiefel-Whitney)",
        "topología diferencial (transversalidad, cobordismo, teoría de Morse)",
        "topología de baja dimensión (conjetura de Poincaré y geometrización de Thurston-Perelman) y Análisis Topológico de Datos (TDA / homología persistente)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Continuidad topológica por preimagen de abiertos",
        "ecuacionLatex": "f^{-1}(U) \\in \\mathcal{T}_X \\quad \\forall U \\in \\mathcal{T}_Y",
        "descripcion": "Caracterización intrínseca de funciones continuas sin noción de distancia."
      },
      {
        "nombre": "Teorema de Tychonoff para compacidad",
        "ecuacionLatex": "\\prod_{\\alpha \\in I} X_\\alpha \\text{ es compacto} \\iff \\forall \\alpha,\\; X_\\alpha \\text{ es compacto}",
        "descripcion": "Preservación de la compacidad bajo productos arbitrarios en topología general."
      },
      {
        "nombre": "Grupo fundamental y Teorema de Seifert-van Kampen",
        "ecuacionLatex": "\\pi_1(X, x_0) \\cong \\pi_1(U, x_0) *_{\\pi_1(U\\cap V)} \\pi_1(V, x_0)",
        "descripcion": "Cálculo algebraico de lazos salvo homotopía descomponiendo espacios en abiertos."
      },
      {
        "nombre": "Característica de Euler y homología singular",
        "ecuacionLatex": "\\chi(X) = \\sum_{k \\ge 0} (-1)^k \\mathrm{rank}\\,H_k(X)",
        "descripcion": "Invariante topológico que cuenta agujeros n-dimensionales mediante complejos de cadenas."
      }
    ],
    "entornos": {
      "analitico": "demostraciones conjuntistas y diagramas conmutativos de sucesiones exactas",
      "computacional": "Python (Ripser, GUDHI para homología persistente y TDA) y SageMath (complejos simpliciales)",
      "visual": "identificaciones poligonales de superficies (cuadrado $\\to$ toro, botella de Klein, $\\mathbb{RP}^2$) y deformaciones homotópicas en 3D",
      "formal": "Espacios topológicos, compacidad de Tychonoff y homotopía en Lean 4 (Mathlib.Topology)."
    },
    "aplicaciones": [
      "Análisis topológico de datos (TDA) en biomedicina y ciencia de datos",
      "física de la materia condensada (aislantes topológicos y fases de la materia)",
      "robótica (espacios de configuración y planificación de movimiento)",
      "cosmología y biología molecular (topología del ADN)"
    ],
    "referentesUniversitarios": [
      "MIT 18.901/18.905/18.906",
      "Cambridge Part II Algebraic Topology"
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
        "curso": "Bachelor in Mathematics Curriculum",
        "url": "https://ethz.ch/en/studies/bachelor/bachelors-degree-programmes/natural-sciences-and-mathematics/mathematics.html"
      },
      {
        "institucion": "Legacy R.L. Moore",
        "curso": "Inquiry-Based Learning (Método Moore)",
        "url": "https://legacyrlmoore.org/reference/quick_start.pdf"
      }
    ],
    "bibliografia": [
      "Munkres (Topology)",
      "Hatcher (Algebraic Topology)",
      "Lee (Introduction to Topological Manifolds)",
      "Edelsbrunner & Harer (Computational Topology)"
    ],
    "widgetInteractivo": "Laboratorio topológico 3D: transforma interactivamente un cuadrado plano pegando bordes con flechas (cilindro, Möbius, toro, botella de Klein) + visor de homología persistente (código de barras) sobre nubes de puntos dibujadas por el usuario."
  },
  {
    "id": "M23",
    "disciplina": "matematica",
    "idRuta": 23,
    "idVideo": 30,
    "slug": "spherical-geometry",
    "nombreEs": "Geometría Esférica",
    "nombreEn": "Spherical Geometry",
    "etapa": "5",
    "etapaTitulo": "Geometrías No Euclidianas, Variedades y Dinámica",
    "prerrequisitosMath": [
      "M01",
      "M02",
      "M08"
    ],
    "mentorId": "al-biruni",
    "temario": {
      "basico": [
        "La esfera $S^2 \\subset \\mathbb{R}^3$",
        "círculos máximos (geodésicas) vs. círculos menores",
        "puntos antípodas",
        "distancia esférica (fórmula del haverseno)",
        "husos esféricos y triángulos esféricos (suma de ángulos $\\alpha+\\beta+\\gamma > \\pi$)"
      ],
      "intermedio": [
        "Exceso esférico $E = (\\alpha+\\beta+\\gamma)-\\pi$ y Teorema de Girard ($\\text{Área} = R^2 E$)",
        "trigonometría esférica (leyes esféricas de senos y cosenos para lados y ángulos, triángulo polar dual, analogías de Napier)",
        "proyecciones cartográficas (estereográfica, gnomónica, Mercator, Lambert)"
      ],
      "avanzado": [
        "Grupo de isometrías de $S^2$ ($O(3)$ y rotaciones $SO(3)$)",
        "parametrización mediante cuaterniones unitarios ($S^3 \\to SO(3)$) y ángulos de Euler",
        "teselaciones esféricas y sólidos platónicos/arquimedianos",
        "geometría elíptica (identificación de antípodas $\\mathbb{RP}^2$) y curvatura gaussiana constante positiva $K = 1/R^2$"
      ],
      "frontera": [
        "Armónicos esféricos $Y_\\ell^m(\\theta,\\phi)$ y análisis de Fourier sobre $S^2$ (transformada esférica)",
        "geometría de esferas de dimensión superior $S^n$",
        "problema de Thomson y códigos esféricos óptimos",
        "y métricas de curvatura positiva en variedades compactas (teorema de la esfera)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Teorema de Girard (exceso esférico)",
        "ecuacionLatex": "\\mathrm{Area}(\\triangle) = R^2 (\\alpha + \\beta + \\gamma - \\pi)",
        "descripcion": "Relación exacta entre el área de un triángulo geodésico en S^2 y la suma de sus ángulos."
      },
      {
        "nombre": "Ley esférica de los cosenos",
        "ecuacionLatex": "\\cos c = \\cos a \\cos b + \\sin a \\sin b \\cos C",
        "descripcion": "Resolución de triángulos formados por círculos máximos en navegación y astronomía."
      },
      {
        "nombre": "Ley esférica de los senos",
        "ecuacionLatex": "\\frac{\\sin a}{\\sin A} = \\frac{\\sin b}{\\sin B} = \\frac{\\sin c}{\\sin C}",
        "descripcion": "Proporcionalidad trigonométrica entre lados angulares y ángulos diedros opuestos."
      },
      {
        "nombre": "Rotaciones 3D mediante cuaterniones unitarios",
        "ecuacionLatex": "p' = q p q^{-1}, \\quad q = \\cos\\frac{\\theta}{2} + \\mathbf{u}\\sin\\frac{\\theta}{2}",
        "descripcion": "Interpolación SLERP sobre S^3 sin bloqueo de cardán (gimbal lock)."
      }
    ],
    "entornos": {
      "analitico": "trigonometría esférica y cálculo tensorial/cuaterniónico",
      "computacional": "Python (SciPy.spatial.transform.Rotation, pyshtools para armónicos esféricos, PyProj/Cartopy)",
      "visual": "globo 3D interactivo en Three.js con rutas ortodrómicas y triángulos esféricos",
      "formal": "Geometría de S^2, grupo de rotaciones SO(3) y cuaterniones en Lean 4 / Coq."
    },
    "aplicaciones": [
      "Navegación aérea y marítima (rutas ortodrómicas)",
      "geodesia y GPS",
      "astronomía posicional y cosmología (análisis del Fondo Cósmico de Microondas CMB con armónicos esféricos)",
      "gráficos 3D (iluminación ambiental y rotación de cámaras) y visión $360^\\circ$"
    ],
    "referentesUniversitarios": [
      "Cambridge Part IB Geometry"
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
      }
    ],
    "bibliografia": [
      "Todhunter (Spherical Trigonometry)",
      "Van Brummelen (Heavenly Mathematics)",
      "Coxeter (Non-Euclidean Geometry)"
    ],
    "widgetInteractivo": "Globo 3D interactivo donde el usuario coloca 3 puntos sobre la esfera, visualiza las geodésicas (círculos máximos), mide el exceso angular $> 180^\\circ$ y compara la ruta ortodrómica vs. la línea recta en proyección de Mercator."
  },
  {
    "id": "M24",
    "disciplina": "matematica",
    "idRuta": 24,
    "idVideo": 21,
    "slug": "projective-geometry",
    "nombreEs": "Geometría Proyectiva",
    "nombreEn": "Projective Geometry",
    "etapa": "5",
    "etapaTitulo": "Geometrías No Euclidianas, Variedades y Dinámica",
    "prerrequisitosMath": [
      "M01",
      "M07",
      "M22"
    ],
    "mentorId": "desargues",
    "temario": {
      "basico": [
        "Motivación de la perspectiva artística",
        "puntos y recta en el infinito",
        "plano proyectivo real $\\mathbb{RP}^2$ como rectas por el origen en $\\mathbb{R}^3$",
        "coordenadas homogéneas $[x:y:z]$",
        "intersección de rectas paralelas y principio de dualidad (punto $\\leftrightarrow$ recta)"
      ],
      "intermedio": [
        "Teoremas clásicos de incidencia (Teorema de Desargues, Teorema de Pappus)",
        "razón doble (cross-ratio) como invariante proyectivo fundamental",
        "transformaciones proyectivas (homografías $PGL(3,\\mathbb{R})$)",
        "colineaciones y correlaciones",
        "cónicas proyectivas (unificación de elipse, parábola e hipérbola) y Teoremas de Pascal y Brianchon"
      ],
      "avanzado": [
        "Espacios proyectivos $\\mathbb{P}^n(F)$ sobre cuerpos arbitrarios (incluyendo $\\mathbb{CP}^n$ y espacios proyectivos finitos $\\mathbb{P}^n(\\mathbb{F}_q)$)",
        "Programa de Erlangen de Felix Klein (geometrías euclidiana, afín, hiperbólica y elíptica como subgeometrías de la proyectiva vía métrica de Cayley-Klein)",
        "geometría epipolar y matriz fundamental/esencial"
      ],
      "frontera": [
        "Variedades de Grassmann $\\mathrm{Gr}(k,n)$ y encaje de Plücker",
        "variedad de Segre y Veronese",
        "geometría proyectiva diferencial",
        "espacios proyectivos sobre álgebras de división ($\\mathbb{HP}^n$, plano de Cayley $\\mathbb{OP}^2$) y teoría de intersección (cálculo de Schubert)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Coordenadas homogéneas en P^n",
        "ecuacionLatex": "[x : y : z] \\sim [\\lambda x : \\lambda y : \\lambda z], \\quad \\lambda \\neq 0",
        "descripcion": "Representación unificada de puntos finitos y puntos del infinito."
      },
      {
        "nombre": "Invariancia de la razón doble",
        "ecuacionLatex": "(A, B; C, D) = \\frac{AC \\cdot BD}{BC \\cdot AD}",
        "descripcion": "Invariante fundamental conservado bajo cualquier transformación proyectiva PGL(n+1, F)."
      },
      {
        "nombre": "Teorema de Desargues y dualidad",
        "ecuacionLatex": "\\text{Perspectiva desde un punto} \\iff \\text{Perspectiva desde una recta}",
        "descripcion": "Simetría exacta al intercambiar los roles de puntos y rectas en el plano proyectivo."
      },
      {
        "nombre": "Teorema de Bézout para intersección de curvas",
        "ecuacionLatex": "|C_1 \\cap C_2| = \\deg(C_1)\\deg(C_2)",
        "descripcion": "Conteo exacto de intersecciones con multiplicidad en P^2(C)."
      }
    ],
    "entornos": {
      "analitico": "álgebra lineal proyectiva y demostraciones sintéticas/duales",
      "computacional": "Python (OpenCV para homografías y calibración de cámaras, SymPy.geometry)",
      "visual": "escena 3D con puntos de fuga dinámicos y rectificación proyectiva de imágenes",
      "formal": "Espacios proyectivos P^n(F) y dualidad punto-recta en Coq / Lean 4."
    },
    "aplicaciones": [
      "Visión por computadora (reconstrucción 3D multi-vista, SLAM, panoramas, realidad aumentada)",
      "gráficos por computadora (matrices de proyección perspectiva)",
      "arquitectura",
      "diseño de códigos y criptografía sobre planos finitos"
    ],
    "referentesUniversitarios": [
      "Oxford Part B Projective Geometry"
    ],
    "enlacesUniversitarios": [
      {
        "institucion": "University of Cambridge",
        "curso": "Mathematical Tripos (Part IA–III)",
        "url": "https://www.maths.cam.ac.uk/undergrad/course"
      },
      {
        "institucion": "ETH Zürich D-MATH",
        "curso": "Bachelor in Mathematics Curriculum",
        "url": "https://ethz.ch/en/studies/bachelor/bachelors-degree-programmes/natural-sciences-and-mathematics/mathematics.html"
      }
    ],
    "bibliografia": [
      "Coxeter (Projective Geometry)",
      "Richter-Gebert (Perspectives on Projective Geometry)",
      "Hartley & Zisserman (Multiple View Geometry in Computer Vision)"
    ],
    "widgetInteractivo": "Simulador interactivo de cámara proyectiva y homografías: el usuario manipula 4 puntos de control sobre una cuadrícula en perspectiva, calcula en vivo la matriz $H \\in PGL(3,\\mathbb{R})$, los puntos de fuga y verifica la invariancia de la razón doble."
  },
  {
    "id": "M25",
    "disciplina": "matematica",
    "idRuta": 25,
    "idVideo": 20,
    "slug": "hyperbolic-geometry",
    "nombreEs": "Geometría Hiperbólica",
    "nombreEn": "Hyperbolic Geometry",
    "etapa": "5",
    "etapaTitulo": "Geometrías No Euclidianas, Variedades y Dinámica",
    "prerrequisitosMath": [
      "M01",
      "M19",
      "M21",
      "M22"
    ],
    "mentorId": "lobachevski",
    "temario": {
      "basico": [
        "Crisis del quinto postulado de Euclides",
        "axioma hiperbólico de las paralelas (infinitas paralelas por un punto exterior)",
        "triángulos hiperbólicos (suma de ángulos $< \\pi$)",
        "defecto angular y área ($\\text{Área} = \\pi - (\\alpha+\\beta+\\gamma)$)",
        "ausencia de semejanzas no congruentes y triángulos ideales"
      ],
      "intermedio": [
        "Modelos isométricos del plano hiperbólico $\\mathbb{H}^2$: Disco de Poincaré ($ds^2 = \\frac{4(dx^2+dy^2)}{(1-x^2-y^2)^2}$)",
        "Semiplano Superior de Poincaré ($ds^2 = \\frac{dx^2+dy^2}{y^2}$)",
        "Modelo de Beltrami-Klein y Modelo del Hiperboloide en espacio de Minkowski $\\mathbb{R}^{2,1}$; geodésicas",
        "horociclos e hiperciclos"
      ],
      "avanzado": [
        "Grupo de isometrías de $\\mathbb{H}^2$ ($\\mathrm{PSL}(2,\\mathbb{R})$ actuando por transformaciones de Möbius)",
        "clasificación de isometrías (elípticas, parabólicas, hiperbólicas)",
        "trigonometría hiperbólica ($\\cosh c = \\cosh a\\cosh b - \\sinh a\\sinh b\\cos C$)",
        "grupos fuchsianos",
        "dominios fundamentales de Dirichlet y teselaciones $\\{p,q\\}$ con $(p-2)(q-2)>4$"
      ],
      "frontera": [
        "Espacio hiperbólico 3D $\\mathbb{H}^3$ y grupos kleinianos ($\\mathrm{PSL}(2,\\mathbb{C})$)",
        "variedades hiperbólicas y rigidez de Mostow",
        "espacio de Teichmüller de superficies de Riemann",
        "conjetura de geometrización de Thurston y representaciones hiperbólicas en Machine Learning (embeddings hiperbólicos para árboles y jerarquías)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Métrica de Poincaré en el semiplano superior",
        "ecuacionLatex": "ds^2 = \\frac{dx^2 + dy^2}{y^2}, \\quad y > 0",
        "descripcion": "Métrica riemanniana de curvatura seccional constante K = -1."
      },
      {
        "nombre": "Isometrías mediante PSL(2, R)",
        "ecuacionLatex": "z \\mapsto \\frac{az + b}{cz + d}, \\quad ad - bc = 1",
        "descripcion": "Clasificación de transformaciones hiperbólicas en elípticas, parabólicas e hiperbólicas."
      },
      {
        "nombre": "Defecto angular y área de triángulos",
        "ecuacionLatex": "\\mathrm{Area}(\\triangle) = \\pi - (\\alpha + \\beta + \\gamma)",
        "descripcion": "Relación de Gauss-Bonnet en curvatura -1 donde todo triángulo tiene área acotada por pi."
      },
      {
        "nombre": "Distancia hiperbólica en el disco unitario",
        "ecuacionLatex": "d_{\\mathbb{D}}(z, w) = 2\\,\\mathrm{arctanh}\\left|\\frac{z - w}{1 - \\bar{w}z}\\right|",
        "descripcion": "Medición geodésica invariante bajo automorfismos conformes del disco."
      }
    ],
    "entornos": {
      "analitico": "geometría de Möbius y trigonometría hiperbólica",
      "computacional": "Python (hyperbolic, Geoopt para redes neuronales hiperbólicas) y SnapPy para 3-variedades hiperbólicas",
      "visual": "teselaciones interactivas tipo Escher en el disco de Poincaré",
      "formal": "Modelos del semiplano superior y disco de Poincaré formalizados en Isabelle / Lean 4."
    },
    "aplicaciones": [
      "Relatividad especial (espacio de velocidades relativistas es $\\mathbb{H}^3$)",
      "gravedad cuántica y correspondencia AdS/CFT",
      "redes neuronales hiperbólicas para grafos jerárquicos y taxonomías",
      "visualización de grafos masivos y enrutamiento de redes"
    ],
    "referentesUniversitarios": [
      "Cambridge Part IB Geometry",
      "MIT 18.965"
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
      "Anderson (Hyperbolic Geometry)",
      "Stillwell (Geometry of Surfaces)",
      "Thurston (Three-Dimensional Geometry and Topology)",
      "Ratcliffe (Foundations of Hyperbolic Manifolds)"
    ],
    "widgetInteractivo": "Disco de Poincaré interactivo: permite trazar geodésicas entre puntos, medir distancias hiperbólicas, explorar teselaciones $\\{p,q\\}$ personalizables (como $\\{7,3\\}$ o $\\{5,4\\}$) y aplicar isometrías de Möbius en tiempo real."
  },
  {
    "id": "M26",
    "disciplina": "matematica",
    "idRuta": 26,
    "idVideo": 19,
    "slug": "differential-geometry",
    "nombreEs": "Geometría Diferencial",
    "nombreEn": "Differential Geometry",
    "etapa": "5",
    "etapaTitulo": "Geometrías No Euclidianas, Variedades y Dinámica",
    "prerrequisitosMath": [
      "M08",
      "M18",
      "M22"
    ],
    "mentorId": "riemann",
    "temario": {
      "basico": [
        "Teoría local de curvas en $\\mathbb{R}^2$ y $\\mathbb{R}^3$ (parametrización por longitud de arco, curvatura $\\kappa$, torsión $\\tau$, ecuaciones de Frenet-Serret, teorema fundamental de curvas)",
        "superficies regulares en $\\mathbb{R}^3$",
        "plano tangente y vector normal"
      ],
      "intermedio": [
        "Primera Forma Fundamental ($I = E\\,du^2 + 2F\\,du\\,dv + G\\,dv^2$: longitudes, ángulos y áreas intrínsecas)",
        "aplicación de Gauss y Segunda Forma Fundamental ($II$)",
        "curvaturas principales $k_1, k_2$",
        "curvatura gaussiana $K = k_1 k_2$ y curvatura media $H = (k_1+k_2)/2$",
        "superficies mínimas ($H=0$)",
        "Theorema Egregium de Gauss (invariancia isométrica de $K$)",
        "geodésicas y Teorema de Gauss-Bonnet ($\\int_M K\\,dA + \\int_{\\partial M} k_g\\,ds = 2\\pi\\chi(M)$)"
      ],
      "avanzado": [
        "Variedades diferenciables abstractas (atlas, cartas, espacio tangente $T_p M$ y cotangente $T_p^* M$)",
        "campos vectoriales y corchete de Lie",
        "tensores y formas diferenciales",
        "variedades riemannianas $(M, g)$",
        "conexión de Levi-Civita y símbolos de Christoffel $\\Gamma^k_{ij}$",
        "transporte paralelo",
        "tensor de curvatura de Riemann $R^l_{ijk}$",
        "tensor de Ricci $R_{ij}$ y curvatura escalar $R$"
      ],
      "frontera": [
        "Geometría pseudoriemanniana y ecuaciones de campo de Einstein ($G_{\\mu\\nu} + \\Lambda g_{\\mu\\nu} = \\frac{8\\pi G}{c^4}T_{\\mu\\nu}$)",
        "fibrados principales",
        "conexiones y teoría de Yang-Mills",
        "flujo de Ricci ($\\partial_t g = -2\\mathrm{Ric}$)",
        "geometría simpléctica (mecánica hamiltoniana) y geometría compleja/de Kähler (variedades de Calabi-Yau)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Primera y segunda forma fundamental",
        "ecuacionLatex": "I = E\\,du^2 + 2F\\,du\\,dv + G\\,dv^2, \\quad K = \\frac{eg - f^2}{EG - F^2}",
        "descripcion": "Medición intrínseca de distancias y curvatura gaussiana en superficies embebidas."
      },
      {
        "nombre": "Teorema Egregium de Gauss",
        "ecuacionLatex": "K = K(E, F, G, E_u, \\dots)",
        "descripcion": "Invariancia isométrica de la curvatura gaussiana independientemente del espacio ambiente."
      },
      {
        "nombre": "Ecuación de las geodésicas",
        "ecuacionLatex": "\\frac{d^2 x^k}{dt^2} + \\Gamma^k_{ij} \\frac{dx^i}{dt} \\frac{dx^j}{dt} = 0",
        "descripcion": "Trayectorias de longitud extremal determinadas por los símbolos de Christoffel."
      },
      {
        "nombre": "Teorema de Gauss-Bonnet",
        "ecuacionLatex": "\\int_M K\\,dA + \\int_{\\partial M} \\kappa_g\\,ds = 2\\pi \\chi(M)",
        "descripcion": "Conexión profunda entre la curvatura geométrica local y la topología global."
      }
    ],
    "entornos": {
      "analitico": "cálculo intrínseco con formas diferenciales y tensores",
      "computacional": "SageManifolds, Python (SymPy.diffgeom, EinsteinPy, Geomstats) y Mathematica/xAct",
      "visual": "superficies 3D coloreadas por curvatura gaussiana $K$ (silla de montar $K<0$, esfera $K>0$, cilindro $K=0$) y transporte paralelo interactivo",
      "formal": "Variedades suaves, haces tangentes y cálculo tensorial en Lean 4 (Mathlib.Geometry.Manifold)."
    },
    "aplicaciones": [
      "Relatividad General y cosmología (agujeros negros, ondas gravitacionales)",
      "física de partículas (teorías gauge)",
      "geometría de la información (métrica de Fisher-Rao)",
      "robótica y control en variedades",
      "gráficos por computadora (procesamiento geométrico de mallas) y visión computacional"
    ],
    "referentesUniversitarios": [
      "MIT 18.950/18.965",
      "ETH Zürich Differential Geometry"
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
        "curso": "Bachelor in Mathematics Curriculum",
        "url": "https://ethz.ch/en/studies/bachelor/bachelors-degree-programmes/natural-sciences-and-mathematics/mathematics.html"
      }
    ],
    "bibliografia": [
      "do Carmo (Differential Geometry of Curves and Surfaces y Riemannian Geometry)",
      "Lee (Introduction to Smooth Manifolds y Riemannian Manifolds)",
      "Pressley (Elementary Differential Geometry)"
    ],
    "widgetInteractivo": "Visor WebGL de superficies paramétricas (toro, silla de montar, helicoide, catenoide) coloreadas en vivo por curvatura gaussiana $K$ y media $H$, con simulador interactivo de transporte paralelo de un vector alrededor de un lazo cerrado."
  },
  {
    "id": "M27",
    "disciplina": "matematica",
    "idRuta": 27,
    "idVideo": 25,
    "slug": "dynamical-systems",
    "nombreEs": "Sistemas Dinámicos",
    "nombreEn": "Dynamical Systems",
    "etapa": "5",
    "etapaTitulo": "Geometrías No Euclidianas, Variedades y Dinámica",
    "prerrequisitosMath": [
      "M14",
      "M15",
      "M18"
    ],
    "mentorId": "hamilton",
    "temario": {
      "basico": [
        "Sistemas dinámicos en tiempo continuo ($\\dot{x}=f(x)$) y tiempo discreto ($x_{n+1}=f(x_n)$)",
        "espacio de fases",
        "órbitas",
        "puntos fijos (equilibrios)",
        "análisis de estabilidad lineal (jacobiano y eigenvalores)",
        "diagramas de telaraña (cobweb plots) en 1D y flujos en el círculo"
      ],
      "intermedio": [
        "Teoría de estabilidad de Lyapunov (funciones de Lyapunov)",
        "ciclos límite y teorema de Poincaré-Bendixson en $\\mathbb{R}^2$",
        "bifurcaciones locales en 1D y 2D (silla-nodo, transcrítica, horquilla/pitchfork, bifurcación de Hopf supercrítica y subcrítica) y osciladores de relajación (van der Pol)"
      ],
      "avanzado": [
        "Teorema de Hartman-Grobman",
        "variedades estable",
        "inestable y central",
        "aplicaciones de retorno de Poincaré",
        "sistemas hamiltonianos (espacio de fases simpléctico, teorema de Liouville, sistemas integrables y toros invariantes)",
        "teoría de Floquet para sistemas periódicos y bifurcaciones globales (órbitas homoclínicas y heteroclínicas)"
      ],
      "frontera": [
        "Teoría KAM (Kolmogorov-Arnold-Moser) sobre persistencia de toros cuasiperiódicos",
        "teoría ergódica (teorema ergódico de Birkhoff, mezcla, entropía métrica de Kolmogorov-Sinai)",
        "hiperbolicidad uniforme (axioma A de Smale, herradura de Smale) y dinámica basada en datos (operador de Koopman y DMD)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Linealización de Hartman-Grobman",
        "ecuacionLatex": "\\dot{\\mathbf{x}} = \\mathbf{f}(\\mathbf{x}) \\approx D\\mathbf{f}(\\mathbf{x}^*)(\\mathbf{x} - \\mathbf{x}^*)",
        "descripcion": "Equivalencia topológica local entre un sistema no lineal y su jacobiano en puntos hiperbólicos."
      },
      {
        "nombre": "Función de Lyapunov para estabilidad global",
        "ecuacionLatex": "V(\\mathbf{x}) > 0, \\quad \\dot{V}(\\mathbf{x}) = \\nabla V \\cdot \\mathbf{f}(\\mathbf{x}) \\le 0",
        "descripcion": "Criterio energético para demostrar estabilidad asintótica sin integrar trayectorias."
      },
      {
        "nombre": "Teorema de Poincaré-Bendixson en el plano",
        "ecuacionLatex": "\\omega(x) \\text{ compacto sin equilibrios} \\implies \\omega(x) \\text{ es órbita periódica}",
        "descripcion": "Descarte de comportamiento caótico en sistemas autónomos continuos de dimensión 2."
      },
      {
        "nombre": "Mapa de retorno de Poincaré",
        "ecuacionLatex": "P : \\Sigma \\to \\Sigma, \\quad x_{n+1} = P(x_n)",
        "descripcion": "Reducción de flujos continuos n-dimensionales a mapas discretos en secciones transversales."
      }
    ],
    "entornos": {
      "analitico": "clasificación de bifurcaciones, formas normales y teoremas cualitativos",
      "computacional": "Python (SciPy.integrate, PyDSTool, PyDMD), Julia (DynamicalSystems.jl) y AUTO/XPPAUT para continuación de bifurcaciones",
      "visual": "diagramas de bifurcación, mapas de telaraña y secciones de Poincaré",
      "formal": "Verificación de invariantes dinámicos y estabilidad de Lyapunov en Isabelle / Lean 4."
    },
    "aplicaciones": [
      "Control automático y robótica",
      "neurociencia computacional (modelos de Hodgkin-Huxley y FitzHugh-Nagumo)",
      "ecología matemática (Lotka-Volterra)",
      "mecánica celeste (problema de los $N$ cuerpos)",
      "epidemiología y estabilidad de redes eléctricas"
    ],
    "referentesUniversitarios": [
      "MIT 18.353J/18.385J",
      "Cambridge Part II Dynamical Systems"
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
      "Strogatz (Nonlinear Dynamics and Chaos)",
      "Hirsch, Smale & Devaney (Differential Equations, Dynamical Systems, and an Introduction to Chaos)",
      "Katok & Hasselblatt (Introduction to the Modern Theory of Dynamical Systems)"
    ],
    "widgetInteractivo": "Laboratorio de bifurcaciones interactivo: el usuario arrastra el parámetro $\\mu$ en sistemas 1D/2D (ej. oscilador de Hopf o mapa logístico) y observa en paralelo el diagrama de bifurcación, el retrato de fase y el diagrama de telaraña."
  },
  {
    "id": "M28",
    "disciplina": "matematica",
    "idRuta": 28,
    "idVideo": 13,
    "slug": "chaos-theory",
    "nombreEs": "Teoría del Caos",
    "nombreEn": "Chaos Theory",
    "etapa": "5",
    "etapaTitulo": "Geometrías No Euclidianas, Variedades y Dinámica",
    "prerrequisitosMath": [
      "M14",
      "M15",
      "M27"
    ],
    "mentorId": "sofia-kovalevskaya",
    "temario": {
      "basico": [
        "Determinismo vs. impredictibilidad práctica",
        "sensibilidad extrema a las condiciones iniciales (efecto mariposa)",
        "mapa logístico $x_{n+1} = r x_n(1-x_n)$",
        "cascada de duplicación de periodo",
        "constantes universales de Feigenbaum ($\\delta \\approx 4.6692$, $\\alpha \\approx 2.5029$) y teorema de Sharkovskii (periodo 3 implica caos)"
      ],
      "intermedio": [
        "Definición topológica de caos de Devaney (dependencia sensible, transitividad topológica, densidad de órbitas periódicas)",
        "exponentes de Lyapunov ($\\lambda = \\lim_{t\\to\\infty}\\frac{1}{t}\\ln\\frac{\\|\\delta x(t)\\|}{\\|\\delta x(0)\\|}$)",
        "atractores extraños clásicos (atractor de Lorenz, Rössler, mapa de Hénon, péndulo doble) y sincronización de sistemas caóticos"
      ],
      "avanzado": [
        "Dinámica simbólica (mapa de desplazamiento de Bernoulli, conjugación topológica, herradura de Smale)",
        "reconstrucción del espacio de fases a partir de series temporales (teorema de inmersión de Takens)",
        "entropía topológica",
        "medidas SRB (Sinai-Ruelle-Bowen) y dimensión de Kaplan-Yorke de atractores extraños"
      ],
      "frontera": [
        "Caos cuántico (estadística de niveles energéticos, conjetura de Bohigas-Giannoni-Schmit y matrices aleatorias, cicatrices cuánticas)",
        "caos espaciotemporal en EDP (ecuación de Kuramoto-Sivashinsky, turbulencia)",
        "control del caos (método OGY de Ott-Grebogi-Yorke) y predicción de sistemas caóticos con Reservoir Computing"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Exponente máximo de Lyapunov",
        "ecuacionLatex": "\\lambda = \\lim_{t\\to\\infty} \\lim_{\\|\\delta\\mathbf{x}_0\\|\\to 0} \\frac{1}{t}\\ln\\frac{\\|\\delta\\mathbf{x}(t)\\|}{\\|\\delta\\mathbf{x}_0\\|}",
        "descripcion": "Cuantificación de la tasa exponencial de divergencia ante condiciones iniciales cercanas."
      },
      {
        "nombre": "Constante universal de Feigenbaum",
        "ecuacionLatex": "\\delta = \\lim_{k\\to\\infty} \\frac{r_k - r_{k-1}}{r_{k+1} - r_k} \\approx 4.6692",
        "descripcion": "Universalidad cuantitativa en cascadas de bifurcaciones de duplicación de periodo."
      },
      {
        "nombre": "Mapa logístico y dinámica simbólica",
        "ecuacionLatex": "x_{n+1} = r x_n (1 - x_n)",
        "descripcion": "Modelo discreto paradigmático de transición del orden estable al régimen caótico."
      },
      {
        "nombre": "Teorema de inmersión de Takens",
        "ecuacionLatex": "\\mathbf{v}(t) = \\big(s(t), s(t+\\tau), \\dots, s(t+(m-1)\\tau)\\big)",
        "descripcion": "Reconstrucción topológica de un atractor extraño a partir de una única serie temporal escalar."
      }
    ],
    "entornos": {
      "analitico": "conjugación topológica, dinámica simbólica y cálculo exacto de $\\lambda$ en mapas 1D",
      "computacional": "Python (NumPy/SciPy, nolds para Lyapunov y entropía), Julia (ChaosTools.jl)",
      "visual": "simulación en tiempo real del atractor de Lorenz con dos trayectorias separadas por $10^{-6}$ divergiendo exponencialmente",
      "formal": "Aritmética de intervalos rigurosa y demostración asistida por computadora (ej. atractor de Lorenz)."
    },
    "aplicaciones": [
      "Meteorología y límites de predicción climática",
      "criptografía basada en caos",
      "cardiología (arritmias y fibrilación)",
      "dinámica orbital del sistema solar",
      "mezcla de fluidos y turbulencia",
      "y láseres no lineales"
    ],
    "referentesUniversitarios": [
      "MIT 18.353J/18.385J",
      "Cornell (Steven Strogatz)"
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
      "Strogatz (Nonlinear Dynamics and Chaos)",
      "Ott (Chaos in Dynamical Systems)",
      "Alligood, Sauer & Yorke (Chaos: An Introduction to Dynamical Systems)"
    ],
    "widgetInteractivo": "Simulador 3D interactivo del Atractor de Lorenz y Péndulo Doble: lanza dos trayectorias con diferencia inicial configurable ($\\Delta_0 = 10^{-5}$), grafica en vivo la divergencia $\\ln\\|\\delta(t)\\|$ para estimar el exponente de Lyapunov $\\lambda$ y permite explorar el árbol de Feigenbaum con zoom."
  },
  {
    "id": "M29",
    "disciplina": "matematica",
    "idRuta": 29,
    "idVideo": 32,
    "slug": "fractal-geometry",
    "nombreEs": "Geometría Fractal",
    "nombreEn": "Fractal Geometry",
    "etapa": "6",
    "etapaTitulo": "Fronteras de la Abstracción y Síntesis",
    "prerrequisitosMath": [
      "M18",
      "M19",
      "M27",
      "M28"
    ],
    "mentorId": "hilbert",
    "temario": {
      "basico": [
        "Autosimilitud exacta y estadística",
        "paradoja de la longitud de la costa (Richardson-Mandelbrot)",
        "fractales clásicos deterministas (conjunto de Cantor, copo de nieve de Koch, triángulo y alfombra de Sierpiński, esponja de Menger) y dimensión de similitud $D = \\frac{\\ln N}{\\ln(1/r)}$"
      ],
      "intermedio": [
        "Dimensión de conteo de cajas (box-counting / Minkowski-Bouligand)",
        "Sistemas de Funciones Iteradas (IFS)",
        "teorema del collage y algoritmo del juego del caos (helecho de Barnsley)",
        "sistemas de Lindenmayer (L-systems) para crecimiento botánico y fractales en el plano complejo (conjuntos de Julia y Mandelbrot $z_{n+1} = z_n^2 + c$)"
      ],
      "avanzado": [
        "Teoría geométrica de la medida: medida $s$-dimensional de Hausdorff $\\mathcal{H}^s$ y dimensión de Hausdorff-Besicovitch $\\dim_H(F)$",
        "teorema de la condición de conjunto abierto de Moran",
        "dimensión de empaquetamiento",
        "funciones continuas no diferenciables (Weierstrass, Takagi) y formalismo multifractal (espectro de singularidades $f(\\alpha)$)"
      ],
      "frontera": [
        "Fractales aleatorios (movimiento browniano fraccionario, percolación crítica, Evolución de Schramm-Loewner SLE)",
        "análisis sobre fractales (construcción del Laplaciano de Kigami sobre la junta de Sierpiński, ecuación del calor y ondas en medios fractales) y teorema de proyección de Marstrand"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Dimensión de autosemejanza y box-counting",
        "ecuacionLatex": "D = \\lim_{\\varepsilon \\to 0} \\frac{\\ln N(\\varepsilon)}{\\ln(1/\\varepsilon)}",
        "descripcion": "Cuantificación de la complejidad multiescala y llenado del espacio por conjuntos fractales."
      },
      {
        "nombre": "Medida exterior y dimensión de Hausdorff",
        "ecuacionLatex": "\\dim_H(F) = \\inf\\{s \\ge 0 : \\mathcal{H}^s(F) = 0\\}",
        "descripcion": "Invariante métrico riguroso basado en recubrimientos de diámetros arbitrariamente pequeños."
      },
      {
        "nombre": "Operador de Hutchinson en Sistemas Iterados (IFS)",
        "ecuacionLatex": "W(A) = \\bigcup_{i=1}^m f_i(A), \\quad F = W(F)",
        "descripcion": "Construcción de atractores fractales como punto fijo único en la métrica de Hausdorff."
      },
      {
        "nombre": "Conjunto de Mandelbrot y dinámica cuadrática",
        "ecuacionLatex": "z_{n+1} = z_n^2 + c, \\quad \\mathcal{M} = \\{c \\in \\mathbb{C} : |z_n| \\not\\to \\infty\\}",
        "descripcion": "Clasificación de conectividad de conjuntos de Julia bajo iteración holomorfa."
      }
    ],
    "entornos": {
      "analitico": "estimaciones de medida de Hausdorff y teoría de iteración compleja",
      "computacional": "Python (NumPy, Numba, OpenGL/WebGL shaders) para zoom profundo en Mandelbrot/Julia y cálculo empírico de dimensión box-counting",
      "visual": "generador interactivo de L-systems, IFS y copo de nieve de Koch por niveles de iteración",
      "formal": "Teoría de la medida de Hausdorff y operadores de contracción en Lean 4 / Isabelle."
    },
    "aplicaciones": [
      "Diseño de antenas fractales multibanda (teléfonos móviles)",
      "gráficos por computadora y generación procedimental de terrenos/nubes/vegetación",
      "compresión fractal de imágenes",
      "fisiología (árbol bronquial, redes vasculares y neuronales)",
      "geología y análisis de mercados financieros (Mandelbrot)"
    ],
    "referentesUniversitarios": [
      "Yale (Benoit Mandelbrot)",
      "Cambridge Part III"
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
      }
    ],
    "bibliografia": [
      "Falconer (Fractal Geometry: Mathematical Foundations and Applications)",
      "Barnsley (Fractals Everywhere)",
      "Mandelbrot (The Fractal Geometry of Nature)",
      "Peitgen, Jürgens & Saupe (Chaos and Fractals)"
    ],
    "widgetInteractivo": "Explorador WebGL con zoom infinito del conjunto de Mandelbrot acoplado en tiempo real al conjunto de Julia del punto $c$ bajo el cursor, más un generador paso a paso del copo de nieve de Koch con cálculo en vivo de perímetro, área y dimensión $D=\\ln 4/\\ln 3$."
  },
  {
    "id": "M30",
    "disciplina": "matematica",
    "idRuta": 30,
    "idVideo": 10,
    "slug": "knot-theory",
    "nombreEs": "Teoría de Nudos",
    "nombreEn": "Knot Theory",
    "etapa": "6",
    "etapaTitulo": "Fronteras de la Abstracción y Síntesis",
    "prerrequisitosMath": [
      "M09",
      "M21",
      "M22",
      "M25"
    ],
    "mentorId": "felix-klein",
    "temario": {
      "basico": [
        "Definición de nudo ($S^1 \\hookrightarrow S^3$) y enlace (link)",
        "isotopía ambiental",
        "proyecciones regulares y diagramas de nudos",
        "los tres Movimientos de Reidemeister (equivalencia combinatoria de diagramas)",
        "nudos clásicos (trivial, trébol $3_1$, figura ocho $4_1$)",
        "nudos primos y suma conexa",
        "número de cruces y tricolorabilidad"
      ],
      "intermedio": [
        "Orientación de nudos",
        "número de enlace (linking number)",
        "superficies de Seifert (algoritmo de Seifert y género de un nudo)",
        "grupo del nudo $\\pi_1(S^3 \\setminus K)$ y presentación de Wirtinger",
        "grupo de trenzas de Artin $B_n$ y teorema de Alexander/Markov (cierre de trenzas)"
      ],
      "avanzado": [
        "Invariantes polinomiales: polinomio de Alexander $\\Delta_K(t)$",
        "corchete de Kauffman y Polinomio de Jones $V_K(t)$ (relación de madeja / skein relation)",
        "polinomio HOMFLY-PT",
        "invariantes hiperbólicos (volumen hiperbólico del complemento $S^3 \\setminus K$ para nudos como el figura ocho) y cirugía de Dehn para construir 3-variedades"
      ],
      "frontera": [
        "Categorificación de invariantes polinomiales: Homología de Khovanov (categorificación del polinomio de Jones) y Homología de Heegaard-Floer de nudos",
        "invariantes de tipo finito (Vassiliev) e integral de Kontsevich",
        "Teoría Cuántica de Campos Topológica (TQFT, teoría de Chern-Simons de Witten) y nudos en 4D (concordancia de nudos)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Relación de madeja del polinomio de Jones",
        "ecuacionLatex": "t^{-1}V(L_+) - t V(L_-) = (t^{1/2} - t^{-1/2})V(L_0)",
        "descripcion": "Cálculo recursivo de invariantes polinomiales orientados que distinguen nudos quirales."
      },
      {
        "nombre": "Presentación del grupo de trenzas B_n",
        "ecuacionLatex": "\\sigma_i \\sigma_{i+1} \\sigma_i = \\sigma_{i+1} \\sigma_i \\sigma_{i+1}",
        "descripcion": "Relación de Yang-Baxter que gobierna cruces algebraicos y clausuras de nudos."
      },
      {
        "nombre": "Teorema de Reidemeister",
        "ecuacionLatex": "D_1 \\sim D_2 \\iff D_1 \\xrightarrow{R_I, R_{II}, R_{III}} D_2",
        "descripcion": "Equivalencia entre isotopía ambiente en R^3 y tres movimientos locales en diagramas 2D."
      },
      {
        "nombre": "Presentación de Wirtinger",
        "ecuacionLatex": "\\pi_1(S^3 \\setminus K) = \\langle x_1, \\dots, x_n \\mid r_1, \\dots, r_n \\rangle",
        "descripcion": "Cálculo directo del grupo fundamental del complemento de un nudo desde sus cruces."
      }
    ],
    "entornos": {
      "analitico": "cálculo de polinomios de Jones/Alexander, tricolorabilidad y grupos de trenzas",
      "computacional": "SnapPy, KnotTheory (Mathematica), SageMath.knots y Python (pyknotid)",
      "visual": "editor 3D de nudos con relajación física (energía de Möbius) y animación de movimientos de Reidemeister",
      "formal": "Verificación combinatoria de movimientos de Reidemeister y álgebras de trenzas en Lean 4."
    },
    "aplicaciones": [
      "Biología molecular (acción de enzimas topoisomerasas y recombinasas sobre el superenrollamiento del ADN)",
      "química supramolecular (catenanos y rotaxanos)",
      "mecánica estadística (modelos de retículos y ecuación de Yang-Baxter)",
      "computación cuántica topológica (anyons y trenzado) y teoría de cuerdas"
    ],
    "referentesUniversitarios": [
      "MIT 18.966/18.917",
      "Cambridge Part III"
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
      "Adams (The Knot Book)",
      "Lickorish (An Introduction to Knot Theory)",
      "Rolfsen (Knots and Links)",
      "Kauffman (Knots and Physics)"
    ],
    "widgetInteractivo": "Visor 3D interactivo de la tabla de nudos primos ($0_1, 3_1, 4_1, 5_1, 5_2\\dots$) con editor de cruces (cambiar sobre/bajo), verificador automático de tricolorabilidad y calculadora paso a paso del corchete de Kauffman y el polinomio de Jones."
  },
  {
    "id": "M31",
    "disciplina": "matematica",
    "idRuta": 31,
    "idVideo": 22,
    "slug": "algebraic-geometry",
    "nombreEs": "Geometría Algebraica",
    "nombreEn": "Algebraic Geometry",
    "etapa": "6",
    "etapaTitulo": "Fronteras de la Abstracción y Síntesis",
    "prerrequisitosMath": [
      "M03",
      "M11",
      "M19",
      "M22",
      "M24"
    ],
    "mentorId": "andrew-wiles",
    "temario": {
      "basico": [
        "Variedades algebraicas afines como conjuntos de ceros de polinomios $V(I) \\subset k^n$",
        "correspondencia entre ideales y variedades",
        "Teorema de los Ceros de Hilbert (Nullstellensatz)",
        "topología de Zariski",
        "variedades irreducibles y anillo de coordenadas $k[V] = k[x_1,\\dots,x_n]/I(V)$"
      ],
      "intermedio": [
        "Variedades proyectivas en $\\mathbb{P}^n$",
        "polinomios homogéneos",
        "morfismos regulares y aplicaciones racionales (equivalencia birracional y explosiones/blow-ups)",
        "dimensión y puntos singulares (criterio jacobiano)",
        "curvas algebraicas planas",
        "Teorema de Bézout ($\\deg(C_1)\\cdot\\deg(C_2)$ intersecciones) y ley de grupo en curvas elípticas"
      ],
      "avanzado": [
        "Divisores (Weil y Cartier)",
        "sistema lineal y Teorema de Riemann-Roch para curvas ($\\ell(D) - \\ell(K-D) = \\deg(D) + 1 - g$)",
        "haces (sheaves) y espacios anillados",
        "Teoría de Esquemas de Grothendieck ($\\mathrm{Spec}\\,A$, esquemas afines y proyectivos $\\mathrm{Proj}\\,S$, producto fibrado)",
        "cohomología de haces y dualidad de Serre"
      ],
      "frontera": [
        "Teoría de intersección (anillos de Chow)",
        "geometría birracional de dimensión superior (Programa del Modelo Minimal de Mori)",
        "cohomología étale y conjeturas de Weil (Deligne)",
        "stacks algebraicos y espacios de moduli ($\\mathcal{M}_g$)",
        "simetría especular (Mirror Symmetry) y geometría algebraica derivada"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Teorema de los Ceros de Hilbert (Nullstellensatz)",
        "ecuacionLatex": "I(V(J)) = \\sqrt{J}",
        "descripcion": "Diccionario exacto entre geometría de variedades afines y álgebra de ideales radicales."
      },
      {
        "nombre": "Espectro primo de un anillo conmutativo",
        "ecuacionLatex": "\\mathrm{Spec}(R) = \\{\\mathfrak{p} \\subset R : \\mathfrak{p} \\text{ ideal primo}\\}",
        "descripcion": "Construcción de esquemas con topología de Zariski y haz estructural de funciones locales."
      },
      {
        "nombre": "Teorema de Riemann-Roch en curvas",
        "ecuacionLatex": "\\ell(D) - \\ell(K - D) = \\deg(D) + 1 - g",
        "descripcion": "Cálculo de la dimensión de espacios de funciones meromorfas con polos acotados."
      },
      {
        "nombre": "Resolución por explosiones (blow-ups)",
        "ecuacionLatex": "\\widetilde{X} \\to X, \\quad E \\cong \\mathbb{P}^1",
        "descripcion": "Sustitución de puntos singulares por divisores excepcionales para desingularizar variedades."
      }
    ],
    "entornos": {
      "analitico": "álgebra conmutativa y cohomología de haces",
      "computacional": "Macaulay2, Singular, SageMath y Magma para ideales, género y curvas elípticas",
      "visual": "graficador implícito de curvas planas singulares (cúspide $y^2=x^3$, nodo $y^2=x^3+x^2$) y ley de la secante/tangente en curvas elípticas",
      "formal": "Esquemas afines Spec(R), haces y variedades algebraicas en Lean 4 (Mathlib.AlgebraicGeometry)."
    },
    "aplicaciones": [
      "Criptografía de curvas elípticas y emparejamientos (zk-SNARKs y blockchain)",
      "códigos algebraico-geométricos (Goppa)",
      "física teórica (teoría de cuerdas y variedades de Calabi-Yau)",
      "estadística algebraica y robótica cinemática"
    ],
    "referentesUniversitarios": [
      "MIT 18.721/18.725/18.726",
      "Harvard Math 137/232",
      "Stanford Math 216 (Ravi Vakil)"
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
      }
    ],
    "bibliografia": [
      "Cox, Little & O'Shea (Ideals, Varieties, and Algorithms)",
      "Shafarevich (Basic Algebraic Geometry)",
      "Hartshorne (Algebraic Geometry)",
      "Vakil (The Rising Sea: Foundations of Algebraic Geometry)"
    ],
    "widgetInteractivo": "Visualizador interactivo de curvas elípticas $y^2 = x^3 + ax + b$ (sobre $\\mathbb{R}$ y sobre cuerpos finitos $\\mathbb{F}_p$): permite elegir dos puntos $P, Q$ y ver gráficamente la adición $P+Q$ mediante la recta secante y reflexión, además de explorar la aparición de nodos y cúspides al variar $a, b$."
  },
  {
    "id": "M32",
    "disciplina": "matematica",
    "idRuta": 32,
    "idVideo": 28,
    "slug": "category-theory",
    "nombreEs": "Teoría de Categorías",
    "nombreEn": "Category Theory",
    "etapa": "6",
    "etapaTitulo": "Fronteras de la Abstracción y Síntesis",
    "prerrequisitosMath": [
      "M04",
      "M21",
      "M22",
      "M31"
    ],
    "mentorId": "terence-tao",
    "temario": {
      "basico": [
        "Definición de categoría $\\mathcal{C}$ (objetos, morfismos, composición asociativa e identidades)",
        "ejemplos paradigmáticos ($\\mathbf{Set}, \\mathbf{Grp}, \\mathbf{Vect}_k, \\mathbf{Top}, \\mathbf{Poset}$)",
        "diagramas conmutativos",
        "monomorfismos",
        "epimorfismos",
        "isomorfismos",
        "objetos iniciales/terminales y dualidad categórica ($\\mathcal{C}^{\\mathrm{op}}$)"
      ],
      "intermedio": [
        "Funtores covariantes y contravariantes ($F: \\mathcal{C} \\to \\mathcal{D}$)",
        "transformaciones naturales ($\\eta: F \\Rightarrow G$)",
        "equivalencia de categorías",
        "propiedades universales (productos, coproductos, igualadores, pullbacks, pushouts)",
        "límites y colímites",
        "y el Lema de Yoneda ($\\mathrm{Nat}(\\mathrm{Hom}(A,-), F) \\cong F(A)$)"
      ],
      "avanzado": [
        "Funtores adjuntos ($F \\dashv G$: $\\mathrm{Hom}_{\\mathcal{D}}(FX, Y) \\cong \\mathrm{Hom}_{\\mathcal{C}}(X, GY)$)",
        "unidad y counidad",
        "teorema del funtor adjunto",
        "mónadas y comónadas (álgebras de Eilenberg-Moore y categorías de Kleisli)",
        "categorías abelianas (núcleos, conúcleos, lema de la serpiente, sucesiones exactas) y extensiones de Kan"
      ],
      "frontera": [
        "Teoría de topos (topos elementales y de Grothendieck, lógica interna intuicionista)",
        "categorías monoidales y diagramas de cuerdas (string diagrams)",
        "categorías enriquecidas",
        "categorías superiores ($2$-categorías, $\\infty$-categorías de Lurie)",
        "Teoría de Tipos Homotópica (HoTT / axioma de univalencia) y teoría de categorías aplicada (redes abiertas, bases de datos, mecánica cuántica categórica)"
      ]
    },
    "metodosClave": [
      {
        "nombre": "Lema de Yoneda",
        "ecuacionLatex": "\\mathrm{Nat}(\\mathrm{Hom}(A, -), F) \\cong F(A)",
        "descripcion": "Determinación completa de un objeto por el conjunto de morfismos que salen o entran en él."
      },
      {
        "nombre": "Funtores adjuntos",
        "ecuacionLatex": "\\mathrm{Hom}_{\\mathcal{D}}(F(X), Y) \\cong \\mathrm{Hom}_{\\mathcal{C}}(X, G(Y))",
        "descripcion": "Relación universal entre construcciones libres y funtores de olvido en toda la matemática."
      },
      {
        "nombre": "Mónadas y álgebras de Kleisli",
        "ecuacionLatex": "\\eta : \\mathrm{Id} \\Rightarrow T, \\quad \\mu : T^2 \\Rightarrow T",
        "descripcion": "Formalización categórica de estructuras algebraicas y efectos computacionales puros."
      },
      {
        "nombre": "Propiedades universales de límites y colímites",
        "ecuacionLatex": "\\mathrm{Hom}(X, \\lim D) \\cong \\lim \\mathrm{Hom}(X, D)",
        "descripcion": "Caracterización única hasta isomorfismo de productos, pullbacks, cocientes y pushouts."
      }
    ],
    "entornos": {
      "analitico": "demostraciones diagramáticas y puramente estructurales",
      "computacional": "programación funcional tipada en Haskell (Funtores, Aplicativos, Mónadas), Scala y Catlab.jl en Julia",
      "visual": "Diagramas estructurales, gráficas interactivas en Desmos/GeoGebra y visualización en SVG/Canvas",
      "formal": "Lean 4 (Mathlib.CategoryTheory), Agda y Coq para verificación de leyes categóricas y HoTT"
    },
    "aplicaciones": [
      "Diseño de lenguajes de programación funcional y sistemas de tipos (Haskell, Rust, OCaml)",
      "semántica denotacional",
      "bases de datos categóricas y migración de esquemas",
      "computación cuántica categórica (cálculo ZX)",
      "sistemas complejos composicionales y unificación estructural de las 31 áreas previas"
    ],
    "referentesUniversitarios": [
      "MIT 18.S097 (Applied Category Theory)",
      "Cambridge Part III Category Theory"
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
      "Mac Lane (Categories for the Working Mathematician)",
      "Riehl (Category Theory in Context)",
      "Awodey (Category Theory)",
      "Fong & Spivak (Seven Sketches in Compositionality)"
    ],
    "widgetInteractivo": "Constructor interactivo de diagramas conmutativos (estilo quiver) con verificación de composición de flechas, más un visualizador animado del Lema de Yoneda y de cómo las 31 áreas anteriores se conectan mediante funtores (ej. $\\pi_1: \\mathbf{Top}_* \\to \\mathbf{Grp}$ y $\\mathrm{Spec}: \\mathbf{CRing}^{\\mathrm{op}} \\to \\mathbf{AffSch}$)."
  }
];
