import type { Metadata } from "next";
import { FoundForm } from "@/components/forms/FoundForm";

export const metadata: Metadata = {
  title: "Reportar encontrado",
  description:
    "Avisa si encontraste a un menor que necesita volver con su familia.",
};

export default function ReportarEncontradoPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8 accent-line-esperanza pl-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-esperanza">
          Aviso de hallazgo
        </p>
        <h1 className="font-display text-section mt-2 font-bold text-tierra">
          Reportar niño encontrado
        </h1>
        <p className="mt-3 text-base text-sombra">
          Gracias por ayudar. Tu aviso puede devolverle la sonrisa a una
          familia. Solo te tomará unos minutos.
        </p>
      </div>
      <FoundForm />
    </div>
  );
}
