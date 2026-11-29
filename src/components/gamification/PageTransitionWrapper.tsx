"use client";

import { useEffect, type ReactNode } from "react";
import { ASSETS_GAMIFICATION } from "@/lib/assetsManifest";
import { SoundManager } from "@/lib/SoundManager";

interface PageTransitionWrapperProps {
  transitionKey: string;
  mode?: "iris" | "slide";
  children: ReactNode;
}

export function PageTransitionWrapper({
  transitionKey,
  mode = "slide",
  children,
}: PageTransitionWrapperProps) {
  useEffect(() => {
    SoundManager.playPageWhoosh();
  }, [transitionKey]);

  return (
    <div
      key={transitionKey}
      className={
        mode === "iris"
          ? "cortina-iris-entrada relative"
          : "transicion-materia-elastica relative"
      }
    >
      {mode === "iris" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 right-4 z-10 flex items-center gap-1 rounded-full border-2 border-[#123850] bg-[#FEFEFA] px-2 py-0.5 shadow-[2px_2px_0px_#123850]"
        >
          <img
            src={ASSETS_GAMIFICATION.mascotas.pumaM}
            alt=""
            className="h-5 w-5 rounded-full object-contain"
          />
          <span className="font-mono text-[9px] font-black text-[#123850]">LECCIÓN</span>
        </div>
      )}
      {children}
    </div>
  );
}
