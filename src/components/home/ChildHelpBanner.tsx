import Link from "next/link";
import { Heart } from "lucide-react";

export function ChildHelpBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8">
      <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border border-amber-warn bg-amber-light p-8 sm:flex-row">
        <div className="flex items-start gap-4">
          <Heart className="h-10 w-10 shrink-0 text-red-alert" aria-hidden />
          <div>
            <h3 className="font-display text-2xl font-bold text-child-text">
              ¿Eres un niño y necesitas ayuda?
            </h3>
            <p className="mt-1 text-child-text/80">
              No tengas miedo. Toca el botón y pide ayuda. Alguien te escuchará.
            </p>
          </div>
        </div>
        <Link
          href="/soy-un-nino"
          role="button"
          className="shrink-0 rounded-xl bg-red-alert px-6 py-4 text-center font-bold text-white shadow-md transition-transform hover:scale-105"
        >
          Pedir ayuda ahora
          <span className="block text-xs font-normal text-white/80">
            Disponible 24/7
          </span>
        </Link>
      </div>
    </section>
  );
}
