"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { soundEngine } from "@/lib/soundEngine";

export const STORAGE_KEY = "edu_meta_platform_v2";
export const MAX_LEVEL = 9999;
export const PP_PER_CRYSTAL_CLAW = 50;

export type AppRole = "student" | "teacher";
export type AppView = 1 | 2 | 3 | 4;
export type AppTheme = "doodle-kidcore" | "ink-night" | "high-contrast";
export type AppMotion = "full" | "balanced" | "reduced";

export interface AppSession {
  isAuthenticated: boolean;
  role: AppRole;
  isAdmin: boolean;
  adminPin: string;
  currentView: AppView;
  globalTab: string;
  personalTab: string;
  searchQuery: string;
  galleryFilter: string;
  accountId?: string;
}

export interface AppProfileStats {
  level: number;
  xp: number;
  streak: number;
  pumaPesos: number;
  crystalClaws: number;
}

export interface AppProfile {
  name: string;
  handle: string;
  avatarId: string;
  role: AppRole;
  institution: string;
  career: string;
  bio: string;
  pinnedBadges: string[];
  stats: AppProfileStats;
}

export interface AppSettings {
  theme: AppTheme;
  motion: AppMotion;
  soundEnabled: boolean;
  masterVolume: number;
  tooltipDelayMs: number;
}

export interface LobbyPost {
  id: string;
  type: "noticia" | "apartado" | "promocional" | "anuncio" | string;
  title: string;
  summary: string;
  svgIllustrationId: string;
  badge: string;
  linkTarget: string;
  pinned: boolean;
  order: number;
  likes: number;
  liked?: boolean;
  saved: boolean;
}

export interface ClassroomItem {
  id: string;
  code: string;
  name: string;
  teacher: string;
  members: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  progress: number;
  svgId: string;
}

export interface AssignmentItem {
  id: string;
  title: string;
  status: "pending" | "submitted" | "graded" | string;
  due?: string;
  score?: string;
  xp: number;
}

export interface AppAcademic {
  classrooms: ClassroomItem[];
  projects: ProjectItem[];
  assignments: AssignmentItem[];
  claimedMissions: string[];
  achievements: string[];
  unlockedMentors: string[];
  activeMentorId: string;
  inventory: string[];
  nodeProgress: Record<string, number>;
  fieldsProgress: Record<string, unknown>;
}

export interface AppState {
  session: AppSession;
  profile: AppProfile;
  settings: AppSettings;
  lobbyPosts: LobbyPost[];
  academic: AppAcademic;
}

export function xpForLevel(lvl: number): number {
  const safeLvl = Math.max(1, Math.min(MAX_LEVEL, Math.floor(lvl || 1)));
  return 100 + 10 * safeLvl;
}

export const DEFAULT_APP_STATE: AppState = {
  session: {
    isAuthenticated: false,
    role: "student",
    isAdmin: false,
    adminPin: "2026",
    currentView: 1,
    globalTab: "materias",
    personalTab: "aulas",
    searchQuery: "",
    galleryFilter: "Todos",
  },
  profile: {
    name: "Estudiante Puma",
    handle: "@puma_stem",
    avatarId: "men_01",
    role: "student",
    institution: "UNAM — Facultad de Ingeniería",
    career: "Ingeniería en Computación",
    bio: "Aprendiendo matemáticas y física con estética Kidcore + Sketch Doodle.",
    pinnedBadges: ["ach_01", "ach_02", "ach_04"],
    stats: {
      level: 3,
      xp: 45,
      streak: 5,
      pumaPesos: 240,
      crystalClaws: 4,
    },
  },
  settings: {
    theme: "doodle-kidcore",
    motion: "full",
    soundEnabled: true,
    masterVolume: 0.65,
    tooltipDelayMs: 120,
  },
  lobbyPosts: [
    {
      id: "post_1",
      type: "noticia",
      title: "Torneo de Cálculo Vectorial 2026",
      summary:
        "Logra combos 5x en nodos de divergencia y rotacional para ganar +3 Garritas de Cristal.",
      svgIllustrationId: "lob_02",
      badge: "NOTICIA",
      linkTarget: "global:materias",
      pinned: true,
      order: 1,
      likes: 42,
      saved: false,
    },
    {
      id: "post_2",
      type: "apartado",
      title: "Galería de 110 Referentes Kidcore + Grainy Blur",
      summary:
        "Explora las 110 ilustraciones animadas de materias, mentores, tienda, logros y stickers.",
      svgIllustrationId: "lob_09",
      badge: "APARTADO",
      linkTarget: "global:galeria",
      pinned: false,
      order: 2,
      likes: 38,
      saved: true,
    },
    {
      id: "post_3",
      type: "promocional",
      title: "Ing. Goyo & Ing. Goya: Mentores Activos",
      summary:
        "Desbloquea mentores históricos con Garritas de Cristal y multiplica tu XP.",
      svgIllustrationId: "lob_03",
      badge: "PROMO",
      linkTarget: "global:mentores",
      pinned: false,
      order: 3,
      likes: 31,
      saved: false,
    },
    {
      id: "post_4",
      type: "anuncio",
      title: "Nodos STEM con 52 Campos y Dinámicas Interactivas",
      summary:
        "Repasa fundamentos antes de resolver: 32 campos de Matemática y 20 de Física.",
      svgIllustrationId: "lob_06",
      badge: "ANUNCIO",
      linkTarget: "global:materias",
      pinned: false,
      order: 4,
      likes: 54,
      saved: false,
    },
  ],
  academic: {
    classrooms: [
      {
        id: "cls_1",
        code: "UNAM-CV26",
        name: "Cálculo Vectorial Gpo. 04",
        teacher: "Ing. Goya",
        members: 34,
      },
      {
        id: "cls_2",
        code: "FIS-MEC01",
        name: "Física Mecánica Clásica",
        teacher: "Ing. Goyo",
        members: 28,
      },
    ],
    projects: [
      {
        id: "prj_1",
        title: "Campos Vectoriales",
        tag: "Vectorial",
        progress: 80,
        svgId: "mat_09",
      },
      {
        id: "prj_2",
        title: "Oscilador Armónico EDO",
        tag: "EDO",
        progress: 55,
        svgId: "mat_10",
      },
    ],
    assignments: [
      {
        id: "asg_1",
        title: "Serie 1: Teorema de Stokes",
        status: "pending",
        due: "Hoy",
        xp: 50,
      },
      {
        id: "asg_2",
        title: "Práctica: Matrices Ortogonales",
        status: "submitted",
        due: "Ayer",
        xp: 40,
      },
      {
        id: "asg_3",
        title: "Diagnóstico: Límites",
        status: "graded",
        score: "10/10",
        xp: 30,
      },
    ],
    claimedMissions: [],
    achievements: ["ach_01", "ach_02", "ach_04"],
    unlockedMentors: ["men_01", "men_02"],
    activeMentorId: "men_01",
    inventory: ["shop_01"],
    nodeProgress: {
      "mat_01-1": 3,
      "mat_01-2": 3,
      "mat_01-3": 2,
      "mat_02-1": 2,
      "mat_03-1": 1,
    },
    fieldsProgress: {},
  },
};

function cloneDefaultState(): AppState {
  return JSON.parse(JSON.stringify(DEFAULT_APP_STATE)) as AppState;
}

function normalizeState(raw: Partial<AppState> | null | undefined): AppState {
  const base = cloneDefaultState();
  if (!raw || typeof raw !== "object") return base;

  const session = { ...base.session, ...(raw.session ?? {}) };
  if (session.currentView !== 1 && session.currentView !== 2 && session.currentView !== 3 && session.currentView !== 4) {
    session.currentView = 1;
  }
  session.role = session.role === "teacher" ? "teacher" : "student";
  session.adminPin = session.adminPin || "2026";

  const rawProfile = raw.profile ?? ({} as Partial<AppProfile>);
  const rawStats = rawProfile.stats ?? ({} as Partial<AppProfileStats>);
  const profile: AppProfile = {
    ...base.profile,
    ...rawProfile,
    role: rawProfile.role === "teacher" ? "teacher" : session.role,
    pinnedBadges: Array.isArray(rawProfile.pinnedBadges)
      ? rawProfile.pinnedBadges
      : base.profile.pinnedBadges,
    stats: {
      level: Math.max(1, Math.min(MAX_LEVEL, Number(rawStats.level ?? base.profile.stats.level))),
      xp: Math.max(0, Number(rawStats.xp ?? base.profile.stats.xp)),
      streak: Math.max(0, Number(rawStats.streak ?? base.profile.stats.streak)),
      pumaPesos: Math.max(0, Number(rawStats.pumaPesos ?? base.profile.stats.pumaPesos)),
      crystalClaws: Math.max(0, Number(rawStats.crystalClaws ?? base.profile.stats.crystalClaws)),
    },
  };

  const settings: AppSettings = {
    ...base.settings,
    ...(raw.settings ?? {}),
  };

  const academic: AppAcademic = {
    ...base.academic,
    ...(raw.academic ?? {}),
    nodeProgress: {
      ...base.academic.nodeProgress,
      ...((raw.academic && raw.academic.nodeProgress) || {}),
    },
    fieldsProgress: {
      ...base.academic.fieldsProgress,
      ...((raw.academic && raw.academic.fieldsProgress) || {}),
    },
  };

  const lobbyPosts = Array.isArray(raw.lobbyPosts) && raw.lobbyPosts.length > 0
    ? raw.lobbyPosts
    : base.lobbyPosts;

  return {
    session,
    profile,
    settings,
    lobbyPosts,
    academic,
  };
}

function migrateLegacyV1State(): AppState | null {
  if (typeof window === "undefined") return null;
  try {
    const sesRaw = window.localStorage.getItem("plataforma-sesion-v1");
    let userId = "";
    let migrated = cloneDefaultState();
    let foundAny = false;

    if (sesRaw) {
      const ses = JSON.parse(sesRaw) as Record<string, unknown>;
      if (ses && typeof ses === "object") {
        foundAny = true;
        userId = String(ses.userId ?? "");
        const rol = ses.rol === "tutor" ? "teacher" : "student";
        migrated.session.role = rol;
        migrated.profile.role = rol;
        if (typeof ses.alias === "string" && ses.alias.trim()) {
          migrated.profile.name = ses.alias.trim();
        }
        if (typeof ses.identificador === "string" && ses.identificador.trim()) {
          migrated.profile.handle = ses.identificador.startsWith("@")
            ? ses.identificador
            : `@${ses.identificador}`;
          migrated.session.accountId = ses.identificador;
        }
      }
    }

    const progKey = userId ? `plataforma-progreso-v1-${userId}` : null;
    let progRaw = progKey ? window.localStorage.getItem(progKey) : null;
    if (!progRaw) {
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith("plataforma-progreso-v1-")) {
          progRaw = window.localStorage.getItem(key);
          if (progRaw) break;
        }
      }
    }

    if (progRaw) {
      const prog = JSON.parse(progRaw) as Record<string, unknown>;
      if (prog && typeof prog === "object") {
        foundAny = true;
        const level = Number(prog.level ?? migrated.profile.stats.level);
        const currentXP = Number(prog.currentXP ?? migrated.profile.stats.xp);
        const pumaPesos = Number(prog.pumaPesos ?? migrated.profile.stats.pumaPesos);
        const garritas = Number(prog.garritasCristal ?? migrated.profile.stats.crystalClaws);
        const dinamicas = prog.dinamicas as Record<string, unknown> | undefined;
        const rachaDias = Number(dinamicas?.rachaDias ?? migrated.profile.stats.streak);

        migrated.profile.stats = {
          level: Math.max(1, Math.min(MAX_LEVEL, level)),
          xp: Math.max(0, currentXP),
          streak: Math.max(0, rachaDias),
          pumaPesos: Math.max(0, pumaPesos),
          crystalClaws: Math.max(0, garritas),
        };

        if (prog.fieldsProgress && typeof prog.fieldsProgress === "object") {
          migrated.academic.fieldsProgress = prog.fieldsProgress as Record<string, unknown>;
        }
        if (Array.isArray(prog.achievements)) {
          const ids = prog.achievements
            .map((a) => (typeof a === "string" ? a : String((a as Record<string, unknown>).id ?? "")))
            .filter(Boolean);
          if (ids.length > 0) migrated.academic.achievements = ids;
        }
      }
    }

    return foundAny ? normalizeState(migrated) : null;
  } catch {
    return null;
  }
}

function loadInitialState(): AppState {
  if (typeof window === "undefined") return cloneDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return normalizeState(JSON.parse(raw) as Partial<AppState>);
    }
    const migrated = migrateLegacyV1State();
    if (migrated) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }
  } catch {
    // fallback to default state
  }
  return cloneDefaultState();
}

export function exportStateJSON(stateOverride?: AppState): string {
  const target = stateOverride ?? loadInitialState();
  return JSON.stringify(target, null, 2);
}

export function importStateJSON(jsonText: string): AppState | null {
  try {
    const parsed = JSON.parse(jsonText) as Partial<AppState>;
    if (!parsed || typeof parsed !== "object" || !parsed.profile || !parsed.academic) {
      return null;
    }
    const normalized = normalizeState(parsed);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    }
    return normalized;
  } catch {
    return null;
  }
}

function syncDocumentEnvironment(state: AppState): void {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", state.settings.theme);
    document.documentElement.setAttribute("data-motion", state.settings.motion);
    document.documentElement.style.setProperty(
      "--tooltip-delay",
      `${state.settings.tooltipDelayMs}ms`
    );
  }
  soundEngine.configure({
    enabled: Boolean(state.settings.soundEnabled),
    volume: Number(state.settings.masterVolume ?? 0.65),
  });
}

interface AppStoreContextValue {
  state: AppState;
  hydrated: boolean;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  setView: (view: AppView) => void;
  setSession: (patch: Partial<AppSession>) => void;
  updateProfile: (patch: Partial<AppProfile>) => void;
  updateSettings: (patch: Partial<AppSettings>) => void;
  addExperience: (deltaXP: number, bonusPP?: number) => { leveledUp: boolean; newLevel: number };
  exchangePumaPesosForClaw: (claws?: number) => boolean;
  resetProgress: () => void;
  importState: (jsonText: string) => boolean;
  exportState: () => string;
  logout: () => void;
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export function AppStoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => cloneDefaultState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadInitialState();
    setState(loaded);
    syncDocumentEnvironment(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
    syncDocumentEnvironment(state);
  }, [state, hydrated]);

  const setView = useCallback((view: AppView) => {
    setState((prev) => ({
      ...prev,
      session: { ...prev.session, currentView: view },
    }));
  }, []);

  const setSession = useCallback((patch: Partial<AppSession>) => {
    setState((prev) => ({
      ...prev,
      session: { ...prev.session, ...patch },
    }));
  }, []);

  const updateProfile = useCallback((patch: Partial<AppProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...patch,
        stats: patch.stats ? { ...prev.profile.stats, ...patch.stats } : prev.profile.stats,
      },
      session: patch.role ? { ...prev.session, role: patch.role } : prev.session,
    }));
  }, []);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const addExperience = useCallback((deltaXP: number, bonusPP = 0) => {
    let leveledUp = false;
    let finalLevel = 1;

    setState((prev) => {
      let level = prev.profile.stats.level;
      let xp = prev.profile.stats.xp + Math.max(0, Math.floor(deltaXP));
      let crystalClaws = prev.profile.stats.crystalClaws;
      const pumaPesos = prev.profile.stats.pumaPesos + Math.max(0, Math.floor(bonusPP));

      while (level < MAX_LEVEL && xp >= xpForLevel(level)) {
        xp -= xpForLevel(level);
        level += 1;
        crystalClaws += 1;
        leveledUp = true;
      }

      if (level >= MAX_LEVEL) {
        level = MAX_LEVEL;
        xp = Math.min(xp, xpForLevel(MAX_LEVEL));
      }

      finalLevel = level;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          stats: {
            ...prev.profile.stats,
            level,
            xp,
            pumaPesos,
            crystalClaws,
          },
        },
      };
    });

    if (leveledUp) {
      soundEngine.levelUp();
    } else if (bonusPP > 0 || deltaXP > 0) {
      soundEngine.coin();
    }

    return { leveledUp, newLevel: finalLevel };
  }, []);

  const exchangePumaPesosForClaw = useCallback((claws = 1) => {
    const qty = Math.max(1, Math.floor(claws));
    const cost = qty * PP_PER_CRYSTAL_CLAW;
    let success = false;

    setState((prev) => {
      if (prev.profile.stats.pumaPesos < cost) {
        return prev;
      }
      success = true;
      return {
        ...prev,
        profile: {
          ...prev.profile,
          stats: {
            ...prev.profile.stats,
            pumaPesos: prev.profile.stats.pumaPesos - cost,
            crystalClaws: prev.profile.stats.crystalClaws + qty,
          },
        },
      };
    });

    if (success) {
      soundEngine.coin();
    } else {
      soundEngine.error();
    }
    return success;
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = cloneDefaultState();
    setState(fresh);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      } catch {
        // ignore
      }
    }
    syncDocumentEnvironment(fresh);
  }, []);

  const importState = useCallback((jsonText: string) => {
    const imported = importStateJSON(jsonText);
    if (!imported) {
      soundEngine.error();
      return false;
    }
    setState(imported);
    syncDocumentEnvironment(imported);
    soundEngine.coin();
    return true;
  }, []);

  const exportState = useCallback(() => {
    return exportStateJSON(state);
  }, [state]);

  const logout = useCallback(() => {
    soundEngine.click();
    setState((prev) => ({
      ...prev,
      session: {
        ...prev.session,
        isAuthenticated: false,
        currentView: 1,
      },
    }));
  }, []);

  const value = useMemo<AppStoreContextValue>(
    () => ({
      state,
      hydrated,
      setState,
      setView,
      setSession,
      updateProfile,
      updateSettings,
      addExperience,
      exchangePumaPesosForClaw,
      resetProgress,
      importState,
      exportState,
      logout,
    }),
    [
      state,
      hydrated,
      setView,
      setSession,
      updateProfile,
      updateSettings,
      addExperience,
      exchangePumaPesosForClaw,
      resetProgress,
      importState,
      exportState,
      logout,
    ]
  );

  return React.createElement(AppStoreContext.Provider, { value }, children);
}

export function useAppStore(): AppStoreContextValue {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error("useAppStore debe usarse dentro de AppStoreProvider");
  }
  return ctx;
}
