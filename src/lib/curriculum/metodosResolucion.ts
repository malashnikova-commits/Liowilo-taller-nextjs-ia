import type { BloqueCurricular, MateriaId, TemaCurricular } from "./types";

export type TipoCalculoMetodo =
  | "dms_desde_decimal"
  | "decimal_desde_dms"
  | "grados_a_radianes_pi"
  | "dms_a_radianes"
  | "radianes_pi_a_grados"
  | "radianes_a_dms"
  | "coterminal"
  | "arco_sector"
  | "conversion"
  | "directo"
  | "inverso"
  | "simplificacion"
  | "frontera"
  | "error_estimacion"
  | "aplicado";

export interface MetodoResolucion {
  id: string;
  indiceMetodo: number;
  tituloCorto: string;
  tituloMetodo: string;
  formulaResumen: string;
  tipoCalculo: TipoCalculoMetodo;
}

const METODOS_ANGULOS_RAD: MetodoResolucion[] = [
  {
    id: "m1-dec-dms",
    indiceMetodo: 1,
    tituloCorto: "D° → G° M' S''",
    tituloMetodo: "Decimal a Grados, Minutos y Segundos",
    formulaResumen: "G = ⌊D⌋ · M = ⌊(D-G)·60⌋ · S = ((D-G)·60-M)·60",
    tipoCalculo: "dms_desde_decimal",
  },
  {
    id: "m2-dms-dec",
    indiceMetodo: 2,
    tituloCorto: "G° M' S'' → D°",
    tituloMetodo: "Grados, Minutos y Segundos a Decimal",
    formulaResumen: "D° = G + M/60 + S/3600",
    tipoCalculo: "decimal_desde_dms",
  },
  {
    id: "m3-deg-rad-pi",
    indiceMetodo: 3,
    tituloCorto: "G° → aπ/b rad",
    tituloMetodo: "Grados a Radianes Exactos (π)",
    formulaResumen: "θ_rad = G° · (π / 180°) simplificado con MCD",
    tipoCalculo: "grados_a_radianes_pi",
  },
  {
    id: "m4-dms-rad",
    indiceMetodo: 4,
    tituloCorto: "G° M' S'' → rad",
    tituloMetodo: "Sexagesimal a Radianes Numéricos",
    formulaResumen: "θ_rad = (G + M/60 + S/3600) · (π / 180)",
    tipoCalculo: "dms_a_radianes",
  },
  {
    id: "m5-rad-pi-deg",
    indiceMetodo: 5,
    tituloCorto: "aπ/b rad → G°",
    tituloMetodo: "Radianes Exactos (π) a Grados",
    formulaResumen: "G° = (a / b) · 180°",
    tipoCalculo: "radianes_pi_a_grados",
  },
  {
    id: "m6-rad-dms",
    indiceMetodo: 6,
    tituloCorto: "rad → G° M' S''",
    tituloMetodo: "Radianes Numéricos a Grados, Minutos y Segundos",
    formulaResumen: "D° = θ_rad · (180 / π) → extraer G°, M', S''",
    tipoCalculo: "radianes_a_dms",
  },
  {
    id: "m7-coterminal",
    indiceMetodo: 7,
    tituloCorto: "Coterminales",
    tituloMetodo: "Reducción de Giros Múltiples y Negativos",
    formulaResumen: "θ_eq = ((θ mod 360°) + 360°) mod 360°",
    tipoCalculo: "coterminal",
  },
  {
    id: "m8-arco-sector",
    indiceMetodo: 8,
    tituloCorto: "Arco y Sector",
    tituloMetodo: "Longitud de Arco y Área de Sector en Radianes",
    formulaResumen: "s = r · θ_rad · A = ½ · r² · θ_rad",
    tipoCalculo: "arco_sector",
  },
];

export function obtenerMetodosDeTema(
  materiaId: MateriaId,
  bloque: BloqueCurricular,
  tema: TemaCurricular
): MetodoResolucion[] {
  if (materiaId === "trigonometria" && (tema.id === "angulos-rad" || tema.id === "angulos-rad-espiral-1")) {
    return METODOS_ANGULOS_RAD;
  }

  const sub0 = tema.subtemas[0]?.titulo ?? tema.titulo;
  const sub1 = tema.subtemas[1]?.titulo ?? sub0;
  const act0 = tema.actividadesClave[0]?.titulo ?? tema.titulo;
  const act1 = tema.actividadesClave[1]?.titulo ?? act0;
  const puente0 = tema.puentes[0]?.titulo ?? tema.titulo;

  return [
    {
      id: `${tema.id}-m1`,
      indiceMetodo: 1,
      tituloCorto: `M1 · Conversión`,
      tituloMetodo: `Conversión y Notación: ${sub0}`,
      formulaResumen: `Traducir representaciones de ${sub0}`,
      tipoCalculo: "conversion",
    },
    {
      id: `${tema.id}-m2`,
      indiceMetodo: 2,
      tituloCorto: `M2 · Directo`,
      tituloMetodo: `Cálculo Directo: ${act0}`,
      formulaResumen: `Aplicar regla principal en ${tema.titulo}`,
      tipoCalculo: "directo",
    },
    {
      id: `${tema.id}-m3`,
      indiceMetodo: 3,
      tituloCorto: `M3 · Inverso`,
      tituloMetodo: `Despeje e Inversión: ${sub1}`,
      formulaResumen: `Reconstruir entrada desde el resultado`,
      tipoCalculo: "inverso",
    },
    {
      id: `${tema.id}-m4`,
      indiceMetodo: 4,
      tituloCorto: `M4 · Canónica`,
      tituloMetodo: `Simplificación y Forma Canónica: ${act1}`,
      formulaResumen: `Reducir expresiones de ${bloque.titulo}`,
      tipoCalculo: "simplificacion",
    },
    {
      id: `${tema.id}-m5`,
      indiceMetodo: 5,
      tituloCorto: `M5 · Frontera`,
      tituloMetodo: `Casos Frontera y Signos: ${tema.titulo}`,
      formulaResumen: `Ceros, límites, signos y casos extremos`,
      tipoCalculo: "frontera",
    },
    {
      id: `${tema.id}-m6`,
      indiceMetodo: 6,
      tituloCorto: `M6 · Cota/Error`,
      tituloMetodo: `Estimación y Comprobación: ${sub0}`,
      formulaResumen: `Verificar coherencia, orden y tolerancia`,
      tipoCalculo: "error_estimacion",
    },
    {
      id: `${tema.id}-m7`,
      indiceMetodo: 7,
      tituloCorto: `M7 · Aplicado`,
      tituloMetodo: `Modelado Aplicado: ${puente0}`,
      formulaResumen: `Resolver problema real conectando materias`,
      tipoCalculo: "aplicado",
    },
  ];
}
