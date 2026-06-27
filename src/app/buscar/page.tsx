import { Suspense } from "react";
import type { Metadata } from "next";
import BuscarPage from "./buscar-content";

export const metadata: Metadata = {
  title: "Buscar casos",
  description: "Busca avisos de menores desaparecidos o encontrados en Venezuela.",
};

export default function BuscarRoute() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-14 text-center text-text-secondary">
          Cargando búsqueda...
        </div>
      }
    >
      <BuscarPage />
    </Suspense>
  );
}
