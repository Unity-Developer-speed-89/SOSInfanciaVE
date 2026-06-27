import Link from "next/link";
import { Heart, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-arena px-4 py-16">
      <div className="accent-line-urgencia max-w-md rounded-2xl bg-white p-10 text-center shadow-sm">
        <p className="font-display text-7xl font-black text-urgencia/20">404</p>
        <h1 className="font-display text-section mt-2 font-bold text-tierra">
          Página no encontrada
        </h1>
        <p className="mt-3 text-base text-sombra">
          Esta sección no existe, pero puedes volver al inicio o buscar casos
          activos.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="btn-touch inline-flex items-center justify-center gap-2 rounded-xl bg-tierra px-6 font-bold text-white"
          >
            <Home className="h-5 w-5" aria-hidden />
            Ir al inicio
          </Link>
          <Link
            href="/buscar"
            className="btn-touch inline-flex items-center justify-center gap-2 rounded-xl border border-sombra/30 px-6 font-bold text-tierra"
          >
            Buscar casos
          </Link>
        </div>
        <Link
          href="/soy-un-nino"
          className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-naranja-nino"
        >
          <Heart className="h-4 w-4" aria-hidden />
          Soy un niño y necesito ayuda
        </Link>
      </div>
    </div>
  );
}
