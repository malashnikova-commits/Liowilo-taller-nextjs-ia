# Agente 04: Motion, WebAudio y QA (`motion-audio-qa`)

## Responsabilidades Exclusivas
- Motor de audio procedural `src/lib/soundEngine.ts` (Web Audio API, sin archivos externos).
- Canvas de confeti Sketch Doodle y filtro SVG `#pencil-sketch` en `src/components/meta/ConfettiCanvas.tsx`, más hook `useCardTilt`.
- Fusión de estilos globales en `src/app/globals.css` (temas `doodle-kidcore`, `ink-night`, `high-contrast`, movimiento y tooltips).
- Wave 3 QA: `npm run validar`, `npm run build`, `audit_doodle_ui.mjs` (`19/19 PASS`) y publicación en git.
