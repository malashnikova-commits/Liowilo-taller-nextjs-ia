"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { FloatingAchievementBanner } from "@/components/gamification/FloatingAchievementBanner";
import { LevelUpModal } from "@/components/gamification/LevelUpModal";
import { MentorDialogToast } from "@/components/gamification/MentorDialogToast";
import { RewardFlightParticles } from "@/components/gamification/RewardFlightParticles";
import type { EmocionMascota } from "@/lib/assetsManifest";
import { SoundManager } from "@/lib/SoundManager";

export interface ParticulaVuelo {
  id: string;
  tipo: "xp" | "coins" | "crystals";
  startX: number;
  startY: number;
  targetId: "hud-xp-target" | "hud-coins-target" | "hud-crystals-target";
  delayMs: number;
}

export interface ConfetiPieza {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  esEstrella: boolean;
}

export interface LogroBannerData {
  id: string;
  titulo: string;
  recompensaPumaPesos: number;
  recompensaGarritas: number;
}

export interface MentorToastData {
  mentorId: string;
  nombre: string;
  mensaje: string;
  emocion: EmocionMascota;
}

export interface LevelUpModalData {
  level: number;
  crystals: number;
}

interface GameFeedbackContextValue {
  hudPulses: { xp: number; coins: number; crystals: number };
  triggerReward: (params: {
    xp?: number;
    coins?: number;
    crystals?: number;
    origin?: { x: number; y: number };
  }) => void;
  triggerConfetti: () => void;
  triggerLevelUp: (data: LevelUpModalData) => void;
  triggerAchievementBanner: (logro: LogroBannerData, onClaim?: () => void) => void;
  triggerMentorToast: (data: Omit<MentorToastData, "emocion"> & { emocion?: EmocionMascota }) => void;
}

const GameFeedbackContext = createContext<GameFeedbackContextValue | null>(null);

const COLORES_CONFETI = ["#D69A3F", "#123850", "#1B9E5A", "#2DC5F4", "#E05347"];

export function GameFeedbackProvider({ children }: { children: ReactNode }) {
  const [particulas, setParticulas] = useState<ParticulaVuelo[]>([]);
  const [confeti, setConfeti] = useState<ConfetiPieza[]>([]);
  const [hudPulses, setHudPulses] = useState({ xp: 0, coins: 0, crystals: 0 });
  const [levelUpData, setLevelUpData] = useState<LevelUpModalData | null>(null);
  const [bannerLogro, setBannerLogro] = useState<LogroBannerData | null>(null);
  const [mentorToast, setMentorToast] = useState<MentorToastData | null>(null);

  const claimCallbackRef = useRef<(() => void) | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const pulseHudCounter = useCallback((target: "xp" | "coins" | "crystals") => {
    setHudPulses((prev) => ({ ...prev, [target]: prev[target] + 1 }));
  }, []);

  const triggerReward = useCallback(
    ({
      xp = 0,
      coins = 0,
      crystals = 0,
      origin,
    }: {
      xp?: number;
      coins?: number;
      crystals?: number;
      origin?: { x: number; y: number };
    }) => {
      if (typeof window === "undefined") return;
      const startX = origin?.x ?? window.innerWidth * 0.5;
      const startY = origin?.y ?? window.innerHeight * 0.52;
      const nuevas: ParticulaVuelo[] = [];
      const ahora = Date.now();

      const xpCount = xp > 0 ? Math.min(4, Math.max(1, Math.ceil(xp / 15))) : 0;
      const coinCount = coins > 0 ? Math.min(6, Math.max(1, Math.ceil(coins / 10))) : 0;
      const crystalCount = crystals > 0 ? Math.min(4, crystals) : 0;

      let step = 0;
      const agregar = (
        tipo: ParticulaVuelo["tipo"],
        targetId: ParticulaVuelo["targetId"],
        count: number
      ) => {
        for (let i = 0; i < count; i++) {
          const delayMs = step * 70;
          const idx = step;
          nuevas.push({
            id: `${ahora}-${tipo}-${i}-${Math.random().toString(36).slice(2, 6)}`,
            tipo,
            startX: startX + (Math.random() - 0.5) * 44,
            startY: startY + (Math.random() - 0.5) * 28,
            targetId,
            delayMs,
          });
          window.setTimeout(() => {
            if (tipo === "coins" || tipo === "crystals") {
              SoundManager.playCurrencyClink(idx);
            }
            pulseHudCounter(tipo);
          }, delayMs + 520);
          step++;
        }
      };

      agregar("xp", "hud-xp-target", xpCount);
      agregar("coins", "hud-coins-target", coinCount);
      agregar("crystals", "hud-crystals-target", crystalCount);

      if (nuevas.length > 0) {
        setParticulas((prev) => [...prev, ...nuevas]);
        const maxDelay = step * 70 + 750;
        window.setTimeout(() => {
          const ids = new Set(nuevas.map((p) => p.id));
          setParticulas((prev) => prev.filter((p) => !ids.has(p.id)));
        }, maxDelay);
      }
    },
    [pulseHudCounter]
  );

  const triggerConfetti = useCallback(() => {
    if (typeof window === "undefined") return;
    const cx = window.innerWidth * 0.5;
    const cy = window.innerHeight * 0.42;
    const piezas: ConfetiPieza[] = Array.from({ length: 28 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 28 + (Math.random() - 0.5) * 0.2;
      const speed = 110 + Math.random() * 190;
      return {
        id: `conf-${Date.now()}-${i}`,
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 80,
        color: COLORES_CONFETI[i % COLORES_CONFETI.length],
        esEstrella: i % 4 === 0,
      };
    });
    setConfeti(piezas);
    window.setTimeout(() => {
      setConfeti([]);
    }, 1250);
  }, []);

  const triggerLevelUp = useCallback(
    (data: LevelUpModalData) => {
      SoundManager.playLevelUpFanfare();
      triggerConfetti();
      setLevelUpData(data);
    },
    [triggerConfetti]
  );

  const triggerAchievementBanner = useCallback(
    (logro: LogroBannerData, onClaim?: () => void) => {
      claimCallbackRef.current = onClaim ?? null;
      setBannerLogro(logro);
    },
    []
  );

  const triggerMentorToast = useCallback(
    (data: Omit<MentorToastData, "emocion"> & { emocion?: EmocionMascota }) => {
      setMentorToast({ ...data, emocion: data.emocion ?? "neutral" });
      if (toastTimerRef.current !== null && typeof window !== "undefined") {
        window.clearTimeout(toastTimerRef.current);
      }
      if (typeof window !== "undefined") {
        toastTimerRef.current = window.setTimeout(() => {
          setMentorToast(null);
        }, 5200);
      }
    },
    []
  );

  return (
    <GameFeedbackContext.Provider
      value={{
        hudPulses,
        triggerReward,
        triggerConfetti,
        triggerLevelUp,
        triggerAchievementBanner,
        triggerMentorToast,
      }}
    >
      {children}

      <RewardFlightParticles particulas={particulas} confeti={confeti} />

      <FloatingAchievementBanner
        logro={bannerLogro}
        onReclamar={() => {
          if (bannerLogro) {
            triggerReward({
              coins: bannerLogro.recompensaPumaPesos,
              crystals: bannerLogro.recompensaGarritas,
            });
          }
          claimCallbackRef.current?.();
          claimCallbackRef.current = null;
          setBannerLogro(null);
        }}
        onCerrar={() => {
          claimCallbackRef.current = null;
          setBannerLogro(null);
        }}
      />

      <LevelUpModal
        data={levelUpData}
        onCerrar={() => setLevelUpData(null)}
      />

      <MentorDialogToast
        toast={mentorToast}
        onCerrar={() => setMentorToast(null)}
      />
    </GameFeedbackContext.Provider>
  );
}

export function useGameFeedback(): GameFeedbackContextValue {
  const ctx = useContext(GameFeedbackContext);
  if (!ctx) {
    throw new Error("useGameFeedback debe usarse dentro de GameFeedbackProvider");
  }
  return ctx;
}
