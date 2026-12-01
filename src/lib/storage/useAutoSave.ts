"use client";

import { useEffect, useRef } from "react";
import type { ProgresoUsuario } from "@/lib/auth";
import type { EstadoGuardado } from "@/components/auth/AuthProvider";
import { guardarProgresoLocal } from "./localDB";

interface UseAutoSaveOpciones {
  progreso: ProgresoUsuario | null;
  habilitado: boolean;
  onEstadoCambio: (estado: EstadoGuardado) => void;
}

export function useAutoSave({
  progreso,
  habilitado,
  onEstadoCambio,
}: UseAutoSaveOpciones): void {
  const primerRenderRef = useRef(true);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!habilitado || !progreso) return;

    if (primerRenderRef.current) {
      primerRenderRef.current = false;
      return;
    }

    onEstadoCambio("guardando");
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(async () => {
      try {
        await guardarProgresoLocal(progreso);
        onEstadoCambio("guardado");
      } catch {
        onEstadoCambio("error");
      }
    }, 600);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [progreso, habilitado, onEstadoCambio]);
}
