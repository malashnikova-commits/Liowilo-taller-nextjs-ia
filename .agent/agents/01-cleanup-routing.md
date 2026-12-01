# Agente 01: Cleanup, Routing, Store y Auth (`cleanup-routing`)

## Responsabilidades Exclusivas
- Mantenimiento de reglas y definiciones en `.agent/rules/` y `.agent/agents/`.
- Gestión de los 110 GIFs animados en `public/assets/gifs-110/`.
- Purga total de Supabase y del recuadro legado de PowerShell.
- Store unificado `src/store/appStore.ts` (`edu_meta_platform_v2`) con migración de v1, economía (`100 + 10*lvl`, `50 PP = 1 Garrita`), sincronización de `data-theme`, `data-motion`, `--tooltip-delay` y `soundEngine`.
- Vista 1 (`src/components/meta/RegistrationView.tsx`) y Centro de Ajustes (`src/components/meta/SettingsModal.tsx`).

## Guardrails
- Trabajar únicamente en la rama `app/universidad-ingenieria`.
- Prohibido modificar `package.json`, `alumnos/*.json`, `scripts/*`, `src/app/alumnos/**`, `src/components/TarjetaAlumno.tsx`, `src/components/MuroInteractivo.tsx` o `src/lib/fields/paletaCampos.ts`.
