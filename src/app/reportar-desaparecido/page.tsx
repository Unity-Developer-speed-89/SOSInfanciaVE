import type { Metadata } from "next";
import { ReportPageClient } from "@/components/forms/ReportPageClient";
import { PrivacyNotice } from "@/components/ui/PrivacyNotice";

export const metadata: Metadata = {
  title: "Reportar desaparecido",
  description:
    "Avisa si buscas a un menor desaparecido tras el terremoto en Venezuela.",
};

export default function ReportarDesaparecidoPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-red-alert">
          Aviso de búsqueda
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-text-primary">
          Reportar niño desaparecido
        </h1>
        <p className="mt-3 text-base text-text-secondary">
          Completa estos pasos con calma. Tu aviso puede ayudar a reunir a tu
          familia.
        </p>
      </div>

      <PrivacyNotice className="mb-6" />

      <ReportPageClient type="desaparecido" label="📋 Iniciar reporte" />
    </div>
  );
}
