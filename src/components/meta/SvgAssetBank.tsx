"use client";

import React, { useEffect, useState } from "react";
import { obtenerPaletaCampo } from "@/lib/fields/paletaCampos";

export interface SvgAssetArtProps {
  id: string;
  title?: string;
  accent?: string;
  preferGif?: boolean;
  className?: string;
}

const PREFIX_ACCENTS: Record<string, string> = {
  mat_: "#1E6BFF",
  men_: "#D69A3F",
  shop_: "#9C27B0",
  ach_: "#00C853",
  mis_: "#FF3366",
  lob_: "#1E6BFF",
  stk_: "#FFD500",
};

function resolveAssetAccent(id: string, accent?: string): { accentColor: string; bgTint: string } {
  if (/^[MF]\d{2}$/i.test(id)) {
    const pal = obtenerPaletaCampo(id.toUpperCase());
    return {
      accentColor: accent || pal.accent,
      bgTint: pal.cardBg,
    };
  }
  const prefix = Object.keys(PREFIX_ACCENTS).find((p) => id.startsWith(p));
  return {
    accentColor: accent || (prefix ? PREFIX_ACCENTS[prefix] : "#1E6BFF"),
    bgTint: "#FBF6EA",
  };
}

function isDirectImageSource(id: string): boolean {
  return (
    id.startsWith("data:image/") ||
    id.startsWith("http://") ||
    id.startsWith("https://") ||
    id.startsWith("/")
  );
}

export function SvgAssetArt({
  id,
  title,
  accent,
  preferGif = true,
  className = "h-24 w-24",
}: SvgAssetArtProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [id, preferGif]);

  const directSrc = isDirectImageSource(id);
  const gifSrc = directSrc ? id : `/assets/gifs-110/${id}.gif`;
  const shouldShowImg = (preferGif || directSrc) && !imgFailed && Boolean(id);

  if (shouldShowImg) {
    return (
      <img
        src={gifSrc}
        alt={title || id}
        onError={() => setImgFailed(true)}
        className={`rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] object-cover ${className}`}
      />
    );
  }

  const { accentColor, bgTint } = resolveAssetAccent(id, accent);
  const shortTag = (title || id).slice(0, 6).toUpperCase();

  return (
    <div
      role="img"
      aria-label={title || id}
      className={`relative flex items-center justify-center overflow-hidden rounded-2xl border-2 border-[#123850] bg-[#FEFEFA] ${className}`}
      style={{ backgroundColor: bgTint }}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <defs>
          <radialGradient id={`gb-${id}`} cx="45%" cy="40%" r="55%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.45" />
            <stop offset="65%" stopColor="#FFD500" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FEFEFA" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx="60"
          cy="60"
          r="44"
          fill={`url(#gb-${id})`}
          className="svg-pulse"
        />

        <g className="svg-float">
          <rect
            x="28"
            y="26"
            width="64"
            height="64"
            rx="16"
            fill="#FEFEFA"
            stroke="#123850"
            strokeWidth="3.2"
          />
          <path
            d="M36 44 Q60 32 84 44"
            fill="none"
            stroke={accentColor}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx="60"
            cy="60"
            r="14"
            fill={accentColor}
            fillOpacity="0.22"
            stroke="#123850"
            strokeWidth="2.8"
          />
          <text
            x="60"
            y="64"
            textAnchor="middle"
            fill="#123850"
            fontSize="11"
            fontWeight="900"
            fontFamily="monospace"
          >
            {shortTag}
          </text>
        </g>

        <path
          d="M24 24l3 6 6 3-6 3-3 6-3-6-6-3 6-3z"
          fill="#FFD500"
          stroke="#123850"
          strokeWidth="1.5"
          className="svg-spark"
        />
        <circle
          cx="96"
          cy="28"
          r="4.5"
          fill="#FF3366"
          stroke="#123850"
          strokeWidth="1.5"
          className="svg-spark"
        />
      </svg>
    </div>
  );
}
