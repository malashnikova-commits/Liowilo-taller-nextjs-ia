"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { CurriculumDAG } from "@/components/fields/CurriculumDAG";
import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import {
  CURRICULUM_FIELDS,
  ESTANDARES_UNIVERSITARIOS_GLOBALES,
  getFieldById,
  MATH_FIELDS,
  MATH_FIELDS_BY_VIDEO,
  PHYSICS_FIELDS,
} from "@/data/fields";
import type { CurriculumField, FieldProgressState } from "@/data/fieldsTypes";
import {
  FAMILIAS_CROMATICAS,
  obtenerPaletaCampo,
  obtenerPaletaEtapa,
} from "@/lib/fields/paletaCampos";

type ModoVista = "ruta" | "video" | "dag";
type SubFiltroRuta = "integrado" | "matematica" | "fisica";

export function Hub52Campos({
  fieldsProgress,
  ultimoCampoId,
}: {
  fieldsProgress: Record<string, FieldProgressState>;
  ultimoCampoId?: string;
}) {
  const [modo, setModo] = useState<ModoVista>("ruta");
  const [subFiltro, setSubFiltro] = useState<SubFiltroRuta>("integrado");
  const [familiaFiltro, setFamiliaFiltro] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState<string>("");

  const resumen = useMemo(() => {
    let camposIniciados = 0;
    let camposDominados = 0;
    let mathIniciados = 0;
    let fisIniciados = 0;
    let medallasTotales = 0;
    let xpTotal = 0;

    for (const f of CURRICULUM_FIELDS) {
      const p = fieldsProgress[f.id];
      if (!p) continue;
      const iniciado = p.medallas > 0 || p.nivelesCompletados.length > 0 || p.laboratorioExplorado;
      if (iniciado) {
        camposIniciados += 1;
        if (f.disciplina === "matematica") mathIniciados += 1;
        else fisIniciados += 1;
      }
      if (p.medallas >= 3) camposDominados += 1;
      medallasTotales += p.medallas;
      xpTotal += p.xpAcumulado;
    }

    const porcentaje = Math.round((camposIniciados / Math.max(1, CURRICULUM_FIELDS.length)) * 100);
    return {
      camposIniciados,
      camposDominados,
      mathIniciados,
      fisIniciados,
      medallasTotales,
      xpTotal,
      porcentaje,
    };
  }, [fieldsProgress]);

  const ultimoCampo = ultimoCampoId ? getFieldById(ultimoCampoId) : undefined;

  const coincideBusqueda = (f: CurriculumField, q: string) => {
    const pal = obtenerPaletaCampo(f.id);
    if (familiaFiltro && pal.familiaId !== familiaFiltro) return false;
    if (!q) return true;
    const t = q.trim().toLowerCase();
    return (
      f.id.toLowerCase().includes(t) ||
      f.nombreEs.toLowerCase().includes(t) ||
      f.nombreEn.toLowerCase().includes(t) ||
      f.etapaTitulo.toLowerCase().includes(t) ||
      pal.tonoNombre.toLowerCase().includes(t) ||
      f.slug.toLowerCase().includes(t)
    );
  };

  const gruposRuta = useMemo(() => {
    const q = busqueda.trim();
    const listaMath =
      subFiltro === "fisica" ? [] : MATH_FIELDS.filter((f) => coincideBusqueda(f, q));
    const listaFis =
      subFiltro === "matematica" ? [] : PHYSICS_FIELDS.filter((f) => coincideBusqueda(f, q));

    const agrupar = (campos: CurriculumField[]) => {
      const mapa = new Map<string, { etapa: string; titulo: string; items: CurriculumField[] }>();
      for (const c of campos) {
        const key = `${c.disciplina}-${c.etapa}`;
        if (!mapa.has(key)) {
          mapa.set(key, { etapa: c.etapa, titulo: c.etapaTitulo, items: [] });
        }
        mapa.get(key)!.items.push(c);
      }
      return Array.from(mapa.values());
    };

    return {
      math: agrupar(listaMath),
      fis: agrupar(listaFis),
    };
  }, [subFiltro, busqueda, familiaFiltro]);

  const videoFiltrados = useMemo(() => {
    return MATH_FIELDS_BY_VIDEO.filter((f) => coincideBusqueda(f, busqueda));
  }, [busqueda, familiaFiltro]);

  const fisAcopladaFiltrada = useMemo(() => {
    return PHYSICS_FIELDS.filter((f) => coincideBusqueda(f, busqueda));
  }, [busqueda, familiaFiltro]);

  const obtenerPrerrequisitosFaltantes = (f: CurriculumField): string[] => {
    const todos = [...f.prerrequisitosMath, ...(f.prerrequisitosFis ?? [])];
    return todos.filter((preId) => {
      const p = fieldsProgress[preId];
      return !p || (p.medallas === 0 && p.nivelesCompletados.length === 0);
    });
  };

  const renderTarjetaCampo = (f: CurriculumField, badgeExtra?: string) => {
    const prog = fieldsProgress[f.id];
    const medallas = prog?.medallas ?? 0;
    const nivelesCount = prog?.nivelesCompletados.length ?? 0;
    const faltantes = obtenerPrerrequisitosFaltantes(f);
    const paleta = obtenerPaletaCampo(f.id);

    return (
      <div
        key={f.id}
        style={{ backgroundColor: paleta.cardBg }}
        className="tarjeta-campo-pastel flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#123850] shadow-[4px_4px_0px_#123850]"
      >
        <div
          className="h-2 w-full border-b-2 border-[#123850]"
          style={{ backgroundColor: paleta.badgeBg }}
        />
        <div className="flex flex-1 flex-col justify-between p-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  style={{ backgroundColor: paleta.badgeBg }}
                  className="rounded-lg border-2 border-[#123850] px-2 py-0.5 font-mono text-xs font-black text-[#123850]"
                >
                  {f.id}
                </span>
                {badgeExtra && (
                  <span
                    style={{ backgroundColor: paleta.surfaceTint }}
                    className="rounded-lg border border-[#123850]/35 px-2 py-0.5 font-mono text-[11px] font-bold text-[#123850]"
                  >
                    {badgeExtra}
                  </span>
                )}
                {f.idVideo && !badgeExtra && (
                  <span
                    style={{ backgroundColor: paleta.surfaceTint }}
                    className="rounded-lg border border-[#123850]/25 px-2 py-0.5 font-mono text-[11px] font-bold text-[#123850]"
                  >
                    Video #{f.idVideo}
                  </span>
                )}
              </div>

              <span className="inline-flex items-center gap-1 font-mono text-xs font-black text-[#123850]">
                <IconoDoodle nombre="estrella" size={14} />
                {medallas}/3
              </span>
            </div>

            <div>
              <h4 className="text-base font-black leading-snug text-[#123850]">{f.nombreEs}</h4>
              <p className="text-xs font-semibold text-[#355870]">{f.nombreEn}</p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span
                style={{ backgroundColor: paleta.surfaceTint }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#123850]/30 px-2 py-0.5 font-mono text-[10px] font-bold text-[#123850]"
              >
                <span
                  className="inline-block h-2 w-2 rounded-full border border-[#123850]"
                  style={{ backgroundColor: paleta.accent }}
                />
                {paleta.tonoNombre}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#355870]">
              <span>Niveles: {nivelesCount}/4</span>
              <span>·</span>
              <span>{f.metodosClave.length} métodos</span>
              {prog?.laboratorioExplorado && (
                <>
                  <span>·</span>
                  <span className="text-[#1B9E5A]">Lab ✓</span>
                </>
              )}
            </div>

            {faltantes.length > 0 && (
              <p
                style={{ backgroundColor: paleta.surfaceTint }}
                className="rounded-lg border border-[#123850]/30 px-2.5 py-1 text-[11px] font-bold text-[#123850]"
              >
                Prerrequisitos sugeridos: {faltantes.slice(0, 4).join(", ")}
                {faltantes.length > 4 ? ` (+${faltantes.length - 4})` : ""}
              </p>
            )}
          </div>

          <div className="mt-4 pt-2">
            <Link
              href={`/campo/${f.slug}`}
              style={{ backgroundColor: paleta.surfaceTint }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#123850] px-3 py-2 text-xs font-black text-[#123850] transition-transform hover:-translate-y-0.5"
            >
              <span>Explorar Campo</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Tablero de Progreso Global */}
      <SketchCard variant="principal" className="bg-[#FBF6EA] p-5 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-xl border-2 border-[#123850] bg-[#F7E8C8] px-3 py-1 text-xs font-black text-[#123850]">
              <IconoDoodle nombre="campus" size={16} />
              <span>Mapa Maestro · 52 Campos (32 Matemática + 20 Física)</span>
            </div>
            <h2 className="text-xl font-black text-[#123850] sm:text-2xl">
              Currículo Universitario Integrado
            </h2>
            <p className="text-sm font-medium text-[#355870]">
              {resumen.camposIniciados} de {CURRICULUM_FIELDS.length} campos iniciados ·{" "}
              {resumen.camposDominados} dominados · {resumen.medallasTotales}/156 medallas ·{" "}
              {resumen.xpTotal} XP
            </p>
          </div>

          {ultimoCampo && (
            <Link
              href={`/campo/${ultimoCampo.slug}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-4 py-2.5 text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform hover:-translate-y-0.5"
            >
              <span>Continuar: {ultimoCampo.id} {ultimoCampo.nombreEs}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between text-xs font-black text-[#123850]">
            <span>Progreso Global del Mapa</span>
            <span className="font-mono">{resumen.porcentaje}%</span>
          </div>
          <div
            role="progressbar"
            aria-valuenow={resumen.porcentaje}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progreso global en los 52 campos"
            className="h-4 w-full overflow-hidden rounded-full border-2 border-[#123850] bg-[#FEFEFA]"
          >
            <div
              className="h-full bg-[#1B9E5A] transition-all"
              style={{ width: `${resumen.porcentaje}%` }}
            />
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-bold text-[#355870]">
            <span>Matemática: {resumen.mathIniciados}/32</span>
            <span>Física: {resumen.fisIniciados}/20</span>
          </div>
        </div>

        {/* Leyenda interactiva de familias crema/pastel */}
        <div className="mt-4 border-t-2 border-dashed border-[#123850]/20 pt-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-black uppercase text-[#355870]">
              Paleta Pastel por Familia y Variantes:
            </span>
            {familiaFiltro && (
              <button
                type="button"
                onClick={() => setFamiliaFiltro(null)}
                className="cursor-pointer rounded-lg border border-[#123850] bg-[#FEFEFA] px-2 py-0.5 font-mono text-[11px] font-black text-[#123850]"
              >
                Mostrar todas
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FAMILIAS_CROMATICAS.map((fam) => {
              const activa = familiaFiltro === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setFamiliaFiltro(activa ? null : fam.id)}
                  aria-pressed={activa}
                  title={`${fam.etiqueta}: ${fam.ejemplo}`}
                  style={{ backgroundColor: fam.muestraBg }}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 px-2.5 py-1 text-[11px] font-black text-[#123850] transition-transform hover:-translate-y-0.5 ${
                    activa ? "border-[#123850] shadow-[2px_2px_0px_#123850]" : "border-[#123850]/45"
                  }`}
                >
                  <span
                    className="inline-block h-2.5 w-2.5 rounded-full border border-[#123850]"
                    style={{ backgroundColor: fam.accent }}
                  />
                  <span>{fam.etiqueta}</span>
                </button>
              );
            })}
          </div>
        </div>
      </SketchCard>

      {/* Selector de Modo y Buscador */}
      <SketchCard variant="subtarjeta" className="bg-[#FBF6EA] p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "ruta", label: "Modo Ruta Guiada (Recomendado)" },
                { id: "video", label: "Modo Secuencia del Video (#1 a #32)" },
                { id: "dag", label: "Grafo Interactivo (DAG)" },
              ] as const
            ).map((opt) => {
              const activo = modo === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setModo(opt.id)}
                  className={`cursor-pointer rounded-xl border-2 px-3.5 py-2 text-xs font-black transition-colors ${
                    activo
                      ? "border-[#123850] bg-[#123850] text-[#FEFEFA]"
                      : "border-[#123850] bg-[#FEFEFA] text-[#123850] hover:bg-[#D69A3F]/15"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {modo !== "dag" && (
            <div className="relative w-full lg:w-72">
              <input
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar campo, ID (M01, F04) o tema..."
                aria-label="Buscar campo en el mapa de 52 campos"
                className="w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3.5 py-2 text-xs font-bold text-[#123850] placeholder:text-[#355870]/70 focus:outline-2 focus:outline-[#2DC5F4]"
              />
            </div>
          )}
        </div>

        {modo === "ruta" && (
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t-2 border-dashed border-[#123850]/20 pt-3">
            <span className="text-xs font-black text-[#355870]">Sub-filtro:</span>
            {(
              [
                { id: "integrado", label: "Ruta Integrada (52)" },
                { id: "matematica", label: "Matemática (32 en 6 Etapas)" },
                { id: "fisica", label: "Física (20 en 5 Etapas)" },
              ] as const
            ).map((sub) => {
              const activo = subFiltro === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSubFiltro(sub.id)}
                  className={`cursor-pointer rounded-lg border-2 px-3 py-1 text-xs font-black transition-colors ${
                    activo
                      ? "border-[#123850] bg-[#2DC5F4]/30 text-[#123850]"
                      : "border-[#123850]/40 bg-[#FEFEFA] text-[#355870] hover:border-[#123850]"
                  }`}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        )}
      </SketchCard>

      {/* Vista (a): Ruta Guiada */}
      {modo === "ruta" && (
        <div className="space-y-6">
          {gruposRuta.math.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-lg font-black text-[#123850]">
                Matemática · 6 Etapas Progresivas (M01–M32)
              </h3>
              {gruposRuta.math.map((grupo) => {
                const palEtapa = obtenerPaletaEtapa(grupo.etapa);
                return (
                  <div key={`math-${grupo.etapa}`} className="space-y-3">
                    <div
                      style={{
                        backgroundColor: palEtapa.bg,
                        borderBottomColor: palEtapa.accent,
                      }}
                      className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-[#123850] border-b-4 px-3 py-2"
                    >
                      <span
                        style={{ backgroundColor: palEtapa.badgeBg }}
                        className="rounded-lg border-2 border-[#123850] px-2.5 py-0.5 font-mono text-xs font-black text-[#123850]"
                      >
                        Etapa {grupo.etapa}
                      </span>
                      <span className="text-sm font-black text-[#123850]">{grupo.titulo}</span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {grupo.items.map((f) => renderTarjetaCampo(f))}
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {gruposRuta.fis.length > 0 && (
            <section className="space-y-4">
              <h3 className="text-lg font-black text-[#123850]">
                Física · 5 Etapas Acopladas (F01–F20)
              </h3>
              {gruposRuta.fis.map((grupo) => {
                const palEtapa = obtenerPaletaEtapa(grupo.etapa);
                return (
                  <div key={`fis-${grupo.etapa}`} className="space-y-3">
                    <div
                      style={{
                        backgroundColor: palEtapa.bg,
                        borderBottomColor: palEtapa.accent,
                      }}
                      className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-[#123850] border-b-4 px-3 py-2"
                    >
                      <span
                        style={{ backgroundColor: palEtapa.badgeBg }}
                        className="rounded-lg border-2 border-[#123850] px-2.5 py-0.5 font-mono text-xs font-black text-[#123850]"
                      >
                        Etapa {grupo.etapa}
                      </span>
                      <span className="text-sm font-black text-[#123850]">{grupo.titulo}</span>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {grupo.items.map((f) => renderTarjetaCampo(f))}
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {gruposRuta.math.length === 0 && gruposRuta.fis.length === 0 && (
            <SketchCard variant="subtarjeta" className="p-6 text-center">
              <p className="text-sm font-bold text-[#355870]">
                No se encontraron campos que coincidan con &quot;{busqueda}&quot;.
              </p>
            </SketchCard>
          )}
        </div>
      )}

      {/* Vista (b): Secuencia del Video (#1 a #32) */}
      {modo === "video" && (
        <div className="space-y-6">
          <SketchCard variant="subtarjeta" className="border-[#2DC5F4] bg-[#2DC5F4]/10 p-4">
            <div className="flex items-start gap-3">
              <IconoDoodle nombre="idea" size={20} className="mt-0.5" />
              <div className="space-y-1 text-xs text-[#123850]">
                <p className="font-black uppercase tracking-wide">
                  Diagnóstico Pedagógico · Secuencia original oddtheorems (#1 a #32)
                </p>
                <p className="font-medium leading-relaxed text-[#355870]">
                  El mapa visual de <span className="font-bold text-[#123850]">oddtheorems</span>{" "}
                  presenta 32 campos en orden expositivo (#1 Geometría, #5 Teoría de Números, #13
                  Caos, #28 Teoría de Categorías, #32 Fractales). Para estudio universitario sin
                  lagunas, usa el{" "}
                  <span className="font-bold text-[#123850]">Modo Ruta Guiada</span>; aquí puedes
                  recorrerlos exactamente en el orden del video junto con la Física acoplada.
                </p>
              </div>
            </div>
          </SketchCard>

          <section className="space-y-3">
            <h3 className="text-lg font-black text-[#123850]">
              Secuencia del Video · Matemática (#1 a #32)
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {videoFiltrados.map((f) => renderTarjetaCampo(f, `Video #${f.idVideo ?? f.idRuta}`))}
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg font-black text-[#123850]">
              Física Acoplada al Mapa (F01–F20)
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {fisAcopladaFiltrada.map((f) =>
                renderTarjetaCampo(
                  f,
                  f.prerrequisitosMath.length > 0
                    ? `Base: ${f.prerrequisitosMath.slice(0, 2).join(", ")}`
                    : "Base Física"
                )
              )}
            </div>
          </section>
        </div>
      )}

      {/* Vista (c): Grafo Interactivo (DAG) */}
      {modo === "dag" && (
        <CurriculumDAG
          fieldsProgress={fieldsProgress}
          initialSelectedId={ultimoCampoId || "M01"}
        />
      )}

      {/* Desplegable de Estándares Universitarios Mundiales */}
      <SketchCard
        variant="subtarjeta"
        collapsible
        defaultOpen={false}
        title="Estándares Universitarios Mundiales (MIT, Cambridge, Harvard, ETH Zürich, Caltech)"
        summaryRight={`${ESTANDARES_UNIVERSITARIOS_GLOBALES.length} referentes`}
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ESTANDARES_UNIVERSITARIOS_GLOBALES.map((est, idx) => {
            const rec = est as unknown as Record<string, unknown>;
            const titulo = String(
              rec.institucion ?? rec.nombre ?? rec.programa ?? `Estándar ${idx + 1}`
            );
            const subtitulo = String(rec.programa ?? rec.curso ?? rec.enfoque ?? "");
            const detalle = String(rec.descripcion ?? rec.enfoque ?? rec.nota ?? "");
            const url = typeof rec.url === "string" ? rec.url : undefined;

            return (
              <div
                key={`${titulo}-${idx}`}
                className="flex flex-col justify-between rounded-xl border-2 border-[#123850]/25 bg-[#FEFEFA] p-3.5 text-xs"
              >
                <div className="space-y-1">
                  <p className="font-black text-[#123850]">{titulo}</p>
                  {subtitulo && subtitulo !== titulo && (
                    <p className="font-bold text-[#355870]">{subtitulo}</p>
                  )}
                  {detalle && detalle !== subtitulo && (
                    <p className="leading-relaxed text-[#355870]">{detalle}</p>
                  )}
                </div>
                {url && (
                  <a
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 font-black text-[#123850] underline decoration-[#D69A3F] decoration-2 underline-offset-2"
                  >
                    <span>Consultar referente</span>
                    <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </SketchCard>
    </div>
  );
}
