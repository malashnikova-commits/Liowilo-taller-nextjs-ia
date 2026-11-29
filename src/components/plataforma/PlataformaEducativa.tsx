"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import { DialCirculoUnitario } from "@/components/evaluacion/DialCirculoUnitario";
import { DoodleDivider } from "@/components/sketch/DoodleDivider";
import { FondoTematico } from "@/components/sketch/FondoTematico";
import {
  AvatarIlustrado,
  EscenaApartado,
  IconoDoodle,
  InsigniaBloque,
} from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import { UnitCircleBadge } from "@/components/sketch/UnitCircleBadge";
import { HubMaterias } from "@/components/universidad/HubMaterias";
import { VistaBloqueMateria } from "@/components/universidad/VistaBloqueMateria";
import { TarjetaAlumno } from "@/components/TarjetaAlumno";
import type { Alumno } from "@/lib/alumno-tipos";
import {
  asegurarProgresoUniversitario,
  crearProgresoDesdeCero,
  type EntregaAlumno,
  type ProgresoUsuario,
} from "@/lib/auth";
import type { DescriptorNodo } from "@/lib/curriculum/generadorNodos";
import {
  CONFIG_TUTOR_VACIA,
  type ConfigCurricularTutor,
  type MateriaId,
  type NivelBloque,
} from "@/lib/curriculum/types";
import {
  aplicarResultadoEnDinamicas,
  type ConceptoDebil,
  crearDinamicasDesdeCero,
  reclamarCofreTema,
  registrarActividadDiaria,
  type TareaSecundariaPersonalizada,
} from "@/lib/progreso/dinamicas";
import type { ResultadoIntentoNodo } from "@/lib/progreso/reglasMedallas";
import { playChime, playPop, playToggle } from "@/lib/sonidosGlobal";
import {
  cargarConfigCurricularLocal,
  cargarProgresoLocal,
  exportarRespaldoJSON,
  guardarAdjuntoIDB,
  guardarConfigCurricularLocal,
  guardarEntregaLocal,
  guardarRespaldoEnCarpetaDispositivo,
  guardarTrabajoLocal,
  importarRespaldoJSON,
  listarEntregasLocales,
  listarTrabajosLocales,
  type TrabajoPublicado,
} from "@/lib/storage/localDB";
import {
  esEntornoLocalNavegador,
  probarEstadoBanco,
  subirArchivoBanco,
} from "@/lib/storage/powershellBridge";
import { useAutoSave } from "@/lib/storage/useAutoSave";

type TabPlataforma = "campus" | "aula" | "muro";

export function PlataformaEducativa({ alumnos }: { alumnos: Alumno[] }) {
  const { usuario, setEstadoGuardado } = useAuth();

  const [tab, setTab] = useState<TabPlataforma>("campus");
  const [progreso, setProgreso] = useState<ProgresoUsuario | null>(null);
  const [trabajos, setTrabajos] = useState<TrabajoPublicado[]>([]);
  const [entregasGlobales, setEntregasGlobales] = useState<EntregaAlumno[]>([]);

  // Campus universitario 12×6
  const [materiaSeleccionada, setMateriaSeleccionada] = useState<MateriaId | null>(null);
  const [bloqueSeleccionado, setBloqueSeleccionado] = useState<NivelBloque>(1);
  const [abrirDirectoPendiente, setAbrirDirectoPendiente] = useState(false);
  const [configTutor, setConfigTutor] = useState<ConfigCurricularTutor>(CONFIG_TUTOR_VACIA);
  const [tareasPersonalizadas, setTareasPersonalizadas] = useState<TareaSecundariaPersonalizada[]>(
    []
  );

  // Ajustes híbridos / PowerShell (contraídos por defecto)
  const [ajustesAbiertos, setAjustesAbiertos] = useState(false);
  const [esEntornoLocal, setEsEntornoLocal] = useState(false);
  const [usarBancoPS, setUsarBancoPS] = useState(false);
  const [tokenPS, setTokenPS] = useState("");
  const [estadoPS, setEstadoPS] = useState<string | null>(null);

  // Formularios Tutor contraíbles
  const [mostrarFormTrabajo, setMostrarFormTrabajo] = useState(false);
  const [tituloTrabajo, setTituloTrabajo] = useState("");
  const [descTrabajo, setDescTrabajo] = useState("");
  const [fechaTrabajo, setFechaTrabajo] = useState("");
  const [pondTrabajo, setPondTrabajo] = useState(25);
  const [carpetaTrabajo, setCarpetaTrabajo] = useState("Lecturas Base");
  const [archivoApoyo, setArchivoApoyo] = useState<File | null>(null);

  // Entrega de alumno por trabajo
  const [comentariosEntrega, setComentariosEntrega] = useState<Record<string, string>>({});
  const [archivosEntrega, setArchivosEntrega] = useState<Record<string, File | null>>({});

  // Calificación de Tutor en el Dial
  const [entregaEnRevision, setEntregaEnRevision] = useState<string | null>(null);
  const [notaDial, setNotaDial] = useState<number>(80);
  const [retroInput, setRetroInput] = useState<string>("");

  // Buscador del Muro
  const [busquedaMuro, setBusquedaMuro] = useState("");

  const importRef = useRef<HTMLInputElement | null>(null);

  // Detección automática de entorno local vs enlace público
  useEffect(() => {
    const local = esEntornoLocalNavegador();
    setEsEntornoLocal(local);
    if (!local) setUsarBancoPS(false);
    const cfg = cargarConfigCurricularLocal();
    setConfigTutor(cfg.configTutor);
    setTareasPersonalizadas(cfg.tareasPersonalizadas);
  }, []);

  // Hidratación desde IndexedDB / localStorage aislada por userId
  useEffect(() => {
    if (!usuario) return;
    let cancelado = false;

    const cargar = async () => {
      const [prog, trabs, ents] = await Promise.all([
        cargarProgresoLocal(usuario.userId),
        listarTrabajosLocales(),
        listarEntregasLocales(),
      ]);
      if (cancelado) return;

      const base = asegurarProgresoUniversitario(prog ?? crearProgresoDesdeCero(usuario.userId));
      const hoy = new Date().toISOString().slice(0, 10);
      setProgreso({
        ...base,
        dinamicas: registrarActividadDiaria(base.dinamicas ?? crearDinamicasDesdeCero(), hoy),
      });
      setTrabajos(trabs);
      setEntregasGlobales(ents);
      setFechaTrabajo(hoy);
    };

    void cargar();
    return () => {
      cancelado = true;
    };
  }, [usuario]);

  useAutoSave({
    progreso,
    habilitado: Boolean(usuario && progreso),
    usarBancoPowerShell: usarBancoPS,
    tokenPowerShell: tokenPS,
    onEstadoCambio: setEstadoGuardado,
  });

  const alumnosFiltrados = useMemo(() => {
    const q = busquedaMuro.trim().toLowerCase();
    if (!q) return alumnos;
    return alumnos.filter(
      (a) => a.nombre.toLowerCase().includes(q) || a.usuario.toLowerCase().includes(q)
    );
  }, [alumnos, busquedaMuro]);

  if (!usuario || !progreso) {
    return null;
  }

  const esTutor = usuario.rol === "tutor";

  const publicarTrabajo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tituloTrabajo.trim()) return;

    let adjuntoId: string | undefined;
    let nombreAdjunto: string | undefined;
    if (archivoApoyo) {
      adjuntoId = `apoyo-${Date.now()}`;
      nombreAdjunto = archivoApoyo.name;
      await guardarAdjuntoIDB({
        id: adjuntoId,
        userId: usuario.userId,
        nombre: archivoApoyo.name,
        mimeType: archivoApoyo.type || "application/octet-stream",
        size: archivoApoyo.size,
        blob: archivoApoyo,
        createdAt: new Date().toISOString(),
      });
    }

    const nuevo: TrabajoPublicado = {
      id: `trab-${Date.now()}`,
      titulo: tituloTrabajo.trim(),
      descripcion: descTrabajo.trim(),
      fechaLimite: fechaTrabajo || new Date().toISOString().slice(0, 10),
      ponderacion: pondTrabajo,
      carpetaFuentes: carpetaTrabajo.trim() || "General",
      adjuntoId,
      nombreAdjunto,
      createdAt: new Date().toISOString(),
    };

    await guardarTrabajoLocal(nuevo);
    setTrabajos((prev) => [nuevo, ...prev]);
    setTituloTrabajo("");
    setDescTrabajo("");
    setArchivoApoyo(null);
    setMostrarFormTrabajo(false);
    playChime();
  };

  const enviarEntregaAlumno = async (trabajoId: string) => {
    const comentario = (comentariosEntrega[trabajoId] ?? "").trim();
    const archivo = archivosEntrega[trabajoId] ?? null;
    if (!comentario && !archivo) return;

    let adjuntoId: string | undefined;
    let nombreAdjunto: string | undefined;

    if (archivo) {
      adjuntoId = `ent-adj-${Date.now()}`;
      nombreAdjunto = archivo.name;
      await guardarAdjuntoIDB({
        id: adjuntoId,
        userId: usuario.userId,
        nombre: archivo.name,
        mimeType: archivo.type || "application/octet-stream",
        size: archivo.size,
        blob: archivo,
        createdAt: new Date().toISOString(),
      });

      if (usarBancoPS && tokenPS.trim() && esEntornoLocal) {
        const buf = await archivo.arrayBuffer();
        const b64 = btoa(String.fromCharCode(...new Uint8Array(buf)));
        await subirArchivoBanco(
          tokenPS.trim(),
          { userId: usuario.userId, nombre: archivo.name },
          b64
        );
      }
    }

    const nuevaEntrega: EntregaAlumno = {
      id: `ent-${usuario.userId}-${trabajoId}`,
      trabajoId,
      userId: usuario.userId,
      aliasAlumno: usuario.alias,
      comentario,
      adjuntoId,
      nombreAdjunto,
      calificacionPorcentaje: null,
      updatedAt: new Date().toISOString(),
    };

    await guardarEntregaLocal(nuevaEntrega);
    setEntregasGlobales((prev) => {
      const sinPrevia = prev.filter((e) => e.id !== nuevaEntrega.id);
      return [nuevaEntrega, ...sinPrevia];
    });

    setProgreso((prev) => {
      if (!prev) return prev;
      const sinPrevia = prev.entregas.filter((e) => e.id !== nuevaEntrega.id);
      return {
        ...prev,
        entregas: [nuevaEntrega, ...sinPrevia],
        updatedAt: new Date().toISOString(),
      };
    });

    playChime();
  };

  const guardarCalificacionTutor = async (entrega: EntregaAlumno) => {
    const actualizada: EntregaAlumno = {
      ...entrega,
      calificacionPorcentaje: notaDial,
      retroalimentacion: retroInput.trim(),
      updatedAt: new Date().toISOString(),
    };

    await guardarEntregaLocal(actualizada);
    setEntregasGlobales((prev) => prev.map((e) => (e.id === actualizada.id ? actualizada : e)));

    // Sincronizar también en el progreso del alumno evaluado
    const progAlumno = await cargarProgresoLocal(entrega.userId);
    if (progAlumno) {
      const entregasAct = progAlumno.entregas.map((e) =>
        e.id === actualizada.id ? actualizada : e
      );
      const evaluadas = entregasAct.filter((e) => e.calificacionPorcentaje !== null);
      const promedioPct =
        evaluadas.length > 0
          ? evaluadas.reduce((acc, e) => acc + (e.calificacionPorcentaje ?? 0), 0) /
            evaluadas.length
          : 0;

      const nuevoProg: ProgresoUsuario = {
        ...progAlumno,
        entregas: entregasAct,
        anguloGrados: Math.round((promedioPct / 100) * 360),
        xp: Math.max(progAlumno.xp, Math.round(promedioPct * 3)),
        updatedAt: new Date().toISOString(),
      };
      if (entrega.userId === usuario.userId) {
        setProgreso(nuevoProg);
      } else {
        const { guardarProgresoLocal } = await import("@/lib/storage/localDB");
        await guardarProgresoLocal(nuevoProg);
      }
    }

    setEntregaEnRevision(null);
    playChime();
  };

  const nodosUni = progreso.nodosUniversitarios ?? {};
  const dinamicasUni = progreso.dinamicas ?? crearDinamicasDesdeCero();
  const totalMedallasGlobales = Object.values(nodosUni).reduce((acc, r) => acc + r.medallas, 0);
  const totalNodosUniCompletados = Object.values(nodosUni).filter((r) => r.medallas > 0).length;

  const actualizarConfigTutor = (nueva: ConfigCurricularTutor) => {
    setConfigTutor(nueva);
    guardarConfigCurricularLocal({
      configTutor: nueva,
      tareasPersonalizadas,
      updatedAt: new Date().toISOString(),
    });
  };

  const agregarTareaPersonalizada = (tarea: TareaSecundariaPersonalizada) => {
    const siguientes = [...tareasPersonalizadas, tarea];
    setTareasPersonalizadas(siguientes);
    guardarConfigCurricularLocal({
      configTutor,
      tareasPersonalizadas: siguientes,
      updatedAt: new Date().toISOString(),
    });
  };

  const manejarResultadoNodo = (
    resultado: ResultadoIntentoNodo,
    nodo: DescriptorNodo,
    conceptosFallados: ConceptoDebil[] = [],
    conceptosDominados: string[] = []
  ) => {
    setProgreso((prev) => {
      if (!prev) return prev;
      const actual = asegurarProgresoUniversitario(prev);
      const mapaNuevo = {
        ...(actual.nodosUniversitarios ?? {}),
        [nodo.id]: resultado.nuevoRegistro,
      };
      const nuevasDinamicas = aplicarResultadoEnDinamicas(
        actual.dinamicas ?? crearDinamicasDesdeCero(),
        resultado,
        nodo,
        conceptosFallados,
        conceptosDominados
      );
      const completadosLista =
        resultado.aprobado && !actual.nodosCompletados.includes(nodo.id)
          ? [...actual.nodosCompletados, nodo.id]
          : actual.nodosCompletados;

      return {
        ...actual,
        xp: actual.xp + resultado.xpGanado,
        nodosCompletados: completadosLista,
        nodosUniversitarios: mapaNuevo,
        dinamicas: nuevasDinamicas,
        ultimaMateriaId: nodo.materiaId,
        ultimoBloquePorMateria: {
          ...(actual.ultimoBloquePorMateria ?? {}),
          [nodo.materiaId]: nodo.nivelBloque as NivelBloque,
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const manejarReclamarCofre = (claveTema: string) => {
    setProgreso((prev) => {
      if (!prev) return prev;
      const actual = asegurarProgresoUniversitario(prev);
      const res = reclamarCofreTema(actual.dinamicas ?? crearDinamicasDesdeCero(), claveTema);
      if (!res.reclamadoAhora) return prev;
      playChime();
      return {
        ...actual,
        xp: actual.xp + res.xpExtra,
        dinamicas: res.dinamicas,
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const alternarPracticaInfinita = () => {
    setProgreso((prev) => {
      if (!prev) return prev;
      const actual = asegurarProgresoUniversitario(prev);
      const din = actual.dinamicas ?? crearDinamicasDesdeCero();
      return {
        ...actual,
        dinamicas: {
          ...din,
          modoPracticaInfinita: !din.modoPracticaInfinita,
        },
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const apartadoFondo =
    tab === "campus" ? (materiaSeleccionada ? "materia" : "campus") : tab;

  return (
    <div className="relative mx-auto max-w-6xl space-y-6 px-4 py-8 sm:py-10">
      <FondoTematico apartado={apartadoFondo} materiaId={materiaSeleccionada} />

      {/* Cabecera única limpia con métricas del usuario */}
      <SketchCard variant="principal" className="relative z-10 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <UnitCircleBadge
              grados={progreso.anguloGrados}
              size={54}
              label={`${Math.round((progreso.anguloGrados / 360) * 100)}%`}
            />
            <AvatarIlustrado avatar={usuario.avatar} size={46} alt={usuario.alias} />
            <div>
              <h1 className="text-xl font-black text-[#123850] sm:text-2xl">{usuario.alias}</h1>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#123850]/70">
                <span>
                  {progreso.xp} XP · {totalNodosUniCompletados} nodos · {totalMedallasGlobales}
                </span>
                <IconoDoodle nombre="estrella" size={13} />
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              const sig = !ajustesAbiertos;
              playToggle(sig);
              setAjustesAbiertos(sig);
            }}
            aria-expanded={ajustesAbiertos}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3.5 py-1.5 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <IconoDoodle nombre="ajustes" size={14} />
            <span>Ajustes</span>
          </button>
        </div>

        {/* Panel contraíble de Ajustes (Híbrido: JSON, Carpeta Dispositivo, Banco PowerShell) */}
        {ajustesAbiertos && (
          <div className="mt-5 space-y-4 border-t-2 border-dashed border-[#123850]/30 pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  playPop();
                  exportarRespaldoJSON({ progreso, trabajos, entregasGlobales });
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 font-mono text-xs font-black shadow-[3px_3px_0px_#123850]"
              >
                <IconoDoodle nombre="descargar" size={13} />
                <span>Exportar .json</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playPop();
                  importRef.current?.click();
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 font-mono text-xs font-black shadow-[3px_3px_0px_#123850]"
              >
                <IconoDoodle nombre="subir" size={13} />
                <span>Importar .json</span>
              </button>
              <input
                ref={importRef}
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const data = await importarRespaldoJSON<{ progreso?: ProgresoUsuario }>(file);
                  if (data?.progreso) {
                    setProgreso({ ...data.progreso, userId: usuario.userId });
                    playChime();
                  }
                  e.target.value = "";
                }}
              />

              <button
                type="button"
                onClick={async () => {
                  const res = await guardarRespaldoEnCarpetaDispositivo({
                    progreso,
                    trabajos,
                  });
                  setEstadoPS(res.mensaje);
                  playToggle(res.ok);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-1.5 font-mono text-xs font-black shadow-[3px_3px_0px_#123850]"
              >
                <IconoDoodle nombre="carpeta" size={13} />
                <span>Guardar en carpeta</span>
              </button>
            </div>

            {/* Puente PowerShell 127.0.0.1:4780 (solo en localhost) */}
            {esEntornoLocal ? (
              <div className="flex flex-wrap items-center gap-2 rounded-2xl border-2 border-dashed border-[#123850]/30 p-3">
                <button
                  type="button"
                  onClick={() => {
                    const sig = !usarBancoPS;
                    playToggle(sig);
                    setUsarBancoPS(sig);
                  }}
                  aria-pressed={usarBancoPS}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#123850] px-3 py-1 font-mono text-xs font-black ${
                    usarBancoPS ? "bg-[#D69A3F]" : "bg-[#FEFEFA]"
                  }`}
                >
                  <InsigniaBloque nivel={usarBancoPS ? 2 : 1} size={12} />
                  <span>
                    {usarBancoPS ? "Banco Local PowerShell ON" : "Banco Local PowerShell OFF"}
                  </span>
                </button>

                <input
                  type="password"
                  value={tokenPS}
                  onChange={(e) => setTokenPS(e.target.value)}
                  placeholder="X-Local-Token…"
                  className="flex-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1 font-mono text-xs font-bold"
                />

                <button
                  type="button"
                  onClick={async () => {
                    const r = await probarEstadoBanco(tokenPS.trim());
                    setEstadoPS(
                      r.disponible && !r.error
                        ? "Conectado a 127.0.0.1:4780"
                        : `Sin conexión (${r.error ?? "usa IndexedDB"})`
                    );
                  }}
                  className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#123850] px-3 py-1 font-mono text-xs font-black text-[#FEFEFA]"
                >
                  Probar
                </button>

                {estadoPS && (
                  <span className="font-mono text-xs font-bold text-[#123850]/70">{estadoPS}</span>
                )}
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-dashed border-[#123850]/30 bg-[#D69A3F]/20 px-3 py-2 font-mono text-xs font-bold text-[#123850]">
                <IconoDoodle nombre="candado" size={13} />
                <span>Banco PowerShell solo activo en localhost · Operando con nube / navegador</span>
              </div>
            )}
          </div>
        )}
      </SketchCard>

      {/* Navegación de foco único */}
      <nav aria-label="Secciones de la plataforma" className="relative z-10 flex flex-wrap gap-2.5">
        {(
          [
            { id: "campus", label: "Campus (18 Materias)", icono: "campus" },
            { id: "aula", label: "Aula y Trabajos", icono: "aula" },
            { id: "muro", label: "Muro del Taller", icono: "muro" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              playPop();
              setTab(item.id);
            }}
            aria-pressed={tab === item.id}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border-2 border-[#123850] px-4 py-2 font-mono text-xs font-black shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none ${
              tab === item.id ? "bg-[#D69A3F] text-[#123850]" : "bg-[#FEFEFA] text-[#123850]"
            }`}
          >
            <IconoDoodle nombre={item.icono} size={15} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* FOCO 1: AULA Y TRABAJOS */}
      {tab === "aula" && (
        <div className="relative z-10 space-y-5">
          <SketchCard className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="flex items-center gap-4">
              <EscenaApartado tipo="aula" />
              <div>
                <h2 className="text-base font-black text-[#123850] sm:text-lg">
                  Aula de Trabajos y Entregas
                </h2>
                <p className="font-mono text-xs font-bold text-[#123850]/70">
                  {trabajos.length} trabajos publicados · {entregasGlobales.length} entregas
                </p>
              </div>
            </div>
            {esTutor && (
              <button
                type="button"
                onClick={() => {
                  const sig = !mostrarFormTrabajo;
                  playToggle(sig);
                  setMostrarFormTrabajo(sig);
                }}
                aria-expanded={mostrarFormTrabajo}
                className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-4 py-2 font-mono text-xs font-black shadow-[3px_3px_0px_#123850]"
              >
                {mostrarFormTrabajo ? "Cerrar ✕" : "+ Publicar trabajo"}
              </button>
            )}
          </SketchCard>

          {esTutor && (
            <div className="space-y-4">

              {mostrarFormTrabajo && (
                <SketchCard className="p-5">
                  <form onSubmit={publicarTrabajo} className="space-y-3">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                      <input
                        type="text"
                        required
                        placeholder="Título del trabajo…"
                        value={tituloTrabajo}
                        onChange={(e) => setTituloTrabajo(e.target.value)}
                        className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 text-sm font-bold sm:col-span-2"
                      />
                      <input
                        type="date"
                        value={fechaTrabajo}
                        onChange={(e) => setFechaTrabajo(e.target.value)}
                        className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 font-mono text-xs font-bold"
                      />
                      <input
                        type="number"
                        min={5}
                        max={100}
                        value={pondTrabajo}
                        onChange={(e) => setPondTrabajo(Number(e.target.value) || 25)}
                        className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 font-mono text-xs font-bold"
                      />
                    </div>

                    <textarea
                      rows={2}
                      placeholder="Descripción e instrucciones…"
                      value={descTrabajo}
                      onChange={(e) => setDescTrabajo(e.target.value)}
                      className="w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-sm font-bold"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <input
                        type="text"
                        value={carpetaTrabajo}
                        onChange={(e) => setCarpetaTrabajo(e.target.value)}
                        placeholder="Carpeta de fuentes"
                        className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 text-xs font-bold"
                      />
                      <input
                        type="file"
                        onChange={(e) => setArchivoApoyo(e.target.files?.[0] ?? null)}
                        className="font-mono text-xs font-bold"
                      />
                      <button
                        type="submit"
                        className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-5 py-1.5 font-mono text-xs font-black shadow-[3px_3px_0px_#123850]"
                      >
                        Guardar
                      </button>
                    </div>
                  </form>
                </SketchCard>
              )}

              {/* Acordeón de entregas para calificar con DialCirculoUnitario */}
              <SketchCard
                collapsible
                title={`Entregas recibidas (${entregasGlobales.length})`}
              >
                {entregasGlobales.length === 0 ? (
                  <p className="font-mono text-xs font-bold text-[#123850]/70">
                    Sin entregas enviadas todavía.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {entregasGlobales.map((ent) => {
                      const enEdicion = entregaEnRevision === ent.id;
                      return (
                        <div
                          key={ent.id}
                          className="rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                              <p className="text-sm font-black">{ent.aliasAlumno}</p>
                              <p className="text-xs font-medium text-[#123850]/70">
                                {ent.comentario} {ent.nombreAdjunto ? `· ${ent.nombreAdjunto}` : ""}
                              </p>
                            </div>

                            <div className="flex items-center gap-2">
                              {ent.calificacionPorcentaje !== null && (
                                <UnitCircleBadge
                                  grados={(ent.calificacionPorcentaje / 100) * 360}
                                  size={34}
                                  label={`${(ent.calificacionPorcentaje / 10).toFixed(1)}/10`}
                                />
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  playToggle(!enEdicion);
                                  setEntregaEnRevision(enEdicion ? null : ent.id);
                                  setNotaDial(ent.calificacionPorcentaje ?? 80);
                                  setRetroInput(ent.retroalimentacion ?? "");
                                }}
                                className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-3 py-1 font-mono text-xs font-black"
                              >
                                {enEdicion ? "Cerrar" : "Calificar"}
                              </button>
                            </div>
                          </div>

                          {enEdicion && (
                            <div className="mt-4 space-y-3 border-t-2 border-dashed border-[#123850]/30 pt-4">
                              <DialCirculoUnitario
                                porcentaje={notaDial}
                                onChangePorcentaje={setNotaDial}
                              />
                              <div className="flex flex-col gap-2 sm:flex-row">
                                <input
                                  type="text"
                                  value={retroInput}
                                  onChange={(e) => setRetroInput(e.target.value)}
                                  placeholder="Retroalimentación breve…"
                                  className="flex-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-1.5 text-xs font-bold"
                                />
                                <button
                                  type="button"
                                  onClick={() => void guardarCalificacionTutor(ent)}
                                  className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-4 py-1.5 font-mono text-xs font-black shadow-[3px_3px_0px_#123850]"
                                >
                                  Guardar calificación
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </SketchCard>
            </div>
          )}

          {/* Lista de trabajos publicados en tarjetas contraíbles */}
          {trabajos.length === 0 ? (
            <SketchCard className="p-6 text-center font-mono text-xs font-bold text-[#123850]/70">
              {esTutor
                ? "Usa '+ Publicar trabajo' para asignar el primer reto del grupo."
                : "Aún no hay trabajos publicados. Explora la Ruta de Nodos o el Muro."}
            </SketchCard>
          ) : (
            <div className="space-y-3">
              {trabajos.map((trab, idx) => {
                const miEntrega = progreso.entregas.find((e) => e.trabajoId === trab.id);
                return (
                  <SketchCard
                    key={trab.id}
                    collapsible
                    defaultOpen={idx === 0}
                    title={trab.titulo}
                    summaryRight={
                      <span>
                        {trab.fechaLimite} · {trab.ponderacion}%
                      </span>
                    }
                  >
                    <div className="space-y-4">
                      {trab.descripcion && (
                        <p className="text-sm font-medium text-[#123850]/70">{trab.descripcion}</p>
                      )}

                      <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#123850]/70">
                        <IconoDoodle nombre="carpeta" size={13} />
                        <span>
                          {trab.carpetaFuentes}{" "}
                          {trab.nombreAdjunto ? `· ${trab.nombreAdjunto}` : ""}
                        </span>
                      </p>

                      {miEntrega?.calificacionPorcentaje !== null &&
                      miEntrega?.calificacionPorcentaje !== undefined ? (
                        <div className="rounded-2xl border-2 border-[#123850] bg-[#D69A3F]/20 p-4">
                          <DialCirculoUnitario
                            porcentaje={miEntrega.calificacionPorcentaje}
                            readOnly
                          />
                          {miEntrega.retroalimentacion && (
                            <p className="mt-2 font-mono text-xs font-bold text-[#123850]">
                              Tutor: {miEntrega.retroalimentacion}
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="space-y-2.5">
                          <textarea
                            rows={2}
                            value={comentariosEntrega[trab.id] ?? miEntrega?.comentario ?? ""}
                            onChange={(e) =>
                              setComentariosEntrega((prev) => ({
                                ...prev,
                                [trab.id]: e.target.value,
                              }))
                            }
                            placeholder="Notas de tu entrega…"
                            className="w-full rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3 py-2 text-xs font-bold"
                          />
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <input
                              type="file"
                              onChange={(e) =>
                                setArchivosEntrega((prev) => ({
                                  ...prev,
                                  [trab.id]: e.target.files?.[0] ?? null,
                                }))
                              }
                              className="font-mono text-xs font-bold"
                            />
                            <button
                              type="button"
                              onClick={() => void enviarEntregaAlumno(trab.id)}
                              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-4 py-1.5 font-mono text-xs font-black shadow-[3px_3px_0px_#123850]"
                            >
                              {miEntrega ? "Actualizar entrega" : "Enviar entrega"}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </SketchCard>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* FOCO 2: CAMPUS UNIVERSITARIO (18 MATERIAS × 6 BLOQUES) */}
      {tab === "campus" && (
        <div className="relative z-10">
          {materiaSeleccionada ? (
            <VistaBloqueMateria
              materiaId={materiaSeleccionada}
              nivelBloque={bloqueSeleccionado}
              abrirDirectoPrimerPendiente={abrirDirectoPendiente}
              esTutor={esTutor}
              avatarId={usuario.avatar}
              mapaNodos={nodosUni}
              dinamicas={dinamicasUni}
              configTutor={configTutor}
              tareasPersonalizadas={tareasPersonalizadas}
              onVolverHub={() => {
                setMateriaSeleccionada(null);
                setAbrirDirectoPendiente(false);
              }}
              onCambiarBloque={(nivel) => {
                setBloqueSeleccionado(nivel);
                setAbrirDirectoPendiente(false);
                setProgreso((prev) =>
                  prev
                    ? {
                        ...prev,
                        ultimoBloquePorMateria: {
                          ...(prev.ultimoBloquePorMateria ?? {}),
                          [materiaSeleccionada]: nivel,
                        },
                      }
                    : prev
                );
              }}
              onCambiarMateria={(nuevaMateria) => {
                setMateriaSeleccionada(nuevaMateria);
                setAbrirDirectoPendiente(false);
                setBloqueSeleccionado(progreso.ultimoBloquePorMateria?.[nuevaMateria] ?? 1);
              }}
              onCompletarIntento={manejarResultadoNodo}
              onReclamarCofre={manejarReclamarCofre}
              onTogglePracticaInfinita={alternarPracticaInfinita}
              onActualizarConfigTutor={actualizarConfigTutor}
              onAgregarTareaPersonalizada={agregarTareaPersonalizada}
            />
          ) : (
            <HubMaterias
              mapaNodos={nodosUni}
              configTutor={configTutor}
              ultimaMateriaId={progreso.ultimaMateriaId ?? "aritmetica"}
              ultimoBloquePorMateria={progreso.ultimoBloquePorMateria ?? {}}
              onAbrirMapa={(matId, nivel) => {
                setAbrirDirectoPendiente(false);
                setMateriaSeleccionada(matId);
                setBloqueSeleccionado(nivel);
              }}
              onPracticarDirecto={(matId, nivel) => {
                setAbrirDirectoPendiente(true);
                setMateriaSeleccionada(matId);
                setBloqueSeleccionado(nivel);
              }}
            />
          )}
        </div>
      )}

      {/* FOCO 3: MURO DEL TALLER */}
      {tab === "muro" && (
        <div className="relative z-10 space-y-4">
          <SketchCard className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="flex items-center gap-4">
              <EscenaApartado tipo="muro" />
              <div>
                <h2 className="text-base font-black text-[#123850] sm:text-lg">
                  Muro de Integrantes
                </h2>
                <p className="font-mono text-xs font-bold text-[#123850]/70">
                  {alumnosFiltrados.length} de {alumnos.length} integrantes
                </p>
              </div>
            </div>
            <input
              type="search"
              value={busquedaMuro}
              onChange={(e) => setBusquedaMuro(e.target.value)}
              placeholder="Buscar integrante…"
              className="w-full max-w-xs rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3.5 py-2 text-sm font-bold text-[#123850]"
            />
          </SketchCard>

          <DoodleDivider />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {alumnosFiltrados.map((alumno) => (
              <TarjetaAlumno key={alumno.usuario} alumno={alumno} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
