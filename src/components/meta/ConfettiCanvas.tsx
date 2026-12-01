"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
} from "react";

const CONFETTI_EVENT = "puma:confetti";
const CONFETTI_COLORS = [
  "#FF3366",
  "#1E6BFF",
  "#FFD500",
  "#00C853",
  "#9C27B0",
  "#D69A3F",
] as const;

interface ConfettiDetail {
  count?: number;
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rot: number;
  vrot: number;
  life: number;
}

function isMotionReduced(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return true;
  }
  if (document.documentElement.getAttribute("data-motion") === "reduced") {
    return true;
  }
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function launchConfetti(count = 55): void {
  if (typeof window === "undefined" || isMotionReduced()) {
    return;
  }
  window.dispatchEvent(
    new CustomEvent<ConfettiDetail>(CONFETTI_EVENT, {
      detail: { count },
    })
  );
}

export interface CardTiltResult<T extends HTMLElement = HTMLDivElement> {
  style: CSSProperties;
  onMouseMove: (event: MouseEvent<T>) => void;
  onMouseLeave: () => void;
  handlers: {
    onMouseMove: (event: MouseEvent<T>) => void;
    onMouseLeave: () => void;
  };
}

export function useCardTilt<T extends HTMLElement = HTMLDivElement>(
  enabled = true
): CardTiltResult<T> {
  const [tilt, setTilt] = useState<{ rx: number; ry: number; active: boolean }>({
    rx: 0,
    ry: 0,
    active: false,
  });

  const onMouseMove = useCallback(
    (event: MouseEvent<T>) => {
      if (!enabled || isMotionReduced()) {
        return;
      }
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      const maxDeg = 5;
      setTilt({
        rx: Number((-py * maxDeg * 2).toFixed(2)),
        ry: Number((px * maxDeg * 2).toFixed(2)),
        active: true,
      });
    },
    [enabled]
  );

  const onMouseLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, active: false });
  }, []);

  const style = useMemo<CSSProperties>(() => {
    if (!enabled) {
      return {};
    }
    return {
      transform: tilt.active
        ? `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`
        : "perspective(800px) rotateX(0deg) rotateY(0deg) translateZ(0)",
      transition: tilt.active
        ? "transform 0.08s ease-out"
        : "transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1)",
      willChange: tilt.active ? "transform" : undefined,
    };
  }, [enabled, tilt.active, tilt.rx, tilt.ry]);

  const handlers = useMemo(
    () => ({ onMouseMove, onMouseLeave }),
    [onMouseMove, onMouseLeave]
  );

  return { style, onMouseMove, onMouseLeave, handlers };
}

export function ConfettiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const handleConfetti = (event: Event) => {
      if (isMotionReduced()) {
        return;
      }
      const canvas = canvasRef.current ?? (document.getElementById("confetti-canvas") as HTMLCanvasElement | null);
      if (!canvas) {
        return;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        return;
      }

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      const customEvent = event as CustomEvent<ConfettiDetail>;
      const requested = customEvent.detail?.count ?? 55;
      const count = Math.max(1, Math.min(180, requested));

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const parts: ConfettiParticle[] = Array.from({ length: count }, () => ({
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * 0.45,
        vx: (Math.random() - 0.5) * 14,
        vy: -Math.random() * 14 - 4,
        size: 6 + Math.random() * 7,
        color:
          CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        rot: Math.random() * 6.28,
        vrot: (Math.random() - 0.5) * 0.25,
        life: 85 + Math.random() * 30,
      }));

      let frame = 0;

      const tick = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        let alive = false;

        for (const p of parts) {
          if (p.life <= 0) continue;
          alive = true;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.42;
          p.rot += p.vrot;
          p.life -= 1;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.strokeStyle = "#123850";
          ctx.lineWidth = 1.5;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
          ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
          ctx.restore();
        }

        frame += 1;
        if (alive && frame < 140) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    window.addEventListener(CONFETTI_EVENT, handleConfetti);
    return () => {
      window.removeEventListener(CONFETTI_EVENT, handleConfetti);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <>
      <div className="grainy-mesh" aria-hidden="true" />
      <div className="grainy-noise" aria-hidden="true" />
      <canvas
        id="confetti-canvas"
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-[120]"
        aria-hidden="true"
      />
      <svg
        width="0"
        height="0"
        className="pointer-events-none absolute"
        aria-hidden="true"
      >
        <defs>
          <filter id="pencil-sketch">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.04"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="1.5"
            />
          </filter>
        </defs>
      </svg>
    </>
  );
}
