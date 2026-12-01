"use client";

import Link from "next/link";
import React, { useMemo } from "react";
import { Hub52Campos } from "@/components/fields/Hub52Campos";
import { launchConfetti } from "@/components/meta/ConfettiCanvas";
import {
  IconTooltipButton,
  PureIcon,
  type PureIconName,
} from "@/components/meta/PureIcons";
import { SvgAssetArt } from "@/components/meta/SvgAssetBank";
import type { FieldProgressState } from "@/data/fieldsTypes";
import {
  STEM_ACHIEVEMENTS_18,
  STEM_MENTORS_20,
  STEM_MISSIONS_15,
  STEM_REFERENTS_110,
  STEM_SHOP_18,
  STEM_SUBJECTS_15,
  type ReferentCategory,
  type StemMetricKey,
} from "@/data/stemCatalog110";
import { soundEngine } from "@/lib/soundEngine";
import { PP_PER_CRYSTAL_CLAW, useAppStore } from "@/store/appStore";

export interface GlobalWallViewProps {
  onOpenNode: (subjectId: string, nodeIndex: number) => void;
}

type GlobalTabId =
  | "materias"
  | "campos52"
  | "mentores"
  | "tienda"
  | "logros"
  | "misiones"
  | "galeria";

const GLOBAL_TABS: Array<{ id: GlobalTabId; icon: PureIconName; label: string }> = [
  { id: "materias", icon: "map", label: "Mapa 15 Materias" },
  { id: "campos52", icon: "dag", label: "52 Campos & DAG" },
  { id: "mentores", icon: "mentors", label: "20 Mentores" },
  { id: "tienda", icon: "shop", label: "Tienda & Canje" },
  { id: "logros", icon: "trophy", label: "18 Logros" },
  { id: "misiones", icon: "target", label: "15 Misiones" },
  { id: "galeria", icon: "gallery", label: "Galería 110 GIFs" },
];

const GALLERY_CATEGORIES: Array<"Todos" | ReferentCategory> = [
  "Todos",
  "Materias",
  "Mentores",
  "Tienda",
  "Logros",
  "Misiones",
  "Lobby",
  "Stickers",
];

// Serpentine vertical offsets for the 5 nodes in each Candy Crush subject card
const SERPENTINE_Y_OFFSETS = [0, -14, 12, -14, 0] as const;

export function GlobalWallView({ onOpenNode }: GlobalWallViewProps) {
  const {
    state,
    setState,
    setSession,
    addExperience,
    exchangePumaPesosForClaw,
  } = useAppStore();

  const activeTab = (
    GLOBAL_TABS.some((t) => t.id === state.session.globalTab)
      ? state.session.globalTab
      : "materias"
  ) as GlobalTabId;

  const query = (state.session.searchQuery ?? "").trim().toLowerCase();

  // Compute live metrics for achievements and missions
  const metrics = useMemo<Record<StemMetricKey, number>>(() => {
    const entries = Object.entries(state.academic.nodeProgress ?? {});
    const completed = entries.filter(([, stars]) => stars > 0);
    const threeStar = entries.filter(([, stars]) => stars >= 3);
    const subjectsSet = new Set(completed.map(([key]) => key.split("-")[0]));
    return {
      nodesCompleted: completed.length,
      threeStarNodes: threeStar.length,
      streak: state.profile.stats.streak,
      level: state.profile.stats.level,
      unlockedMentors: state.academic.unlockedMentors.length,
      inventoryCount: state.academic.inventory.length,
      pumaPesos: state.profile.stats.pumaPesos,
      xp: state.profile.stats.xp,
      subjectsStarted: subjectsSet.size,
    };
  }, [
    state.academic.inventory.length,
    state.academic.nodeProgress,
    state.academic.unlockedMentors.length,
    state.profile.stats.level,
    state.profile.stats.pumaPesos,
    state.profile.stats.streak,
    state.profile.stats.xp,
  ]);

  const handleUnlockMentor = (mentorId: string, clawCost: number) => {
    if (state.academic.unlockedMentors.includes(mentorId)) {
      soundEngine.click();
      setState((prev) => ({
        ...prev,
        academic: { ...prev.academic, activeMentorId: mentorId },
      }));
      return;
    }
    if (state.profile.stats.crystalClaws < clawCost) {
      soundEngine.error();
      return;
    }
    soundEngine.coin();
    launchConfetti(45);
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        stats: {
          ...prev.profile.stats,
          crystalClaws: prev.profile.stats.crystalClaws - clawCost,
        },
      },
      academic: {
        ...prev.academic,
        unlockedMentors: [...prev.academic.unlockedMentors, mentorId],
        activeMentorId: mentorId,
      },
    }));
  };

  const handleBuyShopItem = (itemId: string, costPP: number, costClaws: number) => {
    if (state.academic.inventory.includes(itemId)) {
      soundEngine.click();
      return;
    }
    if (
      state.profile.stats.pumaPesos < costPP ||
      state.profile.stats.crystalClaws < costClaws
    ) {
      soundEngine.error();
      return;
    }
    soundEngine.coin();
    launchConfetti(40);
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        stats: {
          ...prev.profile.stats,
          pumaPesos: prev.profile.stats.pumaPesos - costPP,
          crystalClaws: prev.profile.stats.crystalClaws - costClaws,
        },
      },
      academic: {
        ...prev.academic,
        inventory: [...prev.academic.inventory, itemId],
      },
    }));
  };

  const handleClaimAchievement = (achId: string, rewardPP: number, rewardClaws: number) => {
    if (state.academic.achievements.includes(achId)) return;
    soundEngine.levelUp();
    launchConfetti(65);
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        stats: {
          ...prev.profile.stats,
          pumaPesos: prev.profile.stats.pumaPesos + rewardPP,
          crystalClaws: prev.profile.stats.crystalClaws + rewardClaws,
        },
      },
      academic: {
        ...prev.academic,
        achievements: [...prev.academic.achievements, achId],
      },
    }));
  };

  const handleClaimMission = (
    misId: string,
    rewardXP: number,
    rewardPP: number,
    rewardClaws: number
  ) => {
    if (state.academic.claimedMissions.includes(misId)) return;
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        stats: {
          ...prev.profile.stats,
          crystalClaws: prev.profile.stats.crystalClaws + rewardClaws,
        },
      },
      academic: {
        ...prev.academic,
        claimedMissions: [...prev.academic.claimedMissions, misId],
      },
    }));
    addExperience(rewardXP, rewardPP);
    soundEngine.levelUp();
    launchConfetti(70);
  };

  return (
    <div className="space-y-4">
      {/* Sub-navigation bar with pure icons and tooltips */}
      <div className="doodle-card-sm flex flex-wrap items-center justify-between gap-2 bg-[#FEFEFA] p-2.5">
        <div className="flex flex-wrap items-center gap-2">
          {GLOBAL_TABS.map((tab) => (
            <IconTooltipButton
              key={tab.id}
              icon={tab.icon}
              tooltip={tab.label}
              label={tab.label}
              active={activeTab === tab.id}
              tooltipPos="bottom"
              onClick={() => {
                soundEngine.click();
                setSession({ globalTab: tab.id });
              }}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs font-black text-[#123850]">
          <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#123850] bg-[#FEF3C7] px-2.5 py-1">
            <PureIcon name="coin" size={14} />
            {state.profile.stats.pumaPesos} PP
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#123850] bg-[#DAEEFC] px-2.5 py-1">
            <PureIcon name="claw" size={14} />
            {state.profile.stats.crystalClaws} Garritas
          </span>
        </div>
      </div>

      {/* Tab 1: Candy Crush Serpentine Map of 15 STEM Subjects */}
      {activeTab === "materias" && (
        <div className="stagger-in space-y-4">
          {STEM_SUBJECTS_15.filter(
            (s) =>
              !query ||
              s.name.toLowerCase().includes(query) ||
              s.subtitle.toLowerCase().includes(query)
          ).map((sub) => {
            const completedInSub = [1, 2, 3, 4, 5].filter(
              (idx) => (state.academic.nodeProgress[`${sub.id}-${idx}`] ?? 0) > 0
            ).length;

            return (
              <article
                key={sub.id}
                className="doodle-card relative overflow-hidden p-4 sm:p-5"
                style={{ backgroundColor: sub.pastelBg }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <SvgAssetArt
                      id={sub.id}
                      title={sub.shortName}
                      accent={sub.accent}
                      className="h-14 w-14 shrink-0"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-full border border-[#123850] px-2.5 py-0.5 text-[11px] font-black text-[#123850]"
                          style={{ backgroundColor: sub.badgeBg }}
                        >
                          {sub.difficultyLabel}
                        </span>
                        <span className="rounded-full border border-[#123850] bg-[#FEFEFA] px-2 py-0.5 text-[11px] font-extrabold text-[#123850]">
                          {completedInSub}/5 Nodos
                        </span>
                      </div>
                      <h3 className="font-doodle mt-0.5 text-xl font-bold text-[#123850]">
                        {sub.order}. {sub.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#123850]/80">
                        {sub.subtitle}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/campo/${sub.campoSlug}`}
                    className="doodle-btn inline-flex items-center gap-1.5 bg-[#FEFEFA] px-3.5 py-2 text-xs font-black text-[#123850]"
                  >
                    <PureIcon name="dag" size={15} />
                    <span>Laboratorio {sub.campoId}</span>
                  </Link>
                </div>

                {/* Hand-drawn Candy Crush serpentine path */}
                <div
                  className="relative mt-4 rounded-2xl border-2 border-[#123850] px-3 py-6 sm:px-6"
                  style={{ backgroundColor: sub.pastelTint }}
                >
                  <svg
                    viewBox="0 0 600 70"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-1/2 h-14 w-[calc(100%-3rem)] -translate-y-1/2"
                  >
                    <path
                      d="M 20 35 Q 95 5, 165 35 T 305 35 T 445 35 T 580 35"
                      fill="none"
                      stroke="#123850"
                      strokeWidth="4"
                      strokeDasharray="10 8"
                      strokeLinecap="round"
                      opacity="0.45"
                    />
                  </svg>

                  <div className="relative z-10 grid grid-cols-5 items-center gap-2">
                    {[1, 2, 3, 4, 5].map((nodeIdx) => {
                      const stars =
                        state.academic.nodeProgress[`${sub.id}-${nodeIdx}`] ?? 0;
                      const prevStars =
                        nodeIdx === 1
                          ? 1
                          : state.academic.nodeProgress[
                              `${sub.id}-${nodeIdx - 1}`
                            ] ?? 0;
                      const unlocked = nodeIdx === 1 || prevStars > 0;
                      const isBossChest = nodeIdx === 5;
                      const yOffset = SERPENTINE_Y_OFFSETS[nodeIdx - 1];

                      return (
                        <div
                          key={`${sub.id}-node-${nodeIdx}`}
                          className="flex flex-col items-center gap-1.5"
                          style={{ transform: `translateY(${yOffset}px)` }}
                        >
                          <button
                            type="button"
                            disabled={!unlocked}
                            data-tooltip={`${sub.nodeTitles[nodeIdx - 1]} (${stars}/3)`}
                            aria-label={`${sub.name} Nodo ${nodeIdx}: ${sub.nodeTitles[nodeIdx - 1]}`}
                            onClick={() => {
                              soundEngine.click();
                              onOpenNode(sub.id, nodeIdx);
                            }}
                            className="node-btn relative flex h-13 w-13 items-center justify-center rounded-2xl border-2 border-[#123850] font-doodle text-lg font-bold shadow-[3px_3px_0_#123850] sm:h-15 sm:w-15"
                            style={{
                              backgroundColor: !unlocked
                                ? "#E8E4DA"
                                : stars > 0
                                  ? "#00C853"
                                  : isBossChest
                                    ? "#FFD500"
                                    : "#FEFEFA",
                              color:
                                unlocked && stars > 0 ? "#FEFEFA" : "#123850",
                            }}
                          >
                            {isBossChest ? (
                              <PureIcon name="gift" size={24} />
                            ) : (
                              <span>{nodeIdx}</span>
                            )}
                          </button>

                          {/* Stars indicator */}
                          <div className="flex items-center gap-0.5 rounded-full border border-[#123850] bg-[#FEFEFA] px-1.5 py-0.5">
                            {[1, 2, 3].map((s) => (
                              <PureIcon
                                key={s}
                                name="star"
                                size={11}
                                filled={s <= stars}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Tab 2: 52 Campos + DAG */}
      {activeTab === "campos52" && (
        <div className="stagger-in">
          <Hub52Campos
            fieldsProgress={
              (state.academic.fieldsProgress ?? {}) as Record<
                string,
                FieldProgressState
              >
            }
          />
        </div>
      )}

      {/* Tab 3: 20 Mentores */}
      {activeTab === "mentores" && (
        <div className="stagger-in grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STEM_MENTORS_20.filter(
            (m) =>
              !query ||
              m.name.toLowerCase().includes(query) ||
              m.specialty.toLowerCase().includes(query)
          ).map((mentor) => {
            const unlocked = state.academic.unlockedMentors.includes(mentor.id);
            const active = state.academic.activeMentorId === mentor.id;
            const canAfford =
              state.profile.stats.crystalClaws >= mentor.clawCost;

            return (
              <article
                key={mentor.id}
                className="doodle-card-sm flex flex-col justify-between gap-3 bg-[#FEFEFA] p-4"
              >
                <div className="flex items-start gap-3">
                  <SvgAssetArt
                    id={mentor.id}
                    title={mentor.name}
                    accent={mentor.accent}
                    className="h-16 w-16 shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="rounded-full border border-[#123850] bg-[#FBF6EA] px-2 py-0.5 text-[10px] font-black text-[#123850]">
                      {mentor.era} · +{mentor.xpBonusPct}% XP
                    </span>
                    <h3 className="font-doodle mt-1 truncate text-lg font-bold text-[#123850]">
                      {mentor.name}
                    </h3>
                    <p className="text-xs font-bold text-[#123850]/80">
                      {mentor.specialty}
                    </p>
                  </div>
                </div>

                <p className="rounded-xl border border-[#123850]/30 bg-[#FBF6EA] p-2.5 text-xs italic text-[#123850]">
                  &ldquo;{mentor.quote}&rdquo;
                </p>

                <button
                  type="button"
                  disabled={!unlocked && !canAfford}
                  onClick={() => handleUnlockMentor(mentor.id, mentor.clawCost)}
                  className="doodle-btn inline-flex w-full items-center justify-center gap-2 py-2 text-xs font-black"
                  style={{
                    backgroundColor: active
                      ? "#00C853"
                      : unlocked
                        ? "#1E6BFF"
                        : "#FFD500",
                    color: active || unlocked ? "#FEFEFA" : "#123850",
                  }}
                >
                  <PureIcon
                    name={active ? "check" : unlocked ? "user" : "claw"}
                    size={15}
                  />
                  <span>
                    {active
                      ? "Equipado"
                      : unlocked
                        ? "Equipar Mentor"
                        : `Desbloquear (${mentor.clawCost} Garritas)`}
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Tab 4: Tienda (Conversor + 18 items) */}
      {activeTab === "tienda" && (
        <div className="stagger-in space-y-4">
          {/* Converter 50 PP -> 1 Claw */}
          <div className="doodle-card-sm flex flex-wrap items-center justify-between gap-3 bg-[#FEF3C7] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#123850] bg-[#FEFEFA]">
                <PureIcon name="claw" size={24} />
              </div>
              <div>
                <h3 className="font-doodle text-lg font-bold text-[#123850]">
                  Conversor de Garritas de Cristal
                </h3>
                <p className="text-xs font-semibold text-[#123850]/85">
                  Canjea {PP_PER_CRYSTAL_CLAW} Puma Pesos por 1 Garrita de Cristal
                  para desbloquear mentores y reliquias.
                </p>
              </div>
            </div>
            <button
              type="button"
              disabled={state.profile.stats.pumaPesos < PP_PER_CRYSTAL_CLAW}
              onClick={() => {
                const ok = exchangePumaPesosForClaw(1);
                if (ok) launchConfetti(30);
              }}
              className="doodle-btn inline-flex items-center gap-2 bg-[#1E6BFF] px-4 py-2.5 text-xs font-black text-[#FEFEFA] disabled:opacity-50"
            >
              <PureIcon name="coin" size={15} />
              <span>Canjear {PP_PER_CRYSTAL_CLAW} PP → 1 Garrita</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STEM_SHOP_18.filter(
              (item) =>
                !query ||
                item.name.toLowerCase().includes(query) ||
                item.description.toLowerCase().includes(query)
            ).map((item) => {
              const owned = state.academic.inventory.includes(item.id);
              const affordable =
                state.profile.stats.pumaPesos >= item.costPP &&
                state.profile.stats.crystalClaws >= item.costClaws;

              return (
                <article
                  key={item.id}
                  className="doodle-card-sm flex flex-col justify-between gap-3 bg-[#FEFEFA] p-4"
                >
                  <div className="flex items-start gap-3">
                    <SvgAssetArt
                      id={item.id}
                      title={item.name}
                      accent={item.accent}
                      className="h-14 w-14 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="rounded-full border border-[#123850] bg-[#FBF6EA] px-2 py-0.5 text-[10px] font-black text-[#123850]">
                        {item.category}
                      </span>
                      <h4 className="font-doodle mt-1 text-base font-bold text-[#123850]">
                        {item.name}
                      </h4>
                      <p className="text-xs font-semibold text-[#123850]/80">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={owned || !affordable}
                    onClick={() =>
                      handleBuyShopItem(item.id, item.costPP, item.costClaws)
                    }
                    className="doodle-btn inline-flex w-full items-center justify-center gap-2 py-2 text-xs font-black disabled:opacity-60"
                    style={{
                      backgroundColor: owned ? "#DCF5E5" : "#FFD500",
                      color: "#123850",
                    }}
                  >
                    <PureIcon
                      name={
                        owned ? "check" : item.costClaws > 0 ? "claw" : "coin"
                      }
                      size={15}
                    />
                    <span>
                      {owned
                        ? "En Inventario"
                        : item.costClaws > 0
                          ? `Comprar (${item.costClaws} Garritas)`
                          : `Comprar (${item.costPP} PP)`}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 5: 18 Logros */}
      {activeTab === "logros" && (
        <div className="stagger-in grid grid-cols-1 gap-4 sm:grid-cols-2">
          {STEM_ACHIEVEMENTS_18.filter(
            (a) =>
              !query ||
              a.title.toLowerCase().includes(query) ||
              a.description.toLowerCase().includes(query)
          ).map((ach) => {
            const val = metrics[ach.metricKey] ?? 0;
            const pct = Math.min(100, Math.round((val / ach.target) * 100));
            const unlocked = state.academic.achievements.includes(ach.id);
            const readyToClaim = !unlocked && val >= ach.target;

            return (
              <article
                key={ach.id}
                className="doodle-card-sm flex flex-col justify-between gap-3 bg-[#FEFEFA] p-4"
              >
                <div className="flex items-start gap-3">
                  <SvgAssetArt
                    id={ach.id}
                    title={ach.title}
                    accent={ach.accent}
                    className="h-14 w-14 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-doodle text-lg font-bold text-[#123850]">
                        {ach.title}
                      </h4>
                      <span className="rounded-full border border-[#123850] bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-black text-[#123850]">
                        +{ach.rewardPP} PP
                        {ach.rewardClaws > 0 ? ` · +${ach.rewardClaws}G` : ""}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#123850]/80">
                      {ach.description}
                    </p>
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-[11px] font-black text-[#123850]">
                    <span>Progreso</span>
                    <span>
                      {Math.min(val, ach.target)}/{ach.target} ({pct}%)
                    </span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border-2 border-[#123850] bg-[#FBF6EA]">
                    <div
                      className="h-full transition-all duration-500"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: unlocked ? "#00C853" : "#1E6BFF",
                      }}
                    />
                  </div>
                </div>

                {readyToClaim ? (
                  <button
                    type="button"
                    onClick={() =>
                      handleClaimAchievement(
                        ach.id,
                        ach.rewardPP,
                        ach.rewardClaws
                      )
                    }
                    className="doodle-btn inline-flex w-full items-center justify-center gap-2 bg-[#FFD500] py-2 text-xs font-black text-[#123850]"
                  >
                    <PureIcon name="trophy" size={15} />
                    <span>Reclamar Logro</span>
                  </button>
                ) : unlocked ? (
                  <div className="inline-flex items-center gap-1.5 text-xs font-black text-[#2D8A56]">
                    <PureIcon name="check" size={15} />
                    <span>Logro Desbloqueado</span>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}

      {/* Tab 6: 15 Misiones */}
      {activeTab === "misiones" && (
        <div className="stagger-in space-y-3">
          {STEM_MISSIONS_15.filter(
            (m) =>
              !query ||
              m.title.toLowerCase().includes(query) ||
              m.description.toLowerCase().includes(query)
          ).map((mis) => {
            const val = metrics[mis.metricKey] ?? 0;
            const pct = Math.min(100, Math.round((val / mis.target) * 100));
            const claimed = state.academic.claimedMissions.includes(mis.id);
            const canClaim = !claimed && val >= mis.target;

            return (
              <article
                key={mis.id}
                className="doodle-card-sm flex flex-col justify-between gap-3 bg-[#FEFEFA] p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-3">
                  <SvgAssetArt
                    id={mis.id}
                    title={mis.title}
                    accent={mis.accent}
                    className="h-14 w-14 shrink-0"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#123850] bg-[#DAEEFC] px-2 py-0.5 text-[10px] font-black text-[#123850]">
                        {mis.cadence}
                      </span>
                      <span className="text-xs font-black text-[#123850]">
                        +{mis.rewardXP} XP · +{mis.rewardPP} PP
                        {mis.rewardClaws > 0
                          ? ` · +${mis.rewardClaws} Garritas`
                          : ""}
                      </span>
                    </div>
                    <h4 className="font-doodle text-lg font-bold text-[#123850]">
                      {mis.title}
                    </h4>
                    <p className="text-xs font-semibold text-[#123850]/80">
                      {mis.description} ({Math.min(val, mis.target)}/{mis.target})
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <div className="w-24">
                    <div className="h-2.5 w-full overflow-hidden rounded-full border border-[#123850] bg-[#FBF6EA]">
                      <div
                        className="h-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: claimed ? "#00C853" : "#D69A3F",
                        }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={!canClaim}
                    onClick={() =>
                      handleClaimMission(
                        mis.id,
                        mis.rewardXP,
                        mis.rewardPP,
                        mis.rewardClaws
                      )
                    }
                    className="doodle-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-black disabled:opacity-55"
                    style={{
                      backgroundColor: claimed
                        ? "#DCF5E5"
                        : canClaim
                          ? "#00C853"
                          : "#FBF6EA",
                      color: canClaim ? "#FEFEFA" : "#123850",
                    }}
                  >
                    <PureIcon name={claimed ? "check" : "gift"} size={14} />
                    <span>
                      {claimed
                        ? "Reclamada"
                        : canClaim
                          ? "Reclamar"
                          : "En curso"}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Tab 7: Galería de 110 Referentes Animados */}
      {activeTab === "galeria" && (
        <div className="stagger-in space-y-4">
          <div className="doodle-card-sm flex flex-wrap items-center justify-between gap-2 bg-[#FEFEFA] p-3">
            <div className="flex flex-wrap gap-1.5">
              {GALLERY_CATEGORIES.map((cat) => {
                const active = (state.session.galleryFilter || "Todos") === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      soundEngine.click();
                      setSession({ galleryFilter: cat });
                    }}
                    className="doodle-btn px-3 py-1.5 text-xs font-black"
                    style={{
                      backgroundColor: active ? "#1E6BFF" : "#FBF6EA",
                      color: active ? "#FEFEFA" : "#123850",
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-black text-[#123850]">
              {STEM_REFERENTS_110.length} Referentes Animados
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {STEM_REFERENTS_110.filter((item) => {
              const cat = state.session.galleryFilter || "Todos";
              if (cat !== "Todos" && item.category !== cat) return false;
              if (
                query &&
                !item.title.toLowerCase().includes(query) &&
                !item.id.toLowerCase().includes(query)
              ) {
                return false;
              }
              return true;
            }).map((item) => (
              <article
                key={item.id}
                className="doodle-card-sm flex flex-col items-center gap-2 bg-[#FEFEFA] p-3 text-center"
              >
                <SvgAssetArt
                  id={item.id}
                  title={item.title}
                  accent={item.accent}
                  className="h-24 w-24"
                />
                <div className="w-full min-w-0">
                  <span
                    className="inline-block rounded-full border border-[#123850] px-2 py-0.5 text-[10px] font-black text-[#FEFEFA]"
                    style={{ backgroundColor: item.accent }}
                  >
                    {item.category} · {item.id}
                  </span>
                  <h4 className="font-doodle mt-1 truncate text-sm font-bold text-[#123850]">
                    {item.title}
                  </h4>
                  <p className="truncate text-[11px] font-semibold text-[#123850]/75">
                    {item.subtitle}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
