"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CaseCard } from "@/components/ui/CaseCard";
import { SearchBar } from "@/components/ui/SearchBar";
import { CASES } from "@/lib/cases";
import { filterCases } from "@/lib/case-utils";
import type { CaseFilters } from "@/types";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

const PAGE_SIZE = 6;

export default function BuscarPage() {
  const searchParams = useSearchParams();
  const estadoParam = searchParams.get("estado") ?? "";

  const [filters, setFilters] = useState<CaseFilters>({
    nombre: "",
    edad: "",
    zona: "",
    estado: (estadoParam as CaseFilters["estado"]) || "",
    fecha: "",
  });
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => filterCases(CASES, filters), [filters]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageCases = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleFilterChange = (next: CaseFilters) => {
    setFilters(next);
    setPage(1);
  };

  const hasActiveFilters =
    Boolean(filters.nombre) ||
    Boolean(filters.edad) ||
    Boolean(filters.zona) ||
    Boolean(filters.estado) ||
    Boolean(filters.fecha);
  const isEmptyDatabase = CASES.length === 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-8">
        <h1 className="font-display text-section font-bold text-tierra">
          Buscar casos
        </h1>
        <p className="mt-2 text-base text-sombra">
          Revisa los avisos registrados. Si reconoces a alguien, contacta a
          través del número de caso.
        </p>
      </div>

      <SearchBar filters={filters} onChange={handleFilterChange} className="mb-8" />

      {filtered.length === 0 ? (
        <div className="accent-line-cielo rounded-2xl bg-white p-10 text-center shadow-sm">
          <svg
            viewBox="0 0 120 120"
            className="mx-auto mb-6 h-28 w-28 text-sombra/30"
            aria-hidden
          >
            <circle cx="60" cy="45" r="22" fill="currentColor" opacity="0.3" />
            <ellipse cx="60" cy="95" rx="35" ry="22" fill="currentColor" opacity="0.2" />
            <path
              d="M30 60 Q60 30 90 60"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              opacity="0.4"
            />
          </svg>
          <h2 className="font-display text-xl font-bold text-tierra">
            {isEmptyDatabase && !hasActiveFilters
              ? "Aún no hay avisos registrados"
              : "No encontramos casos con esos datos"}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base text-sombra">
            {isEmptyDatabase && !hasActiveFilters ? (
              <>
                La plataforma está lista para recibir reportes. Puedes{" "}
                <a href="/reportar-desaparecido" className="font-semibold text-cielo">
                  hacer un aviso
                </a>{" "}
                o{" "}
                <a href="/reportar-encontrado" className="font-semibold text-cielo">
                  reportar un hallazgo
                </a>
                .
              </>
            ) : (
              <>
                No te rindas. Prueba con otro nombre o zona, o{" "}
                <a href="/reportar-desaparecido" className="font-semibold text-cielo">
                  haz un aviso nuevo
                </a>
                . Seguimos buscando juntos.
              </>
            )}
          </p>
          <p className="mt-4 inline-flex items-center gap-1 text-sm text-esperanza">
            <Heart className="h-4 w-4" aria-hidden />
            La esperanza no se pierde
          </p>
        </div>
      ) : (
        <>
          <p className="mb-4 text-sm text-sombra">
            {filtered.length} {filtered.length === 1 ? "caso" : "casos"} encontrados
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pageCases.map((caso) => (
              <CaseCard key={caso.id} caso={caso} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="btn-touch inline-flex items-center gap-1 rounded-xl border border-sombra/30 bg-white px-4 font-semibold text-tierra disabled:opacity-40"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
                Anterior
              </button>
              <span className="text-sm text-sombra">
                Página {currentPage} de {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => p + 1)}
                className="btn-touch inline-flex items-center gap-1 rounded-xl border border-sombra/30 bg-white px-4 font-semibold text-tierra disabled:opacity-40"
              >
                Siguiente
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
