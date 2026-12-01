# 00-shared-contract: Contrato Compartido de Plataforma Educativa

## 1. Arquitectura Sin Supabase (100% Local-First)
- **Prohibido** importar `@supabase/supabase-js`, `src/lib/supabase.ts`, `src/lib/storage/cloudSync.ts` o `src/lib/storage/powershellBridge.ts`.
- Toda la persistencia vive en `localStorage` bajo la clave unificada `edu_meta_platform_v2` administrada por `src/store/appStore.ts`.
- Se soporta exportación/importación JSON (`exportStateJSON` / `importStateJSON`) y migración automática desde `plataforma-progreso-v1-*` y `plataforma-sesion-v1`.

## 2. Economía Unificada y Progresión
- Fórmula de experiencia requerida por nivel:
  `xpForLevel(lvl) = 100 + 10 * lvl` (tope máximo de nivel: `9999`).
- Al subir de nivel, se garantiza `+1` `crystalClaws` (Garrita de Cristal) por cada nivel subido.
- Tasa de canje oficial: **`50 PP = 1 Garrita`** (`50 pumaPesos` -> `1 crystalClaws`).

## 3. Reglas de Diseño UI, Accesibilidad y Sketch Doodle
- **Cero clases Tailwind de colores con nombre** (`bg-white`, `text-white`, `bg-gray-200`, `text-slate-900`, etc.). Usar hex explícitos (`#FEFEFA`, `#123850`, `#D69A3F`, `#1E6BFF`, `#FFD500`, `#00C853`, `#FF3366`, `#9C27B0`, `#FBF6EA`) o variables CSS (`var(--bg-paper)`, `var(--ink)`, `var(--gold)`, `var(--card-bg)`, etc.).
- **Cero emojis pictográficos** (`[\u{1F300}-\u{1FAFF}]`). Toda iconografía debe ser SVG inline limpio o GIFs de `/assets/gifs-110/`.
- **Tooltips**: Todos los controles iconográficos llevan `data-tooltip="..."` (y opcionalmente `data-tooltip-pos="bottom"`) respetando `--tooltip-delay`.
- **Botones**: Todo `<button>` lleva explícitamente `type="button"` (salvo `type="submit"` en formularios).
- **Contraste**: Nunca usar `bg-[#D69A3F]` con `text-[#FEFEFA]` (usar tinta `#123850` sobre oro `#D69A3F`).
- **Temas**: Soportar `doodle-kidcore`, `ink-night` y `high-contrast` vía `data-theme` en `<html>`.
- **Movimiento**: Soportar `full`, `balanced` y `reduced` vía `data-motion` en `<html>` y `@media (prefers-reduced-motion: reduce)`.
