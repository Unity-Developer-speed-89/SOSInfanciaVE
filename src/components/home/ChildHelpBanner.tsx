import Link from "next/link";
import { Heart } from "lucide-react";

export function ChildHelpBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-urgencia-light p-8 md:flex-row md:items-center">
        <div className="flex gap-4">
          <Heart className="h-10 w-10 shrink-0 text-urgencia" aria-hidden />
          <div>
            <h3 className="text-[22px] font-bold text-text-primary">
              ¿Eres un niño y necesitas ayuda?
            </h3>
            <p className="mt-2 text-text-secondary">
              No tengas miedo. Toca el botón y pide ayuda. Alguien te escuchará.
            </p>
          </div>
        </div>
        <div className="w-full shrink-0 text-center md:w-auto">
          <Link
            href="/soy-un-nino"
            className="btn-primary btn-touch w-full md:w-auto"
          >
            Pedir ayuda ahora
          </Link>
          <p className="mt-2 text-xs text-text-muted">Disponible 24/7</p>
        </div>
      </div>
    </section>
  );
}
