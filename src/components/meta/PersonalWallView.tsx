"use client";

import React, { useMemo, useState } from "react";
import {
  type AssignmentItem,
  type ClassroomItem,
  type ProjectItem,
  useAppStore,
} from "@/store/appStore";
import { soundEngine } from "@/lib/soundEngine";
import { IconTooltipButton, PureIcon, type PureIconName } from "@/components/meta/PureIcons";
import { SvgAssetArt } from "@/components/meta/SvgAssetBank";
import { launchConfetti } from "@/components/meta/ConfettiCanvas";

type PersonalTabId = "aulas" | "proyectos" | "trabajos" | "logros" | "info";

const PERSONAL_TABS: Array<{ id: PersonalTabId; icon: PureIconName; label: string }> = [
  { id: "aulas", icon: "school", label: "Aulas" },
  { id: "proyectos", icon: "folder", label: "Proyectos" },
  { id: "trabajos", icon: "tasks", label: "Trabajos" },
  { id: "logros", icon: "trophy", label: "Logros" },
  { id: "info", icon: "user", label: "Info Académica" },
];

const PROJECT_SVG_OPTIONS = [
  "mat_01",
  "mat_03",
  "mat_06",
  "mat_09",
  "mat_10",
  "mat_12",
  "mat_14",
  "mat_15",
];

const ACHIEVEMENT_CATALOG: Array<{ id: string; title: string; desc: string }> = [
  { id: "ach_01", title: "Primer Trazo", desc: "Completa tu primer nodo STEM." },
  { id: "ach_02", title: "Racha Puma", desc: "Mantén 5 días de práctica activa." },
  { id: "ach_03", title: "Algebrista", desc: "Domina Álgebra Lineal y Matrices." },
  { id: "ach_04", title: "Vectorial Pro", desc: "Resuelve retos de Cálculo Vectorial." },
  { id: "ach_05", title: "Físico Clásico", desc: "Supera nodos de Mecánica." },
  { id: "ach_06", title: "Coleccionista", desc: "Desbloquea 3 mentores históricos." },
];

export function PersonalWallView() {
  const { state, setState, setSession, addExperience } = useAppStore();

  const activeTab: PersonalTabId = (
    PERSONAL_TABS.some((t) => t.id === state.session.personalTab)
      ? state.session.personalTab
      : "aulas"
  ) as PersonalTabId;

  // Formularios locales
  const [joinCode, setJoinCode] = useState("");
  const [newClassName, setNewClassName] = useState("");
  const [newClassCode, setNewClassCode] = useState("");

  const [projTitle, setProjTitle] = useState("");
  const [projTag, setProjTag] = useState("Cálculo");
  const [projSvg, setProjSvg] = useState("mat_09");

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDue, setTaskDue] = useState("Viernes");

  const setTab = (tab: PersonalTabId) => {
    soundEngine.click();
    setSession({ personalTab: tab });
  };

  // Aulas
  const handleJoinClassroom = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = joinCode.trim().toUpperCase();
    if (!clean) {
      soundEngine.error();
      return;
    }
    const exists = state.academic.classrooms.some((c) => c.code.toUpperCase() === clean);
    if (exists) {
      soundEngine.error();
      return;
    }
    const item: ClassroomItem = {
      id: `cls_${Date.now()}`,
      code: clean,
      name: `Aula ${clean}`,
      teacher: "Docente Invitado",
      members: 18,
    };
    setState((prev) => ({
      ...prev,
      academic: {
        ...prev.academic,
        classrooms: [item, ...prev.academic.classrooms],
      },
    }));
    setJoinCode("");
    addExperience(20, 10);
    launchConfetti(30);
  };

  const handleCreateClassroom = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newClassName.trim();
    const code = (newClassCode.trim() || `PUMA-${Math.floor(100 + Math.random() * 899)}`).toUpperCase();
    if (!name) {
      soundEngine.error();
      return;
    }
    const item: ClassroomItem = {
      id: `cls_${Date.now()}`,
      code,
      name,
      teacher: state.profile.name,
      members: 1,
    };
    setState((prev) => ({
      ...prev,
      academic: {
        ...prev.academic,
        classrooms: [item, ...prev.academic.classrooms],
      },
    }));
    setNewClassName("");
    setNewClassCode("");
    addExperience(25, 10);
    launchConfetti(35);
  };

  // Proyectos
  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    const title = projTitle.trim();
    if (!title) {
      soundEngine.error();
      return;
    }
    const item: ProjectItem = {
      id: `prj_${Date.now()}`,
      title,
      tag: projTag.trim() || "STEM",
      progress: 15,
      svgId: projSvg,
    };
    setState((prev) => ({
      ...prev,
      academic: {
        ...prev.academic,
        projects: [item, ...prev.academic.projects],
      },
    }));
    setProjTitle("");
    addExperience(20, 5);
  };

  const handleUpdateProjectProgress = (id: string, delta: number) => {
    soundEngine.click();
    setState((prev) => ({
      ...prev,
      academic: {
        ...prev.academic,
        projects: prev.academic.projects.map((p) =>
          p.id === id
            ? { ...p, progress: Math.max(0, Math.min(100, p.progress + delta)) }
            : p
        ),
      },
    }));
  };

  const handleDeleteProject = (id: string) => {
    soundEngine.click();
    setState((prev) => ({
      ...prev,
      academic: {
        ...prev.academic,
        projects: prev.academic.projects.filter((p) => p.id !== id),
      },
    }));
  };

  // Trabajos
  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    const title = taskTitle.trim();
    if (!title) {
      soundEngine.error();
      return;
    }
    const item: AssignmentItem = {
      id: `asg_${Date.now()}`,
      title,
      status: "pending",
      due: taskDue.trim() || "Próxima semana",
      xp: 35,
    };
    setState((prev) => ({
      ...prev,
      academic: {
        ...prev.academic,
        assignments: [item, ...prev.academic.assignments],
      },
    }));
    setTaskTitle("");
    soundEngine.coin();
  };

  const handleAdvanceAssignment = (id: string) => {
    let earnedXp = 0;
    setState((prev) => ({
      ...prev,
      academic: {
        ...prev.academic,
        assignments: prev.academic.assignments.map((a) => {
          if (a.id !== id) return a;
          if (a.status === "pending") {
            return { ...a, status: "submitted" };
          }
          if (a.status === "submitted") {
            earnedXp = a.xp || 30;
            return { ...a, status: "graded", score: "10/10" };
          }
          return a;
        }),
      },
    }));
    if (earnedXp > 0) {
      addExperience(earnedXp, 15);
      launchConfetti(40);
    } else {
      soundEngine.coin();
    }
  };

  // Insignias fijadas
  const handleTogglePinBadge = (achId: string) => {
    soundEngine.click();
    setState((prev) => {
      const current = prev.profile.pinnedBadges;
      const exists = current.includes(achId);
      const next = exists
        ? current.filter((id) => id !== achId)
        : [...current, achId].slice(0, 3);
      return {
        ...prev,
        profile: {
          ...prev.profile,
          pinnedBadges: next,
        },
      };
    });
  };

  // Barras de dominio por área STEM
  const stemDomainBars = useMemo(() => {
    const progress = state.academic.nodeProgress ?? {};
    const calcArea = (prefixRange: number[]) => {
      let stars = 0;
      const maxStars = prefixRange.length * 15; // 5 nodos * 3 estrellas
      prefixRange.forEach((n) => {
        const keyPrefix = `mat_${String(n).padStart(2, "0")}-`;
        for (let node = 1; node <= 5; node += 1) {
          stars += Number(progress[`${keyPrefix}${node}`] ?? 0);
        }
      });
      return Math.min(100, Math.round((stars / maxStars) * 100));
    };

    return [
      { label: "Fundamentos y Álgebra", pct: calcArea([1, 2, 3, 4, 5]), color: "#00C853" },
      { label: "Cálculo y Ecuaciones", pct: calcArea([6, 7, 8, 9, 10]), color: "#1E6BFF" },
      { label: "Física e Ingeniería Aplicada", pct: calcArea([11, 12, 13, 14, 15]), color: "#D69A3F" },
    ];
  }, [state.academic.nodeProgress]);

  return (
    <section className="space-y-4">
      {/* Encabezado y 5 Pestañas de Iconos Puros */}
      <div className="doodle-card bg-[#FEFEFA] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <SvgAssetArt
              id={state.profile.avatarId || "men_01"}
              title={state.profile.name}
              className="h-12 w-12"
            />
            <div>
              <h2 className="font-doodle text-2xl font-bold leading-none text-[#123850]">
                Muro Personal · {state.profile.name}
              </h2>
              <p className="text-xs font-bold text-[#123850]/75">
                {state.profile.handle} · {state.profile.career}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {PERSONAL_TABS.map((tab) => (
            <IconTooltipButton
              key={tab.id}
              icon={tab.icon}
              tooltip={tab.label}
              label={tab.label}
              active={activeTab === tab.id}
              onClick={() => setTab(tab.id)}
            />
          ))}
        </div>
      </div>

      {/* TAB 1: AULAS */}
      {activeTab === "aulas" && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <form onSubmit={handleJoinClassroom} className="doodle-card bg-[#FEFEFA] p-4">
              <h3 className="font-doodle text-xl font-bold text-[#123850]">
                Inscribirse con Código
              </h3>
              <p className="mb-3 text-xs font-bold text-[#123850]/70">
                Únete al aula de tu grupo usando su código único.
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={joinCode}
                  onChange={(e) => setJoinCode(e.target.value)}
                  placeholder="Ej. UNAM-EDO26"
                  className="min-w-0 flex-1 rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-xs font-bold text-[#123850]"
                />
                <IconTooltipButton
                  type="submit"
                  icon="plus"
                  tooltip="Inscribirse al aula"
                  label="Unirse"
                  className="bg-[#1E6BFF] text-[#FEFEFA]"
                />
              </div>
            </form>

            <form onSubmit={handleCreateClassroom} className="doodle-card bg-[#FEFEFA] p-4">
              <h3 className="font-doodle text-xl font-bold text-[#123850]">
                Crear Nueva Aula
              </h3>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={newClassName}
                  onChange={(e) => setNewClassName(e.target.value)}
                  placeholder="Nombre del aula"
                  className="min-w-0 flex-1 rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-xs font-bold text-[#123850]"
                />
                <input
                  type="text"
                  value={newClassCode}
                  onChange={(e) => setNewClassCode(e.target.value)}
                  placeholder="Código (opc.)"
                  className="w-full rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-xs font-bold text-[#123850] sm:w-28"
                />
                <IconTooltipButton
                  type="submit"
                  icon="check"
                  tooltip="Crear aula"
                  className="bg-[#00C853] text-[#FEFEFA]"
                />
              </div>
            </form>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {state.academic.classrooms.map((cls) => (
              <div key={cls.id} className="doodle-card-sm bg-[#FBF6EA] p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-lg border-2 border-[#123850] bg-[#FFD500] px-2 py-0.5 font-mono text-[11px] font-black text-[#123850]">
                      {cls.code}
                    </span>
                    <h4 className="mt-2 font-doodle text-xl font-bold text-[#123850]">
                      {cls.name}
                    </h4>
                    <p className="text-xs font-bold text-[#123850]/75">
                      {cls.teacher} · {cls.members} integrantes
                    </p>
                  </div>
                  <PureIcon name="school" size={20} className="text-[#123850]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: PROYECTOS */}
      {activeTab === "proyectos" && (
        <div className="space-y-4">
          <form onSubmit={handleCreateProject} className="doodle-card bg-[#FEFEFA] p-4">
            <h3 className="mb-3 font-doodle text-xl font-bold text-[#123850]">
              Nuevo Proyecto de Portafolio
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={projTitle}
                onChange={(e) => setProjTitle(e.target.value)}
                placeholder="Título del proyecto"
                className="rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-xs font-bold text-[#123850] sm:col-span-2"
              />
              <input
                type="text"
                value={projTag}
                onChange={(e) => setProjTag(e.target.value)}
                placeholder="Etiqueta (ej. EDO)"
                className="rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-xs font-bold text-[#123850]"
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {PROJECT_SVG_OPTIONS.map((svgId) => (
                  <button
                    key={svgId}
                    type="button"
                    onClick={() => {
                      soundEngine.click();
                      setProjSvg(svgId);
                    }}
                    data-tooltip={svgId}
                    className={`rounded-xl border-2 p-0.5 ${
                      projSvg === svgId
                        ? "border-[#1E6BFF] bg-[#FFD500]/40"
                        : "border-transparent"
                    }`}
                  >
                    <SvgAssetArt id={svgId} title={svgId} className="h-9 w-9" />
                  </button>
                ))}
              </div>
              <IconTooltipButton
                type="submit"
                icon="plus"
                tooltip="Agregar proyecto"
                label="Crear Proyecto"
                className="bg-[#1E6BFF] text-[#FEFEFA]"
              />
            </div>
          </form>

          <div className="grid gap-3 sm:grid-cols-2">
            {state.academic.projects.map((proj) => (
              <div key={proj.id} className="doodle-card bg-[#FEFEFA] p-4">
                <div className="flex items-center gap-3">
                  <SvgAssetArt id={proj.svgId} title={proj.title} className="h-16 w-16 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="rounded-md border border-[#123850] bg-[#FBF6EA] px-2 py-0.5 text-[10px] font-black text-[#123850]">
                      {proj.tag}
                    </span>
                    <h4 className="mt-1 truncate font-doodle text-xl font-bold text-[#123850]">
                      {proj.title}
                    </h4>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full border border-[#123850] bg-[#FBF6EA]">
                      <div
                        className="h-full bg-[#00C853] transition-all"
                        style={{ width: `${proj.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-[#123850]">
                    {proj.progress}% completado
                  </span>
                  <div className="flex items-center gap-1.5">
                    <IconTooltipButton
                      icon="plus"
                      tooltip="Avanzar +15%"
                      size={14}
                      onClick={() => handleUpdateProjectProgress(proj.id, 15)}
                    />
                    <IconTooltipButton
                      icon="trash"
                      tooltip="Eliminar proyecto"
                      size={14}
                      onClick={() => handleDeleteProject(proj.id)}
                      className="bg-[#FF3366] text-[#FEFEFA]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: TRABAJOS */}
      {activeTab === "trabajos" && (
        <div className="space-y-4">
          <form onSubmit={handleAddAssignment} className="doodle-card flex flex-wrap gap-2 bg-[#FEFEFA] p-4">
            <input
              type="text"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
              placeholder="Nuevo trabajo o serie de ejercicios..."
              className="min-w-0 flex-1 rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-xs font-bold text-[#123850]"
            />
            <input
              type="text"
              value={taskDue}
              onChange={(e) => setTaskDue(e.target.value)}
              placeholder="Entrega"
              className="w-28 rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-3 py-2 text-xs font-bold text-[#123850]"
            />
            <IconTooltipButton
              type="submit"
              icon="plus"
              tooltip="Agregar trabajo"
              label="Agregar"
              className="bg-[#1E6BFF] text-[#FEFEFA]"
            />
          </form>

          <div className="space-y-3">
            {state.academic.assignments.map((asg) => {
              const badgeColor =
                asg.status === "graded"
                  ? "#00C853"
                  : asg.status === "submitted"
                  ? "#1E6BFF"
                  : "#FFD500";
              const statusText =
                asg.status === "graded"
                  ? `Calificado (${asg.score || "10/10"})`
                  : asg.status === "submitted"
                  ? "Entregado"
                  : "Pendiente";

              return (
                <div
                  key={asg.id}
                  className="doodle-card-sm flex flex-wrap items-center justify-between gap-3 bg-[#FEFEFA] p-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className="rounded-lg border-2 border-[#123850] px-2 py-0.5 text-[10px] font-black"
                        style={{
                          backgroundColor: badgeColor,
                          color: asg.status === "pending" ? "#123850" : "#FEFEFA",
                        }}
                      >
                        {statusText}
                      </span>
                      {asg.due && (
                        <span className="text-[11px] font-bold text-[#123850]/70">
                          Entrega: {asg.due}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-1.5 font-doodle text-xl font-bold text-[#123850]">
                      {asg.title}
                    </h4>
                  </div>

                  {asg.status !== "graded" && (
                    <IconTooltipButton
                      icon="check"
                      tooltip={
                        asg.status === "pending"
                          ? "Marcar como entregado"
                          : "Calificar (+XP)"
                      }
                      label={asg.status === "pending" ? "Entregar" : `Calificar +${asg.xp} XP`}
                      onClick={() => handleAdvanceAssignment(asg.id)}
                      className="bg-[#00C853] text-[#FEFEFA]"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: LOGROS */}
      {activeTab === "logros" && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENT_CATALOG.map((ach) => {
            const unlocked = state.academic.achievements.includes(ach.id);
            const pinned = state.profile.pinnedBadges.includes(ach.id);
            return (
              <div
                key={ach.id}
                className={`doodle-card p-4 ${
                  unlocked ? "bg-[#FEFEFA]" : "bg-[#FBF6EA] opacity-70"
                }`}
              >
                <div className="flex items-center gap-3">
                  <SvgAssetArt id={ach.id} title={ach.title} className="h-16 w-16 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-doodle text-xl font-bold text-[#123850]">
                      {ach.title}
                    </h4>
                    <p className="text-xs font-medium text-[#123850]/80">{ach.desc}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[11px] font-black text-[#123850]">
                    {unlocked ? "Desbloqueado" : "Bloqueado"}
                  </span>
                  {unlocked && (
                    <IconTooltipButton
                      icon="pin"
                      tooltip={pinned ? "Desfijar del perfil" : "Fijar en perfil (máx. 3)"}
                      filled={pinned}
                      active={pinned}
                      size={14}
                      onClick={() => handleTogglePinBadge(ach.id)}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 5: INFO ACADÉMICA */}
      {activeTab === "info" && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="doodle-card bg-[#FEFEFA] p-5">
            <h3 className="mb-3 font-doodle text-2xl font-bold text-[#123850]">
              Expediente Académico
            </h3>
            <dl className="space-y-2 text-xs">
              <div className="flex justify-between border-b border-[#123850]/10 pb-1.5">
                <dt className="font-bold text-[#123850]/70">Institución</dt>
                <dd className="font-black text-[#123850]">{state.profile.institution}</dd>
              </div>
              <div className="flex justify-between border-b border-[#123850]/10 pb-1.5">
                <dt className="font-bold text-[#123850]/70">Carrera</dt>
                <dd className="font-black text-[#123850]">{state.profile.career}</dd>
              </div>
              <div className="flex justify-between border-b border-[#123850]/10 pb-1.5">
                <dt className="font-bold text-[#123850]/70">Rol</dt>
                <dd className="font-black text-[#123850]">
                  {state.profile.role === "teacher" ? "Docente" : "Estudiante"}
                </dd>
              </div>
            </dl>
            <p className="mt-3 rounded-xl border-2 border-dashed border-[#123850]/25 bg-[#FBF6EA] p-3 text-xs font-medium text-[#123850]">
              {state.profile.bio}
            </p>
          </div>

          <div className="doodle-card bg-[#FEFEFA] p-5">
            <h3 className="mb-3 font-doodle text-2xl font-bold text-[#123850]">
              Dominio por Área STEM
            </h3>
            <div className="space-y-3">
              {stemDomainBars.map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1 flex justify-between text-xs font-extrabold text-[#123850]">
                    <span>{bar.label}</span>
                    <span className="font-mono">{bar.pct}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border-2 border-[#123850] bg-[#FBF6EA]">
                    <div
                      className="h-full transition-all duration-500"
                      style={{ width: `${bar.pct}%`, backgroundColor: bar.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
