"use client";

import React from "react";

export type PureIconName =
  | "logo"
  | "search"
  | "home"
  | "globe"
  | "user"
  | "school"
  | "bell"
  | "settings"
  | "map"
  | "dag"
  | "mentors"
  | "shop"
  | "trophy"
  | "target"
  | "folder"
  | "tasks"
  | "gallery"
  | "plus"
  | "edit"
  | "trash"
  | "pin"
  | "up"
  | "down"
  | "heart"
  | "bookmark"
  | "shield"
  | "close"
  | "check"
  | "next"
  | "download"
  | "upload"
  | "flame"
  | "claw"
  | "coin"
  | "gift"
  | "soundOn"
  | "soundOff"
  | "star";

export const ICONS_META: Record<PureIconName, { label: string; category: string }> = {
  logo: { label: "PUMA-META STEM", category: "brand" },
  search: { label: "Buscar", category: "nav" },
  home: { label: "Inicio / Lobby", category: "nav" },
  globe: { label: "Muro Global", category: "nav" },
  user: { label: "Muro Personal", category: "nav" },
  school: { label: "Aulas / Comunidad", category: "nav" },
  bell: { label: "Notificaciones", category: "hud" },
  settings: { label: "Ajustes", category: "hud" },
  map: { label: "Mapa 15 Materias", category: "stem" },
  dag: { label: "52 Campos DAG", category: "stem" },
  mentors: { label: "Mentores", category: "stem" },
  shop: { label: "Tienda", category: "stem" },
  trophy: { label: "Logros", category: "stem" },
  target: { label: "Misiones", category: "stem" },
  folder: { label: "Proyectos", category: "personal" },
  tasks: { label: "Trabajos", category: "personal" },
  gallery: { label: "Galería 110", category: "stem" },
  plus: { label: "Crear", category: "action" },
  edit: { label: "Editar", category: "action" },
  trash: { label: "Eliminar", category: "action" },
  pin: { label: "Fijar", category: "action" },
  up: { label: "Subir", category: "action" },
  down: { label: "Bajar", category: "action" },
  heart: { label: "Me gusta", category: "social" },
  bookmark: { label: "Guardar", category: "social" },
  shield: { label: "Administrador", category: "admin" },
  close: { label: "Cerrar", category: "action" },
  check: { label: "Confirmar", category: "action" },
  next: { label: "Siguiente / Abrir", category: "nav" },
  download: { label: "Exportar", category: "action" },
  upload: { label: "Subir / Importar", category: "action" },
  flame: { label: "Racha", category: "hud" },
  claw: { label: "Garritas de Cristal", category: "hud" },
  coin: { label: "Puma Pesos", category: "hud" },
  gift: { label: "Cofre / Recompensa", category: "stem" },
  soundOn: { label: "Sonido Activo", category: "audio" },
  soundOff: { label: "Sonido Silenciado", category: "audio" },
  star: { label: "Estrella", category: "stem" },
};

export interface PureIconProps {
  name: PureIconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
  filled?: boolean;
}

export function PureIcon({
  name,
  size = 20,
  className = "",
  strokeWidth = 2.2,
  filled = false,
}: PureIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (name) {
    case "logo":
      return (
        <svg {...common}>
          <path d="M12 3l2.6 5.2 5.7.8-4.1 4 1 5.7L12 16l-5.2 2.7 1-5.7-4.1-4 5.7-.8L12 3z" fill="#FFD500" />
          <circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none" />
        </svg>
      );
    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4.2-4.2" />
        </svg>
      );
    case "home":
      return (
        <svg {...common}>
          <path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5z" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18" />
          <path d="M12 3a13.5 13.5 0 0 1 0 18 13.5 13.5 0 0 1 0-18z" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="7.5" r="3.8" />
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
        </svg>
      );
    case "school":
      return (
        <svg {...common}>
          <path d="M2 9.5L12 4l10 5.5-10 5.5L2 9.5z" />
          <path d="M6 12v5.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V12" />
          <path d="M22 10v6" />
        </svg>
      );
    case "bell":
      return (
        <svg {...common}>
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 8.5-3 8.5h18s-3-1.5-3-8.5z" />
          <path d="M10.3 20a1.9 1.9 0 0 0 3.4 0" />
        </svg>
      );
    case "settings":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      );
    case "map":
      return (
        <svg {...common}>
          <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21 3 6" />
          <line x1="9" y1="3" x2="9" y2="18" />
          <line x1="15" y1="6" x2="15" y2="21" />
        </svg>
      );
    case "dag":
      return (
        <svg {...common}>
          <circle cx="5" cy="6" r="2.5" />
          <circle cx="19" cy="6" r="2.5" />
          <circle cx="12" cy="18" r="2.5" />
          <path d="M7.2 7.5L10.5 16" />
          <path d="M16.8 7.5L13.5 16" />
          <path d="M7.5 6h9" />
        </svg>
      );
    case "mentors":
      return (
        <svg {...common}>
          <circle cx="9" cy="7.5" r="3" />
          <path d="M3 19.5a6 6 0 0 1 12 0" />
          <circle cx="17" cy="8.5" r="2.5" />
          <path d="M16 19.5a5 5 0 0 1 5-5" />
        </svg>
      );
    case "shop":
      return (
        <svg {...common}>
          <path d="M6 7h12l1.5 13H4.5L6 7z" />
          <path d="M9 7V5a3 3 0 0 1 6 0v2" />
        </svg>
      );
    case "trophy":
      return (
        <svg {...common}>
          <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
          <path d="M7 6H4v2a3 3 0 0 0 3 3" />
          <path d="M17 6h3v2a3 3 0 0 1-3 3" />
          <path d="M12 14v5" />
          <path d="M8 20h8" />
        </svg>
      );
    case "target":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      );
    case "folder":
      return (
        <svg {...common}>
          <path d="M3 6a2 2 0 0 1 2-2h4.5l2 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z" />
        </svg>
      );
    case "tasks":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <path d="M8 10l2 2 4-4" />
          <path d="M8 16h8" />
        </svg>
      );
    case "gallery":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" />
          <path d="M21 15l-5-5-5 5-3-3-5 5" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      );
    case "edit":
      return (
        <svg {...common}>
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
        </svg>
      );
    case "trash":
      return (
        <svg {...common}>
          <path d="M3 6h18" />
          <path d="M8 6V4h8v2" />
          <path d="M6 6l1 14h10l1-14" />
          <line x1="10" y1="10" x2="10" y2="16" />
          <line x1="14" y1="10" x2="14" y2="16" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 17v5" />
          <path d="M5 17h14v-1.8a2 2 0 0 0-1-1.7l-1-.6V7l1.5-2V3h-13v2L7 7v5.9l-1 .6a2 2 0 0 0-1 1.7V17z" fill={filled ? "currentColor" : "none"} />
        </svg>
      );
    case "up":
      return (
        <svg {...common}>
          <path d="M12 19V5" />
          <path d="M5 12l7-7 7 7" />
        </svg>
      );
    case "down":
      return (
        <svg {...common}>
          <path d="M12 5v14" />
          <path d="M5 12l7 7 7-7" />
        </svg>
      );
    case "heart":
      return (
        <svg {...common}>
          <path
            d="M12 20.5s-7.5-4.7-9.2-9C1.6 8.3 3.8 5 7.1 5c1.9 0 3.6 1 4.9 2.6C13.3 6 15 5 16.9 5c3.3 0 5.5 3.3 4.3 6.5-1.7 4.3-9.2 9-9.2 9z"
            fill={filled ? "currentColor" : "none"}
          />
        </svg>
      );
    case "bookmark":
      return (
        <svg {...common}>
          <path
            d="M6 4h12v17l-6-4-6 4V4z"
            fill={filled ? "currentColor" : "none"}
          />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill={filled ? "currentColor" : "none"} />
        </svg>
      );
    case "close":
      return (
        <svg {...common}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case "next":
      return (
        <svg {...common}>
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      );
    case "download":
      return (
        <svg {...common}>
          <path d="M12 3v12" />
          <path d="M7 11l5 5 5-5" />
          <path d="M4 19h16" />
        </svg>
      );
    case "upload":
      return (
        <svg {...common}>
          <path d="M12 16V4" />
          <path d="M7 9l5-5 5 5" />
          <path d="M4 20h16" />
        </svg>
      );
    case "flame":
      return (
        <svg {...common}>
          <path
            d="M12 2.5c1.5 3 4.5 5 4.5 9a4.5 4.5 0 1 1-9 0c0-2 1-3.8 2-5 .5 1.5 1.5 2 2.5 2 0-2-.5-4 0-6z"
            fill={filled ? "currentColor" : "none"}
          />
        </svg>
      );
    case "claw":
      return (
        <svg {...common}>
          <path d="M6 19L9 6l3 7 3-7 3 13" />
          <path d="M4 19h16" />
        </svg>
      );
    case "coin":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" fill={filled ? "#FFD500" : "none"} />
          <path d="M12 7.5v9" />
          <path d="M14.5 9.5a2.5 2.5 0 0 0-5 0c0 1.4 5 1.4 5 3a2.5 2.5 0 0 1-5 0" />
        </svg>
      );
    case "gift":
      return (
        <svg {...common}>
          <rect x="3" y="8" width="18" height="4" rx="1" />
          <path d="M5 12h14v8H5z" />
          <path d="M12 8v12" />
          <path d="M12 8H8.5a2 2 0 1 1 0-4C11 4 12 8 12 8z" />
          <path d="M12 8h3.5a2 2 0 1 0 0-4C13 4 12 8 12 8z" />
        </svg>
      );
    case "soundOn":
      return (
        <svg {...common}>
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 6a8.5 8.5 0 0 1 0 12" />
        </svg>
      );
    case "soundOff":
      return (
        <svg {...common}>
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
          <line x1="22" y1="9" x2="16" y2="15" />
          <line x1="16" y1="9" x2="22" y2="15" />
        </svg>
      );
    case "star":
      return (
        <svg {...common}>
          <polygon
            points="12 2.5 15.1 8.8 22 9.8 17 14.7 18.2 21.5 12 18.3 5.8 21.5 7 14.7 2 9.8 8.9 8.8 12 2.5"
            fill={filled ? "currentColor" : "none"}
          />
        </svg>
      );
  }
}

export interface IconTooltipButtonProps {
  icon: PureIconName;
  tooltip: string;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  active?: boolean;
  className?: string;
  size?: number;
  filled?: boolean;
  disabled?: boolean;
  badge?: string | number;
  label?: string;
  tooltipPos?: "top" | "bottom";
  type?: "button" | "submit";
}

export function IconTooltipButton({
  icon,
  tooltip,
  onClick,
  active = false,
  className = "",
  size = 18,
  filled = false,
  disabled = false,
  badge,
  label,
  tooltipPos = "top",
  type = "button",
}: IconTooltipButtonProps) {
  const hasCustomBg = /\bbg-\[/.test(className);
  const toneClass = hasCustomBg
    ? ""
    : active
      ? "bg-[#1E6BFF] text-[#FEFEFA]"
      : "bg-[#FEFEFA] text-[#123850]";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-tooltip={tooltip}
      data-tooltip-pos={tooltipPos === "bottom" ? "bottom" : undefined}
      aria-label={tooltip}
      className={`doodle-btn relative inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-extrabold transition-colors ${toneClass} ${
        disabled ? "cursor-not-allowed opacity-50" : ""
      } ${className}`}
    >
      <PureIcon name={icon} size={size} filled={filled} />
      {label ? <span>{label}</span> : null}
      {badge !== undefined && badge !== null && badge !== "" ? (
        <span className="rounded-full border border-[#123850] bg-[#FFD500] px-1.5 py-0.5 text-[10px] font-black leading-none text-[#123850]">
          {badge}
        </span>
      ) : null}
    </button>
  );
}
