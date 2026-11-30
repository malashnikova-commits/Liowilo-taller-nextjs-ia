export type DisciplinaCampo = "matematica" | "fisica";

export type NivelTemarioKey = "basico" | "intermedio" | "avanzado" | "frontera";

export interface MetodoClaveCampo {
  nombre: string;
  ecuacionLatex: string;
  descripcion: string;
}

export interface EntornosCampo {
  analitico: string;
  computacional: string;
  visual: string;
  formal?: string;
}

export interface EnlaceUniversitario {
  institucion: string;
  curso: string;
  url: string;
}

export interface CurriculumField {
  id: string; // "M01".."M32" | "F01".."F20"
  disciplina: DisciplinaCampo;
  idRuta: number; // 1..32 (Matemática) o 1..20 (Física)
  idVideo?: number; // 1..32 solo para campos del video de Matemática
  slug: string; // ej. "geometry", "differential-geometry", "classical-mechanics"
  nombreEs: string;
  nombreEn: string;
  etapa: string; // "1".."6" (Math) o "F1".."F5" (Física)
  etapaTitulo: string;
  prerrequisitosMath: string[]; // M01..M32
  prerrequisitosFis?: string[]; // F01..F20
  desbloquea: string[]; // IDs M01..M32 / F01..F20 (calculado para DAG acíclico)
  extensionesFrontera?: string[];
  mentorId: string;
  temario: {
    basico: string[];
    intermedio: string[];
    avanzado: string[];
    frontera: string[];
  };
  metodosClave: MetodoClaveCampo[];
  entornos: EntornosCampo;
  aplicaciones: string[];
  referentesUniversitarios: string[];
  enlacesUniversitarios: EnlaceUniversitario[];
  bibliografia: string[];
  widgetInteractivo: string;
}

export interface APBPasoComprension {
  paso: number;
  operacion: string;
  justificacion: string;
  ecuacionLatex: string;
}

export interface APBOpcionTransferencia {
  id: string;
  texto: string;
  esCorrecta: boolean;
  retroalimentacion: string;
}

export interface APBExerciseModuleData {
  fieldId: string;
  nivel: NivelTemarioKey;
  titulo: string;
  faseAnalitica: {
    planteamiento: string;
    datos: string[];
    leyesYAxiomas: string[];
  };
  faseComprension: {
    pasos: APBPasoComprension[];
    conclusionLatex: string;
  };
  faseConsolidacion: {
    interpretacion: string;
    codigoPython: string;
    salidaEsperada: string;
    retoTransferencia: {
      pregunta: string;
      opciones: APBOpcionTransferencia[];
    };
  };
}

export interface FieldProgressState {
  fieldId: string; // "M01".."M32" | "F01".."F20"
  nivelesCompletados: NivelTemarioKey[];
  ejerciciosAPBCompletados: string[]; // ej. "M01-basico"
  laboratorioExplorado: boolean;
  medallas: 0 | 1 | 2 | 3;
  xpAcumulado: number;
  updatedAt: string;
}
