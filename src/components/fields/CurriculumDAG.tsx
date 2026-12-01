"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import {
  CURRICULUM_FIELDS,
  getFieldById,
  getPrerequisiteGraphChain,
} from "@/data/fields";
import type { CurriculumField, FieldProgressState } from "@/data/fieldsTypes";
import { obtenerPaletaCampo } from "@/lib/fields/paletaCampos";

type FiltroDAG = "integrado" | "matematica" | "fisica";

interface PosicionNodo {
  field: CurriculumField;
  x: number;
  y: number;
}

const NODE_W = 164;
const NODE_H = 54;
const COL_GAP = 210;
const ROW_GAP = 72;
const PAD_X = 36;
const PAD_Y = 48;

const ETAPAS_MATH_ORDEN = ["1", "2", "3", "4", "5", "6"];
const ETAPAS_FIS_ORDEN = ["F1", "F2", "F3", "F4", "F5"];

export function CurriculumDAG({
  fieldsProgress,
  initialSelectedId = "M01",
}: {
  fieldsProgress: Record<string, FieldProgressState>;
  initialSelectedId?: string;
}) {
  const [filtro, setFiltro] = useState<FiltroDAG>("integrado");
  const [selectedId, setSelectedId] = useState<string>(initialSelectedId);
  const [zoom, setZoom] = useState<number>(0.85);

  const camposVisibles = useMemo(() => {
    if (filtro === "matematica") {
      return CURRICULUM_FIELDS.filter((f) => f.disciplina === "matematica");
    }
    if (filtro === "fisica") {
      return CURRICULUM_FIELDS.filter((f) => f.disciplina === "fisica");
    }
    return CURRICULUM_FIELDS;
  }, [filtro]);

  const { posiciones, mapaPos, svgWidth, svgHeight, headers } = useMemo(() => {
    const lista: PosicionNodo[] = [];
    const mapa = new Map<string, PosicionNodo>();
    const colHeaders: { label: string; x: number; y: number }[] = [];

    const mathFields = camposVisibles.filter((f) => f.disciplina === "matematica");
    const physFields = camposVisibles.filter((f) => f.disciplina === "fisica");

    let maxMathBottom = PAD_Y;

    if (mathFields.length > 0) {
      ETAPAS_MATH_ORDEN.forEach((etapa, colIdx) => {
        const grupo = mathFields
          .filter((f) => f.etapa === etapa)
          .sort((a, b) => a.idRuta - b.idRuta);
        const x = PAD_X + colIdx * COL_GAP;
        colHeaders.push({ label: `Etapa ${etapa}`, x, y: 24 });
        grupo.forEach((field, rowIdx) => {
          const y = PAD_Y + rowIdx * ROW_GAP;
          const pos = { field, x, y };
          lista.push(pos);
          mapa.set(field.id, pos);
          maxMathBottom = Math.max(maxMathBottom, y + NODE_H);
        });
      });
    }

    let maxPhysBottom = maxMathBottom;
    if (physFields.length > 0) {
      const basePhysY = mathFields.length > 0 ? maxMathBottom + 72 : PAD_Y;
      ETAPAS_FIS_ORDEN.forEach((etapa, colIdx) => {
        const grupo = physFields
          .filter((f) => f.etapa === etapa)
          .sort((a, b) => a.idRuta - b.idRuta);
        const x = PAD_X + colIdx * COL_GAP;
        colHeaders.push({ label: `Física ${etapa}`, x, y: basePhysY - 22 });
        grupo.forEach((field, rowIdx) => {
          const y = basePhysY + rowIdx * ROW_GAP;
          const pos = { field, x, y };
          lista.push(pos);
          mapa.set(field.id, pos);
          maxPhysBottom = Math.max(maxPhysBottom, y + NODE_H);
        });
      });
    }

    const cols =
      filtro === "fisica" ? ETAPAS_FIS_ORDEN.length : ETAPAS_MATH_ORDEN.length;
    const width = PAD_X * 2 + (cols - 1) * COL_GAP + NODE_W;
    const height = Math.max(420, maxPhysBottom + PAD_Y);

    return {
      posiciones: lista,
      mapaPos: mapa,
      svgWidth: width,
      svgHeight: height,
      headers: colHeaders,
    };
  }, [camposVisibles, filtro]);

  const aristas = useMemo(() => {
    const result: { from: PosicionNodo; to: PosicionNodo; key: string }[] = [];
    for (const pos of posiciones) {
      const prereqs = [
        ...pos.field.prerrequisitosMath,
        ...(pos.field.prerrequisitosFis ?? []),
      ];
      for (const preId of prereqs) {
        const fromPos = mapaPos.get(preId);
        if (fromPos) {
          result.push({
            from: fromPos,
            to: pos,
            key: `${preId}->${pos.field.id}`,
          });
        }
      }
    }
    return result;
  }, [posiciones, mapaPos]);

  const cadena = useMemo(() => {
    return getPrerequisiteGraphChain(selectedId);
  }, [selectedId]);

  const ancestorsSet = useMemo(
    () => new Set(cadena.transitivos.map((f) => f.id)),
    [cadena.transitivos]
  );

  const descendantsSet = useMemo(() => {
    const visited = new Set<string>();
    const queue: string[] = cadena.desbloqueaDirectos.map((f) => f.id);
    while (queue.length > 0) {
      const id = queue.shift()!;
      if (visited.has(id)) continue;
      visited.add(id);
      const node = getFieldById(id);
      if (node) {
        for (const nextId of node.desbloquea) {
          if (!visited.has(nextId)) {
            queue.push(nextId);
          }
        }
      }
    }
    return visited;
  }, [cadena.desbloqueaDirectos]);

  const sel = getFieldById(selectedId) ?? CURRICULUM_FIELDS[0];
  const selPaleta = obtenerPaletaCampo(sel.id);
  const selProgress = fieldsProgress[sel.id];
  const selPrereqs = [
    ...sel.prerrequisitosMath,
    ...(sel.prerrequisitosFis ?? []),
  ];

  const handleSeleccionar = (id: string) => {
    setSelectedId(id);
  };

  return (
    <div className="space-y-4">
      <SketchCard variant="subtarjeta" className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "integrado", label: "Integrado (52)" },
                { id: "matematica", label: "Matemática (32)" },
                { id: "fisica", label: "Física (20)" },
              ] as const
            ).map((opt) => {
              const activo = filtro === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFiltro(opt.id)}
                  className={`cursor-pointer rounded-xl border-2 px-3 py-1.5 text-xs font-black transition-colors ${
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

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-[#355870]">
              Zoom {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.15).toFixed(2))))}
              className="cursor-pointer rounded-lg border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 text-xs font-black text-[#123850] hover:bg-[#D69A3F]/15"
              aria-label="Alejar grafo"
            >
              -
            </button>
            <button
              type="button"
              onClick={() => setZoom(0.85)}
              className="cursor-pointer rounded-lg border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 text-xs font-black text-[#123850] hover:bg-[#D69A3F]/15"
            >
              100%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
              className="cursor-pointer rounded-lg border-2 border-[#123850] bg-[#FEFEFA] px-2.5 py-1 text-xs font-black text-[#123850] hover:bg-[#D69A3F]/15"
              aria-label="Acercar grafo"
            >
              +
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-bold text-[#355870]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded border-2 border-[#D69A3F] bg-[#D69A3F]/30" />
            Seleccionado
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded border-2 border-[#2DC5F4] bg-[#2DC5F4]/25" />
            Prerrequisitos ({ancestorsSet.size})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-3 w-3 rounded border-2 border-[#1B9E5A] bg-[#1B9E5A]/25" />
            Desbloquea ({descendantsSet.size})
          </span>
        </div>
      </SketchCard>

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <SketchCard variant="principal" className="overflow-auto p-3">
          <svg
            width={Math.round(svgWidth * zoom)}
            height={Math.round(svgHeight * zoom)}
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            role="img"
            aria-label="Grafo acíclico dirigido de los 52 campos de Matemática y Física"
            className="block select-none"
          >
            <defs>
              <marker
                id="dag-arrow-muted"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#355870" opacity="0.4" />
              </marker>
              <marker
                id="dag-arrow-anc"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2DC5F4" />
              </marker>
              <marker
                id="dag-arrow-desc"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#1B9E5A" />
              </marker>
            </defs>

            {headers.map((h) => (
              <text
                key={`${h.label}-${h.x}-${h.y}`}
                x={h.x}
                y={h.y}
                fill="#123850"
                fontSize="12"
                fontWeight="800"
              >
                {h.label}
              </text>
            ))}

            {aristas.map(({ from, to, key }) => {
              const isAncEdge =
                (ancestorsSet.has(from.field.id) || from.field.id === selectedId) &&
                (ancestorsSet.has(to.field.id) || to.field.id === selectedId) &&
                to.field.id !== from.field.id &&
                (ancestorsSet.has(from.field.id) &&
                  (ancestorsSet.has(to.field.id) || to.field.id === selectedId));

              const isDescEdge =
                (from.field.id === selectedId || descendantsSet.has(from.field.id)) &&
                descendantsSet.has(to.field.id);

              const x1 = from.x + NODE_W;
              const y1 = from.y + NODE_H / 2;
              const x2 = to.x;
              const y2 = to.y + NODE_H / 2;
              const dx = Math.max(40, Math.abs(x2 - x1) * 0.45);
              const pathD = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

              const stroke = isAncEdge
                ? "#2DC5F4"
                : isDescEdge
                  ? "#1B9E5A"
                  : "#355870";
              const opacity = isAncEdge || isDescEdge ? 0.95 : 0.2;
              const strokeWidth = isAncEdge || isDescEdge ? 2.5 : 1.3;
              const markerEnd = isAncEdge
                ? "url(#dag-arrow-anc)"
                : isDescEdge
                  ? "url(#dag-arrow-desc)"
                  : "url(#dag-arrow-muted)";

              return (
                <path
                  key={key}
                  d={pathD}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  opacity={opacity}
                  markerEnd={markerEnd}
                />
              );
            })}

            {posiciones.map(({ field, x, y }) => {
              const isSelected = field.id === selectedId;
              const isAncestor = ancestorsSet.has(field.id);
              const isDescendant = descendantsSet.has(field.id);
              const isRelated = isSelected || isAncestor || isDescendant;
              const prog = fieldsProgress[field.id];
              const medallas = prog?.medallas ?? 0;
              const pal = obtenerPaletaCampo(field.id);

              let fill = pal.dagFill;
              let stroke = "#123850";
              let strokeWidth = 2;

              if (isSelected) {
                fill = pal.badgeBg;
                stroke = "#123850";
                strokeWidth = 3.5;
              } else if (isAncestor) {
                fill = pal.surfaceTint;
                stroke = "#2DC5F4";
                strokeWidth = 3;
              } else if (isDescendant) {
                fill = pal.surfaceTint;
                stroke = "#1B9E5A";
                strokeWidth = 3;
              }

              const textColor = "#123850";
              const subColor = "#355870";

              return (
                <g
                  key={field.id}
                  transform={`translate(${x}, ${y})`}
                  onClick={() => handleSeleccionar(field.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSeleccionar(field.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${field.id} ${field.nombreEs} (${pal.tonoNombre})`}
                  style={{
                    cursor: "pointer",
                    opacity: isRelated ? 1 : 0.5,
                  }}
                >
                  <rect
                    width={NODE_W}
                    height={NODE_H}
                    rx={12}
                    fill={fill}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                  />
                  <rect
                    x={2}
                    y={2}
                    width={7}
                    height={NODE_H - 4}
                    rx={4}
                    fill={pal.accent}
                  />
                  <text
                    x={15}
                    y={18}
                    fill={textColor}
                    fontSize="11"
                    fontWeight="900"
                    fontFamily="monospace"
                  >
                    {field.id}
                    {medallas > 0 ? ` ✓${medallas}` : ""}
                  </text>
                  <text
                    x={15}
                    y={36}
                    fill={subColor}
                    fontSize="11"
                    fontWeight="700"
                  >
                    {field.nombreEs.length > 19
                      ? `${field.nombreEs.slice(0, 18)}…`
                      : field.nombreEs}
                  </text>
                </g>
              );
            })}
          </svg>
        </SketchCard>

        <div
          style={{ backgroundColor: selPaleta.cardBg }}
          className="flex flex-col justify-between rounded-2xl border-[2.5px] border-[#123850] p-4 text-[#123850] shadow-[4px_4px_0px_#123850]"
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                style={{ backgroundColor: selPaleta.badgeBg }}
                className="rounded-lg border-2 border-[#123850] px-2.5 py-0.5 font-mono text-xs font-black text-[#123850]"
              >
                {sel.id}
              </span>
              <span className="text-xs font-bold text-[#355870]">
                {sel.disciplina === "matematica" ? "Matemática" : "Física"} · {sel.etapaTitulo}
              </span>
            </div>

            <div>
              <h3 className="text-lg font-black text-[#123850]">{sel.nombreEs}</h3>
              <p className="text-xs font-semibold text-[#355870]">{sel.nombreEn}</p>
              <span
                style={{ backgroundColor: selPaleta.surfaceTint }}
                className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-[#123850]/30 px-2 py-0.5 font-mono text-[10px] font-bold text-[#123850]"
              >
                <span
                  className="inline-block h-2 w-2 rounded-full border border-[#123850]"
                  style={{ backgroundColor: selPaleta.accent }}
                />
                {selPaleta.familiaNombre} · {selPaleta.tonoNombre}
              </span>
            </div>

            <div className="rounded-xl border-2 border-[#123850]/20 bg-[#FEFEFA] p-2.5 text-xs">
              <div className="flex items-center justify-between font-bold text-[#123850]">
                <span className="inline-flex items-center gap-1">
                  <IconoDoodle nombre="trofeo" size={14} />
                  Medallas: {selProgress?.medallas ?? 0}/3
                </span>
                <span className="font-mono text-[#355870]">
                  {selProgress?.nivelesCompletados.length ?? 0}/4 niveles
                </span>
              </div>
            </div>

            <div>
              <p className="mb-1.5 text-xs font-black uppercase tracking-wide text-[#355870]">
                Prerrequisitos directos ({selPrereqs.length})
              </p>
              {selPrereqs.length === 0 ? (
                <p className="text-xs text-[#355870]">Campo raíz sin prerrequisitos.</p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {selPrereqs.map((preId) => {
                    const pre = getFieldById(preId);
                    const prePal = obtenerPaletaCampo(preId);
                    return (
                      <button
                        key={preId}
                        type="button"
                        onClick={() => handleSeleccionar(preId)}
                        style={{ backgroundColor: prePal.surfaceTint }}
                        className="cursor-pointer rounded-lg border-2 border-[#2DC5F4] px-2 py-1 text-xs font-bold text-[#123850] transition-transform hover:-translate-y-0.5"
                      >
                        {preId} {pre ? `· ${pre.nombreEs}` : ""}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div>
              <p className="mb-1.5 text-xs font-black uppercase tracking-wide text-[#355870]">
                Desbloquea ({sel.desbloquea.length})
              </p>
              {sel.desbloquea.length === 0 ? (
                <p className="text-xs text-[#355870]">Campo terminal de frontera.</p>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {sel.desbloquea.map((nextId) => {
                    const next = getFieldById(nextId);
                    const nextPal = obtenerPaletaCampo(nextId);
                    return (
                      <button
                        key={nextId}
                        type="button"
                        onClick={() => handleSeleccionar(nextId)}
                        style={{ backgroundColor: nextPal.surfaceTint }}
                        className="cursor-pointer rounded-lg border-2 border-[#1B9E5A] px-2 py-1 text-xs font-bold text-[#123850] transition-transform hover:-translate-y-0.5"
                      >
                        {nextId} {next ? `· ${next.nombreEs}` : ""}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 border-t-2 border-dashed border-[#123850]/20 pt-4">
            <Link
              href={`/campo/${sel.slug}`}
              style={{ backgroundColor: selPaleta.badgeBg }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#123850] px-4 py-2.5 text-sm font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform hover:-translate-y-0.5"
            >
              <span>Abrir Campo y Laboratorio</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
