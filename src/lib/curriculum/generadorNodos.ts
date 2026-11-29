import { obtenerMateria, resolverTemasEfectivosBloque } from "./catalogo12Materias";
import {
  crearPRNG,
  generarPreguntasPorMateria,
  hashSemilla,
  type PreguntaNodo,
} from "./generadorPreguntas";
import {
  CONFIG_TUTOR_VACIA,
  type BloqueCurricular,
  type ConfigCurricularTutor,
  type MateriaId,
  type PuenteCurricular,
  type TemaCurricular,
} from "./types";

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
}

export interface SectorNodosResultado {
  temasEfectivos: TemaCurricular[];
  temaActivo: TemaCurricular;
  indiceTemaActivo: number;
  totalNodosBloque: number;
  totalNodosTema: number;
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

function determinarArco(indiceLocalZeroBased: number, totalTema: number): ArcoNarrativo {
  if (indiceLocalZeroBased >= totalTema - 1) return "boss";
  const pos = indiceLocalZeroBased / Math.max(1, totalTema);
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

  const id = construirIdNodo(materiaId, bloque.id, tema.id, indiceLocalZeroBased);
  const rng = crearPRNG(hashSemilla(id));
  const totalTema = tema.nodosPorTema;
  const arco = determinarArco(indiceLocalZeroBased, totalTema);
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
  let lema = subtema.lema;
  let puenteConNombre: (PuenteCurricular & { materiaDestinoNombre: string }) | undefined;

  if (arco === "semilla") {
    const prefijos = ["Primer trazo", "Ver la regla", "Mirada inicial"];
    const p = prefijos[indiceLocalZeroBased % prefijos.length];
    tituloDinamico = `${p}: ${subtema.titulo}`;
    lema = subtema.lema;
  } else if (arco === "taller") {
    const mod = indiceLocalZeroBased % 3;
    if (mod === 0) {
      tituloDinamico = `Taller: ${actividad.titulo}`;
      lema = actividad.lema;
    } else if (mod === 1) {
      tituloDinamico = `Pulso operativo: ${subtema.titulo}`;
      lema = subtema.lema;
    } else {
      tituloDinamico = `Forja práctica: ${actividad.titulo}`;
      lema = actividad.lema;
    }
  } else if (arco === "condicion") {
    const mod = indiceLocalZeroBased % 3;
    if (mod === 0) tituloDinamico = `Sin red: ${tema.titulo}`;
    else if (mod === 1) tituloDinamico = `Contrarreloj: ${subtema.titulo}`;
    else tituloDinamico = `Margen cero: ${subtema.titulo}`;
    lema = tema.lema;
  } else if (arco === "puente" && puenteBase) {
    const destino = obtenerMateria(puenteBase.materiaDestinoId);
    tituloDinamico = `Puente a ${destino.nombre}: ${puenteBase.titulo}`;
    lema = puenteBase.lema;
    puenteConNombre = {
      ...puenteBase,
      materiaDestinoNombre: destino.nombre,
    };
  } else {
    const esUltimo = indiceLocalZeroBased === totalTema - 1;
    tituloDinamico = esUltimo ? `Boss del tema: ${tema.titulo}` : `Prueba de campo: ${tema.titulo}`;
    lema = tema.lema;
  }

  const override = configTutor.overridesNodo[id];
  if (override?.titulo?.trim()) tituloDinamico = override.titulo.trim();
  if (override?.lema?.trim()) lema = override.lema.trim();

  const cond = elegirCondicion(arco, rng);
  const indiceGlobalBloque = offsetGlobalTema + indiceLocalZeroBased + 1;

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
  };
}

/**
 * Genera al vuelo únicamente la ventana visible del tema activo (por defecto máx. 30 nodos),
 * garantizando 60 FPS incluso cuando el bloque escala hasta 1,000 nodos.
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
    limiteVentana = 30,
    configTutor = CONFIG_TUTOR_VACIA,
  } = params;

  const temasEfectivos = resolverTemasEfectivosBloque(materiaId, bloque, configTutor);
  const idxSeguro = Math.max(0, Math.min(temasEfectivos.length - 1, indiceTemaActivo));
  const temaActivo = temasEfectivos[idxSeguro];

  let offsetGlobalTema = 0;
  let totalNodosBloque = 0;
  for (let i = 0; i < temasEfectivos.length; i++) {
    if (i < idxSeguro) offsetGlobalTema += temasEfectivos[i].nodosPorTema;
    totalNodosBloque += temasEfectivos[i].nodosPorTema;
  }

  const limiteSeguro = Math.max(1, Math.min(50, limiteVentana));
  const offsetSeguro = Math.max(0, Math.min(Math.max(0, temaActivo.nodosPorTema - 1), offsetVentana));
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
    offsetVentana: offsetSeguro,
    limiteVentana: limiteSeguro,
    nodosVentana,
  };
}

export function generarSesionPreguntasNodo(
  nodo: DescriptorNodo,
  modo: "normal" | "dificil",
  configTutor: ConfigCurricularTutor = CONFIG_TUTOR_VACIA
): PreguntaNodo[] {
  return generarPreguntasPorMateria({
    nodoId: nodo.id,
    materiaId: nodo.materiaId,
    nivelBloque: nodo.nivelBloque,
    temaTitulo: nodo.temaTitulo,
    modo,
    override: configTutor.overridesNodo[nodo.id],
  });
}
