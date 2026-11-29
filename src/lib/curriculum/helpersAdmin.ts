import { resolverTemasEfectivosBloque } from "@/lib/curriculum/catalogo12Materias";
import { construirIdNodo } from "@/lib/curriculum/generadorNodos";
import type { BloqueCurricular, ConfigCurricularTutor, MateriaId } from "@/lib/curriculum/types";

export { construirIdNodo };

export function resolverTemasEfectivosBloqueHelper(
  materiaId: MateriaId,
  bloque: BloqueCurricular,
  configTutor: ConfigCurricularTutor
) {
  return resolverTemasEfectivosBloque(materiaId, bloque, configTutor);
}
