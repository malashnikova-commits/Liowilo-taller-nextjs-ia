import { construirNodeSchemaAtomico } from "./anatomiaPedagogica";
import { obtenerMateria, resolverTemasEfectivosBloque } from "./catalogo12Materias";
import {
  crearPRNG,
  generarPreguntasPorMateria,
  hashSemilla,
  type PreguntaNodo,
} from "./generadorPreguntas";
import { obtenerMetodosDeTema, type MetodoResolucion } from "./metodosResolucion";
import {
  CONFIG_TUTOR_VACIA,
  type BloqueCurricular,
  type ConfigCurricularTutor,
  type MateriaId,
  type NivelBloque,
  type NodeSchema,
  type PuenteCurricular,
  type TemaCurricular,
} from "./types";
import type { ConceptoDebil } from "@/lib/progreso/dinamicas";

export type ArcoNarrativo = "semilla" | "taller" | "condicion" | "puente" | "boss";

export type CondicionEspecialNodo = "contrarreloj" | "sin-pistas" | "margen-cero" | "racha-3";

export interface DescriptorNodo {
  id: string;
  materiaId: MateriaId;
  bloqueId: string;
  nivelBloque: number;
  temaId: string;
  temaTitulo: string;
  indiceGlobalBloque: number;
  indiceLocalTema: number;
  totalTema: number;
  metodo: MetodoResolucion;
  indiceEnMetodo: number;
  totalEnMetodo: number;
  tituloDinamico: string;
  etiquetaCompleta: string;
  lema: string;
  arco: ArcoNarrativo;
  condicionEspecial: CondicionEspecialNodo;
  descripcionCondicion: string;
  segundosLimiteNormal: number;
  segundosLimiteDificil: number;
  puente?: PuenteCurricular & { materiaDestinoNombre: string };
  esCofreCierreTema: boolean;
  nodeSchema: NodeSchema;
  escalonPedagogico: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  etiquetaEscalon: string;
  esPracticaMentor?: boolean;
  mentorId?: string;
  bonoExtraXP?: number;
}

export interface RangoMetodoTema {
  metodo: MetodoResolucion;
  inicioIndiceLocal: number;
  cantidadNodos: number;
}

export interface SectorNodosResultado {
  temasEfectivos: TemaCurricular[];
  temaActivo: TemaCurricular;
  indiceTemaActivo: number;
  totalNodosBloque: number;
  totalNodosTema: number;
  rangosMetodos: RangoMetodoTema[];
  offsetVentana: number;
  limiteVentana: number;
  nodosVentana: DescriptorNodo[];
}

export function construirIdNodo(
  materiaId: MateriaId,
  bloqueId: string,
  temaId: string,
  indiceLocalZeroBased: number
): string {
  return `${materiaId}__${bloqueId}__${temaId}__n${indiceLocalZeroBased}`;
}

export function calcularRangosMetodos(
  materiaId: MateriaId,
  bloque: BloqueCurricular,
  tema: TemaCurricular
): RangoMetodoTema[] {
  const metodos = obtenerMetodosDeTema(materiaId, bloque, tema);
  const total = tema.nodosPorTema;
  const basePorMetodo = Math.floor(total / metodos.length);
  const resto = total % metodos.length;

  const rangos: RangoMetodoTema[] = [];
  let cursor = 0;
  for (let i = 0; i < metodos.length; i++) {
    const cantidad = basePorMetodo + (i < resto ? 1 : 0);
    rangos.push({
      metodo: metodos[i],
      inicioIndiceLocal: cursor,
      cantidadNodos: cantidad,
    });
    cursor += cantidad;
  }
  return rangos;
}

function resolverMetodoEnIndice(
  rangos: RangoMetodoTema[],
  indiceLocalZeroBased: number
): { metodo: MetodoResolucion; indiceEnMetodo: number; totalEnMetodo: number } {
  for (const r of rangos) {
    if (
      indiceLocalZeroBased >= r.inicioIndiceLocal &&
      indiceLocalZeroBased < r.inicioIndiceLocal + r.cantidadNodos
    ) {
      return {
        metodo: r.metodo,
        indiceEnMetodo: indiceLocalZeroBased - r.inicioIndiceLocal,
        totalEnMetodo: Math.max(1, r.cantidadNodos),
      };
    }
  }
  const ultimo = rangos[rangos.length - 1];
  return {
    metodo: ultimo.metodo,
    indiceEnMetodo: 0,
    totalEnMetodo: Math.max(1, ultimo.cantidadNodos),
  };
}

function determinarArco(indiceEnMetodo: number, totalEnMetodo: number): ArcoNarrativo {
  if (indiceEnMetodo >= totalEnMetodo - 1) return "boss";
  const pos = indiceEnMetodo / Math.max(1, totalEnMetodo);
  if (pos < 0.2) return "semilla";
  if (pos < 0.5) return "taller";
  if (pos < 0.7) return "condicion";
  if (pos < 0.85) return "puente";
  return "boss";
}

function elegirCondicion(arco: ArcoNarrativo, rng: () => number): {
  tipo: CondicionEspecialNodo;
  texto: string;
} {
  if (arco === "condicion") {
    const opciones: Array<{ tipo: CondicionEspecialNodo; texto: string }> = [
      { tipo: "contrarreloj", texto: "Completa antes de que termine el reloj" },
      { tipo: "margen-cero", texto: "Sin errores en los 3 retos" },
      { tipo: "sin-pistas", texto: "Resuelve sin abrir pistas" },
    ];
    return opciones[Math.floor(rng() * opciones.length)];
  }
  if (arco === "boss") {
    return { tipo: "margen-cero", texto: "Prueba de campo con 0 errores" };
  }
  if (arco === "puente") {
    return { tipo: "sin-pistas", texto: "Cruza el puente sin usar pistas" };
  }
  const base: Array<{ tipo: CondicionEspecialNodo; texto: string }> = [
    { tipo: "sin-pistas", texto: "Resuelve sin abrir pistas" },
    { tipo: "contrarreloj", texto: "Responde dentro del tiempo límite" },
    { tipo: "racha-3", texto: "Encadena los 3 retos sin fallar" },
  ];
  return base[Math.floor(rng() * base.length)];
}

export function construirDescriptorNodo(params: {
  materiaId: MateriaId;
  bloque: BloqueCurricular;
  tema: TemaCurricular;
  indiceLocalZeroBased: number;
  offsetGlobalTema: number;
  rangosMetodos?: RangoMetodoTema[];
  configTutor?: ConfigCurricularTutor;
}): DescriptorNodo {
  const {
    materiaId,
    bloque,
    tema,
    indiceLocalZeroBased,
    offsetGlobalTema,
    configTutor = CONFIG_TUTOR_VACIA,
  } = params;

  const rangos = params.rangosMetodos ?? calcularRangosMetodos(materiaId, bloque, tema);
  const { metodo, indiceEnMetodo, totalEnMetodo } = resolverMetodoEnIndice(
    rangos,
    indiceLocalZeroBased
  );

  const id = construirIdNodo(materiaId, bloque.id, tema.id, indiceLocalZeroBased);
  const rng = crearPRNG(hashSemilla(id));
  const totalTema = tema.nodosPorTema;
  const arco = determinarArco(indiceEnMetodo, totalEnMetodo);
  const subtema = tema.subtemas[indiceLocalZeroBased % tema.subtemas.length] ?? {
    titulo: tema.titulo,
    lema: tema.lema,
  };
  const actividad = tema.actividadesClave[indiceLocalZeroBased % tema.actividadesClave.length] ?? {
    titulo: tema.titulo,
    lema: tema.lema,
  };
  const puenteBase = tema.puentes[indiceLocalZeroBased % tema.puentes.length];

  let tituloDinamico = subtema.titulo;
  let lema = `${metodo.tituloMetodo} · ${subtema.lema}`;
  let puenteConNombre: (PuenteCurricular & { materiaDestinoNombre: string }) | undefined;

  if (arco === "semilla") {
    const prefijos = ["Primer trazo", "Regla base", "Lectura inicial"];
    const p = prefijos[indiceEnMetodo % prefijos.length];
    tituloDinamico = `${p} (${metodo.tituloCorto}): ${subtema.titulo}`;
  } else if (arco === "taller") {
    const mod = indiceEnMetodo % 3;
    if (mod === 0) {
      tituloDinamico = `Taller (${metodo.tituloCorto}): ${actividad.titulo}`;
      lema = `${metodo.formulaResumen} · ${actividad.lema}`;
    } else if (mod === 1) {
      tituloDinamico = `Pulso (${metodo.tituloCorto}): ${subtema.titulo}`;
    } else {
      tituloDinamico = `Forja (${metodo.tituloCorto}): ${actividad.titulo}`;
    }
  } else if (arco === "condicion") {
    const mod = indiceEnMetodo % 3;
    if (mod === 0) tituloDinamico = `Sin red (${metodo.tituloCorto}): ${tema.titulo}`;
    else if (mod === 1) tituloDinamico = `Contrarreloj (${metodo.tituloCorto}): ${subtema.titulo}`;
    else tituloDinamico = `Margen cero (${metodo.tituloCorto}): ${subtema.titulo}`;
  } else if (arco === "puente" && puenteBase) {
    const destino = obtenerMateria(puenteBase.materiaDestinoId);
    tituloDinamico = `Puente a ${destino.nombre} (${metodo.tituloCorto}): ${puenteBase.titulo}`;
    lema = puenteBase.lema;
    puenteConNombre = {
      ...puenteBase,
      materiaDestinoNombre: destino.nombre,
    };
  } else {
    const esUltimo = indiceEnMetodo === totalEnMetodo - 1;
    tituloDinamico = esUltimo
      ? `Boss (${metodo.tituloCorto}): ${tema.titulo}`
      : `Prueba de campo (${metodo.tituloCorto}): ${tema.titulo}`;
  }

  const override = configTutor.overridesNodo[id];
  if (override?.titulo?.trim()) tituloDinamico = override.titulo.trim();
  if (override?.lema?.trim()) lema = override.lema.trim();

  const cond = elegirCondicion(arco, rng);
  const indiceGlobalBloque = offsetGlobalTema + indiceLocalZeroBased + 1;
  const anatomia = construirNodeSchemaAtomico({
    materiaId,
    nivelBloque: bloque.nivel as NivelBloque,
    temaTitulo: tema.titulo,
    temaLema: tema.lema,
    subtemaTitulo: subtema.titulo,
    subtemaLema: subtema.lema,
    actividadTitulo: actividad.titulo,
    indiceEnTema: indiceLocalZeroBased,
  });

  return {
    id,
    materiaId,
    bloqueId: bloque.id,
    nivelBloque: bloque.nivel,
    temaId: tema.id,
    temaTitulo: tema.titulo,
    indiceGlobalBloque,
    indiceLocalTema: indiceLocalZeroBased + 1,
    totalTema,
    metodo,
    indiceEnMetodo: indiceEnMetodo + 1,
    totalEnMetodo,
    tituloDinamico,
    etiquetaCompleta: `#${indiceGlobalBloque} · ${tituloDinamico}`,
    lema,
    arco,
    condicionEspecial: cond.tipo,
    descripcionCondicion: cond.texto,
    segundosLimiteNormal: arco === "condicion" ? 75 : 120,
    segundosLimiteDificil: arco === "condicion" ? 45 : 65,
    puente: puenteConNombre,
    esCofreCierreTema: indiceLocalZeroBased === totalTema - 1,
    nodeSchema: anatomia.nodeSchema,
    escalonPedagogico: anatomia.escalonPedagogico,
    etiquetaEscalon: anatomia.etiquetaEscalon,
  };
}

/**
 * Genera al vuelo únicamente la ventana visible del tema activo (máx. 24 nodos en DOM),
 * permitiendo saltar en 1 clic a cualquiera de los 7–8 métodos de resolución del tema.
 */
export function generarSectorNodos(params: {
  materiaId: MateriaId;
  bloque: BloqueCurricular;
  indiceTemaActivo: number;
  offsetVentana?: number;
  limiteVentana?: number;
  configTutor?: ConfigCurricularTutor;
}): SectorNodosResultado {
  const {
    materiaId,
    bloque,
    indiceTemaActivo,
    offsetVentana = 0,
    limiteVentana = 24,
    configTutor = CONFIG_TUTOR_VACIA,
  } = params;

  const temasEfectivos = resolverTemasEfectivosBloque(materiaId, bloque, configTutor);
  const idxSeguro = Math.max(0, Math.min(temasEfectivos.length - 1, indiceTemaActivo));
  const temaActivo = temasEfectivos[idxSeguro];
  const rangosMetodos = calcularRangosMetodos(materiaId, bloque, temaActivo);

  let offsetGlobalTema = 0;
  let totalNodosBloque = 0;
  for (let i = 0; i < temasEfectivos.length; i++) {
    if (i < idxSeguro) offsetGlobalTema += temasEfectivos[i].nodosPorTema;
    totalNodosBloque += temasEfectivos[i].nodosPorTema;
  }

  const limiteSeguro = Math.max(1, Math.min(30, limiteVentana));
  const offsetSeguro = Math.max(
    0,
    Math.min(Math.max(0, temaActivo.nodosPorTema - 1), offsetVentana)
  );
  const fin = Math.min(temaActivo.nodosPorTema, offsetSeguro + limiteSeguro);

  const nodosVentana: DescriptorNodo[] = [];
  for (let i = offsetSeguro; i < fin; i++) {
    nodosVentana.push(
      construirDescriptorNodo({
        materiaId,
        bloque,
        tema: temaActivo,
        indiceLocalZeroBased: i,
        offsetGlobalTema,
        rangosMetodos,
        configTutor,
      })
    );
  }

  return {
    temasEfectivos,
    temaActivo,
    indiceTemaActivo: idxSeguro,
    totalNodosBloque,
    totalNodosTema: temaActivo.nodosPorTema,
    rangosMetodos,
    offsetVentana: offsetSeguro,
    limiteVentana: limiteSeguro,
    nodosVentana,
  };
}

export function obtenerSiguienteNodoPendiente(params: {
  materiaId: MateriaId;
  bloque: BloqueCurricular;
  completadosIds: Record<string, { medallas: number }>;
  configTutor?: ConfigCurricularTutor;
}): {
  nodo: DescriptorNodo;
  indiceTema: number;
  offsetVentana: number;
} {
  const { materiaId, bloque, completadosIds, configTutor = CONFIG_TUTOR_VACIA } = params;
  const temas = resolverTemasEfectivosBloque(materiaId, bloque, configTutor);
  let offsetGlobalTema = 0;

  for (let tIdx = 0; tIdx < temas.length; tIdx++) {
    const tema = temas[tIdx];
    const rangos = calcularRangosMetodos(materiaId, bloque, tema);
    for (let i = 0; i < tema.nodosPorTema; i++) {
      const id = construirIdNodo(materiaId, bloque.id, tema.id, i);
      const reg = completadosIds[id];
      if (!reg || reg.medallas === 0) {
        return {
          nodo: construirDescriptorNodo({
            materiaId,
            bloque,
            tema,
            indiceLocalZeroBased: i,
            offsetGlobalTema,
            rangosMetodos: rangos,
            configTutor,
          }),
          indiceTema: tIdx,
          offsetVentana: Math.floor(i / 24) * 24,
        };
      }
    }
    offsetGlobalTema += tema.nodosPorTema;
  }

  const primerTema = temas[0];
  return {
    nodo: construirDescriptorNodo({
      materiaId,
      bloque,
      tema: primerTema,
      indiceLocalZeroBased: 0,
      offsetGlobalTema: 0,
      configTutor,
    }),
    indiceTema: 0,
    offsetVentana: 0,
  };
}

export function generarSesionPreguntasNodo(
  nodo: DescriptorNodo,
  modo: "normal" | "dificil",
  configTutor: ConfigCurricularTutor = CONFIG_TUTOR_VACIA,
  weakConcepts: ConceptoDebil[] = []
): PreguntaNodo[] {
  return generarPreguntasPorMateria({
    nodoId: nodo.id,
    materiaId: nodo.materiaId,
    nivelBloque: nodo.nivelBloque,
    temaTitulo: nodo.temaTitulo,
    metodo: nodo.metodo,
    modo,
    override: configTutor.overridesNodo[nodo.id],
    nodeSchema: nodo.nodeSchema,
    escalonPedagogico: nodo.escalonPedagogico,
    weakConcepts,
  });
}
