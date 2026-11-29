"use client";

import type { AvatarMentorConfig } from "@/lib/economia/mentores";

export function RetratoPersonajeSVG({
  mentor,
  size = 44,
}: {
  mentor: AvatarMentorConfig;
  size?: number;
}) {
  if (mentor.id === "puma-ingeniero" || mentor.eraId === 0) {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="#FEFEFA" />
        <circle cx="24" cy="24" r="19" fill="#D69A3F" fillOpacity="0.16" />
        <polygon points="13,18 16,10 21,15" fill="#D69A3F" stroke="#123850" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="35,18 32,10 27,15" fill="#D69A3F" stroke="#123850" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="24" cy="25" r="10" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
        <circle cx="20" cy="24" r="1.6" fill="#123850" />
        <circle cx="28" cy="24" r="1.6" fill="#123850" />
        <polygon points="22,27 26,27 24,29.5" fill="#D69A3F" stroke="#123850" strokeWidth="1.4" />
        <path d="M16 14 H32 L30 18 H18 Z" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
      </svg>
    );
  }

  const num = mentor.numero;
  const tieneLentes = !mentor.femenino && mentor.eraId >= 4 && num % 3 === 0;
  const tieneBarba = !mentor.femenino && (mentor.eraId === 1 || mentor.eraId === 2 || (mentor.eraId === 5 && num % 2 === 1));
  const tieneBigote = !mentor.femenino && !tieneBarba && mentor.eraId >= 4 && num % 2 === 0;
  const sonrisaAncha = num % 3 !== 0;

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#FEFEFA" />
      <circle
        cx="24"
        cy="24"
        r="19"
        fill="#D69A3F"
        fillOpacity={mentor.esFundamentalMateria ? "0.24" : "0.12"}
      />

      {/* Atuendo / Hombros por era */}
      <path
        d="M12 43 C13 35, 19 33, 24 33 C29 33, 35 35, 36 43"
        fill={mentor.eraId % 2 === 0 ? "#D69A3F" : "#FEFEFA"}
        fillOpacity={mentor.eraId % 2 === 0 ? "0.35" : "1"}
        stroke="#123850"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Cabello o tocado histórico detrás */}
      {mentor.femenino && (
        <path
          d="M12 29 C11 16, 17 11, 24 11 C31 11, 37 16, 36 29"
          fill="#D69A3F"
          fillOpacity="0.28"
          stroke="#123850"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}

      {/* Rostro base */}
      <circle cx="24" cy="23.5" r="9.2" fill="#FEFEFA" stroke="#123850" strokeWidth="2.1" />

      {/* Tocado / Peinado por Era (1..6) */}
      {mentor.eraId === 1 && !mentor.femenino && (
        <>
          <path d="M15 18 Q18 13 24 14 Q30 13 33 18" stroke="#D69A3F" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16 16 L18 13 M24 13 L24 10 M32 16 L30 13" stroke="#123850" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {mentor.eraId === 2 && (
        <path
          d="M14 19 C14 12, 34 12, 34 19 C30 16, 18 16, 14 19 Z"
          fill="#D69A3F"
          fillOpacity="0.5"
          stroke="#123850"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {mentor.eraId === 3 && (
        <path
          d="M13 19 C14 13, 33 11, 35 19 L31 16 L17 17 Z"
          fill="#123850"
          fillOpacity="0.16"
          stroke="#123850"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {mentor.eraId === 4 && (
        <path
          d="M14 21 C13 14, 18 11, 24 12 C30 11, 35 14, 34 21"
          stroke="#123850"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      {mentor.eraId === 5 && !mentor.femenino && (
        <path
          d="M15 18 Q20 12 24 14 Q28 12 33 18"
          stroke="#123850"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      {mentor.eraId === 6 && !mentor.femenino && (
        <path
          d="M15 18 C17 13, 31 13, 33 18"
          stroke="#123850"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}

      {/* Ojos */}
      <circle cx="20.6" cy="22.8" r="1.4" fill="#123850" />
      <circle cx="27.4" cy="22.8" r="1.4" fill="#123850" />

      {/* Anteojos */}
      {tieneLentes && (
        <>
          <circle cx="20.6" cy="22.8" r="2.7" stroke="#123850" strokeWidth="1.4" />
          <circle cx="27.4" cy="22.8" r="2.7" stroke="#123850" strokeWidth="1.4" />
          <line x1="23.3" y1="22.8" x2="24.7" y2="22.8" stroke="#123850" strokeWidth="1.4" />
        </>
      )}

      {/* Barba / Bigote / Expresión */}
      {tieneBarba ? (
        <path
          d="M17 26 C18 33, 30 33, 31 26"
          fill="#D69A3F"
          fillOpacity="0.35"
          stroke="#123850"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : tieneBigote ? (
        <path
          d="M19 26.5 Q24 24.5 29 26.5"
          stroke="#D69A3F"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      ) : null}

      <path
        d={sonrisaAncha ? "M20.5 28 Q24 30.5 27.5 28" : "M21.5 28.5 H26.5"}
        stroke="#123850"
        strokeWidth="1.7"
        strokeLinecap="round"
      />

      {/* Insignia de esquina si es acompañante fundamental */}
      {mentor.esFundamentalMateria && (
        <polygon
          points="38,7 39.5,10 42.8,10.5 40.4,12.8 41,16 38,14.5 35,16 35.6,12.8 33.2,10.5 36.5,10"
          fill="#D69A3F"
          stroke="#123850"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
