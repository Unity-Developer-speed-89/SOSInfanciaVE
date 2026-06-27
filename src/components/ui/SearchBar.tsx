"use client";

import { useState } from "react";
import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import type { CaseFilters, CaseStatus } from "@/types";
import { cn } from "@/lib/utils";

const ESTADOS: { value: CaseStatus | ""; label: string }[] = [
  { value: "", label: "Todos los estados" },
  { value: "buscado", label: "Buscados" },
  { value: "encontrado", label: "Encontrados" },
  { value: "reunificado", label: "Reunificados" },
];

interface SearchBarProps {
  filters: CaseFilters;
  onChange: (filters: CaseFilters) => void;
  className?: string;
}

export function SearchBar({ filters, onChange, className }: SearchBarProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const update = (patch: Partial<CaseFilters>) => {
    onChange({ ...filters, ...patch });
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="buscar-nombre" className="sr-only">
            Buscar por nombre
          </label>
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-sombra"
            aria-hidden
          />
          <input
            id="buscar-nombre"
            type="search"
            value={filters.nombre}
            onChange={(e) => update({ nombre: e.target.value })}
            placeholder="Escribe un nombre..."
            className="btn-touch w-full rounded-xl border border-sombra/30 bg-white py-3 pl-12 pr-4 text-base text-tierra placeholder:text-sombra/50 focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
          />
        </div>

        <button
          type="button"
          onClick={() => setFiltersOpen((o) => !o)}
          className="btn-touch inline-flex items-center justify-center gap-2 rounded-xl border border-sombra/30 bg-white px-5 text-base font-medium text-tierra hover:bg-arena focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cielo"
          aria-expanded={filtersOpen}
        >
          <SlidersHorizontal className="h-5 w-5" aria-hidden />
          Filtros
          <ChevronDown
            className={cn("h-4 w-4 transition-transform", filtersOpen && "rotate-180")}
            aria-hidden
          />
        </button>
      </div>

      {filtersOpen && (
        <div className="grid gap-4 rounded-xl border border-sombra/20 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label htmlFor="filtro-edad" className="mb-1.5 block text-sm font-medium text-tierra">
              Edad
            </label>
            <input
              id="filtro-edad"
              type="number"
              min={0}
              max={18}
              value={filters.edad}
              onChange={(e) => update({ edad: e.target.value })}
              className="btn-touch w-full rounded-lg border border-sombra/30 px-3 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
          </div>

          <div>
            <label htmlFor="filtro-zona" className="mb-1.5 block text-sm font-medium text-tierra">
              Zona
            </label>
            <input
              id="filtro-zona"
              type="text"
              value={filters.zona}
              onChange={(e) => update({ zona: e.target.value })}
              className="btn-touch w-full rounded-lg border border-sombra/30 px-3 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
          </div>

          <div>
            <label htmlFor="filtro-estado" className="mb-1.5 block text-sm font-medium text-tierra">
              Estado
            </label>
            <select
              id="filtro-estado"
              value={filters.estado}
              onChange={(e) => update({ estado: e.target.value as CaseStatus | "" })}
              className="btn-touch w-full rounded-lg border border-sombra/30 bg-white px-3 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            >
              {ESTADOS.map((e) => (
                <option key={e.value || "all"} value={e.value}>
                  {e.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filtro-fecha" className="mb-1.5 block text-sm font-medium text-tierra">
              Fecha del aviso
            </label>
            <input
              id="filtro-fecha"
              type="date"
              value={filters.fecha}
              onChange={(e) => update({ fecha: e.target.value })}
              className="btn-touch w-full rounded-lg border border-sombra/30 px-3 text-base focus:border-cielo focus:outline-none focus:ring-2 focus:ring-cielo/30"
            />
          </div>
        </div>
      )}
    </div>
  );
}
