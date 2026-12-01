"use client";

import type { MateriaId } from "@/lib/curriculum/types";

interface FondoTematicoProps {
  apartado: "auth" | "campus" | "materia" | "aula" | "muro" | "mentores" | "logros";
  materiaId?: MateriaId | null;
  accentHex?: string;
  tintHex?: string;
}

export function FondoTematico({
  apartado,
  materiaId,
  accentHex = "#D69A3F",
  tintHex,
}: FondoTematicoProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none opacity-45"
    >
      {tintHex && (
        <div
          className="absolute -right-24 -top-16 h-96 w-96 rounded-full opacity-55 blur-2xl"
          style={{
            background: `radial-gradient(circle, ${tintHex} 0%, transparent 70%)`,
          }}
        />
      )}
      {/* Estrella superior izquierda y espiral inferior derecha comunes en libreta */}
      <svg
        className="doodle-brillar absolute left-4 top-20 h-14 w-14 sm:left-10"
        viewBox="0 0 60 60"
        fill="none"
      >
        <polygon
          points="30,6 36,21 52,23 40,34 43,50 30,42 17,50 20,34 8,23 24,21"
          fill={accentHex}
          fillOpacity="0.35"
          stroke="#123850"
          strokeOpacity="0.35"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>

      {apartado === "campus" || apartado === "auth" ? (
        <>
          {/* Avión de papel flotante */}
          <svg
            className="doodle-flotar absolute right-8 top-28 h-20 w-24 sm:right-16"
            viewBox="0 0 96 80"
            fill="none"
          >
            <path
              d="M12 40 L80 14 L56 64 L42 46 Z"
              fill="#FEFEFA"
              stroke="#123850"
              strokeOpacity="0.35"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path d="M42 46 L80 14" stroke="#D69A3F" strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M6 56 Q20 68 34 54"
              stroke="#123850"
              strokeOpacity="0.28"
              strokeWidth="2"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          </svg>
          {/* Compás de margen */}
          <svg
            className="absolute bottom-12 left-8 h-24 w-24"
            viewBox="0 0 96 96"
            fill="none"
          >
            <circle cx="48" cy="20" r="6" fill="#D69A3F" fillOpacity="0.4" stroke="#123850" strokeOpacity="0.35" strokeWidth="2.2" />
            <path d="M45 26 L26 82 M51 26 L70 82" stroke="#123850" strokeOpacity="0.35" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M32 60 Q48 68 64 60" stroke="#D69A3F" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </>
      ) : null}

      {apartado === "materia" && (
        <>
          {/* Decoración temática de margen para la asignatura activa */}
          <svg
            className="doodle-flotar absolute right-6 top-28 h-28 w-28 sm:right-14"
            viewBox="0 0 110 110"
            fill="none"
          >
            {(materiaId === "trigonometria" || materiaId === "sistemas-senales") && (
              <>
                <circle cx="55" cy="55" r="34" stroke="#123850" strokeOpacity="0.3" strokeWidth="2.2" strokeDasharray="5 4" />
                <path d="M16 55 Q35 20 55 55 T94 55" stroke="#D69A3F" strokeWidth="2.8" strokeLinecap="round" />
              </>
            )}
            {(materiaId === "derivadas-integrales" || materiaId === "analisis-matematico" || materiaId === "logaritmos-funciones" || materiaId === "ecuaciones-diferenciales" || materiaId === "calculo-estocastico") && (
              <>
                <path d="M20 84 Q55 18 90 30" stroke="#123850" strokeOpacity="0.35" strokeWidth="2.6" strokeLinecap="round" />
                <rect x="30" y="54" width="12" height="30" fill="#D69A3F" fillOpacity="0.25" stroke="#123850" strokeOpacity="0.3" strokeWidth="2" />
                <rect x="46" y="42" width="12" height="42" fill="#D69A3F" fillOpacity="0.25" stroke="#123850" strokeOpacity="0.3" strokeWidth="2" />
              </>
            )}
            {(materiaId === "geometria" || materiaId === "topologia" || materiaId === "algebra" || materiaId === "calculo-multivariable" || materiaId === "geometria-diferencial") && (
              <>
                <polygon points="55,14 90,82 20,82" fill="#D69A3F" fillOpacity="0.2" stroke="#123850" strokeOpacity="0.35" strokeWidth="2.4" strokeLinejoin="round" />
                <ellipse cx="55" cy="58" rx="18" ry="10" stroke="#123850" strokeOpacity="0.35" strokeWidth="2.2" />
              </>
            )}
            {(materiaId === "aritmetica" || materiaId === "probabilidad-estadistica" || materiaId === "cinematica-dinamica" || materiaId === "electromagnetismo" || materiaId === "algoritmos-programacion" || materiaId === "termodinamica" || materiaId === "dominio-espanol" || materiaId === "espanol-ingles" || materiaId === "razonamiento-matematico" || !materiaId) && (
              <>
                <circle cx="42" cy="48" r="20" stroke="#123850" strokeOpacity="0.32" strokeWidth="2.4" strokeDasharray="4 4" />
                <polygon points="68,18 54,48 66,48 62,76 82,42 69,42" fill="#D69A3F" fillOpacity="0.35" stroke="#123850" strokeOpacity="0.35" strokeWidth="2.2" strokeLinejoin="round" />
              </>
            )}
          </svg>
        </>
      )}

      {apartado === "aula" && (
        <svg
          className="doodle-flotar absolute right-8 top-28 h-24 w-24 sm:right-14"
          viewBox="0 0 96 96"
          fill="none"
        >
          <rect x="18" y="16" width="56" height="68" rx="8" fill="#FEFEFA" stroke="#123850" strokeOpacity="0.35" strokeWidth="2.4" />
          <line x1="28" y1="36" x2="64" y2="36" stroke="#D69A3F" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="28" y1="50" x2="60" y2="50" stroke="#123850" strokeOpacity="0.3" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="28" y1="64" x2="54" y2="64" stroke="#123850" strokeOpacity="0.3" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )}

      {apartado === "muro" && (
        <svg
          className="doodle-flotar absolute right-8 top-28 h-24 w-24 sm:right-14"
          viewBox="0 0 96 96"
          fill="none"
        >
          <rect x="18" y="20" width="56" height="52" rx="6" transform="rotate(-5 46 46)" fill="#FEFEFA" stroke="#123850" strokeOpacity="0.35" strokeWidth="2.4" />
          <rect x="36" y="10" width="22" height="10" rx="2" fill="#D69A3F" fillOpacity="0.65" stroke="#123850" strokeOpacity="0.4" strokeWidth="2" />
        </svg>
      )}

      {/* Espiral decorativa inferior derecha */}
      <svg
        className="absolute bottom-8 right-6 h-16 w-24 sm:right-14"
        viewBox="0 0 96 64"
        fill="none"
      >
        <path
          d="M8 44 Q24 14 40 40 T72 34 T90 22"
          stroke={accentHex}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
