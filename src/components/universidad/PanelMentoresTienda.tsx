"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { IconoDoodle } from "@/components/sketch/IlustracionesDoodle";
import { RetratoPersonajeSVG } from "@/components/sketch/RetratosPersonajesSVG";
import { SketchCard } from "@/components/sketch/SketchCard";
import { CURRICULUM_FIELDS } from "@/data/fields";
import { CATALOGO_MENTORES, ERAS_HISTORICAS } from "@/lib/economia/mentores";
import {
  CATALOGO_TIENDA,
  TASA_PUMA_POR_GARRITA,
  type ActiveBooster,
  type ItemTiendaId,
} from "@/lib/economia/motorEconomia";
import { obtenerCampoHomologadoPorMateria } from "@/lib/fields/homologacion";
import { playChime, playPop, playToggle } from "@/lib/sonidosGlobal";

interface PanelMentoresTiendaProps {
  pumaPesos: number;
  garritasCristal: number;
  unlockedAvatars: string[];
  activeAvatarId: string;
  activeBoosters: ActiveBooster[];
  pistasGratis: number;
  onComprarItem: (itemId: ItemTiendaId) => { ok: boolean; mensaje: string };
  onDesbloquearMentor: (mentorId: string) => { ok: boolean; mensaje: string };
  onEquiparMentor: (mentorId: string) => void;
  onIniciarPracticaMentor: (mentorId: string) => void;
}

type FiltroEra =
  | "todos"
  | "fundamentales"
  | "desbloqueados"
  | "1"
  | "2"
  | "3"
  | "4"
  | "5"
  | "6";

const POR_PAGINA = 18;

export function PanelMentoresTienda({
  pumaPesos,
  garritasCristal,
  unlockedAvatars,
  activeAvatarId,
  activeBoosters,
  pistasGratis,
  onComprarItem,
  onDesbloquearMentor,
  onEquiparMentor,
  onIniciarPracticaMentor,
}: PanelMentoresTiendaProps) {
  const [mensajeEstado, setMensajeEstado] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [filtroEra, setFiltroEra] = useState<FiltroEra>("todos");
  const [filtroCampo, setFiltroCampo] = useState<string>("todos");
  const [pagina, setPagina] = useState(1);
  const [fichasAbiertas, setFichasAbiertas] = useState<Record<string, boolean>>({});

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return CATALOGO_MENTORES.filter((m) => {
      if (filtroEra === "fundamentales" && !m.esFundamentalMateria) return false;
      if (filtroEra === "desbloqueados" && !unlockedAvatars.includes(m.id)) return false;
      if (["1", "2", "3", "4", "5", "6"].includes(filtroEra) && String(m.eraId) !== filtroEra) {
        return false;
      }
      if (filtroCampo !== "todos") {
        const campoHom = obtenerCampoHomologadoPorMateria(m.materiaDominanteId);
        if (campoHom.fieldId !== filtroCampo) return false;
      }
      if (q) {
        const campoHom = obtenerCampoHomologadoPorMateria(m.materiaDominanteId);
        const coincide =
          m.nombre.toLowerCase().includes(q) ||
          m.epoca.toLowerCase().includes(q) ||
          m.aportacion.toLowerCase().includes(q) ||
          campoHom.etiqueta.toLowerCase().includes(q) ||
          String(m.numero) === q;
        if (!coincide) return false;
      }
      return true;
    });
  }, [busqueda, filtroEra, filtroCampo, unlockedAvatars]);

  const totalPaginas = Math.max(1, Math.ceil(filtrados.length / POR_PAGINA));
  const paginaSegura = Math.min(pagina, totalPaginas);
  const paginaItems = useMemo(() => {
    const inicio = (paginaSegura - 1) * POR_PAGINA;
    return filtrados.slice(inicio, inicio + POR_PAGINA);
  }, [filtrados, paginaSegura]);

  return (
    <div className="space-y-6">
      {/* Bóveda y Tienda Dual */}
      <SketchCard variant="principal" className="nota-cinta space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="inline-flex items-center gap-2 text-lg font-black text-[#123850]">
              <IconoDoodle nombre="tienda" size={18} />
              <span>Tienda y Bóveda Dual</span>
            </h2>
            <p className="font-mono text-xs font-bold text-[#123850]/70">
              Referencia oficial: 1 Garrita de Cristal = {TASA_PUMA_POR_GARRITA} Puma Pesos · Vales de pista: {pistasGratis}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#D69A3F]/25 px-3 py-1 font-mono text-xs font-black text-[#123850]">
              <IconoDoodle nombre="puma-peso" size={15} />
              <span>{pumaPesos} Puma Pesos</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1 font-mono text-xs font-black text-[#123850]">
              <IconoDoodle nombre="garrita-cristal" size={15} />
              <span>{garritasCristal} Garritas</span>
            </span>
          </div>
        </div>

        {activeBoosters.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-[#123850]/40 bg-[#D69A3F]/15 px-3 py-2">
            <span className="font-mono text-xs font-black text-[#123850]">Impulsos activos:</span>
            {activeBoosters.map((b) => (
              <span
                key={b.id}
                className="inline-flex items-center gap-1 rounded-lg border border-[#123850] bg-[#FEFEFA] px-2 py-0.5 font-mono text-[11px] font-black text-[#123850]"
              >
                <IconoDoodle nombre="rayo" size={12} />
                <span>{b.etiqueta}</span>
              </span>
            ))}
          </div>
        )}

        {mensajeEstado && (
          <div className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 font-mono text-xs font-black text-[#123850]">
            {mensajeEstado}
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CATALOGO_TIENDA.map((item) => {
            const esGarrita = item.moneda === "garritas";
            const puedePagar = esGarrita ? garritasCristal >= item.costo : pumaPesos >= item.costo;
            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-4 shadow-[3px_3px_0px_#123850]"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-[#123850]">{item.nombre}</h3>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#123850] bg-[#D69A3F]/20 px-2 py-0.5 font-mono text-[11px] font-black text-[#123850]">
                      <IconoDoodle
                        nombre={esGarrita ? "garrita-cristal" : "puma-peso"}
                        size={12}
                      />
                      <span>{item.costo}</span>
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[#123850]/75">{item.descripcion}</p>
                </div>

                <button
                  type="button"
                  disabled={!puedePagar}
                  onClick={() => {
                    const res = onComprarItem(item.id);
                    if (res.ok) playChime();
                    else playToggle(false);
                    setMensajeEstado(res.mensaje);
                  }}
                  className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-1.5 font-mono text-xs font-black text-[#123850] shadow-[2px_2px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {esGarrita ? "Activar con Garritas" : "Comprar"}
                </button>
              </div>
            );
          })}
        </div>
      </SketchCard>

      {/* Enciclopedia de 138 Personajes Históricos + Mascota Base */}
      <SketchCard variant="principal" className="space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="inline-flex items-center gap-2 text-lg font-black text-[#123850]">
              <IconoDoodle nombre="mentor" size={18} />
              <span>Avatares Históricos y Fichas de Referencia ({filtrados.length})</span>
            </h2>
            <p className="font-mono text-xs font-bold text-[#123850]/70">
              138 científicos y matemáticos de 6 eras históricas con ficha de referencia y enlace directo a los 52 Campos.
            </p>
          </div>

          <span className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1 font-mono text-xs font-black text-[#123850]">
            Desbloqueados: {unlockedAvatars.length}/{CATALOGO_MENTORES.length}
          </span>
        </div>

        {/* Filtros limpios */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <input
            type="search"
            aria-label="Buscar personaje histórico"
            value={busqueda}
            onChange={(e) => {
              setBusqueda(e.target.value);
              setPagina(1);
            }}
            placeholder="Buscar nombre, época, campo o #…"
            className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 font-mono text-xs font-bold text-[#123850]"
          />

          <select
            aria-label="Filtrar por era o categoría"
            value={filtroEra}
            onChange={(e) => {
              setFiltroEra(e.target.value as FiltroEra);
              setPagina(1);
            }}
            className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 font-mono text-xs font-black text-[#123850]"
          >
            <option value="todos">Todos (138 personajes + mascota)</option>
            <option value="fundamentales">Acompañantes Fundamentales</option>
            <option value="desbloqueados">Solo desbloqueados</option>
            {(["1", "2", "3", "4", "5", "6"] as const).map((eraKey) => (
              <option key={eraKey} value={eraKey}>
                {ERAS_HISTORICAS[Number(eraKey) as 1 | 2 | 3 | 4 | 5 | 6]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por campo"
            value={filtroCampo}
            onChange={(e) => {
              setFiltroCampo(e.target.value);
              setPagina(1);
            }}
            className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 font-mono text-xs font-black text-[#123850]"
          >
            <option value="todos">Todos los 52 campos</option>
            {CURRICULUM_FIELDS.map((campo) => (
              <option key={campo.id} value={campo.id}>
                {campo.id} · {campo.nombreEs}
              </option>
            ))}
          </select>
        </div>

        {/* Cuadrícula paginada */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paginaItems.map((mentor) => {
            const desbloqueado = unlockedAvatars.includes(mentor.id);
            const equipado = activeAvatarId === mentor.id;
            const campoRef = obtenerCampoHomologadoPorMateria(mentor.materiaDominanteId);
            const bonoPct = Math.round(mentor.bonoPracticaXP * 100);
            const fichaAbierta = Boolean(fichasAbiertas[mentor.id]);

            return (
              <SketchCard
                key={mentor.id}
                variant={equipado ? "principal" : "subtarjeta"}
                className="flex flex-col justify-between gap-3 p-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 rounded-full border-2 border-[#123850] bg-[#FEFEFA] p-0.5 shadow-[2px_2px_0px_#123850]">
                      <RetratoPersonajeSVG mentor={mentor} size={46} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {mentor.numero > 0 && (
                          <span className="rounded border border-[#123850] bg-[#FEFEFA] px-1.5 py-0.5 font-mono text-[10px] font-black text-[#123850]">
                            #{mentor.numero}
                          </span>
                        )}
                        {mentor.esFundamentalMateria && (
                          <span className="rounded border border-[#123850] bg-[#D69A3F] px-1.5 py-0.5 font-mono text-[10px] font-black text-[#123850]">
                            Fundamental · {campoRef.etiqueta}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 truncate text-sm font-black text-[#123850]">
                        {mentor.nombre}
                      </h3>
                      <p className="font-mono text-[11px] font-bold text-[#123850]/75">
                        {mentor.epoca}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs font-medium text-[#123850]/85">{mentor.aportacion}</p>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/campo/${campoRef.slug}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#123850] bg-[#2DC5F4]/20 px-2.5 py-1 font-mono text-[10px] font-black text-[#123850] hover:bg-[#2DC5F4]/35"
                    >
                      <span>
                        {campoRef.fieldId} · {campoRef.etiqueta}
                      </span>
                      <span>→</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        playPop();
                        setFichasAbiertas((prev) => ({
                          ...prev,
                          [mentor.id]: !prev[mentor.id],
                        }));
                      }}
                      aria-expanded={fichaAbierta}
                      className="cursor-pointer rounded-lg border border-[#123850]/40 bg-[#FEFEFA] px-2.5 py-1 font-mono text-[10px] font-black text-[#123850] hover:bg-[#D69A3F]/20"
                    >
                      {fichaAbierta ? "Ocultar ficha de referencia" : "Ficha de referencia"}
                    </button>
                  </div>

                  {fichaAbierta && (
                      <div className="mt-2 space-y-1 rounded-xl border-2 border-dashed border-[#123850]/40 bg-[#FEFEFA] p-2.5 text-[11px] text-[#123850]">
                        <p>
                          <strong>Periodo:</strong> {mentor.fichaReferencia.periodoHistorico}
                        </p>
                        <p>
                          <strong>Era:</strong> {mentor.fichaReferencia.eraHistorica}
                        </p>
                        <p>
                          <strong>Aportación:</strong> {mentor.fichaReferencia.aportacionClave}
                        </p>
                        <p>
                          <strong>Rol:</strong> {mentor.fichaReferencia.rolEnPlataforma}
                        </p>
                      </div>
                    )}
                  </div>

                {desbloqueado ? (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={equipado}
                      onClick={() => {
                        playPop();
                        onEquiparMentor(mentor.id);
                        setMensajeEstado(`Avatar activo: ${mentor.nombre}.`);
                      }}
                      className={`cursor-pointer rounded-xl border-2 border-[#123850] px-2.5 py-1.5 font-mono text-[11px] font-black ${
                        equipado
                          ? "bg-[#123850] text-[#FEFEFA]"
                          : "bg-[#FEFEFA] text-[#123850] hover:bg-[#D69A3F]/20"
                      }`}
                    >
                      {equipado ? "Equipado ✓" : "Equipar"}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playPop();
                        onIniciarPracticaMentor(mentor.id);
                      }}
                      className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-2.5 py-1.5 font-mono text-[11px] font-black text-[#123850] shadow-[2px_2px_0px_#123850]"
                    >
                      Práctica +{bonoPct}%
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={garritasCristal < mentor.costoGarritas}
                    onClick={() => {
                      const res = onDesbloquearMentor(mentor.id);
                      if (res.ok) playChime();
                      else playToggle(false);
                      setMensajeEstado(res.mensaje);
                    }}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-2 font-mono text-xs font-black text-[#123850] shadow-[2px_2px_0px_#123850] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <IconoDoodle nombre="garrita-cristal" size={13} />
                    <span>Desbloquear ({mentor.costoGarritas} Garritas)</span>
                  </button>
                )}
              </SketchCard>
            );
          })}
        </div>

        {/* Paginación */}
        {totalPaginas > 1 && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-[#123850]/25 pt-4">
            <button
              type="button"
              disabled={paginaSegura <= 1}
              onClick={() => {
                playPop();
                setPagina((p) => Math.max(1, p - 1));
              }}
              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1 font-mono text-xs font-black text-[#123850] disabled:cursor-not-allowed disabled:opacity-45"
            >
              ← Anterior
            </button>

            <span className="font-mono text-xs font-black text-[#123850]">
              Página {paginaSegura} de {totalPaginas}
            </span>

            <button
              type="button"
              disabled={paginaSegura >= totalPaginas}
              onClick={() => {
                playPop();
                setPagina((p) => Math.min(totalPaginas, p + 1));
              }}
              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1 font-mono text-xs font-black text-[#123850] disabled:cursor-not-allowed disabled:opacity-45"
            >
              Siguiente →
            </button>
          </div>
        )}
      </SketchCard>
    </div>
  );
}
