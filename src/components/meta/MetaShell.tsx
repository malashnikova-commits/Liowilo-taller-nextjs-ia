"use client";

import React, { useMemo, useState } from "react";
import { PP_PER_CRYSTAL_CLAW, useAppStore, xpForLevel } from "@/store/appStore";
import { soundEngine } from "@/lib/soundEngine";
import { ConfettiCanvas, launchConfetti } from "@/components/meta/ConfettiCanvas";
import { RegistrationView } from "@/components/meta/RegistrationView";
import { LobbyView } from "@/components/meta/LobbyView";
import { GlobalWallView } from "@/components/meta/GlobalWallView";
import { PersonalWallView } from "@/components/meta/PersonalWallView";
import { SettingsModal } from "@/components/meta/SettingsModal";
import { StemNodeModal } from "@/components/meta/StemNodeModal";
import { IconTooltipButton, PureIcon, type PureIconName } from "@/components/meta/PureIcons";
import { SvgAssetArt } from "@/components/meta/SvgAssetBank";

const MENTOR_NAMES: Record<string, string> = {
  men_01: "Ing. Goyo",
  men_02: "Ing. Goya",
  men_03: "Ada Lovelace",
  men_04: "Carl Gauss",
  men_05: "Emmy Noether",
  men_06: "Richard Feynman",
};

const QUICK_MISSIONS = [
  { id: "mis_01", title: "Calentamiento Diario", xp: 25, pp: 15 },
  { id: "mis_02", title: "Explorador de 52 Campos", xp: 40, pp: 20 },
  { id: "mis_03", title: "Racha Imparable", xp: 60, pp: 30 },
];

export function MetaShell() {
  const {
    state,
    hydrated,
    setState,
    setSession,
    addExperience,
    exchangePumaPesosForClaw,
  } = useAppStore();

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<1 | 2 | 3>(1);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeNode, setActiveNode] = useState<{
    subjectId: string;
    nodeIndex: number;
  } | null>(null);

  const { session, profile, academic } = state;
  const isCampos52Expanded = session.currentView === 3 && session.globalTab === "campos52";

  const xpNext = xpForLevel(profile.stats.level);
  const xpPct = Math.min(100, Math.round((profile.stats.xp / xpNext) * 100));

  const leftShortcuts: Array<{
    id: string;
    icon: PureIconName;
    label: string;
    active: boolean;
    onClick: () => void;
  }> = useMemo(
    () => [
      {
        id: "lobby",
        icon: "home",
        label: "Inicio / Lobby",
        active: session.currentView === 2,
        onClick: () => setSession({ currentView: 2 }),
      },
      {
        id: "materias",
        icon: "map",
        label: "Mapa 15 Materias",
        active: session.currentView === 3 && session.globalTab === "materias",
        onClick: () => setSession({ currentView: 3, globalTab: "materias" }),
      },
      {
        id: "campos52",
        icon: "dag",
        label: "52 Campos DAG",
        active: session.currentView === 3 && session.globalTab === "campos52",
        onClick: () => setSession({ currentView: 3, globalTab: "campos52" }),
      },
      {
        id: "mentores",
        icon: "mentors",
        label: "Mentores STEM",
        active: session.currentView === 3 && session.globalTab === "mentores",
        onClick: () => setSession({ currentView: 3, globalTab: "mentores" }),
      },
      {
        id: "tienda",
        icon: "shop",
        label: "Tienda",
        active: session.currentView === 3 && session.globalTab === "tienda",
        onClick: () => setSession({ currentView: 3, globalTab: "tienda" }),
      },
      {
        id: "logros",
        icon: "trophy",
        label: "Logros",
        active: session.currentView === 3 && session.globalTab === "logros",
        onClick: () => setSession({ currentView: 3, globalTab: "logros" }),
      },
      {
        id: "misiones",
        icon: "target",
        label: "Misiones",
        active: session.currentView === 3 && session.globalTab === "misiones",
        onClick: () => setSession({ currentView: 3, globalTab: "misiones" }),
      },
      {
        id: "galeria",
        icon: "gallery",
        label: "Galería 110",
        active: session.currentView === 3 && session.globalTab === "galeria",
        onClick: () => setSession({ currentView: 3, globalTab: "galeria" }),
      },
      {
        id: "proyectos",
        icon: "folder",
        label: "Mis Proyectos",
        active: session.currentView === 4 && session.personalTab === "proyectos",
        onClick: () => setSession({ currentView: 4, personalTab: "proyectos" }),
      },
      {
        id: "aulas",
        icon: "school",
        label: "Mis Aulas",
        active: session.currentView === 4 && session.personalTab === "aulas",
        onClick: () => setSession({ currentView: 4, personalTab: "aulas" }),
      },
    ],
    [session.currentView, session.globalTab, session.personalTab, setSession]
  );

  const handleClaimQuickMission = (mission: (typeof QUICK_MISSIONS)[number]) => {
    if (academic.claimedMissions.includes(mission.id)) {
      soundEngine.click();
      return;
    }
    setState((prev) => ({
      ...prev,
      academic: {
        ...prev.academic,
        claimedMissions: [...prev.academic.claimedMissions, mission.id],
      },
    }));
    addExperience(mission.xp, mission.pp);
    launchConfetti(45);
  };

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center p-6">
        <div className="doodle-card bg-[#FEFEFA] px-6 py-4 text-center">
          <p className="font-doodle text-2xl font-bold text-[#123850]">
            Cargando PUMA-META STEM...
          </p>
        </div>
      </div>
    );
  }

  if (!session.isAuthenticated || session.currentView === 1) {
    return (
      <>
        <ConfettiCanvas />
        <RegistrationView />
      </>
    );
  }

  const activeMentorId = academic.activeMentorId || "men_01";
  const activeMentorName = MENTOR_NAMES[activeMentorId] || activeMentorId;

  return (
    <div className="min-h-screen text-[#123850]">
      <ConfettiCanvas />

      {/* Barra Superior Fija h-[62px] estilo Facebook / Meta PC */}
      <header className="sticky top-0 z-40 h-[62px] border-b-[3px] border-[#123850] bg-[#FEFEFA]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-[1380px] items-center justify-between gap-2 px-3 sm:px-5">
          {/* Izquierda: Emblema + Buscador iconográfico */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundEngine.click();
                setSession({ currentView: 2 });
              }}
              data-tooltip="PUMA-META STEM · Ir al Lobby"
              data-tooltip-pos="bottom"
              className="doodle-btn flex h-10 w-10 items-center justify-center bg-[#FFD500] text-[#123850]"
            >
              <PureIcon name="logo" size={22} />
            </button>

            <div className="hidden items-center gap-1.5 rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-2.5 py-1.5 sm:flex">
              <PureIcon name="search" size={15} className="text-[#123850]/70" />
              <input
                type="search"
                value={session.searchQuery}
                onChange={(e) => setSession({ searchQuery: e.target.value })}
                placeholder="Buscar en Meta STEM..."
                aria-label="Buscar en Meta STEM"
                className="w-36 bg-transparent text-xs font-bold text-[#123850] outline-none lg:w-48"
              />
            </div>
          </div>

          {/* Centro: 4 Pestañas Centrales de Icono Puro */}
          <nav aria-label="Navegación Principal" className="flex h-full items-center gap-1 sm:gap-2">
            {(
              [
                {
                  id: "lobby",
                  icon: "home" as PureIconName,
                  tooltip: "1. Inicio / Lobby",
                  active: session.currentView === 2,
                  onClick: () => setSession({ currentView: 2 }),
                },
                {
                  id: "global",
                  icon: "globe" as PureIconName,
                  tooltip: "2. Muro Global",
                  active: session.currentView === 3,
                  onClick: () => setSession({ currentView: 3 }),
                },
                {
                  id: "personal",
                  icon: "user" as PureIconName,
                  tooltip: "3. Muro Personal",
                  active: session.currentView === 4 && session.personalTab !== "aulas",
                  onClick: () =>
                    setSession({
                      currentView: 4,
                      personalTab:
                        session.personalTab === "aulas" ? "proyectos" : session.personalTab,
                    }),
                },
                {
                  id: "aulas",
                  icon: "school" as PureIconName,
                  tooltip: "4. Aulas / Comunidad",
                  active: session.currentView === 4 && session.personalTab === "aulas",
                  onClick: () => setSession({ currentView: 4, personalTab: "aulas" }),
                },
              ] as const
            ).map((tab) => (
              <div key={tab.id} className="relative flex h-full items-center">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.click();
                    tab.onClick();
                  }}
                  data-tooltip={tab.tooltip}
                  data-tooltip-pos="bottom"
                  aria-label={tab.tooltip}
                  className={`flex h-10 w-12 items-center justify-center rounded-xl border-2 transition-all sm:w-14 ${
                    tab.active
                      ? "border-[#123850] bg-[#1E6BFF] text-[#FEFEFA] shadow-[2px_2px_0px_#123850]"
                      : "border-transparent bg-transparent text-[#123850] hover:bg-[#FBF6EA]"
                  }`}
                >
                  <PureIcon name={tab.icon} size={20} />
                </button>
                {tab.active && (
                  <span className="absolute right-1.5 bottom-0 left-1.5 h-[3.5px] rounded-t-full bg-[#1E6BFF]" />
                )}
              </div>
            ))}
          </nav>

          {/* Derecha: HUD Economía + Campana + Ajustes + Avatar */}
          <div className="flex items-center gap-1.5">
            <div
              data-tooltip={`Racha de ${profile.stats.streak} días`}
              data-tooltip-pos="bottom"
              className="hidden items-center gap-1 rounded-xl border-2 border-[#123850] bg-[#FBF6EA] px-2 py-1 text-xs font-black md:flex"
            >
              <PureIcon name="flame" size={14} filled className="text-[#FF3366]" />
              <span className="font-mono">{profile.stats.streak}</span>
            </div>

            <div
              data-tooltip={`Nivel ${profile.stats.level} (${profile.stats.xp}/${xpNext} XP)`}
              data-tooltip-pos="bottom"
              className="hidden items-center gap-1 rounded-xl border-2 border-[#123850] bg-[#FFD500] px-2 py-1 text-xs font-black sm:flex"
            >
              <PureIcon name="star" size={14} filled />
              <span className="font-mono">Nv.{profile.stats.level}</span>
            </div>

            <div
              data-tooltip={`${profile.stats.pumaPesos} Puma Pesos`}
              data-tooltip-pos="bottom"
              className="hidden items-center gap-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2 py-1 text-xs font-black lg:flex"
            >
              <PureIcon name="coin" size={14} filled />
              <span className="font-mono">{profile.stats.pumaPesos}</span>
            </div>

            <div
              data-tooltip={`${profile.stats.crystalClaws} Garritas de Cristal`}
              data-tooltip-pos="bottom"
              className="hidden items-center gap-1 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-2 py-1 text-xs font-black lg:flex"
            >
              <PureIcon name="claw" size={14} className="text-[#1E6BFF]" />
              <span className="font-mono">{profile.stats.crystalClaws}</span>
            </div>

            <div className="relative">
              <IconTooltipButton
                icon="bell"
                tooltip="Notificaciones"
                tooltipPos="bottom"
                size={17}
                badge={academic.assignments.filter((a) => a.status === "pending").length || undefined}
                onClick={() => {
                  soundEngine.click();
                  setShowNotifications((v) => !v);
                }}
              />
              {showNotifications && (
                <div className="doodle-card-sm absolute right-0 top-12 z-50 w-72 bg-[#FEFEFA] p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-doodle text-lg font-bold">Avisos STEM</span>
                    <IconTooltipButton
                      icon="close"
                      tooltip="Cerrar avisos"
                      size={14}
                      onClick={() => setShowNotifications(false)}
                    />
                  </div>
                  <ul className="space-y-2 text-xs">
                    <li className="rounded-xl border border-[#123850]/20 bg-[#FBF6EA] p-2 font-bold">
                      Tienes {academic.assignments.filter((a) => a.status === "pending").length} trabajo(s) pendiente(s).
                    </li>
                    <li className="rounded-xl border border-[#123850]/20 bg-[#FBF6EA] p-2 font-bold">
                      Canje disponible: {PP_PER_CRYSTAL_CLAW} PP = 1 Garrita de Cristal.
                    </li>
                  </ul>
                </div>
              )}
            </div>

            <IconTooltipButton
              icon="settings"
              tooltip="Ajustes Completos"
              tooltipPos="bottom"
              size={17}
              onClick={() => {
                soundEngine.click();
                setSettingsTab(3);
                setSettingsOpen(true);
              }}
            />

            <button
              type="button"
              onClick={() => {
                soundEngine.click();
                setSettingsTab(1);
                setSettingsOpen(true);
              }}
              data-tooltip={`Perfil: ${profile.name}`}
              data-tooltip-pos="bottom"
              className="rounded-xl border-2 border-[#123850] bg-[#FEFEFA] p-0.5 shadow-[2px_2px_0px_#123850] transition-transform hover:-translate-y-0.5"
            >
              <SvgAssetArt
                id={profile.avatarId || "men_01"}
                title={profile.name}
                className="h-8 w-8 rounded-lg border-0"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Retícula Meta PC de 3 Columnas */}
      <div className="mx-auto flex max-w-[1380px] items-start gap-5 px-3 py-5 sm:px-5">
        {/* Columna Izquierda 260px */}
        <aside className="sticky top-[78px] hidden w-[260px] shrink-0 space-y-4 lg:block">
          {/* Tarjeta de Identidad */}
          <div className="doodle-card bg-[#FEFEFA] p-4">
            <div className="flex items-center gap-3">
              <SvgAssetArt
                id={profile.avatarId || "men_01"}
                title={profile.name}
                className="h-14 w-14 shrink-0"
              />
              <div className="min-w-0">
                <h2 className="truncate font-doodle text-xl font-bold leading-tight">
                  {profile.name}
                </h2>
                <p className="truncate text-xs font-bold text-[#123850]/70">
                  {profile.handle}
                </p>
              </div>
            </div>

            <div className="mt-3">
              <div className="mb-1 flex justify-between text-[11px] font-black">
                <span>Nivel {profile.stats.level}</span>
                <span className="font-mono">
                  {profile.stats.xp}/{xpNext} XP
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full border-2 border-[#123850] bg-[#FBF6EA]">
                <div
                  className="h-full bg-[#1E6BFF] transition-all"
                  style={{ width: `${xpPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Accesos Verticales de Icono Puro */}
          <nav aria-label="Accesos rápidos" className="doodle-card bg-[#FEFEFA] p-3">
            <ul className="space-y-1.5">
              {leftShortcuts.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.click();
                      item.onClick();
                    }}
                    data-tooltip={item.label}
                    className={`flex w-full items-center gap-2.5 rounded-xl border-2 px-3 py-2 text-left text-xs font-extrabold transition-all ${
                      item.active
                        ? "border-[#123850] bg-[#FFD500] text-[#123850] shadow-[2px_2px_0px_#123850]"
                        : "border-transparent bg-transparent text-[#123850] hover:border-[#123850]/20 hover:bg-[#FBF6EA]"
                    }`}
                  >
                    <PureIcon name={item.icon} size={17} />
                    <span className="truncate">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        {/* Columna Central */}
        <div
          className={`min-w-0 flex-1 ${
            isCampos52Expanded ? "max-w-full" : "mx-auto max-w-[780px]"
          }`}
        >
          {session.currentView === 2 && <LobbyView />}
          {session.currentView === 3 && (
            <GlobalWallView
              onOpenNode={(subjectId: string, nodeIndex: number) => {
                soundEngine.click();
                setActiveNode({ subjectId, nodeIndex });
              }}
            />
          )}
          {session.currentView === 4 && <PersonalWallView />}
        </div>

        {/* Columna Derecha 300px (oculta al expandir 52 Campos DAG) */}
        {!isCampos52Expanded && (
          <aside className="sticky top-[78px] hidden w-[300px] shrink-0 space-y-4 xl:block">
            {/* Mentor Equipado */}
            <div className="doodle-card bg-[#FEFEFA] p-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-doodle text-lg font-bold">Mentor Equipado</h3>
                <IconTooltipButton
                  icon="mentors"
                  tooltip="Cambiar mentor"
                  size={15}
                  onClick={() => {
                    soundEngine.click();
                    setSession({ currentView: 3, globalTab: "mentores" });
                  }}
                />
              </div>
              <div className="flex items-center gap-3 rounded-xl border-2 border-dashed border-[#123850]/25 bg-[#FBF6EA] p-2.5">
                <SvgAssetArt
                  id={activeMentorId}
                  title={activeMentorName}
                  className="h-14 w-14 shrink-0"
                />
                <div className="min-w-0">
                  <div className="truncate font-doodle text-xl font-bold">
                    {activeMentorName}
                  </div>
                  <div className="text-[11px] font-bold text-[#123850]/75">
                    Bono activo +15% XP STEM
                  </div>
                </div>
              </div>
            </div>

            {/* Misiones Rápidas */}
            <div className="doodle-card bg-[#FEFEFA] p-4">
              <div className="mb-2.5 flex items-center justify-between">
                <h3 className="font-doodle text-lg font-bold">Misiones Rápidas</h3>
                <IconTooltipButton
                  icon="target"
                  tooltip="Ver todas las misiones"
                  size={15}
                  onClick={() => {
                    soundEngine.click();
                    setSession({ currentView: 3, globalTab: "misiones" });
                  }}
                />
              </div>
              <div className="space-y-2">
                {QUICK_MISSIONS.map((m) => {
                  const claimed = academic.claimedMissions.includes(m.id);
                  return (
                    <div
                      key={m.id}
                      className="flex items-center justify-between gap-2 rounded-xl border-2 border-[#123850]/20 bg-[#FBF6EA] p-2.5"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-extrabold">{m.title}</div>
                        <div className="font-mono text-[10px] font-bold text-[#123850]/70">
                          +{m.xp} XP · +{m.pp} PP
                        </div>
                      </div>
                      <IconTooltipButton
                        icon={claimed ? "check" : "gift"}
                        tooltip={claimed ? "Reclamada" : "Reclamar recompensa"}
                        disabled={claimed}
                        size={15}
                        onClick={() => handleClaimQuickMission(m)}
                        className={
                          claimed
                            ? "bg-[#00C853] text-[#FEFEFA]"
                            : "bg-[#FFD500] text-[#123850]"
                        }
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tienda Relámpago */}
            <div className="doodle-card bg-[#FEFEFA] p-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-doodle text-lg font-bold">Tienda Relámpago</h3>
                <IconTooltipButton
                  icon="shop"
                  tooltip="Abrir tienda completa"
                  size={15}
                  onClick={() => {
                    soundEngine.click();
                    setSession({ currentView: 3, globalTab: "tienda" });
                  }}
                />
              </div>
              <p className="mb-3 text-xs font-bold text-[#123850]/75">
                Canjea {PP_PER_CRYSTAL_CLAW} Puma Pesos por 1 Garrita de Cristal.
              </p>
              <IconTooltipButton
                icon="claw"
                tooltip={`Canjear ${PP_PER_CRYSTAL_CLAW} PP por 1 Garrita`}
                label={`Canjear ${PP_PER_CRYSTAL_CLAW} PP -> 1 Garrita`}
                onClick={() => {
                  const ok = exchangePumaPesosForClaw(1);
                  if (ok) launchConfetti(30);
                }}
                className="w-full bg-[#1E6BFF] text-[#FEFEFA]"
              />
            </div>
          </aside>
        )}
      </div>

      {/* Modales Globales */}
      <SettingsModal
        isOpen={settingsOpen}
        initialTab={settingsTab}
        onClose={() => setSettingsOpen(false)}
      />

      {activeNode && (
        <StemNodeModal
          subjectId={activeNode.subjectId}
          nodeIndex={activeNode.nodeIndex}
          onClose={() => setActiveNode(null)}
        />
      )}
    </div>
  );
}
