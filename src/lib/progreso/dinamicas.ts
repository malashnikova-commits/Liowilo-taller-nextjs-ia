import type { DescriptorNodo } from "@/lib/curriculum/generadorNodos";
import type { MateriaId } from "@/lib/curriculum/types";
import type { ResultadoIntentoNodo, ResumenMedallasBloque } from "./reglasMedallas";

export const MAX_VIDAS = 5;

export interface PuenteDesbloqueado {
  origenNodoId: string;
  materiaOrigenId: MateriaId;
  materiaDestinoId: MateriaId;
  titulo: string;
}

export interface ConceptoDebil {
  conceptoId: string;
  materiaId: MateriaId;
  temaId: string;
  etiqueta: string;
  nodosRestantes: number;
}

export interface EstadoDinamicasUsuario {
  rachaDias: number;
  ultimaFechaISO: string;
  comboActual: number;
  mejorCombo: number;
  vidas: number;
  modoPracticaInfinita: boolean;
  cofresReclamados: Record<string, boolean>;
  puentesDesbloqueados: PuenteDesbloqueado[];
  nodosTresMedallasSeguidos: number;
  puentesSinPistasCompletados: number;
  weakConcepts?: ConceptoDebil[];
}

export interface TareaSecundariaPersonalizada {
  id: string;
  materiaId: MateriaId;
  bloqueId: string;
  titulo: string;
  meta: number;
  xpRecompensa: number;
  tipoMetrica: "medallas_bloque" | "nodos_completados" | "medallas_dificiles";
}

export interface TareaSecundariaEvaluada {
  id: string;
  titulo: string;
  actual: number;
  meta: number;
  xpRecompensa: number;
  completada: boolean;
}

export function crearDinamicasDesdeCero(): EstadoDinamicasUsuario {
  return {
    rachaDias: 0,
    ultimaFechaISO: "",
    comboActual: 0,
    mejorCombo: 0,
    vidas: MAX_VIDAS,
    modoPracticaInfinita: false,
    cofresReclamados: {},
    puentesDesbloqueados: [],
    nodosTresMedallasSeguidos: 0,
    puentesSinPistasCompletados: 0,
    weakConcepts: [],
  };
}

export function calcularOffsetZigZag(indiceEnVentana: number): number {
  return Math.round(Math.sin(indiceEnVentana * 0.9) * 56);
}

export function registrarActividadDiaria(
  dinamicas: EstadoDinamicasUsuario,
  hoyYYYYMMDD: string
): EstadoDinamicasUsuario {
  if (!hoyYYYYMMDD || dinamicas.ultimaFechaISO === hoyYYYYMMDD) {
    return dinamicas;
  }

  let nuevaRacha = 1;
  if (dinamicas.ultimaFechaISO) {
    const prev = new Date(`${dinamicas.ultimaFechaISO}T00:00:00Z`).getTime();
    const hoy = new Date(`${hoyYYYYMMDD}T00:00:00Z`).getTime();
    const diffDias = Math.round((hoy - prev) / 86400000);
    if (diffDias === 1) nuevaRacha = dinamicas.rachaDias + 1;
  }

  return {
    ...dinamicas,
    rachaDias: nuevaRacha,
    ultimaFechaISO: hoyYYYYMMDD,
  };
}

export function actualizarConceptosDebiles(
  actuales: ConceptoDebil[] = [],
  conceptosFallados: ConceptoDebil[] = [],
  conceptosDominados: string[] = []
): ConceptoDebil[] {
  const mapa = new Map<string, ConceptoDebil>();

  for (const item of actuales) {
    if (conceptosDominados.includes(item.conceptoId)) continue;
    const restante = item.nodosRestantes - 1;
    if (restante > 0) {
      mapa.set(item.conceptoId, { ...item, nodosRestantes: restante });
    }
  }

  for (const nuevo of conceptosFallados) {
    mapa.set(nuevo.conceptoId, {
      ...nuevo,
      nodosRestantes: 2,
    });
  }

  return Array.from(mapa.values());
}

export function aplicarResultadoEnDinamicas(
  dinamicas: EstadoDinamicasUsuario,
  resultado: ResultadoIntentoNodo,
  nodo: DescriptorNodo,
  conceptosFallados: ConceptoDebil[] = [],
  conceptosDominados: string[] = []
): EstadoDinamicasUsuario {
  const comboActual = resultado.aprobado ? dinamicas.comboActual + 1 : 0;
  const mejorCombo = Math.max(dinamicas.mejorCombo, comboActual);

  const vidas =
    resultado.aprobado || dinamicas.modoPracticaInfinita
      ? dinamicas.vidas
      : Math.max(0, dinamicas.vidas - 1);

  const nodosTresMedallasSeguidos =
    resultado.medallasGanadas === 3
      ? dinamicas.nodosTresMedallasSeguidos + 1
      : resultado.aprobado
        ? dinamicas.nodosTresMedallasSeguidos
        : 0;

  let puentesSinPistasCompletados = dinamicas.puentesSinPistasCompletados;
  let puentesDesbloqueados = dinamicas.puentesDesbloqueados;

  if (resultado.aprobado && nodo.arco === "puente" && nodo.puente) {
    if (resultado.cumplioCondicionEspecial) {
      puentesSinPistasCompletados += 1;
    }
    const yaExiste = puentesDesbloqueados.some((p) => p.origenNodoId === nodo.id);
    if (!yaExiste) {
      puentesDesbloqueados = [
        ...puentesDesbloqueados,
        {
          origenNodoId: nodo.id,
          materiaOrigenId: nodo.materiaId,
          materiaDestinoId: nodo.puente.materiaDestinoId,
          titulo: nodo.puente.titulo,
        },
      ];
    }
  }

  const weakConcepts = actualizarConceptosDebiles(
    dinamicas.weakConcepts ?? [],
    conceptosFallados,
    conceptosDominados
  );

  return {
    ...dinamicas,
    comboActual,
    mejorCombo,
    vidas,
    nodosTresMedallasSeguidos,
    puentesSinPistasCompletados,
    puentesDesbloqueados,
    weakConcepts,
  };
}

export function reclamarCofreTema(
  dinamicas: EstadoDinamicasUsuario,
  claveTemaCompleta: string
): { dinamicas: EstadoDinamicasUsuario; xpExtra: number; reclamadoAhora: boolean } {
  if (dinamicas.cofresReclamados[claveTemaCompleta]) {
    return { dinamicas, xpExtra: 0, reclamadoAhora: false };
  }
  return {
    dinamicas: {
      ...dinamicas,
      vidas: MAX_VIDAS,
      cofresReclamados: {
        ...dinamicas.cofresReclamados,
        [claveTemaCompleta]: true,
      },
    },
    xpExtra: 50,
    reclamadoAhora: true,
  };
}

export function evaluarTareasSecundarias(params: {
  materiaId: MateriaId;
  materiaNombre: string;
  resumenBloque: ResumenMedallasBloque;
  dinamicas: EstadoDinamicasUsuario;
  personalizadas?: TareaSecundariaPersonalizada[];
}): TareaSecundariaEvaluada[] {
  const { materiaId, materiaNombre, resumenBloque, dinamicas, personalizadas = [] } = params;

  const base: TareaSecundariaEvaluada[] = [
    {
      id: "mision-3-medallas-seguidas",
      titulo: "Consigue 3★ en 3 nodos seguidos",
      actual: Math.min(3, dinamicas.nodosTresMedallasSeguidos),
      meta: 3,
      xpRecompensa: 45,
      completada: dinamicas.nodosTresMedallasSeguidos >= 3,
    },
    {
      id: "mision-puente-sin-pistas",
      titulo: "Completa un nodo Puente sin pistas",
      actual: Math.min(1, dinamicas.puentesSinPistasCompletados),
      meta: 1,
      xpRecompensa: 40,
      completada: dinamicas.puentesSinPistasCompletados >= 1,
    },
    {
      id: `mision-umbral-2n-${materiaId}-${resumenBloque.bloqueId}`,
      titulo: `Alcanza 2/3 de medallas (${resumenBloque.umbralDificil}) en ${materiaNombre}`,
      actual: Math.min(resumenBloque.umbralDificil, resumenBloque.medallasObtenidas),
      meta: resumenBloque.umbralDificil,
      xpRecompensa: 120,
      completada: resumenBloque.bloqueDificilDesbloqueado,
    },
    {
      id: "mision-combo-6",
      titulo: "Alcanza un combo de 6 nodos aprobados",
      actual: Math.min(6, dinamicas.mejorCombo),
      meta: 6,
      xpRecompensa: 35,
      completada: dinamicas.mejorCombo >= 6,
    },
  ];

  const extras: TareaSecundariaEvaluada[] = personalizadas
    .filter((t) => t.materiaId === materiaId && t.bloqueId === resumenBloque.bloqueId)
    .map((t) => {
      const actual =
        t.tipoMetrica === "medallas_bloque"
          ? resumenBloque.medallasObtenidas
          : t.tipoMetrica === "medallas_dificiles"
            ? resumenBloque.medallasDificiles
            : resumenBloque.nodosCompletados;
      return {
        id: t.id,
        titulo: t.titulo,
        actual: Math.min(t.meta, actual),
        meta: t.meta,
        xpRecompensa: t.xpRecompensa,
        completada: actual >= t.meta,
      };
    });

  return [...base, ...extras];
}
