export const ASSETS_GAMIFICATION = {
  nodos: {
    locked: "/assets/gamification/node-locked.png",
    active: "/assets/gamification/node-active.png",
    completed: "/assets/gamification/node-completed.png",
    boss: "/assets/gamification/node-boss.png",
    chest: "/assets/gamification/node-chest.png",
    campusDecor: "/assets/gamification/campus-decor.png",
  },
  economia: {
    coinPumaPeso: "/assets/gamification/coin-puma-peso.png",
    coinBagPile: "/assets/gamification/coin-bag-pile.png",
    gemGarritaCristal: "/assets/gamification/gem-garrita-cristal.png",
    streakFire: "/assets/gamification/icon-streak-fire.png",
    streakFrozen: "/assets/gamification/icon-streak-frozen.png",
    heartEnergy: "/assets/gamification/icon-heart-energy.png",
    heartInfinite: "/assets/gamification/icon-heart-infinite.png",
    xpBooster: "/assets/gamification/icon-xp-booster.png",
  },
  mascotas: {
    pumaM: "/assets/gamification/mascot-puma-m.png",
    pumaF: "/assets/gamification/mascot-puma-f.png",
    pumaHappy: "/assets/gamification/mascot-puma-happy.png",
    pumaThinking: "/assets/gamification/mascot-puma-thinking.png",
    pumaSurprised: "/assets/gamification/mascot-puma-surprised.png",
  },
  mentores: {
    euler: "/assets/gamification/mentor-euler.png",
    newton: "/assets/gamification/mentor-newton.png",
    einstein: "/assets/gamification/mentor-einstein.png",
    noether: "/assets/gamification/mentor-noether.png",
    gauss: "/assets/gamification/mentor-gauss.png",
    maxwell: "/assets/gamification/mentor-maxwell.png",
    tesla: "/assets/gamification/mentor-tesla.png",
    curie: "/assets/gamification/mentor-curie.png",
    feynman: "/assets/gamification/mentor-feynman.png",
    turing: "/assets/gamification/mentor-turing.png",
  },
} as const;

const MAPA_SPRITES_MENTORES_25D: Record<string, string> = {
  "puma-ingeniero": ASSETS_GAMIFICATION.mascotas.pumaM,
  "puma-ingeniera": ASSETS_GAMIFICATION.mascotas.pumaF,
  euler: ASSETS_GAMIFICATION.mentores.euler,
  newton: ASSETS_GAMIFICATION.mentores.newton,
  einstein: ASSETS_GAMIFICATION.mentores.einstein,
  noether: ASSETS_GAMIFICATION.mentores.noether,
  gauss: ASSETS_GAMIFICATION.mentores.gauss,
  maxwell: ASSETS_GAMIFICATION.mentores.maxwell,
  "nikola-tesla": ASSETS_GAMIFICATION.mentores.tesla,
  "marie-curie": ASSETS_GAMIFICATION.mentores.curie,
  feynman: ASSETS_GAMIFICATION.mentores.feynman,
  "alan-turing": ASSETS_GAMIFICATION.mentores.turing,
};

export function obtenerSpriteMentor25D(mentorId?: string): string | null {
  if (!mentorId) return null;
  return MAPA_SPRITES_MENTORES_25D[mentorId] ?? null;
}

export type EmocionMascota = "neutral" | "happy" | "thinking" | "surprised";

export function obtenerSpriteMascotaPorEmocion(
  emocion: EmocionMascota = "neutral",
  mentorId?: string
): string {
  if (emocion === "happy") return ASSETS_GAMIFICATION.mascotas.pumaHappy;
  if (emocion === "thinking") return ASSETS_GAMIFICATION.mascotas.pumaThinking;
  if (emocion === "surprised") return ASSETS_GAMIFICATION.mascotas.pumaSurprised;
  if (mentorId === "puma-ingeniera") return ASSETS_GAMIFICATION.mascotas.pumaF;
  return obtenerSpriteMentor25D(mentorId) ?? ASSETS_GAMIFICATION.mascotas.pumaM;
}
