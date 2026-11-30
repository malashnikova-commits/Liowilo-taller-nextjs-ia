import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CampoDetalleClient } from "@/components/fields/CampoDetalleClient";
import { CURRICULUM_FIELDS, getFieldBySlug } from "@/data/fields";

export const dynamicParams = false;

export function generateStaticParams() {
  return CURRICULUM_FIELDS.map((field) => ({
    slug: field.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const field = getFieldBySlug(slug);

  if (!field) {
    return {
      title: "Campo no encontrado | Mapa de 52 Campos",
    };
  }

  const etiquetaDisc = field.disciplina === "matematica" ? "Matemática" : "Física";
  return {
    title: `${field.nombreEs} (${field.id}) | ${etiquetaDisc} — 52 Campos`,
    description: `${field.nombreEn} · Etapa ${field.etapa}: ${field.etapaTitulo}. Temario en 4 niveles, métodos clave, laboratorio interactivo y ejercicios APB.`,
  };
}

export default async function CampoDetallePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const field = getFieldBySlug(slug);

  if (!field) {
    notFound();
  }

  return (
    <main className="fondo-cuadricula min-h-[calc(100vh-56px)]">
      <CampoDetalleClient field={field} />
    </main>
  );
}
