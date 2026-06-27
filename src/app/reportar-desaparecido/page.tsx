import type { Metadata } from "next";
import { ReportForm } from "@/components/forms/ReportForm";

export const metadata: Metadata = {
  title: "Reportar desaparecido",
  description:
    "Avisa si buscas a un menor desaparecido tras el terremoto en Venezuela.",
};

export default function ReportarDesaparecidoPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-urgencia">
          Aviso de búsqueda
        </p>
        <h1 className="font-display text-section mt-2 font-bold text-tierra">
          Reportar menor desaparecido
        </h1>
        <p className="mt-3 text-base text-sombra">
          Completa estos pasos con calma. Tu aviso puede ayudar a reunir a tu
          familia. Guardamos tu progreso por si se corta la señal.
        </p>
      </div>
      <ReportForm />
    </div>
  );
}
