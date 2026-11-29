"use client";

import { useEffect, useState } from "react";
import type { ConfetiPieza, ParticulaVuelo } from "@/hooks/useGameFeedback";
import { ASSETS_GAMIFICATION } from "@/lib/assetsManifest";

function ParticulaViajera({ p }: { p: ParticulaVuelo }) {
  const [destino, setDestino] = useState<{ x: number; y: number } | null>(null);
  const [activo, setActivo] = useState(false);

  useEffect(() => {
    const el = document.getElementById(p.targetId);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setDestino({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    const t = window.setTimeout(() => setActivo(true), p.delayMs + 16);
    return () => window.clearTimeout(t);
  }, [p.targetId, p.delayMs]);

  if (!destino) return null;

  const dx = destino.x - p.startX;
  const dy = destino.y - p.startY;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-50 transition-all duration-500"
      style={{
        left: p.startX,
        top: p.startY,
        transform: activo
          ? `translate(${dx}px, ${dy}px) scale(0.7)`
          : "translate(0px, 0px) scale(1.15)",
        opacity: activo ? 0.15 : 1,
        transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      }}
    >
      {p.tipo === "coins" ? (
        <img
          src={ASSETS_GAMIFICATION.economia.coinPumaPeso}
          alt=""
          className="h-7 w-7 object-contain"
        />
      ) : p.tipo === "crystals" ? (
        <img
          src={ASSETS_GAMIFICATION.economia.gemGarritaCristal}
          alt=""
          className="h-7 w-7 object-contain"
        />
      ) : (
        <span className="inline-block rounded-full border-2 border-[#123850] bg-[#D69A3F] px-2 py-0.5 font-mono text-[10px] font-black text-[#123850]">
          +XP
        </span>
      )}
    </div>
  );
}

function ConfetiVolador({ pieza }: { pieza: ConfetiPieza }) {
  const [lanzado, setLanzado] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setLanzado(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-50 transition-all duration-1000 ease-out"
      style={{
        left: pieza.x,
        top: pieza.y,
        transform: lanzado
          ? `translate(${pieza.vx}px, ${pieza.vy + 220}px) rotate(240deg) scale(0.75)`
          : "translate(0px, 0px) rotate(0deg) scale(1)",
        opacity: lanzado ? 0 : 1,
      }}
    >
      {pieza.esEstrella ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <polygon
            points="12,2 15,9 22,9.5 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9.5 9,9"
            fill="#D69A3F"
            stroke="#123850"
            strokeWidth="2"
          />
        </svg>
      ) : (
        <span
          className="block h-3 w-3 rounded-sm border border-[#123850]"
          style={{ backgroundColor: pieza.color }}
        />
      )}
    </div>
  );
}

export function RewardFlightParticles({
  particulas,
  confeti,
}: {
  particulas: ParticulaVuelo[];
  confeti: ConfetiPieza[];
}) {
  if (particulas.length === 0 && confeti.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {particulas.map((p) => (
        <ParticulaViajera key={p.id} p={p} />
      ))}
      {confeti.map((c) => (
        <ConfetiVolador key={c.id} pieza={c} />
      ))}
    </div>
  );
}
