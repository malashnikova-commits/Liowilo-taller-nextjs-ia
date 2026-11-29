import Link from "next/link";
import { notFound } from "next/navigation";
import { DoodleDivider } from "@/components/sketch/DoodleDivider";
import { FondoTematico } from "@/components/sketch/FondoTematico";
import { AvatarIlustrado } from "@/components/sketch/IlustracionesDoodle";
import { SketchCard } from "@/components/sketch/SketchCard";
import { UnitCircleBadge } from "@/components/sketch/UnitCircleBadge";
import { getAlumno } from "@/lib/alumnos";
import { PanelAlanCruz } from "./PanelAlanCruz";

const USUARIO = "alan-cruz-hernandez";

export default function PaginaAlanCruz() {
  const alumno = getAlumno(USUARIO);
  if (!alumno) notFound();

  return (
    <main className="relative mx-auto max-w-4xl space-y-6 px-4 py-8 sm:py-10">
      <FondoTematico apartado="muro" />

      <Link
        href="/"
        className="relative z-10 inline-flex items-center gap-2 rounded-xl border-2 border-[#123850] bg-[#FEFEFA] px-4 py-1.5 font-mono text-xs font-black text-[#123850] shadow-[3px_3px_0px_#123850] transition-transform duration-150 hover:-translate-y-0.5 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
      >
        ← Volver a la plataforma
      </Link>

      <SketchCard variant="principal" className="nota-cinta relative z-10 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <AvatarIlustrado
              avatar={alumno.emoji}
              usuarioSlug={alumno.usuario}
              size={64}
              alt={alumno.nombre}
            />
            <div>
              <h1 className="text-2xl font-black text-[#123850] sm:text-3xl">{alumno.nombre}</h1>
              <p className="font-mono text-xs font-bold text-[#123850]/70">@{alumno.usuario}</p>
            </div>
          </div>

          <UnitCircleBadge grados={360} size={54} label="5/5" />
        </div>

        <p className="mt-4 text-sm font-medium text-[#123850]/70 sm:text-base">“{alumno.frase}”</p>
      </SketchCard>

      <DoodleDivider />

      <div className="relative z-10">
        <PanelAlanCruz promptFavorito={alumno.promptFavorito} />
      </div>
    </main>
  );
}
