import type { Metadata } from "next";
import { ChildForm } from "@/components/forms/ChildForm";

export const metadata: Metadata = {
  title: "Soy un niño",
  description: "Pide ayuda si no encuentras a tu familia. Estamos para escucharte.",
};

export default function SoyUnNinoPage() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-arena px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-lg">
        <div className="mb-8 text-center">
          <p className="text-5xl mb-4" aria-hidden>
            🤝
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-tierra">
            Estás a salvo aquí
          </h1>
          <p className="mt-4 text-xl text-sombra leading-relaxed">
            Responde estas preguntas.
            <br />
            Vamos a ayudarte.
          </p>
        </div>
        <ChildForm />
      </div>
    </div>
  );
}
