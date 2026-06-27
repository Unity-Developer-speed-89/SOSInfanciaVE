import type { Metadata } from "next";
import { MapaPageClient } from "./mapa-client";

export const metadata: Metadata = {
  title: "Mapa de casos",
  description: "Mapa de casos reportados de niños en Venezuela.",
};

export default function MapaPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
      <h1 className="font-display text-3xl font-bold text-text-primary">
        Mapa de casos
      </h1>
      <p className="mt-2 text-text-secondary">
        Los casos aparecerán en el mapa a medida que sean reportados y
        verificados.
      </p>
      <div className="mt-8">
        <MapaPageClient />
      </div>
    </div>
  );
}
