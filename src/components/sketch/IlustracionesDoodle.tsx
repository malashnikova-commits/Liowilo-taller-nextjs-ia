"use client";

import type { MateriaId, NivelBloque } from "@/lib/curriculum/types";

export const OPCIONES_AVATAR_ILUSTRADO = [
  { id: "tutor", etiqueta: "Búho Tutor", src: "/ilustraciones/avatares/avatar-tutor.jpg" },
  { id: "cohete", etiqueta: "Explorador", src: "/ilustraciones/avatares/avatar-cohete.jpg" },
  { id: "zorro", etiqueta: "Zorro Inventor", src: "/ilustraciones/avatares/avatar-zorro.jpg" },
  { id: "flor", etiqueta: "Brújula Botánica", src: "/ilustraciones/avatares/avatar-flor.jpg" },
  { id: "oso", etiqueta: "Oso Lector", src: "/ilustraciones/avatares/avatar-oso.jpg" },
  { id: "robot", etiqueta: "Autómata", src: "/ilustraciones/avatares/avatar-robot.jpg" },
] as const;

const MAPA_AVATARES_LEGACY: Record<string, string> = {
  tutor: "/ilustraciones/avatares/avatar-tutor.jpg",
  cohete: "/ilustraciones/avatares/avatar-cohete.jpg",
  zorro: "/ilustraciones/avatares/avatar-zorro.jpg",
  flor: "/ilustraciones/avatares/avatar-flor.jpg",
  oso: "/ilustraciones/avatares/avatar-oso.jpg",
  robot: "/ilustraciones/avatares/avatar-robot.jpg",
  "malashnikova-commits": "/ilustraciones/avatares/avatar-tutor.jpg",
  "alan-cruz-hernandez": "/ilustraciones/avatares/avatar-cohete.jpg",
  "ax3l-mv": "/ilustraciones/avatares/avatar-zorro.jpg",
  franciscamolinasarmientos: "/ilustraciones/avatares/avatar-flor.jpg",
  "mendy-h": "/ilustraciones/avatares/avatar-oso.jpg",
  "ejemplo-profe": "/ilustraciones/avatares/avatar-robot.jpg",
};

function resolverSrcAvatar(avatar?: string, usuarioSlug?: string): string {
  if (usuarioSlug && MAPA_AVATARES_LEGACY[usuarioSlug]) {
    return MAPA_AVATARES_LEGACY[usuarioSlug];
  }
  if (avatar && MAPA_AVATARES_LEGACY[avatar]) {
    return MAPA_AVATARES_LEGACY[avatar];
  }
  // Mapeo determinista para cualquier avatar heredado de sesiones previas
  if (avatar) {
    const code = avatar.codePointAt(0) ?? 0;
    const idx = code % OPCIONES_AVATAR_ILUSTRADO.length;
    return OPCIONES_AVATAR_ILUSTRADO[idx].src;
  }
  return OPCIONES_AVATAR_ILUSTRADO[0].src;
}

const MENTOR_IDS_SVG = new Set([
  "puma-ingeniero",
  "euler",
  "noether",
  "gauss",
  "newton",
  "maxwell",
  "feynman",
  "cauchy",
  "einstein",
]);

export function RetratoMentorSVG({
  mentorId,
  size = 44,
}: {
  mentorId: string;
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="#FEFEFA" />
      <circle cx="24" cy="24" r="19" fill="#D69A3F" fillOpacity="0.16" />
      {mentorId === "puma-ingeniero" && (
        <>
          <polygon points="13,18 16,10 21,15" fill="#D69A3F" stroke="#123850" strokeWidth="2" strokeLinejoin="round" />
          <polygon points="35,18 32,10 27,15" fill="#D69A3F" stroke="#123850" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="24" cy="25" r="10" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <circle cx="20" cy="24" r="1.6" fill="#123850" />
          <circle cx="28" cy="24" r="1.6" fill="#123850" />
          <polygon points="22,27 26,27 24,29.5" fill="#D69A3F" stroke="#123850" strokeWidth="1.4" />
          <path d="M16 14 H32 L30 18 H18 Z" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
        </>
      )}
      {mentorId === "euler" && (
        <>
          <circle cx="24" cy="25" r="10" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <path d="M14 22 C14 14, 34 14, 34 22" fill="#D69A3F" fillOpacity="0.45" stroke="#123850" strokeWidth="2" />
          <circle cx="20" cy="25" r="1.5" fill="#123850" />
          <path d="M27 25 H30" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 30 Q24 32 28 30" stroke="#123850" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {mentorId === "noether" && (
        <>
          <circle cx="24" cy="25" r="9.5" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <path d="M14 25 C14 13, 34 13, 34 25" stroke="#123850" strokeWidth="2.4" fill="none" />
          <circle cx="19" cy="25" r="2.8" stroke="#123850" strokeWidth="1.6" fill="#FEFEFA" />
          <circle cx="29" cy="25" r="2.8" stroke="#123850" strokeWidth="1.6" fill="#FEFEFA" />
          <line x1="22" y1="25" x2="26" y2="25" stroke="#123850" strokeWidth="1.6" />
          <path d="M21 31 Q24 33 27 31" stroke="#123850" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {mentorId === "gauss" && (
        <>
          <circle cx="24" cy="26" r="9.5" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <path d="M14 21 C16 14, 32 14, 34 21 L32 13 H16 Z" fill="#D69A3F" stroke="#123850" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="20.5" cy="25" r="1.5" fill="#123850" />
          <circle cx="27.5" cy="25" r="1.5" fill="#123850" />
          <path d="M21 30 H27" stroke="#123850" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {mentorId === "newton" && (
        <>
          <path d="M13 28 C11 18, 17 12, 24 12 C31 12, 37 18, 35 28" stroke="#123850" strokeWidth="2.4" fill="#D69A3F" fillOpacity="0.25" />
          <circle cx="24" cy="25" r="8.5" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <circle cx="21" cy="24" r="1.4" fill="#123850" />
          <circle cx="27" cy="24" r="1.4" fill="#123850" />
          <circle cx="35" cy="14" r="3" fill="#D69A3F" stroke="#123850" strokeWidth="1.6" />
        </>
      )}
      {mentorId === "maxwell" && (
        <>
          <circle cx="24" cy="24" r="9" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <path d="M16 27 C16 36, 32 36, 32 27" fill="#D69A3F" fillOpacity="0.45" stroke="#123850" strokeWidth="2" />
          <circle cx="21" cy="22" r="1.5" fill="#123850" />
          <circle cx="27" cy="22" r="1.5" fill="#123850" />
          <path d="M12 16 Q16 12 20 16 M28 16 Q32 12 36 16" stroke="#D69A3F" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {mentorId === "feynman" && (
        <>
          <circle cx="24" cy="25" r="9.5" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <path d="M15 20 Q20 13 25 17 Q30 13 33 20" stroke="#123850" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <circle cx="20.5" cy="24" r="1.5" fill="#123850" />
          <circle cx="27.5" cy="24" r="1.5" fill="#123850" />
          <path d="M19 29 Q24 33 29 29" stroke="#D69A3F" strokeWidth="2.4" strokeLinecap="round" />
        </>
      )}
      {mentorId === "cauchy" && (
        <>
          <circle cx="24" cy="25" r="9.5" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <path d="M15 22 L19 15 L24 18 L29 15 L33 22" stroke="#123850" strokeWidth="2" fill="#D69A3F" fillOpacity="0.3" strokeLinejoin="round" />
          <circle cx="20.5" cy="25" r="1.5" fill="#123850" />
          <circle cx="27.5" cy="25" r="1.5" fill="#123850" />
          <path d="M21 30 Q24 31.5 27 30" stroke="#123850" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {mentorId === "einstein" && (
        <>
          <path d="M11 22 C10 13, 18 10, 24 12 C30 10, 38 13, 37 22" stroke="#123850" strokeWidth="2.4" fill="#FEFEFA" strokeLinecap="round" />
          <circle cx="24" cy="25" r="9" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <circle cx="20.5" cy="23.5" r="1.5" fill="#123850" />
          <circle cx="27.5" cy="23.5" r="1.5" fill="#123850" />
          <path d="M18 28 Q24 26 30 28" stroke="#D69A3F" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function AvatarIlustrado({
  avatar,
  usuarioSlug,
  size = 44,
  alt = "Avatar ilustrado",
  className = "",
}: {
  avatar?: string;
  usuarioSlug?: string;
  size?: number;
  alt?: string;
  className?: string;
}) {
  if (avatar && MENTOR_IDS_SVG.has(avatar)) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#123850] bg-[#FEFEFA] shadow-[2px_2px_0px_#123850] ${className}`}
        style={{ width: size, height: size }}
      >
        <RetratoMentorSVG mentorId={avatar} size={size} />
      </span>
    );
  }

  const src = resolverSrcAvatar(avatar, usuarioSlug);

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#123850] bg-[#FEFEFA] shadow-[2px_2px_0px_#123850] ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        className="h-full w-full object-cover"
      />
    </span>
  );
}

const ESCENAS_APARTADOS = {
  campus: {
    src: "/ilustraciones/apartados/escena-campus.jpg",
    alt: "Ilustración de instrumentos de matemáticas e ingeniería",
  },
  aula: {
    src: "/ilustraciones/apartados/escena-aula.jpg",
    alt: "Ilustración de cuadernos de trabajo y pluma estilográfica",
  },
  muro: {
    src: "/ilustraciones/apartados/escena-muro.jpg",
    alt: "Ilustración del muro de integrantes del taller",
  },
} as const;

export function EscenaApartado({
  tipo,
  className = "",
}: {
  tipo: "campus" | "aula" | "muro";
  className?: string;
}) {
  const info = ESCENAS_APARTADOS[tipo];
  return (
    <div
      className={`nota-cinta shrink-0 overflow-hidden rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] p-1 shadow-[3px_3px_0px_#123850] ${className}`}
    >
      <img
        src={info.src}
        alt={info.alt}
        className="h-20 w-28 rounded-xl object-cover sm:h-24 sm:w-32"
      />
    </div>
  );
}

export function InsigniaBloque({
  nivel,
  size = 16,
}: {
  nivel: NivelBloque;
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      {nivel === 1 && (
        <circle cx="12" cy="12" r="8" fill="#FEFEFA" stroke="#123850" strokeWidth="2.4" />
      )}
      {nivel === 2 && (
        <path
          d="M12 4 L20 19 L4 19 Z"
          fill="#D69A3F"
          stroke="#123850"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {nivel === 3 && (
        <rect
          x="5"
          y="5"
          width="14"
          height="14"
          rx="3"
          fill="#D69A3F"
          fillOpacity="0.35"
          stroke="#123850"
          strokeWidth="2.4"
        />
      )}
      {nivel === 4 && (
        <polygon
          points="12,3 20,12 12,21 4,12"
          fill="#D69A3F"
          stroke="#123850"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {nivel === 5 && (
        <polygon
          points="12,3 19,8 17,19 7,19 5,8"
          fill="#123850"
          fillOpacity="0.15"
          stroke="#123850"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      )}
      {nivel === 6 && (
        <>
          <polygon
            points="12,2.5 20,7 20,17 12,21.5 4,17 4,7"
            fill="#123850"
            stroke="#123850"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="3.5" fill="#D69A3F" />
        </>
      )}
    </svg>
  );
}

export function EmblemaMateria({
  materiaId,
  size = 42,
}: {
  materiaId: MateriaId;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect
        x="3"
        y="3"
        width="42"
        height="42"
        rx="12"
        fill="#FEFEFA"
        stroke="#123850"
        strokeWidth="2.5"
      />
      {materiaId === "aritmetica" && (
        <>
          <line x1="12" y1="16" x2="36" y2="16" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="12" y1="24" x2="36" y2="24" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="12" y1="32" x2="36" y2="32" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="19" cy="16" r="3" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
          <circle cx="29" cy="24" r="3" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
          <circle cx="22" cy="32" r="3" fill="#123850" />
        </>
      )}
      {materiaId === "algebra" && (
        <>
          <line x1="24" y1="11" x2="24" y2="36" stroke="#123850" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="12" y1="18" x2="36" y2="14" stroke="#123850" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="10,27 16,27 13,18" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="32,23 38,23 35,14" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="17" y1="36" x2="31" y2="36" stroke="#123850" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {materiaId === "trigonometria" && (
        <>
          <circle cx="24" cy="24" r="13" stroke="#123850" strokeWidth="2.2" />
          <line x1="11" y1="24" x2="37" y2="24" stroke="#123850" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M24 24 L34 15" stroke="#123850" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M30 24 A6 6 0 0 0 28 19" stroke="#D69A3F" strokeWidth="3" strokeLinecap="round" />
          <circle cx="34" cy="15" r="2.8" fill="#D69A3F" stroke="#123850" strokeWidth="1.6" />
        </>
      )}
      {materiaId === "logaritmos-funciones" && (
        <>
          <path d="M12 34 L12 12 M12 34 L36 34" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M14 31 C20 30, 24 23, 35 13"
            stroke="#D69A3F"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="35" cy="13" r="2.5" fill="#123850" />
        </>
      )}
      {materiaId === "geometria" && (
        <>
          <polygon
            points="24,11 36,34 12,34"
            fill="#D69A3F"
            fillOpacity="0.3"
            stroke="#123850"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="26" r="5" fill="#FEFEFA" stroke="#123850" strokeWidth="2" />
        </>
      )}
      {materiaId === "topologia" && (
        <>
          <ellipse cx="24" cy="24" rx="14" ry="9" fill="#D69A3F" fillOpacity="0.3" stroke="#123850" strokeWidth="2.4" />
          <path d="M18 24 C21 21, 27 21, 30 24 C27 27, 21 27, 18 24 Z" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
        </>
      )}
      {materiaId === "derivadas-integrales" && (
        <>
          <path
            d="M28 12 C24 12, 24 20, 24 24 C24 28, 24 36, 20 36"
            stroke="#123850"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M12 31 Q24 14 36 27" stroke="#D69A3F" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}
      {materiaId === "analisis-matematico" && (
        <>
          <circle cx="21" cy="21" r="9" fill="#D69A3F" fillOpacity="0.25" stroke="#123850" strokeWidth="2.4" />
          <line x1="28" y1="28" x2="36" y2="36" stroke="#123850" strokeWidth="3" strokeLinecap="round" />
          <path d="M17 21 L25 21" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {materiaId === "probabilidad-estadistica" && (
        <>
          <rect x="12" y="25" width="6" height="10" rx="1.5" fill="#123850" />
          <rect x="21" y="16" width="6" height="19" rx="1.5" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
          <rect x="30" y="21" width="6" height="14" rx="1.5" fill="#123850" />
          <path d="M11 24 Q24 10 37 24" stroke="#123850" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
        </>
      )}
      {materiaId === "cinematica-dinamica" && (
        <>
          <circle cx="20" cy="26" r="7" fill="#D69A3F" fillOpacity="0.35" stroke="#123850" strokeWidth="2.3" />
          <circle cx="20" cy="26" r="2.2" fill="#123850" />
          <circle cx="31" cy="18" r="5" fill="#FEFEFA" stroke="#123850" strokeWidth="2.3" />
          <circle cx="31" cy="18" r="1.6" fill="#D69A3F" />
        </>
      )}
      {materiaId === "sistemas-senales" && (
        <>
          <path
            d="M10 24 Q15 12 20 24 T30 24 T38 24"
            stroke="#123850"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="20" cy="24" r="2.5" fill="#D69A3F" stroke="#123850" strokeWidth="1.5" />
          <circle cx="30" cy="24" r="2.5" fill="#D69A3F" stroke="#123850" strokeWidth="1.5" />
        </>
      )}
      {materiaId === "electromagnetismo" && (
        <>
          <polygon
            points="26,11 16,25 23,25 21,37 32,22 25,22"
            fill="#D69A3F"
            stroke="#123850"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </>
      )}
      {materiaId === "algoritmos-programacion" && (
        <>
          <path
            d="M20 14 C16 14 16 20 16 22 C16 24 13 24 13 24 C13 24 16 24 16 26 C16 28 16 34 20 34"
            stroke="#123850"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M28 14 C32 14 32 20 32 22 C32 24 35 24 35 24 C35 24 32 24 32 26 C32 28 32 34 28 34"
            stroke="#123850"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="24" cy="24" r="3" fill="#D69A3F" stroke="#123850" strokeWidth="1.6" />
        </>
      )}
      {materiaId === "termodinamica" && (
        <>
          <rect x="20" y="11" width="8" height="17" rx="4" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <circle cx="24" cy="31" r="6" fill="#D69A3F" stroke="#123850" strokeWidth="2.2" />
          <line x1="24" y1="20" x2="24" y2="30" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {materiaId === "calculo-multivariable" && (
        <>
          <path d="M12 31 Q24 13 36 31" stroke="#123850" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <ellipse cx="24" cy="31" rx="12" ry="4.5" fill="#D69A3F" fillOpacity="0.35" stroke="#123850" strokeWidth="2" />
          <path d="M24 15 L24 9 M21 12 L24 9 L27 12" stroke="#D69A3F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {materiaId === "ecuaciones-diferenciales" && (
        <>
          <path d="M12 33 Q18 16 24 24 T36 14" stroke="#123850" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <line x1="14" y1="27" x2="20" y2="21" stroke="#D69A3F" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="26" y1="27" x2="32" y2="21" stroke="#D69A3F" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {materiaId === "geometria-diferencial" && (
        <>
          <path d="M12 30 C16 14 32 14 36 30" stroke="#123850" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <circle cx="24" cy="24" r="6.5" stroke="#D69A3F" strokeWidth="2.2" strokeDasharray="3 2" fill="none" />
          <circle cx="24" cy="18" r="2.2" fill="#123850" />
        </>
      )}
      {materiaId === "calculo-estocastico" && (
        <>
          <polyline
            points="11,30 16,22 20,27 25,15 30,24 36,14"
            stroke="#123850"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="36" cy="14" r="3" fill="#D69A3F" stroke="#123850" strokeWidth="1.6" />
        </>
      )}
      {materiaId === "dominio-espanol" && (
        <>
          <rect x="13" y="13" width="22" height="22" rx="4" fill="#FEFEFA" stroke="#123850" strokeWidth="2.2" />
          <path d="M18 19 H30 M18 24 H30 M18 29 H25" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M27 29 L33 23" stroke="#D69A3F" strokeWidth="2.6" strokeLinecap="round" />
        </>
      )}
      {materiaId === "espanol-ingles" && (
        <>
          <rect x="10" y="13" width="16" height="13" rx="3" fill="#FEFEFA" stroke="#123850" strokeWidth="2" />
          <rect x="22" y="22" width="16" height="13" rx="3" fill="#D69A3F" fillOpacity="0.4" stroke="#123850" strokeWidth="2" />
          <path d="M14 19 H22 M26 28 H34" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {materiaId === "razonamiento-matematico" && (
        <>
          <circle cx="24" cy="15" r="3" fill="#D69A3F" stroke="#123850" strokeWidth="2" />
          <circle cx="15" cy="30" r="3" fill="#D69A3F" stroke="#123850" strokeWidth="2" />
          <circle cx="33" cy="30" r="3" fill="#D69A3F" stroke="#123850" strokeWidth="2" />
          <path d="M22 18 L17 27 M26 18 L31 27 M18 30 H30" stroke="#123850" strokeWidth="1.8" strokeDasharray="2 2" />
        </>
      )}
    </svg>
  );
}

export type NombreIconoDoodle =
  | "campus"
  | "aula"
  | "muro"
  | "ajustes"
  | "enlace"
  | "sonido-on"
  | "sonido-off"
  | "play"
  | "estrella"
  | "rayo"
  | "flama"
  | "corazon"
  | "infinito"
  | "candado"
  | "cofre"
  | "puente"
  | "corona"
  | "reloj"
  | "mision"
  | "herramienta"
  | "semilla"
  | "descargar"
  | "subir"
  | "carpeta"
  | "check"
  | "idea"
  | "llave"
  | "mochila"
  | "pin"
  | "puma-peso"
  | "garrita-cristal"
  | "trofeo"
  | "tienda"
  | "mentor";

export function IconoDoodle({
  nombre,
  size = 15,
  className = "",
}: {
  nombre: NombreIconoDoodle;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`inline-block shrink-0 ${className}`}
    >
      {nombre === "play" && (
        <polygon
          points="7,5 19,12 7,19"
          fill="#123850"
          stroke="#123850"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {nombre === "estrella" && (
        <polygon
          points="12,3 14.8,8.8 21,9.7 16.5,14 17.6,20.2 12,17.2 6.4,20.2 7.5,14 3,9.7 9.2,8.8"
          fill="#D69A3F"
          stroke="#123850"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
      {nombre === "rayo" && (
        <polygon
          points="13,2 6,13 12,13 11,22 18,11 12,11"
          fill="#D69A3F"
          stroke="#123850"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      )}
      {nombre === "flama" && (
        <path
          d="M12 3 C15 7, 18 10, 17 15 C16.5 18.5, 14 21, 12 21 C9.5 21, 7 18.5, 7 15 C7 11.5, 9.5 9, 12 3 Z"
          fill="#D69A3F"
          stroke="#123850"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {nombre === "corazon" && (
        <path
          d="M12 20 C12 20, 4 14.5, 4 9 C4 6.5, 6 4.5, 8.5 4.5 C10.2 4.5, 11.4 5.5, 12 6.8 C12.6 5.5, 13.8 4.5, 15.5 4.5 C18 4.5, 20 6.5, 20 9 C20 14.5, 12 20, 12 20 Z"
          fill="#D69A3F"
          stroke="#123850"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {nombre === "infinito" && (
        <path
          d="M7 15 C4.5 15, 3 13.5, 3 12 C3 10.5, 4.5 9, 7 9 C10 9, 14 15, 17 15 C19.5 15, 21 13.5, 21 12 C21 10.5, 19.5 9, 17 9 C14 9, 10 15, 7 15 Z"
          stroke="#123850"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      )}
      {nombre === "candado" && (
        <>
          <rect x="5" y="11" width="14" height="10" rx="2.5" fill="#FEFEFA" stroke="#123850" strokeWidth="2" />
          <path d="M8 11 V8 C8 5.8, 9.8 4, 12 4 C14.2 4, 16 5.8, 16 8 V11" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "cofre" && (
        <>
          <rect x="4" y="9" width="16" height="11" rx="2" fill="#D69A3F" fillOpacity="0.4" stroke="#123850" strokeWidth="2" />
          <path d="M4 13 H20" stroke="#123850" strokeWidth="2" />
          <rect x="10.5" y="11.5" width="3" height="3.5" fill="#123850" />
        </>
      )}
      {nombre === "puente" && (
        <>
          <path d="M3 16 Q12 7 21 16" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="6" y1="16" x2="6" y2="20" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
          <line x1="18" y1="16" x2="18" y2="20" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "corona" && (
        <path
          d="M4 18 L5 8 L10 13 L12 6 L14 13 L19 8 L20 18 Z"
          fill="#D69A3F"
          stroke="#123850"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {nombre === "reloj" && (
        <>
          <circle cx="12" cy="13" r="8" fill="#FEFEFA" stroke="#123850" strokeWidth="2" />
          <path d="M12 9 V13 L15 15" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "mision" && (
        <>
          <circle cx="12" cy="12" r="8.5" stroke="#123850" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
        </>
      )}
      {nombre === "herramienta" && (
        <path
          d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.2 2.2-2.2-2.2 1.4-3z"
          fill="#D69A3F"
          fillOpacity="0.4"
          stroke="#123850"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {nombre === "semilla" && (
        <>
          <path d="M12 20 V11" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M12 12 C12 7, 17 5, 20 6 C19 10, 16 13, 12 12 Z" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
          <path d="M12 14 C12 10, 7 8, 4 9 C5 13, 8 15, 12 14 Z" fill="#FEFEFA" stroke="#123850" strokeWidth="1.8" />
        </>
      )}
      {nombre === "campus" && (
        <>
          <path d="M3 10 L12 5 L21 10 L12 15 Z" fill="#D69A3F" stroke="#123850" strokeWidth="2" strokeLinejoin="round" />
          <path d="M7 13 V18 C9.5 19.5, 14.5 19.5, 17 18 V13" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "aula" && (
        <>
          <rect x="5" y="4" width="14" height="16" rx="2" fill="#FEFEFA" stroke="#123850" strokeWidth="2" />
          <line x1="9" y1="9" x2="15" y2="9" stroke="#D69A3F" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="9" y1="13" x2="15" y2="13" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "muro" && (
        <>
          <rect x="4" y="4" width="7" height="7" rx="1.5" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
          <rect x="13" y="4" width="7" height="7" rx="1.5" fill="#FEFEFA" stroke="#123850" strokeWidth="1.8" />
          <rect x="4" y="13" width="7" height="7" rx="1.5" fill="#FEFEFA" stroke="#123850" strokeWidth="1.8" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
        </>
      )}
      {nombre === "ajustes" && (
        <>
          <circle cx="12" cy="12" r="3.2" fill="#D69A3F" stroke="#123850" strokeWidth="2" />
          <path d="M12 3 V6 M12 18 V21 M3 12 H6 M18 12 H21 M5.6 5.6 L7.8 7.8 M16.2 16.2 L18.4 18.4 M18.4 5.6 L16.2 7.8 M7.8 16.2 L5.6 18.4" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "enlace" && (
        <>
          <path d="M10 14 L14 10" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
          <path d="M8.5 11.5 L6.5 13.5 C5 15, 5 17.5, 6.5 19 C8 20.5, 10.5 20.5, 12 19 L14 17" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
          <path d="M15.5 12.5 L17.5 10.5 C19 9, 19 6.5, 17.5 5 C16 3.5, 13.5 3.5, 12 5 L10 7" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "sonido-on" && (
        <>
          <polygon points="4,9 9,9 14,5 14,19 9,15 4,15" fill="#123850" stroke="#123850" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M17.5 9 C19 10.5, 19 13.5, 17.5 15" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "sonido-off" && (
        <>
          <polygon points="4,9 9,9 14,5 14,19 9,15 4,15" fill="#FEFEFA" stroke="#123850" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="17" y1="9.5" x2="21" y2="14.5" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
          <line x1="21" y1="9.5" x2="17" y2="14.5" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "descargar" && (
        <>
          <path d="M12 4 V15 M8 11 L12 15 L16 11" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 18 H19" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {nombre === "subir" && (
        <>
          <path d="M12 16 V5 M8 9 L12 5 L16 9" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M5 19 H19" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {nombre === "carpeta" && (
        <path
          d="M3 7 C3 5.9, 3.9 5, 5 5 H9.5 L11.5 7.5 H19 C20.1 7.5, 21 8.4, 21 9.5 V18 C21 19.1, 20.1 20, 19 20 H5 C3.9 20, 3 19.1, 3 18 Z"
          fill="#D69A3F"
          fillOpacity="0.35"
          stroke="#123850"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {nombre === "check" && (
        <path
          d="M5 13 L10 18 L19 7"
          stroke="#123850"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {nombre === "idea" && (
        <>
          <path
            d="M9 18 H15 M10 21 H14 M8 14 C6.5 12.5, 6 10, 7 8 C8 6, 10 5, 12 5 C14 5, 16 6, 17 8 C18 10, 17.5 12.5, 16 14 L15 16 H9 Z"
            fill="#D69A3F"
            fillOpacity="0.35"
            stroke="#123850"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </>
      )}
      {nombre === "llave" && (
        <>
          <circle cx="8" cy="12" r="4" fill="#D69A3F" stroke="#123850" strokeWidth="2" />
          <path d="M12 12 H21 M18 12 V15 M21 12 V15" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "mochila" && (
        <>
          <rect x="5" y="7" width="14" height="14" rx="4" fill="#D69A3F" fillOpacity="0.35" stroke="#123850" strokeWidth="2" />
          <path d="M9 7 V5 C9 3.9, 9.9 3, 11 3 H13 C14.1 3, 15 3.9, 15 5 V7" stroke="#123850" strokeWidth="2" />
          <rect x="8.5" y="13" width="7" height="5" rx="1.5" fill="#FEFEFA" stroke="#123850" strokeWidth="1.8" />
        </>
      )}
      {nombre === "pin" && (
        <>
          <circle cx="12" cy="9" r="5" fill="#D69A3F" stroke="#123850" strokeWidth="2" />
          <path d="M12 14 V21" stroke="#123850" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {nombre === "puma-peso" && (
        <>
          <circle cx="12" cy="12" r="8.5" fill="#D69A3F" stroke="#123850" strokeWidth="2" />
          <circle cx="12" cy="12" r="5.5" fill="#FEFEFA" stroke="#123850" strokeWidth="1.5" />
          <path d="M10 15 V9 H13 C14.2 9 14.5 11.8 13 11.8 H10" stroke="#123850" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {nombre === "garrita-cristal" && (
        <>
          <polygon points="12,3 19,10 16,20 8,20 5,10" fill="#D69A3F" fillOpacity="0.45" stroke="#123850" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 3 V20 M5 10 H19" stroke="#123850" strokeWidth="1.5" />
        </>
      )}
      {nombre === "trofeo" && (
        <>
          <path d="M7 5 H17 V10 C17 13.5, 14.8 15, 12 15 C9.2 15, 7 13.5, 7 10 Z" fill="#D69A3F" stroke="#123850" strokeWidth="2" />
          <path d="M7 7 H4 C4 10, 5.5 11, 7 11 M17 7 H20 C20 10, 18.5 11, 17 11 M12 15 V19 M8 19 H16" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
      {nombre === "tienda" && (
        <>
          <path d="M4 9 L6 4 H18 L20 9 Z" fill="#D69A3F" stroke="#123850" strokeWidth="2" strokeLinejoin="round" />
          <rect x="5" y="9" width="14" height="11" fill="#FEFEFA" stroke="#123850" strokeWidth="2" />
          <rect x="9.5" y="13" width="5" height="7" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
        </>
      )}
      {nombre === "mentor" && (
        <>
          <path d="M3 9 L12 5 L21 9 L12 13 Z" fill="#D69A3F" stroke="#123850" strokeWidth="2" strokeLinejoin="round" />
          <path d="M7 11 V16 C7 18, 17 18, 17 16 V11" stroke="#123850" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
