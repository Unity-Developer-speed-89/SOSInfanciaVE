"use client";

import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import type { Case } from "@/types";

const CasesMap = dynamic(
  () => import("@/components/map/CasesMap").then((m) => m.CasesMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[420px] animate-pulse rounded-xl bg-white/10" aria-hidden />
    ),
  }
);

interface HomeMapSectionProps {
  cases: Case[];
}

export function HomeMapSection({ cases }: HomeMapSectionProps) {
  const hasCases = cases.length > 0;

  return (
    <section className="bg-tierra py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-section mb-2 font-bold">
          Mapa de avisos activos
        </h2>
        <p className="mb-8 max-w-xl text-white/70">
          {hasCases
            ? "Zonas con reportes activos. Rojo: buscados. Verde: encontrados. Azul: reunificados."
            : "Aquí aparecerán los avisos cuando se registren en la plataforma."}
        </p>

        {hasCases ? (
          <CasesMap cases={cases} height="420px" />
        ) : (
          <div className="flex h-[280px] flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/5 px-6 text-center">
            <MapPin className="mb-3 h-10 w-10 text-white/40" aria-hidden />
            <p className="text-lg font-medium text-white/80">
              Sin avisos en el mapa por ahora
            </p>
            <p className="mt-1 max-w-sm text-sm text-white/50">
              Los reportes aparecerán aquí cuando la plataforma esté en operación.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
