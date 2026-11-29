"use client";

import { useMemo, useState } from "react";
import { TarjetaAlumno } from "@/components/TarjetaAlumno";
import { EscenaApartado } from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import type { Alumno } from "@/lib/alumno-tipos";

export function MuroInteractivo({ alumnos }: { alumnos: Alumno[] }) {
  const [busqueda, setBusqueda] = useState("");

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    if (!q) return alumnos;
    return alumnos.filter(
      (a) => a.nombre.toLowerCase().includes(q) || a.usuario.toLowerCase().includes(q)
    );
  }, [alumnos, busqueda]);

  return (
    <div className="space-y-4">
      <SketchCard className="flex flex-wrap items-center justify-between gap-4 p-4">
        <div className="flex items-center gap-4">
          <EscenaApartado tipo="muro" />
          <div>
            <h2 className="text-base font-black text-[#123850] sm:text-lg">
              Muro de Integrantes
            </h2>
            <p className="font-mono text-xs font-bold text-[#123850]/70">
              {filtrados.length} de {alumnos.length} integrantes
            </p>
          </div>
        </div>
        <input
          type="search"
          aria-label="Buscar integrante en el muro"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar integrante…"
          className="w-full max-w-xs rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-3.5 py-2 text-sm font-bold text-[#123850]"
        />
      </SketchCard>

      <div className="flex items-center justify-center py-1" aria-hidden="true">
        <svg viewBox="0 0 320 20" className="h-5 w-full max-w-md" fill="none">
          <path
            d="M6 10 Q30 4 54 10 T102 10 T150 10 T198 10 T246 10 T294 10 L314 10"
            stroke="#123850"
            strokeOpacity="0.35"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="160" cy="10" r="3.5" fill="#D69A3F" stroke="#123850" strokeWidth="1.8" />
        </svg>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtrados.map((alumno) => (
          <TarjetaAlumno key={alumno.usuario} alumno={alumno} />
        ))}
      </div>
    </div>
  );
}
