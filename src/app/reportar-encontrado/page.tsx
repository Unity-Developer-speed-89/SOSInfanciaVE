import type { Metadata } from "next";
import { ReportPageClient } from "@/components/forms/ReportPageClient";
import { PrivacyNotice } from "@/components/ui/PrivacyNotice";

export const metadata: Metadata = {
  title: "Reportar encontrado",
  description:
    "Avisa si encontraste a un menor que necesita volver con su familia.",
};

export default function ReportarEncontradoPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-green-hope">
          Aviso de hallazgo
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-text-primary">
          Reportar niño encontrado
        </h1>
        <p className="mt-3 text-base text-text-secondary">
          Gracias por ayudar. Tu aviso puede devolverle la sonrisa a una
          familia.
        </p>
      </div>

      <PrivacyNotice className="mb-6" />

      <ReportPageClient type="encontrado" label="🟢 Iniciar reporte" />
    </div>
  );
}
