"use client";

import { useEffect } from "react";
import { SketchCard } from "@/components/sketch/SketchCard";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error capturado en la plataforma:", error);
  }, [error]);

  const limpiarCacheYRecargar = () => {
    try {
      if (typeof window !== "undefined") {
        const keys = Object.keys(window.localStorage);
        for (const k of keys) {
          if (
            k.startsWith("plataforma-progreso-v1-") ||
            k === "plataforma-curriculum-config-v1" ||
            k === "plataforma-mostrar-login-v1"
          ) {
            window.localStorage.removeItem(k);
          }
        }
        window.location.href = "/";
      }
    } catch {
      reset();
    }
  };

  return (
    <main className="fondo-cuadricula min-h-[calc(100vh-56px)] px-4 py-12">
      <div className="mx-auto max-w-lg">
        <SketchCard variant="principal" className="space-y-4 p-6">
          <h1 className="text-xl font-black text-[#123850]">
            Ocurrió un inconveniente al abrir la vista
          </h1>
          <p className="font-mono text-xs font-bold text-[#355870]">
            {error.message || "Error inesperado de hidratación o almacenamiento local."}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#D69A3F] px-4 py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850]"
            >
              Reintentar
            </button>
            <button
              type="button"
              onClick={limpiarCacheYRecargar}
              className="cursor-pointer rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-4 py-2 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850]"
            >
              Limpiar caché local y abrir plataforma
            </button>
          </div>
        </SketchCard>
      </div>
    </main>
  );
}
